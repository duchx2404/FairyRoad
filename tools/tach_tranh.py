# Tách tranh trận đánh từ ảnh gốc của user ra public/tran và src/data/art.ts.
# Chạy: python -I -X utf8 tools/tach_tranh.py [thư mục ảnh gốc] [thư mục xem thử]
import json
import os
import sys

import numpy as np
from PIL import Image
from scipy import ndimage as nd
from skimage import color

GOC = sys.argv[1] if len(sys.argv) > 1 else 'C:/Users/duchx/Downloads/Telegram Desktop'
XEM = sys.argv[2] if len(sys.argv) > 2 else None
DU_AN = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RA = os.path.join(DU_AN, 'public', 'tran')
DAU = ['phu_nam', 'dan_nam', 'huyet_nam', 'quy_nam', 'doc_nam', 'anh_nam', 'kiem_nu', 'the_nu', 'phu_nu', 'dan_nu', 'huyet_nu', 'quy_nu', 'doc_nu', 'anh_nu']
# dáng: cột trong photo_11 (đếm từ 0)
DANG = {'dung': 0, 'di1': 1, 'di2': 2, 'thu': 3, 'danh': 4, 'phep': 7, 'thien': 14}
TRANG = {'kiem_nu', 'quy_nu', 'dan_nam', 'dan_nu', 'phu_nu'}  # áo/tóc trắng
BONG = {'kiem_nu': -12}  # ngưỡng bóng chân riêng
LO = {  # kẽ nền còn kẹt giữa tay, tóc, vũ khí: điểm mồi theo ô
    'dan_nam': {'di1': [(46, 35)], 'di2': [(46, 35)], 'thu': [(51, 30), (31, 38)]},
    'huyet_nam': {'thien': [(60, 55)]},
    'doc_nam': {'dung': [(46, 66)], 'di1': [(51, 64)]},
    'the_nu': {'phep': [(36, 12)], 'di1': [(25, 32)], 'di2': [(26, 34)], 'thien': [(30, 35), (50, 35), (52, 43)], 'dung': [(45, 34)], 'thu': [(33, 36)]},
    'kiem_nu': {'di1': [(53, 36)]},
    'phu_nu': {'di1': [(28, 45)], 'di2': [(29, 45)], 'thu': [(31, 42), (53, 31), (54, 47)], 'phep': [(34, 14)], 'danh': [(25, 43)]},
    'dan_nu': {'danh': [(34, 66)], 'di1': [(33, 43)], 'di2': [(34, 44)]},
    'huyet_nu': {'di2': [(30, 48)], 'thu': [(31, 44)], 'thien': [(22, 44), (57, 44)], 'phep': [(33, 14)]},
    'quy_nu': {'phep': [(31, 14)], 'thien': [(58, 50)], 'danh': [(43, 38)]},
    'doc_nu': {'di1': [(31, 44), (23, 39)], 'di2': [(31, 41)], 'thu': [(31, 40), (46, 44)], 'phep': [(31, 16)], 'thien': [(19, 39), (57, 42)]},
    'anh_nu': {'danh': [(47, 28)], 'phep': [(27, 22)], 'thien': [(31, 50), (48, 50)]},
}
LAT = {'kiem_nu', 'the_nu', 'dan_nu', 'huyet_nu', 'quy_nu', 'anh_nu'}  # dáng đứng quay trái, lật lại
O_W, O_H, CHAN = 88, 96, (40, 92)  # khung chung mỗi dáng và mốc chân
K4 = nd.generate_binary_structure(2, 1)
K8 = nd.generate_binary_structure(2, 2)


def anh(n):
    return np.asarray(Image.open(f'{GOC}/photo_{n}_2026-12-01_20-52-07.jpg').convert('RGB')).astype(np.float32)


def nen_phang(o):
    """Nền loang của một ô: mặt bậc hai khớp bền với các điểm gần màu viền."""
    h, w = o.shape[:2]
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    yy, xx = yy / h - .5, xx / w - .5
    A = np.stack([np.ones_like(xx), xx, yy, xx * xx, yy * yy, xx * yy], -1).reshape(-1, 6)
    v = np.zeros((h, w), bool)
    v[:3] = v[-2:] = True
    v[:, :5] = v[:, -5:] = True
    med = np.median(o[v], 0)
    ok = np.abs(o - med).max(-1) < 12
    for _ in range(4):
        c, *_r = np.linalg.lstsq(A[ok.ravel()], o.reshape(-1, 3)[ok.ravel()], rcond=None)
        nen = (A @ c).reshape(h, w, 3)
        ok = np.abs(o - nen).max(-1) < 6
    return nen


def tach_dang(o, trang=False, bong=-30, lo_kin=(), kin_toi=0):
    """Ô ảnh RGB → mặt nạ nhân vật (bỏ nền xám, bóng chân, quầng nhiễu JPEG). trang = áo/tóc trắng, dễ bị ăn thủng."""
    h, w = o.shape[:2]
    nen = nen_phang(o)
    lab, ln = color.rgb2lab(o / 255), color.rgb2lab(np.clip(nen, 0, 255) / 255)
    dL = lab[..., 0] - ln[..., 0]
    dC = np.hypot(lab[..., 1] - ln[..., 1], lab[..., 2] - ln[..., 2])
    dam = nd.binary_opening((dL < -45) | (dC > 25), np.ones((2, 2)))
    chan = np.where(dam.any(1))[0].max() if dam.any() else h - 8
    yy = np.mgrid[0:h, 0:w][0]
    # giữa nền với bóng: bóng xám nhạt, chỉ ở quanh chân
    la_bong = (yy > chan - 9) & (dL < 3) & (dL > bong) & (dC < 9)
    mo = ((np.abs(dL) < 6) & (dC < 7)) | ((dL > -13) & (dL < 8) & (dC < 9)) | la_bong
    # loang từ viền ô; mở 2x2 để không lọt qua khe một điểm của nét viền
    lo = nd.binary_opening(mo, np.ones((2, 2))) if not trang else nd.binary_opening(mo, np.ones((3, 3)))
    nhan, _ = nd.label(lo, K4)
    vien = np.unique(np.concatenate([nhan[0], nhan[-1], nhan[:, 0], nhan[:, -1]]))
    ngoai = np.isin(nhan, vien[vien > 0])
    ngoai[0] = ngoai[-1] = True
    ngoai[:, 0] = ngoai[:, -1] = True
    ngoai = nd.binary_dilation(ngoai, K4, iterations=2, mask=mo | ngoai)
    # lỗ kín trong lòng (kẽ tay, chân) đúng màu nền
    kin_toi = kin_toi if trang else w
    if kin_toi:
        kin, n = nd.label((np.abs(dL) < 4.5) & (dC < 5) & ~ngoai & (np.mgrid[0:h, 0:w][1] < kin_toi), K4)
        for i in range(1, n + 1):
            m = kin == i
            if m.sum() >= 7:
                ngoai |= m
    # gọt quầng sáng (nhiễu JPEG, màu loang) bám ngoài nét viền: vệt mỏng, sáng, phần lớn giáp nền
    for _ in range(3):
        sang = ~ngoai & (dL > -22) & (dC < 34)
        nhan, n = nd.label(sang, K4)
        ke = nd.binary_dilation(ngoai, K4) & sang
        if not n:
            break
        ty = nd.sum(ke, nhan, range(n + 1)) / np.maximum(1, nd.sum(sang, nhan, range(n + 1)))
        ngoai |= ke & (ty[nhan] > (0.45 if trang else 0.3)) & sang
    for x, y in lo_kin:
        yx = np.mgrid[0:h, 0:w]
        vung = ~ngoai & (dL > -24) & (dC < 34) & (np.hypot(yx[0] - y, yx[1] - x) < 9)
        nhan, n = nd.label(vung, K4)
        if n:
            gy, gx = np.argwhere(vung)[np.hypot(*(np.argwhere(vung) - (y, x)).T).argmin()]
            ngoai |= nhan == nhan[gy, gx]
    # vệt bóng mỏng sót dưới chân
    for _ in range(3):
        ke = nd.binary_dilation(ngoai, K4) & ~ngoai
        ngoai |= ke & la_bong & (yy > chan - 3)
    m = ~ngoai
    nhan, n = nd.label(m, K8)
    for i in range(1, n + 1):
        t = nhan == i
        if t.sum() < 9 or (t.sum() < 25 and dL[t].min() > -35):
            m &= ~t
    return m, dL, dC


def gom_mau(dsach, k=72):
    """Gom màu (Lab, nhấn sắc độ) chung cho cả bộ dáng: bớt nhiễu JPEG, giữ kiểu pixel."""
    from scipy.cluster.vq import kmeans2
    ra = []
    he = np.array([1, 1.6, 1.6])
    px = np.concatenate([color.rgb2lab(o / 255)[m] for o, m in dsach]) * he
    tam_mau, _n = kmeans2(px, k, minit='++', seed=7, iter=25)
    bang = np.clip(color.lab2rgb((tam_mau / he).reshape(1, -1, 3))[0] * 255 + .5, 0, 255).astype(np.uint8)
    for o, m in dsach:
        lo = color.rgb2lab(o / 255) * he
        idx = ((lo[:, :, None, :] - tam_mau) ** 2).sum(-1).argmin(-1)
        ra.append(np.where(m[..., None], bang[idx], 0).astype(np.uint8))
    return ra


def sua_vien(d):
    """Điểm mép còn lẫn xám nền → ngả về điểm tối nhất kề bên, cho nét viền gọn."""
    m = d[..., 3] > 0
    mep = m & nd.binary_dilation(~m, K4) & nd.binary_opening(m, np.ones((3, 3)))  # chừa lưỡi kiếm, nét mảnh
    L = color.rgb2lab(d[..., :3] / 255)[..., 0]
    ra = d.copy()
    for y, x in np.argwhere(mep):
        y0, x0 = max(0, y - 1), max(0, x - 1)
        o = np.where(m[y0:y + 2, x0:x + 2], L[y0:y + 2, x0:x + 2], 999)
        i, j = np.unravel_index(o.argmin(), o.shape)
        if L[y, x] > o[i, j] + 12 and o[i, j] < 45:
            ra[y, x, :3] = (d[y, x, :3] * .25 + d[y0 + i, x0 + j, :3] * .75).astype(np.uint8)
    return ra


def dat_chan(d, tu=None):
    """Đặt dáng vào khung chung, chân đúng mốc. tu: dùng mốc tính từ mặt nạ khác (không kể vũ khí ghép thêm)."""
    m = (d if tu is None else tu)[..., 3] > 0
    nhan, n = nd.label(m, K8)
    than = nhan == 1 + np.argmax(nd.sum(m, nhan, range(1, n + 1)))
    fy = np.where(than.sum(1) >= 5)[0].max()  # hàng giày, không tính mũi kiếm chúc xuống
    fx = int(round(np.median(np.where(than)[1])))
    ra = np.zeros((O_H + 60, O_W + 60, 4), np.uint8)
    y, x = CHAN[1] - fy + 30, CHAN[0] - fx + 30
    ra[y:y + d.shape[0], x:x + d.shape[1]] = d
    g = ra[30:30 + O_H, 30:30 + O_W]
    if (g[..., 3] > 0).sum() < (ra[..., 3] > 0).sum():
        print('  ! dáng bị cắt mép', (ra[..., 3] > 0).sum() - (g[..., 3] > 0).sum())
    return g


def o_don(n, hop, xoa=(), cao=None, trang=True, lo_kin=(), kiem=None, toc=None):
    """Cắt một người lẻ từ ảnh n, hộp (x0,y0,x1,y1); xoa: hộp chữ cần bỏ; cao: co giãn về chiều cao này."""
    x0, y0, x1, y1 = hop
    o = anh(n)[y0:y1, x0:x1].copy()
    nen = np.median(np.concatenate([o[:, :3].reshape(-1, 3), o[:, -3:].reshape(-1, 3)]), 0)
    for a, b, c, d in xoa:
        o[max(0, b - y0):d - y0, max(0, a - x0):c - x0] = nen
    m, *_r = tach_dang(o, trang, -30, lo_kin)
    if n != 10:  # bỏ bóng nâu dưới chân và tia sáng quanh người
        L, a_, b_ = np.moveaxis(color.rgb2lab(o / 255), -1, 0)
        duoi = np.mgrid[0:o.shape[0], 0:o.shape[1]][0] > np.where(m.any(1))[0].max() - 9
        for _ in range(14):
            m &= ~(nd.binary_dilation(~m, K4) & duoi & (a_ > -6) & (((L > 27) & (L < 72)) | ((L > 70) & (b_ > 8))))
        yy, xx = np.mgrid[0:o.shape[0], 0:o.shape[1]]
        if kiem:  # lưỡi kiếm: chỉ giữ dải quanh đường chuôi–mũi, bỏ quầng sáng
            ax, ay, bx, by, r, y_het = kiem
            xa = np.abs((xx - ax) * (by - ay) - (yy - ay) * (bx - ax)) / np.hypot(bx - ax, by - ay)
            m &= ~((yy < y_het) & (xx < 26) & (xa > r))
        if toc:  # lọn tóc bị loang hồng
            a, b, c, d = toc
            o[(xx >= a) & (xx < c) & (yy >= b) & (yy < d) & (L > 45)] = (26, 22, 24)
        nhan, k = nd.label(m, K8)
        m = nhan == 1 + np.argmax(nd.sum(m, nhan, range(1, k + 1)))
    if cao:
        ys = np.where(m.any(1))[0]
        k = cao / (ys.max() - ys.min() + 1)
        to = (round(o.shape[1] * k), round(o.shape[0] * k))
        rgb = np.where(m[..., None], o, 0)
        # phóng có nhân alpha để mép không lẫn nền
        c = np.stack([np.asarray(Image.fromarray(rgb[..., i].astype(np.float32)).resize(to, Image.LANCZOS)) for i in range(3)], -1)
        al = np.asarray(Image.fromarray(m.astype(np.float32)).resize(to, Image.LANCZOS))
        m = al > .5
        o = np.clip(c / np.maximum(al, .3)[..., None], 0, 255)
    return o, m


def bo_sprite():
    g = anh(11)
    ra = {}
    tho = {}
    for r, ten in enumerate(DAU):
        ds = []
        for p, c in DANG.items():
            y0, y1 = round(r * 1115 / 14) + 1, round((r + 1) * 1115 / 14) - 1
            x0, x1 = round(85 + c * 1195 / 15) + (2 if c == 0 else 1), round(85 + (c + 1) * 1195 / 15) - 1
            o = g[y0:y1, x0:x1]
            m, *_r = tach_dang(o, ten in TRANG, BONG.get(ten, -30), LO.get(ten, {}).get(p, ()))
            ds.append((o, m))
        mau = gom_mau(ds)
        tho[ten] = {p: sua_vien(np.dstack([mau[i], ds[i][1].astype(np.uint8) * 255])) for i, p in enumerate(DANG)}
    # kiem_nu mất lưỡi kiếm (nét xám mờ hơn nền): mượn lưỡi của doc_nam cùng dáng
    MUON = {'thu': ((57, 0, 78, 33), (2, 1)), 'danh': ((61, 15, 78, 35), (3, 0)), 'phep': ((26, 0, 40, 20), (-4, -3))}
    for ten in DAU:
        ra[ten] = {}
        for p, d in tho[ten].items():
            d = np.pad(d, ((6, 2), (2, 6), (0, 0)))
            goc = d.copy()
            if ten == 'kiem_nu' and p in MUON:
                (a, b, c, e), (dx, dy) = MUON[p]
                mieng = tho['doc_nam'][p][b:e, a:c]
                vung = d[b + 6 + dy:e + 6 + dy, a + 2 + dx:a + 2 + dx + mieng.shape[1]]
                them = (mieng[:vung.shape[0], :vung.shape[1], 3] > 0) & (vung[..., 3] == 0)
                if p == 'phep':  # chỉ lấy dải lưỡi kiếm, không lấy tóc
                    yy, xx = np.mgrid[0:them.shape[0], 0:them.shape[1]]
                    them &= np.abs((xx - 1) * 18 + (yy - 20) * 9.5) / 20.4 < 3.6
                vung[them] = mieng[:vung.shape[0], :vung.shape[1]][them]
            if p == 'danh' and ten.startswith('quy'):  # ám khí bay rời: bỏ
                nhan, n = nd.label(d[..., 3] > 0, K8)
                d[nhan != 1 + np.argmax(nd.sum(d[..., 3] > 0, nhan, range(1, n + 1)))] = 0
            if p == 'dung' and ten in LAT:
                d, goc = d[:, ::-1], goc[:, ::-1]
            ra[ten][p] = dat_chan(d, goc)
    # hai bộ thiếu: kiem_nam từ người áo trắng (photo_3, photo_8 khung 12), the_nam từ photo_10
    don = {'kiem_nam': [o_don(3, (566, 1003, 630, 1097), cao=75, toc=(0, 50, 12, 67)), o_don(8, (596, 995, 670, 1096), [(620, 990, 670, 1013)], cao=88, kiem=(7.6, 2, 21, 29, 3.4, 24))],
           'the_nam': [o_don(10, (12, 74, 60, 142), [(0, 70, 29, 82)], cao=66, trang=False, lo_kin=[(16, 41), (33, 41)])]}
    for ten, ds in don.items():
        mau = [sua_vien(np.dstack([c, m.astype(np.uint8) * 255])) for c, (_o, m) in zip(gom_mau(ds), ds)]
        lat = ten == 'kiem_nam'
        khung = [dat_chan(d[:, ::-1] if lat else d) for d in mau]
        ra[ten] = {p: khung[1 if len(khung) > 1 and p in ('thu', 'danh', 'phep') else 0] for p in DANG}
    return ra


# ---------- hiệu ứng tuyệt kỹ ----------
# Toạ độ trong bảng dưới đọc trên tấm phóng 2,6 lần, gốc (0, gy) của ảnh.
PH = 2.6
BO = {
    1: dict(gy=675, X=[(14, 453), (465, 952), (965, 1443), (1456, 1894)], Y=[(20, 380), (394, 760), (775, 1136)], mau=(1580, 860, 1760, 1066)),
    2: dict(gy=675, X=[(28, 468), (485, 932), (948, 1395), (1411, 1851)], Y=[(19, 380), (396, 760), (776, 1134)], mau=(1560, 865, 1680, 1075)),
    3: dict(gy=640, X=[(24, 459), (459, 900), (900, 1341), (1341, 1775)], Y=[(20, 429), (429, 840), (840, 1245)], mau=(1475, 950, 1630, 1185)),
    4: dict(gy=635, X=[(3, 440), (440, 942), (942, 1453), (1453, 1883)], Y=[(8, 422), (422, 842), (842, 1258)], mau=(140, 880, 260, 1056)),
    5: dict(gy=627, X=[(2, 421), (421, 954), (954, 1487), (1487, 1906)], Y=[(8, 435), (435, 863), (863, 1275)], mau=(1590, 1010, 1810, 1262)),
    6: dict(gy=627, X=[(0, 478), (478, 958), (958, 1430), (1430, 1908)], Y=[(8, 422), (422, 853), (853, 1275)], mau=(1550, 940, 1730, 1178)),
    7: dict(gy=675, X=[(12, 448), (448, 956), (956, 1441), (1441, 1873)], Y=[(17, 392), (392, 773), (773, 1150)], mau=(1575, 862, 1735, 1080)),
    8: dict(gy=668, X=[(2, 441), (441, 943), (943, 1433), (1433, 1885)], Y=[(10, 393), (393, 788), (788, 1172)], mau=(1550, 848, 1740, 1112)),
}
# (khung, tâm, tỉ lệ dẹt của vòng để vá bằng xoay (0 = vá loang), hộp cần vá, hộp cần xoá trắng, tuỳ chọn)
# tuỳ chọn: rong = lõi không vá được thì để trống; vong = [(hộp, tâm, dẹt) hoặc (hộp, None, (dx, dy))] vá trước bằng vòng khác / bằng dịch chỗ;
# xam = hộp cần bỏ nét xám (giữ nét màu)
KHUNG = {
    'doc': (1, [
        (2, (705, 180), .62, [(628, 84, 782, 148)], [(465, 308, 952, 380)], dict(rong=1)),
        (3, (1212, 186), .5, [(1128, 84, 1287, 148)], [(965, 308, 1443, 380)], dict(rong=1)),
        (4, (1670, 190), 0, [], [(1456, 304, 1894, 380), (1596, 272, 1760, 310)]),
        (5, (230, 565), 0, [], [(14, 688, 453, 760)], dict(vong=[((120, 628, 340, 690), (232, 565), .5)])),
        (9, (230, 940), 0, [], [(14, 1066, 453, 1136), (150, 1020, 320, 1070)]),
        (7, (1208, 560), 1, [], [(965, 690, 1443, 760)]),
        (10, (708, 940), 1, [], [(465, 1068, 952, 1136)], dict(rong=1)),
        (11, (1200, 950), 1, [(1122, 848, 1282, 914)], [(965, 1068, 1443, 1136)], dict(rong=1)),
    ]),
    'huyet': (2, [
        (2, (710, 190), .9, [(650, 26, 766, 78)], [(485, 338, 932, 380)], dict(rong=1)),
        (3, (1168, 196), .95, [(1114, 26, 1230, 78)], [(948, 338, 1395, 380)], dict(rong=1)),
        (5, (248, 572), 0, [(187, 401, 305, 454)], [(28, 718, 468, 760)], dict(vong=[((165, 445, 330, 602), (246, 524), 1), ((150, 602, 330, 648), None, (0, 0)), ((187, 401, 305, 454), (248, 572), .95), ((150, 648, 330, 716), (248, 572), .95)])),
        (9, (248, 935), 1, [(150, 1026, 348, 1044)], [(187, 781, 305, 834), (28, 1044, 468, 1134)]),
        (7, (1172, 570), 1, [(1114, 401, 1230, 454), (1080, 668, 1262, 712)], [(948, 718, 1395, 760)]),
        (10, (708, 938), 1, [(650, 781, 766, 834), (612, 1026, 804, 1092), (770, 846, 828, 886)], [(485, 1088, 932, 1134)]),
        (11, (1172, 935), 1, [], [(1112, 781, 1232, 834), (1080, 1022, 1264, 1134), (948, 1086, 1395, 1134)]),
    ]),
    'anh': (3, [
        (2, (680, 240), 0, [(580, 84, 776, 114)], [(459, 390, 900, 429), (576, 28, 780, 84)], dict(vong=[((600, 312, 770, 388), (682, 342), .23)])),
        (3, (1122, 238), .95, [(1024, 32, 1220, 114)], [(900, 390, 1341, 429)]),
        (4, (1560, 240), 0, [(1460, 84, 1655, 114)], [(1341, 390, 1775, 429), (1456, 28, 1660, 84)], dict(vong=[((1480, 326, 1650, 386), (1560, 352), .2)])),
        (5, (240, 650), 1, [(140, 442, 336, 524)], [(24, 800, 459, 840)]),
        (9, (238, 1056), 1, [(140, 852, 336, 934)], [(24, 1205, 459, 1245)]),
        (7, (1124, 630), 1, [(1024, 442, 1220, 524)], [(900, 800, 1341, 840)]),
        (10, (680, 1055), 1, [(580, 852, 776, 934)], [(459, 1205, 900, 1245)], dict(dac=1, rong=1)),
        (11, (1122, 1060), 1, [], [(1024, 852, 1220, 934), (900, 1205, 1341, 1245)]),
    ]),
    'quy': (4, [
        (2, (698, 250), 0, [(626, 246, 676, 322), (722, 226, 748, 262)], [(606, 32, 780, 112)], dict(rong=1, xam=[(560, 288, 830, 400)])),
        (3, (1196, 232), 1, [(1106, 32, 1275, 112), (1122, 262, 1160, 322)], [], dict(rong=1, giu=1)),
        (6, (694, 632), 1, [], [], dict(giu=1)),
        (10, (688, 1062), 1, [], [], dict(giu=1)),
        (7, (1198, 700), 0, [], [(970, 432, 1092, 590), (1318, 432, 1420, 590), (968, 660, 1064, 818), (1348, 655, 1402, 816), (1110, 460, 1285, 540)], dict(rong=1)),
        (11, (1200, 1060), 1, [(1116, 874, 1284, 950)], [], dict(rong=1, toi=1)),
    ]),
    'the': (5, [
        (2, (690, 230), .85, [(628, 126, 768, 168)], [], dict(rong=1)),
        (3, (1226, 236), 1, [(1164, 122, 1304, 166)], [], dict(rong=1)),
        (6, (692, 650), 1, [(636, 530, 776, 572), (430, 436, 538, 482), (462, 476, 526, 584), (830, 436, 936, 482), (850, 476, 914, 584), (430, 714, 546, 758), (462, 750, 526, 860), (830, 714, 938, 758), (850, 750, 914, 860)], [], dict(rong=1)),
        (5, (206, 648), 1, [], []),
        (9, (206, 1070), 1, [], []),
        (7, (1222, 660), 1, [], []),
        (10, (700, 1080), 1, [], [], dict(dac=1, rong=1)),
        (11, (1220, 1070), 1, [], []),
    ]),
    'phu': (6, [
        (1, (228, 296), .4, [], [(192, 94, 276, 118)], dict(rong=1)),
        (2, (718, 292), .515, [(684, 318, 746, 364)], [(676, 94, 758, 116)], dict(rong=1)),
        (3, (1192, 270), .52, [(1140, 322, 1240, 364)], [(1150, 94, 1234, 116)], dict(rong=1)),
        (6, (716, 660), .687, [(686, 466, 746, 570), (530, 566, 590, 676), (842, 566, 902, 676), (686, 680, 746, 786)], []),
        (8, (1665, 668), .66, [(1478, 566, 1540, 676), (1795, 566, 1856, 676), (1634, 722, 1694, 782)], [], dict(rong=1)),
        (11, (1195, 1060), 1, [], []),
    ]),
    'dan': (7, [
        (2, (700, 195), .7, [(606, 22, 800, 106)], [(448, 326, 956, 392)], dict(rong=1)),
        (3, (1200, 195), 1, [(1108, 22, 1300, 106)], [(956, 324, 1441, 392)], dict(rong=1)),
        (5, (220, 565), 1, [(122, 400, 312, 484), (84, 704, 358, 770)], []),
        (9, (220, 945), 1, [(116, 780, 306, 864), (100, 1084, 326, 1148)], []),
        (7, (1208, 565), 1, [(1110, 400, 1304, 484), (1040, 574, 1100, 704), (1303, 574, 1366, 704), (1074, 704, 1318, 770)], []),
        (10, (694, 950), 1, [(600, 780, 792, 864)], [(448, 1084, 956, 1150)], dict(dac=1, rong=1)),
        (11, (1204, 930), 1, [], [(956, 1082, 1441, 1150)]),
    ]),
    'kiem': (8, [
        (2, (694, 220), .62, [(602, 22, 790, 106), (606, 318, 778, 384)], [], dict(dac=1, rong=1)),
        (5, (214, 590), 1, [(118, 400, 306, 498), (124, 716, 302, 780)], []),
        (3, (1192, 250), 0, [(1090, 342, 1290, 384)], [(1106, 22, 1294, 106)], dict(dac=1, vong=[((1090, 342, 1290, 384), None, (0, -46))])),
        (9, (212, 980), 0, [(122, 808, 308, 892), (64, 1126, 366, 1168)], [], dict(dac=1, vong=[((122, 808, 308, 892), None, (0, 90)), ((64, 1126, 366, 1168), None, (0, -46))])),
        (7, (1192, 600), 1, [(1096, 414, 1286, 498), (1040, 738, 1336, 776)], []),
        (10, (690, 980), 1, [(598, 808, 786, 892), (506, 1126, 876, 1166)], [], dict(dac=1, rong=1)),
        (11, (1185, 930), 1, [], [(943, 1120, 1433, 1172)]),
    ]),
}
KHONG_NGUOI = {'huyet': (11,), 'anh': (11,), 'quy': (6, 10), 'the': (5, 9, 7, 11), 'phu': (6, 11), 'dan': (11,), 'kiem': (3, 9, 11)}
KF_W, KF_H = 216, 176  # khung chung, tâm ở giữa


def nen_giay(o):
    """Màu giấy của khung: mặt phẳng khớp quanh màu hay gặp nhất."""
    q = (o // 6).astype(int)
    khoa = q[..., 0] * 10000 + q[..., 1] * 100 + q[..., 2]
    k = np.bincount(khoa.ravel()).argmax()
    med = np.array([k // 10000, k // 100 % 100, k % 100]) * 6 + 3.0
    h, w = o.shape[:2]
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    A = np.stack([np.ones_like(xx), xx / w - .5, yy / h - .5], -1).reshape(-1, 3)
    ok = np.abs(o - med).max(-1) < 11
    for _ in range(3):
        c, *_r = np.linalg.lstsq(A[ok.ravel()], o.reshape(-1, 3)[ok.ravel()], rcond=None)
        nen = (A @ c).reshape(h, w, 3)
        ok = np.abs(o - nen).max(-1) < 9
    return nen


def tach_giay(o, nen, dac=False, toi=0, giu=False, dam=1.7):
    """Bỏ nền giấy ra alpha (đậm hơn mức trong suốt tối đa một chút), trả RGBA nhân sẵn alpha, 0..1."""
    d = o - nen
    a = np.where(d > 0, d / np.maximum(255 - nen, 24), -d / np.maximum(nen, 1)).max(-1)
    xa = np.abs(d).max(-1)
    a = np.clip(a * dam, 0, 1) * np.clip((nd.gaussian_filter(xa, .6) - 6) / 12, 0, 1)
    # quầng nhiễu JPEG quanh nét đậm: sáng hơn giấy hoặc chỉ lệch nhẹ
    dam_ = nd.binary_dilation(d.min(-1) < -70, K8, iterations=2)
    quang = dam_ & (((d.min(-1) > -6) & (xa < 36)) | (xa < 18))
    a = a if giu else np.where(quang, a * .12, a)
    # đốm trắng li ti quanh nét đậm
    dom, n = nd.label((d.min(-1) > -8) & (xa > 8), K8)
    co = nd.sum(dom > 0, dom, range(n + 1))
    if toi:  # bộ màu tối (độc, huyết): mọi quầng sáng bám nét đều là nhiễu
        sL = color.rgb2lab(o / 255)[..., 0] - color.rgb2lab(np.clip(nen, 0, 255) / 255)[..., 0]
        a = np.where((sL > -7) & ((toi > 1) | nd.binary_dilation(d.min(-1) < -60, K8, iterations=4)), a * .06, a)
    a = a if giu else np.where((dom > 0) & (co[dom] < 16) & nd.binary_dilation(d.min(-1) < -70, K8, iterations=5), a * .08, a)
    f = np.clip((o - (1 - a[..., None]) * nen) / np.maximum(a, .04)[..., None], 0, 255)
    if dac:  # lòng mảnh vỡ, kiếm nhỏ trùng màu giấy: có viền kín thì tô đặc
        net = nd.binary_closing(d.min(-1) < -42, K4)
        long, n = nd.label(nd.binary_fill_holes(net) & ~net, K4)
        co = nd.sum(long > 0, long, range(n + 1))
        long = (long > 0) & (co[long] < 420)
        a, f = np.where(long, 1, a), np.where(long[..., None], o, f)
    return np.dstack([f * a[..., None], a * 255]) / 255


def mau_nguoi(n):
    """Mặt nạ người áo trắng lấy từ khung đứng yên."""
    b = BO[n]
    x0, y0, x1, y1 = [round(v / PH) for v in b['mau']]
    g = anh(n)[b['gy'] + y0:b['gy'] + y1, x0:x1]
    nen = np.median(np.concatenate([g[:, :3].reshape(-1, 3), g[:, -3:].reshape(-1, 3)]), 0)
    lab = color.rgb2lab(g / 255)
    d = np.sqrt(((lab - color.rgb2lab(nen.reshape(1, 1, 3) / 255)) ** 2).sum(-1))
    m = nd.binary_closing(np.pad(d > 17, 4), K8, iterations=2)[4:-4, 4:-4]
    nhan, k = nd.label(m, K8)
    m = nhan == 1 + np.argmax(nd.sum(m, nhan, range(1, k + 1)))
    return g, nd.binary_fill_holes(m)


def tim_nguoi(o, n, goc):
    """Dò người trong khung (theo mẫu, nhiều cỡ), trả mặt nạ đã nới."""
    g, m = mau_nguoi(n)
    tot = None
    for k in (1, .94, .88, .8, .72, .66):
        w, h = round(g.shape[1] * k), round(g.shape[0] * k)
        gg = np.asarray(Image.fromarray(g.astype(np.uint8)).resize((w, h), Image.BILINEAR)).astype(np.float32)
        mm = np.asarray(Image.fromarray(m).resize((w, h), Image.NEAREST))
        ys, xs = np.where(mm)
        ys, xs = ys[::3], xs[::3]
        v = gg[ys, xs]
        for y in range(0, o.shape[0] - h + 1):
            for x in range(max(0, goc[0] - w // 2 - 24), min(o.shape[1] - w, goc[0] - w // 2 + 24) + 1):
                e = np.minimum(np.abs(o[ys + y, xs + x] - v).sum(-1), 160).mean()
                if tot is None or e < tot[0]:
                    tot = (e, k, x, y, mm)
    e, k, x, y, mm = tot
    ra = np.zeros(o.shape[:2], bool)
    ra[y:y + mm.shape[0], x:x + mm.shape[1]] = mm

    return nd.binary_dilation(ra, K8, iterations=4)


def dat_mieng(p, con, dich, o):
    """Chép miếng vá dich vào vùng o, hoà mép 4 điểm với phần còn lành."""
    w = np.clip(1 - nd.distance_transform_edt(~o) / 4, 0, 1)
    w[con & ~o] = 0
    return p * (1 - w[..., None]) + dich * w[..., None]


def va(p, m, tam_, det, rong=False, vong=()):
    """Vá chỗ bị che: chép một miếng xoay quanh tâm vòng trận (dẹt theo det), chỗ còn lại loang dần hoặc để trống."""
    h, w = m.shape
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    che = nd.binary_dilation(m, K8)
    goc = p
    p = p.copy()
    con = m.copy()

    def thu(sx, sy):
        trong = (sx >= 3) & (sx < w - 4) & (sy >= 3) & (sy < h - 4)
        return trong & (nd.map_coordinates(che.astype(np.float32), [sy, sx], order=1, cval=1) < .02)

    def lay(sx, sy):
        return np.stack([nd.map_coordinates(goc[..., c], [sy, sx], order=1) for c in range(4)], -1)

    def xoay(vung, c0, dt):
        nonlocal p, con
        dx, dy = xx - c0[0], (yy - c0[1]) / dt
        toa = {}
        for g in (90, -90, 45, -45, 180, 60, -60, 30, -30, 20, -20, 120, -120, 75, -75, 105, -105, 150, -150):
            t = np.deg2rad(g)
            sx, sy = dx * np.cos(t) - dy * np.sin(t) + c0[0], (dx * np.sin(t) + dy * np.cos(t)) * dt + c0[1]
            toa[g] = (sx, sy, thu(sx, sy))
        nhan, n = nd.label(vung, K8)
        for i in range(1, n + 1):
            r = nhan == i
            for _ in range(5):
                tot = max(toa, key=lambda g: (r & toa[g][2]).sum())  # hoà thì lấy góc đứng trước
                o = r & toa[tot][2]
                if o.sum() < 12:
                    break
                p = dat_mieng(p, con, lay(*toa[tot][:2]), o)
                con &= ~o
                r &= ~o

    for hop, c0, dt in vong:
        v = con & hop
        if c0 is None:
            if dt == (0, 0):
                p[v] = 0
                con &= ~v
                continue
            sx, sy = xx + dt[0], yy + dt[1]
            o = v & thu(sx, sy)
            p = dat_mieng(p, con, lay(sx, sy), o)
            con &= ~o
        else:
            xoay(v, c0, dt)
    if det:
        xoay(con.copy(), tam_, det)
    if con.any() and rong:
        p[con] = 0
        mem = nd.gaussian_filter(p, (1.5, 1.5, 0))
        vi = nd.gaussian_filter(con.astype(np.float32), 1.5)[..., None]
        p = p * (1 - vi) + mem * vi
    elif con.any():
        d = p.copy()
        d[con] = 0
        dem = (~con).astype(np.float32)
        out = np.zeros_like(p)
        co = np.zeros((h, w), bool)
        for s_ in (2, 4, 8, 14):
            mu, tr = nd.gaussian_filter(d, (s_, s_, 0)), nd.gaussian_filter(dem, s_)
            t = con & ~co & (tr > .12)
            out[t] = mu[t] / tr[t][:, None]
            co |= t
        p[con] = out[con]
        mem = nd.gaussian_filter(p, (1.5, 1.5, 0))
        vi = nd.gaussian_filter(con.astype(np.float32), 1)[..., None]
        p = p * (1 - vi) + mem * vi
    return p


def bo_fx():
    ra = {}
    for ten, (n, ds) in KHUNG.items():
        b = BO[n]
        g = anh(n)
        print('tk_' + ten)
        khung = []
        for so, tm, det, vas, xoas, *tc in ds:
            tc = tc[0] if tc else {}
            (X0, X1), (Y0, Y1) = b['X'][(so - 1) % 4], b['Y'][(so - 1) // 4]
            x0, x1, y0, y1 = round(X0 / PH) + 3, round(X1 / PH) - 3, b['gy'] + round(Y0 / PH) + 3, b['gy'] + round(Y1 / PH) - 3
            o = g[y0:y1, x0:x1]
            q = lambda X, Y: (X / PH - x0, Y / PH + b['gy'] - y0)
            c = q(*tm)
            nen = nen_giay(o)
            p = tach_giay(o, nen, 'dac' in tc, tc.get('toi', {1: 2, 2: 1}.get(n, 0)), 'giu' in tc)

            def o_hop(cac):
                r = np.zeros(o.shape[:2], bool)
                for hop in cac:
                    (a0, b0), (a1, b1) = q(hop[0], hop[1]), q(hop[2], hop[3])
                    r[max(0, int(b0)):max(0, int(np.ceil(b1))), max(0, int(a0)):max(0, int(np.ceil(a1)))] = True
                return r

            m, trang_ = o_hop(vas), o_hop(xoas)
            if 'xam' in tc:
                la, ln = color.rgb2lab(o / 255), color.rgb2lab(np.clip(nen, 0, 255) / 255)
                p[o_hop(tc['xam']) & ~nd.binary_dilation(la[..., 1] - ln[..., 1] < -11, K8)] = 0
            if so not in KHONG_NGUOI.get(ten, ()):
                m |= tim_nguoi(o, n, (int(c[0]), int(c[1])))
            p[trang_] = 0
            vong = [(o_hop([h_]), c0 and q(*c0), dt if c0 else (dt[0] / PH, dt[1] / PH)) for h_, c0, dt in tc.get('vong', ())]
            p = va(p, m & ~trang_, c, det, 'rong' in tc, vong)
            # mép vùng xoá và mép ô mờ dần
            mo = np.clip(nd.distance_transform_edt(np.pad(~trang_, 1)[1:-1, 1:-1]) / 4, 0, 1) if trang_.any() else 1
            h, w = m.shape
            yy, xx = np.mgrid[0:h, 0:w]
            vien = np.clip(np.minimum(np.minimum(xx, w - 1 - xx), np.minimum(yy, h - 1 - yy)) / 5, 0, 1)
            p = p * (mo * vien)[..., None]
            to = np.zeros((KF_H + 400, KF_W + 400, 4))
            oy, ox = round(200 + KF_H / 2 - c[1]), round(200 + KF_W / 2 - c[0])
            to[oy:oy + h, ox:ox + w] = p
            k = to[200:200 + KF_H, 200:200 + KF_W]
            al = k[..., 3:4]
            khung.append(np.dstack([np.clip(k[..., :3] / np.maximum(al, 1e-3), 0, 1) * 255, al * 255]).astype(np.uint8) * (al > .02))
        ra['tk_' + ten] = [x.astype(np.uint8) for x in khung]
    return ra


def tam(ds, cot, k, nen):
    """Ghép lưới xem thử."""
    w = max(d.shape[1] for d in ds)
    h = max(d.shape[0] for d in ds)
    hang = -(-len(ds) // cot)
    t = Image.new('RGBA', (cot * w, hang * h), nen)
    for i, d in enumerate(ds):
        im = Image.fromarray(d, 'RGBA')
        t.alpha_composite(im, ((i % cot) * w, (i // cot) * h))
    return t.resize((t.width * k, t.height * k), Image.NEAREST)


# ---------- chân dung ----------
LO_CD = {('phu_nu', 8): [(20, 53), (18, 50), (19, 56)], ('phu_nam', 1): [(23, 23)], ('phu_nam', 3): [(25, 23)]}


def bo_chan_dung():
    """photo_10: 15 bộ, mỗi bộ 10 y phục, ô 72. Bỏ nhãn đỏ, tách nền. Trả ô và khung mặt."""
    g = anh(10)
    ten = ['kiem_nu', 'the_nam', 'the_nu', 'phu_nam', 'phu_nu', 'dan_nam', 'dan_nu', 'huyet_nam', 'huyet_nu', 'quy_nam', 'quy_nu', 'doc_nam', 'doc_nu', 'anh_nam', 'anh_nu']
    ra = {}
    for r, t in enumerate(ten):
        ds = []
        for c in range(10):
            o = g[r * 72 + 1:r * 72 + 71, c * 72 + 1:c * 72 + 71].copy()
            if c == 0:  # nhãn đỏ (chỉ có ở ô đầu, 12 hàng trên): điểm đỏ tươi nhỏ → màu nền
                nen = nen_phang(o)
                yy, xx = np.mgrid[0:70, 0:70]
                nhan = (o[..., 0] - o[..., 1:].max(-1) > 12) & (o[..., 0] > 120) & (o[..., 1] - o[..., 2] < 18) & (yy < (8 if t.startswith('huyet') else 10)) & (xx < 42)
                nhan = nd.binary_dilation(nhan, K8)
                nhan[11:] = False
                o[nhan] = nen[nhan]
            m, *_r = tach_dang(o, True, -30, LO_CD.get((t, c), ()), 30 if t.startswith('quy') else 0)
            if c == 0:
                lb, n = nd.label(m, K8)
                for i in range(1, n + 1):
                    ys, xs = np.where(lb == i)
                    if ys.max() < 13 and len(ys) < 60:
                        m[lb == i] = False
            ds.append((o, m))
        mau = gom_mau(ds, 96)
        ra[t] = [sua_vien(np.dstack([k, m.astype(np.uint8) * 255])) for k, (_o, m) in zip(mau, ds)]
    return ra


# ---------- ghi ra ----------
FX_TS = {  # ms mỗi khung, neo, tỉ lệ so với điểm ảnh sprite
    'kiem': (110, 'san', 1.5), 'the': (110, 'dich', 1.4), 'phu': (130, 'dich', 1.4), 'dan': (120, 'dich', 1.4),
    'huyet': (115, 'san', 1.5), 'quy': (130, 'san', 1.4), 'doc': (110, 'san', 1.5), 'anh': (120, 'dich', 1.4),
}
CHUNG = {  # bộ nhỏ dùng chung, mượn khung của tuyệt kỹ: (bộ, thứ tự khung, ms, neo, tỉ lệ)
    'no': ('the', [5, 6], 90, 'dich', .8), 'khien': ('the', [1, 2], 120, 'ta', .8), 'hoi': ('dan', [1, 6], 130, 'ta', .8),
    'doc': ('doc', [1, 7], 130, 'dich', .7),
}


def luoi(ds, cot, w, h):
    t = Image.new('RGBA', (cot * w, -(-len(ds) // cot) * h))
    for i, d in enumerate(ds):
        t.paste(Image.fromarray(d, 'RGBA'), (i % cot * w, i // cot * h))
    return t


def ghi(sp, cd, fx):
    os.makedirs(RA, exist_ok=True)
    for f in os.listdir(RA):
        os.remove(f'{RA}/{f}')
    ts = ["// SINH TỰ ĐỘNG bởi tools/tach_tranh.py từ ảnh gốc của user. Đừng sửa tay.",
          "import type { PathId } from '../core/battle-types.ts';", '',
          "export type PoseId = 'dung' | 'di1' | 'di2' | 'thu' | 'danh' | 'phep' | 'thien';",
          'export type Box = [number, number, number, number];',
          "export type LookId = `${PathId}_${'nam' | 'nu'}`;", '',
          'export interface Sprite {', '  src: string;', '  w: number; // cỡ tấm', '  h: number;', '  poses: Record<PoseId, Box>; // mọi dáng cùng cỡ khung, nhìn sang phải',
          '  foot: [number, number]; // mốc chân trong khung', '}', '', 'export const SPRITES: Record<LookId, Sprite> = {']
    for ten in sorted(sp):
        khac = []  # dáng trùng nhau chỉ ghi một lần
        o = {}
        for p, d in sp[ten].items():
            i = next((i for i, k in enumerate(khac) if np.array_equal(k, d)), None)
            if i is None:
                i = len(khac)
                khac.append(d)
            o[p] = [i * O_W, 0, O_W, O_H]
        t = luoi(khac, len(khac), O_W, O_H)
        t.save(f'{RA}/nv_{ten}.webp', lossless=True, quality=100, method=6)
        ts.append(f"  {ten}: {{ src: 'tran/nv_{ten}.webp', w: {t.width}, h: {t.height}, poses: {{ " + ', '.join(f'{p}: {b}' for p, b in o.items()) + f' }}, foot: {list(CHAN)} }},')
    ts += ['};', '', '/** Y phục nhỏ theo cảnh giới hoặc thế lực: cot 0..9 (gốc, phàm, luyện khí, trắng vàng, tím bạc, đen vàng, tím, đỏ giáp, hoàng bào, hắc y). */',
           'export interface Portrait {', '  src: string;', '  w: number;', '  h: number;', '  frames: Box[]; // 10 y phục, cả người', '  heads: Box[]; // ô vuông quanh đầu, cùng thứ tự', '}', '', 'export const PORTRAITS: Record<LookId, Portrait> = {']
    cd = dict(cd)
    dung = sp['kiem_nam']['dung']
    cd['kiem_nam'] = [dung[O_H - 72 - 3:O_H - 3, CHAN[0] - 36:CHAN[0] + 36]] * 10  # ảnh gốc không có bộ này: dùng dáng đứng
    for ten in sorted(cd):
        ds = cd[ten]
        mot = all(d is ds[0] for d in ds)
        w, h = ds[0].shape[1], ds[0].shape[0]
        t = luoi(ds[:1] if mot else ds, 10, w, h)
        if mot:
            t = t.crop((0, 0, w, h))
        t.save(f'{RA}/cd_{ten}.webp', lossless=True, quality=100, method=6)
        fr = [[0 if mot else i * w, 0, w, h] for i in range(10)]
        he = []
        for (x, y, _w, _h), d in zip(fr, ds):
            m = d[..., 3] > 0
            giua = m[:, w // 2 - 7:w // 2 + 7].sum(1) >= 6
            tren = max(0, int(np.argmax(giua)) - 3)
            he.append([x + w // 2 - 16, y + tren, 32, 32])
        ts.append(f"  {ten}: {{ src: 'tran/cd_{ten}.webp', w: {t.width}, h: {t.height}, frames: {fr}, heads: {he} }},")
    ts += ['};', '', 'export interface Fx {', '  src: string;', '  w: number;', '  h: number;', '  frames: Box[]; // cùng cỡ, tâm hiệu ứng ở giữa khung', '  ms: number; // mỗi khung',
           "  anchor: 'dich' | 'ta' | 'san';", '  blend?: string;', '  scale?: number; // so với độ phóng của sprite', '}', '', 'export const FX: Record<string, Fx> = {']
    for ten, ds in fx.items():
        k = ten[3:]
        t = luoi(ds, 4, KF_W, KF_H)
        t.save(f'{RA}/{ten}.webp', quality=88, alpha_quality=95, method=6)
        fr = [[i % 4 * KF_W, i // 4 * KF_H, KF_W, KF_H] for i in range(len(ds))]
        ms, neo, tl = FX_TS[k]
        dong = lambda ten_, fr_, ms_, neo_, tl_: f"  {ten_}: {{ src: 'tran/{ten}.webp', w: {t.width}, h: {t.height}, frames: {fr_}, ms: {ms_}, anchor: '{neo_}', scale: {tl_} }},"
        ts.append(dong(ten, fr, ms, neo, tl))
        for c, (bo, tt, ms2, neo2, tl2) in CHUNG.items():
            if bo == k:
                ts.append(dong(c, [fr[i] for i in tt], ms2, neo2, tl2))
    ts += ['};', '']
    open(f'{DU_AN}/src/data/art.ts', 'w', encoding='utf-8', newline='').write('\n'.join(ts))
    print('tổng', sum(os.path.getsize(f'{RA}/{f}') for f in os.listdir(RA)) // 1024, 'KB')


if __name__ == '__main__':
    sp = bo_sprite()
    fx = bo_fx()
    cd = bo_chan_dung()
    ghi(sp, cd, fx)
    if XEM:
        for t, ds in fx.items():
            for nen, duoi in (('#e9dcbc', 's'), ('#20242c', 't')):
                tam(ds, 4, 2, nen).convert('RGB').save(f'{XEM}/{t}_{duoi}.png')
        ds = [d for t in cd.values() for d in t]
        tam(ds, 10, 3, '#e9dcbc').convert('RGB').save(f'{XEM}/cd.png')
        ten = DAU + ['kiem_nam', 'the_nam']
        for j in range(0, 16, 2):
            ds = [sp[t][p] for t in ten[j:j + 2] for p in DANG]
            tam(ds, 7, 3, '#e9dcbc').convert('RGB').save(f'{XEM}/sp{j}.png')
            tam(ds, 7, 3, '#b040c0').convert('RGB').save(f'{XEM}/sq{j}.png')
