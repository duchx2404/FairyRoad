// Tiền. Tu tiên: linh thạch (số nguyên). Hồn sư: kim, ngân, đồng hồn tệ (user chốt 2026-12-06), 1 kim = 10 ngân = 100 đồng;
// trong mã lưu bằng kim (có phần lẻ tới đồng).
import { isHonSu } from '../data/realms.ts';

export const DONG_MOI_KIM = 100;
/** Làm tròn tới đồng. */
export const roundTien = (kim: number): number => Math.round(kim * DONG_MOI_KIM) / DONG_MOI_KIM;
/** "3 kim 2 ngân 5 đồng"; không có thì "0 đồng". */
export function tien(kim: number): string {
  const am = kim < 0, d = Math.round(Math.abs(kim) * DONG_MOI_KIM);
  const k = Math.floor(d / 100), n = Math.floor((d % 100) / 10), dg = d % 10;
  const s = [k && `${k.toLocaleString('vi-VN')} kim`, n && `${n} ngân`, dg && `${dg} đồng`].filter(Boolean).join(' ') || '0 đồng';
  return am ? `−${s}` : s;
}
/** Dòng thay đổi tiền trong kết quả: "Linh thạch +5" hoặc "Hồn tệ +1 kim 5 ngân". */
/** Số tiền theo thế giới: hồn sư "10 kim" (kim hồn tệ), tu tiên "10 linh thạch". */
export const soTien = (n: number): string => (isHonSu() ? tien(n) : `${n} linh thạch`);
/** Tên đồng tiền theo thế giới. */
export const tenTien = (): string => (isHonSu() ? 'hồn tệ' : 'linh thạch');
export function tienNote(add: number): string {
  if (!isHonSu()) return `Linh thạch ${add >= 0 ? '+' : ''}${add}`;
  return `Hồn tệ ${add >= 0 ? '+' : '−'}${tien(Math.abs(add))}`;
}
