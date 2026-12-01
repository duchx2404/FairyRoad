// Sinh bản đồ TienLo: node --experimental-strip-types tools/gen_world.ts [seed]
// Tất định theo seed. Kết quả: src/data/world.json. Không sửa tay file kết quả.
import { writeFileSync } from 'node:fs';
import { hash, keyed } from '../src/core/rng.ts';
import { validateWorld, type FactionDef, type PlaceDef, type RoadDef, type WorldDef } from '../src/core/world.ts';

const SEED = process.argv[2] ?? 'tienlo-noi-hai-1';
const W = 360, H = 200, CELL = 5; // 1 đơn vị = 10 dặm → 18.000 × 10.000 dặm
const N = W * H;
const at = (x: number, y: number) => y * W + x;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

// ---------- nhiễu ----------
function noise(key: string, scale: number, octaves: number): (x: number, y: number) => number {
  const P = 256, r = keyed(SEED, 'noise', key);
  const g = Float32Array.from({ length: P * P }, () => r.next());
  const s = (t: number) => t * t * (3 - 2 * t);
  const one = (x: number, y: number) => {
    const xi = Math.floor(x), yi = Math.floor(y), u = s(x - xi), v = s(y - yi);
    const q = (i: number, j: number) => g[(((yi + j) % P + P) % P) * P + (((xi + i) % P + P) % P)];
    return (q(0, 0) * (1 - u) + q(1, 0) * u) * (1 - v) + (q(0, 1) * (1 - u) + q(1, 1) * u) * v;
  };
  return (x, y) => {
    let sum = 0, amp = 1, tot = 0, f = 1 / scale;
    for (let o = 0; o < octaves; o++) { sum += amp * one(x * f + o * 37, y * f + o * 91); tot += amp; amp *= 0.5; f *= 2; }
    return sum / tot;
  };
}
const quantile = (a: number[], q: number) => [...a].sort((x, y) => x - y)[Math.floor(q * (a.length - 1))];

// ---------- địa hình: đại lục vòng quanh nội hải, hở một eo biển, quần đảo ở rìa ----------
const nH = noise('cao', 46, 6), nW = noise('am', 60, 4), nQ = noise('linh', 34, 4), nD = noise('hiem', 40, 3), nIsle = noise('dao', 16, 3);
const raw = new Float32Array(N);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  const dx = (x - 176) / 148, dy = (y - 98) / 76;
  const d = Math.hypot(dx, dy), ang = Math.atan2(dy, dx);
  let ring = 1 - Math.abs(d - 0.68) / 0.36;
  ring -= 1.1 * Math.exp(-(((ang - 0.75) / 0.16) ** 2)); // eo biển phía đông nam
  ring -= 0.5 * Math.exp(-(((ang + 2.5) / 0.1) ** 2)); // vịnh phía tây bắc
  const isle = Math.max(0, nIsle(x, y) - 0.56) * 7;
  const edge = Math.min(x, y, W - 1 - x, H - 1 - y);
  raw[at(x, y)] = ring * 0.75 + (nH(x, y) - 0.5) * 2.3 + (d > 1.02 || d < 0.3 ? isle : 0) - Math.max(0, 10 - edge) * 0.25;
}
const sea = quantile([...raw], 0.52);
const land = (i: number) => raw[i] > sea;
const landVals = [...raw].filter((v) => v > sea);
const mount = quantile(landVals, 0.86), hill = quantile(landVals, 0.66);
const near4 = (i: number) => {
  const x = i % W, y = (i / W) | 0, out: number[] = [];
  if (x > 0) out.push(i - 1);
  if (x < W - 1) out.push(i + 1);
  if (y > 0) out.push(i - W);
  if (y < H - 1) out.push(i + W);
  return out;
};
const near8 = (i: number) => {
  const x = i % W, y = (i / W) | 0, out: number[] = [];
  for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) if ((a || b) && x + a >= 0 && x + a < W && y + b >= 0 && y + b < H) out.push(at(x + a, y + b));
  return out;
};
const terrain = new Array<string>(N);
for (let i = 0; i < N; i++) {
  const x = i % W, y = (i / W) | 0, v = raw[i], w = nW(x, y);
  terrain[i] = v <= sea ? (v > sea - 0.22 ? '-' : '~') : v > mount ? 'm' : y < 30 + nH(x + 9, y) * 14 ? 's' : v > hill ? 'h' : w < 0.4 ? 'd' : w > 0.54 ? 'f' : '.';
}

// ---------- sông: ngập ưu tiên từ biển rồi dồn dòng ----------
class Heap {
  private a: [number, number][] = [];
  get size() { return this.a.length; }
  push(k: number, v: number) {
    const a = this.a; a.push([k, v]);
    for (let i = a.length - 1; i > 0;) { const p = (i - 1) >> 1; if (a[p][0] <= a[i][0]) break; [a[p], a[i]] = [a[i], a[p]]; i = p; }
  }
  pop(): [number, number] {
    const a = this.a, top = a[0], last = a.pop()!;
    if (a.length) {
      a[0] = last;
      for (let i = 0;;) { let m = i; for (const c of [2 * i + 1, 2 * i + 2]) if (c < a.length && a[c][0] < a[m][0]) m = c; if (m === i) break; [a[m], a[i]] = [a[i], a[m]]; i = m; }
    }
    return top;
  }
}
const down = new Int32Array(N).fill(-1), order: number[] = [], done = new Uint8Array(N), flow = new Float32Array(N);
{
  const h = new Heap();
  for (let i = 0; i < N; i++) if (!land(i)) { done[i] = 1; if (near8(i).some(land)) h.push(raw[i], i); }
  while (h.size) {
    const [k, i] = h.pop();
    for (const j of near8(i)) if (!done[j]) { done[j] = 1; down[j] = i; order.push(j); h.push(Math.max(k, raw[j] + nIsle(j % W, (j / W) | 0) * 0.25) + 1e-4, j); }
  }
  for (const i of order.reverse()) { flow[i] += 0.4 + nW(i % W, (i / W) | 0); if (down[i] >= 0) flow[down[i]] += flow[i]; }
}
const riverMin = 34;
const rivers: number[][] = [];
for (let i = 0; i < N; i++) if (land(i) && flow[i] > riverMin) rivers.push([i, down[i], flow[i] > 400 ? 3 : flow[i] > 120 ? 2 : 1]);

// ---------- đảo và đại lục ----------
const comp = new Int32Array(N).fill(-1), compSize: number[] = [];
function findLands(): void {
  comp.fill(-1);
  compSize.length = 0;
  for (let i = 0; i < N; i++) if (land(i) && comp[i] < 0) {
    const c = compSize.length; let k = 0; const st = [i]; comp[i] = c;
    while (st.length) { const j = st.pop()!; k++; for (const n of near4(j)) if (land(n) && comp[n] < 0) { comp[n] = c; st.push(n); } }
    compSize.push(k);
  }
}
findLands();
const main = compSize.indexOf(Math.max(...compSize));

// ---------- nước: loang có chi phí, núi và sông thành biên giới ----------
const STATES = 6;
const rs = keyed(SEED, 'states');
const mainCells = [...Array(N).keys()].filter((i) => comp[i] === main && terrain[i] !== 'm');
const capCells: number[] = [];
const dist2 = (a: number, b: number) => ((a % W) - (b % W)) ** 2 + (((a / W) | 0) - ((b / W) | 0)) ** 2;
for (let k = 0; k < STATES; k++) {
  const cand = Array.from({ length: 60 }, () => rs.pick(mainCells)!);
  capCells.push(k === 0 ? cand[0] : cand.reduce((b, c) => (Math.min(...capCells.map((q) => dist2(q, c))) > Math.min(...capCells.map((q) => dist2(q, b))) ? c : b)));
}
const state = new Int8Array(N).fill(-1);
const stateShare = new Array<number>(STATES).fill(0);
{
  const bias = capCells.map(() => rs.range(0.8, 1.25));
  const totalLand = [...Array(N).keys()].filter(land).length;
  const nB = noise('bien-gioi', 14, 3);
  const spread = () => {
    const h = new Heap(), cost = new Float64Array(N).fill(Infinity);
    state.fill(-1);
    capCells.forEach((c, k) => { cost[c] = 0; state[c] = k; h.push(0, c); });
    while (h.size) {
      const [d, i] = h.pop();
      if (d > cost[i]) continue;
      for (const j of near8(i)) {
        const diag = j % W !== i % W && ((j / W) | 0) !== ((i / W) | 0) ? 1.414 : 1;
        // Nhiễu làm biên giới uốn theo đất thay vì chạy thẳng.
        const step = (!land(j) ? 4 : terrain[j] === 'm' ? 4 : flow[j] > 120 ? 3 : 1) * diag * (0.35 + 1.3 * nB(j % W, (j / W) | 0));
        const nd = d + step * bias[state[i]];
        if (nd < cost[j]) { cost[j] = nd; state[j] = state[i]; h.push(nd, j); }
      }
    }
    stateShare.fill(0);
    for (let i = 0; i < N; i++) if (land(i)) stateShare[state[i]] += 1 / totalLand;
  };
  // Nước rộng quá thì đi lại tốn hơn, nước hẹp quá thì rẻ hơn, lặp tới khi diện tích đất tương đối đều.
  const balance = () => {
    for (let round = 0; round < 60; round++) {
      spread();
      if (Math.max(...stateShare) < 0.195 && Math.min(...stateShare) > 0.14) return;
      stateShare.forEach((v, k) => { bias[k] *= (Math.max(v, 0.02) * STATES) ** 0.25; });
    }
  };
  // Dời kinh đô về giữa phần đất sống được trên đại lục, rồi chia lại; vài lượt là ổn định.
  const good = (i: number) => comp[i] === main && !['m', 's', 'd'].includes(terrain[i]);
  for (let round = 0; round < 8; round++) {
    balance();
    for (let k = 0; k < STATES; k++) {
      let sx = 0, sy = 0, n = 0;
      for (let i = 0; i < N; i++) if (state[i] === k && comp[i] === main) { sx += i % W; sy += (i / W) | 0; n++; }
      const c = { x: sx / n, y: sy / n };
      let bestCell = -1, bd = Infinity;
      for (let i = 0; i < N; i++) {
        if (state[i] !== k || comp[i] !== main || terrain[i] === 'm') continue;
        // Sa mạc, tuyết vẫn được nhưng phải trả giá bằng khoảng cách.
        const d = Math.hypot((i % W) - c.x, ((i / W) | 0) - c.y) + (good(i) ? 0 : 12) + (flow[i] > 34 ? -2 : 0);
        if (d < bd) { bd = d; bestCell = i; }
      }
      capCells[k] = bestCell;
    }
  }
  balance();
  console.log('diện tích nước:', stateShare.map((v) => `${(v * 100).toFixed(0)}%`).join(' '));
}
/** Chia suất cho các nước theo diện tích, mỗi nước ít nhất min; tổng đúng bằng total. */
function quotaByState(total: number, min: number): number[] {
  const q = stateShare.map((v) => Math.max(min, Math.floor(v * total)));
  for (let k = 0; q.reduce((x, y) => x + y, 0) !== total; k++) {
    const left = total - q.reduce((x, y) => x + y, 0);
    const pick = q.map((v, i) => ({ i, d: stateShare[i] * total - v })).sort((x, y) => (left > 0 ? y.d - x.d : x.d - y.d))[0].i;
    q[pick] += left > 0 ? 1 : -1;
    if (k > 500) throw new Error('Không chia được suất');
  }
  return q;
}

// ---------- linh khí theo hệ: suy từ địa hình quanh ô, cộng nhiễu riêng từng hệ ----------
const EL = ['kim', 'moc', 'thuy', 'hoa', 'tho', 'loi', 'phong', 'bang'] as const;
type El = (typeof EL)[number];
const elField: Record<El, Float32Array> = Object.fromEntries(EL.map((e) => [e, new Float32Array(N)])) as Record<El, Float32Array>;
{
  const nEl = Object.fromEntries(EL.map((e) => [e, noise(`he-${e}`, 30, 3)])) as Record<El, (x: number, y: number) => number>;
  const R = 4;
  for (let i = 0; i < N; i++) {
    if (!land(i)) continue;
    const x = i % W, y = (i / W) | 0, c: Record<string, number> = {};
    let n = 0;
    for (let b = -R; b <= R; b++) for (let a = -R; a <= R; a++) {
      const u = x + a, v = y + b;
      if (u < 0 || v < 0 || u >= W || v >= H || a * a + b * b > R * R) continue;
      const j = at(u, v), k = land(j) ? terrain[j] : 'bien';
      c[k] = (c[k] ?? 0) + 1;
      if (land(j) && flow[j] > riverMin) c.song = (c.song ?? 0) + 1;
      n++;
    }
    const f = (k: string) => (c[k] ?? 0) / n;
    const south = y / H;
    const base: Record<El, number> = {
      kim: f('m') * 1.3 + f('h') * 0.5,
      moc: f('f') * 1.6 + f('song') * 0.6,
      thuy: f('song') * 2 + f('bien') * 0.8 + f('s') * 0.9,
      hoa: f('d') * 1.3 + south * 0.25,
      tho: f('.') * 0.9 + f('h') * 0.5 + f('d') * 0.25,
      loi: f('m') * 0.6 + f('h') * 0.5 + f('bien') * 0.1,
      phong: f('.') * 0.5 + f('bien') * 0.2 + f('s') * 0.3 + f('d') * 0.2,
      bang: f('s') * 1.6,
    };
    // Căn bậc hai: hệ hiếm (băng) không vọt lên gấp chín lần khi chia cho trung bình.
    for (const e of EL) elField[e][i] = Math.sqrt((base[e] + 0.08) * (0.35 + 1.3 * nEl[e](x, y)));
  }
  // Chia cho trung bình toàn đất: 1 = bình thường, 2 = đậm gấp đôi.
  for (const e of EL) {
    let sum = 0, n = 0;
    for (let i = 0; i < N; i++) if (land(i)) { sum += elField[e][i]; n++; }
    for (let i = 0; i < N; i++) elField[e][i] /= sum / n;
  }
}
const elAt = (p: { x: number; y: number }, e: El) => elField[e][at(clamp(Math.floor(p.x / CELL), 0, W - 1), clamp(Math.floor(p.y / CELL), 0, H - 1))];

// ---------- tên ----------
const A = 'An Bạch Bích Cẩm Chu Cổ Dạ Đan Đông Giáng Hàn Hạc Hoàng Huyền Khê Kim Lam Lăng Lạc Linh Long Lộc Mặc Mộc Nam Nghi Ngân Ngọc Nhạn Nhật Phong Phù Phụng Quế Quỳnh Sương Tây Thạch Thanh Thiên Thu Thúy Thương Tịch Tiêu Tố Trầm Trúc Trường Tùng Từ Tử Uyển Vân Viễn Vĩnh Vọng Vũ Xích Xuân Yên'.split(' ');
const B = 'Ải Ân Ba Bình Châu Cốc Cương Dương Đàm Đài Điền Định Giang Hà Hải Hoa Hồ Hưng Hương Khánh Khâu Kiều Lâm Lĩnh Lộ Lương Mai Minh Môn Nguyên Nguyệt Ninh Phường Phố Quan Quang Sa Sơn Tân Thành Thịnh Thôn Thủy Tĩnh Trạch Trì Trung Tuyền Uyên Vực Vinh Xuyên Ý'.split(' ');
// Tên không dùng, để khỏi trùng địa danh của game khác.
const used = new Set<string>(['Huyền Nguyệt', 'Ngân Hồ', 'Bạch Mai']);
const rn = keyed(SEED, 'names');
function name(ok: (full: string) => boolean = () => true): string {
  for (let t = 0; t < 20000; t++) {
    const n = `${rn.pick(A)} ${rn.pick(B)}`;
    if (!used.has(n) && ok(n)) { used.add(n); return n; }
  }
  // Hết cặp hai chữ thì ghép ba chữ.
  for (;;) {
    const n = `${rn.pick(A)} ${rn.pick(A)} ${rn.pick(B)}`;
    const w = n.split(' ');
    if (w[0] !== w[1] && !used.has(n)) { used.add(n); return n; }
  }
}
const FAMILY = 'Lý Trần Lâm Triệu Vương Tống Đỗ Hàn Tô Bạch Diệp Cố Tần Thẩm Lục Giang Mạnh Tạ Chu Phương Quách Khương Liễu Đường Ngô Tiết Kỷ Mộ Ôn Nhiếp Từ Đinh Phó Hứa Tào Nhạc Kiều Vệ Đào Sầm Cao Hạ Lương Dư Bùi Âu Dịch Nguyễn Trịnh Tiêu Mạc La Đổng Viên Văn Thạch Thôi Lỗ Trình Vạn'.split(' ');
const NAM = 'Minh Viễn|Trường Phong|Nhất Phàm|Tử Hiên|Thanh Vân|Cảnh Hành|Vô Kỵ|Thừa Vũ|Thiên Hữu|Bách Xuyên|Kính Đức|Huyền Thanh|Tịch Dương|Vân Đình|Tri Thu|Mộ Bạch|Lăng Tiêu|Hoài Chân|Quân Hạo|Văn Sinh|An Chi|Bất Phàm|Chí Viễn|Đạo Nhiên|Gia Mộc|Khải Trạch|Ngọc Đường|Phi Vũ|Sơ Dương|Tĩnh An|Uy Chấn|Xuân Lai|Diệc Thần|Hạc Minh|Tùng Niên|Thủ Chuyết'.split('|');
const NU = 'Nguyệt Nhi|Thanh Hà|Vãn Tình|Như Sương|Tử Yên|Linh Lung|Ngọc Dao|Tố Tâm|Uyển Thanh|Hàn Mai|Tịnh Thu|Vân Thư|Minh Châu|Nhược Vũ|Bích Đào|Cẩm Sắt|Diệu Âm|Giáng Tuyết|Hồng Lăng|Khinh Vũ|Lạc Anh|Mộng Điệp|Niệm Từ|Phù Dung|Quỳnh Hoa|Sơ Ảnh|Thủy Tiên|Tuyết Kiến|Xuân Nha|Yên Nhiên|Chỉ Nhược|Đạm Nhã|Tư Vũ|Lan Hinh|Ánh Nguyệt|Thư Ý'.split('|');

// ---------- nơi chốn ----------
const places: PlaceDef[] = [];
const rp = keyed(SEED, 'places');
const all = [...Array(N).keys()];
const isCoast = (i: number) => land(i) && near4(i).some((j) => !land(j));
const isRiver = (i: number) => flow[i] > riverMin && land(i);
const bucket = new Map<number, PlaceDef[]>();
const BK = 25;
const bk = (x: number, y: number) => Math.floor(y / BK) * 1000 + Math.floor(x / BK);
function closeTo(x: number, y: number, r: number, kind?: string): boolean {
  const k = Math.ceil(r / BK);
  for (let j = -k; j <= k; j++) for (let i = -k; i <= k; i++) for (const p of bucket.get(bk(x + i * BK, y + j * BK)) ?? []) {
    if ((!kind || p.kind === kind) && Math.hypot(p.x - x, p.y - y) < r) return true;
  }
  return false;
}
const regionOf = (i: number) => (state[i] >= 0 ? `nuoc${state[i]}` : 'ngoai');
function put(kind: string, i: number, label: string, o: Partial<PlaceDef> = {}): PlaceDef {
  const x = Math.round(((i % W) + rp.range(0.15, 0.85)) * CELL * 10) / 10, y = Math.round((((i / W) | 0) + rp.range(0.15, 0.85)) * CELL * 10) / 10;
  const p: PlaceDef = { id: `${kind}${places.length}`, name: label, kind, region: regionOf(i), x, y, danger: 0, qi: 1, ...o };
  places.push(p);
  const k = bk(x, y);
  bucket.set(k, [...(bucket.get(k) ?? []), p]);
  return p;
}
function scatter(kind: string, count: number, gap: number, fit: (i: number) => number, label: () => string, o?: () => Partial<PlaceDef>, placed?: (i: number) => void): PlaceDef[] {
  const cells = all.filter((i) => fit(i) > 0), out: PlaceDef[] = [];
  for (let t = 0; out.length < count && t < count * 400; t++) {
    const i = cells[rp.int(0, cells.length - 1)];
    const g = gap * (t > count * 200 ? 0.5 : 1);
    const x = ((i % W) + 0.5) * CELL, y = (((i / W) | 0) + 0.5) * CELL;
    if (rp.next() > fit(i) || closeTo(x, y, 8) || closeTo(x, y, g, kind)) continue;
    out.push(put(kind, i, label(), o?.()));
    placed?.(i);
  }
  if (out.length < count) console.warn(`${kind}: chỉ đặt được ${out.length}/${count}`);
  return out;
}
const T = (...k: string[]) => (i: number) => (k.includes(terrain[i]) ? 1 : 0);
const livable = (i: number) => !land(i) ? 0 : ({ '.': 1, f: 0.6, h: 0.4, d: 0.12, s: 0.2, m: 0 }[terrain[i]] ?? 0) * (isRiver(i) ? 1 : isCoast(i) ? 0.9 : 0.45);
const bigEnough = (i: number) => land(i) && compSize[comp[i]] >= 25;

const stateNames = capCells.map(() => name((n) => /^(Đông|Tây|Nam) /.test(n) === false));
capCells.forEach((c, k) => put('kinh', c, `${stateNames[k]} Kinh`, { people: { count: 8, realm: [0, 3] } }));
scatter('thanh', 96, 46, (i) => (bigEnough(i) ? livable(i) : 0), () => `${name()} Thành`, () => ({ people: { count: 2, realm: [0, 2] } }));
scatter('tran', 252, 20, (i) => (bigEnough(i) ? livable(i) : 0), () => `${name()} Trấn`, () => ({ people: { count: 1, realm: [0, 1] } }));
scatter('thon', 178, 16, livable, () => `${name()} Thôn`, () => ({ people: { count: 1, realm: [0, 0] } }));
const sectFit = (i: number) => (land(i) ? ({ m: 1, h: 0.8, f: 0.4, s: 0.5, d: 0.3, '.': 0.1 }[terrain[i]] ?? 0) * clamp(nQ(i % W, (i / W) | 0) * 1.6 - 0.3, 0, 1) : 0);
const SECT_WORD = ['Tông', 'Môn', 'Phái', 'Cung', 'Các', 'Cốc', 'Quán', 'Đường'];
const sect = (tier: number, count: number, gap: number, people: PlaceDef['people']) => {
  const word = tier === 3 ? ['Thánh Địa', 'Cung', 'Tông'] : SECT_WORD;
  // Tông vừa và nhỏ chia suất theo diện tích nước. Đại tông xếp riêng ở dưới (mỗi nước một).
  const quota = tier === 3 ? undefined : quotaByState(count, tier === 2 ? 2 : 5), have = new Array<number>(STATES).fill(0);
  const open = (i: number) => (quota && state[i] >= 0 && have[state[i]] >= quota[state[i]] ? 0 : 1);
  return scatter('tong', count, gap, (i) => (tier > 1 && compSize[comp[i]] < 200 ? 0 : sectFit(i) * open(i)), () => `${name()} ${rp.pick(word)}`, () => ({ people }), (i) => { if (state[i] >= 0) have[state[i]]++; }).map((p) => ({ p, tier }));
};
const sects = [...sect(3, 6, 150, { count: 8, realm: [1, 6] }), ...sect(2, 20, 80, { count: 5, realm: [1, 4] }), ...sect(1, 46, 40, { count: 3, realm: [0, 3] })];
scatter('cho', 12, 120, livable, () => `${name()} Phường Thị`, () => ({ people: { count: 3, realm: [1, 2] } }));
scatter('quan', 10, 90, (i) => (land(i) && near4(i).some((j) => land(j) && state[j] !== state[i]) ? (terrain[i] === 'h' || terrain[i] === 'm' ? 1 : 0.4) : 0), () => `${name()} Quan`, () => ({ people: { count: 1, realm: [1, 2] } }));
scatter('rung', 240, 14, T('f'), () => `${name()} Lâm`);
scatter('nui', 120, 18, T('m', 'h'), () => `${name()} Sơn`);
scatter('coc', 120, 16, (i) => (terrain[i] === 'h' && isRiver(i) ? 1 : terrain[i] === 'h' ? 0.3 : 0), () => `${name()} Cốc`);
scatter('dong', 240, 14, (i) => (terrain[i] === 'm' ? 1 : terrain[i] === 'h' ? 0.6 : terrain[i] === 's' ? 0.3 : 0), () => `${name()} Động`);
scatter('dam', 30, 30, (i) => (terrain[i] === 'f' && isRiver(i) ? 1 : 0), () => `${name()} Trạch`);
scatter('samac', 24, 26, T('d'), () => `${name()} Sa Mạc`);
scatter('ditich', 44, 40, (i) => (land(i) ? 0.5 : 0), () => `Di tích ${name()}`);
scatter('bicanh', 32, 60, (i) => (land(i) ? 0.5 : 0), () => `Bí cảnh ${name()}`);
scatter('linhmach', 24, 60, (i) => (T('m', 'h')(i) ? clamp(nQ(i % W, (i / W) | 0) * 2 - 0.7, 0, 1) : 0), () => `Linh mạch ${name()}`);
scatter('khoang', 20, 60, T('m', 'h'), () => `Mỏ ${name()}`);
scatter('hang', 44, 40, (i) => (land(i) && terrain[i] !== '.' ? 0.6 : 0), () => `Sào huyệt ${name()}`);
scatter('dao', 60, 14, (i) => (land(i) && comp[i] !== main && compSize[comp[i]] < 60 ? 1 : 0), () => `Đảo ${name()}`);

// ---------- hai lục địa (user chốt 2026-12-01): khoét biển ở hai eo đất ----------
// Làm sau khi đặt xong nơi chốn, nên tên và vị trí mọi nơi khác giữ nguyên.
const CUTS = [{ x: 94.5, y: 67, r: 7 }, { x: 216.5, y: 108.5, r: 7.5 }];
const homeLand: number[] = []; // lục địa của từng nước (mã khối đất)
{
  const nCut = noise('khoet', 5, 2), cut: number[] = [];
  for (let i = 0; i < N; i++) {
    const x = i % W, y = (i / W) | 0;
    if (land(i) && CUTS.some((c) => Math.hypot(x - c.x, y - c.y) < c.r + (nCut(x, y) - 0.5) * 5)) cut.push(i);
  }
  for (const i of cut) raw[i] = sea - 0.3;
  findLands();
  // Mảnh vụn văng ra cạnh chỗ khoét thì chìm luôn.
  for (let i = 0; i < N; i++) if (land(i) && compSize[comp[i]] < 12 && CUTS.some((c) => Math.hypot((i % W) - c.x, ((i / W) | 0) - c.y) < c.r + 6)) { raw[i] = sea - 0.3; cut.push(i); }
  findLands();
  for (const i of cut) {
    const x = i % W, y = (i / W) | 0;
    let shore = false;
    for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) if (x + a >= 0 && x + a < W && y + b >= 0 && y + b < H && land(at(x + a, y + b))) shore = true;
    terrain[i] = shore ? '-' : '~';
  }
  for (const c of capCells) homeLand.push(comp[c]);
  const mains = [...new Set(homeLand)];
  if (mains.length !== 2) throw new Error(`Phải có đúng hai lục địa, đang có ${mains.length}`);
  // Nơi nằm trên chỗ khoét dời vào bờ gần nhất.
  for (const p of places) {
    const i = at(Math.floor(p.x / CELL), Math.floor(p.y / CELL));
    if (land(i)) continue;
    const spots = [...Array(N).keys()].filter((j) => land(j) && mains.includes(comp[j]) && Math.hypot((j % W) - i % W, ((j / W) | 0) - ((i / W) | 0)) < 20)
      .map((j) => ({ x: ((j % W) + 0.5) * CELL, y: (((j / W) | 0) + 0.5) * CELL })).sort((a, b) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y));
    const to = spots.find((q) => places.every((o) => o === p || Math.hypot(o.x - q.x, o.y - q.y) >= 8));
    if (!to) throw new Error(`Không dời được ${p.name}`);
    console.log(`dời vào bờ: ${p.name}`);
    p.x = to.x; p.y = to.y;
  }
  // Phần đất nước khác dính bên kia biển về nước cùng lục địa, loang từ đất của nước đó.
  const h = new Heap(), seenCell = new Uint8Array(N);
  let moved = 0;
  for (let i = 0; i < N; i++) if (land(i) && mains.includes(comp[i]) && state[i] >= 0 && homeLand[state[i]] === comp[i]) { seenCell[i] = 1; h.push(0, i); }
  while (h.size) {
    const [d, i] = h.pop();
    for (const j of near8(i)) if (land(j) && !seenCell[j] && mains.includes(comp[j])) { seenCell[j] = 1; if (state[j] !== state[i]) moved++; state[j] = state[i]; h.push(d + 1, j); }
  }
  const total = [...Array(N).keys()].filter(land).length;
  stateShare.fill(0);
  for (let i = 0; i < N; i++) if (land(i)) stateShare[state[i]] += 1 / total;
  for (const p of places) p.region = regionOf(at(Math.floor(p.x / CELL), Math.floor(p.y / CELL)));
  console.log(`hai lục địa: ${mains.map((c) => compSize[c]).join(' / ')} ô, khoét ${cut.length}, đổi nước ${moved} ô, diện tích ${stateShare.map((v) => `${(v * 100).toFixed(1)}%`).join(' ')}`);
}

// Đại tông (user chốt 2026-12-01): mỗi nước đúng một, mỗi hệ đúng một, và đóng ở nước đậm linh khí hệ mình.
// Đổi chỗ với tông khác hoặc núi, cốc, động hợp hệ nhất trong nước: tên, loại, số người đi theo; toạ độ hai nơi giữ nguyên.
const GREAT: { name: string; el: El }[] = [
  { name: 'Hàn Mai Thánh Địa', el: 'loi' }, // Lưu Quang Cung
  { name: 'Quỳnh Dương Thánh Địa', el: 'thuy' }, // Huyền Sương Cung
  { name: 'Mặc Vực Cung', el: 'hoa' }, // Vô Trần Tông
  { name: 'Lăng Bình Thánh Địa', el: 'kim' }, // Vấn Kiếm Tông
  { name: 'Ngân Thôn Cung', el: 'moc' }, // Vạn Tượng Tông
  { name: 'Viễn Trung Cung', el: 'tho' }, // Tịch Diệt Cung
];
{
  const mean = (k: number, e: El) => {
    let sum = 0, n = 0;
    for (let i = 0; i < N; i++) if (land(i) && state[i] === k) { sum += elField[e][i]; n++; }
    return sum / n;
  };
  // Chỗ đóng tốt nhất của mỗi hệ trong mỗi nước: hệ của tông phải là hệ đậm nhất ở đó, rồi tới đậm và dày linh khí.
  // Thủy và Băng một họ (user chốt 2026-12-01): nơi vượng cả hai vẫn hợp tông Thủy.
  const KIN: Partial<Record<El, El>> = { thuy: 'bang', bang: 'thuy' };
  const ratio = (p: PlaceDef, e: El) => elAt(p, e) / Math.max(...EL.filter((x) => x !== e && x !== KIN[e]).map((x) => elAt(p, x)));
  // Nước của từng đại tông (user duyệt 2026-12-01), theo thứ tự GREAT: Đại Cơ, Đại Sóc, Đại Tấn, Đại Uyển, Đại Sở, Đại Tề.
  const best = [3, 5, 0, 4, 2, 1];
  const chosen: PlaceDef[] = [];
  const far = (p: PlaceDef, l: PlaceDef[], d: number) => l.every((q) => q === p || Math.hypot(p.x - q.x, p.y - q.y) >= d);
  const pickSeat = (g: (typeof GREAT)[number], k: number) => {
    const own = sects.find((x) => x.p.name === g.name)!.p;
    const others = places.filter((p) => p.kind === 'tong' && p !== own), capital = places[k];
    const fit = (p: PlaceDef) => (ratio(p, g.el) > 1 ? 100 : 0) + ratio(p, g.el) * elAt(p, g.el) * (0.6 + nQ(p.x / CELL, p.y / CELL));
    // Không lấy chỗ của tông khác. Cách đại tông khác 2.500 dặm, tông thường 450, kinh đô 900.
    return places.filter((p) => (p === own || ['nui', 'coc', 'dong', 'dam', 'linhmach', 'khoang', 'ditich'].includes(p.kind)) && p.region === `nuoc${k}` && compSize[comp[at(Math.floor(p.x / CELL), Math.floor(p.y / CELL))]] >= 200
      && far(p, chosen, 250) && far(p, others, 30) && far(p, [capital], 90) && !far(p, [capital], 400)).sort((x, y) => fit(y) - fit(x))[0] as PlaceDef | undefined;
  };
  // Long mạch: mỗi nước có một long mạch lớn nuôi đúng hệ của đại tông nước đó (user chốt 2026-12-01).
  // Luật: nước ấy phải nhất thiên hạ về hệ đó, và hệ đó phải đậm nhất trong nước (Thủy được đi kèm Băng).
  const soft = GREAT.map((_, i) => {
    // Mặt nạ nước làm mờ ở biên giới, để linh khí chuyển dần chứ không gãy ngang.
    let m = Float32Array.from({ length: N }, (_, c) => (state[c] === best[i] ? 1 : 0));
    for (let t = 0; t < 24; t++) {
      const n = new Float32Array(N);
      for (let c = 0; c < N; c++) { const q = near4(c); n[c] = (m[c] + q.reduce((a, j) => a + m[j], 0)) / (q.length + 1); }
      m = n;
    }
    return m;
  });
  const LEAD = 1.2; // hơn nước thứ nhì, và hơn hệ thứ nhì trong nước, ít nhất chừng này lần
  for (let round = 0; ; round++) {
    if (round > 400) throw new Error('Long mạch không hội tụ');
    let ok = true;
    GREAT.forEach((g, i) => {
      const k = best[i], mine = mean(k, g.el);
      const otherState = Math.max(...Array.from({ length: STATES }, (_, j) => (j === k ? 0 : mean(j, g.el))));
      const otherEl = Math.max(...EL.filter((e) => e !== g.el && e !== KIN[g.el]).map((e) => mean(k, e)));
      if (mine >= LEAD * otherState && mine >= LEAD * otherEl) return;
      ok = false;
      let sum = 0, n = 0;
      for (let c = 0; c < N; c++) if (land(c)) { elField[g.el][c] *= 1 + 0.03 * soft[i][c]; sum += elField[g.el][c]; n++; }
      for (let c = 0; c < N; c++) elField[g.el][c] /= sum / n; // giữ 1 = trung bình thiên hạ
    });
    if (ok) { console.log(`long mạch: hội tụ sau ${round} vòng`); break; }
  }
  GREAT.forEach((g) => console.log(`  ${g.el}: ${Array.from({ length: STATES }, (_, k) => mean(k, g.el).toFixed(2)).join('  ')}`));
  // Gom chỗ trước rồi mới đổi, để thứ tự đổi không ảnh hưởng nhau.
  const spot = new Array<PlaceDef>(GREAT.length);
  // Hệ ít chỗ hợp nhất chọn trước: Thổ, Kim, Mộc, rồi Lôi, Thủy, Hỏa.
  for (const i of [5, 3, 4, 0, 1, 2]) {
    const g = GREAT[i];
    const p = pickSeat(g, best[i]);
    if (!p || ratio(p, g.el) <= 1) {
      const l = places.filter((q) => q.region === `nuoc${best[i]}`), others = places.filter((q) => q.kind === 'tong' && q.name !== g.name), cap = places[best[i]];
      const hop = l.filter((q) => ratio(q, g.el) > 1);
      throw new Error(`Không có chỗ hợp hệ cho ${g.name}: nơi ${l.length}, hợp hệ ${hop.length} (${[...new Set(hop.map((q) => q.kind))].join(',')}), xa đại tông ${hop.filter((q) => far(q, chosen, 250)).length}, xa tông ${hop.filter((q) => far(q, others, 30)).length}, xa kinh đô ${hop.filter((q) => far(q, [cap], 90)).length}, trong 4000 dặm ${hop.filter((q) => !far(q, [cap], 400)).length}`);
    }
    chosen.push(p);
    spot[i] = p;
  }
  GREAT.forEach((g, i) => {
    const big = sects.find((s) => s.p.name === g.name);
    const now = sects.find((s) => s.p === spot[i]);
    if (!big || big.tier !== 3) throw new Error(`Không đặt được ${g.name}`);
    if (big === now) return;
    const a = big.p, b = spot[i];
    [a.name, b.name] = [b.name, a.name];
    [a.kind, b.kind] = [b.kind, a.kind];
    [a.people, b.people] = [b.people, a.people];
    big.p = b;
    if (now) throw new Error('Không được lấy chỗ của tông khác');
  });
  for (let k = 0; k < STATES; k++) {
    const n = sects.filter((s) => s.tier === 3 && s.p.region === `nuoc${k}`).length;
    if (n !== 1) throw new Error(`nuoc${k} có ${n} đại tông, phải đúng 1`);
  }
}

// ---------- linh khí, nguy hiểm ----------
const CALM = new Set(['kinh', 'thanh', 'tran', 'thon', 'cho', 'tong', 'quan']);
const settled = places.filter((p) => ['kinh', 'thanh', 'tran', 'thon'].includes(p.kind));
const tierOf = new Map(sects.map((s) => [s.p.id, s.tier]));
for (const p of places) {
  const cx = p.x / CELL, cy = p.y / CELL;
  const far = Math.min(...settled.map((q) => Math.hypot(q.x - p.x, q.y - p.y)));
  let d = (nD(cx, cy) - 0.35) * 5 + far / 45 + ({ hang: 1.5, bicanh: 2, ditich: 0.8, dong: 0.3 }[p.kind] ?? 0);
  if (CALM.has(p.kind)) d = Math.min(1, d * 0.4);
  if (p.kind === 'hang') d = Math.max(2, d);
  if (p.kind === 'bicanh') d = Math.max(3, d);
  p.danger = clamp(Math.round(d), 0, 5);
  const q = 0.55 + nQ(cx, cy) * 0.9 + ({ linhmach: 0.9, bicanh: 0.5, nui: 0.15, dong: 0.1 }[p.kind] ?? 0) + (tierOf.get(p.id) ?? 0) * 0.3 + p.danger * 0.06;
  p.qi = Math.round(clamp(q, 0.4, 3) * 100) / 100;
  // Ba hệ đậm nhất ở nơi này.
  p.els = Object.fromEntries(EL.map((e) => [e, elAt(p, e)] as [string, number]).sort((x, y) => y[1] - x[1]).slice(0, 3).map(([e, v]) => [e, Math.round(v * 100) / 100]));
}

// ---------- thế lực ----------
const rf = keyed(SEED, 'factions');
const greatEl = new Map(GREAT.map((g) => [g.name, g.el]));
// Tông vừa, tông nhỏ, gia tộc: chia đều các hệ, ghép theo đất. Xét cặp (thế lực, hệ) hợp nhất trước, mỗi hệ có số suất.
function shareElements(list: FactionDef[]): void {
  const quota = Math.ceil(list.length / EL.length), used = new Map<El, number>(), inState = new Map<string, number>(), done = new Set<FactionDef>();
  // Nước nhà của hệ được nhiều nhất 40% số thế lực hệ đó, nước khác 30%.
  const homeOf = new Map<El, string>(GREAT.map((g) => [g.el, places.find((p) => p.id === factions.find((f) => f.name === g.name)!.seat)!.region]));
  const cap = (e: El, region: string) => Math.max(1, Math.round(quota * (homeOf.get(e) === region ? 0.4 : 0.3)));
  const pairs = list.flatMap((f) => {
    const p = places.find((x) => x.id === f.seat)!, top = Math.max(...EL.map((e) => elAt(p, e)));
    return EL.map((e) => ({ f, e, region: p.region, v: elAt(p, e) / top }));
  }).sort((x, y) => y.v - x.v || (x.f.id < y.f.id ? -1 : 1) || (x.e < y.e ? -1 : 1));
  for (const strict of [true, false]) for (const { f, e, region } of pairs) {
    const key = `${e}|${region}`;
    if (done.has(f) || (used.get(e) ?? 0) >= quota || (strict && (inState.get(key) ?? 0) >= cap(e, region))) continue;
    f.el = e;
    done.add(f);
    used.set(e, (used.get(e) ?? 0) + 1);
    inState.set(key, (inState.get(key) ?? 0) + 1);
  }
}
const factions: FactionDef[] = sects.map(({ p, tier }) => ({
  id: `f.${p.id}`, name: p.name, kind: 'tong', tier, seat: p.id, el: (rf.next(), greatEl.get(p.name) ?? 'kim'), side: rf.weighted(['chinh', 'trung', 'ma'] as const, (s) => ({ chinh: 5, trung: 3, ma: 2 })[s])!, members: 0,
}));
const towns = places.filter((p) => ['kinh', 'thanh', 'tran'].includes(p.kind));
const clan = (tier: number, count: number, kinds: string[], members: number) => {
  const quota = quotaByState(count, tier === 2 ? 2 : 5);
  let id = 0;
  quota.forEach((n, k) => {
    const free = towns.filter((p) => kinds.includes(p.kind) && p.region === `nuoc${k}`);
    for (let t = 0; t < n; t++) {
      if (!free.length) throw new Error(`Nước ${k} thiếu nơi cho gia tộc bậc ${tier}`);
      // Thử 8 nơi, lấy nơi xa các gia tộc đã có nhất.
      const seats = factions.filter((f) => f.kind === 'toc').map((f) => places.find((p) => p.id === f.seat)!);
      const gapTo = (p: PlaceDef) => Math.min(9999, ...seats.map((q) => Math.hypot(p.x - q.x, p.y - q.y)));
      const seat = Array.from({ length: 8 }, () => free[rf.int(0, free.length - 1)]).reduce((x, y) => (gapTo(y) > gapTo(x) ? y : x));
      free.splice(free.indexOf(seat), 1);
      const here = factions.filter((f) => f.seat === seat.id).map((f) => f.family);
      const family = rf.pick(FAMILY.filter((x) => !here.includes(x)))!;
      factions.push({ id: `f.toc${tier}.${id++}`, name: `${family} gia ${seat.name}`, kind: 'toc', tier, seat: seat.id, el: 'kim', side: rf.chance(0.12) ? 'ma' : rf.chance(0.5) ? 'trung' : 'chinh', family, members });
    }
  });
};
clan(2, 27, ['kinh', 'thanh'], 3);
clan(1, 60, ['thanh', 'tran'], 2);
shareElements(factions.filter((f) => f.kind === 'tong' && f.tier < 3));
shareElements(factions.filter((f) => f.kind === 'toc'));

// ---------- đường ----------
const roads: RoadDef[] = [];
const uf = places.map((_, i) => i);
const find = (i: number): number => (uf[i] === i ? i : (uf[i] = find(uf[i])));
const cellOf = (p: PlaceDef) => at(clamp(Math.floor(p.x / CELL), 0, W - 1), clamp(Math.floor(p.y / CELL), 0, H - 1));
function walk(a: PlaceDef, b: PlaceDef): { len: number; wet: number } {
  const d = Math.hypot(a.x - b.x, a.y - b.y), k = Math.max(2, Math.ceil(d / 2.5));
  let len = 0, wet = 0;
  for (let s = 0; s < k; s++) {
    const t = (s + 0.5) / k, c = cellOf({ ...a, x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
    if (!land(c)) wet++;
    len += (d / k) * (terrain[c] === 'm' ? 1.6 : terrain[c] === 'h' || terrain[c] === 'd' ? 1.25 : 1);
  }
  return { len, wet: wet / k };
}
const pairs: { a: number; b: number; d: number; rank: number }[] = [];
places.forEach((p, i) => {
  places.map((q, j) => ({ j, d: Math.hypot(p.x - q.x, p.y - q.y) })).filter((x) => x.j !== i).sort((x, y) => x.d - y.d).slice(0, 14)
    .forEach((x, rank) => pairs.push({ a: i, b: x.j, d: x.d, rank }));
});
const seenPair = new Set<string>();
function addRoad(i: number, j: number, tree: boolean): boolean {
  const key = i < j ? `${i}-${j}` : `${j}-${i}`;
  if (seenPair.has(key)) return false;
  const a = places[i], b = places[j], { len, wet } = walk(a, b);
  if (wet > 0.15) return false;
  seenPair.add(key);
  const r: RoadDef = { a: a.id, b: b.id, len: Math.round(len * 10) };
  const danger = Math.max(a.danger, b.danger);
  if (!tree && danger >= 3) r.minRealm = danger - 1;
  else if (tree && danger >= 4 && !(CALM.has(a.kind) && CALM.has(b.kind))) r.minRealm = danger - 3;
  roads.push(r);
  uf[find(i)] = find(j);
  return true;
}
pairs.sort((x, y) => x.d - y.d);
for (const p of pairs) if (find(p.a) !== find(p.b)) addRoad(p.a, p.b, true);
for (const p of pairs) if (p.rank < 3 && p.d < 70) addRoad(p.a, p.b, false);
// Phần còn rời (đảo, bờ kia): nối bằng thuyền ở cặp gần nhất.
for (;;) {
  const roots = new Map<number, number[]>();
  places.forEach((_, i) => roots.set(find(i), [...(roots.get(find(i)) ?? []), i]));
  if (roots.size === 1) break;
  const small = [...roots.values()].sort((x, y) => x.length - y.length)[0], own = find(small[0]);
  let best = { i: -1, j: -1, d: Infinity };
  for (const i of small) places.forEach((q, j) => {
    if (find(j) === own) return;
    const d = Math.hypot(places[i].x - q.x, places[i].y - q.y) * (['thanh', 'tran', 'thon', 'kinh'].includes(q.kind) ? 1 : 1.3);
    if (d < best.d) best = { i, j, d };
  });
  const a = places[best.i], b = places[best.j];
  roads.push({ a: a.id, b: b.id, len: Math.round(Math.hypot(a.x - b.x, a.y - b.y) * 10), boat: true });
  uf[find(best.i)] = find(best.j);
}

// ---------- đường biển giữa hai lục địa: nối các bến (thành, trấn ven biển) gần nhau nhất, rải đều ----------
{
  const dry = (p: PlaceDef) => { const x = Math.floor(p.x / CELL), y = Math.floor(p.y / CELL); for (let b = -3; b <= 3; b++) for (let a = -3; a <= 3; a++) if (!land(at(clamp(x + a, 0, W - 1), clamp(y + b, 0, H - 1)))) return false; return true; };
  const [l0, l1] = [...new Set(homeLand)];
  const ports = places.filter((p) => ['thanh', 'tran'].includes(p.kind) && !dry(p));
  const open = (a: PlaceDef, b: PlaceDef) => walk(a, b).wet > 0.7; // không chạy thuyền xuyên đất
  const lines = ports.filter((p) => comp[cellOf(p)] === l0).flatMap((a) => ports.filter((p) => comp[cellOf(p)] === l1).map((b) => ({ a, b, d: Math.hypot(a.x - b.x, a.y - b.y) })))
    .filter((l) => l.d < 260 && open(l.a, l.b)).sort((x, y) => x.d - y.d);
  const used: typeof lines = [];
  for (const l of lines) {
    if (used.length >= 8 || used.some((u) => Math.hypot(u.a.x - l.a.x, u.a.y - l.a.y) < 150 || Math.hypot(u.b.x - l.b.x, u.b.y - l.b.y) < 150)) continue;
    used.push(l);
    if (roads.some((r) => (r.a === l.a.id && r.b === l.b.id) || (r.a === l.b.id && r.b === l.a.id))) continue;
    roads.push({ a: l.a.id, b: l.b.id, len: Math.round(l.d * 10), boat: true });
  }
  if (used.length < 3) throw new Error(`Chỉ có ${used.length} tuyến biển giữa hai lục địa`);
  console.log('tuyến biển:', used.map((u) => `${u.a.name} - ${u.b.name} ${Math.round(u.d * 10)} dặm`).join('; '));
}

// ---------- nơi có người ở luôn có đường cho phàm nhân: mở các đoạn hiểm trên lối ít hiểm nhất ----------
{
  const adj = new Map<string, RoadDef[]>(places.map((p) => [p.id, []]));
  for (const r of roads) { adj.get(r.a)!.push(r); adj.get(r.b)!.push(r); }
  const h = new Heap(), cost = places.map(() => Infinity), via: (RoadDef | undefined)[] = places.map(() => undefined);
  const ix = new Map(places.map((p, i) => [p.id, i]));
  cost[0] = 0;
  h.push(0, 0);
  while (h.size) {
    const [d, i] = h.pop();
    if (d > cost[i]) continue;
    for (const r of adj.get(places[i].id)!) {
      const j = ix.get(r.a === places[i].id ? r.b : r.a)!, nd = d + (r.minRealm ? 1e7 : 0) + r.len;
      if (nd < cost[j]) { cost[j] = nd; via[j] = r; h.push(nd, j); }
    }
  }
  for (const p of places) {
    if (!['kinh', 'thanh', 'tran', 'thon', 'cho', 'tong', 'quan'].includes(p.kind)) continue;
    for (let i = ix.get(p.id)!; via[i]; ) {
      const r: RoadDef = via[i]!;
      delete r.minRealm;
      i = ix.get(r.a === places[i].id ? r.b : r.a)!;
    }
  }
}

// ---------- nhãn sông, biển ----------
const labels: { name: string; kind: 'song' | 'bien'; x: number; y: number }[] = [];
for (const [i] of [...rivers].sort((a, b) => flow[b[0]] - flow[a[0]])) {
  const x = ((i % W) + 0.5) * CELL, y = (((i / W) | 0) + 0.5) * CELL;
  if (labels.length >= 120 || labels.some((l) => Math.hypot(l.x - x, l.y - y) < 55)) continue;
  labels.push({ name: `Sông ${name()}`, kind: 'song', x, y });
}
for (const [x, y] of [[880, 480], [1660, 860], [120, 120], [1680, 110], [130, 880], [900, 965]]) labels.push({ name: `Biển ${name()}`, kind: 'bien', x, y });

// ---------- nơi khởi đầu: thôn yên, có người ở gần ----------
const deg = new Map<string, number>();
for (const r of roads) for (const id of [r.a, r.b]) deg.set(id, (deg.get(id) ?? 0) + 1);
const starts = places.filter((p) => p.kind === 'thon' && p.danger === 0 && (deg.get(p.id) ?? 0) >= 2 && homeLand.includes(comp[cellOf(p)])).map((p) => p.id);

// ---------- tên đã duyệt (2026-12-01): thay tên máy sinh ở cuối, nên địa hình và vị trí không đổi ----------
const STATE_NAMES: Record<string, string> = {
  'Phù Châu': 'Đại Tấn', 'Trúc Ân': 'Đại Tề', 'Thiên Bình': 'Đại Sở', 'Tịch Nguyên': 'Đại Cơ', 'Vân Minh': 'Đại Uyển', 'Phù Tĩnh': 'Đại Sóc',
};
const SECT_NAMES: Record<string, string> = {
  'Hàn Mai Thánh Địa': 'Lưu Quang Cung', // lôi
  'Quỳnh Dương Thánh Địa': 'Huyền Sương Cung', // thủy
  'Mặc Vực Cung': 'Vô Trần Tông', // hỏa
  'Lăng Bình Thánh Địa': 'Vấn Kiếm Tông', // kim
  'Ngân Thôn Cung': 'Vạn Tượng Tông', // mộc
  'Viễn Trung Cung': 'Tịch Diệt Cung', // thổ
};
for (const old of [...Object.keys(STATE_NAMES), ...Object.keys(SECT_NAMES)]) {
  if (!stateNames.includes(old) && !factions.some((f) => f.name === old)) throw new Error(`Tên đã duyệt không khớp bản đồ: ${old}`);
}
stateNames.forEach((old, k) => {
  stateNames[k] = STATE_NAMES[old] ?? old;
  places[k].name = `Kinh đô ${stateNames[k]}`;
});
for (const f of factions) {
  if (f.kind === 'tong') {
    const n = SECT_NAMES[f.name];
    if (!n) continue;
    f.name = n;
    places.find((p) => p.id === f.seat)!.name = n;
  } else f.name = `${f.family} gia ${places.find((p) => p.id === f.seat)!.name}`;
}

const def: WorldDef = {
  id: '', start: starts[0], starts,
  names: { family: FAMILY, nam: NAM, nu: NU },
  regions: stateNames.map((n, k) => ({
    id: `nuoc${k}`, name: n,
    els: Object.fromEntries(EL.map((e) => {
      let sum = 0, c = 0;
      for (let i = 0; i < N; i++) if (land(i) && state[i] === k) { sum += elField[e][i]; c++; }
      return [e, Math.round((sum / c) * 100) / 100];
    })),
  })),
  places, roads, factions,
  map: { w: W, h: H, cell: CELL, terrain: terrain.join(''), state: [...state].map((s) => (s < 0 ? '.' : String(s))).join(''), rivers: rivers.filter(([i]) => land(i)).flat(), labels },
};
// Mã thế giới theo nội dung: đổi bản đồ là đổi mã, kiếp cũ được cất riêng thay vì chạy sai chỗ.
def.id = `noihai-${hash(JSON.stringify([places, roads, factions])).slice(0, 2).map((x) => x.toString(36)).join('')}`;
const errors = validateWorld(def);
if (errors.length) throw new Error(errors.slice(0, 20).join('\n'));
writeFileSync(new URL('../src/data/world.json', import.meta.url), JSON.stringify(def), 'utf8');

const count: Record<string, number> = {};
for (const p of places) count[p.kind] = (count[p.kind] ?? 0) + 1;
console.log('địa điểm', places.length, JSON.stringify(count));
console.log('đường', roads.length, 'thuyền', roads.filter((r) => r.boat).length, 'hiểm', roads.filter((r) => r.minRealm).length);
console.log('thế lực', factions.length, 'tông', sects.length, 'nhà', factions.length - sects.length, '| nước', STATES, '| nhãn', labels.length, '| điểm khởi đầu', starts.length);
console.log('chỗ ở', places.reduce((n, p) => n + (p.people?.count ?? 0), 0) + factions.reduce((n, f) => n + f.members, 0));
console.log('đất', ((all.filter(land).length / N) * 100).toFixed(0) + '%', '| khối đất ≥ 25 ô:', compSize.filter((c) => c >= 25).length, '| lục địa', [...new Set(homeLand)].map((c) => ((compSize[c] / all.filter(land).length) * 100).toFixed(0) + '%').join(' '));
