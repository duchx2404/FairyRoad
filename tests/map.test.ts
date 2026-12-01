import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { Game } from '../src/core/game.ts';
import { pack, type Store } from '../src/core/save.ts';
import { travelPlan } from '../src/core/travel.ts';
import { World, type WorldDef } from '../src/core/world.ts';

const def = JSON.parse(readFileSync(new URL('../src/data/world.json', import.meta.url), 'utf8')) as WorldDef;
const W = new World(def);
class Mem implements Store {
  m = new Map<string, string>();
  getItem(k: string) { return this.m.get(k) ?? null; }
  setItem(k: string, v: string) { this.m.set(k, v); }
  removeItem(k: string) { this.m.delete(k); }
}

test('bản đồ thật: đủ quy mô, tên không trùng trong cùng loại', () => {
  assert.ok(def.places.length >= 1550);
  assert.ok(W.factions.size >= 150);
  assert.ok(def.starts!.length >= 30);
  const names = new Set(def.places.map((p) => p.name));
  assert.equal(names.size, def.places.length);
  assert.deepEqual(def.regions!.map((r) => r.name), ['Đại Tấn', 'Đại Tề', 'Đại Sở', 'Đại Cơ', 'Đại Uyển', 'Đại Sóc']);
  assert.deepEqual(def.factions!.filter((f) => f.kind === 'tong' && f.tier === 3).map((f) => f.name),
    ['Lưu Quang Cung', 'Huyền Sương Cung', 'Vô Trần Tông', 'Vấn Kiếm Tông', 'Vạn Tượng Tông', 'Tịch Diệt Cung']);
  const great = def.factions!.filter((f) => f.kind === 'tong' && f.tier === 3).map((f) => W.place(f.seat).region);
  assert.deepEqual([...great].sort(), def.regions!.map((r) => r.id).sort(), 'mỗi nước đúng một đại tông');
  const big = def.factions!.filter((f) => f.kind === 'tong' && f.tier === 3);
  assert.equal(new Set(big.map((f) => f.el)).size, 6, 'mỗi hệ một đại tông');
  // Nước của đại tông hệ nào phải nhất thiên hạ về hệ đó, và hệ đó đậm nhất trong nước.
  for (const f of big) {
    const own = def.regions!.find((r) => r.id === W.place(f.seat).region)!;
    for (const r of def.regions!) if (r !== own) assert.ok(own.els![f.el] >= 1.15 * r.els![f.el], `${f.name}: ${own.name} hệ ${f.el} ${own.els![f.el]} không hơn hẳn ${r.name} ${r.els![f.el]}`);
    for (const [e, v] of Object.entries(own.els!)) if (e !== f.el && !(f.el === 'thuy' && e === 'bang')) assert.ok(own.els![f.el] >= 1.15 * v, `${own.name}: hệ ${e} ${v} lấn hệ ${f.el} ${own.els![f.el]}`);
  }
  // Thủy và Băng một họ: tông Thủy đóng ở nơi Băng còn đậm hơn vẫn hợp.
  const first = (f: (typeof big)[number]) => Object.keys(W.place(f.seat).els!).filter((e) => !(f.el === 'thuy' && e === 'bang'))[0];
  for (const f of big) assert.equal(first(f), f.el, `${f.name}: hệ đậm nhất nơi đóng phải là hệ của tông (${JSON.stringify(W.place(f.seat).els)})`);
  for (const kind of ['tong', 'toc']) {
    const n: Record<string, number> = {};
    for (const f of def.factions!) if (f.kind === kind && f.tier < (kind === 'tong' ? 3 : 9)) n[f.el] = (n[f.el] ?? 0) + 1;
    assert.equal(Object.keys(n).length, 8);
    assert.ok(Math.max(...Object.values(n)) - Math.min(...Object.values(n)) <= 8, JSON.stringify(n));
  }
  const regions = new Set(def.regions!.map((r) => r.id));
  assert.deepEqual(def.places.filter((p) => !regions.has(p.region)).map((p) => p.name), []);
});

test('hai lục địa: ba nước mỗi bên, chỉ nối nhau bằng đường biển', () => {
  const m = def.map!, land = (i: number) => !'~-'.includes(m.terrain[i]), comp = new Int32Array(m.w * m.h).fill(-1);
  for (let i = 0; i < comp.length; i++) {
    if (!land(i) || comp[i] >= 0) continue;
    const st = [i];
    comp[i] = i;
    while (st.length) {
      const j = st.pop()!, x = j % m.w;
      // Loang cả ô chéo: chạm góc cũng không được tính là rời nhau.
      for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
        const k = j + a + b * m.w;
        if (x + a < 0 || x + a >= m.w || k < 0 || k >= comp.length || !land(k) || comp[k] >= 0) continue;
        comp[k] = i;
        st.push(k);
      }
    }
  }
  const at = (p: { x: number; y: number }) => comp[Math.floor(p.y / m.cell) * m.w + Math.floor(p.x / m.cell)];
  const cap = (n: string) => at(def.places.find((p) => p.name === `Kinh đô ${n}`)!);
  const tay = cap('Đại Tấn'), bac = cap('Đại Sóc');
  assert.notEqual(tay, bac);
  assert.deepEqual(['Đại Uyển', 'Đại Sở'].map(cap), [tay, tay]);
  assert.deepEqual(['Đại Cơ', 'Đại Tề'].map(cap), [bac, bac]);
  // Đất của nước nào chỉ nằm trên lục địa của nước đó (đảo lẻ thì không tính).
  const home = def.regions!.map((r) => cap(r.name));
  for (let i = 0; i < comp.length; i++) if (comp[i] === tay || comp[i] === bac) assert.equal(home[Number(m.state[i])], comp[i]);
  const sides = def.roads.map((r) => ({ r, a: at(W.place(r.a)), b: at(W.place(r.b)) })).filter((x) => [x.a, x.b].sort().join() === [tay, bac].sort().join());
  assert.ok(sides.length >= 3 && sides.every((x) => x.r.boat), 'qua biển phải đi thuyền');
  for (const p of def.places) assert.ok(land(Math.floor(p.y / m.cell) * m.w + Math.floor(p.x / m.cell)), p.name);
});

test('mọi điểm khởi đầu đều đi được sang nơi khác khi còn là phàm nhân', () => {
  for (const id of def.starts!) {
    const exits = W.next(id).filter((n) => !n.road.minRealm);
    assert.ok(exits.length >= 1, id);
    assert.ok(Math.min(...exits.map((n) => n.road.len)) <= 1500, `${id}: nơi gần nhất quá xa`);
  }
});

test('phàm nhân tới được mọi thành, kinh đô; không bị nhốt sau đường hiểm', () => {
  const s = def.starts![0];
  const bad = def.places.filter((p) => ['kinh', 'thanh', 'tran', 'thon'].includes(p.kind) && !W.route(s, p.id, 0, () => true));
  assert.deepEqual(bad.map((p) => p.name), []);
});

test('chơi trên bản đồ thật: 20 kiếp khám phá, đo tốc độ và bản lưu', () => {
  let slow = 0, size = 0, reach = 0;
  for (let k = 0; k < 20; k++) {
    const g = new Game({ store: new Mem(), world: W });
    g.newRun({ seed: `m${k}`, name: 'Thử', gender: 'nam', path: 'kiem' });
    for (let i = 0; i < 60 && !g.run!.dead; i++) {
      const unseen = Object.keys(g.run!.map).filter((id) => g.run!.map[id] === 'nghe').map((id) => ({ id, p: travelPlan(g.run!, W, id) })).filter((x) => !x.p.block).sort((a, b) => a.p.years - b.p.years);
      if (!unseen.length) break;
      const t = performance.now();
      assert.ok(g.travel(unseen[0].id));
      slow = Math.max(slow, performance.now() - t);
      if (g.run!.battle) { if (!g.run!.battle.end) g.battle({ do: 'nhanh' }); g.battle({ do: 'dong' }); }
    }
    size = Math.max(size, pack(g.run!).length);
    reach += Object.values(g.run!.map).filter((v) => v === 'den').length;
  }
  console.log(`mỗi hành động chậm nhất ${slow.toFixed(0)} ms, bản lưu ${(size / 1024).toFixed(0)} KB, trung bình khám phá ${(reach / 20).toFixed(0)} nơi`);
  assert.ok(size < 1_500_000);
  assert.ok(slow < 400);
  assert.ok(reach / 20 > 20);
});

test('phân bố: nước, tông, gia tộc không dồn một chỗ', () => {
  const m = def.map!, regions = def.regions!.map((r) => r.id);
  const land = regions.map((_, k) => [...m.state].filter((s, i) => s === String(k) && !'~-'.includes(m.terrain[i])).length);
  const total = land.reduce((a, b) => a + b, 0), share = land.map((v) => v / total);
  assert.ok(Math.min(...share) >= 0.12 && Math.max(...share) <= 0.22, `diện tích ${share.map((x) => x.toFixed(2))}`);
  const seat = (f: { seat: string }) => W.place(f.seat);
  const gap = (l: { x: number; y: number }[]) => Math.min(...l.map((a, i) => Math.min(...l.filter((_, j) => j !== i).map((b) => Math.hypot(a.x - b.x, a.y - b.y) * 10))));
  for (const kind of ['tong', 'toc'] as const) {
    const list = def.factions!.filter((f) => f.kind === kind);
    regions.forEach((r, k) => {
      const part = list.filter((f) => seat(f).region === r).length / list.length;
      assert.ok(Math.abs(part - share[k]) <= 0.06, `${kind} ở ${def.regions![k].name}: ${(part * 100).toFixed(0)}% so với ${(share[k] * 100).toFixed(0)}% đất`);
    });
  }
  const great = def.factions!.filter((f) => f.kind === 'tong' && f.tier === 3).map(seat);
  regions.forEach((r, k) => {
    const cells = [...m.state].map((s, i) => ({ s, i })).filter((c) => c.s === String(k) && !'~-'.includes(m.terrain[c.i]));
    const cx = cells.reduce((a, c) => a + (c.i % m.w), 0) / cells.length * m.cell, cy = cells.reduce((a, c) => a + Math.floor(c.i / m.w), 0) / cells.length * m.cell;
    const cap = def.places.find((p) => p.kind === 'kinh' && p.region === r)!, off = Math.hypot(cap.x - cx, cap.y - cy) * 10;
    assert.ok(off <= 2000, `kinh đô ${def.regions![k].name} lệch tâm ${off.toFixed(0)} dặm`);
    const g = great.find((p) => p.region === r)!, d = Math.hypot(g.x - cap.x, g.y - cap.y) * 10;
    assert.ok(d >= 900 && d <= 4000, `đại tông ${def.regions![k].name} cách kinh đô ${d.toFixed(0)} dặm`);
  });
  assert.ok(gap(great) >= 2500, `đại tông gần nhất ${gap(great).toFixed(0)} dặm`);
  assert.ok(gap(def.places.filter((p) => p.kind === 'kinh')) >= 2500);
  assert.ok(gap(def.factions!.filter((f) => f.kind === 'tong').map(seat)) >= 200);
  for (const kind of ['tong', 'toc'] as const) for (const e of new Set(def.factions!.map((f) => f.el))) {
    const list = def.factions!.filter((f) => f.kind === kind && f.el === e);
    for (const r of regions) assert.ok(list.filter((f) => seat(f).region === r).length <= Math.ceil(list.length * 0.5), `${kind} hệ ${e} dồn ở ${r}`);
  }
});
