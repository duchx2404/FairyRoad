import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { EventDef } from '../src/core/events.ts';
import { Game } from '../src/core/game.ts';
import { GENERATION, peopleAt, syncWorld } from '../src/core/people.ts';
import { fromSeed, Rng } from '../src/core/rng.ts';
import { KEY, LOST, pack, type Store } from '../src/core/save.ts';
import { createRun, type Ctx, type RunState } from '../src/core/state.ts';
import { discover, travelPlan } from '../src/core/travel.ts';
import { validateWorld, World, type WorldDef } from '../src/core/world.ts';
import { REALMS, SPEED } from '../src/data/realms.ts';

class Mem implements Store {
  m = new Map<string, string>();
  getItem(k: string) { return this.m.get(k) ?? null; }
  setItem(k: string, v: string) { this.m.set(k, v); }
  removeItem(k: string) { this.m.delete(k); }
}
const place = (id: string, x: number, y: number, o = {}) => ({ id, name: id, kind: 'thon', region: 'r', x, y, danger: 0, qi: 1, ...o });
// a - b - c thẳng hàng, a - c có lối hiểm ngắn hơn, d sau c
const DEF: WorldDef = {
  id: 'w', start: 'a',
  names: { family: ['Họ1', 'Họ2'], nam: ['M1', 'M2'], nu: ['N1', 'N2'] },
  places: [place('a', 0, 0, { people: { count: 6, realm: [0, 2] } }), place('b', 1, 0, { people: { count: 3, realm: [0, 1] } }), place('c', 2, 0, { qi: 2, danger: 5 }), place('d', 3, 0)],
  roads: [{ a: 'a', b: 'b', len: 300 }, { a: 'b', b: 'c', len: 300 }, { a: 'a', b: 'c', len: 100, minRealm: 2 }, { a: 'c', b: 'd', len: 50 }],
};
const W = new World(DEF);
const base = { seed: 's', name: 'Thử', gender: 'nam' as const, path: 'kiem' as const };
const ctxOf = (run: RunState, world = W): Ctx => ({ run, rng: new Rng(run.rng), events: new Map(), world, news: new Map() });

test('bản đồ: bắt lỗi dữ liệu', () => {
  assert.deepEqual(validateWorld(DEF), []);
  const bad = validateWorld({ ...DEF, start: 'zz', places: [...DEF.places, place('a', 0, 0)], roads: [{ a: 'a', b: 'q', len: 0 }] });
  assert.ok(bad.length >= 5);
  assert.ok(validateWorld({ ...DEF, places: [...DEF.places, place('dao', 9, 9)] }).some((e) => e.includes('không có đường tới')));
  assert.equal(SPEED.length, REALMS.length);
});

test('tìm đường đúng bằng vét cạn trên 200 đồ thị ngẫu nhiên', () => {
  for (let k = 0; k < 200; k++) {
    const r = fromSeed(`g${k}`);
    const n = 7, ids = [...Array(n).keys()].map((i) => `p${i}`);
    const roads = ids.slice(1).map((b, i) => ({ a: ids[r.int(0, i)], b, len: r.int(1, 50) }));
    for (let i = 0; i < 6; i++) { const a = r.int(0, n - 1), b = r.int(0, n - 1); if (a !== b) roads.push({ a: ids[a], b: ids[b], len: r.int(1, 50) }); }
    const w = new World({ ...DEF, id: 'g', start: 'p0', places: ids.map((id, i) => place(id, i, 0)), roads });
    const best = (cur: string, seen: string[]): number => cur === 'p6' ? 0
      : Math.min(Infinity, ...w.next(cur).filter((x) => !seen.includes(x.id)).map((x) => x.road.len + best(x.id, [...seen, x.id])));
    const route = w.route('p0', 'p6', 0, () => true)!;
    assert.equal(route.len, best('p0', ['p0']));
  }
});

test('đi lại: chỉ tới nơi đã biết, lối hiểm cần cảnh giới', () => {
  const run = createRun(base, W);
  discover(run, W, 'a');
  assert.equal(travelPlan(run, W, 'd').block, 'Chưa biết nơi này.');
  assert.equal(travelPlan(run, W, 'c').block, 'Đường quá hiểm, cảnh giới chưa đủ.');
  run.player.realm = 2;
  assert.deepEqual(travelPlan(run, W, 'c').route!.path, ['a', 'c']);
  run.player.realm = 0;
  discover(run, W, 'b');
  assert.deepEqual(travelPlan(run, W, 'c').route!.path, ['a', 'b', 'c']);
  assert.ok(Math.abs(travelPlan(run, W, 'c').years - 0.6) < 1e-9);
});

test('đi lại: thời gian trôi, mở bản đồ, linh khí nơi ở đổi tốc độ', () => {
  const g = new Game({ store: new Mem(), world: W });
  g.newRun(base);
  assert.equal(g.travel('d'), false);
  assert.ok(g.travel('b'));
  assert.ok(Math.abs(g.run!.year - 1000.3) < 1e-9);
  assert.equal(g.run!.map.c, 'nghe');
  assert.ok(g.travel('c'));
  assert.equal(g.run!.map.d, 'nghe');
});

test('gặp chuyện giữa đường: dừng đúng chặng, xong mới đi tiếp', () => {
  const ev: EventDef = { id: 'chan', title: '', text: '', weight: 1, on: 'duong', choices: [{ text: 'qua' }] };
  let hit = 0;
  for (let k = 0; k < 60; k++) {
    const g = new Game({ store: new Mem(), world: W, events: [ev] });
    g.newRun({ ...base, seed: `r${k}` });
    assert.equal(g.explore(), false, 'chuyện giữa đường không được ra ở nơi chốn');
    for (const to of ['b', 'c']) {
      g.travel(to);
      if (g.run!.battle) g.run!.battle = undefined;
    }
    if (!g.run!.active) continue;
    hit++;
    assert.equal(g.run!.place, 'c');
    assert.equal(g.travel('d'), false);
    assert.ok(g.choose(0));
  }
  assert.ok(hit > 5 && hit < 35, `gặp ${hit}/60`);
});

test('cư dân: sinh đủ, tất định, tính bù một lần hay chia nhỏ như nhau', () => {
  const one = createRun(base, W), many = createRun(base, W);
  syncWorld(ctxOf(one)); syncWorld(ctxOf(many));
  assert.equal(Object.keys(one.npcs).length, 9);
  one.year += 1500; syncWorld(ctxOf(one));
  for (let i = 0; i < 1500; i++) { many.year += 1; syncWorld(ctxOf(many)); }
  assert.deepEqual(one, many);
});

test('thế giới không cạn người, bản lưu không phình', () => {
  const run = createRun(base, W);
  syncWorld(ctxOf(run));
  let min = Infinity, max = 0;
  for (let y = 0; y < 16000; y += GENERATION) {
    run.year += GENERATION;
    syncWorld(ctxOf(run));
    const alive = Object.values(run.npcs).filter((n) => n.alive);
    min = Math.min(min, alive.length); max = Math.max(max, alive.length);
    for (const n of alive) {
      assert.ok(run.year - n.born <= REALMS[n.realm].life + 1e-6);
      assert.ok(W.places.has(n.place));
    }
  }
  const top = Math.max(...Object.values(run.npcs).map((n) => n.realm));
  console.log(`người sống ${min}..${max}, cảnh giới cao nhất ${REALMS[top].n}, bản lưu ${(pack(run).length / 1024).toFixed(0)} KB`);
  assert.ok(min >= 4);
  assert.ok(pack(run).length < 500_000);
});

test('quy mô thật: 200 nơi, 600 chỗ ở, nhảy 10.000 năm', () => {
  const places = [...Array(200).keys()].map((i) => place(`p${i}`, i, 0, { people: { count: 3, realm: [0, 3] } }));
  const roads = places.slice(1).map((p, i) => ({ a: places[i].id, b: p.id, len: 100 }));
  const big = new World({ ...DEF, id: 'big', start: 'p0', places, roads });
  const run = createRun(base, big);
  syncWorld(ctxOf(run, big));
  const t0 = performance.now();
  run.year += 10; syncWorld(ctxOf(run, big));
  const small = performance.now() - t0, t1 = performance.now();
  run.year += 10000; syncWorld(ctxOf(run, big));
  const jump = performance.now() - t1;
  console.log(`10 năm ${small.toFixed(0)} ms, 10.000 năm ${jump.toFixed(0)} ms, còn sống ${Object.values(run.npcs).filter((n) => n.alive).length}, bản lưu ${(pack(run).length / 1024).toFixed(0)} KB`);
  const tower = REALMS.slice(0, 10).map((r, i) => `${r.n} ${Object.values(run.npcs).filter((n) => n.alive && n.realm === i).length}`);
  console.log('phân bố:', tower.join(', '));
  assert.ok(small < 100);
  assert.ok(jump < 5000);
  assert.ok(pack(run).length < 2_000_000);
});

test('chỉ thăm được người cùng chỗ', () => {
  const g = new Game({ store: new Mem(), world: W });
  g.newRun(base);
  const here = peopleAt(g.run!, 'a')[0];
  const away = Object.values(g.run!.npcs).find((n) => n.place === 'b')!;
  assert.ok(g.visit(here.id));
  assert.equal(g.run!.npcs[here.id].known!.via, 'gap');
  assert.equal(g.visit(away.id), false);
  assert.equal(g.run!.npcs[away.id].known, undefined);
});

test('bản lưu bản 1 hoặc của thế giới khác: cất riêng, không mất', () => {
  const store = new Mem();
  const run = createRun(base, W) as unknown as Record<string, unknown>;
  run.version = 1;
  for (const k of ['worldId', 'began', 'map', 'slots']) delete run[k];
  store.m.set(KEY, pack(run as unknown as RunState));
  const raw = store.m.get(KEY)!;
  const g = new Game({ store, world: W });
  assert.equal(g.run, undefined);
  assert.equal(store.m.get(LOST), raw);
  g.newRun(base);
  assert.equal(store.m.get(LOST), raw);
});

test('tải lại giữa chuyến đi không đổi được kết quả', () => {
  const ev: EventDef = { id: 'chan', title: '', text: '', weight: 1, on: 'duong', choices: [{ text: 'qua', check: { stat: 'khi', diff: 10 }, success: [{ do: 'stones', add: 3 }], failure: [{ do: 'injury', add: 4 }] }] };
  const play = (reload: boolean) => {
    const store = new Mem();
    let g = new Game({ store, world: W, events: [ev] });
    g.newRun(base);
    for (const to of ['b', 'c', 'd', 'c', 'b', 'a', 'b', 'c', 'd', 'c', 'd']) {
      if (reload) g = new Game({ store, world: W, events: [ev] });
      g.travel(to);
      if (reload) g = new Game({ store, world: W, events: [ev] });
      if (g.run!.battle) { if (!g.run!.battle.end) g.battle({ do: 'nhanh' }); if (reload) g = new Game({ store, world: W, events: [ev] }); g.battle({ do: 'dong' }); }
      if (g.run!.active) g.choose(0);
    }
    return g.exportSave();
  };
  assert.equal(play(true), play(false));
});
