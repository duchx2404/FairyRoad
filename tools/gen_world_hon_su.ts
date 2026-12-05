// Sinh bản đồ thế giới hồn sư: node --experimental-strip-types tools/gen_world_hon_su.ts [seed]
// Đấu La Đại Lục (tây), Nhật Nguyệt Đại Lục (đông), Hải Thần Đảo giữa biển. Tất định theo seed.
// Kết quả: src/data/world_hon_su.json. Không sửa tay file kết quả. Thiết kế: docs/THE_GIOI_HON_SU.md.
import { writeFileSync } from 'node:fs';
import { hash, keyed } from '../src/core/rng.ts';
import { validateWorld, type FactionDef, type PlaceDef, type RoadDef, type WorldDef } from '../src/core/world.ts';

const SEED = process.argv[2] ?? 'hon-su-1';
const W = 360, H = 200, CELL = 5; // 1 ô lưới = 5 đơn vị toạ độ; 1 đơn vị = 10 dặm như bản đồ tu tiên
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

// ---------- vùng định sẵn (toạ độ ô lưới) ----------
type Oval = { x: number; y: number; rx: number; ry: number };
const inOval = (o: Oval, x: number, y: number, pad = 0) => ((x - o.x) / (o.rx + pad)) ** 2 + ((y - o.y) / (o.ry + pad)) ** 2 <= 1;
const ovalD = (o: Oval, x: number, y: number) => Math.hypot((x - o.x) / o.rx, (y - o.y) / o.ry);
const LUC_TAY: Oval = { x: 100, y: 100, rx: 88, ry: 93 }; // Đấu La Đại Lục
const LUC_DONG: Oval = { x: 292, y: 100, rx: 56, ry: 80 }; // Nhật Nguyệt Đại Lục
const HAI_THAN: Oval = { x: 213, y: 128, rx: 8, ry: 6 }; // Hải Thần Đảo
const TINH_DAU: Oval = { x: 106, y: 106, rx: 44, ry: 15 }; // Tinh Đấu Đại Sâm Lâm: ranh giới Thiên Đấu / Tinh La
const LAC_NHAT: Oval = { x: 153, y: 68, rx: 14, ry: 10 }; // Lạc Nhật Sâm Lâm (có Băng Hỏa Lưỡng Nghi Nhãn)
const LAM_NGAN: Oval = { x: 136, y: 87, rx: 7, ry: 5 }; // Lam Ngân Sâm Lâm: giữa Tinh Đấu và Lạc Nhật
const LIEP_HON: Oval = { x: 85, y: 85, rx: 5, ry: 4 }; // Liệp Hồn Sâm Lâm: sát Nặc Đinh
const HAO_THIEN: Oval = { x: 58, y: 46, rx: 12, ry: 8 }; // dãy núi của Hạo Thiên Tông
const CUC_BAC_Y = 31; // trên dòng này của lục địa tây là Cực Bắc Chi Địa
const TA_MA: Oval = { x: 258, y: 76, rx: 12, ry: 9 }; // Tà Ma Sâm Lâm, Nhật Nguyệt Đại Lục (user chốt 2026-12-04): nơi ở của Tà Đế
const BANG_HAI: Oval = { x: 197, y: 13, rx: 5, ry: 3 }; // đảo băng giữa Băng Hải, biển phía bắc Cực Bắc (user chốt 2026-12-04)
const FOREST = [TINH_DAU, LAC_NHAT, LAM_NGAN, LIEP_HON, TA_MA];

// ---------- địa hình ----------
const nC = noise('bo', 22, 4), nH = noise('cao', 30, 5), nW = noise('am', 46, 4), nIsle = noise('dao', 9, 3), nT = noise('rung', 12, 3);
const raw = new Float32Array(N);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  const wob = (nC(x, y) - 0.5) * 0.55;
  const west = 1 - ovalD(LUC_TAY, x, y) + wob;
  const east = 1 - ovalD(LUC_DONG, x, y) + wob;
  const isle = Math.max(1 - ovalD(HAI_THAN, x, y) + wob * 0.4, 1 - ovalD(BANG_HAI, x, y) + wob * 0.4);
  // Quần đảo nhỏ rải ở biển giữa và rìa ngoài.
  const scatterIsle = x > 190 && x < 236 ? Math.max(0, nIsle(x, y) - 0.66) * 4 - 0.2 : -1;
  const edge = Math.min(x, y, W - 1 - x, H - 1 - y);
  raw[at(x, y)] = Math.max(west, east, isle, scatterIsle) - Math.max(0, 6 - edge) * 0.2;
}
const land = (i: number) => raw[i] > 0;
const zoneForest = (x: number, y: number) => FOREST.find((o) => inOval(o, x, y, (nT(x, y) - 0.5) * 6));
const isWest = (x: number) => x < 196;
const terrain = new Array<string>(N);
for (let i = 0; i < N; i++) {
  const x = i % W, y = (i / W) | 0, v = raw[i];
  if (!land(i)) { terrain[i] = v > -0.12 ? '-' : '~'; continue; }
  let h = nH(x, y) + (inOval(HAO_THIEN, x, y) ? 0.32 * (1 - ovalD(HAO_THIEN, x, y)) + 0.12 : 0) + Math.min(0.15, v * 0.12);
  const w = nW(x, y);
  const north = isWest(x) && y < CUC_BAC_Y + (nH(x + 7, y) - 0.5) * 8;
  const forest = zoneForest(x, y);
  if (north || inOval(BANG_HAI, x, y, 2)) terrain[i] = h > 0.66 ? 'm' : 's';
  else if (forest) terrain[i] = h > 0.7 ? 'h' : 'f';
  else terrain[i] = h > 0.66 ? 'm' : h > 0.58 ? 'h' : w < 0.36 ? 'd' : w > 0.58 ? 'f' : '.';
}

// ---------- sông ----------
const down = new Int32Array(N).fill(-1), order: number[] = [], done = new Uint8Array(N), flow = new Float32Array(N);
{
  const h = new Heap();
  const elev = (j: number) => raw[j] + nH(j % W, (j / W) | 0) * 0.4;
  for (let i = 0; i < N; i++) if (!land(i)) { done[i] = 1; if (near8(i).some(land)) h.push(raw[i], i); }
  while (h.size) {
    const [k, i] = h.pop();
    for (const j of near8(i)) if (!done[j]) { done[j] = 1; down[j] = i; order.push(j); h.push(Math.max(k, elev(j)) + 1e-4, j); }
  }
  for (const i of order.reverse()) { flow[i] += 0.4 + nW(i % W, (i / W) | 0); if (down[i] >= 0) flow[down[i]] += flow[i]; }
}
const riverMin = 34;
const rivers: number[][] = [];
for (let i = 0; i < N; i++) if (land(i) && flow[i] > riverMin) rivers.push([i, down[i], flow[i] > 400 ? 3 : flow[i] > 120 ? 2 : 1]);

// ---------- khối đất ----------
const comp = new Int32Array(N).fill(-1), compSize: number[] = [];
for (let i = 0; i < N; i++) if (land(i) && comp[i] < 0) {
  const c = compSize.length; let k = 0; const st = [i]; comp[i] = c;
  while (st.length) { const j = st.pop()!; k++; for (const n of near4(j)) if (land(n) && comp[n] < 0) { comp[n] = c; st.push(n); } }
  compSize.push(k);
}
const compAt = (x: number, y: number) => comp[at(x, y)];

// ---------- nước và vùng ----------
// 0 Thiên Đấu, 1 Tinh La, 2 lãnh địa Võ Hồn Điện, 3 Nhật Nguyệt, 4 Thiên Hồn, 5 Đấu Linh: chia đất bằng loang có chi phí.
// 6 Tinh Đấu Đại Sâm Lâm, 7 Cực Bắc Chi Địa (cả đảo Băng Hải), 8 Hải Thần Đảo, 9 Tà Ma Sâm Lâm: vùng định sẵn, không thuộc nước nào.
const REGIONS = ['Thiên Đấu Đế Quốc', 'Tinh La Đế Quốc', 'Võ Hồn Điện', 'Nhật Nguyệt Đế Quốc', 'Thiên Hồn Đế Quốc', 'Đấu Linh Đế Quốc', 'Tinh Đấu Đại Sâm Lâm', 'Cực Bắc Chi Địa', 'Hải Thần Đảo', 'Tà Ma Sâm Lâm'];
const CAPS = [
  { name: 'Thiên Đấu Thành', x: 100, y: 55, bias: 1 },
  { name: 'Tinh La Thành', x: 108, y: 150, bias: 1 },
  { name: 'Võ Hồn Thành', x: 34, y: 102, bias: 2.3 },
  { name: 'Minh Đô', x: 290, y: 100, bias: 1.3 },
  { name: 'Thiên Hồn Thành', x: 282, y: 50, bias: 1.05 },
  { name: 'Đấu Linh Thành', x: 300, y: 152, bias: 0.85 },
];
const state = new Int8Array(N).fill(-1);
{
  const nB = noise('bien-gioi', 14, 3);
  const h = new Heap(), cost = new Float64Array(N).fill(Infinity);
  CAPS.forEach((c, k) => { const i = at(c.x, c.y); cost[i] = 0; state[i] = k; h.push(0, i); });
  while (h.size) {
    const [d, i] = h.pop();
    if (d > cost[i]) continue;
    for (const j of near8(i)) {
      const diag = j % W !== i % W && ((j / W) | 0) !== ((i / W) | 0) ? 1.414 : 1;
      const step = (!land(j) ? 40 : terrain[j] === 'm' ? 4 : flow[j] > 120 ? 3 : 1) * diag * (0.35 + 1.3 * nB(j % W, (j / W) | 0));
      const nd = d + step * CAPS[state[i]].bias;
      if (nd < cost[j]) { cost[j] = nd; state[j] = state[i]; h.push(nd, j); }
    }
  }
  for (let i = 0; i < N; i++) {
    const x = i % W, y = (i / W) | 0;
    if (!land(i)) continue;
    if (inOval(HAI_THAN, x, y, 3)) state[i] = 8;
    else if (terrain[i] === 's' || (isWest(x) && y < CUC_BAC_Y - 4)) state[i] = 7;
    else if (inOval(TINH_DAU, x, y, (nT(x, y) - 0.5) * 6)) state[i] = 6;
    else if (inOval(TA_MA, x, y, (nT(x, y) - 0.5) * 6)) state[i] = 9;
  }
}
const regionOf = (i: number) => (state[i] >= 0 ? `nuoc${state[i]}` : 'ngoai');

// ---------- tên ----------
const A = 'An Bạch Bích Cẩm Chu Cổ Dạ Đan Đông Giáng Hàn Hạc Hoàng Huyền Khê Kim Lam Lăng Lạc Linh Long Lộc Mặc Mộc Nam Nghi Ngân Ngọc Nhạn Phong Phù Phụng Quế Quỳnh Sương Tây Thạch Thanh Thu Thúy Thương Tịch Tiêu Tố Trầm Trúc Trường Tùng Từ Tử Uyển Vân Viễn Vĩnh Vọng Vũ Xích Xuân Yên'.split(' ');
const B = 'Ải Ân Ba Bình Châu Cốc Cương Dương Đàm Đài Điền Định Giang Hà Hải Hoa Hồ Hưng Hương Khánh Khâu Kiều Lâm Lĩnh Lộ Lương Mai Minh Môn Nguyên Ninh Phố Quan Quang Sa Sơn Tân Thành Thịnh Thôn Thủy Tĩnh Trạch Trì Trung Tuyền Uyên Vực Vinh Xuyên Ý'.split(' ');
const used = new Set<string>();
const rn = keyed(SEED, 'names');
function name(): string {
  for (let t = 0; t < 20000; t++) {
    const n = `${rn.pick(A)} ${rn.pick(B)}`;
    if (!used.has(n)) { used.add(n); return n; }
  }
  for (;;) {
    const n = `${rn.pick(A)} ${rn.pick(A)} ${rn.pick(B)}`;
    const w = n.split(' ');
    if (w[0] !== w[1] && !used.has(n)) { used.add(n); return n; }
  }
}
const FAMILY = 'Lý Trần Lâm Triệu Vương Tống Đỗ Hàn Tô Bạch Diệp Cố Tần Thẩm Lục Giang Mạnh Tạ Chu Phương Quách Khương Liễu Ngô Tiết Kỷ Mộ Ôn Nhiếp Từ Đinh Phó Hứa Tào Nhạc Kiều Vệ Đào Sầm Cao Hạ Lương Dư Bùi Âu Dịch Trịnh Tiêu Mạc La Đổng Viên Văn Thạch Thôi Lỗ Trình Vạn Hồ Mã Thủy Hỏa Phong Diệp'.split(' ');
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
function put(kind: string, i: number, label: string, o: Partial<PlaceDef> = {}, exact = false): PlaceDef {
  const jx = exact ? 0.5 : rp.range(0.15, 0.85), jy = exact ? 0.5 : rp.range(0.15, 0.85);
  const x = Math.round(((i % W) + jx) * CELL * 10) / 10, y = Math.round((((i / W) | 0) + jy) * CELL * 10) / 10;
  const p: PlaceDef = { id: `${kind}${places.length}`, name: label, kind, region: regionOf(i), x, y, danger: 0, qi: 1, ...o };
  places.push(p);
  used.add(label);
  const k = bk(x, y);
  bucket.set(k, [...(bucket.get(k) ?? []), p]);
  return p;
}
/** Nơi định sẵn: tìm ô đất gần toạ độ mong muốn nhất (cùng khối đất lớn), đặt đúng giữa ô. */
function fixed(kind: string, x: number, y: number, label: string, o: Partial<PlaceDef> = {}, ok: (i: number) => boolean = land): PlaceDef {
  let best = -1, bd = Infinity;
  for (let b = -12; b <= 12; b++) for (let a = -12; a <= 12; a++) {
    const u = x + a, v = y + b;
    if (u < 0 || v < 0 || u >= W || v >= H) continue;
    const i = at(u, v), cx = (u + 0.5) * CELL, cy = (v + 0.5) * CELL;
    if (!ok(i) || closeTo(cx, cy, 8)) continue;
    const d = Math.hypot(a, b);
    if (d < bd) { bd = d; best = i; }
  }
  if (best < 0) throw new Error(`Không đặt được ${label}`);
  return put(kind, best, label, o, true);
}
function scatter(kind: string, count: number, gap: number, fit: (i: number) => number, label: () => string, o?: () => Partial<PlaceDef>): PlaceDef[] {
  const cells = all.filter((i) => fit(i) > 0), out: PlaceDef[] = [];
  for (let t = 0; out.length < count && t < count * 400; t++) {
    const i = cells[rp.int(0, cells.length - 1)];
    const g = gap * (t > count * 200 ? 0.5 : 1);
    const x = ((i % W) + 0.5) * CELL, y = (((i / W) | 0) + 0.5) * CELL;
    if (rp.next() > fit(i) || closeTo(x, y, 8) || closeTo(x, y, g, kind)) continue;
    out.push(put(kind, i, label(), o?.()));
  }
  if (out.length < count) console.warn(`${kind}: chỉ đặt được ${out.length}/${count}`);
  return out;
}
const T = (...k: string[]) => (i: number) => (k.includes(terrain[i]) ? 1 : 0);
const wild = (i: number) => state[i] === 6 || state[i] === 7 || state[i] === 9; // trong rừng lớn, đất tuyết: không có người ở
const livable = (i: number) => !land(i) || wild(i) ? 0 : ({ '.': 1, f: 0.6, h: 0.4, d: 0.12, s: 0.2, m: 0 }[terrain[i]] ?? 0) * (isRiver(i) ? 1 : isCoast(i) ? 0.9 : 0.45);
const bigEnough = (i: number) => land(i) && compSize[comp[i]] >= 25;
const forestIn = (o: Oval) => (i: number) => land(i) && inOval(o, i % W, (i / W) | 0);

// Kinh đô: chỉ số 0..5 trùng chỉ số nước (giao diện và bản đồ tu tiên cũng xếp kinh đô trước).
CAPS.forEach((c) => fixed('kinh', c.x, c.y, c.name, { people: { count: 8, realm: [0, 3] } }));

// Địa danh của truyện (tên đã duyệt ở mod Đấu La, trừ những tên đánh dấu CHỜ DUYỆT).
type Sect = { p: PlaceDef; tier: number; side: FactionDef['side']; el: string };
const sects: Sect[] = [];
const sectAt = (x: number, y: number, label: string, tier: number, side: FactionDef['side'], el: string, people: PlaceDef['people']) => {
  sects.push({ p: fixed('tong', x, y, label, { people }), tier, side, el });
};
const BIG = { count: 8, realm: [1, 6] as [number, number] }, MID = { count: 5, realm: [1, 4] as [number, number] }, SMALL = { count: 3, realm: [0, 3] as [number, number] };
// Quanh Thiên Đấu Thành
sectAt(103, 52, 'Thiên Đấu Hoàng Gia Học Viện', 3, 'chinh', 'hoc_vien', BIG);
sectAt(96, 58, 'Lam Bá Học Viện', 2, 'chinh', 'hoc_vien', MID);
sectAt(93, 50, 'Thần Phong Học Viện', 2, 'chinh', 'hoc_vien', MID);
sectAt(107, 59, 'Sí Hỏa Học Viện', 2, 'chinh', 'hoc_vien', MID);
sectAt(98, 62, 'Thiên Thủy Học Viện', 2, 'chinh', 'hoc_vien', MID);
sectAt(108, 49, 'Lôi Đình Học Viện', 2, 'chinh', 'hoc_vien', MID);
sectAt(118, 48, 'Thất Bảo Lưu Ly Tông', 3, 'chinh', 'tong_mon', BIG);
sectAt(HAO_THIEN.x, HAO_THIEN.y, 'Hạo Thiên Tông', 3, 'trung', 'tong_mon', BIG);
sectAt(150, 42, 'Lam Điện Bá Vương Long Tông', 3, 'chinh', 'tong_mon', BIG);
sectAt(37, 99, 'Võ Hồn Điện', 3, 'trung', 'vo_hon_dien', BIG);
sectAt(112, 147, 'Tinh La Hoàng Gia Học Viện', 3, 'chinh', 'hoc_vien', BIG);
sectAt(287, 96, 'Nhật Nguyệt Hoàng Gia Hồn Đạo Sư Học Viện', 3, 'chinh', 'hoc_vien', BIG);
// Nam Thiên Đấu, sát rừng
const nacDinh = fixed('thanh', 80, 82, 'Nặc Đinh Thành', { people: { count: 2, realm: [0, 2] } });
sectAt(82, 80, 'Nặc Đinh Sơ Cấp Hồn Sư Học Viện', 1, 'chinh', 'hoc_vien', SMALL);
const thanhHon = fixed('thon', 72, 77, 'Thánh Hồn Thôn', { people: { count: 1, realm: [0, 0] } });
fixed('coc', 68, 73, 'Thác nước Thánh Hồn', {}, (i) => land(i) && terrain[i] !== 'm'); // CHỜ DUYỆT tên; nơi Đường Hạo giấu A Ngân
fixed('rung', LIEP_HON.x, LIEP_HON.y, 'Liệp Hồn Sâm Lâm');
fixed('thanh', 96, 90, 'Tác Thác Thành', { people: { count: 2, realm: [0, 2] } });
sectAt(98, 92, 'Sử Lai Khắc Học Viện', 2, 'chinh', 'hoc_vien', MID);
fixed('thanh', 126, 62, 'Canh Tân Thành', { people: { count: 2, realm: [0, 2] } });
fixed('quan', 62, 80, 'Gia Lăng Quan', { people: { count: 1, realm: [1, 2] } });
fixed('bicanh', 44, 34, 'Sát Lục Chi Đô');
// Rừng lớn và vùng tuyết: nhiều nơi có tên, hiểm tăng dần vào lõi.
fixed('rung', 84, 101, 'Tinh Đấu Đại Sâm Lâm (vòng ngoài)', {}, forestIn(TINH_DAU));
fixed('rung', 128, 111, 'Tinh Đấu Đại Sâm Lâm (vòng giữa)', {}, forestIn(TINH_DAU));
fixed('rung', 106, 106, 'Tinh Đấu Đại Sâm Lâm (vùng lõi)', {}, forestIn(TINH_DAU));
fixed('rung', LAC_NHAT.x - 6, LAC_NHAT.y + 2, 'Lạc Nhật Sâm Lâm', {}, forestIn(LAC_NHAT));
fixed('bicanh', LAC_NHAT.x + 3, LAC_NHAT.y - 2, 'Băng Hỏa Lưỡng Nghi Nhãn', {}, forestIn(LAC_NHAT));
fixed('rung', LAM_NGAN.x, LAM_NGAN.y, 'Lam Ngân Sâm Lâm', {}, forestIn(LAM_NGAN));
fixed('samac', 70, 16, 'Cực Bắc Chi Địa (vòng ngoài)', {}, (i) => land(i) && state[i] === 7);
fixed('samac', 110, 11, 'Cực Bắc Chi Địa (vùng lõi)', {}, (i) => land(i) && state[i] === 7);
fixed('rung', TA_MA.x - 5, TA_MA.y + 3, 'Tà Ma Sâm Lâm', {}, forestIn(TA_MA));
fixed('rung', TA_MA.x + 2, TA_MA.y - 2, 'Tà Ma Sâm Lâm (vùng lõi)', {}, forestIn(TA_MA));
fixed('dao', BANG_HAI.x, BANG_HAI.y, 'Băng Hải', {}, (i) => land(i) && inOval(BANG_HAI, i % W, (i / W) | 0, 2));
fixed('tong', HAI_THAN.x, HAI_THAN.y, 'Hải Thần Điện', { people: BIG }, (i) => land(i) && state[i] === 8);
sects.push({ p: places.at(-1)!, tier: 3, side: 'chinh', el: 'tong_mon' });

// Nơi máy sinh: tên ghép, CHỜ DUYỆT theo lô.
const settle = (i: number) => (bigEnough(i) ? livable(i) : 0);
scatter('thanh', 70, 46, settle, () => `${name()} Thành`, () => ({ people: { count: 2, realm: [0, 2] } }));
scatter('tran', 210, 20, settle, () => `${name()} Trấn`, () => ({ people: { count: 1, realm: [0, 1] } }));
scatter('thon', 150, 16, livable, () => `${name()} Thôn`, () => ({ people: { count: 1, realm: [0, 0] } }));
const sectFit = (i: number) => (land(i) && !wild(i) ? ({ m: 1, h: 0.8, f: 0.4, s: 0.5, d: 0.3, '.': 0.2 }[terrain[i]] ?? 0) : 0);
for (const p of scatter('tong', 14, 80, sectFit, () => `${name()} Tông`, () => ({ people: MID }))) sects.push({ p, tier: 2, side: rp.weighted(['chinh', 'trung', 'ma'] as const, (s) => ({ chinh: 5, trung: 3, ma: 2 })[s])!, el: 'tong_mon' });
for (const p of scatter('tong', 34, 40, sectFit, () => `${name()} ${rp.pick(['Tông', 'Học Viện', 'Tông', 'Môn'])}`, () => ({ people: SMALL }))) sects.push({ p, tier: 1, side: rp.weighted(['chinh', 'trung', 'ma'] as const, (s) => ({ chinh: 5, trung: 3, ma: 2 })[s])!, el: p.name.endsWith('Học Viện') ? 'hoc_vien' : 'tong_mon' });
scatter('cho', 10, 120, settle, () => `${name()} Hồn Sư Thị`, () => ({ people: { count: 3, realm: [1, 2] } }));
scatter('quan', 8, 90, (i) => (land(i) && !wild(i) && near4(i).some((j) => land(j) && state[j] !== state[i] && state[j] < 6) ? (terrain[i] === 'h' || terrain[i] === 'm' ? 1 : 0.4) : 0), () => `${name()} Quan`, () => ({ people: { count: 1, realm: [1, 2] } }));
scatter('rung', 200, 14, T('f'), () => `${name()} Lâm`);
scatter('nui', 110, 18, T('m', 'h'), () => `${name()} Sơn`);
scatter('coc', 100, 16, (i) => (terrain[i] === 'h' && isRiver(i) ? 1 : terrain[i] === 'h' ? 0.3 : 0), () => `${name()} Cốc`);
scatter('dong', 170, 14, (i) => (terrain[i] === 'm' ? 1 : terrain[i] === 'h' ? 0.6 : terrain[i] === 's' ? 0.3 : 0), () => `${name()} Động`);
scatter('dam', 26, 30, (i) => (terrain[i] === 'f' && isRiver(i) ? 1 : 0), () => `${name()} Trạch`);
scatter('samac', 16, 26, T('d', 's'), () => `${name()} Hoang Nguyên`);
scatter('ditich', 30, 40, (i) => (land(i) ? 0.5 : 0), () => `Di tích ${name()}`);
scatter('bicanh', 16, 70, (i) => (land(i) ? 0.5 : 0), () => `Bí cảnh ${name()}`);
scatter('khoang', 18, 60, T('m', 'h'), () => `Mỏ ${name()}`);
// Sào huyệt hồn thú dày ở rừng lớn và đất tuyết.
scatter('hang', 70, 30, (i) => (land(i) ? (wild(i) ? 1 : terrain[i] !== '.' ? 0.35 : 0) : 0), () => `Sào huyệt ${name()}`);
scatter('dao', 40, 14, (i) => (land(i) && compSize[comp[i]] < 60 ? 1 : 0), () => `Đảo ${name()}`);

// ---------- nguy hiểm, hồn lực trời đất ----------
const nD = noise('hiem', 40, 3), nQ = noise('linh', 34, 4);
const CALM = new Set(['kinh', 'thanh', 'tran', 'thon', 'cho', 'tong', 'quan']);
const settled = places.filter((p) => ['kinh', 'thanh', 'tran', 'thon'].includes(p.kind));
for (const p of places) {
  const cx = p.x / CELL, cy = p.y / CELL;
  const far = Math.min(...settled.map((q) => Math.hypot(q.x - p.x, q.y - p.y)));
  let d = (nD(cx, cy) - 0.35) * 5 + far / 45 + ({ hang: 1.5, bicanh: 2, ditich: 0.8, dong: 0.3 }[p.kind] ?? 0);
  // Rừng lớn, đất tuyết: càng vào lõi càng hiểm (hồn thú vạn năm, mười vạn năm ở lõi).
  if (inOval(TINH_DAU, cx, cy, 2)) d = Math.max(d, 2 + 3 * (1 - ovalD(TINH_DAU, cx, cy)));
  if (p.region === 'nuoc7') d = Math.max(d, 2 + (CUC_BAC_Y - cy) / 6);
  if (inOval(LAC_NHAT, cx, cy, 1)) d = Math.max(d, 3);
  if (inOval(TA_MA, cx, cy, 2)) d = Math.max(d, 2 + 3 * (1 - ovalD(TA_MA, cx, cy)));
  if (CALM.has(p.kind)) d = Math.min(1, d * 0.4);
  if (p.kind === 'hang') d = Math.max(2, d);
  if (p.kind === 'bicanh') d = Math.max(3, d);
  p.danger = clamp(Math.round(d), 0, 5);
  p.qi = Math.round(clamp(0.55 + nQ(cx, cy) * 0.9 + p.danger * 0.08, 0.4, 3) * 100) / 100;
}
for (const n of ['Tinh Đấu Đại Sâm Lâm (vùng lõi)', 'Cực Bắc Chi Địa (vùng lõi)', 'Sát Lục Chi Đô', 'Tà Ma Sâm Lâm (vùng lõi)']) places.find((p) => p.name === n)!.danger = 5;
places.find((p) => p.name === 'Băng Hải')!.danger = 4;
places.find((p) => p.name === 'Liệp Hồn Sâm Lâm')!.danger = 1;
for (const p of [thanhHon, nacDinh]) p.danger = 0;

// ---------- thế lực ----------
const rf = keyed(SEED, 'factions');
const factions: FactionDef[] = sects.map(({ p, tier, side, el }) => ({ id: `f.${p.id}`, name: p.name, kind: 'tong', tier, seat: p.id, el, side, members: 0 }));
// Gia tộc của truyện: họ và nơi ở (Độc Cô ở Thiên Đấu; hoàng tộc Tuyết, Đới; Chu gia; tứ tộc đơn thuộc tính).
const placeNamed = (n: string) => places.find((p) => p.name === n)!;
const CLANS: { family: string; name: string; seat: string; tier: number }[] = [
  { family: 'Tuyết', name: 'Hoàng tộc Tuyết thị', seat: 'Thiên Đấu Thành', tier: 2 },
  { family: 'Độc Cô', name: 'Độc Cô gia', seat: 'Thiên Đấu Thành', tier: 2 },
  { family: 'Đới', name: 'Hoàng tộc Đới thị', seat: 'Tinh La Thành', tier: 2 },
  { family: 'Chu', name: 'Chu gia', seat: 'Tinh La Thành', tier: 2 },
  { family: 'Thái', name: 'Lực chi nhất tộc', seat: 'Canh Tân Thành', tier: 1 },
  { family: 'Dương', name: 'Phá chi nhất tộc', seat: 'Tác Thác Thành', tier: 1 },
  { family: 'Ngưu', name: 'Ngự chi nhất tộc', seat: 'Nặc Đinh Thành', tier: 1 },
  { family: 'Bạch', name: 'Mẫn chi nhất tộc', seat: 'Thiên Đấu Thành', tier: 1 },
];
CLANS.forEach((c, k) => factions.push({ id: `f.toc.truyen${k}`, name: c.name, kind: 'toc', tier: c.tier, seat: placeNamed(c.seat).id, el: 'gia_toc', side: 'chinh', family: c.family, members: c.tier + 1 }));
// Gia tộc máy sinh: rải ở thành, trấn có người, xa nhau.
const towns = places.filter((p) => ['thanh', 'tran'].includes(p.kind));
for (let k = 0; k < 50; k++) {
  const seats = factions.filter((f) => f.kind === 'toc').map((f) => places.find((p) => p.id === f.seat)!);
  const gapTo = (p: PlaceDef) => Math.min(9999, ...seats.map((q) => Math.hypot(p.x - q.x, p.y - q.y)));
  const seat = Array.from({ length: 8 }, () => towns[rf.int(0, towns.length - 1)]).reduce((x, y) => (gapTo(y) > gapTo(x) ? y : x));
  towns.splice(towns.indexOf(seat), 1);
  const family = rf.pick(FAMILY)!;
  const tier = seat.kind === 'thanh' && rf.chance(0.4) ? 2 : 1;
  factions.push({ id: `f.toc${tier}.${k}`, name: `${family} gia ${seat.name}`, kind: 'toc', tier, seat: seat.id, el: 'gia_toc', side: rf.chance(0.12) ? 'ma' : rf.chance(0.5) ? 'trung' : 'chinh', family, members: tier + 1 });
}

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
    len += (d / k) * (terrain[c] === 'm' ? 1.6 : terrain[c] === 'h' || terrain[c] === 'd' || terrain[c] === 's' ? 1.25 : terrain[c] === 'f' ? 1.1 : 1);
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
// Tuyến biển: hai lục địa nối nhau, và mỗi bên có bến tới Hải Thần Đảo.
{
  const westC = compAt(CAPS[0].x, CAPS[0].y), eastC = compAt(CAPS[3].x, CAPS[3].y);
  const dry = (p: PlaceDef) => { const x = Math.floor(p.x / CELL), y = Math.floor(p.y / CELL); for (let b = -3; b <= 3; b++) for (let a = -3; a <= 3; a++) if (!land(at(clamp(x + a, 0, W - 1), clamp(y + b, 0, H - 1)))) return false; return true; };
  const ports = places.filter((p) => ['thanh', 'tran'].includes(p.kind) && !dry(p));
  const open = (a: PlaceDef, b: PlaceDef) => walk(a, b).wet > 0.6;
  const link = (from: PlaceDef[], to: PlaceDef[], max: number, gap: number, label: string) => {
    const lines = from.flatMap((a) => to.map((b) => ({ a, b, d: Math.hypot(a.x - b.x, a.y - b.y) }))).filter((l) => open(l.a, l.b)).sort((x, y) => x.d - y.d);
    const got: typeof lines = [];
    for (const l of lines) {
      if (got.length >= max || got.some((u) => Math.hypot(u.a.x - l.a.x, u.a.y - l.a.y) < gap)) continue;
      got.push(l);
      if (!roads.some((r) => (r.a === l.a.id && r.b === l.b.id) || (r.a === l.b.id && r.b === l.a.id))) roads.push({ a: l.a.id, b: l.b.id, len: Math.round(l.d * 10), boat: true });
    }
    if (!got.length) throw new Error(`Không có tuyến biển ${label}`);
    console.log(`tuyến biển ${label}:`, got.map((u) => `${u.a.name} - ${u.b.name} ${Math.round(u.d * 10)} dặm`).join('; '));
  };
  const westPorts = ports.filter((p) => comp[cellOf(p)] === westC), eastPorts = ports.filter((p) => comp[cellOf(p)] === eastC);
  link(westPorts, eastPorts, 4, 150, 'hai lục địa');
  const haiThan = [places.find((p) => p.name === 'Hải Thần Điện')!];
  link(westPorts, haiThan, 1, 0, 'tây - Hải Thần Đảo');
  link(eastPorts, haiThan, 1, 0, 'đông - Hải Thần Đảo');
}
// Nơi có người ở luôn có đường cho người thường.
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
    if (!CALM.has(p.kind)) continue;
    for (let i = ix.get(p.id)!; via[i]; ) {
      const r: RoadDef = via[i]!;
      delete r.minRealm;
      i = ix.get(r.a === places[i].id ? r.b : r.a)!;
    }
  }
}

// ---------- nhãn ----------
const labels: { name: string; kind: 'song' | 'bien'; x: number; y: number }[] = [];
for (const [i] of [...rivers].sort((a, b) => flow[b[0]] - flow[a[0]])) {
  const x = ((i % W) + 0.5) * CELL, y = (((i / W) | 0) + 0.5) * CELL;
  if (labels.length >= 80 || labels.some((l) => Math.hypot(l.x - x, l.y - y) < 55)) continue;
  labels.push({ name: `Sông ${name()}`, kind: 'song', x, y });
}
for (const [x, y] of [[1060, 300], [1060, 820], [80, 960], [1740, 940], [1740, 60]]) labels.push({ name: `Biển ${name()}`, kind: 'bien', x, y });
labels.push({ name: 'Băng Hải', kind: 'bien', x: (BANG_HAI.x + 0.5) * CELL, y: (BANG_HAI.y + 6) * CELL });

// ---------- khởi đầu: Thánh Hồn Thôn là mặc định, kèm các thôn yên có người ở gần ----------
const deg = new Map<string, number>();
for (const r of roads) for (const id of [r.a, r.b]) deg.set(id, (deg.get(id) ?? 0) + 1);
const starts = [thanhHon.id, ...places.filter((p) => p !== thanhHon && p.kind === 'thon' && p.danger === 0 && (deg.get(p.id) ?? 0) >= 2 && compSize[comp[cellOf(p)]] >= 200).map((p) => p.id)];

const def: WorldDef = {
  id: '', start: thanhHon.id, starts,
  names: { family: FAMILY, nam: NAM, nu: NU },
  regions: REGIONS.map((n, k) => ({ id: `nuoc${k}`, name: n })),
  places, roads, factions,
  map: { w: W, h: H, cell: CELL, terrain: terrain.join(''), state: [...state].map((s) => (s < 0 ? '.' : String(s))).join(''), rivers: rivers.filter(([i]) => land(i)).flat(), labels },
};
def.id = `honsu-${hash(JSON.stringify([places, roads, factions])).slice(0, 2).map((x) => x.toString(36)).join('')}`;
const errors = validateWorld(def);
if (errors.length) throw new Error(errors.slice(0, 20).join('\n'));
writeFileSync(new URL('../src/data/world_hon_su.json', import.meta.url), JSON.stringify(def), 'utf8');

const count: Record<string, number> = {};
for (const p of places) count[p.kind] = (count[p.kind] ?? 0) + 1;
const area: Record<string, number> = {};
for (let i = 0; i < N; i++) if (land(i)) area[REGIONS[state[i]] ?? 'ngoài'] = (area[REGIONS[state[i]] ?? 'ngoài'] ?? 0) + 1;
console.log('địa điểm', places.length, JSON.stringify(count));
console.log('đường', roads.length, 'thuyền', roads.filter((r) => r.boat).length, 'hiểm', roads.filter((r) => r.minRealm).length);
console.log('thế lực', factions.length, 'tông/học viện', sects.length, 'gia tộc', factions.length - sects.length, '| điểm khởi đầu', starts.length);
console.log('diện tích (ô)', JSON.stringify(area));
console.log('đất', ((all.filter(land).length / N) * 100).toFixed(0) + '%', '| khối đất ≥ 25 ô:', compSize.filter((c) => c >= 25).length);
