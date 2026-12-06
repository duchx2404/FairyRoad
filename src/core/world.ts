// Bản đồ: nơi chốn và đường đi là dữ liệu tĩnh. Phần thay đổi theo kiếp (đã biết nơi nào, ai ở đâu) nằm trong RunState.
import { SPEED } from '../data/realms.ts';

export interface PlaceDef {
  id: string;
  name: string;
  kind: string;
  region: string;
  x: number;
  y: number;
  danger: number; // 0..5
  qi: number; // linh khí, 1 = thường
  els?: Record<string, number>; // các hệ linh khí đậm nhất, 1 = trung bình thiên hạ
  people?: { count: number; realm: [number, number] };
}

export interface RoadDef {
  a: string;
  b: string;
  len: number; // dặm
  minRealm?: number; // đường hiểm: cần cảnh giới này mới qua được
  boat?: boolean; // đường thuỷ
}

export interface FactionDef {
  id: string;
  name: string;
  kind: 'tong' | 'toc';
  tier: number; // 1 nhỏ, 2 vừa, 3 lớn
  seat: string;
  el: string;
  side: 'chinh' | 'trung' | 'ma';
  family?: string; // họ của gia tộc
  members: number; // số chỗ ở riêng tại nơi đóng (tông môn dùng people của nơi)
}

/** Phần chỉ để vẽ bản đồ. */
export interface MapArt {
  w: number;
  h: number;
  cell: number;
  terrain: string;
  state: string;
  rivers: number[]; // bộ ba: ô, ô hạ lưu, cỡ
  labels: { name: string; kind: 'song' | 'bien'; x: number; y: number }[];
}

/** Phần bản đồ đổi theo biến cố (core/bien_co.ts): nơi đổi tên, loại, độ hiểm, hết người ở; nước đổi tên; thế lực bị diệt. */
export interface DoiBanDo {
  noi?: Record<string, Partial<Pick<PlaceDef, 'name' | 'kind' | 'danger' | 'people'>>>;
  nuoc?: Record<string, string>;
  diet?: string[];
}

/** Một chỗ ở: nơi, thế lực và cảnh giới đời đầu. */
export interface Seat {
  realm: [number, number];
  faction?: FactionDef;
}

export interface WorldDef {
  id: string;
  start: string;
  /** Các nơi có thể khởi đầu, rút theo seed; không có thì dùng start. */
  starts?: string[];
  /** els: linh khí trung bình từng hệ của cả nước, 1 = trung bình thiên hạ. */
  regions?: { id: string; name: string; els?: Record<string, number> }[];
  factions?: FactionDef[];
  map?: MapArt;
  places: PlaceDef[];
  roads: RoadDef[];
  /** Nguyên liệu ghép tên cư dân. */
  names: { family: string[]; nam: string[]; nu: string[] };
}

export interface Route {
  path: string[]; // gồm cả nơi đi và nơi đến
  len: number;
}

export class World {
  readonly def: WorldDef;
  readonly places: ReadonlyMap<string, PlaceDef>;
  readonly factions: ReadonlyMap<string, FactionDef>;
  /** Chỗ ở của từng nơi; thứ tự cố định vì là khoá của cư dân. */
  readonly seats: ReadonlyMap<string, readonly Seat[]>;
  private readonly adj = new Map<string, RoadDef[]>();

  constructor(def: WorldDef) {
    const errors = validateWorld(def);
    if (errors.length) throw new Error(`Bản đồ lỗi:\n${errors.join('\n')}`);
    this.def = def;
    this.places = new Map(def.places.map((p) => [p.id, p]));
    this.factions = new Map((def.factions ?? []).map((f) => [f.id, f]));
    const seats = new Map<string, Seat[]>();
    for (const p of def.places) {
      const here = (def.factions ?? []).filter((f) => f.seat === p.id);
      const sect = here.find((f) => f.kind === 'tong');
      const list: Seat[] = Array.from({ length: p.people?.count ?? 0 }, () => ({ realm: p.people!.realm, faction: sect }));
      for (const f of here) for (let i = 0; i < f.members; i++) list.push({ realm: [0, f.tier + 1], faction: f });
      if (list.length) seats.set(p.id, list);
    }
    this.seats = seats;
    for (const p of def.places) this.adj.set(p.id, []);
    for (const r of def.roads) {
      this.adj.get(r.a)!.push(r);
      this.adj.get(r.b)!.push(r);
    }
  }

  place(id: string): PlaceDef {
    const p = this.doi.get(id) ?? this.places.get(id);
    if (!p) throw new Error(`Không có nơi ${id}`);
    return p;
  }

  // ---------- Bản đồ đổi theo biến cố của kiếp đang chơi (thế giới hồn sư, đợt H6d) ----------
  // Dữ liệu gốc vẫn tĩnh; phần đổi tính lại từ cờ trong RunState (core/bien_co.ts) mỗi khi Game đổi kiếp hay chạy một hành động.
  private doi = new Map<string, PlaceDef>();
  private nuocDoi = new Map<string, string>();
  /** Thế lực đã bị diệt: không còn tông để vào, không sinh người mới. */
  diet: ReadonlySet<string> = new Set();
  setDoi(d?: DoiBanDo): void {
    this.doi = new Map(Object.entries(d?.noi ?? {}).map(([id, x]) => [id, { ...this.places.get(id)!, ...x }]));
    this.nuocDoi = new Map(Object.entries(d?.nuoc ?? {}));
    this.diet = new Set(d?.diet ?? []);
  }
  /** Tên nước (vùng) theo hiện trạng. */
  regionName(id: string): string | undefined {
    return this.nuocDoi.get(id) ?? this.def.regions?.find((r) => r.id === id)?.name;
  }
  /** Các nơi kề, kèm đường. */
  next(id: string): { id: string; road: RoadDef }[] {
    return (this.adj.get(id) ?? []).map((road) => ({ id: road.a === id ? road.b : road.a, road }));
  }
  /** Đường ngắn nhất chỉ qua nơi được phép và đường đủ cảnh giới. */
  route(from: string, to: string, realm: number, allowed: (id: string) => boolean): Route | undefined {
    const dist = new Map<string, number>([[from, 0]]);
    const prev = new Map<string, string>();
    const done = new Set<string>();
    const heap = new MinHeap();
    heap.push(0, from);
    for (;;) {
      const cur = heap.pop();
      if (cur === undefined) return undefined;
      if (cur === to) break;
      if (done.has(cur)) continue;
      done.add(cur);
      for (const { id, road } of this.next(cur)) {
        if ((road.minRealm ?? 0) > realm || (id !== to && !allowed(id))) continue;
        const d = dist.get(cur)! + road.len;
        if (d < (dist.get(id) ?? Infinity)) {
          dist.set(id, d);
          prev.set(id, cur);
          heap.push(d, id);
        }
      }
    }
    const path = [to];
    while (path[0] !== from) path.unshift(prev.get(path[0])!);
    return { path, len: dist.get(to)! };
  }
}

class MinHeap {
  private readonly a: [number, string][] = [];
  push(k: number, v: string): void {
    const a = this.a;
    a.push([k, v]);
    for (let i = a.length - 1; i > 0; ) {
      const p = (i - 1) >> 1;
      if (a[p][0] <= a[i][0]) break;
      [a[p], a[i]] = [a[i], a[p]];
      i = p;
    }
  }
  pop(): string | undefined {
    const a = this.a;
    if (!a.length) return undefined;
    const top = a[0][1];
    const last = a.pop()!;
    if (a.length) {
      a[0] = last;
      for (let i = 0; ; ) {
        let m = i;
        for (const c of [2 * i + 1, 2 * i + 2]) if (c < a.length && a[c][0] < a[m][0]) m = c;
        if (m === i) break;
        [a[m], a[i]] = [a[i], a[m]];
        i = m;
      }
    }
    return top;
  }
}

export const travelYears = (len: number, realm: number): number => len / SPEED[realm];

export function validateWorld(d: WorldDef): string[] {
  const errors: string[] = [];
  const ids = new Set<string>();
  for (const p of d.places) {
    if (ids.has(p.id)) errors.push(`${p.id}: trùng id`);
    ids.add(p.id);
    if (![p.x, p.y, p.qi, p.danger].every(Number.isFinite) || p.qi <= 0 || p.danger < 0 || p.danger > 5) errors.push(`${p.id}: số liệu sai`);
    if (p.people && (p.people.count < 0 || p.people.realm[0] > p.people.realm[1])) errors.push(`${p.id}: cư dân sai`);
  }
  const at = new Set<string>();
  for (const p of d.places) {
    const k = `${p.x},${p.y}`;
    if (at.has(k)) errors.push(`${p.id}: trùng toạ độ`);
    at.add(k);
  }
  for (const r of d.roads) {
    if (!ids.has(r.a) || !ids.has(r.b) || r.a === r.b) errors.push(`đường ${r.a}-${r.b}: đầu mút sai`);
    if (!(r.len > 0)) errors.push(`đường ${r.a}-${r.b}: dài phải > 0`);
  }
  const fids = new Set<string>();
  for (const f of d.factions ?? []) {
    if (fids.has(f.id)) errors.push(`${f.id}: trùng thế lực`);
    fids.add(f.id);
    if (!ids.has(f.seat)) errors.push(`${f.id}: không có nơi đóng ${f.seat}`);
    if (f.kind === 'toc' && !f.family) errors.push(`${f.id}: gia tộc thiếu họ`);
  }
  for (const s of d.starts ?? []) if (!ids.has(s)) errors.push(`điểm khởi đầu ${s} không có`);
  if (d.map && (d.map.terrain.length !== d.map.w * d.map.h || d.map.state.length !== d.map.w * d.map.h)) errors.push('lưới bản đồ sai cỡ');
  if (!ids.has(d.start)) errors.push(`điểm khởi đầu ${d.start} không có`);
  else {
    // Mọi nơi phải tới được bằng cách nào đó, nếu không là nội dung chết.
    const near = new Map<string, string[]>();
    for (const r of d.roads) {
      near.set(r.a, [...(near.get(r.a) ?? []), r.b]);
      near.set(r.b, [...(near.get(r.b) ?? []), r.a]);
    }
    const seen = new Set([d.start]);
    const queue = [d.start];
    for (let cur = queue.pop(); cur !== undefined; cur = queue.pop()) {
      for (const to of near.get(cur) ?? []) if (!seen.has(to)) { seen.add(to); queue.push(to); }
    }
    for (const id of ids) if (!seen.has(id)) errors.push(`${id}: không có đường tới`);
  }
  if (d.places.some((p) => p.people?.count) && !(d.names.family.length && d.names.nam.length && d.names.nu.length)) errors.push('có cư dân nhưng thiếu bảng tên');
  return errors;
}
