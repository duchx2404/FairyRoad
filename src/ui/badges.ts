// Dấu địa điểm: ấn vuông khắc góc, nền màu theo loại, hình trắng; viền ngoài báo độ hiểm. Tất cả vẽ bằng mã.

export interface KindStyle {
  name: string;
  color: string;
  size: number; // cạnh ấn (điểm ảnh)
  dot: number; // từ mức phóng này hiện chấm
  badge: number; // từ mức phóng này hiện ấn
}

export const KIND: Record<string, KindStyle> = {
  kinh: { name: 'Kinh đô', color: '#a8261d', size: 34, dot: 0, badge: 0 },
  tong: { name: 'Tông môn', color: '#4b3a8f', size: 28, dot: 0.4, badge: 1 },
  thanh: { name: 'Thành', color: '#b4492f', size: 28, dot: 0.5, badge: 1.3 },
  cho: { name: 'Phường thị', color: '#b9831c', size: 26, dot: 0.8, badge: 1.6 },
  quan: { name: 'Quan ải', color: '#5a5f66', size: 26, dot: 0.8, badge: 1.6 },
  bicanh: { name: 'Bí cảnh', color: '#8f2f86', size: 26, dot: 0.9, badge: 1.8 },
  linhmach: { name: 'Linh mạch', color: '#1d82a3', size: 26, dot: 0.9, badge: 1.8 },
  tran: { name: 'Trấn', color: '#c2763a', size: 25, dot: 1.2, badge: 2.1 },
  khoang: { name: 'Khoáng mạch', color: '#7d5a2c', size: 24, dot: 1.2, badge: 2.2 },
  hang: { name: 'Sào huyệt', color: '#7b1d1d', size: 25, dot: 1.2, badge: 2.2 },
  ditich: { name: 'Di tích', color: '#77648c', size: 24, dot: 1.2, badge: 2.3 },
  thon: { name: 'Thôn', color: '#9c7b4d', size: 23, dot: 1.7, badge: 2.4 },
  dao: { name: 'Đảo', color: '#2c7f74', size: 23, dot: 1.3, badge: 2.4 },
  nui: { name: 'Núi', color: '#646a73', size: 23, dot: 1.7, badge: 2.6 },
  dam: { name: 'Đầm', color: '#3b7480', size: 23, dot: 1.7, badge: 2.6 },
  samac: { name: 'Sa mạc', color: '#bd9645', size: 23, dot: 1.7, badge: 2.6 },
  rung: { name: 'Rừng', color: '#38703f', size: 22, dot: 1.9, badge: 2.8 },
  coc: { name: 'Cốc', color: '#6f7f45', size: 22, dot: 1.9, badge: 2.8 },
  dong: { name: 'Động', color: '#54493f', size: 22, dot: 1.9, badge: 2.8 },
};

/** Viền theo độ hiểm 0..5. */
export const RING = ['#6f9a5d', '#b3a545', '#d18a2c', '#c9532a', '#a3242b', '#5c1450'];

// Hình trên lưới 24 × 24. '*' ở đầu: tô đặc; không có: vẽ nét.
const GLYPH: Record<string, string[]> = {
  kinh: ['*M3 9c4-.6 7-2.4 9-5.5 2 3.1 5 4.9 9 5.5l-1 1.8H4z', '*M6 12h12l2 2.4H4z', 'M6 15v5.5M18 15v5.5M3.5 20.5h17', '*M10 15.5h4v5h-4z'],
  tong: ['*M12 2.5l4.2 4H7.8z', '*M6.5 8h11l2 3h-15z', '*M4.5 12.5h15l2 3h-19z', 'M7.5 16v5M16.5 16v5M12 16v5M4 21h16'],
  thanh: ['*M3.5 6.5h3V9h2.6V6.500h5.800V9h2.600V6.500h3V20.500h-6V16a2.500 2.500 0 0 0-5 0v4.500h-6z'],
  tran: ['*M2.500 12L8 7l5.500 5v8h-3.500v-4H6v4H2.500z', '*M12 8.600L16 5l5.500 5v10h-6V11.600z'],
  thon: ['*M3 12.500L12 5l9 7.500h-2.500v7.500h-4.500v-5h-4v5H5.500v-7.500z'],
  cho: ['*M3.500 5h17l1.500 5a2.400 2.400 0 0 1-4.800 0 2.400 2.400 0 0 1-4.800 0 2.400 2.400 0 0 1-4.800 0A2.400 2.400 0 0 1 2 10z', 'M5 13v7.500h14V13', 'M9 16.500h6'],
  quan: ['*M7 4h2v2h2V4h2v2h2V4h2v5H7z', '*M8 10h8l1.500 10.500h-3.500V17a2 2 0 0 0-4 0v3.500H6.500z', 'M2 20.500h4M18 20.500h4'],
  bicanh: ['M12 12c0-1.600 2.600-1.600 2.600.6 0 2.700-4.600 3-5.400-.4C8.200 8.300 13 6 16 8.600c3.600 3.200 1.600 9.400-4 9.800-6 .4-9-5.800-6.200-10.600C7.600 4.700 11 3.400 14 3.800'],
  linhmach: ['*M12 2.500l4.500 6L12 21.500 7.500 8.500z', 'M4.500 10l2.500 8M19.500 10L17 18', 'M9 8.500h6'],
  khoang: ['M5 8.500C8.500 4 15.500 4 19 8.500', 'M12 6L12 20.500', '*M3 10.500l3.500-4 1.500 1.700zM21 10.500l-3.500-4-1.500 1.700z'],
  hang: ['*M3 7c3-2 15-2 18 0-.5 4-1.500 5.500-2.500 9-1-2.500-1.500-4.500-3-5.500-.8 3-1.800 6.500-3.500 10-1.700-3.500-2.700-7-3.500-10-1.500 1-2 3-3 5.500C4.500 12.500 3.500 11 3 7z'],
  ditich: ['*M5 4h6v2H10l.5 12H5.500L6 6H5z', '*M14 11l4-1.500.7 8.500H14z', 'M3 20.500h18'],
  dao: ['*M2.500 17c2.500-3.500 5.500-4.500 9.500-4.500s7 1 9.500 4.500z', 'M12 12.500C11.500 9 12 7 13.500 5M13.500 5c-2-1.500-4-1-5.500.5M13.500 5c2-1 4-.5 5 1.500M13.500 5c.5-1.500 2-2.500 3.500-2', 'M2.500 20.500c2-1.300 3.500-1.300 5 0s3 1.300 4.500 0 3-1.300 4.500 0 3 1.300 5 0'],
  nui: ['*M2 20L9 6l3.600 6.600L15 9l7 11z'],
  dam: ['M6 14V5M10 14V7M15 14V4M19 14V8', '*M5 4h2v4H5zM14 3h2v4h-2z', 'M2.500 17c2-1.300 3.500-1.300 5 0s3 1.300 4.500 0 3-1.300 4.500 0 3 1.300 5 0M5 20.500c1.500-1 3-1 4.500 0s3 1 4.500 0 3-1 4.500 0'],
  samac: ['*M17 8.500a3 3 0 1 1 0-6 3 3 0 0 1 0 6z', '*M2 20.500C5 14 9 12.500 12.500 16c2.500-3 6-2.500 9.500 4.500z'],
  rung: ['*M8 3l4.500 6H10l3.500 5H9v6.500H7V14H2.500L6 9H3.500z', '*M16.500 7l4 5.500h-2l3 4.500H17.500v3.500h-2V17H13l2.500-4.500h-2.500z'],
  coc: ['*M1.500 20.500L6 4.500l5 16zM22.500 20.500l-4.500-16-5 16z', 'M12 4c-1.600 2.200 1.600 3.600 0 6'],
  dong: ['*M2.500 20.500C3 10 7 4.500 12 4.500s9 5.500 9.500 16h-5c0-5-1.500-8-4.500-8s-4.500 3-4.500 8z'],
};

/** Khung ấn: hình vuông khắc lõm bốn góc. */
function seal(c: CanvasRenderingContext2D, x: number, y: number, s: number, r: number): void {
  c.beginPath();
  c.moveTo(x + r, y);
  c.lineTo(x + s - r, y); c.quadraticCurveTo(x + s - r, y + r, x + s, y + r);
  c.lineTo(x + s, y + s - r); c.quadraticCurveTo(x + s - r, y + s - r, x + s - r, y + s);
  c.lineTo(x + r, y + s); c.quadraticCurveTo(x + r, y + s - r, x, y + s - r);
  c.lineTo(x, y + r); c.quadraticCurveTo(x + r, y + r, x + r, y);
  c.closePath();
}

const cache = new Map<string, HTMLCanvasElement>();
const PAD = 3;

/** Ấn vẽ sẵn cho một loại, độ hiểm và độ rõ (đã tới / mới nghe nói). */
export function badge(kind: string, danger: number, known: boolean, dpr: number): HTMLCanvasElement {
  const key = `${kind}:${danger}:${known}:${dpr}`;
  const old = cache.get(key);
  if (old) return old;
  const k = KIND[kind], el = document.createElement('canvas'), full = k.size + PAD * 2, s = k.size;
  el.width = el.height = Math.ceil(full * dpr);
  const c = el.getContext('2d')!;
  c.scale(dpr, dpr);
  c.translate(PAD, PAD);
  const r = s * 0.13;
  // viền độ hiểm, rồi viền kem, rồi mặt ấn
  seal(c, -2, -2, s + 4, r + 1);
  c.fillStyle = RING[danger] ?? '#8d8473'; // chưa tới thì chưa biết độ hiểm
  c.fill();
  seal(c, -0.6, -0.6, s + 1.2, r);
  c.fillStyle = '#f6efdd';
  c.fill();
  seal(c, 1.2, 1.2, s - 2.4, r * 0.8);
  c.fillStyle = known ? k.color : '#f6efdd';
  c.fill();
  if (!known) { c.strokeStyle = k.color; c.lineWidth = 1.4; c.stroke(); }
  // hình
  const g = s * 0.72;
  c.translate((s - g) / 2, (s - g) / 2);
  c.scale(g / 24, g / 24);
  c.fillStyle = c.strokeStyle = known ? '#fffaf0' : k.color;
  c.lineWidth = 1.9;
  c.lineCap = c.lineJoin = 'round';
  for (const d of GLYPH[kind] ?? []) {
    const p = new Path2D(d.startsWith('*') ? d.slice(1) : d);
    if (d.startsWith('*')) c.fill(p);
    else c.stroke(p);
  }
  cache.set(key, el);
  return el;
}
export const badgeSize = (kind: string): number => KIND[kind].size + PAD * 2;

/** Hình nhỏ cho chú giải và bảng bên. */
export function badgeSvg(kind: string, px = 26): string {
  const k = KIND[kind];
  if (!k) return '';
  const body = (GLYPH[kind] ?? []).map((d) => (d.startsWith('*') ? `<path d="${d.slice(1)}" fill="#fffaf0"/>` : `<path d="${d}" fill="none" stroke="#fffaf0" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>`)).join('');
  return `<svg class="seal" width="${px}" height="${px}" viewBox="0 0 34 34" aria-hidden="true"><rect x="1" y="1" width="32" height="32" rx="4" fill="${k.color}" stroke="#f6efdd" stroke-width="1.6"/><g transform="translate(5 5)">${body}</g></svg>`;
}

/** Cọc đánh dấu người chơi: giọt đỏ có bóng người, đầu nhọn chỉ xuống nơi đang đứng. */
export function drawPlayer(c: CanvasRenderingContext2D, x: number, y: number): void {
  c.save();
  c.translate(x, y);
  c.beginPath();
  c.moveTo(0, 0);
  c.bezierCurveTo(-5, -9, -14, -14, -14, -25);
  c.arc(0, -25, 14, Math.PI, 0);
  c.bezierCurveTo(14, -14, 5, -9, 0, 0);
  c.closePath();
  c.fillStyle = '#b3201a';
  c.strokeStyle = '#fbf4e2';
  c.lineWidth = 2.2;
  c.shadowColor = 'rgba(40,20,10,.45)';
  c.shadowBlur = 5;
  c.shadowOffsetY = 2;
  c.fill();
  c.shadowColor = 'transparent';
  c.stroke();
  c.fillStyle = '#fffaf0';
  c.beginPath(); c.arc(0, -31, 4, 0, 7); c.fill();
  c.beginPath(); c.moveTo(0, -27); c.bezierCurveTo(7, -26, 7, -20, 8, -16.500); c.lineTo(-8, -16.500); c.bezierCurveTo(-7, -20, -7, -26, 0, -27); c.fill();
  c.restore();
}
