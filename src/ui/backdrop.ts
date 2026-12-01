// Nền sân đấu: trời giấy, dải núi xa, cây và mặt đất, ghép từ bộ hình của bản đồ theo loại nơi và địa hình quanh đó.
import type { PlaceDef, World } from '../core/world.ts';
import { INK, rnd, shape, smooth, TINT, type Shape } from './terrain.ts';

/** Đường chân trời, phần chiều cao sân. */
export const HORIZON = 0.42;
type C = CanvasRenderingContext2D;
type Pen = { c: C; w: number; h: number; hy: number; u: number; r: (k: number) => number };

const CAVE = ['hang', 'dong', 'khoang'];
const TOWN = ['kinh', 'thanh', 'tran', 'thon', 'cho', 'quan', 'tong', 'toc'];

/** Địa hình chiếm nhiều nhất quanh nơi này; loại nơi nói rõ thì theo loại. */
function groundOf(world: World, p: PlaceDef): string {
  if (p.kind === 'samac') return 'd';
  const m = world.def.map, n: Record<string, number> = {};
  if (m) {
    const cx = Math.floor(p.x / m.cell), cy = Math.floor(p.y / m.cell);
    for (let y = cy - 3; y <= cy + 3; y++) for (let x = cx - 3; x <= cx + 3; x++) {
      const t = x < 0 || y < 0 || x >= m.w || y >= m.h ? '~' : m.terrain[y * m.w + x];
      if (TINT[t]) n[t] = (n[t] ?? 0) + (x === cx && y === cy ? 8 : 1);
    }
  }
  const best = Object.entries(n).sort((a, b) => b[1] - a[1])[0]?.[0] ?? '.';
  return best === 's' || best === 'd' ? best : p.kind === 'rung' ? 'f' : p.kind === 'nui' ? 'm' : best;
}

const rgb = ([r, g, b]: readonly number[], k = 1, a = 1): string => `rgba(${r * k | 0},${g * k | 0},${b * k | 0},${a})`;
function put(p: Pen, kind: Shape, x: number, y: number, s: number, seed: number, alpha = 1): void {
  p.c.globalAlpha = alpha;
  p.c.drawImage(shape(kind, seed * 131 + 7, Math.min(420, s * 1.5)), x - s / 2, y - s * 0.95, s, s);
  p.c.globalAlpha = 1;
}
function poly(c: C, pts: readonly (readonly [number, number])[], fill: string, line?: string, lw = 1.6): void {
  c.beginPath();
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.closePath();
  c.fillStyle = fill;
  c.fill();
  if (line) { c.strokeStyle = line; c.lineWidth = lw; c.stroke(); }
}
/** Sương giấy phủ ngang, đậm nhất ở giữa dải. */
function mist({ c, w }: Pen, y: number, size: number, a: number): void {
  const g = c.createLinearGradient(0, y - size, 0, y + size);
  g.addColorStop(0, 'rgba(246,238,218,0)'); g.addColorStop(0.5, `rgba(246,238,218,${a})`); g.addColorStop(1, 'rgba(246,238,218,0)');
  c.fillStyle = g;
  c.fillRect(0, y - size, w, size * 2);
}
/** Mây cuộn nét mảnh. */
function cloud(c: C, x: number, y: number, s: number): void {
  c.strokeStyle = 'rgba(93,81,66,.34)'; c.lineWidth = 1.5; c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x - s, y); c.lineTo(x + s * 0.9, y);
  c.moveTo(x - s * 0.62, y); c.arc(x - s * 0.38, y - s * 0.02, s * 0.24, Math.PI, 0.2);
  c.moveTo(x - s * 0.2, y - s * 0.16); c.arc(x + s * 0.1, y - s * 0.12, s * 0.32, Math.PI * 1.05, 0.35);
  c.moveTo(x + s * 0.3, y - s * 0.1); c.arc(x + s * 0.14, y - s * 0.08, s * 0.15, 0, Math.PI * 1.5);
  c.moveTo(x + s * 0.38, y - s * 0.05); c.arc(x + s * 0.55, y - s * 0.02, s * 0.18, Math.PI * 1.1, 0.1);
  c.moveTo(x - s * 0.5, y + s * 0.13); c.lineTo(x + s * 0.4, y + s * 0.13);
  c.stroke();
}

function sky(p: Pen): void {
  const { c, w, hy, u, r } = p, g = c.createLinearGradient(0, 0, 0, hy + 30);
  g.addColorStop(0, '#e2d3b1'); g.addColorStop(0.55, '#efe3c6'); g.addColorStop(1, '#f7f0de');
  c.fillStyle = g;
  c.fillRect(0, 0, w, hy + 40);
  const sx = w * (0.3 + r(3) * 0.4), sy = hy * 0.36, sr = 34 * u;
  c.fillStyle = 'rgba(186,74,48,.2)'; c.beginPath(); c.arc(sx, sy, sr, 0, 7); c.fill();
  c.strokeStyle = 'rgba(150,60,40,.26)'; c.lineWidth = 1.2; c.beginPath(); c.arc(sx, sy, sr * 1.22, 0, 7); c.stroke();
  for (let i = 0; i < 4; i++) cloud(c, w * (0.1 + 0.27 * i + r(i + 10) * 0.08), hy * (0.2 + r(i + 20) * 0.3), (44 + r(i + 30) * 34) * u);
}

/** Dải núi vẽ đặc lên lớp riêng rồi mới nhạt đi, để núi trước che núi sau. */
function range(p: Pen, kind: Shape, n: number, size: number, base: number, alpha: number, salt: number): void {
  const el = document.createElement('canvas'), k = p.c.getTransform().a;
  el.width = p.w * k; el.height = (base + 20) * k;
  const c = el.getContext('2d')!;
  c.scale(k, k);
  const items = Array.from({ length: n }, (_, i) => ({ i, y: base + p.r(salt + 50 + i) * 8 })).sort((a, b) => a.y - b.y);
  for (const { i, y } of items) put({ ...p, c }, kind, p.w * ((i + 0.5 + (p.r(salt + i) - 0.5) * 0.8) / n), y, size * (0.75 + p.r(salt + 90 + i) * 0.5), salt + i);
  p.c.globalAlpha = alpha;
  p.c.drawImage(el, 0, 0, p.w, base + 20);
  p.c.globalAlpha = 1;
}

function ground(p: Pen, tint: readonly number[], snow: boolean): void {
  const { c, w, h, hy, u, r } = p, edge = (x: number) => hy + (smooth(x / 110 / u, 3, 5) - 0.5) * 16 * u;
  c.beginPath(); c.moveTo(0, edge(0));
  for (let x = 0; x <= w; x += 10) c.lineTo(x, edge(x));
  c.lineTo(w, h); c.lineTo(0, h); c.closePath();
  const g = c.createLinearGradient(0, hy, 0, h);
  g.addColorStop(0, rgb(tint, 1.06)); g.addColorStop(0.4, rgb(tint, 1)); g.addColorStop(1, rgb(tint, 0.8));
  c.fillStyle = g; c.fill();
  c.strokeStyle = 'rgba(93,81,66,.5)'; c.lineWidth = 1.6;
  c.beginPath(); for (let x = 0; x <= w; x += 10) (x ? c.lineTo : c.moveTo).call(c, x, edge(x)); c.stroke();
  // Mảng đất loang đậm nhạt.
  for (let i = 0; i < 16; i++) {
    const t = r(1500 + i), x = r(1520 + i) * w, y = hy + 16 + t * (h - hy), rx = (60 + r(1540 + i) * 130) * u * (0.5 + t), ry = rx * 0.2;
    c.beginPath();
    for (let a = 0; a <= 24; a++) { const q = (a / 24) * Math.PI * 2, n = 0.75 + smooth(Math.cos(q) * 1.6 + i * 9, Math.sin(q) * 1.6, 6) * 0.5; (a ? c.lineTo : c.moveTo).call(c, x + Math.cos(q) * rx * n, y + Math.sin(q) * ry * n); }
    c.fillStyle = i % 2 ? rgb(tint, 0.9, 0.5) : rgb(tint, 1.09, 0.5); c.fill();
  }
  // Nếp đất: nét ngang, càng gần càng dài và thưa.
  c.lineCap = 'round';
  for (let i = 0; i < 64; i++) {
    const t = r(200 + i) ** 1.3, y = hy + 12 + t * (h - hy), x = r(300 + i) * w, l = (10 + t * 60) * u;
    c.strokeStyle = snow ? `rgba(120,140,150,${0.16 + t * 0.16})` : `rgba(93,74,48,${0.1 + t * 0.14})`;
    c.lineWidth = 0.9 + t * 1.6;
    c.beginPath(); c.moveTo(x - l / 2, y); c.quadraticCurveTo(x, y - l * 0.12, x + l / 2, y + r(400 + i) * 3); c.stroke();
  }
  // Khoảng đất bị giẫm sáng ở giữa.
  const m = c.createRadialGradient(0, 0, 0, 0, 0, 1);
  m.addColorStop(0, snow ? 'rgba(255,255,255,.55)' : 'rgba(250,240,212,.6)'); m.addColorStop(0.65, 'rgba(250,240,212,.22)'); m.addColorStop(1, 'rgba(250,240,212,0)');
  c.save(); c.translate(w * 0.5, hy + (h - hy) * 0.46); c.scale(w * 0.52, (h - hy) * 0.5); c.fillStyle = m; c.fillRect(-1, -1, 2, 2); c.restore();
  for (let i = 0; i < 26; i++) {
    const t = r(500 + i), y = hy + 20 + t * (h - hy), x = r(600 + i) * w, s = (2 + t * 6) * u * (0.6 + r(700 + i));
    poly(c, [[x - s, y], [x - s * 0.5, y - s * 0.7], [x + s * 0.5, y - s * 0.6], [x + s, y]], rgb(tint, 0.86), 'rgba(93,81,66,.5)', 1);
  }
}

/** Cỏ cây quanh rìa sân; giữa để trống cho người đứng. */
function fringe(p: Pen, kinds: readonly Shape[], n: number, size: number): void {
  const { w, h, hy, u, r } = p, list = Array.from({ length: n }, (_, i) => {
    const t = r(800 + i), side = r(900 + i) < 0.5;
    return { i, t, x: side ? r(1000 + i) * w * 0.16 : w - r(1000 + i) * w * 0.16, y: hy + 8 + t * (h - hy) * 0.96 };
  }).sort((a, b) => a.y - b.y);
  for (const q of list) put(p, kinds[q.i % kinds.length], q.x, q.y, size * u * (0.55 + q.t * 1.1), q.i + 60);
  for (let i = 0; i < 18; i++) { // thưa thớt ở giữa, nhỏ
    const t = r(1100 + i), k = kinds[kinds.length - 1];
    put(p, k, w * (0.14 + r(1200 + i) * 0.72), hy + 14 + t * (h - hy) * 0.8, (16 + t * 30) * u, i + 90, 0.75);
  }
}

function water(p: Pen, y0: number, y1: number): void {
  const { c, w, u, r } = p, g = c.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, '#dfe5df'); g.addColorStop(1, '#b9c9ca');
  c.fillStyle = g; c.fillRect(0, y0, w, y1 - y0);
  c.strokeStyle = 'rgba(76,108,118,.45)'; c.lineWidth = 1.3;
  for (let i = 0; i < 46; i++) {
    const t = r(1300 + i), x = r(1400 + i) * w, y = y0 + 5 + t * (y1 - y0 - 8), s = (8 + t * 18) * u;
    c.beginPath(); c.moveTo(x - s, y); c.quadraticCurveTo(x - s / 2, y - s * 0.3, x, y); c.quadraticCurveTo(x + s / 2, y + s * 0.3, x + s, y); c.stroke();
  }
}
function pond(p: Pen, x: number, y: number, rx: number, ry: number): void {
  const { c } = p;
  c.fillStyle = '#b4c5c4'; c.strokeStyle = 'rgba(70,90,92,.7)'; c.lineWidth = 1.5;
  c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.fill(); c.stroke();
  c.strokeStyle = 'rgba(76,108,118,.4)'; c.lineWidth = 1.1;
  for (const k of [0.72, 0.42]) { c.beginPath(); c.ellipse(x - rx * 0.06, y, rx * k, ry * k, 0, 0.5, 3.6); c.stroke(); }
}
/** Nhà nhỏ mái cong. */
function house(c: C, x: number, y: number, s: number, floors: number): void {
  c.lineJoin = 'round';
  let top = y, half = s * 0.5;
  for (let f = 0; f < floors; f++) {
    const wall = s * 0.34, eave = half * 1.34;
    poly(c, [[x - half, top], [x - half, top - wall], [x + half, top - wall], [x + half, top]], '#e6d8b8', INK, 1.4);
    c.strokeStyle = 'rgba(93,81,66,.6)'; c.lineWidth = 1.1;
    c.beginPath(); for (const k of [-0.5, 0, 0.5]) { c.moveTo(x + half * k, top); c.lineTo(x + half * k, top - wall); } c.stroke();
    top -= wall;
    c.beginPath(); c.moveTo(x - eave, top + s * 0.02);
    c.quadraticCurveTo(x - half * 0.7, top - s * 0.04, x - half * 0.5, top - s * 0.26); c.lineTo(x + half * 0.5, top - s * 0.26);
    c.quadraticCurveTo(x + half * 0.7, top - s * 0.04, x + eave, top + s * 0.02); c.quadraticCurveTo(x, top - s * 0.05, x - eave, top + s * 0.02);
    c.fillStyle = '#9b7f63'; c.fill(); c.strokeStyle = INK; c.lineWidth = 1.5; c.stroke();
    top -= s * 0.24; half *= 0.72;
  }
}
function crystal(c: C, x: number, y: number, s: number, col: string): void {
  for (const [dx, k, l] of [[-0.42, 0.62, -0.2], [0.44, 0.55, 0.24], [0, 1, 0.03]] as const) {
    const hgt = s * k, half = s * 0.15 * (0.6 + k * 0.5), bx = x + dx * s * 0.6, tx = bx + l * s;
    poly(c, [[bx - half, y], [tx - half, y - hgt * 0.75], [tx, y - hgt], [tx + half, y - hgt * 0.7], [bx + half, y]], col, INK, 1.4);
    poly(c, [[bx, y], [tx, y - hgt], [tx + half, y - hgt * 0.7], [bx + half, y]], 'rgba(40,60,80,.22)');
  }
}
function pillar(c: C, x: number, y: number, s: number, broken: number): void {
  const half = s * 0.13, top = y - s * broken;
  poly(c, [[x - half * 1.5, y], [x - half * 1.5, y - s * 0.08], [x + half * 1.5, y - s * 0.08], [x + half * 1.5, y]], '#d3c8ae', INK, 1.5);
  poly(c, [[x - half, y - s * 0.08], [x - half, top + s * 0.06], [x - half * 0.3, top], [x + half * 0.3, top + s * 0.1], [x + half, top + s * 0.03], [x + half, y - s * 0.08]], '#ded3b9', INK, 1.5);
  poly(c, [[x + half * 0.2, y - s * 0.08], [x + half * 0.2, top + s * 0.1], [x + half, top + s * 0.03], [x + half, y - s * 0.08]], 'rgba(110,95,70,.3)');
}
function floatRock(p: Pen, x: number, y: number, s: number, k: number): void {
  const { c } = p;
  put(p, 'pine', x - s * 0.1, y - s * 0.02, s * 0.46, k);
  put(p, 'broad', x + s * 0.22, y, s * 0.34, k + 1);
  poly(c, [[x - s * 0.5, y - s * 0.04], [x + s * 0.5, y - s * 0.05], [x + s * 0.3, y + s * 0.18], [x + s * 0.06, y + s * 0.42], [x - s * 0.16, y + s * 0.24], [x - s * 0.36, y + s * 0.14]], '#cbbf9f', INK, 1.5);
  poly(c, [[x + s * 0.04, y - s * 0.04], [x + s * 0.5, y - s * 0.05], [x + s * 0.3, y + s * 0.18], [x + s * 0.06, y + s * 0.42]], 'rgba(110,95,70,.32)');
}

/** Trong hang: vòm đá, nhũ đá, miệng hang sáng phía sau. */
function cave(p: Pen, kind: string): void {
  const { c, w, h, hy, u, r } = p;
  c.fillStyle = '#9c8a6b'; c.fillRect(0, 0, w, h);
  const layers = ['#ab9978', '#bdab88', '#d2c19c'];
  layers.forEach((col, i) => {
    const k = 1 - i * 0.2;
    c.beginPath(); c.moveTo(w * (0.5 - 0.56 * k), hy + 30);
    for (let a = 0; a <= 40; a++) { const t = Math.PI * (1 - a / 40), n = 1 + (smooth(a / 3, i * 7, 9) - 0.5) * 0.16; c.lineTo(w * 0.5 + Math.cos(t) * w * 0.56 * k * n, hy + 10 - Math.sin(t) * hy * 0.94 * k * n); }
    c.lineTo(w * (0.5 + 0.56 * k), hy + 30); c.closePath();
    c.fillStyle = col; c.fill(); c.strokeStyle = 'rgba(70,58,40,.6)'; c.lineWidth = 1.8; c.stroke();
  });
  const g = c.createRadialGradient(w / 2, hy * 0.8, 0, w / 2, hy * 0.8, hy * 0.9);
  g.addColorStop(0, 'rgba(255,248,226,.95)'); g.addColorStop(0.5, 'rgba(252,242,214,.45)'); g.addColorStop(1, 'rgba(252,242,214,0)');
  c.fillStyle = g; c.fillRect(0, 0, w, hy + 40);
  if (kind === 'khoang') { // khung gỗ chống hầm và mạch quặng
    for (const k of [0.2, 0.8]) {
      const x = w * k, b = hy + 26 * u, t = hy * 0.2, s = 9 * u;
      poly(c, [[x - s, b], [x - s * 0.8, t], [x + s * 0.8, t], [x + s, b]], '#8c6f4a', INK, 1.6);
    }
    poly(c, [[w * 0.16, hy * 0.2], [w * 0.16, hy * 0.12], [w * 0.84, hy * 0.12], [w * 0.84, hy * 0.2]], '#8c6f4a', INK, 1.6);
    for (let i = 0; i < 16; i++) { const x = (r(i + 40) < 0.5 ? r(i + 41) * 0.17 : 1 - r(i + 41) * 0.17) * w, y = hy * (0.2 + r(i + 60) * 0.8), s = (4 + r(i + 80) * 7) * u; poly(c, [[x, y - s], [x + s * 0.8, y], [x, y + s], [x - s * 0.8, y]], '#d8b45c', INK, 1.1); }
  } else for (let i = 0; i < 15; i++) { // nhũ đá
    const x = w * ((i + r(i + 40)) / 15), far = Math.abs(x / w - 0.5), l = hy * (0.1 + far * 0.75 * (0.5 + r(i + 60) * 0.6)), s = (10 + far * 34) * u;
    poly(c, [[x - s, -2], [x - s * 0.4, l * 0.5], [x, l], [x + s * 0.35, l * 0.45], [x + s, -2]], '#8c7b5d', 'rgba(60,48,32,.7)', 1.5);
    poly(c, [[x + s * 0.1, -2], [x, l], [x + s * 0.35, l * 0.45], [x + s, -2]], 'rgba(60,48,32,.22)');
  }
  ground(p, [190, 173, 138], false);
  for (let i = 0; i < 12; i++) { // đá mọc hai bên
    const t = r(i + 100), side = i % 2 ? 1 : -1, x = w * (0.5 + side * (0.36 + r(i + 120) * 0.14)), y = hy + 14 + t * (h - hy) * 0.8, s = (14 + t * 34) * u;
    poly(c, [[x - s, y], [x - s * 0.4, y - s * 1.1], [x - s * 0.05, y - s * 1.9], [x + s * 0.4, y - s * 0.9], [x + s, y]], '#a08e6c', INK, 1.5);
    poly(c, [[x - s * 0.05, y - s * 1.9], [x + s * 0.4, y - s * 0.9], [x + s, y], [x + s * 0.15, y]], 'rgba(60,48,32,.28)');
  }
  if (kind === 'hang') for (let i = 0; i < 7; i++) { // xương thú
    const x = w * (0.22 + r(i + 140) * 0.56), y = hy + (h - hy) * (0.1 + r(i + 150) * 0.75), s = (9 + r(i + 160) * 12) * u, a = r(i + 170) * 3;
    c.strokeStyle = INK; c.lineWidth = s * 0.42; c.lineCap = 'round'; const dx = Math.cos(a) * s, dy = Math.sin(a) * s * 0.4;
    for (const [col, k] of [[INK, 0.46], ['#f2e8d0', 0.26]] as const) { c.strokeStyle = col; c.lineWidth = s * k; c.beginPath(); c.moveTo(x - dx, y - dy); c.lineTo(x + dx, y + dy); c.stroke(); }
  }
}

function outside(p: Pen, kind: string, t: string): void {
  const { c, w, h, hy, u, r } = p, cold = t === 's', tint = TINT[t] ?? TINT['.'];
  sky(p);
  const peak: Shape = cold ? 'snowmount' : 'mount', knoll: Shape = cold ? 'snowhill' : 'hill', tree: Shape = cold ? 'snowpine' : t === 'm' || t === 'h' ? 'pine' : 'broad';
  if (kind === 'bicanh') { // xoáy trời
    c.strokeStyle = 'rgba(110,58,118,.3)'; c.lineWidth = 2;
    for (let k = 0; k < 3; k++) { c.beginPath(); for (let a = 0; a < 60; a++) { const q = a / 8 + k * 2.1, d = (6 + a * 2.5) * u; (a ? c.lineTo : c.moveTo).call(c, w / 2 + Math.cos(q) * d * 1.7, hy * 0.42 + Math.sin(q) * d * 0.66); } c.stroke(); }
  }
  const tall = t === 'm' || kind === 'nui' || kind === 'coc';
  if (t !== 'd') {
    range(p, peak, w < 600 ? 5 : 8, hy * (tall ? 1.05 : 0.8), hy + 8, 0.3, 10);
    mist(p, hy - 10, hy * 0.34, 0.75);
    range(p, peak, w < 600 ? 4 : 6, hy * (tall ? 0.86 : 0.42), hy + 8, tall ? 0.62 : 0.45, 30);
    range(p, knoll, 8, hy * 0.36, hy + 8, 0.6, 50);
    mist(p, hy, hy * 0.2, 0.8);
  } else {
    range(p, 'hill', 7, hy * 0.6, hy + 8, 0.35, 10);
    mist(p, hy - 6, hy * 0.3, 0.7);
    range(p, 'dune', 8, hy * 0.5, hy + 12, 0.8, 30);
  }
  if (kind === 'coc') for (const k of [-1, 1]) for (let i = 0; i < 2; i++) put(p, peak, w * (0.5 + k * (0.47 - i * 0.12)), hy + 16 + (1 - i) * 10, hy * (1.5 - i * 0.45), i + 70 + k);
  if (kind === 'dao' || kind === 'bien' || kind === 'song') water(p, hy - hy * 0.12, hy + (kind === 'dao' ? 24 : 40) * u);
  if (kind === 'bicanh') for (let i = 0; i < 4; i++) floatRock(p, w * [0.14, 0.36, 0.68, 0.9][i], hy * [0.5, 0.32, 0.36, 0.56][i], (90 + r(i + 40) * 70) * u, i + 5);
  if (TOWN.includes(kind)) {
    const big = kind === 'kinh' || kind === 'tong' || kind === 'thanh', n = kind === 'thon' ? 5 : 9;
    for (let i = 0; i < n; i++) { const k = (i + 0.5 + (r(i + 60) - 0.5) * 0.5) / n; house(c, w * k, hy + 10, (big ? 62 : 48) * u * (0.8 + r(i + 70) * 0.5), big && r(i + 80) < 0.55 ? 3 : r(i + 90) < 0.3 ? 2 : 1); }
  }
  if (kind === 'quan' || kind === 'thanh' || kind === 'kinh') { // tường thành
    const y = hy + 12, s = 30 * u;
    poly(c, [[0, y], [0, y - s], [w, y - s], [w, y]], '#cdbf9f', INK, 1.6);
    for (let x = 0; x < w; x += s * 0.8) poly(c, [[x, y - s], [x, y - s * 1.3], [x + s * 0.42, y - s * 1.3], [x + s * 0.42, y - s]], '#cdbf9f', INK, 1.3);
  }
  ground(p, kind === 'dao' ? TINT.d : tint, cold);
  if (kind === 'dam') for (const [x, y, a] of [[0.2, 0.16, 150], [0.78, 0.2, 190], [0.5, 0.06, 120], [0.08, 0.6, 170], [0.93, 0.66, 190]] as const) pond(p, w * x, hy + (h - hy) * y, a * u, a * 0.2 * u);
  // Hàng cây sát chân trời.
  const dense = kind === 'rung' ? 34 : t === 'f' ? 20 : t === 'd' || t === 'm' ? 5 : 9;
  for (let i = 0; i < dense; i++) {
    const x = w * ((i + r(i + 2000)) / dense), k = Math.abs(x / w - 0.5) * 2, s = (kind === 'rung' ? 100 : 66) * u * (0.7 + k * 0.7 + r(i + 2100) * 0.2);
    put(p, t === 'd' ? 'shrub' : tree, x, hy + 6 + k * 16 * u, t === 'd' ? s * 0.5 : s, i + 200);
  }
  if (kind === 'ditich') for (const [x, y, s, b] of [[0.1, 0.1, 150, 1], [0.22, 0.04, 110, 0.55], [0.33, 0.02, 90, 0.9], [0.7, 0.03, 100, 0.7], [0.82, 0.08, 140, 1], [0.93, 0.2, 170, 0.5]] as const) pillar(c, w * x, hy + (h - hy) * y, s * u, b);
  if (kind === 'linhmach') {
    for (const [x, y, s] of [[0.12, 0.2, 100], [0.26, 0.06, 64], [0.72, 0.05, 60], [0.88, 0.22, 110], [0.5, 0.03, 44], [0.05, 0.66, 120], [0.96, 0.7, 130]] as const) {
      const gx = w * x, gy = hy + (h - hy) * y, g = c.createRadialGradient(gx, gy - s * u * 0.4, 0, gx, gy - s * u * 0.4, s * u * 1.3);
      g.addColorStop(0, 'rgba(150,220,230,.5)'); g.addColorStop(1, 'rgba(150,220,230,0)');
      c.fillStyle = g; c.fillRect(gx - s * 2 * u, gy - s * 2 * u, s * 4 * u, s * 3 * u);
      crystal(c, gx, gy, s * u, '#a9d6da');
    }
  }
  const tuft: Record<string, readonly Shape[]> = { '.': ['broad', 'grass', 'grass'], f: ['broad', 'pine', 'grass'], h: ['hill', 'broad', 'grass'], m: ['pine', 'hill', 'grass'], d: ['dune', 'shrub', 'dry'], s: ['snowpine', 'drift', 'drift'] };
  fringe(p, kind === 'dam' ? ['reed', 'reed', 'grass'] : kind === 'dao' ? ['shrub', 'dune', 'dry'] : TOWN.includes(kind) ? ['grass', 'grass'] : tuft[t] ?? tuft['.'], kind === 'rung' ? 22 : 13, kind === 'rung' ? 120 : 92);
}

/** Vẽ cả nền vào canvas; chỉ gọi khi mở trận hoặc đổi cỡ. */
export function paintBackdrop(el: HTMLCanvasElement, world: World, place: string, w: number, h: number, dpr: number): void {
  el.width = Math.round(w * dpr);
  el.height = Math.round(h * dpr);
  const c = el.getContext('2d')!, p = world.place(place);
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  c.imageSmoothingQuality = 'high';
  const key = Math.round(p.x * 13 + p.y * 7);
  const pen: Pen = { c, w, h, hy: h * HORIZON, u: Math.max(0.5, Math.min(1.5, Math.min(w / 1200, h / 560))), r: (k) => rnd(key, k, 91) };
  if (CAVE.includes(p.kind)) cave(pen, p.kind);
  else outside(pen, p.kind, groundOf(world, p));
  // Hạt giấy và mép giấy ố.
  c.fillStyle = 'rgba(90,70,40,.05)';
  for (let i = 0; i < (w * h) / 260; i++) c.fillRect(rnd(i, 1, 5) * w, rnd(i, 2, 5) * h, 1.4, 1.4);
  const g = c.createRadialGradient(w / 2, h * 0.48, Math.min(w, h) * 0.35, w / 2, h * 0.5, Math.hypot(w, h) * 0.56);
  g.addColorStop(0, 'rgba(96,66,26,0)'); g.addColorStop(1, 'rgba(96,66,26,.34)');
  c.fillStyle = g;
  c.fillRect(0, 0, w, h);
}
