// Mảnh HTML dùng chung: thoát ký tự, số, nút, năm tháng.
export const esc = (s: unknown): string => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
export const num = (x: number, d = 1): string => x.toFixed(d).replace(/\.0+$/, '').replace('.', ',');
export const pct = (x: number): string => `${num(x * 100)}%`;
/** Linh thạch, công: ngắt hàng nghìn. */
export const coin = (x: number): string => Math.round(x).toLocaleString('vi-VN');
export const btn = (act: string, text: string, off = false, main = false, arg = '', why = ''): string =>
  `<button data-act="${act}" data-arg="${esc(arg)}" ${off ? 'disabled' : ''} ${why ? `title="${esc(why)}"` : ''} class="${main ? 'main' : ''}">${esc(text)}</button>`;
export const years = (y: number): string => (y < 1 / 12 ? `${Math.max(1, Math.round(y * 360))} ngày` : y < 1 ? `${Math.round(y * 12)} tháng` : `${num(y)} năm`);
/** Ngày tháng cụ thể (user 2026-12-07). Lịch của thế giới kiểu âm lịch: năm 360 ngày, 12 tháng mỗi tháng 30 ngày, nên tháng
 *  đúng 1/12 năm như mọi chỗ khác của game (lương tháng, bảo khố), mùa đúng 3 tháng (xuân 1-3, hạ 4-6, thu 7-9, đông 10-12),
 *  một ngày là 1/360 năm (NGAY_NAM). "ngày 15 tháng 6 năm 1000 (mùa hạ)". */
export function ngayThang(y: number): string {
  const nam = Math.floor(y + 1e-9), d = Math.min(359, Math.floor((y - nam) * 360 + 1e-6)), t = Math.floor(d / 30);
  return `ngày ${(d % 30) + 1} tháng ${t + 1} năm ${nam} (mùa ${['xuân', 'hạ', 'thu', 'đông'][Math.floor(t / 3)]})`;
}
