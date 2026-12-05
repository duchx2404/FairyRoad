// Gộp võ hồn: bảng võ hồn (vo_hon.ts) cộng võ hồn sinh từ loài hồn thú chưa có trong bảng.
import { HON_THU } from './hon_thu.ts';
import type { HonThuDef, VoHonDef } from './kieu.ts';
import { VO_HON } from './vo_hon.ts';

/** Phẩm võ hồn sinh từ loài hồn thú, theo niên hạn cao nhất loài đó đạt được. */
export const phamTuNam = (max: number): number => (max <= 100 ? 0 : max <= 1000 ? 1 : max <= 10000 ? 2 : max < 100000 ? 3 : 4);

const tuHonThu = (t: HonThuDef): VoHonDef => ({
  id: t.id, ten: t.ten, nhom: t.nhom === 'thuc' ? 'thuc' : 'thu', pham: phamTuNam(t.nam[1]), hop: t.huong, nguon: 'hon_thu',
});

const co = new Set(VO_HON.map((v) => v.id));
// Chỉ loài đã có nguồn chắc mới sinh võ hồn; loài cần tra chờ user duyệt.
export const VO_HON_DU: VoHonDef[] = [...VO_HON, ...HON_THU.filter((t) => t.chac && !co.has(t.voHon ?? t.id)).map(tuHonThu)];
