# Cắt bộ hình anime nhân vật hồn sư (vẽ bằng Anima, nền trắng, mỗi dáng một ảnh) ra tấm trận + mặt nhỏ,
# rồi sinh src/data/art_hon_su.ts từ mọi bộ đã cắt.
# Chạy (python có numpy, scipy, pillow, ví dụ python của ComfyUI):
#   python -I -X utf8 tools/hinh_hon_su.py <thư mục ảnh> <tiền tố tệp> <mã bộ> [thư mục xem thử]
#   ví dụ: ... D:/AI/fairyroad_hon_su/mau duong_tam_g2_ duong_tam_g2
# Ảnh vào: <tiền tố><dáng>.png cho 7 dáng (dung di1 di2 thu danh phep thien) và <tiền tố>chan_dung.png.
import json
import os
import sys

import numpy as np
from PIL import Image
from scipy import ndimage as nd

DU_AN = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RA = os.path.join(DU_AN, 'public', 'hs')
DANG = ['dung', 'di1', 'di2', 'thu', 'danh', 'phep', 'thien']
CAO = 300  # chiều cao người đứng trong tấm trận (px)
# Chiều cao từng dáng so với người đứng thẳng (đi hơi hạ, thủ và đánh khuỵu gối, ngồi xếp bằng).
TI_LE = {'dung': 1.0, 'di1': 0.97, 'di2': 0.97, 'thu': 0.88, 'danh': 0.86, 'phep': 0.99, 'thien': 0.56}
TRANG = 238  # điểm nền: kênh tối nhất từ mức này trở lên và gần như không màu
VIEN = 2  # bề dày viền làm mềm (px)
VANH_TOI = 160 # lỗ trắng kẹp giữa tay chân chỉ là nền nếu vành quanh nó tối hơn mức này (nét mực)


def tach_nen(im):
    """Nền trắng -> trong suốt: loang từ mép ảnh, cộng các khoảng trắng tinh bị kẹp (giữa tay, chân)."""
    a = np.asarray(im.convert('RGB')).astype(np.float32)
    lo, hi = a.min(2), a.max(2)
    nen = (lo >= TRANG) & (hi - lo <= 14)
    nhan, n = nd.label(nen)
    mep = set(np.unique(np.concatenate([nhan[0], nhan[-1], nhan[:, 0], nhan[:, -1]]))) - {0}
    bg = np.isin(nhan, list(mep))
    # Khoảng kẹp: chỉ nhận vùng trắng tinh đủ rộng, để không ăn vào cổ tay áo trắng ngà có bóng.
    tinh = (lo >= 250) & (hi - lo <= 6)
    # Áo trắng cũng có mảng trắng tinh: lỗ nền thật bị nét mực đậm bao quanh, còn mảng sáng trên áo chuyển dần sang
    # bóng xám nhạt. Xét độ tối trung bình của vành 3 px quanh lỗ (2026-12-07, Tiểu Vũ áo trắng bị khoét).
    nh2, n2 = nd.label(tinh & ~bg)
    if n2:
        co = nd.sum(np.ones_like(lo), nh2, range(1, n2 + 1))
        nhan_lo = []
        for i, s in enumerate(co):
            if s < 300:
                continue
            o = nh2 == i + 1
            vanh = nd.binary_dilation(o, iterations=3) & ~o
            if lo[vanh].mean() < VANH_TOI:
                nhan_lo.append(i + 1)
        bg |= np.isin(nh2, nhan_lo)
    alpha = (~bg).astype(np.float32)
    ke = nd.binary_dilation(bg, iterations=VIEN) & ~bg
    mem = np.clip((255 - lo) / (255 - TRANG + 25), 0, 1)
    alpha[ke] = np.minimum(alpha[ke], mem[ke])
    # Gỡ màu trắng lẫn ở viền: C = (C' - (1 - a) * 255) / a.
    k = alpha[..., None]
    rgb = np.where(k > 0.02, (a - (1 - k) * 255) / np.maximum(k, 0.02), 0)
    out = np.dstack([np.clip(rgb, 0, 255), alpha * 255]).astype(np.uint8)
    return Image.fromarray(out, 'RGBA')


def cat(im):
    al = np.asarray(im)[..., 3]
    ys, xs = np.nonzero(al > 12)
    return im.crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1))


def chan_x(im):
    """Mốc chân: tâm ngang phần có hình ở 8% dưới cùng."""
    al = np.asarray(im)[..., 3]
    h = al.shape[0]
    _, xs = np.nonzero(al[int(h * 0.92):] > 12)
    return float(xs.mean()) if len(xs) else im.width / 2


def mat_nho(im, size=160):
    """Ô mặt vuông từ chân dung: lấy theo mảng tóc ở phần trên."""
    a = np.asarray(im.convert('RGB')).astype(np.int16)
    h, w = a.shape[:2]
    den = a[: int(h * 0.6)].max(2) < 70
    ys, xs = np.nonzero(den)
    cx, top = (xs.min() + xs.max()) / 2, ys.min()
    side = (xs.max() - xs.min()) * 1.45
    x0, y0 = int(max(0, cx - side / 2)), int(max(0, top - side * 0.08))
    box = (x0, y0, int(min(w, x0 + side)), int(min(h, y0 + side)))
    return im.convert('RGB').crop(box).resize((size, size), Image.LANCZOS)


def lam(goc, pre, ma, xem=None):
    os.makedirs(RA, exist_ok=True)
    hinh = {d: cat(tach_nen(Image.open(os.path.join(goc, f'{pre}{d}.png')))) for d in DANG}
    # Cùng cỡ người: mỗi dáng cao bằng một phần chiều cao người đứng (model vẽ mỗi ảnh một cỡ, không so được trực tiếp).
    nho = {}
    for d, im in hinh.items():
        s = CAO * TI_LE[d] / im.height
        nho[d] = im.resize((max(1, round(im.width * s)), max(1, round(im.height * s))), Image.LANCZOS)
        print(f'{d}: {im.size} -> {nho[d].size}')
    trai = max(chan_x(im) for im in nho.values())
    phai = max(im.width - chan_x(im) for im in nho.values())
    cw = int(2 * max(trai, phai)) + 8
    ch = max(im.height for im in nho.values()) + 6
    tam = Image.new('RGBA', (cw * len(DANG), ch), (0, 0, 0, 0))
    for i, d in enumerate(DANG):
        im = nho[d]
        tam.alpha_composite(im, (round(i * cw + cw / 2 - chan_x(im)), ch - 3 - im.height))
    tam.save(os.path.join(RA, f'{ma}.webp'), 'WEBP', quality=90, method=6)
    mat = mat_nho(Image.open(os.path.join(goc, f'{pre}chan_dung.png')))
    mat.save(os.path.join(RA, f'{ma}_mat.webp'), 'WEBP', quality=90, method=6)
    meta = {'src': f'hs/{ma}.webp', 'w': tam.width, 'h': ch, 'poses': {d: [i * cw, 0, cw, ch] for i, d in enumerate(DANG)},
            'foot': [cw // 2, ch - 3], 'body': [round(CAO * 0.42), CAO], 'mat': f'hs/{ma}_mat.webp'}
    with open(os.path.join(RA, f'{ma}.json'), 'w', encoding='utf-8') as f:
        json.dump(meta, f, ensure_ascii=False)
    if xem:
        nen = Image.new('RGBA', tam.size, (120, 140, 110, 255))
        nen.alpha_composite(tam)
        nen.convert('RGB').save(xem)
    print(f'{ma}: tấm {tam.size}, ô {cw}x{ch}')


def sinh_ts():
    bo = {}
    for t in sorted(os.listdir(RA)):
        if t.endswith('.json'):
            with open(os.path.join(RA, t), encoding='utf-8') as f:
                bo[t[:-5]] = json.load(f)
    dong = []
    for ma, m in bo.items():
        poses = ', '.join(f"{d}: {json.dumps(m['poses'][d])}" for d in DANG)
        dong.append(f"  {ma}: {{ src: '{m['src']}', w: {m['w']}, h: {m['h']}, poses: {{ {poses} }}, foot: {json.dumps(m['foot'])}, body: {json.dumps(m['body'])}, mat: '{m['mat']}' }},")
    ts = ('// SINH TỰ ĐỘNG bởi tools/hinh_hon_su.py (hình anime nhân vật hồn sư). Đừng sửa tay.\n'
          "import type { Sprite } from './art.ts';\n\n"
          '/** Hình anime: tấm 7 dáng như Sprite, thêm cỡ thân (body) và ảnh mặt vuông (mat). */\n'
          'export interface AnimeSprite extends Sprite {\n  body: [number, number];\n  mat: string;\n}\n\n'
          'export const HINH_HS: Record<string, AnimeSprite> = {\n' + '\n'.join(dong) + '\n};\n')
    with open(os.path.join(DU_AN, 'src', 'data', 'art_hon_su.ts'), 'w', encoding='utf-8', newline='\n') as f:
        f.write(ts)
    print(f'art_hon_su.ts: {len(bo)} bộ')


VH_RA = os.path.join(RA, 'vh')
VH_CAO = 420  # chiều cao lớn nhất của ảnh võ hồn sau khi cắt (px)


def lam_vh(goc, vid):
    """Hình võ hồn: vh_<id>_<hướng>_<bậc>.png -> public/hs/vh/<id>_<hướng>_<bậc>.webp + .json kích cỡ."""
    os.makedirs(VH_RA, exist_ok=True)
    pre = f'vh_{vid}_'
    for t in sorted(os.listdir(goc)):
        if not (t.startswith(pre) and t.endswith('.png')):
            continue
        ten = t[len('vh_'):-4]
        im = cat(tach_nen(Image.open(os.path.join(goc, t))))
        s = VH_CAO / max(im.width, im.height)
        im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
        im.save(os.path.join(VH_RA, f'{ten}.webp'), 'WEBP', quality=88, method=6)
        with open(os.path.join(VH_RA, f'{ten}.json'), 'w', encoding='utf-8') as f:
            json.dump({'w': im.width, 'h': im.height}, f)
        print(f'{ten}: {im.size}')


def sinh_vh_ts():
    bo = {}
    for t in sorted(os.listdir(VH_RA)) if os.path.isdir(VH_RA) else []:
        if not t.endswith('.json'):
            continue
        with open(os.path.join(VH_RA, t), encoding='utf-8') as f:
            m = json.load(f)
        bo[t[:-5]] = m
    # Tách <id võ hồn>_<hướng>_<bậc>: hướng là một trong tám id, id võ hồn có thể chứa dấu gạch dưới.
    HUONG = ['cuong_cong', 'man_cong', 'khong_che', 'doc', 'phong_ngu', 'tu_cuong', 'phu_tro', 'tri_lieu']
    cay = {}
    for ten, m in bo.items():
        goc_ten, bac = ten.rsplit('_', 1)
        h = next(x for x in HUONG if goc_ten.endswith('_' + x))
        vid = goc_ten[: -len(h) - 1]
        cay.setdefault(vid, {}).setdefault(h, {})[int(bac)] = m
    dong = []
    for vid, hs in cay.items():
        phan = []
        for h, bacs in hs.items():
            ds = ', '.join(f"{{ src: 'hs/vh/{vid}_{h}_{b}.webp', w: {m['w']}, h: {m['h']} }}" for b, m in sorted(bacs.items()))
            phan.append(f'    {h}: [{ds}],')
        dong.append(f'  {vid}: {{\n' + '\n'.join(phan) + '\n  },')
    ts = ('// SINH TỰ ĐỘNG bởi tools/hinh_hon_su.py (hình võ hồn theo hướng phát triển và bậc). Đừng sửa tay.\n'
          "import type { Huong } from './hon_su/kieu.ts';\n\n"
          'export interface VoHonHinh { src: string; w: number; h: number }\n'
          '/** Võ hồn -> hướng -> 3 bậc (1–3 vòng, 4–6 vòng, 7–9 vòng). */\n'
          'export const VO_HON_HINH: Record<string, Partial<Record<Huong, VoHonHinh[]>>> = {\n' + '\n'.join(dong) + '\n};\n')
    with open(os.path.join(DU_AN, 'src', 'data', 'vo_hon_hinh.ts'), 'w', encoding='utf-8', newline='\n') as f:
        f.write(ts)
    print(f'vo_hon_hinh.ts: {len(cay)} võ hồn')


if __name__ == '__main__':
    # Chế độ võ hồn: ... tools/hinh_hon_su.py vh <thư mục ảnh> <id võ hồn>
    if sys.argv[1] == 'vh':
        lam_vh(sys.argv[2], sys.argv[3])
        sinh_vh_ts()
    else:
        lam(sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4] if len(sys.argv) > 4 else None)
        sinh_ts()
