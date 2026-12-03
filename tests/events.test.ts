import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { breakPlan } from '../src/core/cultivation.ts';
import { applyEffects, choiceBlock, fill, validateEvents } from '../src/core/events.ts';
import { Game, MARKETS } from '../src/core/game.ts';
import { keyed, Rng } from '../src/core/rng.ts';
import type { Store } from '../src/core/save.ts';
import type { Ctx } from '../src/core/state.ts';
import { World, type WorldDef } from '../src/core/world.ts';
import { EVENTS } from '../src/data/events/index.ts';
import { ITEMS } from '../src/data/items.ts';
import { PATH_IDS } from '../src/data/paths.ts';
import { travelPlan } from '../src/core/travel.ts';
import { teach } from './bot.ts';

const W = new World(JSON.parse(readFileSync(new URL('../src/data/world.json', import.meta.url), 'utf8')) as WorldDef);
class Mem implements Store {
  m = new Map<string, string>();
  getItem(k: string) { return this.m.get(k) ?? null; }
  setItem(k: string, v: string) { this.m.set(k, v); }
  removeItem(k: string) { this.m.delete(k); }
}
const newGame = (seed: string) => {
  const g = new Game({ store: new Mem(), world: W, events: EVENTS, items: ITEMS });
  g.newRun({ seed, name: 'Thử', gender: 'nam' }, (r) => void teach(r, keyed(seed, 'lối').pick(PATH_IDS)!));
  return g;
};
const ITEM_IDS = new Set(ITEMS.map((i) => i.id));

test('nội dung: đủ 150 ý tưởng đã duyệt, không lỗi, chuỗi nào cũng có người gọi', () => {
  assert.deepEqual(validateEvents(EVENTS, ITEM_IDS), []);
  // 149 chuyện tự gặp, cộng ý 136 (hậu nhân mang di vật) là chuỗi nối từ chuyện người quen qua đời.
  // Khảo hạch cho người cảnh giới cao là lối thứ hai của cùng ý khảo hạch.
  assert.equal(EVENTS.filter((e) => !e.chain && e.id !== 'khao_hach_cao').length + 1, 150);
  assert.equal(EVENTS.filter((e) => e.chain).length, 38);
  for (const e of EVENTS) {
    assert.ok(e.choices.length >= 2, `${e.id}: ít lựa chọn`);
    assert.ok(e.choices.some((c) => !c.need && !c.effects), `${e.id}: phải có lối không tốn gì`);
  }
});

test('lời kể: không chữ Hán, không xưng mình/tớ/cậu, không dấu ngoặc kép lẻ', () => {
  const walk = (x: unknown): string[] => (typeof x === 'string' ? [x] : x && typeof x === 'object' ? Object.values(x).flatMap(walk) : []);
  for (const e of EVENTS) for (const s of walk(e)) {
    assert.ok(!/\p{Script=Han}/u.test(s), `${e.id}: chữ Hán trong "${s}"`);
    assert.ok(!/(^|\s)(tớ|cậu ấy|anh ấy|cô ấy)(\s|[.,!?]|$)/i.test(s), `${e.id}: xưng hô "${s}"`);
    assert.equal((s.match(/"/g) ?? []).length % 2, 0, `${e.id}: ngoặc kép lẻ "${s}"`);
    assert.ok(!/\s{2,}|\s[.,!?]/.test(s), `${e.id}: khoảng trắng thừa "${s}"`);
  }
});

test('mọi nhánh của mọi lựa chọn chạy được, điền đủ tên', () => {
  const base = newGame('nhanh').run!;
  const two = Object.values(base.npcs).slice(0, 2).map((n) => n.id);
  for (const e of EVENTS) for (const [i, c] of e.choices.entries()) for (const branch of ['success', 'partial', 'failure'] as const) {
    if (!c[branch]) continue;
    const run = structuredClone(base);
    run.player.stones = 1e6;
    for (const id of ITEM_IDS) run.player.bag[id] = 20;
    const ctx: Ctx = { run, rng: new Rng(run.rng), events: new Map(EVENTS.map((x) => [x.id, x])), world: W, news: new Map(), outcome: { title: '', choice: '', text: [], changes: [], items: [] } };
    const act = { npc: two[0], npc2: two[1], from: run.place };
    assert.ok(c.need?.flag || !choiceBlock(run, c, W), `${e.id}/${i}`);
    applyEffects(ctx, c.effects, act);
    applyEffects(ctx, c[branch], act);
    for (const s of [fill(ctx, e.title, act), fill(ctx, e.text, act), ...ctx.outcome!.text]) assert.ok(!/[{}|]/.test(s), `${e.id}: ${s}`);
    assert.ok(ctx.outcome!.text.length === 1 && ctx.outcome!.text[0].length > 2, `${e.id}/${i}: thiếu lời kể`);
    const p = run.player;
    assert.ok([p.progress, p.injury, p.demon, p.stones, run.year].every(Number.isFinite) && p.progress <= 1 && p.injury < 100, `${e.id}/${i}`);
  }
});

test('loại địa điểm nào cũng có đủ chuyện cho người mới và người tu cao', () => {
  for (const kind of new Set(W.def.places.map((p) => p.kind))) {
    for (const realm of [0, 2, 5]) {
      const n = EVENTS.filter((e) => !e.chain && !e.who && !e.life && (e.on ?? 'noi') === 'noi' && e.when?.kind?.includes(kind) && (!e.when.realm || (realm >= e.when.realm[0] && realm <= e.when.realm[1]))).length;
      assert.ok(n >= 4, `${kind} ở cảnh giới ${realm}: ${n}`);
    }
  }
});

test('giá phải trả: thiếu thì bị chặn, đủ thì trừ đúng một lần', () => {
  const g = newGame('gia');
  g.run!.active = { id: 'trung_thu_la' };
  g.run!.player.stones = 24;
  assert.equal(g.choose(0), false);
  assert.match(g.message!, /Cần 25 linh thạch/);
  g.run!.player.stones = 25;
  assert.equal(g.choose(0), true);
  assert.equal(g.run!.player.stones, 0);
  assert.equal(g.run!.later?.[0].id, 'trung_no');
  assert.ok(g.outcome!.text[0].includes('trứng'));
  g.rest(6);
  assert.equal(g.run!.active?.id, 'trung_no', 'hậu quả phải tự tới sau vài năm');
});

test('vật phẩm: dùng, bán, bùa đỡ đòn, đan phá cảnh chỉ tính một lần', () => {
  const g = newGame('vat');
  const p = () => g.run!.player;
  Object.assign(p().bag, { hoi: 2, pha: 2, bua: 1, khoang: 1 });
  p().injury = 50;
  assert.ok(g.useItem('hoi'));
  assert.equal(p().injury, 10);
  assert.ok(g.useItem('pha'));
  assert.equal(g.useItem('pha'), false);
  assert.equal(p().bag.pha, 1);
  p().progress = 1;
  const plan = breakPlan(g.run!);
  assert.ok(plan.sources.some((s) => s.label === 'Đan phá cảnh' && s.add === 0.08));
  g.breakthrough();
  assert.ok(!g.run!.flags.phaCanh);
  assert.equal(g.useItem('khoang'), false);
  g.run!.place = W.def.places.find((x) => x.kind === 'tran')!.id;
  const before = p().stones;
  assert.ok(g.sell('khoang'));
  assert.equal(p().stones, before + 10, 'giá tuyệt đối');
  g.run!.place = W.def.places.find((x) => !MARKETS.includes(x.kind))!.id;
  assert.equal(g.sell('hoi'), false);
});

// KIEP=300 để quét kỹ (khoảng 3 phút).
const KIEP = Number(process.env.KIEP ?? 40);
test(`chơi thử ${KIEP} kiếp: gặp đủ chuyện, chuỗi có nổ, không kẹt, không lỗi`, () => {
  const met = new Map<string, number>();
  let dead = 0, events = 0, fights = 0, slain = 0;
  const ends: Record<string, number> = {};
  const t0 = performance.now();
  for (let k = 0; k < KIEP; k++) {
    const g = newGame(`sk${k}`), pick = keyed('bot', k);
    const p = g.run!.player;
    // Nửa số kiếp thả vào cảnh giới cao hơn và nơi bất kỳ, để chạm mọi loại nơi.
    p.realm = k % 6;
    teach(g.run!, PATH_IDS[k % 8], 0.9);
    p.stones = 400;
    for (const n of Object.values(g.run!.npcs)) if (pick.chance(0.02)) { n.known = { year: 1000, realm: n.realm, stage: n.stage, place: n.place, dead: false, via: 'gap' }; n.affinity = pick.int(-40, 80); }
    if (k % 3) g.run!.place = pick.pick(W.def.places)!.id;
    g.run!.map[g.run!.place] = 'den';
    for (let i = 0; i < 70 && !g.run!.dead; i++) {
      if (g.run!.battle) {
        fights++;
        assert.equal(g.explore(), false);
        if (!g.run!.battle.end) assert.ok(g.battle({ do: 'nhanh' }), g.message);
        ends[g.run!.battle!.end!] = (ends[g.run!.battle!.end!] ?? 0) + 1;
        assert.ok(g.battle({ do: 'dong' }), g.message);
        assert.ok(g.run!.player.injury < 100 && g.run!.player.stones >= 0 && Number.isFinite(g.run!.player.injury));
        if (g.run!.dead) slain++;
        continue;
      }
      const act = g.run!.active;
      if (act) {
        met.set(act.id, (met.get(act.id) ?? 0) + 1);
        events++;
        const def = g.events.get(act.id)!;
        const open = def.choices.map((c, j) => ({ c, j })).filter(({ c }) => !choiceBlock(g.run!, c, W));
        assert.ok(open.length, `${act.id}: kẹt`);
        assert.ok(g.choose(pick.pick(open)!.j), `${act.id}: ${g.message}`);
        continue;
      }
      const roll = pick.next();
      if (roll < 0.55) g.explore();
      else if (roll < 0.66) g.rest(pick.int(1, 12));
      else if (roll < 0.7) g.hunt();
      else if (roll < 0.75) { for (const n of Object.values(g.run!.npcs).filter((x) => x.alive && x.place === g.run!.place).slice(0, 2)) g.visit(n.id); }
      else {
        const to = Object.keys(g.run!.map).filter((id) => id !== g.run!.place && !travelPlan(g.run!, W, id).block);
        if (to.length) g.travel(pick.pick(to.slice(-12))!);
      }
    }
    if (g.run!.dead) dead++;
  }
  const missing = EVENTS.filter((e) => !met.has(e.id)).map((e) => e.id);
  console.log(`${events} lượt sự kiện, ${met.size}/${EVENTS.length} loại, chết ${dead}/${KIEP}, ${fights} trận (${JSON.stringify(ends)}, bỏ mạng ${slain}), ${((performance.now() - t0) / 1000).toFixed(0)} giây`);
  console.log('chưa gặp:', missing.join(' ') || 'không');
  assert.ok(missing.length <= (KIEP >= 300 ? 12 : 90), missing.join(' '));
});
