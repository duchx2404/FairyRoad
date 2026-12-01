import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readdirSync, readFileSync } from 'node:fs';
import { breakPlan } from '../src/core/cultivation.ts';
import { pityChance, validateEvents, type EventDef } from '../src/core/events.ts';
import { Game } from '../src/core/game.ts';
import { addAffinity, addNpc, syncNpc } from '../src/core/npc.ts';
import { fromSeed, keyed, Rng } from '../src/core/rng.ts';
import { BACKUP, KEY, LOST, type Store } from '../src/core/save.ts';
import { createRun as create, type Ctx, type NewRun, type RunState } from '../src/core/state.ts';
import { World } from '../src/core/world.ts';
import { BREAK_BASE, REALMS } from '../src/data/realms.ts';

class Mem implements Store {
  m = new Map<string, string>();
  full = false;
  getItem(k: string) { return this.m.get(k) ?? null; }
  setItem(k: string, v: string) { if (this.full) throw new Error('đầy'); this.m.set(k, v); }
  removeItem(k: string) { this.m.delete(k); }
}
const W = new World({
  id: 'thu', start: 'x', names: { family: ['A'], nam: ['b'], nu: ['c'] }, roads: [],
  places: [{ id: 'x', name: 'X', kind: 'thon', region: 'r', x: 0, y: 0, danger: 0, qi: 1 }],
});
const ctxOf = (run: RunState, world = W): Ctx => ({ run, rng: new Rng(run.rng), events: new Map(), world, news: new Map() });
const base = { seed: 's', name: 'Thử', gender: 'nam' as const, path: 'kiem' as const };
const createRun = (o: NewRun) => create(o, W);
const people = (run: RunState, k = 40) => {
  for (let i = 0; i < k; i++) addNpc(run, { id: `n${i}`, name: `Người ${i}`, gender: i % 2 ? 'nam' : 'nu', age: 12 + (i % 30), talent: 0.4 + (i % 16) / 10, place: 'x', affinity: 50 });
};

const EV: EventDef[] = [
  { id: 'e.thuong', title: 'A', text: 'a', weight: 1, choices: [{ text: 'x', check: { stat: 'ngo', diff: 11 }, success: [{ do: 'stones', add: 5 }], failure: [{ do: 'injury', add: 5 }] }, { text: 'bỏ' }] },
  { id: 'e.dat', title: 'B', text: 'b', weight: 1, choices: [{ text: 'mua', effects: [{ do: 'flag', id: 'da_mua', value: true }, { do: 'stones', add: -9999 }] }] },
  { id: 'e.tang', title: 'C', text: '{npc} mất', weight: 1, life: ['qua_doi'], choices: [{ text: 'viếng', effects: [{ do: 'log', text: 'Viếng {npc}' }] }] },
];

test('rng: cùng seed ra cùng dãy, phân bố hợp lý', () => {
  const a = fromSeed('x'), b = fromSeed('x');
  for (let i = 0; i < 100; i++) assert.equal(a.next(), b.next());
  let t = 0;
  for (let i = 0; i < 20000; i++) { const v = a.next(); assert.ok(v >= 0 && v < 1); t += v; }
  assert.ok(Math.abs(t / 20000 - 0.5) < 0.01);
  let f = 0;
  for (let i = 0; i < 5000; i++) f += keyed('s', 'npc', i).next();
  assert.ok(Math.abs(f / 5000 - 0.5) < 0.02, 'khoá liền nhau không được tương quan');
  assert.notEqual(keyed('s', 'a', 'b1').next(), keyed('s', 'ab', '1').next());
  for (let i = 0; i < 500; i++) assert.equal(a.weighted([1, 2, 3], (x) => (x === 2 ? 1 : 0)), 2);
});

test('NPC: tính bù một lần hay chia nhỏ ra y hệt nhau', () => {
  const one = createRun(base), many = createRun(base);
  people(one); people(many);
  one.year += 600;
  for (const n of Object.values(one.npcs)) syncNpc(ctxOf(one), n);
  for (let y = 0; y < 600; y++) { many.year += 1; for (const n of Object.values(many.npcs)) syncNpc(ctxOf(many), n); }
  assert.deepEqual(one.npcs, many.npcs);
  assert.ok(Object.values(one.npcs).some((n) => !n.alive));
  assert.ok(Object.values(one.npcs).some((n) => n.realm >= 1));
});

test('NPC: không ai sống quá thọ; cảnh giới cao nhảy 100 triệu năm vẫn nhanh', () => {
  const run = createRun(base);
  people(run);
  addNpc(run, { id: 'lao', name: 'Lão', gender: 'nam', age: 100, talent: 1, realm: 20, place: 'x' });
  const t = performance.now();
  run.year += 9e7;
  for (const n of Object.values(run.npcs)) syncNpc(ctxOf(run), n);
  assert.ok(performance.now() - t < 2000);
  for (const n of Object.values(run.npcs)) if (!n.alive) assert.ok(n.died! - n.born <= REALMS[n.realm].life + 1e-6, `${n.id}`);
  assert.equal(Object.values(run.npcs).filter((n) => n.alive && n.id !== 'lao').length, 0);
});

test('hiểu biết: chưa quen thì không có tin; quen rồi mới biết', () => {
  const run = createRun(base);
  people(run, 2);
  run.npcs.n0.known = { year: run.year, realm: 0, stage: 0, place: 'x', dead: false, via: 'gap' };
  run.year += 500;
  const c = ctxOf(run);
  for (const n of Object.values(run.npcs)) syncNpc(c, n);
  assert.equal(run.npcs.n1.known, undefined);
  assert.equal(run.npcs.n0.known!.dead, true);
  assert.deepEqual([...c.news.keys()], ['n0']);
});

test('trần hảo cảm theo kỳ', () => {
  const run = createRun(base);
  people(run, 1);
  const n = run.npcs.n0; n.affinity = 0;
  assert.equal(addAffinity(run, n, 8, 'qua', 10, 1), 8);
  assert.equal(addAffinity(run, n, 8, 'qua', 10, 1), 2);
  run.year += 1;
  assert.equal(addAffinity(run, n, 8, 'qua', 10, 1), 8);
  assert.equal(addAffinity(run, n, -50, 'qua', 10, 1), -50);
});

test('tải lại bản lưu không đổi được kết quả', () => {
  const play = (reload: boolean) => {
    const store = new Mem();
    let g = new Game({ world: W, store, events: EV });
    g.newRun(base, (r) => people(r, 10));
    for (let i = 0; i < 60; i++) {
      if (reload) g = new Game({ world: W, store, events: EV });
      if (g.run!.dead) break;
      if (g.run!.active) { if (!g.choose(0)) break; }
      else if (i % 3 === 0) g.explore();
      else if (!g.cultivate(2)) g.breakthrough();
      if (g.run!.active?.id === 'e.dat') break;
    }
    return g.exportSave();
  };
  assert.equal(play(true), play(false));
});

test('hành động lỗi thì hoàn tác toàn bộ, kể cả dòng ngẫu nhiên', () => {
  const g = new Game({ world: W, store: new Mem(), events: [EV[1]] });
  g.newRun(base);
  g.explore();
  const before = g.exportSave();
  assert.equal(g.choose(0), false);
  assert.equal(g.message, 'Không đủ linh thạch.');
  assert.equal(g.exportSave(), before);
  assert.equal(g.run!.flags.da_mua, undefined);
});

test('sự kiện người quen qua đời: chỉ ra khi đã biết, mỗi lần một lượt', () => {
  const g = new Game({ world: W, store: new Mem(), events: [EV[2]] });
  g.newRun(base, (r) => people(r, 1));
  assert.equal(g.explore(), false);
  g.run!.npcs.n0.known = { year: 1000, realm: 0, stage: 0, place: 'x', dead: true, via: 'tin' };
  g.run!.npcs.n0.alive = false;
  g.run!.npcs.n0.life = { kind: 'qua_doi', year: 1000 };
  assert.equal(g.explore(), true);
  assert.equal(g.choose(0), true);
  assert.ok(g.run!.log.some((l) => l.text === 'Viếng Người 0'));
  assert.equal(g.explore(), false);
});

test('đột phá: tổng các nguồn đúng bằng tỉ lệ; không gieo thì không đổi gì', () => {
  const run = createRun(base);
  run.player.progress = 1;
  const before = JSON.stringify(run);
  const plan = breakPlan(run);
  assert.equal(plan.block, undefined);
  const total = plan.sources.reduce((a, s) => a + s.add, 0);
  assert.ok(Math.abs(Math.max(0.01, Math.min(0.95, total)) - plan.chance) < 1e-12);
  assert.equal(JSON.stringify(run), before);
  assert.equal(BREAK_BASE.length, REALMS.length);
});

test('chơi trọn kiếp: 200 bot, không NaN, luôn có kết cục', () => {
  const reach: Record<number, number> = {};
  for (let k = 0; k < 200; k++) {
    const g = new Game({ world: W, store: new Mem(), events: [EV[0]] });
    g.newRun({ ...base, seed: `bot${k}` }, (r) => people(r, 5));
    for (let i = 0; i < 3000 && !g.run!.dead; i++) {
      if (g.run!.active) g.choose(i % 2);
      else if (i % 5 === 4) g.explore();
      else {
        const step = REALMS[g.run!.player.realm].turn * 12; // một tiểu cảnh giới mỗi lượt
        const year = g.run!.year;
        if (!g.cultivate(step)) {
          const canBreak = !breakPlan(g.run!).block;
          if (canBreak) g.breakthrough();
          else assert.ok(g.rest(step), 'bị kẹt');
        }
        assert.ok(g.run!.year > year || g.run!.dead, 'thời gian đứng yên');
      }
      const p = g.run!.player;
      assert.ok([p.progress, p.injury, p.demon, p.stones, g.run!.year].every(Number.isFinite));
      assert.ok(p.progress >= 0 && p.progress <= 1);
    }
    assert.ok(g.run!.dead, `kiếp ${k} không kết thúc`);
    reach[g.run!.player.realm] = (reach[g.run!.player.realm] ?? 0) + 1;
  }
  console.log('cảnh giới cuối:', Object.entries(reach).map(([r, c]) => `${REALMS[+r].n} ${c}`).join(', '));
});

test('bảo hiểm xui: không giảm tỉ lệ, tới hạn thì chắc trúng', () => {
  for (let x = 0; x < 5; x += 0.1) assert.ok(pityChance(0.05, x) >= 0.05);
  assert.equal(pityChance(0.05, 3), 1);
  assert.equal(pityChance(0, 10), 0);
});

test('bản lưu hỏng: dùng dự phòng, giữ bản gốc; phiên bản lạ bị từ chối', () => {
  const store = new Mem();
  const g = new Game({ world: W, store });
  g.newRun(base); g.cultivate(1); g.cultivate(1);
  const good = store.m.get(KEY)!;
  store.m.set(KEY, good.replace('Thử', 'Sửa'));
  const h = new Game({ world: W, store });
  assert.ok(h.run);
  assert.match(h.message!, /dự phòng/);
  assert.ok(store.m.get(LOST)!.includes('Sửa'));
  store.m.set(KEY, 'rác'); store.m.set(BACKUP, 'rác');
  const k = new Game({ world: W, store });
  assert.equal(k.run, undefined);
  assert.ok(k.message);
  k.importSave(good);
  assert.ok(k.run);
});

test('bộ nhớ đầy: báo người chơi, không sập', () => {
  const store = new Mem();
  const g = new Game({ world: W, store });
  g.newRun(base);
  store.full = true;
  g.cultivate(1);
  assert.match(g.message!, /Không ghi được/);
});

test('kiểm nội dung bắt được lỗi thường gặp', () => {
  assert.deepEqual(validateEvents(EV, new Set()), []);
  const bad: EventDef[] = [
    { id: 'a', title: '', text: '{npc}', weight: 0, choices: [] },
    { id: 'a', title: '', text: '', weight: 1, choices: [{ text: 'x', need: { item: 'la' }, failure: [{ do: 'rare', id: 'la2', chance: 1, group: 'g' }] }] },
  ];
  assert.equal(validateEvents(bad, new Set()).length, 8);
});

test('luật không dùng Math.random hay Date', () => {
  for (const f of readdirSync(new URL('../src/core/', import.meta.url))) {
    const code = readFileSync(new URL(`../src/core/${f}`, import.meta.url), 'utf8').replace(/\/\/.*$/gm, '');
    assert.ok(!/Math\.random|Date\.now|new Date/.test(code), f);
  }
});
