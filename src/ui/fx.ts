// Hiệu ứng chung vẽ bằng canvas độ phân giải thấp (phóng nguyên điểm ảnh cho hợp sprite). t chạy 0..1, (x, y) là tâm người chịu, s là nửa cỡ người.
import { rnd } from './terrain.ts';

type C = CanvasRenderingContext2D;
type Draw = (c: C, t: number, x: number, y: number, s: number, k: number) => void;
const out = (t: number) => 1 - (1 - t) ** 3;
const bell = (t: number) => Math.sin(Math.PI * t);
const dot = (c: C, x: number, y: number, r: number, col: string) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, Math.max(0.5, r), 0, 7); c.fill(); };
const fan = (n: number, k: number, fn: (a: number, r: number, i: number) => void) => { for (let i = 0; i < n; i++) fn((i / n) * Math.PI * 2 + rnd(i, k, 3), rnd(i, k, 4), i); };
function shard(c: C, x: number, y: number, a: number, l: number, w: number, col: string, edge?: string): void {
  c.beginPath();
  c.moveTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
  c.lineTo(x - Math.sin(a) * w, y + Math.cos(a) * w); c.lineTo(x - Math.cos(a) * l * 0.4, y - Math.sin(a) * l * 0.4); c.lineTo(x + Math.sin(a) * w, y - Math.cos(a) * w);
  c.closePath();
  c.fillStyle = col; c.fill();
  if (edge) { c.strokeStyle = edge; c.lineWidth = 1; c.stroke(); }
}
/** Vết chém hình trăng. */
function slash(c: C, x: number, y: number, s: number, t: number, a: number, col: string, core: string): void {
  const sweep = out(Math.min(1, t * 1.8)), fade = t < 0.5 ? 1 : 1 - (t - 0.5) * 2;
  c.save(); c.translate(x, y); c.rotate(a); c.globalAlpha = fade;
  for (const [r, w, f] of [[s * 1.05, s * 0.42, col], [s * 1.05, s * 0.2, core]] as const) {
    c.beginPath(); c.arc(0, s * 0.5, r, -2.5, -2.5 + sweep * 2.1); c.arc(0, s * 0.5 + w * 0.5, Math.max(1, r - w), -2.5 + sweep * 2.1, -2.5, true); c.closePath();
    c.fillStyle = f; c.fill();
  }
  c.restore();
}
function ripple(c: C, x: number, y: number, r: number, col: string, w: number, flat = 0.36): void {
  c.strokeStyle = col; c.lineWidth = Math.max(0.5, w);
  c.beginPath(); c.ellipse(x, y, r, r * flat, 0, 0, 7); c.stroke();
}

const FXD: Record<string, Draw> = {
  chem: (c, t, x, y, s, k) => {
    slash(c, x, y, s, t, -0.5 + rnd(k, 1, 1) * 0.8, '#8a2a1c', '#fff6df');
    if (t > 0.2) fan(8, k, (a, r) => { const d = s * (0.3 + out(t) * (0.6 + r * 0.6)); dot(c, x + Math.cos(a) * d, y + Math.sin(a) * d, 1.8 * (1 - t), '#f3d9a0'); });
  },
  kim: (c, t, x, y, s) => { for (let i = 0; i < 3; i++) { const q = Math.max(0, Math.min(1, t * 1.6 - i * 0.22)); if (q > 0 && q < 1) slash(c, x + (i - 1) * s * 0.22, y, s * 0.95, q, -0.9 + i * 0.75, '#a87a18', '#ffeeb0'); } },
  no: (c, t, x, y, s, k) => {
    const r = s * (0.3 + out(t) * 1.1);
    c.globalAlpha = 1 - t; ripple(c, x, y, r, '#7a2a12', 4 * (1 - t) + 1, 0.9);
    fan(12, k, (a, q) => shard(c, x + Math.cos(a) * r * 0.7, y + Math.sin(a) * r * 0.7, a, s * (0.5 + q * 0.4) * (1 - t * 0.6), s * 0.1, q < 0.5 ? '#f4b13c' : '#d9552a', '#6b1f0c'));
    if (t < 0.4) dot(c, x, y, s * (0.55 - t), '#fff4cf');
    c.globalAlpha = 1;
  },
  hoa: (c, t, x, y, s, k) => {
    for (let i = 0; i < 22; i++) {
      const q = (t * 1.7 + rnd(i, k, 1)) % 1, a = rnd(i, k, 2) * 2 - 1, h = y + s * 0.95 - q * s * 2.1;
      c.globalAlpha = bell(t) * (1 - q * 0.5);
      const r = s * 0.28 * (1 - q) * (0.6 + rnd(i, k, 5) * 0.8), px = x + a * s * 0.75 * (1 - q * 0.6) + Math.sin(q * 9 + i) * 2;
      dot(c, px, h, r, q < 0.3 ? '#8e2410' : q < 0.65 ? '#dd5a1e' : '#f7b23a');
      dot(c, px, h + r * 0.3, r * 0.5, '#ffe9a6');
    }
    c.globalAlpha = 1;
  },
  thuy: (c, t, x, y, s, k) => {
    for (let i = 0; i < 3; i++) {
      const q = Math.min(1, Math.max(0, t * 1.5 - i * 0.16)), w = s * (0.6 + i * 0.35), h = bell(q) * s * (1.5 - i * 0.2), b = y + s * 0.95;
      c.globalAlpha = 0.9;
      c.beginPath(); c.moveTo(x - w, b); c.quadraticCurveTo(x - w * 0.9, b - h * 1.1, x - w * 0.1, b - h); c.quadraticCurveTo(x + w * 0.5, b - h * 0.9, x + w * 0.3, b - h * 0.55); c.quadraticCurveTo(x + w * 0.9, b - h * 0.5, x + w, b); c.closePath();
      c.fillStyle = ['#235a7d', '#3f86ac', '#9fd0e0'][i]; c.fill();
    }
    fan(10, k, (a, r) => dot(c, x + Math.cos(a) * s * out(t) * (0.5 + r), y - Math.abs(Math.sin(a)) * s * out(t) * (0.6 + r * 0.6) + t * t * s, 1.8 * (1 - t * 0.6), '#d7f0f5'));
    c.globalAlpha = 1;
  },
  bang: (c, t, x, y, s, k) => {
    const g = out(Math.min(1, t * 2.2)), f = t > 0.65 ? 1 - (t - 0.65) / 0.35 : 1;
    c.globalAlpha = f;
    for (let i = 0; i < 7; i++) { const bx = x + (i - 3) * s * 0.3, l = s * (0.8 + rnd(i, k, 1) * 0.9) * g; shard(c, bx, y + s * 0.95 - l * 0.35, -1.57 + (i - 3) * 0.14, l, s * 0.13, i % 2 ? '#cfeaf3' : '#8cc4dc', '#2d6f8d'); }
    fan(9, k, (a, r) => dot(c, x + Math.cos(a) * s * (0.4 + t), y + Math.sin(a) * s * (0.3 + t * 0.8), 1 + r, '#f2fbff'));
    c.globalAlpha = 1;
  },
  loi: (c, t, x, y, s, k) => {
    const on = t < 0.22 || (t > 0.3 && t < 0.52) || (t > 0.6 && t < 0.75);
    if (on) {
      const n = Math.floor(t * 9);
      for (const [w, col] of [[4.5, '#4b2f9e'], [2.2, '#cdb9ff'], [1, '#ffffff']] as const) {
        c.strokeStyle = col; c.lineWidth = w; c.lineJoin = 'miter'; c.beginPath(); c.moveTo(x + (rnd(n, k, 1) - 0.5) * s, y - s * 4.5);
        for (let i = 1; i <= 8; i++) c.lineTo(x + (i === 8 ? 0 : (rnd(n, i, k) - 0.5) * s * 0.9), y - s * 4.5 + (i / 8) * s * 5.2);
        c.stroke();
      }
      dot(c, x, y + s * 0.7, s * 0.3, '#efe6ff');
    }
    c.globalAlpha = 1 - t; ripple(c, x, y + s * 0.85, s * (0.4 + t), '#6a4bb0', 2);
    fan(7, k, (a, r) => { const d = s * (0.4 + t * 0.9); c.strokeStyle = '#8f74dd'; c.lineWidth = 1; c.beginPath(); c.moveTo(x + Math.cos(a) * d, y + Math.sin(a) * d); c.lineTo(x + Math.cos(a + 0.3) * d * 1.25, y + Math.sin(a + 0.3) * d * (1.1 + r * 0.2)); c.stroke(); });
    c.globalAlpha = 1;
  },
  phong: (c, t, x, y, s, k) => {
    c.globalAlpha = bell(t); c.lineCap = 'round';
    for (let i = 0; i < 6; i++) {
      const h = y + s * 0.9 - (i / 5) * s * 1.9, r = s * (0.45 + (i / 5) * 0.55), a = t * 9 + i * 0.9 + k;
      c.strokeStyle = i % 2 ? '#2b5f58' : '#d9efe6'; c.lineWidth = i % 2 ? 2 : 1.4;
      c.beginPath(); c.ellipse(x, h, r, r * 0.3, 0, a, a + 3.6); c.stroke();
    }
    fan(6, k, (a, r) => dot(c, x + Math.cos(a + t * 6) * s, y + (r - 0.5) * s * 1.8, 1.2, '#7fb7a9'));
    c.globalAlpha = 1;
  },
  tho: (c, t, x, y, s, k) => {
    c.globalAlpha = t > 0.7 ? (1 - t) / 0.3 : 1;
    c.strokeStyle = '#3f2a14'; c.lineWidth = 1.6; c.beginPath();
    for (let i = 0; i < 6; i++) { const a = (i / 6) * 6.28 + 0.3, d = s * 1.1 * out(t); c.moveTo(x, y + s * 0.92); c.lineTo(x + Math.cos(a) * d * 0.5, y + s * 0.92 + Math.sin(a) * d * 0.12); c.lineTo(x + Math.cos(a + 0.15) * d, y + s * 0.92 + Math.sin(a) * d * 0.34); }
    c.stroke();
    for (let i = 0; i < 9; i++) { const a = rnd(i, k, 1) * 2 - 1, v = 1.2 + rnd(i, k, 2), px = x + a * s * (0.3 + t * 0.9), py = y + s * 0.9 - (v * t - 1.5 * t * t) * s * 2, q = 2 + rnd(i, k, 3) * s * 0.16; shard(c, px, py, a * 3 + t * 5, q, q * 0.7, i % 2 ? '#9b7443' : '#b9925c', '#3f2a14'); }
    c.globalAlpha = 1;
  },
  moc: (c, t, x, y, s, k) => {
    const g = out(Math.min(1, t * 1.8));
    c.globalAlpha = t > 0.75 ? (1 - t) * 4 : 1; c.lineCap = 'round';
    for (let i = 0; i < 4; i++) {
      for (const [w, col] of [[3.4, '#1f4a28'], [1.8, '#5d9a52']] as const) {
        c.strokeStyle = col; c.lineWidth = w; c.beginPath();
        for (let j = 0; j <= 14 * g; j++) { const q = j / 14, px = x + Math.sin(q * 5 + i * 1.6) * s * 0.62 * (1 - q * 0.2) + (i - 1.5) * 2, py = y + s * 0.95 - q * s * 1.9; (j ? c.lineTo : c.moveTo).call(c, px, py); }
        c.stroke();
      }
    }
    fan(9, k, (a, r) => shard(c, x + Math.cos(a) * s * g * 0.85, y + Math.sin(a) * s * g * 0.8, a + t * 3, 3 + r * 2, 2, '#7cb061', '#1f4a28'));
    c.globalAlpha = 1;
  },
  doc: (c, t, x, y, s, k) => {
    for (let i = 0; i < 16; i++) {
      const q = (t * 1.3 + rnd(i, k, 1)) % 1, px = x + (rnd(i, k, 2) * 2 - 1) * s * 0.95, py = y + s * 0.95 - q * s * 1.8, r = 1.5 + rnd(i, k, 3) * s * 0.17;
      c.globalAlpha = bell(t) * (1 - q * 0.4);
      dot(c, px, py, r, i % 3 ? '#4c7a2a' : '#5b3a80'); dot(c, px - r * 0.3, py - r * 0.3, r * 0.4, '#d7e8a0');
    }
    c.globalAlpha = bell(t) * 0.35; dot(c, x, y + s * 0.3, s * 0.95, '#6d8f35'); c.globalAlpha = 1;
  },
  hoi: (c, t, x, y, s, k) => {
    c.globalAlpha = bell(t);
    ripple(c, x, y + s * 0.9, s * (0.5 + t * 0.5), '#3f7a45', 1.6); ripple(c, x, y + s * 0.9, s * (0.2 + t * 0.6), '#e6c45a', 1.2);
    for (let i = 0; i < 14; i++) { const q = (t + rnd(i, k, 1)) % 1, px = x + (rnd(i, k, 2) * 2 - 1) * s * 0.8, py = y + s * 0.9 - q * s * 2; c.globalAlpha = bell(t) * (1 - q); c.fillStyle = i % 2 ? '#5fa85a' : '#f0d67a'; c.fillRect(px - 0.8, py - 2.4, 1.6, 4.8); c.fillRect(px - 2.4, py - 0.8, 4.8, 1.6); }
    c.globalAlpha = 1;
  },
  khien: (c, t, x, y, s) => {
    const a = bell(t), r = s * (1.15 - (1 - out(Math.min(1, t * 3))) * 0.5);
    c.globalAlpha = a * 0.3; dot(c, x, y, r, '#f2d98a');
    c.globalAlpha = a; c.strokeStyle = '#8a6412'; c.lineWidth = 1.8; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke();
    c.strokeStyle = '#fff3c4'; c.lineWidth = 1; c.beginPath(); c.arc(x, y, r - 2, 3.6, 4.9); c.stroke();
    c.strokeStyle = 'rgba(138,100,18,.65)';
    for (let i = 0; i < 6; i++) { const q = (i / 6) * 6.28 + t; c.beginPath(); for (let j = 0; j <= 6; j++) { const w = (j / 6) * 6.28, d = s * 0.22; (j ? c.lineTo : c.moveTo).call(c, x + Math.cos(q) * r * 0.62 + Math.cos(w) * d, y + Math.sin(q) * r * 0.62 + Math.sin(w) * d); } c.stroke(); }
    c.globalAlpha = 1;
  },
};
export const FX_MS: Record<string, number> = { chem: 360, kim: 520, no: 460, hoa: 680, thuy: 640, bang: 640, loi: 560, phong: 620, tho: 600, moc: 680, doc: 700, hoi: 760, khien: 760 };
export const drawFx = (c: C, id: string, t: number, x: number, y: number, s: number, k: number): void => (FXD[id] ?? FXD.no)(c, t, x, y, s, k);
