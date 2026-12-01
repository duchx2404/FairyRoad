// Mảnh HTML dùng chung: thoát ký tự, số, nút, năm tháng.
export const esc = (s: unknown): string => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
export const num = (x: number, d = 1): string => x.toFixed(d).replace(/\.0+$/, '').replace('.', ',');
export const pct = (x: number): string => `${num(x * 100)}%`;
/** Linh thạch, công: ngắt hàng nghìn. */
export const coin = (x: number): string => Math.round(x).toLocaleString('vi-VN');
export const btn = (act: string, text: string, off = false, main = false, arg = '', why = ''): string =>
  `<button data-act="${act}" data-arg="${esc(arg)}" ${off ? 'disabled' : ''} ${why ? `title="${esc(why)}"` : ''} class="${main ? 'main' : ''}">${esc(text)}</button>`;
export const years = (y: number): string => (y < 1 / 12 ? `${Math.max(1, Math.round(y * 365))} ngày` : y < 1 ? `${Math.round(y * 12)} tháng` : `${num(y)} năm`);
/** Mốc thời gian: năm và mùa. */
export const season = (y: number): string => `mùa ${['xuân', 'hạ', 'thu', 'đông'][Math.min(3, Math.floor((y - Math.floor(y)) * 4 + 1e-6))]} năm ${Math.floor(y)}`;
