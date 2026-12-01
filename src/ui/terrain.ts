// Nền bản đồ kiểu giấy cũ vẽ tay: bờ biển, sóng, sông hồ, biên giới là nét vector; núi rừng là hình nhỏ rải theo địa hình.
// Mọi hình đều vẽ bằng mã ở đây, tất định theo dữ liệu bản đồ.
import type { MapArt, PlaceDef } from '../core/world.ts';

type Pt = [number, number];
interface Mark { x: number; y: number; s: number; k: number } // s: bề rộng (đơn vị thế giới), k: số hiệu hình

export const INK = '#5d5142';
const SEA = '#c9d3d1';
const OVERVIEW = 2; // điểm ảnh mỗi đơn vị của ảnh toàn cảnh
/** Các mức phóng có ô vẽ sẵn; mức khác thì co giãn từ mức gần nhất. */
const LEVELS = [2, 3, 4.5, 6.5, 9];
const TILE = 512; // điểm ảnh mỗi ô
const MAX_TILES = 72;
const TILES_PER_FRAME = 2;
/** Từ mức phóng này thì vẽ từng hình, dưới mức này dùng ảnh toàn cảnh. */
const LIVE_ZOOM = 1.5;

export const rnd = (x: number, y: number, k: number): number => {
  let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(k | 0, 2246822519);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
};
export const smooth = (x: number, y: number, k: number): number => {
  const xi = Math.floor(x), yi = Math.floor(y), e = (t: number) => t * t * (3 - 2 * t), u = e(x - xi), v = e(y - yi);
  const a = rnd(xi, yi, k) * (1 - u) + rnd(xi + 1, yi, k) * u, b = rnd(xi, yi + 1, k) * (1 - u) + rnd(xi + 1, yi + 1, k) * u;
  return a * (1 - v) + b * v;
};

// ---------- đường đồng mức ----------
function blur(src: Float32Array, w: number, h: number, times: number): Float32Array {
  let a = src;
  for (let t = 0; t < times; t++) {
    const b = new Float32Array(a.length);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      let s = 0, n = 0;
      for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
        const u = x + i, v = y + j;
        if (u < 0 || v < 0 || u >= w || v >= h) continue;
        const k = i && j ? 1 : i || j ? 2 : 4;
        s += a[v * w + u] * k; n += k;
      }
      b[y * w + x] = s / n;
    }
    a = b;
  }
  return a;
}

function contours(f: Float32Array, w: number, h: number, level: number): Pt[][] {
  const link = new Map<number, number[]>(), pos = new Map<number, Pt>();
  const H = (x: number, y: number) => 2 * (y * w + x), V = (x: number, y: number) => 2 * (y * w + x) + 1;
  const join = (a: number, b: number) => {
    link.set(a, [...(link.get(a) ?? []), b]);
    link.set(b, [...(link.get(b) ?? []), a]);
  };
  const cross = (p: number, q: number) => (level - p) / (q - p || 1e-9);
  for (let y = 0; y < h - 1; y++) for (let x = 0; x < w - 1; x++) {
    const a = f[y * w + x], b = f[y * w + x + 1], c = f[(y + 1) * w + x + 1], d = f[(y + 1) * w + x];
    const t = H(x, y), r = V(x + 1, y), m = H(x, y + 1), l = V(x, y);
    const n = (a > level ? 1 : 0) | (b > level ? 2 : 0) | (c > level ? 4 : 0) | (d > level ? 8 : 0);
    if (n === 0 || n === 15) continue;
    if ((a > level) !== (b > level)) pos.set(t, [x + cross(a, b), y]);
    if ((b > level) !== (c > level)) pos.set(r, [x + 1, y + cross(b, c)]);
    if ((d > level) !== (c > level)) pos.set(m, [x + cross(d, c), y + 1]);
    if ((a > level) !== (d > level)) pos.set(l, [x, y + cross(a, d)]);
    if (n === 1 || n === 14) join(l, t);
    else if (n === 2 || n === 13) join(t, r);
    else if (n === 3 || n === 12) join(l, r);
    else if (n === 4 || n === 11) join(r, m);
    else if (n === 6 || n === 9) join(t, m);
    else if (n === 7 || n === 8) join(l, m);
    else if (n === 5) { join(l, t); join(r, m); }
    else { join(t, r); join(l, m); }
  }
  const out: Pt[][] = [], seen = new Set<number>();
  for (const start of link.keys()) {
    if (seen.has(start)) continue;
    const line: Pt[] = [];
    let cur: number | undefined = start;
    while (cur !== undefined && !seen.has(cur)) {
      seen.add(cur);
      line.push(pos.get(cur)!);
      cur = link.get(cur)!.find((n) => !seen.has(n));
    }
    if (line.length > 3) out.push(line);
  }
  return out;
}

/** Làm mềm và thêm nét run tay, đổi sang toạ độ thế giới. */
function handDrawn(line: Pt[], cell: number, wobble: number): Pt[] {
  let p: Pt[] = line.map(([x, y]) => {
    const wx = (x + 0.5) * cell, wy = (y + 0.5) * cell;
    return [wx + (smooth(wx / 7, wy / 7, 1) - 0.5) * wobble * 2, wy + (smooth(wx / 7, wy / 7, 2) - 0.5) * wobble * 2];
  });
  for (let t = 0; t < 2; t++) {
    const q: Pt[] = [];
    for (let i = 0; i < p.length; i++) {
      const a = p[i], b = p[(i + 1) % p.length];
      q.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]);
    }
    p = q;
  }
  return p;
}
/** Một đoạn nét ngắn kèm khung bao, để chỉ vẽ đoạn nằm trong ô đang cần. */
interface Piece { path: Path2D; x0: number; y0: number; x1: number; y1: number }
function pieces(lines: Pt[][], closed: boolean): Piece[] {
  const out: Piece[] = [], RUN = 40;
  for (const l of lines) {
    const pts = closed ? [...l, l[0]] : l;
    for (let i = 0; i < pts.length - 1; i += RUN) {
      const part = pts.slice(i, i + RUN + 1), path = new Path2D();
      part.forEach(([x, y], k) => (k ? path.lineTo(x, y) : path.moveTo(x, y)));
      out.push({ path, x0: Math.min(...part.map((q) => q[0])), y0: Math.min(...part.map((q) => q[1])), x1: Math.max(...part.map((q) => q[0])), y1: Math.max(...part.map((q) => q[1])) });
    }
  }
  return out;
}
function toPath(lines: Pt[][]): Path2D {
  const path = new Path2D();
  for (const l of lines) {
    l.forEach(([x, y], i) => (i ? path.lineTo(x, y) : path.moveTo(x, y)));
    path.closePath();
  }
  return path;
}

// ---------- hình nhỏ ----------
/** Vẽ một hình trong khung 100 × 100, gốc ở giữa đáy (50, 96). */
function sprite(draw: (c: CanvasRenderingContext2D, r: (k: number) => number) => void, seed: number, px = 96): HTMLCanvasElement {
  const el = document.createElement('canvas');
  el.width = el.height = px;
  const c = el.getContext('2d')!;
  c.scale(px / 100, px / 100);
  c.lineCap = c.lineJoin = 'round';
  c.strokeStyle = INK;
  c.lineWidth = 2.4;
  draw(c, (k) => rnd(seed, k, 77));
  return el;
}
const broad = (seed: number, px = 96) => sprite((c, r) => {
  c.lineWidth = 4;
  c.beginPath(); c.moveTo(50, 96); c.quadraticCurveTo(48 + r(1) * 4, 78, 50, 62); c.stroke();
  c.lineWidth = 2.4;
  const blobs = [[30, 52, 19], [68, 52, 19], [50, 32, 22], [50, 54, 20]].map(([x, y, s], i) => [x + (r(i + 2) - 0.5) * 8, y + (r(i + 9) - 0.5) * 8, s + (r(i + 20) - 0.5) * 5]);
  c.fillStyle = '#b5bd94';
  for (const [x, y, s] of blobs) { c.beginPath(); c.arc(x, y, s, 0, 7); c.stroke(); }
  for (const [x, y, s] of blobs) { c.beginPath(); c.arc(x, y, s, 0, 7); c.fill(); }
  c.fillStyle = 'rgba(96,112,78,.38)';
  for (const [x, y, s] of blobs) { c.beginPath(); c.arc(x + s * 0.34, y + s * 0.3, s * 0.62, 0, 7); c.fill(); }
  c.lineWidth = 1.6;
  for (let i = 0; i < 4; i++) { const x = 30 + r(i + 40) * 40, y = 30 + r(i + 50) * 30; c.beginPath(); c.arc(x, y, 5, 3.4, 5.6); c.stroke(); }
}, seed, px);
const pine = (seed: number, snow: boolean, px = 96) => sprite((c, r) => {
  c.beginPath(); c.moveTo(50, 96); c.lineTo(50, 84); c.stroke();
  const tilt = (r(1) - 0.5) * 6;
  for (let i = 0; i < 3; i++) {
    const top = 8 + i * 22, bot = top + 40, half = 14 + i * 8;
    c.beginPath();
    c.moveTo(50 + tilt * (1 - i / 3), top);
    c.lineTo(50 + half, bot); c.quadraticCurveTo(50, bot - 7, 50 - half, bot);
    c.closePath();
    c.fillStyle = snow ? '#dfe6e2' : '#9fb08d'; c.fill(); c.stroke();
    c.fillStyle = snow ? 'rgba(110,134,140,.35)' : 'rgba(72,96,70,.35)';
    c.beginPath(); c.moveTo(50 + tilt * (1 - i / 3), top); c.lineTo(50 + half, bot); c.lineTo(50, bot - 4); c.closePath(); c.fill();
  }
}, seed, px);
const grass = (seed: number, col: string, px = 48) => sprite((c, r) => {
  c.strokeStyle = col; c.lineWidth = 4.5;
  for (let i = 0; i < 5; i++) {
    const x = 22 + i * 14, lean = (i - 2) * 7 + (r(i) - 0.5) * 8, top = 50 + Math.abs(i - 2) * 9 + r(i + 9) * 10;
    c.beginPath(); c.moveTo(50 + (x - 50) * 0.5, 92); c.quadraticCurveTo(x, 78, x + lean, top); c.stroke();
  }
}, seed, px);
const mount = (seed: number, snow: boolean, px = 160) => sprite((c, r) => {
  const px = 46 + (r(1) - 0.5) * 16, py = 10 + r(2) * 8;
  const left: Pt[] = [[4, 92]], right: Pt[] = [];
  for (let i = 1; i < 5; i++) { const t = i / 5; left.push([4 + (px - 4) * t + (r(i + 3) - 0.5) * 6, 92 + (py - 92) * t + (r(i + 13) - 0.5) * 8]); }
  for (let i = 1; i < 5; i++) { const t = i / 5; right.push([px + (96 - px) * t + (r(i + 23) - 0.5) * 6, py + (92 - py) * t + (r(i + 33) - 0.5) * 8]); }
  const ridge: Pt[] = [[px, py]];
  for (let i = 1; i < 6; i++) ridge.push([px + (i % 2 ? 7 : -3) + i * 1.5 + (r(i + 43) - 0.5) * 5, py + (90 - py) * (i / 5.2)]);
  const trace = (l: Pt[]) => l.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.beginPath(); trace([...left, [px, py], ...right, [96, 92]]); c.closePath();
  c.fillStyle = snow ? '#eef1ee' : '#e3d9c2'; c.fill();
  // mặt khuất sáng
  c.beginPath(); trace([...ridge, [58, 92], [96, 92], ...[...right].reverse(), [px, py]]); c.closePath();
  c.fillStyle = snow ? 'rgba(128,148,158,.5)' : 'rgba(132,116,92,.5)'; c.fill();
  if (!snow && r(60) > 0.45) {
    c.beginPath(); c.moveTo(px, py); c.lineTo(px - 13, py + 20); c.lineTo(px - 4, py + 16); c.lineTo(px + 2, py + 24); c.lineTo(px + 8, py + 15); c.lineTo(px + 15, py + 19); c.closePath();
    c.fillStyle = '#f6f4ea'; c.fill();
  }
  c.lineWidth = 2.6;
  c.beginPath(); trace([...left, [px, py], ...right, [96, 92]]); c.stroke();
  c.lineWidth = 1.5;
  c.beginPath(); trace(ridge); c.stroke();
  for (let i = 0; i < 5; i++) {
    const t = 0.25 + i * 0.14, x = px - (px - 10) * t * 0.6, y = py + (90 - py) * t;
    c.beginPath(); c.moveTo(x, y); c.lineTo(x - 5 - r(i + 70) * 5, y + 12); c.stroke();
  }
}, seed, px);
const hill = (seed: number, fill: string, px = 96) => sprite((c, r) => {
  const h = 42 + r(1) * 14;
  c.beginPath(); c.moveTo(8, 90); c.quadraticCurveTo(30, 90 - h * 1.5, 56, 90 - h * 0.55); c.quadraticCurveTo(76, 90 - h * 0.5, 94, 90);
  c.fillStyle = fill; c.fill(); c.stroke();
  c.lineWidth = 1.6;
  for (let i = 0; i < 4; i++) { const x = 52 + i * 9, y = 68 + i * 4; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 5, y + 13); c.stroke(); }
}, seed, px);
const dune = (seed: number, px = 64) => sprite((c, r) => {
  c.strokeStyle = '#a08a5c'; c.lineWidth = 3;
  c.beginPath(); c.moveTo(4, 84); c.quadraticCurveTo(34, 50 + r(1) * 12, 60, 74); c.quadraticCurveTo(78, 84, 96, 80); c.stroke();
  c.lineWidth = 2;
  c.beginPath(); c.moveTo(30, 88); c.quadraticCurveTo(48, 76, 66, 88); c.stroke();
  c.fillStyle = '#a08a5c';
  for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(20 + r(i + 4) * 64, 88 + r(i + 14) * 8, 1.6, 0, 7); c.fill(); }
}, seed, px);
const shrub = (seed: number, px = 48) => sprite((c, r) => {
  c.strokeStyle = '#8b8a5e'; c.lineWidth = 4;
  for (let i = 0; i < 6; i++) { const a = -2.7 + i * 0.45 + (r(i) - 0.5) * 0.3, l = 30 + r(i + 8) * 18; c.beginPath(); c.moveTo(50, 92); c.lineTo(50 + Math.cos(a) * l, 92 + Math.sin(a) * l); c.stroke(); }
}, seed, px);
const reed = (seed: number, px = 48) => sprite((c, r) => {
  c.strokeStyle = '#6f8573'; c.lineWidth = 4;
  for (let i = 0; i < 4; i++) {
    const x = 28 + i * 15, top = 30 + r(i) * 22;
    c.beginPath(); c.moveTo(x, 88); c.lineTo(x + (r(i + 5) - 0.5) * 10, top); c.stroke();
  }
  c.strokeStyle = '#8fa6ad'; c.lineWidth = 3;
  c.beginPath(); c.moveTo(8, 93); c.quadraticCurveTo(30, 86, 50, 93); c.quadraticCurveTo(70, 99, 92, 92); c.stroke();
}, seed, px);
const drift = (seed: number, px = 48) => sprite((c, r) => {
  c.strokeStyle = '#9fb0b5'; c.lineWidth = 3;
  for (let i = 0; i < 3; i++) { const y = 62 + i * 14, x = 14 + r(i) * 22; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 24, y - 9, x + 48, y); c.stroke(); }
}, seed, px);

/** Hình lẻ ở cỡ tuỳ ý cho nền sân đấu. */
export type Shape = keyof typeof KINDS;
const MAKE: Record<Shape, (seed: number, px: number) => HTMLCanvasElement> = {
  broad, pine: (s, px) => pine(s, false, px), snowpine: (s, px) => pine(s, true, px), grass: (s, px) => grass(s, '#8f9668', px), dry: (s, px) => grass(s, '#b09a64', px),
  mount: (s, px) => mount(s, false, px), snowmount: (s, px) => mount(s, true, px), hill: (s, px) => hill(s, '#dcd2b0', px), snowhill: (s, px) => hill(s, '#eef0ea', px), dune, shrub, reed, drift,
};
export const shape = (kind: Shape, seed: number, px: number): HTMLCanvasElement => MAKE[kind](seed, Math.ceil(px));

const KINDS = { broad: [0, 4], pine: [4, 3], snowpine: [7, 3], grass: [10, 3], dry: [13, 2], mount: [15, 5], snowmount: [20, 3], hill: [23, 3], snowhill: [26, 2], dune: [28, 3], shrub: [31, 2], reed: [33, 2], drift: [35, 2] } as const;
function buildSprites(): HTMLCanvasElement[] {
  const out: HTMLCanvasElement[] = [];
  const add = (n: number, make: (seed: number) => HTMLCanvasElement) => { for (let i = 0; i < n; i++) out.push(make(out.length * 131 + 7)); };
  add(4, broad);
  add(3, (s) => pine(s, false));
  add(3, (s) => pine(s, true));
  add(3, (s) => grass(s, '#8f9668'));
  add(2, (s) => grass(s, '#b09a64'));
  add(5, (s) => mount(s, false));
  add(3, (s) => mount(s, true));
  add(3, (s) => hill(s, '#dcd2b0'));
  add(2, (s) => hill(s, '#eef0ea'));
  add(3, dune);
  add(2, shrub);
  add(2, reed);
  add(2, drift);
  return out;
}

export const TINT: Record<string, [number, number, number]> = {
  '.': [212, 216, 172], f: [190, 201, 162], h: [221, 208, 172], m: [205, 194, 172], d: [235, 217, 170], s: [238, 240, 236],
};

export class Terrain {
  private readonly m: MapArt;
  private readonly land: Path2D;
  private readonly coast: Piece[];
  private readonly ripples: Piece[][];
  private readonly borders: Piece[];
  private readonly rivers: Piece[][];
  private readonly tiles = new Map<string, HTMLCanvasElement>();
  private tileDpr = 0;
  private readonly tint: HTMLCanvasElement;
  private readonly grain: HTMLCanvasElement;
  private readonly sprites: HTMLCanvasElement[];
  private readonly marks: Mark[];
  private readonly overview: HTMLCanvasElement;

  constructor(m: MapArt, places: readonly PlaceDef[]) {
    this.m = m;
    const { w, h, cell } = m, isLand = (i: number) => m.terrain[i] !== '~' && m.terrain[i] !== '-';
    const mask = Float32Array.from({ length: w * h }, (_, i) => (isLand(i) ? 1 : 0));
    const lines = (f: Float32Array, level: number, wobble: number) => contours(f, w, h, level).map((l) => handDrawn(l, cell, wobble));
    const shore = lines(blur(mask, w, h, 1), 0.5, 1.7);
    this.land = toPath(shore);
    this.coast = pieces(shore, true);
    const wide = blur(mask, w, h, 7);
    this.ripples = [0.3, 0.16, 0.07].map((lv) => pieces(lines(wide, lv, 1.2), true));
    // Biên giới: chỉ giữ phần trên đất, cắt ở chỗ ra biển.
    const border: Pt[][] = [];
    for (const st of new Set(m.state)) {
      if (st === '.') continue;
      const own = blur(Float32Array.from({ length: w * h }, (_, i) => (m.state[i] === st ? 1 : 0)), w, h, 2);
      for (const l of lines(own, 0.5, 0.8)) {
        let run: Pt[] = [];
        for (const q of l) {
          const i = Math.max(0, Math.min(h - 1, Math.floor(q[1] / cell))) * w + Math.max(0, Math.min(w - 1, Math.floor(q[0] / cell)));
          if (isLand(i)) run.push(q);
          else { if (run.length > 2) border.push(run); run = []; }
        }
        if (run.length > 2) border.push(run);
      }
    }
    this.borders = pieces(border, false);
    this.rivers = this.traceRivers();
    this.tint = this.paintTint(isLand, blur(mask, w, h, 4));
    this.grain = this.paintGrain();
    this.sprites = buildSprites();
    this.marks = this.scatter(places);
    this.overview = document.createElement('canvas');
    this.overview.width = w * cell * OVERVIEW;
    this.overview.height = h * cell * OVERVIEW;
    const c = this.overview.getContext('2d')!;
    c.scale(OVERVIEW, OVERVIEW);
    this.drawArea(c, OVERVIEW, 0, 0, w * cell, h * cell);
  }

  private traceRivers(): Piece[][] {
    const { rivers, w, cell } = this.m, next = new Map<number, number>();
    for (let k = 0; k < rivers.length; k += 3) next.set(rivers[k], rivers[k + 1]);
    const px = (i: number) => ((i % w) + 0.5 + (rnd(i, 7, 8) - 0.5) * 0.9) * cell, py = (i: number) => (Math.floor(i / w) + 0.5 + (rnd(i, 9, 10) - 0.5) * 0.9) * cell;
    const out: Piece[][] = [[], [], []];
    for (let k = 0; k < rivers.length; k += 3) {
      const i = rivers[k], j = rivers[k + 1], t = next.get(j), path = new Path2D();
      const ax = (px(i) + px(j)) / 2, ay = (py(i) + py(j)) / 2, ex = t === undefined ? px(j) : (px(j) + px(t)) / 2, ey = t === undefined ? py(j) : (py(j) + py(t)) / 2;
      path.moveTo(ax, ay);
      path.quadraticCurveTo(px(j), py(j), ex, ey);
      out[rivers[k + 2] - 1].push({ path, x0: Math.min(ax, px(j), ex), y0: Math.min(ay, py(j), ey), x1: Math.max(ax, px(j), ex), y1: Math.max(ay, py(j), ey) });
    }
    return out;
  }

  /** Màu đất, sẫm dần về phía bờ (near: mặt nạ đất đã làm mờ). */
  private paintTint(isLand: (i: number) => boolean, near: Float32Array): HTMLCanvasElement {
    const { w, h, terrain } = this.m, el = document.createElement('canvas');
    el.width = w; el.height = h;
    const c = el.getContext('2d')!, img = c.createImageData(w, h);
    for (let i = 0; i < w * h; i++) {
      // Ô nước lấy màu đất gần nhất để mép bờ không bị quầng.
      let t = terrain[i];
      if (!isLand(i)) t = [i - 1, i + 1, i - w, i + w].map((j) => terrain[j]).find((q) => q && q !== '~' && q !== '-') ?? '.';
      const [r, g, b] = TINT[t] ?? TINT['.'], k = 1 - 0.17 * Math.max(0, Math.min(1, (1 - near[i]) * 1.7));
      img.data.set([r * k + 4, g * k, b * k - 4, 255], i * 4);
    }
    c.putImageData(img, 0, 0);
    return el;
  }

  private paintGrain(): HTMLCanvasElement {
    const el = document.createElement('canvas');
    el.width = el.height = 256;
    const c = el.getContext('2d')!, img = c.createImageData(256, 256);
    for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) {
      // Nhiễu lặp khít mép 256 để lát nền không thấy đường nối.
      const tile = (s: number, k: number) => { const u = x / s, v = y / s, n = 256 / s, f = (a: number, b: number) => rnd(((a % n) + n) % n, ((b % n) + n) % n, k); const xi = Math.floor(u), yi = Math.floor(v), p = u - xi, q = v - yi; return (f(xi, yi) * (1 - p) + f(xi + 1, yi) * p) * (1 - q) + (f(xi, yi + 1) * (1 - p) + f(xi + 1, yi + 1) * p) * q; };
      const n = tile(32, 1) * 0.5 + tile(8, 2) * 0.3 + rnd(x, y, 3) * 0.2 - 0.5;
      img.data.set([90, 70, 40, Math.max(0, Math.min(70, 22 + n * 90))], (y * 256 + x) * 4);
    }
    c.putImageData(img, 0, 0);
    return el;
  }

  /** Rải núi, rừng, cỏ… Chừa chỗ cho sông và nơi có người ở. */
  private scatter(places: readonly PlaceDef[]): Mark[] {
    const { w, h, cell, terrain, rivers } = this.m, wet = new Set<number>(), out: Mark[] = [];
    for (let k = 0; k < rivers.length; k += 3) if (rivers[k + 2] > 1) wet.add(rivers[k]);
    const small = new Set<number>();
    for (let k = 0; k < rivers.length; k += 3) small.add(rivers[k]);
    const busy = new Set<number>();
    for (const p of places) {
      if (!['kinh', 'thanh', 'tran', 'thon', 'tong', 'cho', 'quan'].includes(p.kind)) continue;
      const cx = Math.floor(p.x / cell), cy = Math.floor(p.y / cell), r = p.kind === 'kinh' ? 2 : 1;
      for (let b = -r; b <= r; b++) for (let a = -r; a <= r; a++) busy.add((cy + b) * w + cx + a);
    }
    const at = (x: number, y: number) => (x < 0 || y < 0 || x >= w || y >= h ? '~' : terrain[y * w + x]);
    const dry = (x: number, y: number) => ![at(x - 1, y), at(x + 1, y), at(x, y - 1), at(x, y + 1)].some((t) => t === '~' || t === '-');
    const put = (x: number, y: number, kind: keyof typeof KINDS, size: number, salt: number) => {
      const [first, n] = KINDS[kind];
      out.push({ x: (x + 0.15 + rnd(x, y, salt) * 0.7) * cell, y: (y + 0.4 + rnd(x, y, salt + 1) * 0.6) * cell, s: size * (0.85 + rnd(x, y, salt + 2) * 0.3), k: first + Math.floor(rnd(x, y, salt + 3) * n) });
    };
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x, t = terrain[i], r = rnd(x, y, 11);
      if (t === '~' || t === '-' || busy.has(i) || wet.has(i)) continue;
      const inland = dry(x, y), river = small.has(i), patch = smooth(x / 5, y / 5, 21);
      if (t === 'm') {
        const cold = y < 46 + smooth(x / 9, y / 9, 31) * 14;
        if (inland && r < 0.17) put(x, y, cold ? 'snowmount' : 'mount', 17 + rnd(x, y, 12) * 9, 13);
        else if (r < 0.3) put(x, y, cold ? 'snowhill' : 'hill', 7, 13);
        else if (r > 0.93) put(x, y, cold ? 'snowpine' : 'pine', 5.5, 13);
      } else if (t === 'h') {
        if (inland && r < 0.2) put(x, y, 'hill', 8.5, 13);
        else if (r < 0.3) put(x, y, 'broad', 5.2, 13);
        else if (r < 0.5) put(x, y, 'grass', 3.2, 13);
      } else if (t === 'f') {
        const needle = y < 70 + smooth(x / 11, y / 11, 41) * 30;
        if (river && r < 0.3) put(x, y, 'reed', 4, 13);
        else if (patch > 0.2) {
          put(x, y, needle ? 'pine' : 'broad', 6, 13);
          if (r < 0.55) put(x, y, rnd(x, y, 18) < 0.8 === needle ? 'pine' : 'broad', 5.4, 53);
        } else if (r < 0.5) put(x, y, 'grass', 3.2, 13);
      } else if (t === '.') {
        if (river && r < 0.25) put(x, y, 'reed', 4, 13);
        else if (patch > 0.8 && r < 0.6) put(x, y, 'broad', 5.2, 13);
        else if (r < 0.3) put(x, y, 'grass', 3.4, 13);
        else if (r > 0.985) put(x, y, 'broad', 5.2, 13);
      } else if (t === 'd') {
        if (r < 0.24) put(x, y, 'dune', 7, 13);
        else if (r < 0.3) put(x, y, 'shrub', 3.4, 13);
        else if (r < 0.36) put(x, y, 'dry', 3, 13);
      } else if (t === 's') {
        if (patch > 0.55 && r < 0.6) put(x, y, 'snowpine', 5.8, 13);
        else if (inland && r < 0.06) put(x, y, 'snowhill', 8, 13);
        else if (r < 0.24) put(x, y, 'drift', 5, 13);
      }
    }
    return out.sort((a, b) => a.y - b.y);
  }

  /** Vẽ một vùng thế giới. c đã đặt phép biến đổi sang toạ độ thế giới; z = điểm ảnh mỗi đơn vị, để nét giữ độ dày. */
  private drawArea(c: CanvasRenderingContext2D, z: number, x0: number, y0: number, x1: number, y1: number): void {
    const { w, h, cell } = this.m, line = (px: number) => px / z;
    const draw = (list: readonly Piece[], pad: number) => { for (const p of list) if (p.x1 > x0 - pad && p.x0 < x1 + pad && p.y1 > y0 - pad && p.y0 < y1 + pad) c.stroke(p.path); };
    c.lineJoin = c.lineCap = 'round';
    c.fillStyle = SEA;
    c.fillRect(x0, y0, x1 - x0, y1 - y0);
    this.ripples.forEach((list, i) => {
      c.strokeStyle = `rgba(88,116,124,${0.42 - i * 0.12})`;
      c.lineWidth = line(1.1);
      draw(list, 2);
    });
    const tint = c.createPattern(this.tint, 'no-repeat')!;
    tint.setTransform(new DOMMatrix([cell, 0, 0, cell, 0, 0]));
    c.imageSmoothingEnabled = true;
    c.imageSmoothingQuality = 'high';
    c.fillStyle = tint;
    c.fill(this.land, 'evenodd');
    c.lineCap = 'butt';
    c.strokeStyle = 'rgba(160,52,40,.4)';
    c.lineWidth = line(1.2);
    c.setLineDash([line(7), line(4)]);
    draw(this.borders, 2);
    c.setLineDash([]);
    c.lineCap = 'round';
    c.strokeStyle = '#8ba1a8';
    this.rivers.forEach((list, i) => { c.lineWidth = Math.max(line(0.8), [0.5, 1, 1.7][i]); draw(list, 3); });
    c.strokeStyle = 'rgba(70,58,42,.26)';
    c.lineWidth = line(4);
    draw(this.coast, 4);
    c.strokeStyle = INK;
    c.lineWidth = line(1.3);
    draw(this.coast, 2);
    c.fillStyle = c.createPattern(this.grain, 'repeat')!;
    c.fillRect(x0, y0, x1 - x0, y1 - y0);
    this.drawMarks(c, z, x0, y0, Math.min(x1, w * cell), Math.min(y1, h * cell));
  }

  private drawMarks(c: CanvasRenderingContext2D, z: number, x0: number, y0: number, x1: number, y1: number): void {
    const pad = 30, list = this.marks;
    let lo = 0, hi = list.length;
    while (lo < hi) { const mid = (lo + hi) >> 1; if (list[mid].y < y0 - 2) lo = mid + 1; else hi = mid; }
    for (let i = lo; i < list.length && list[i].y < y1 + pad; i++) {
      const m = list[i];
      if (m.x < x0 - pad || m.x > x1 + pad || m.s * z < 2) continue;
      c.drawImage(this.sprites[m.k], m.x - m.s / 2, m.y - m.s * 0.96, m.s, m.s);
    }
  }

  private tile(level: number, tx: number, ty: number, dpr: number): HTMLCanvasElement {
    const el = document.createElement('canvas'), span = TILE / level;
    el.width = el.height = Math.round(TILE * dpr);
    const c = el.getContext('2d')!;
    c.setTransform(level * dpr, 0, 0, level * dpr, -tx * TILE * dpr, -ty * TILE * dpr);
    this.drawArea(c, level, tx * span, ty * span, (tx + 1) * span, (ty + 1) * span);
    return el;
  }

  /** Vẽ phần nhìn thấy: (sx, sy) là vị trí màn hình của gốc thế giới. Trả true nếu còn ô chưa vẽ, cần gọi lại. */
  paint(c: CanvasRenderingContext2D, dpr: number, zoom: number, sx: number, sy: number, cw: number, ch: number): boolean {
    const { w, h, cell } = this.m, W = w * cell, H = h * cell;
    c.imageSmoothingEnabled = true;
    c.imageSmoothingQuality = 'high';
    // Ảnh toàn cảnh luôn lót dưới, nên kéo nhanh không bao giờ thấy ô trống.
    c.drawImage(this.overview, sx, sy, W * zoom, H * zoom);
    if (zoom < LIVE_ZOOM) return false;
    if (dpr !== this.tileDpr) { this.tiles.clear(); this.tileDpr = dpr; }
    const level = LEVELS.find((l) => l >= zoom * 0.85) ?? LEVELS[LEVELS.length - 1], size = (TILE / level) * zoom;
    let budget = TILES_PER_FRAME, missing = false;
    for (let ty = Math.max(0, Math.floor(-sy / size)); ty * size + sy < ch && ty * (TILE / level) < H; ty++) {
      for (let tx = Math.max(0, Math.floor(-sx / size)); tx * size + sx < cw && tx * (TILE / level) < W; tx++) {
        const key = `${level}:${tx}:${ty}`;
        let t = this.tiles.get(key);
        if (!t) {
          if (budget-- <= 0) { missing = true; continue; }
          t = this.tile(level, tx, ty, dpr);
        }
        // Đưa về cuối hàng: ô lâu không dùng bị bỏ trước.
        this.tiles.delete(key);
        this.tiles.set(key, t);
        c.drawImage(t, sx + tx * size, sy + ty * size, size + 0.5, size + 0.5);
      }
    }
    for (const k of this.tiles.keys()) { if (this.tiles.size <= MAX_TILES) break; this.tiles.delete(k); }
    return missing;
  }
}
