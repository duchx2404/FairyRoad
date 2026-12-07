// Mảnh HTML dùng chung: thoát ký tự, số, nút, năm tháng.
export const esc = (s: unknown): string => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
export const num = (x: number, d = 1): string => x.toFixed(d).replace(/\.0+$/, '').replace('.', ',');
export const pct = (x: number): string => `${num(x * 100)}%`;
/** Linh thạch, công: ngắt hàng nghìn. */
export const coin = (x: number): string => Math.round(x).toLocaleString('vi-VN');
export const btn = (act: string, text: string, off = false, main = false, arg = '', why = ''): string =>
  `<button data-act="${act}" data-arg="${esc(arg)}" ${off ? 'disabled' : ''} ${why ? `title="${esc(why)}"` : ''} class="${main ? 'main' : ''}">${esc(text)}</button>`;
export const years = (y: number): string => (y < 1 / 12 ? `${Math.max(1, Math.round(y * 365))} ngày` : y < 1 ? `${Math.round(y * 12)} tháng` : `${num(y)} năm`);
/** Ngày tháng cụ thể (user 2026-12-07): năm 365 ngày (như years()), tháng dài như lịch thường; mùa theo tháng (xuân 1-3, hạ 4-6,
 *  thu 7-9, đông 10-12). "ngày 15 tháng 6 năm 1000 (mùa hạ)". */
const DAI_THANG = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
export function ngayThang(y: number): string {
  const nam = Math.floor(y + 1e-9);
  let d = Math.min(364, Math.floor((y - nam) * 365 + 1e-6)), t = 0;
  while (d >= DAI_THANG[t]) d -= DAI_THANG[t++];
  return `ngày ${d + 1} tháng ${t + 1} năm ${nam} (mùa ${['xuân', 'hạ', 'thu', 'đông'][Math.floor(t / 3)]})`;
}
/** Mốc thời gian: năm và mùa. */
export const season = (y: number): string => `mùa ${['xuân', 'hạ', 'thu', 'đông'][Math.min(3, Math.floor((y - Math.floor(y)) * 4 + 1e-6))]} năm ${Math.floor(y)}`;
