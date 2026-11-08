"""Dựng pool họ/tên cho FairyRoad từ bảng tên NPC của Tale of Immortal (鬼谷八荒).

Nguồn: NpcNameFirst.json (họ, có trọng số) + NpcNameLast.json (tên riêng theo giới)
trong bộ công cụ mod của game, đọc Hán-Việt qua hanviet_dict.json của bản Việt hoá.
Kết quả: src/data/name-pool.ts (chỉ chữ Việt, không còn chữ Hán).

Chạy: python tools/build_name_pool.py
"""
import json, re, sys
from pathlib import Path

TOI = Path(r'D:/Tale of Immortal/QCBH')
JSON_DIR = TOI / 'Mod/modFQA/配置修改教程/配置（只读）Json格式'
HV_DICT = TOI / 'Mods/hanviet_dict.json'
OUT = Path(__file__).resolve().parent.parent / 'src/data/name-pool.ts'

# Từ điển Việt hoá dịch nghĩa một số chữ thay vì đọc Hán-Việt; sửa lại cho tên người.
FIX = {
    '易': 'Dịch', '满': 'Mãn', '时': 'Thời', '方': 'Phương', '天': 'Thiên', '人': 'Nhân',
    '年': 'Niên', '爽': 'Sảng', '宽': 'Khoan', '书': 'Thư', '力': 'Lực', '健': 'Kiện',
    '采': 'Thái', '诚': 'Thành', '闲': 'Nhàn', '雨': 'Vũ', '晴': 'Tình', '名': 'Danh',
    '柠': 'Ninh', '格': 'Cách', '雄': 'Hùng', '暖': 'Noãn', '绮': 'Ỷ', '代': 'Đại',
    '亘': 'Hằng', '畅': 'Sướng', '量': 'Lượng', '运': 'Vận', '莞': 'Hoản', '藉': 'Tạ',
    '不': 'Bất', '单': 'Thiện', '澹': 'Đạm',
}
# Chữ đa âm: đọc khác khi làm tên riêng.
GIVEN_FIX = {'乐': 'Lạc', '沈': 'Trầm'}
# Họ kép đọc theo lệ riêng.
SUR_FIX = {'闻人': 'Văn Nhân', '尉迟': 'Uất Trì', '长孙': 'Trưởng Tôn', '第五': 'Đệ Ngũ', '东方': 'Đông Phương', '诸葛': 'Gia Cát'}
# Họ lỗi/không dùng trong game gốc (trọng số 0) hoặc chữ in sai.
SUR_DROP = {'殴'}
# Tên mang nghĩa xấu hoặc là chữ công trình/đồ vật (kho, tháp, trại, xưởng...).
GIVEN_DROP_CHARS = set('卉偿扎场呼疾库塔厂贬瓦闸喇寨贫囡奴痴浑僳彨')


def load(p):
    return json.loads(p.read_text(encoding='utf-8-sig'))


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    first = load(JSON_DIR / 'NpcNameFirst.json')
    last = load(JSON_DIR / 'NpcNameLast.json')
    hv = load(HV_DICT)
    hv.update(FIX)

    def read(s, extra=None):
        return ' '.join((extra or {}).get(c) or hv[c] for c in s)

    surs, rare, seen = [], [], set()
    for x in first:
        n, w = x['name'], int(x['weight'])
        if w == 0 or n in SUR_DROP:
            continue
        v = SUR_FIX.get(n) or read(n)
        if v in seen:
            continue
        seen.add(v)
        (rare if w < 100 else surs).append(v)

    given = {'1': [], '2': []}
    gseen = {'1': set(), '2': set()}
    for x in last:
        n, g = x['name'], x['gender']
        if g not in given or set(n) & GIVEN_DROP_CHARS:
            continue
        v = read(n, GIVEN_FIX)
        if v.lower() in gseen[g]:
            continue
        gseen[g].add(v.lower())
        given[g].append(v)

    out = [
        '// Sinh tự động bởi tools/build_name_pool.py từ bảng tên NPC của Tale of Immortal.',
        '// Không sửa tay: sửa script rồi chạy lại.',
        f'/** Họ phổ biến (trọng số 100 trong game gốc): {len(surs)} họ. */',
        f'export const TOI_SURN = {json.dumps(surs, ensure_ascii=False)};',
        f'/** Họ hiếm (trọng số 50), phần lớn là họ kép: {len(rare)} họ. */',
        f'export const TOI_SURN_RARE = {json.dumps(rare, ensure_ascii=False)};',
        f'/** Tên riêng nam: {len(given["1"])} tên. */',
        f'export const TOI_MALE = {json.dumps(given["1"], ensure_ascii=False)};',
        f'/** Tên riêng nữ: {len(given["2"])} tên. */',
        f'export const TOI_FEM = {json.dumps(given["2"], ensure_ascii=False)};',
        '',
    ]
    text = '\n'.join(out)
    if re.search(r'[\u3400-\u9fff]', text):
        sys.exit('Còn chữ Hán trong kết quả')
    OUT.write_text(text, encoding='utf-8', newline='\n')
    print(f'{OUT}: họ {len(surs)} + hiếm {len(rare)}, nam {len(given["1"])}, nữ {len(given["2"])}')


if __name__ == '__main__':
    main()
