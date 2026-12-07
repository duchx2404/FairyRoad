import assert from 'node:assert/strict';
import { test } from 'node:test';
import { autoAct, LOW_LOOT, battleAct, battleItems, beastFoes, burnCost, canUse, canUy, elMult, estimate, fightPreview, fleeChance, humanFoes, huntBlock, huntHint, intentView, me, order, playerUnit, sparBlock, startAmbush, startBattle, startHunt, startSpar, type BattleOpts } from '../src/core/battle.ts';
import { cultivate } from '../src/core/cultivation.ts';
import type { BattleAct, BattleEnd, BattleState, El, StateId, Unit } from '../src/core/battle-types.ts';
import { validateEvents, type EventDef } from '../src/core/events.ts';
import { Game, huntYears, sparYears } from '../src/core/game.ts';
import { addNpc } from '../src/core/npc.ts';
import { keyed, Rng } from '../src/core/rng.ts';
import { pack, unpack, type Store } from '../src/core/save.ts';
import { createRun, lifespan, SAVE_VERSION, type Ctx, type RunState } from '../src/core/state.ts';
import { INNATE } from '../src/core/study.ts';
import { World } from '../src/core/world.ts';
import { BEASTS } from '../src/data/beasts.ts';
import { EVENTS } from '../src/data/events/index.ts';
import { k } from '../src/data/events/dsl.ts';
import { ITEMS } from '../src/data/items.ts';
import { npcPath, npcSkills, PATH_IDS, PATHS } from '../src/data/paths.ts';
import { REALMS, unitOf } from '../src/data/realms.ts';
import { HON_KY_RIENG, SKILLS } from '../src/data/skills.ts';
import { teach } from './bot.ts';

class Mem implements Store {
  m = new Map<string, string>();
  getItem(key: string) { return this.m.get(key) ?? null; }
  setItem(key: string, v: string) { this.m.set(key, v); }
  removeItem(key: string) { this.m.delete(key); }
}
const W = new World({
  id: 't', start: 'x', names: { family: ['Lý'], nam: ['Bình'], nu: ['An'] }, roads: [{ a: 'x', b: 'y', len: 100 }],
  places: [{ id: 'x', name: 'X', kind: 'rung', region: 'r', x: 0, y: 0, danger: 3, qi: 1 }, { id: 'y', name: 'Y', kind: 'thon', region: 'r', x: 1, y: 0, danger: 0, qi: 1 }],
});
const mkRun = (seed = 's', path: (typeof PATH_IDS)[number] = 'kiem', realm = 2, stage = 1): RunState => {
  const run = createRun({ seed, name: 'Thử', gender: 'nam' }, W);
  Object.assign(run.player, { realm, stage, el: 'kim', stones: 20, bag: {}, stats: { can: 10, ngo: 10, than: 10, khi: 10 } });
  teach(run, path);
  return run;
};
const ctxOf = (run: RunState): Ctx => ({ run, rng: new Rng(run.rng), events: new Map(), world: W, news: new Map() });
const foes = (ctx: Ctx, o: { realm?: number; stage?: number; k?: number; n?: number; beast?: string } = {}): Unit[] =>
  beastFoes(ctx, { realm: o.realm ?? ctx.run.player.realm, stage: () => o.stage ?? 1, k: o.k ?? 1, n: o.n ?? 1, place: W.place('x'), beast: o.beast ?? 'hac_lang' });
/** Mở trận với một địch hiền: chỉ đánh thường, không né, để đo từng luật. */
function arena(o: { run?: RunState; foe?: Parameters<typeof foes>[1]; opts?: Partial<BattleOpts>; tame?: boolean } = {}) {
  const run = o.run ?? mkRun(), ctx = ctxOf(run), list = foes(ctx, o.foe);
  if (o.tame !== false) for (const f of list) { f.skills = []; f.el = undefined; f.beast = 'thiet_tru'; f.speed = 5; f.crit = 0; }
  startBattle(ctx, { cause: { by: 'san' }, foes: list, ...o.opts });
  return { run, ctx, b: run.battle!, p: me(run.battle!), f: list[0], act: (a: BattleAct) => battleAct(ctx, a) };
}
const ELS = ['kim', 'moc', 'thuy', 'hoa', 'tho', 'loi', 'phong', 'bang'] as El[];

test('khắc hệ: đúng bảng, không hai chiều, khắc ×1,5 bị khắc ×0,75', () => {
  const wins: Record<string, string> = { kim: 'moc', moc: 'tho', tho: 'thuy', thuy: 'hoa', hoa: 'kim bang', bang: 'thuy phong', phong: 'tho loi', loi: 'moc bang' };
  for (const a of ELS) for (const d of ELS) {
    const w = wins[a].split(' ').includes(d), l = wins[d].split(' ').includes(a);
    assert.ok(!(w && l));
    assert.equal(elMult(a, d), w ? 1.5 : l ? 0.75 : 1, `${a}-${d}`);
  }
  const { run, p, f } = arena();
  const base = estimate(run, p, 'thuong', f).v;
  f.el = 'moc';
  assert.ok(estimate(run, p, 'thuong', f).v > base * 1.4);
  f.el = 'hoa';
  assert.ok(estimate(run, p, 'thuong', f).v < base * 0.8);
});

test('mọi chiêu, lối, loài hợp lệ', () => {
  const fx = ['chem', 'no', 'doc', 'hoi', 'khien', 'loi', 'bang', 'hoa', 'phong', 'tho', 'thuy', 'kim', 'moc', ...PATH_IDS.map((p) => `tk_${p}`)];
  const names = new Set<string>();
  for (const [id, s] of Object.entries(SKILLS)) {
    assert.equal(id, s.id);
    assert.ok(!names.has(s.name), s.name); names.add(s.name);
    assert.ok(s.name && s.about && !/\p{Script=Han}/u.test(s.name + s.about), id);
    assert.ok(fx.includes(s.fx), `${id}: fx ${s.fx}`);
    assert.ok(s.mult >= 0 && s.cost >= 0 && (s.hits ?? 1) >= 1 && Number.isFinite(s.mult), id);
    if (['danh', 'lien', 'doc', 'hoi', 'khien'].includes(s.kind)) assert.ok(s.mult > 0, id);
    if (s.kind === 'lien') assert.ok(s.hits! > 1, id);
    if (s.kind === 'doc') assert.ok([s.state, s.state2].some((x) => x?.id === 'doc'), id);
    if (s.kind === 'trang_thai') assert.ok(s.state, id);
    for (const st of [s.state, s.state2]) if (st) assert.ok(st.turns > 0 && st.chance > 0 && st.chance <= 1 && (['choang', 'cam', 'cham', 'me', 'phan_than'].includes(st.id) || st.v > 0), id);
    if (s.ult) assert.ok(s.fx.startsWith('tk_') && s.cooldown, id);
  }
  assert.equal(SKILLS.thuong.cost, 0);
  // vo_hon_chan_than: hồn kỹ thứ bảy của thế giới hồn sư (core/hon_ky.ts).
  // dung_hop: Võ Hồn Dung Hợp Kỹ khi đạo lữ cùng trận (core/dao_lu.ts).
  const used = new Set(['thuong', INNATE, 'vo_hon_chan_than', 'vo_hon_chan_than_2', 'dung_hop', ...HON_KY_RIENG.map((s) => s.id)]);
  for (const p of PATH_IDS) {
    assert.equal(PATHS[p].skills.length, 5);
    for (const s of PATHS[p].skills) { assert.ok(SKILLS[s.id], s.id); assert.ok(!used.has(s.id), s.id); used.add(s.id); }
    assert.equal(SKILLS[PATHS[p].skills[3].id].fx, `tk_${p}`);
    assert.deepEqual([0, 1, 2, 3, 4, 9].map((r) => npcSkills(p, r, 0).length), [0, 1, 3, 4, 5, 5]);
    assert.equal(npcSkills(p, 1, 2).length, 2);
  }
  for (const [id, b] of Object.entries(BEASTS)) {
    assert.equal(id, b.id);
    assert.ok(ELS.includes(b.el) && b.realm[0] <= b.realm[1] && b.kinds.length && b.skills.length >= 2, id);
    for (const s of b.skills) { assert.ok(SKILLS[s], s); used.add(s); }
  }
  assert.deepEqual(Object.keys(SKILLS).filter((s) => !used.has(s)), [], 'chiêu không ai dùng');
  for (let r = 0; r <= 9; r++) for (const kind of ['hang', 'rung', 'nui', 'coc', 'dong', 'dam', 'samac', 'dao', 'khoang', 'linhmach', 'ditich', 'bicanh'])
    assert.ok(Object.values(BEASTS).some((b) => r >= b.realm[0] && r <= b.realm[1]), `${kind} ${r}`);
});

test('lối tu của người khác: tất định, theo phe', () => {
  const w = { factions: new Map([['ma', { side: 'ma' }], ['ch', { side: 'chinh' }]]) } as unknown as World;
  const share = (faction: string) => Array.from({ length: 400 }, (_, i) => npcPath('s', { id: `n${i}`, faction }, w)).filter((p) => ['kiem', 'the', 'phu', 'dan'].includes(p)).length / 400;
  assert.ok(share('ch') > 0.8 && share('ma') < 0.2);
  assert.equal(npcPath('s', { id: 'a' }, w), npcPath('s', { id: 'a' }, w));
});

test('mỗi chiêu một lần mỗi hiệp, tốn linh lực, có hiệp nghỉ', () => {
  const { run, b, p, f, act } = arena({ foe: { k: 3 } });
  f.atk = 1;
  const mp = p.mp;
  act({ do: 'chieu', id: 'canh_kim', target: f.key });
  assert.ok(Math.abs(p.mp - (mp - SKILLS.canh_kim.cost)) < 0.11);
  assert.match(canUse(run, 'canh_kim')!, /Đã dùng/);
  assert.match(canUse(run, 'van_kiem')!, /Chưa học/);
  act({ do: 'chieu', id: 'thuong' });
  assert.throws(() => act({ do: 'chieu', id: 'thuong' }), /Đã dùng/);
  act({ do: 'het_luot' });
  assert.equal(b.round, 2);
  assert.match(canUse(run, 'canh_kim')!, /nghỉ 1 hiệp/);
  act({ do: 'het_luot' });
  assert.equal(canUse(run, 'canh_kim'), undefined);
  p.mp = 1;
  assert.match(canUse(run, 'canh_kim')!, /linh lực/);
  assert.equal(canUse(run, 'thuong'), undefined);
});

test('điều tức: hồi 35% linh lực, giảm 40% đòn tới, chỉ khi chưa ra chiêu', () => {
  const one = arena({ foe: { k: 2 } }), two = arena({ foe: { k: 2 } });
  one.p.mp = 2;
  const regen = one.p.regen;
  one.act({ do: 'dieu_tuc' });
  two.act({ do: 'het_luot' });
  assert.ok(Math.abs(one.p.mp - Math.min(one.p.maxMp, 2 + one.p.maxMp * 0.35 + regen)) < 0.3);
  const lost = (x: typeof one) => x.p.maxHp - x.p.hp;
  assert.ok(lost(one) > 0 && lost(one) < lost(two) * 0.75, `${lost(one)} ${lost(two)}`);
  one.act({ do: 'chieu', id: 'thuong' });
  assert.throws(() => one.act({ do: 'dieu_tuc' }), /Đã ra chiêu/);
});

test('khiên đỡ trước máu; Thể Tu còn khiên thì phản đòn', () => {
  const { b, p, f, act } = arena({ run: mkRun('k', 'the'), foe: { k: 1 } });
  act({ do: 'chieu', id: 'kim_chung' });
  const sh = p.shield, hp = p.hp, fhp = f.hp;
  assert.ok(sh > 0);
  act({ do: 'het_luot' });
  assert.ok(p.shield < sh);
  assert.ok(p.hp === hp || p.shield === 0);
  assert.ok(f.hp < fhp, 'phải bị dội lại');
  assert.ok(b.beats.some((x) => x.t === 'khien' && (x.v ?? 0) < 0));
});

test('hút máu, trả máu', () => {
  const { p, f, act } = arena({ run: mkRun('h', 'huyet', 3, 1), foe: { k: 3 } });
  f.atk = 0.1;
  p.hp = Math.round(p.maxHp / 2);
  const before = p.hp;
  act({ do: 'chieu', id: 'huyet_nguyet' });
  assert.ok(p.hp > before - Math.round(p.maxHp * 0.1), 'phải hút lại được');
  assert.ok(f.states.some((s) => s.id === 'chay_mau'));
  p.hp = 2;
  assert.throws(() => act({ do: 'chieu', id: 'huyet_sat' }), /khí huyết/);
});

const put = (u: Unit, id: StateId, turns = 1, v = 0) => u.states.push({ id, turns, v });
test('trạng thái: độc, choáng, câm, hoảng sợ, phá giáp, cuồng, chậm, hồi, phân thân, mê', () => {
  let a = arena({ foe: { k: 3 } });
  put(a.f, 'doc', 2, 10); put(a.p, 'hoi', 2, 5);
  a.f.atk = 0.1; a.p.hp -= 50;
  const hp = a.f.hp, mine = a.p.hp;
  a.act({ do: 'het_luot' });
  assert.equal(a.f.hp, hp - 10);
  assert.ok(a.p.hp >= mine + 3 && a.p.hp <= mine + 5);
  a.act({ do: 'het_luot' });
  assert.equal(a.f.hp, hp - 20);
  a.act({ do: 'het_luot' });
  assert.equal(a.f.hp, hp - 20, 'hết độc');

  a = arena(); put(a.f, 'choang');
  const full = a.p.hp;
  assert.equal(intentView(a.run, a.f, W), undefined);
  a.act({ do: 'het_luot' });
  assert.equal(a.p.hp, full, 'địch choáng thì mất lượt');
  a.act({ do: 'het_luot' });
  assert.ok(a.p.hp < full);

  a = arena(); put(a.p, 'cam', 2);
  assert.match(canUse(a.run, 'ngu_kiem')!, /câm lặng/);
  assert.equal(canUse(a.run, 'thuong'), undefined);

  a = arena();
  const base = estimate(a.run, a.p, 'thuong', a.f).v;
  put(a.p, 'so', 2, 30);
  assert.ok(estimate(a.run, a.p, 'thuong', a.f).v < base * 0.75);
  a.p.states = []; put(a.p, 'cuong', 2, 30);
  assert.ok(estimate(a.run, a.p, 'thuong', a.f).v > base * 1.25);
  a.p.states = []; put(a.f, 'pha_giap', 2, 50);
  assert.ok(estimate(a.run, a.p, 'thuong', a.f).v > base);

  a = arena(); put(a.p, 'cham', 2);
  a.act({ do: 'het_luot' });
  assert.deepEqual(a.b.acted, [a.f.key], 'bị chậm thì địch đi trước');
  assert.deepEqual(order(a.run), [a.f.key, 'ta']);

  a = arena(); a.p.states.push({ id: 'phan_than', turns: 1, v: 0 });
  a.act({ do: 'het_luot' });
  assert.equal(a.p.hp, a.p.maxHp);
  assert.ok(!a.p.states.length && a.b.beats.some((x) => x.t === 'ne'));

  let skip = 0;
  for (let i = 0; i < 200; i++) {
    a = arena({ run: mkRun(`me${i}`) }); put(a.f, 'me');
    a.act({ do: 'het_luot' });
    if (a.p.hp === a.p.maxHp) skip++;
  }
  assert.ok(skip > 100 && skip < 190, `${skip}`);
});

test('choáng người chơi: mất trọn lượt, trận vẫn đi tiếp; không choáng liền hai hiệp', () => {
  const { run, ctx, b, p, f, act } = arena({ run: mkRun('c', 'phu'), foe: { k: 1 } });
  f.skills = ['y_kinh_loi']; f.cd = {};
  put(p, 'choang', 1);
  act({ do: 'het_luot' });
  assert.equal(b.round, 2);
  assert.ok(!p.states.some((s) => s.id === 'choang'));
  // Mọi lần gieo đều trúng: vẫn không được choáng liền, và có lúc choáng lại.
  ctx.rng.chance = (x) => x >= 0.2;
  let worst = 0, stunned = 0;
  for (let i = 0; i < 8; i++) {
    const r = b.round;
    p.hp = p.maxHp; f.hp = f.maxHp; f.mp = 99; f.cd = {}; f.intent = { skill: 'y_kinh_loi', target: 'ta' };
    battleAct(ctx, { do: 'het_luot' });
    worst = Math.max(worst, b.round - r);
    if (b.round - r > 1) stunned++;
  }
  assert.equal(run.battle!.end, undefined);
  assert.ok(stunned >= 2 && stunned <= 5, `choáng ${stunned}`);
  assert.ok(worst <= 2, `mất ${worst} hiệp liền`);
  assert.ok(b.beats.some((x) => /giữ vững tâm thần/.test(x.text)));
});

test('nhanh hơn 1,5 lần thì địch ra tay trước', () => {
  const run = mkRun(), ctx = ctxOf(run), list = foes(ctx, { n: 2 });
  for (const f of list) f.skills = [];
  list[0].speed = 99; list[1].speed = 1;
  startBattle(ctx, { cause: { by: 'san' }, foes: list });
  assert.deepEqual(run.battle!.acted, ['d1']);
  assert.deepEqual(order(run), ['d1', 'ta', 'd2']);
});

test('đốt thọ: ba lần, công ×1,5, hồi đầy linh lực, trừ khi trận đóng', () => {
  const { run, p, f, act, b } = arena({ foe: { k: 0.2 } });
  const base = estimate(run, p, 'thuong', f).v, life = lifespan(run.player);
  let paid = 0;
  for (let i = 0; i < 3; i++) {
    const cost = burnCost(run);
    assert.equal(cost, Math.max(1, Math.round(REALMS[2].life * 0.012 * (i + 1))));
    paid += cost;
    p.mp = 0;
    act({ do: 'dot_tho' });
    assert.equal(p.mp, p.maxMp);
  }
  assert.throws(() => act({ do: 'dot_tho' }), /ba lần/);
  assert.ok(estimate(run, p, 'thuong', f).v > base * 3);
  assert.equal(lifespan(run.player), life);
  act({ do: 'nhanh' });
  assert.equal(b.end, 'thang');
  act({ do: 'dong' });
  assert.equal(lifespan(run.player), life - paid);
  const old = mkRun();
  old.year += REALMS[2].life - 14;
  const x = arena({ run: old });
  assert.throws(() => x.act({ do: 'dot_tho' }), /không đủ/);
});

test('uy áp: yếu hơn thì đòn nhẹ, hơn hai cảnh giới thì dọa chạy', () => {
  const up = arena({ foe: { realm: 4 } }), same = arena();
  assert.ok(Math.abs(up.b.uy - 2) < 1e-9);
  up.f.def = same.f.def = 0;
  assert.ok(Math.abs(estimate(up.run, up.p, 'thuong', up.f).v / estimate(same.run, same.p, 'thuong', same.f).v - 0.64) < 0.02);
  assert.deepEqual(intentView(up.run, up.f, W), { known: false });
  const seen = intentView(same.run, same.f, W)!;
  assert.ok(seen.known && seen.name && seen.dmg! > 0);
  assert.throws(() => up.act({ do: 'uy_ap' }), /Cảnh giới/);
  const low = arena({ run: mkRun('u', 'kiem', 3), foe: { realm: 1, n: 3 } });
  assert.ok(canUy(low.run));
  low.act({ do: 'uy_ap' });
  assert.equal(low.b.end, 'thang');
  assert.ok(low.b.units.slice(1).every((u) => u.fled));
  assert.equal(low.b.spoils!.stones, 0);
});

test('thoát thân: tỉ lệ đúng công thức, hỏng thì mất lượt; noFlee thì không', () => {
  const { run, f } = arena();
  assert.ok(Math.abs(fleeChance(run) - 0.45) < 1e-9);
  f.hp = 1;
  assert.ok(Math.abs(fleeChance(run) - 0.55) < 1e-9);
  assert.ok(Math.abs(fleeChance(arena({ foe: { realm: 3 } }).run) - 0.35) < 1e-9);
  let ok = 0;
  for (let i = 0; i < 400; i++) {
    const a = arena({ run: mkRun(`f${i}`) });
    a.act({ do: 'thoat' });
    if (a.b.end === 'thoat') ok++;
    else assert.ok(a.b.round === 2 || a.b.end);
  }
  assert.ok(ok > 150 && ok < 210, `${ok}`);
  const no = arena({ opts: { noFlee: true } });
  assert.throws(() => no.act({ do: 'thoat' }), /đường thoát/);
});

test('hết 30 hiệp thì hoà', () => {
  const { b, f, act, run } = arena({ foe: { k: 3 } });
  f.atk = 0.1;
  for (let i = 0; i < 30; i++) act({ do: 'het_luot' });
  assert.equal(b.end, 'hoa');
  act({ do: 'dong' });
  assert.equal(run.battle, undefined);
});

test('thua sinh tử: khoảng 35% giữ mạng; luận bàn không chết', () => {
  let live = 0;
  for (let i = 0; i < 400; i++) {
    const a = arena({ run: mkRun(`t${i}`) });
    a.run.player.stones = 100;
    a.p.hp = 1; a.f.atk = 9999;
    while (!a.b.end) a.act({ do: 'het_luot' });
    assert.equal(a.b.end, 'thua');
    a.act({ do: 'dong' });
    if (!a.run.dead) { live++; assert.equal(a.run.player.injury, 92); assert.equal(a.run.player.stones, 60); }
  }
  assert.ok(live > 110 && live < 170, `${live}`);
  const s = arena({ opts: { lethal: false } });
  s.p.hp = 1; s.f.atk = 9999;
  while (!s.b.end) s.act({ do: 'het_luot' });
  s.act({ do: 'dong' });
  assert.ok(!s.run.dead && s.run.player.injury === 35);
});

test('thắng: thương thế, linh thạch, tu vi, vật phẩm áp đúng một lần', () => {
  const { run, p, f, b, act } = arena();
  f.hp = 1;
  p.hp = Math.round(p.maxHp * 0.6);
  while (!b.end) act({ do: 'chieu', id: 'thuong' });
  assert.throws(() => act({ do: 'chieu', id: 'thuong' }), /kết thúc/);
  const { stones, exp } = run.player.stones >= 0 ? { stones: run.player.stones, exp: run.player.progress } : { stones: 0, exp: 0 };
  act({ do: 'dong' });
  assert.equal(run.player.stones, stones + b.spoils!.stones);
  assert.ok(Math.abs(run.player.progress - exp - b.spoils!.exp) < 1e-9 && b.spoils!.stones > 0);
  for (const [id, n] of b.spoils!.items) assert.equal(run.player.bag[id], n);
  assert.equal(run.player.injury, 30);
  assert.throws(() => act({ do: 'dong' }), /Không ở trong trận/);
});

test('vật phẩm trong trận: một món mỗi hiệp, đúng công dụng', () => {
  const run = mkRun();
  Object.assign(run.player.bag, { 'hoi.2': 2, hoi: 1, 'bua.2': 1, tinh: 1, thao: 1, khoang: 3 });
  const { b, p, f, act } = arena({ run, foe: { k: 3 } });
  f.atk = 0.1;
  assert.deepEqual(battleItems(run).map((x) => x.id).sort(), ['bua.2', 'hoi', 'hoi.2', 'thao', 'tinh']);
  p.hp = 10;
  act({ do: 'vat', id: 'hoi.2' });
  assert.equal(p.hp, 10 + Math.round(p.maxHp * 0.4));
  assert.equal(run.player.bag['hoi.2'], 1);
  assert.throws(() => act({ do: 'vat', id: 'bua.2' }), /một vật/);
  act({ do: 'het_luot' });
  // Phẩm thấp ở cảnh giới cao: dược lực chỉ còn ba phần mười.
  p.hp = 10;
  act({ do: 'vat', id: 'hoi' });
  assert.equal(p.hp, 10 + Math.round(p.maxHp * 0.12));
  act({ do: 'het_luot' });
  act({ do: 'vat', id: 'bua.2' });
  assert.equal(p.shield, Math.round(p.maxHp * 0.3));
  act({ do: 'het_luot' });
  put(p, 'cam', 3); put(p, 'me', 3); put(p, 'doc', 3, 1);
  act({ do: 'vat', id: 'tinh' });
  assert.deepEqual(p.states.map((s) => s.id), ['doc']);
  assert.throws(() => act({ do: 'vat', id: 'khoang' }), /một vật|không dùng được/);
  assert.equal(b.end, undefined);
});

const game = (seed: string, o: { events?: EventDef[]; path?: (typeof PATH_IDS)[number]; store?: Store; realm?: number } = {}) => {
  const g = new Game({ store: o.store ?? new Mem(), world: W, events: o.events, items: ITEMS });
  g.newRun({ seed, name: 'Thử', gender: 'nam' }, (r) => { Object.assign(r.player, { realm: o.realm ?? 2, stones: 20, bag: {} }); r.place = 'x'; teach(r, o.path ?? 'kiem'); });
  return g;
};

test('đang giao chiến thì mọi việc khác bị chặn', () => {
  const g = game('chan');
  assert.equal(g.battle({ do: 'may' }), false);
  assert.ok(g.hunt(), g.message);
  assert.ok(Math.abs(g.run!.year - 1000.1) < 1e-9);
  const before = g.exportSave();
  for (const f of [() => g.hunt(), () => g.cultivate(1), () => g.rest(1), () => g.explore(), () => g.travel('y'), () => g.choose(0), () => g.useItem('hoi'), () => g.breakthrough(), () => g.spar('a')]) {
    assert.equal(f(), false);
    assert.equal(g.exportSave(), before);
  }
  assert.equal(g.huntBlock(), 'Đang giao chiến.');
  assert.equal(g.battle({ do: 'dong' }), false);
});

test('tải lại sau từng thao tác cho kết quả y hệt; beats có chỉ số tuyệt đối', () => {
  for (let i = 0; i < 12; i++) {
    const play = (reload: boolean) => {
      const store = new Mem(), path = PATH_IDS[i % 8];
      let g = game(`tl${i}`, { store, path, realm: 1 + (i % 4) });
      g.run!.player.bag = { hoi: 2, bua: 1 };
      const pick = keyed('tl', i);
      g.hunt();
      for (let j = 0; j < 400 && g.run!.battle; j++) {
        if (reload) g = new Game({ store, world: W, items: ITEMS });
        const b = g.run!.battle;
        if (b.end) { g.battle({ do: 'dong' }); break; }
        const p = me(b), roll = pick.next(), id = pick.pick(['thuong', ...p.skills])!;
        if (roll < 0.5 && !canUse(g.run!, id)) g.battle({ do: 'chieu', id });
        else if (roll < 0.55) g.battle({ do: 'dieu_tuc' });
        else if (roll < 0.6) g.battle({ do: 'vat', id: 'hoi' });
        else if (roll < 0.63) g.battle({ do: 'thoat' });
        else if (roll < 0.66) g.battle({ do: 'dot_tho' });
        else if (roll < 0.75) g.battle({ do: 'may' });
        else g.battle({ do: 'het_luot' });
      }
      return g.exportSave();
    };
    assert.equal(play(true), play(false));
  }
  const { run, b, act } = arena({ foe: { k: 4, n: 4 } });
  for (const u of b.units) { u.maxHp = u.hp = 1e7; }
  let total = 0, last = b.base + b.beats.length;
  while (!b.end) { for (const id of ['luu_thuy', 'ngu_kiem', 'thuong']) if (!canUse(run, id)) act({ do: 'chieu', id }); act({ do: 'het_luot' }); total += b.base + b.beats.length - last; last = b.base + b.beats.length; me(b).mp = 30; }
  assert.ok(b.beats.length <= 400 && b.base > 0 && total > 400);
});

test('luận bàn: không chết, hảo cảm, mỗi năm một lần', () => {
  const g = game('luan');
  addNpc(g.run!, { id: 'n', name: 'Lý An', gender: 'nu', age: 30, talent: 1, realm: 2, place: 'x' });
  assert.equal(g.sparBlock('n'), 'Chưa quen người này.');
  assert.equal(g.spar('n'), false);
  g.visit('n');
  assert.equal(g.sparBlock('n'), undefined);
  assert.ok(g.spar('n'), g.message);
  assert.equal(g.run!.battle!.lethal, false);
  assert.equal(g.run!.battle!.units[1].npc, 'n');
  assert.ok(g.battle({ do: 'nhanh' }));
  assert.ok(g.battle({ do: 'dong' }));
  assert.ok(!g.run!.dead && g.run!.npcs.n.affinity >= 2 && g.run!.npcs.n.affinity <= 4);
  assert.match(g.sparBlock('n')!, /Mỗi năm/);
  assert.ok(g.outcome!.text.length);
});

const EV: EventDef[] = [{
  id: 'danh', title: 'Đánh ở {noi}', text: 'a', weight: 1, who: { here: true }, choices: [
    { ...k('Đánh', 'luc 12 thu', 'Thắng rồi. | lt+10 hc+2 sau.sau:1-2', 'Thua rồi. | th+30 lt-5', 'Suýt soát. | lt+3 th+20', 'lt-2') },
    { text: 'bỏ' },
  ],
}, { id: 'sau', title: 'Sau', text: 'b {npc}', weight: 1, chain: true, choices: [{ text: 'ừ' }] }];
test('sự kiện đánh nhau: trả giá lúc vào, nhánh áp đúng một lần khi đóng', () => {
  assert.deepEqual(validateEvents(EV, new Set()), []);
  const seen: Record<string, number> = {};
  for (let i = 0; i < 160; i++) {
    const g = game(`sk${i}`, { events: EV });
    addNpc(g.run!, { id: 'n', name: 'Lý An', gender: 'nu', age: 30, talent: 1, realm: 2, place: 'x' });
    const u = g.unit();
    g.run!.player.stones = 100;
    g.run!.player.stage = 1;
    g.run!.active = { id: 'danh', npc: 'n', from: 'y' };
    assert.ok(g.choose(0), g.message);
    assert.equal(g.run!.active, undefined);
    assert.equal(g.outcome, undefined, 'chưa có kết quả thì chưa kể');
    assert.equal(g.run!.player.stones, 100 - 2 * u);
    assert.ok(g.run!.npcs.n.known, 'gặp mặt thì biết');
    assert.deepEqual(g.run!.battle!.cause, { by: 'su_kien', event: 'danh', choice: 0, npc: 'n', from: 'y' });
    const mode = i % 3;
    if (mode === 1) for (let j = 0; j < 8 && !g.run!.battle!.end; j++) g.battle({ do: 'thoat' });
    if (mode === 2) me(g.run!.battle!).hp = Math.ceil(me(g.run!.battle!).maxHp * 0.3);
    if (!g.run!.battle!.end) g.battle({ do: 'nhanh' });
    const b: BattleState = g.run!.battle!, hp = me(b).hp / me(b).maxHp;
    const hurt = Math.round((1 - hp) * 75);
    assert.ok(g.battle({ do: 'dong' }));
    const p = g.run!.player, key = g.run!.dead ? 'chết' : g.outcome!.result!;
    seen[`${b.end}:${key}`] = (seen[`${b.end}:${key}`] ?? 0) + 1;
    if (g.run!.dead) { assert.equal(b.end, 'thua'); continue; }
    assert.equal(key, b.end === 'thang' ? (hp < 0.35 ? 'partial' : 'success') : 'failure');
    const said = { thang: key === 'partial' ? 'Suýt soát.' : 'Thắng rồi.', thoat: 'Ngươi rút được khỏi vòng chiến, việc đành bỏ dở.', hoa: 'Đánh mãi không phân thắng bại, hai bên cùng lui.', thua: 'Ngươi ngã xuống, đối phương tưởng ngươi đã chết. Rất lâu sau ngươi mới lết dậy được.' };
    assert.deepEqual(g.outcome!.text, [said[b.end!]], 'một câu kể, đúng trận');
    assert.equal(g.outcome!.title, 'Đánh ở X');
    assert.equal(g.outcome!.changes[0], `Linh thạch -${2 * u}`, 'kể cả giá lúc vào');
    const after = 100 - 2 * u, add = { success: 10, partial: 3, failure: -5 }[key]! * u;
    assert.equal(p.stones, b.end === 'thua' ? after - Math.floor(after * 0.4) : Math.max(0, after + add), 'thua không mất linh thạch hai lần');
    assert.equal(p.injury, b.end === 'thua' ? 92 : hurt, 'không cộng thương thế hai lần');
    assert.equal(g.run!.later?.length ?? 0, key === 'success' ? 1 : 0);
    if (key === 'success') { assert.equal(g.run!.later![0].npc, 'n'); assert.equal(g.run!.later![0].place, 'y'); assert.equal(g.run!.npcs.n.affinity, 2); }
    assert.equal(g.battle({ do: 'dong' }), false);
  }
  console.log('sự kiện đánh:', JSON.stringify(seen));
  for (const key of ['thang:success', 'thang:partial', 'thoat:failure', 'thua:failure', 'thua:chết']) assert.ok(seen[key], key);
});

test('thoát, hoà, thua trong trận sự kiện: chỉ áp phần hợp với trận', () => {
  const list: EventDef[] = [{
    id: 'danh', title: 'Đánh', text: 'a', weight: 1, who: { here: true }, choices: [
      { ...k('Đánh', 'luc 12 thu', 'Thắng. | co.duoc sau.sau:1-2', 'Bại. | lt+5 hc+3 tv+0.1 vat.thao+1 tm-2 can+1 th+30 nghe+1 hiem.tho:1 co.duoc sau.sau:1-2 co.hong sau.xau:1-2 nam+0.1') },
      { ...k('Đánh', 'luc 12 thu tha', 'Thắng.', 'Bại. | lt-5 hc-3 tv-0.1 tm+2 th+30') },
    ],
  }, ...['sau', 'xau'].map((id): EventDef => ({ id, title: 'S', text: 'b', weight: 1, chain: true, choices: [{ text: 'ừ' }] }))];
  const play = (choice: number, end: BattleEnd) => {
    for (let i = 0; ; i++) {
      const g = game(`kq${i}`, { events: list });
      addNpc(g.run!, { id: 'n', name: 'Lý An', gender: 'nu', age: 30, talent: 1, realm: 2, place: 'x' });
      Object.assign(g.run!.player, { stones: 1000, progress: 0.5 });
      g.run!.active = { id: 'danh', npc: 'n' };
      assert.ok(g.choose(choice), g.message);
      g.run!.battle!.end = end;
      assert.ok(g.battle({ do: 'dong' }));
      if (!g.run!.dead) return { r: g.run!, p: g.run!.player, o: g.outcome!, n: g.run!.npcs.n, u: g.unit() };
    }
  };
  for (const end of ['thoat', 'hoa'] as const) {
    let x = play(0, end);
    assert.equal(x.o.text.length, 1);
    assert.doesNotMatch(x.o.text[0], /Bại/);
    assert.deepEqual([x.p.stones, x.n.affinity, x.p.progress, x.p.injury, x.p.demon, x.p.bag.thao], [1000, 0, 0.5, 0, 0, undefined]);
    assert.deepEqual([x.r.flags.duoc, x.r.flags.hong, x.r.later!.map((l) => l.id)], [undefined, true, ['xau']]);
    assert.ok(Math.abs(x.r.year - 1000.1) < 1e-9);
    x = play(1, end);
    assert.deepEqual([x.p.stones, x.n.affinity, x.p.progress, x.p.injury, x.p.demon], [1000 - 5 * x.u, -3, 0.4, 0, 2]);
  }
  const lost = play(0, 'thua');
  assert.equal(lost.o.text.length, 1);
  assert.match(lost.o.text[0], /lết dậy/);
  assert.deepEqual([lost.p.stones, lost.n.affinity, lost.p.bag.thao], [600, 0, undefined]); // chỉ mất 40%, không kèm thưởng vô cớ
  const spared = play(1, 'thua');
  assert.deepEqual(spared.o.text, ['Bại.']);
  assert.equal(spared.p.stones, 1000 - 5 * spared.u);
  assert.equal(spared.p.injury, 35);
});

test('giá trả lúc vào trận: vật và linh thạch kể lại khi đóng, sống qua tải lại', () => {
  const store = new Mem(), events: EventDef[] = [{ id: 'e', title: 'T', text: 'a', weight: 1, choices: [{ ...k('Đ', 'luc 12 thu', 'Thắng.', 'Bại.', '', 'lt-1 vat.thao-1') }, { text: 'bỏ' }] }];
  let g = game('gia', { events, store });
  g.run!.player.bag = { 'thao.2': 2 };
  g.run!.active = { id: 'e' };
  assert.ok(g.choose(0));
  g = new Game({ store, world: W, events, items: ITEMS });
  g.run!.battle!.end = 'thoat';
  g.battle({ do: 'dong' });
  assert.deepEqual(g.outcome!.items, [['thao.2', -1]]);
  assert.deepEqual(g.outcome!.changes, [`Linh thạch -${g.unit()}`]);
});

const wildWorld = (danger: number, kind = 'rung') => new World({ ...W.def, places: [{ ...W.place('x'), danger, kind }, W.place('y')] });
test('cỡ địch hoang: đúng khoảng theo nơi hiểm, lời báo khớp trận', () => {
  // [cảnh giới, hiểm] → khoảng khi săn, lời báo.
  const want: [number, number, number, number, RegExp][] = [
    [0, 1, 0, 0, /ngang sức$/], [0, 2, 1, 1, /, quá sức$/], [0, 5, 1, 1, /, quá sức$/], [1, 1, 0, 1, /ngang sức$/], [1, 2, 1, 2, /có con quá sức$/], [3, 1, 2, 2, /dưới sức$/], [4, 5, 4, 5, /có con quá sức$/],
    [5, 1, 3, 3, /dưới sức$/], [5, 5, 5, 5, /ngang sức$/], [6, 2, 4, 4, /dưới sức$/], [6, 3, 5, 5, /dưới sức$/], [7, 4, 6, 7, /ngang sức$/], [9, 4, 8, 9, /ngang sức$/], [9, 5, 9, 9, /ngang sức$/],
  ];
  for (const [r, danger, lo, hi, text] of want) {
    const world = wildWorld(danger), seen = new Set<number>();
    for (let i = 0; i < 40; i++) {
      const run = mkRun(`hd${i}`, 'kiem', r, 0), ctx = { ...ctxOf(run), world };
      startHunt(ctx);
      seen.add(run.battle!.units[1].realm);
      assert.equal(canUy(run), r >= 5 && danger <= 2 && !run.battle!.end);
    }
    assert.deepEqual([...seen].sort(), lo === hi ? [lo] : [lo, hi], `R${r} hiểm ${danger}`);
    assert.match(huntHint(mkRun('h', 'kiem', r, 0), world), text);
    const amb = mkRun('a', 'kiem', r, 0);
    startAmbush({ ...ctxOf(amb), world });
    if (danger < 4) assert.ok(amb.battle!.units[1].realm <= r);
  }
  const lair = new Set<number>();
  for (let i = 0; i < 60; i++) { const run = mkRun(`l${i}`); startHunt({ ...ctxOf(run), world: wildWorld(3, 'hang') }); lair.add(run.battle!.units.length - 1); }
  assert.deepEqual([...lair].sort(), [2, 3, 4]);
});

test('không săn, không luận bàn được khi nơi hiền hoặc thương quá nặng', () => {
  const run = mkRun();
  assert.equal(huntBlock(run, W), undefined);
  run.player.injury = 79.9;
  assert.equal(huntBlock(run, W), undefined);
  run.player.injury = 80;
  assert.match(huntBlock(run, W)!, /Thương thế/);
  run.player.injury = 0;
  assert.match(huntBlock(run, wildWorld(0))!, /không có yêu thú/);
  assert.match(huntBlock(run, wildWorld(3, 'thon'))!, /không có yêu thú/);
  const n = addNpc(run, { id: 'n', name: 'Lý An', gender: 'nu', age: 30, talent: 1, realm: 2, place: 'x' });
  n.known = { year: 1000, realm: 2, stage: 0, place: 'x', dead: false, via: 'gap' };
  run.player.injury = 59;
  assert.equal(sparBlock(run, 'n'), undefined);
  run.player.injury = 60;
  assert.match(sparBlock(run, 'n')!, /Thương thế/);
});

test('phần thưởng: linh thạch, tu vi đúng công thức; kẻ kém, chặn đường, uy áp', () => {
  const win = (realm: number, n: number, by: 'san' | 'duong' | 'su_kien' = 'san') => {
    const a = arena({ run: mkRun('w', 'kiem', 4, 1), foe: { realm, n }, opts: { cause: by === 'su_kien' ? { by, event: 'e', choice: 0 } : { by } } });
    for (const u of a.b.units.slice(1)) { u.hp = 1; u.def = 0; put(u, 'doc', 1, 9); }
    a.act({ do: 'het_luot' });
    assert.equal(a.b.end, 'thang');
    return { ...a, s: a.b.spoils! };
  };
  const near = (x: number, y: number) => assert.ok(Math.abs(x - y) < 1e-9, `${x} ${y}`);
  const one = win(4, 1);
  let s = one.s;
  near(s.exp, 0.0095);
  const u = unitOf(4);
  assert.ok(s.stones >= 4 * u && s.stones <= 7 * u, `${s.stones}`);
  near(win(4, 3).s.exp, Math.round(3 * 0.0095 * 3 ** -0.35 * 1e4) / 1e4);
  s = win(3, 1).s;
  near(s.exp, 0.0014);
  assert.ok(s.stones >= Math.floor(4 * unitOf(3) * LOW_LOOT) && s.stones <= Math.ceil(7 * unitOf(3) * LOW_LOOT), 'linh thạch theo cỡ kẻ địch, kẻ kém cảnh giới rơi rất ít');
  near(win(2, 1).s.exp, 0);
  near(win(5, 1).s.exp, 0.0152);
  near(win(3, 1, 'duong').s.exp, 0);
  near(win(4, 1, 'duong').s.exp, 0.0095);
  assert.deepEqual(win(4, 1, 'su_kien').s, { stones: 0, exp: 0.02, items: [] });
  // Uy áp: không được gì, không ghi dòng tu vi.
  const low = arena({ run: mkRun('u', 'kiem', 4), foe: { realm: 2, n: 2 } });
  low.act({ do: 'uy_ap' });
  low.act({ do: 'dong' });
  assert.deepEqual([low.ctx.outcome!.changes, low.ctx.outcome!.items, low.run.player.stones], [[], [], 20]);
  const x = win(4, 1);
  x.act({ do: 'dong' });
  assert.ok(x.ctx.outcome!.changes.includes('Tu vi +1%'), 'làm tròn một chữ số lẻ');
  const y = win(4, 2);
  y.act({ do: 'dong' });
  assert.ok(y.ctx.outcome!.changes.includes('Tu vi +1,5%'), y.ctx.outcome!.changes.join());
});

test('luận bàn: chỉ học từ người ngang trở lên, có trần mỗi nhịp, không linh thạch', () => {
  const run = mkRun('lb', 'kiem', 6, 1);
  const spar = (realm: number) => {
    const ctx = ctxOf(run);
    const n = addNpc(run, { id: `n${Object.keys(run.npcs).length}`, name: 'Lý An', gender: 'nu', age: 30, talent: 1, realm, place: 'x' });
    startSpar(ctx, n.id);
    const b = run.battle!, before = run.player.stones, exp = run.player.progress;
    put(b.units[1], 'doc', 9, 1e9);
    me(b).maxHp = me(b).hp = 1e9;
    while (!b.end) battleAct(ctx, { do: 'het_luot' });
    assert.equal(b.end, 'thang');
    battleAct(ctx, { do: 'dong' });
    assert.equal(run.player.stones, before);
    return Math.round((run.player.progress - exp) * 1e4) / 1e4;
  };
  assert.equal(spar(5), 0);
  assert.equal(spar(4), 0);
  assert.equal(spar(6), 0.01);
  assert.equal(spar(7), 0.01, 'chạm trần');
  assert.equal(spar(6), 0);
  run.year += REALMS[6].turn;
  assert.equal(spar(7), 0.015);
  // Hảo cảm luận bàn có trần mỗi kỳ.
  const ctx = ctxOf(run);
  run.npcs.n0.affinity = 0;
  for (let i = 0; i < 6; i++) { startSpar(ctx, 'n0'); run.battle!.end = 'hoa'; battleAct(ctx, { do: 'dong' }); }
  assert.equal(run.npcs.n0.affinity, 8);
  assert.deepEqual([huntYears(0), huntYears(2), huntYears(9)].map((x) => Math.round(x * 1e3) / 1e3), [0.025, 0.1, 8]);
  assert.deepEqual([sparYears(0), sparYears(2), sparYears(9)], [0.02, 0.02, 1.6]);
});

test('địch ra đúng chiêu đã lộ; thiếu linh lực, đang nghỉ, bị câm thì chỉ đánh thường', () => {
  let cast = 0;
  for (let i = 0; i < 60; i++) {
    const a = arena({ run: mkRun(`y${i}`, 'kiem', 3), foe: { realm: 3, n: 2, beast: ['lang_vuong', 'bang_hung', 'thuy_te', 'liet_su'][i % 4] }, tame: false });
    for (let j = 0; j < 4 && !a.b.end; j++) {
      const plan = a.b.units.slice(1).filter((f) => f.intent && !a.b.acted.includes(f.key)).map((f) => [f.key, f.intent!.skill]), at = a.b.base + a.b.beats.length;
      a.p.hp = a.p.maxHp = 1e6;
      a.act({ do: 'het_luot' });
      const list = a.b.beats.slice(at - a.b.base).filter((x) => x.t === 'chieu');
      for (const [key, skill] of plan) { assert.equal(list.find((x) => x.who === key)!.skill, skill); if (skill !== 'thuong') cast++; }
    }
  }
  assert.ok(cast > 100, `${cast}`);
  const plain = (set: (f: Unit) => void) => {
    const a = arena({ foe: { k: 1 } });
    a.f.skills = ['y_vo']; a.f.mp = 99; a.f.intent = { skill: 'y_vo', target: 'ta' };
    set(a.f);
    a.act({ do: 'het_luot' });
    return a.b.beats.find((x) => x.t === 'chieu')!.skill;
  };
  assert.equal(plain(() => {}), 'y_vo');
  assert.equal(plain((f) => { f.mp = 2; }), 'thuong');
  assert.equal(plain((f) => { f.cd.y_vo = 2; }), 'thuong');
  assert.equal(plain((f) => put(f, 'cam', 2)), 'thuong');
  for (let i = 0; i < 40; i++) {
    const a = arena({ run: mkRun(`i${i}`) });
    a.f.skills = ['y_vo']; a.f.mp = 0; a.f.regen = 0;
    a.act({ do: 'het_luot' });
    assert.equal(a.f.intent!.skill, 'thuong', 'không định chiêu không đủ linh lực');
  }
});

test('máu vào trận theo thương thế, trần khiên 60%, bạo kích ×1,6, khí vận, hệ số độ khó', () => {
  const run = mkRun();
  for (const [inj, part] of [[0, 1], [40, 0.6], [95, 0.1]]) { run.player.injury = inj; const u = playerUnit(run); assert.equal(u.hp, Math.round(u.maxHp * part)); }
  const sh = arena({ run: mkRun('k', 'the', 4), foe: { k: 3 } });
  for (let i = 0; i < 4; i++) { sh.p.mp = 99; sh.p.cd = {}; sh.b.used = []; sh.act({ do: 'chieu', id: 'kim_than' }); }
  assert.equal(sh.p.shield, Math.round(sh.p.maxHp * 0.6));
  const hit = (crit: number) => { const a = arena({ foe: { k: 3 } }); a.f.def = 0; a.p.crit = crit; a.ctx.rng.chance = (x) => x >= 1; a.act({ do: 'chieu', id: 'thuong' }); return a.f.maxHp - a.f.hp; };
  assert.ok(Math.abs(hit(1) / hit(0) - 1.6) < 0.02);
  const lucky = arena();
  lucky.run.player.stats.khi = 20;
  assert.ok(Math.abs(fleeChance(lucky.run) - 0.65) < 1e-9);
  let live = 0;
  for (let i = 0; i < 100; i++) {
    const a = arena({ run: mkRun(`kv${i}`) });
    a.run.player.stats.khi = 40; a.b.end = 'thua';
    a.act({ do: 'dong' });
    if (!a.run.dead) live++;
  }
  assert.ok(live > 85, `${live}`);
  const hp = [10, 12, 14].map((d) => { const g = game('hs', { events: [{ id: 'e', title: 'T', text: 'a', weight: 1, choices: [{ ...k('Đ', `luc ${d} thu hac_lang`, 'a', 'b') }] }] }); g.run!.active = { id: 'e' }; g.choose(0); return g.run!.battle!.units[1].maxHp; });
  assert.ok(Math.abs(hp[0] / hp[1] - 0.75 / 0.95) < 0.01 && Math.abs(hp[2] / hp[1] - 1.15 / 0.95) < 0.01, `${hp}`);
  const say = (check: string) => fightPreview(mkRun(), k('Đ', check, 'a', 'b'), W);
  assert.deepEqual(['luc 10 thu', 'luc 12 thu', 'luc 12 cuop', 'luc 10 cuop', 'luc 13 thu x4'].map((x) => say(x).split(', ')[1]), ['dưới sức', 'ngang sức', 'hơi quá sức', 'ngang sức', 'quá sức']);
});

test('đòn và trạng thái: xuyên thủ, sàn 15%, đè cảnh giới, tự hồi, tự dựng khiên, mê, né, phản đòn', () => {
  const a = arena({ run: mkRun('x', 'kiem', 4, 1), foe: { k: 1 } });
  a.f.def = a.p.atk * 100;
  a.p.power = {};
  const raw = (id: string) => estimate(a.run, a.p, id, a.f).v / (a.p.atk * SKILLS[id].mult * (SKILLS[id].hits ?? 1));
  assert.ok(Math.abs(raw('ngu_kiem') - 0.15) < 0.01, 'sàn');
  a.f.def = a.p.atk;
  assert.ok(Math.abs(raw('ngu_kiem') * SKILLS.ngu_kiem.mult - (SKILLS.ngu_kiem.mult - 0.5)) < 0.01 && Math.abs(raw('canh_kim') * SKILLS.canh_kim.mult - (SKILLS.canh_kim.mult - 0.2)) < 0.01, 'xuyên');
  const up = arena({ run: mkRun('x', 'kiem', 2, 1), foe: { realm: 4 } });
  up.p.def = 0;
  assert.ok(Math.abs(estimate(up.run, up.f, 'thuong').v / up.f.atk - 1.3) < 0.01);
  const see = (than: number, realm: number) => { const s = arena({ foe: { realm } }); s.run.player.stats.than = than; return intentView(s.run, s.f, W)!.dmg; };
  assert.deepEqual([see(8, 2) === undefined, see(9, 2)! > 0, see(11, 3) === undefined, see(12, 3)! > 0], [true, true, true, true]);
  const self = (path: 'the' | 'dan', id: string) => { const s = arena({ run: mkRun('x', path, 3, 1), foe: { k: 3 } }); s.p.hp = 100; s.act({ do: 'chieu', id }); return s.p; };
  assert.equal(self('the', 'ba_son').shield, Math.round(playerUnit(mkRun('x', 'the', 3, 1)).maxHp * 0.25));
  const dan = self('dan', 'phap_luan');
  assert.equal(dan.hp, 100 + Math.round(dan.maxHp * 0.12));
  // Mê: người chơi đánh trượt, địch đánh nhầm đồng bọn.
  const lost = arena(); put(lost.p, 'me', 2);
  lost.ctx.rng.chance = () => true;
  lost.act({ do: 'chieu', id: 'thuong' });
  assert.equal(lost.f.hp, lost.f.maxHp);
  const mad = arena({ foe: { n: 2 } }); put(mad.f, 'me', 1);
  mad.ctx.rng.next = () => 0.4;
  mad.act({ do: 'het_luot' });
  assert.ok(mad.b.units[2].hp < mad.b.units[2].maxHp);
  // Né: ngưỡng theo lối, bị chậm thì không né.
  const miss = (path: 'anh' | 'kiem', roll: number, slow = false) => {
    const s = arena({ run: mkRun('x', path) });
    if (slow) put(s.p, 'cham', 3);
    s.b.acted = []; s.ctx.rng.next = () => roll;
    s.act({ do: 'het_luot' });
    return s.b.beats.some((x) => x.t === 'ne');
  };
  assert.deepEqual([miss('anh', 0.05), miss('kiem', 0.05), miss('kiem', 0.02), miss('anh', 0.01, true)], [true, false, true, false]);
  // Dính trạng thái: theo tỉ lệ, kẻ cao hơn khó dính hơn.
  const stick = (realm: number, roll: number) => { const s = arena({ run: mkRun('x', 'phu', 3, 1), foe: { realm, k: 3 } }); s.ctx.rng.next = () => roll; s.act({ do: 'chieu', id: 'ngu_hanh' }); return s.f.states.some((x) => x.id === 'pha_giap'); };
  assert.deepEqual([stick(3, 0.75), stick(3, 0.85), stick(5, 0.45), stick(5, 0.55)], [true, false, true, false]);
  // Chỉ Thể Tu mới phản đòn.
  const back = (path: 'the' | 'kiem') => { const s = arena({ run: mkRun('x', path) }); s.p.shield = 1e6; s.act({ do: 'het_luot' }); return s.f.hp < s.f.maxHp; };
  assert.deepEqual([back('the'), back('kiem')], [true, false]);
  const calm = arena(), bag = calm.run.player.bag;
  bag.tinh = 1; put(calm.p, 'so', 3, 20);
  calm.act({ do: 'vat', id: 'tinh' });
  assert.deepEqual(calm.p.states, []);
  // Vật rơi: thú rơi linh thảo, linh khoáng; người thỉnh thoảng rơi đan, bùa.
  const drops: Record<string, number> = {};
  let men = 0, books = 0;
  for (let i = 0; i < 200; i++) for (const human of [false, true]) {
    const run = mkRun(`r${i}`), ctx = ctxOf(run), o = { realm: 2, stage: () => 1, k: 1, n: 1, place: W.place('x') };
    startBattle(ctx, { cause: { by: 'san' }, foes: human ? humanFoes(ctx, o) : beastFoes(ctx, o) });
    put(run.battle!.units[1], 'doc', 9, 1e9);
    me(run.battle!).maxHp = me(run.battle!).hp = 1e9;
    while (!run.battle!.end) battleAct(ctx, { do: 'het_luot' });
    for (const [id, n] of run.battle!.spoils!.items) if (!human) drops[id] = (drops[id] ?? 0) + n; else if (id.startsWith('s_')) books += n; else men += n;
  }
  assert.ok(drops['thao.2'] > 55 && drops['thao.2'] < 105 && drops['khoang.2'] > 45 && drops['khoang.2'] < 95 && men > 15 && men < 50 && books > 5 && books < 40, JSON.stringify([drops, men, books]));
  // Sách rơi đúng là chép tay của chiêu kẻ ấy vừa dùng.
  let seen = 0;
  for (let i = 0; i < 300; i++) {
    const run = mkRun(`b${i}`), ctx = ctxOf(run);
    startBattle(ctx, { cause: { by: 'duong' }, foes: humanFoes(ctx, { realm: 2, stage: () => 1, k: 1, n: 2, place: W.place('x') }) });
    const b = run.battle!;
    me(b).maxHp = me(b).hp = 1e9;
    for (let j = 0; j < 3; j++) battleAct(ctx, { do: 'het_luot' });
    for (const f of b.units.slice(1)) put(f, 'doc', 9, 1e9);
    while (!b.end) battleAct(ctx, { do: 'het_luot' });
    for (const [id] of b.spoils!.items) if (id.startsWith('s_')) { seen++; assert.ok(b.units.slice(1).some((f) => id === `s_${f.last}_1`), id); }
  }
  assert.ok(seen > 20, `${seen}`);
});

test('uy áp: hơn một cảnh giới chưa đủ; máy đi săn không doạ con mồi', () => {
  assert.equal(canUy(arena({ run: mkRun('u', 'kiem', 3), foe: { realm: 2 } }).run), false);
  const low = (by: 'san' | 'duong') => arena({ run: mkRun('u', 'kiem', 4), foe: { realm: 2 }, opts: { cause: { by } } }).run;
  assert.equal(autoAct(low('duong')).do, 'uy_ap');
  assert.notEqual(autoAct(low('san')).do, 'uy_ap');
});

test('máu đầy thì không uống đan, máy cũng không', () => {
  const run = mkRun();
  run.player.bag = { hoi: 1, thao: 1 };
  const { act, p } = arena({ run, foe: { k: 3 } });
  assert.throws(() => act({ do: 'vat', id: 'hoi' }), /đang đầy/);
  assert.throws(() => act({ do: 'vat', id: 'thao' }), /đang đầy/);
  assert.deepEqual(run.player.bag, { hoi: 1, thao: 1 });
  p.hp--;
  act({ do: 'vat', id: 'hoi' });
  assert.deepEqual(run.player.bag, { thao: 1 });
  for (let i = 0; i < 100; i++) {
    const r = mkRun(`d${i}`, 'kiem', 2, 0);
    r.player.bag = { hoi: 1 };
    arena({ run: r, foe: { realm: 3, beast: 'lang_vuong', n: 1 + (i % 2) }, tame: false });
    const x = autoAct(r);
    assert.ok(x.do !== 'vat');
  }
  const hurt = arena({ foe: { k: 1.5 } });
  hurt.run.player.bag = { hoi: 1 };
  hurt.p.hp = Math.round(hurt.p.maxHp * 0.3);
  assert.deepEqual(autoAct(hurt.run), { do: 'vat', id: 'hoi' });
});

test('máy dùng Kính Hoa Thủy Nguyệt khi bị ép, lấy đòn thường phá phân thân', () => {
  const a = arena({ run: mkRun('a', 'anh', 3, 1), foe: { k: 1.5 } });
  assert.deepEqual(autoAct(a.run), { do: 'chieu', id: 'kinh_hoa', target: a.f.key });
  const c = arena({ run: mkRun('a', 'kiem', 3, 1), foe: { k: 1 } });
  put(c.f, 'phan_than', 1);
  assert.deepEqual(autoAct(c.run), { do: 'chieu', id: 'thuong', target: c.f.key });
});

test('độc của kẻ yếu không kéo tụt độc đã dồn', () => {
  const { p, f, act } = arena({ foe: { k: 1 } });
  f.skills = ['y_man']; f.mp = 99; f.intent = { skill: 'y_man', target: 'ta' };
  put(p, 'doc', 3, Math.round(f.atk * 3));
  p.maxHp = p.hp = 1e6;
  act({ do: 'het_luot' });
  const st = p.states.find((s) => s.id === 'doc')!;
  assert.equal(st.v, Math.round(f.atk * 3));
  const q = arena({ foe: { k: 1 } });
  q.f.skills = ['y_man']; q.p.maxHp = q.p.hp = 1e6;
  q.ctx.rng.chance = (x) => x >= 0.2;
  for (let i = 0; i < 9; i++) { q.f.mp = 99; q.f.cd = {}; q.f.intent = { skill: 'y_man', target: 'ta' }; q.act({ do: 'het_luot' }); }
  assert.equal(q.p.states.find((s) => s.id === 'doc')!.v, Math.round(q.f.atk * 1.5), 'dồn tới trần');
});

test('thua giữ mạng không làm thương thế nhẹ đi; chết già giữa bế quan thì thôi', () => {
  for (let i = 0; i < 20; i++) {
    const a = arena({ run: mkRun(`nn${i}`) });
    a.run.player.injury = 97.5; a.b.end = 'thua';
    a.act({ do: 'dong' });
    assert.equal(a.run.player.injury, 97.5);
  }
  const run = mkRun('gia', 'kiem', 1, 0), ctx = ctxOf(run);
  run.player.progress = 0.99;
  run.player.born = run.year - REALMS[1].life + 1;
  assert.ok(cultivate(ctx, 10) <= 1);
  assert.ok(run.dead && run.player.stage === 0 && run.player.progress === 0.99);
  assert.match(run.log.at(-1)!.text, /thọ nguyên cạn kiệt/);
});

test('địch người: không trùng tên, khai được giới tính và lối ma; lời kể đúng nguồn trận', () => {
  const many = new World({ ...W.def, names: { family: ['Lý', 'Trần'], nam: ['Bình'], nu: ['An'] } });
  for (let i = 0; i < 60; i++) {
    const ctx = { ...ctxOf(mkRun(`t${i}`)), world: i % 2 ? many : W }, o = { realm: 3, stage: () => 1, k: 1, n: 4, place: W.place('x') };
    assert.equal(new Set(humanFoes(ctx, o).map((u) => u.name)).size, 4);
    const ma = humanFoes(ctx, { ...o, ma: true, gender: 'nam', name: 'Ma tu' });
    assert.ok(ma.every((u) => ['huyet', 'quy', 'doc', 'anh'].includes(u.path!) && u.gender === 'nam'));
    assert.deepEqual(ma.map((u) => u.name), [1, 2, 3, 4].map((x) => `Ma tu ${x}`));
  }
  assert.deepEqual(k('a', 'luc 12 tu x3 tha ma nam =Ma_tu', 'a', 'b').foe, { n: 3, spare: true, ma: true, gender: 'nam', name: 'Ma tu' });
  const first = (cause: BattleOpts['cause']) => arena({ opts: { cause } }).b.beats[0].text;
  assert.match(first({ by: 'duong' }), /chặn trước mặt ngươi\.$/);
  assert.match(first({ by: 'san' }), /ở ngay trước mặt ngươi\.$/);
  assert.match(first({ by: 'su_kien', event: 'e', choice: 0 }), /ở ngay trước mặt ngươi\.$/);
  const flee = (cause: BattleOpts['cause']) => { const a = arena({ opts: { cause, lethal: false } }); a.ctx.rng.chance = () => true; a.act({ do: 'thoat' }); return a.b.beats.find((x) => x.t === 'chay')!.text; };
  assert.match(flee({ by: 'luan', npc: 'n' }), /chịu thua/);
  assert.doesNotMatch(flee({ by: 'su_kien', event: 'e', choice: 0 }), /chịu thua/);
  const rest = arena();
  rest.act({ do: 'dieu_tuc' });
  assert.ok(rest.b.beats.some((x) => x.t === 'loi' && x.skill === 'dieu_tuc'));
  const el = arena({ foe: { k: 2 } });
  el.f.el = 'moc';
  el.ctx.rng.chance = () => false;
  el.act({ do: 'chieu', id: 'thuong' });
  assert.match(el.b.beats.find((x) => x.t === 'mat')!.text, /đòn khắc hệ nặng thêm/);
});

test('lựa chọn đánh nhau: đủ chỗ, báo trước dễ hiểu, mọi trận dựng được ở mọi cảnh giới', () => {
  const fights = EVENTS.flatMap((e) => e.choices.map((c, i) => ({ e, c, i }))).filter((x) => x.c.fight);
  assert.ok(fights.length >= 22, `${fights.length}`);
  for (const { e, c, i } of fights) for (let realm = e.when?.realm?.[0] ?? 0; realm <= 9; realm++) {
    const g = new Game({ store: new Mem(), world: W, events: EVENTS, items: ITEMS });
    g.newRun({ seed: e.id, name: 'Thử', gender: 'nu' }, (r) => { r.player.realm = realm; r.place = 'x'; r.player.stones = 1e5; teach(r, 'anh'); });
    addNpc(g.run!, { id: 'n', name: 'Lý An', gender: 'nu', age: 30, talent: 1, place: 'x' });
    assert.match(fightPreview(g.run!, c, W), /^giao chiến.*sức/);
    g.run!.active = { id: e.id, npc: 'n' };
    assert.ok(g.choose(i), `${e.id}: ${g.message}`);
    const b = g.run!.battle!;
    assert.equal(b.units.length, 1 + (c.foe?.n ?? (c.fight === 'cuop' ? 3 : 1)));
    if (!b.end) assert.ok(g.battle({ do: 'nhanh' }));
    assert.ok(g.battle({ do: 'dong' }));
    if (c.foe?.spare) assert.ok(!g.run!.dead, e.id);
  }
});

test('bản lưu bản 2: thêm lối tu và hệ', () => {
  const run = mkRun() as unknown as { version: number; player: Record<string, unknown> };
  run.version = 2;
  delete run.player.path; delete run.player.el;
  const up = unpack(pack(run as unknown as RunState));
  assert.equal(up.version, SAVE_VERSION);
  assert.equal(up.player.path, 'kiem');
  assert.ok(ELS.includes(up.player.el));
  assert.equal(createRun({ seed: 's', name: 'a', gender: 'nam' }, W).player.el, createRun({ seed: 's', name: 'b', gender: 'nu' }, W).player.el);
});

test('bị chặn giữa đường: có trận, dừng đúng nơi; mỗi chuyến có chuyện chừng 30% (user chốt)', () => {
  let hit = 0;
  for (let i = 0; i < 200; i++) {
    const g = game(`d${i}`);
    g.run!.place = 'y'; g.run!.map = { x: 'den', y: 'den' };
    assert.ok(g.travel('x'));
    if (g.run!.battle) { hit++; assert.equal(g.run!.place, 'x'); assert.equal(g.run!.battle.cause.by, 'duong'); assert.ok(g.run!.battle.uy <= 0); }
  }
  assert.ok(hit > 40 && hit < 80, `${hit}`);
});

test('cân bằng: 8 lối, cảnh giới 0..5', () => {
  const N = 150;
  const fight = (path: (typeof PATH_IDS)[number], realm: number, gap: number, mode: 'thu' | 'tu' | 'nhom', i: number): BattleState => {
    const run = createRun({ seed: `${path}${realm}${gap}${mode}${i}`, name: 'T', gender: 'nam' }, W), r = keyed(run.seed, 'can'), p = run.player;
    p.realm = realm;
    p.stage = realm ? r.int(0, 3) : 0;
    teach(run, path, 0.95);
    const ctx = ctxOf(run);
    const o = { realm: realm + gap, stage: () => (gap ? r.int(0, 3) : Math.max(0, Math.min(3, p.stage + r.int(-1, 1)))), k: 0.93, n: mode === 'nhom' ? 3 : 1, place: W.place('x') };
    startBattle(ctx, { cause: { by: 'san' }, foes: mode === 'tu' ? humanFoes(ctx, o) : beastFoes(ctx, o), noFlee: true });
    if (!run.battle!.end) battleAct(ctx, { do: 'nhanh' });
    for (const u of run.battle!.units) for (const [key, v] of Object.entries(u)) if (typeof v === 'number') assert.ok(Number.isFinite(v), `${key} ${v}`);
    for (const x of run.battle!.beats) assert.ok(x.text && !/undefined|NaN/.test(x.text), x.text);
    return run.battle!;
  };
  const rate = (path: (typeof PATH_IDS)[number], realm: number, gap: number, mode: 'thu' | 'tu' | 'nhom', n = N) => {
    let win = 0, rounds = 0;
    for (let i = 0; i < n; i++) { const b = fight(path, realm, gap, mode, i); if (b.end === 'thang') win++; rounds += b.round; }
    return { win: win / n, rounds: rounds / n };
  };
  const avg = (l: number[]) => l.reduce((a, b) => a + b, 0) / l.length, pc = (x: number) => `${Math.round(x * 100)}%`.padStart(5);
  const R = [0, 1, 2, 3, 4, 5];
  for (const mode of ['thu', 'tu', 'nhom'] as const) {
    const rows = PATH_IDS.map((p) => ({ p, c: R.map((r) => rate(p, r, 0, mode)) }));
    console.log(`${{ thu: 'một yêu thú', tu: 'một tu sĩ', nhom: 'ba yêu thú yếu' }[mode]}, cùng cảnh giới 0..5 (trung bình, số hiệp):`);
    for (const { p, c } of rows) console.log(PATHS[p].name.padEnd(9), c.map((x) => pc(x.win)).join(''), pc(avg(c.map((x) => x.win))), avg(c.map((x) => x.rounds)).toFixed(1));
    const all = avg(rows.flatMap((x) => x.c.map((y) => y.win)));
    const lo = mode === 'nhom' ? 0.6 : 0.7, hi = mode === 'nhom' ? 0.82 : 0.86;
    assert.ok(all >= lo && all <= hi, `${mode}: ${all}`);
    for (const { p, c } of rows) {
      const w = avg(c.map((x) => x.win));
      assert.ok(Math.abs(w - all) <= 0.15, `${mode} ${p}: ${w} lệch khỏi ${all}`);
      for (const [r, x] of c.entries()) assert.ok(x.rounds >= 2.2 && x.rounds <= 10.5, `${mode} ${p} ${r}: ${x.rounds} hiệp`);
    }
  }
  const up = avg(PATH_IDS.flatMap((p) => R.map((r) => rate(p, r, 1, 'thu', 30).win))), down = avg(PATH_IDS.flatMap((p) => [1, 2, 3, 4, 5].map((r) => rate(p, r, -1, 'tu', 30).win)));
  console.log(`hơn một cảnh giới thắng ${pc(up)}, kém một cảnh giới thắng ${pc(down)}`);
  assert.ok(up < 0.2 && down > 0.95);
});

test('cảnh giới cao, nhóm đông, đủ lối: luôn có kết cục, không NaN', () => {
  for (let i = 0; i < 400; i++) {
    const path = PATH_IDS[i % 8], realm = i % 10, run = mkRun(`cao${i}`, path, realm, realm ? i % 4 : 0), ctx = ctxOf(run);
    Object.assign(run.player.bag, { hoi: 1, bua: 1, thao: 2, tinh: 1 });
    run.player.injury = (i * 7) % 99;
    const o = { realm: Math.min(9, realm + (i % 3) - (realm ? 1 : 0)), stage: () => i % 4, k: 0.5 + (i % 7) / 5, n: 1 + (i % 4), place: W.place('x') };
    startBattle(ctx, { cause: { by: 'duong' }, foes: i % 2 ? humanFoes(ctx, o) : beastFoes(ctx, o) });
    for (let j = 0; j < 40 && !run.battle!.end; j++) {
      battleAct(ctx, { do: 'may' });
      assert.deepEqual(JSON.parse(JSON.stringify(run.battle)), run.battle, 'phải là JSON thuần');
    }
    assert.ok(run.battle!.end, 'kẹt');
    battleAct(ctx, { do: 'dong' });
    const p = run.player;
    assert.ok([p.injury, p.stones, p.progress, p.lifeBonus].every(Number.isFinite) && p.injury <= 92 + 6 && p.stones >= 0 && p.progress <= 1);
  }
});
