// Đợt 1: học chiêu từ sách, nguồn sách, đấu giá, Tàng Kinh Các, bản lưu 3 → 4.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { battleAct, beastFoes, estimate, humanFoes, me, playerUnit, startBattle } from '../src/core/battle.ts';
import { breakPlan, healYears, restHeal, SCAR_ADD, SCAR_MAX, scarYears, speedSources } from '../src/core/cultivation.ts';
import { applyEffects, choiceBlock, unit, validateEvents } from '../src/core/events.ts';
import { Game } from '../src/core/game.ts';
import { askBookBlock, homeJobs } from '../src/core/home.ts';
import { AUCTION_OPEN, auctionInfo, auctionLots, hasAuction, rivalLimit, shelf, shopLevel } from '../src/core/market.ts';
import { addNpc } from '../src/core/npc.ts';
import { keyed, Rng } from '../src/core/rng.ts';
import { BACKUP, KEY, load, OLD3, pack, unpack } from '../src/core/save.ts';
import { congPrice, EXAM_OPEN, EXAM_YEARS, JOB_LIMIT, leaveYears, libraryOf } from '../src/core/sect.ts';
import { birthOf, createRun, giftOf, SAVE_VERSION, type Ctx, type RunState } from '../src/core/state.ts';
import { bookPower, INNATE, leanOf, masteryYears, NO_TAM, OVER_CAP, slotsOf, SLOTS, tamFit, tamPower, tamWith, wayOf } from '../src/core/study.ts';
import type { World } from '../src/core/world.ts';
import { BEASTS, isRunner } from '../src/data/beasts.ts';
import { BOOK_LIST, BOOKS, type BookDef, type BookSource } from '../src/data/books.ts';
import { ELS } from '../src/data/els.ts';
import { EVENTS } from '../src/data/events/index.ts';
import { gradeOf, ITEM, ITEMS, potency } from '../src/data/items.ts';
import { HOME_JOBS, ORIGIN_IDS, ORIGINS, SOLDIER_SKILLS } from '../src/data/origins.ts';
import { npcPath, npcSkills, PATH_IDS } from '../src/data/paths.ts';
import { REALMS, unitOf } from '../src/data/realms.ts';
import { SKILLS } from '../src/data/skills.ts';
import { emptyWorld, live, Mem, study, teach } from './bot.ts';

const W = emptyWorld();
const travelLen = (a: string, b: string) => W.route(a, b, 0, () => true)!.len;
const at = (kind: string, i = 0) => W.def.places.filter((p) => p.kind === kind)[i].id;
const game = (seed: string, set?: (r: RunState) => void, store = new Mem()) => {
  const g = new Game({ store, world: W, events: EVENTS, items: ITEMS });
  g.newRun({ seed, name: 'Thử', gender: 'nam' }, set);
  return g;
};
const give = (r: RunState, ...ids: string[]) => { for (const id of ids) r.player.bag[id] = (r.player.bag[id] ?? 0) + 1; };
const ctxOf = (run: RunState, world: World = W): Ctx => ({ run, rng: new Rng(run.rng), events: new Map(EVENTS.map((e) => [e.id, e])), world, news: new Map(), outcome: { title: '', choice: '', text: [], changes: [], items: [] } });

// ---------- Dữ liệu ----------

test('sách: đủ 40 chiêu × ba ấn bản, mọi chiêu người chơi có sách, không trỏ chiêu lạ', () => {
  const paths = PATH_IDS.flatMap((p) => npcSkills(p, 9, 3));
  assert.equal(paths.length, 40);
  for (const s of paths) for (const e of [1, 2, 3]) assert.ok(BOOKS[`s_${s}_${e}`], s);
  const names = new Set<string>();
  for (const b of BOOK_LIST) {
    assert.equal(BOOKS[b.id], b);
    assert.ok(!names.has(b.name), b.name); names.add(b.name);
    assert.ok(b.price > 0 && b.need <= b.cap && b.cap <= 9 && b.src.length, b.id);
    assert.ok(!/\p{Script=Han}/u.test(b.name + b.about));
    if (b.kind === 'chieu') assert.ok(SKILLS[b.skill!], b.id); else assert.equal(b.skill, undefined);
    assert.equal(ITEM.get(b.id)!.book, b.id);
    assert.ok(ITEM.get(b.id)!.price < b.price / 2, 'bán rẻ hơn mua');
  }
  assert.equal(BOOK_LIST.filter((b) => b.kind === 'tam' && b.need === 0).length, 9);
  assert.equal(new Set(BOOK_LIST.filter((b) => b.kind === 'tam' && b.need === 2).map((b) => b.name.split(' (')[0])).size, 8);
  for (const e of [1, 2]) for (const s of paths) assert.ok(BOOKS[`s_${s}_${e}`].cap < BOOKS[`s_${s}_${e + 1}`].cap && 2 * BOOKS[`s_${s}_${e}`].price < BOOKS[`s_${s}_${e + 1}`].price && BOOKS[`s_${s}_${e}`].price < BOOKS[`s_${s}_${e + 1}`].price);
  for (const el of ELS) assert.ok(BOOK_LIST.filter((b) => b.kind === 'tam' && tamFit(b, el) === 1).length === 4, el);
});

test('mọi sách có nguồn thật; nơi nhỏ không bán; chân bản hiếm trên kệ', () => {
  const real = new Map<string, Set<BookSource>>(), put = (id: string, s: BookSource) => real.set(id, (real.get(id) ?? new Set()).add(s));
  const run = createRun({ seed: 'nguon', name: 'a', gender: 'nam' }, W);
  let chan = 0, all = 0;
  for (const p of W.def.places) {
    run.place = p.id;
    if (!shopLevel(p.kind)) { assert.equal(shelf(run, W), undefined, p.kind); assert.ok(!hasAuction('nguon', p) || p.kind === 'kinh'); continue; }
    assert.ok(['cho', 'kinh', 'thanh'].includes(p.kind));
    for (let t = 0; t < (p.kind === 'cho' ? 240 : 30); t++) {
      run.year = 1000 + t * 5;
      const s = shelf(run, W)!;
      assert.equal(new Set(s.books.map((b) => b.id)).size, s.books.length);
      assert.ok(s.books.length >= 5 && s.books.some((b) => BOOKS[b.id].kind === 'tam' && BOOKS[b.id].need === 0) && s.books.some((b) => BOOKS[b.id].kind === 'chieu' && BOOKS[b.id].need <= 1), p.id);
      for (const b of s.books) { assert.equal(b.price, BOOKS[b.id].price); put(b.id, 'ke'); all++; if (BOOKS[b.id].edition === 3) chan++; }
      if (hasAuction('nguon', p)) for (const l of auctionLots(run, W, p.id, t)) if (BOOKS[l.id]) put(l.id, 'dau_gia');
    }
  }
  assert.ok(chan / all < 0.07, `${chan}/${all}`);
  for (const f of W.def.factions!.filter((x) => x.kind === 'tong')) for (const id of libraryOf(f)) put(id, 'thu_cac');
  for (const o of ORIGIN_IDS) for (const el of ELS) { const id = giftOf(o, el); if (id) put(id, 'xuat_than'); }
  put('t_vo', 'que');
  for (const s of SOLDIER_SKILLS) put(`s_${s}_1`, 'que');
  for (const b of BOOK_LIST) {
    assert.ok(real.get(b.id)?.size, `${b.id} không có nguồn`);
    for (const s of real.get(b.id)!) assert.ok(b.src.includes(s), `${b.id} ${s}`);
    for (const s of ['ke', 'dau_gia', 'thu_cac', 'xuat_than', 'que'] as const) assert.equal(b.src.includes(s), real.get(b.id)!.has(s), `${b.id} khai ${s}`);
  }
});

test('trời gieo: tất định, đủ tám xuất thân, không chọn lối; quà đúng', () => {
  const seen = new Set<string>();
  for (let i = 0; i < 200; i++) {
    const b = birthOf(`tg${i}`), run = createRun({ seed: `tg${i}`, name: 'a', gender: 'nu' }, W), p = run.player;
    seen.add(b.origin);
    assert.deepEqual([p.origin, p.el, p.root, p.stats], [b.origin, b.el, b.root, b.stats]);
    assert.ok(p.root >= 0.6 && p.root <= 1.6 && Object.values(p.stats).every((x) => x >= 8 && x <= 16));
    assert.deepEqual([p.books, p.mach], [{}, { chieu: [] }]);
    assert.equal(wayOf(p), undefined);
    const gift = giftOf(b.origin, b.el);
    if (gift) { assert.equal(p.bag[gift], 1); assert.ok(BOOKS[gift].need <= 1 && BOOKS[gift].src.includes('xuat_than')); }
    else {
      assert.equal(ORIGINS[b.origin].gift, 'duong');
      const goal = Object.entries(run.map).find(([, v]) => v === 'nghe')![0];
      assert.ok(['cho', 'kinh', 'thanh'].includes(W.place(goal).kind));
      const best = Math.min(...W.def.places.filter((x) => ['cho', 'kinh', 'thanh'].includes(x.kind)).sort((a, c) => Math.hypot(a.x - W.place(run.place).x, a.y - W.place(run.place).y) - Math.hypot(c.x - W.place(run.place).x, c.y - W.place(run.place).y)).slice(0, 12).map((x) => W.route(run.place, x.id, 0, () => true)?.len ?? Infinity));
      assert.ok(travelLen(run.place, goal) <= best * 1.5 + 1e-6, 'không chỉ tới nơi xa khi có nơi gần');
      assert.ok(W.route(run.place, goal, 0, (id) => run.map[id] === 'den'));
    }
  }
  assert.equal(seen.size, 8);
});

// ---------- Học và vận hành ----------

test('học: đủ cảnh giới, có sách, không tốn thời gian, sách không mất, bắt đầu một nửa', () => {
  const g = game('hoc', (r) => { r.player.bag = {}; give(r, 's_ngu_kiem_1', 's_van_kiem_2', 't_vo'); });
  assert.match(g.learnBlock('s_ngu_kiem_1')!, /Cần Luyện Khí/);
  assert.equal(g.learn('s_ngu_kiem_1'), false);
  assert.match(g.learnBlock('s_luu_thuy_1')!, /Không có/);
  const year = g.run!.year;
  assert.ok(g.learn('t_vo'));
  assert.equal(g.run!.year, year);
  assert.equal(g.run!.player.mach.tam, 't_vo');
  g.run!.player.realm = 1;
  assert.ok(g.learn('s_ngu_kiem_1'));
  const p = () => g.run!.player;
  assert.deepEqual([p().books.s_ngu_kiem_1, p().bag.s_ngu_kiem_1, p().mach.chieu], [0.5, 1, ['s_ngu_kiem_1']]);
  assert.equal(g.learn('s_ngu_kiem_1'), false);
  assert.equal(p().path, 'kiem');
  assert.equal(wayOf(p()), 'kiem');
  const u = playerUnit(g.run!);
  assert.deepEqual([u.skills, u.power!.ngu_kiem, u.path], [[INNATE, 'ngu_kiem'], 0.5, 'kiem']);
  // Năm trôi và đang vận hành thì thuần; làm gì cũng tính; tháo ra thì thôi nhưng không mất.
  const need = masteryYears(p(), BOOKS.s_ngu_kiem_1);
  g.rest(need / 2);
  assert.ok(Math.abs(p().books.s_ngu_kiem_1 - 0.75) < 1e-6);
  assert.ok(g.unequip('s_ngu_kiem_1'));
  assert.deepEqual(playerUnit(g.run!).skills, [INNATE]);
  g.rest(need);
  assert.ok(Math.abs(p().books.s_ngu_kiem_1 - 0.75) < 1e-6);
  assert.ok(g.equip('s_ngu_kiem_1'));
  g.rest(need);
  assert.equal(p().books.s_ngu_kiem_1, 1);
  assert.ok(g.run!.log.some((l) => /luyện thuần/.test(l.text)));
  // Bản tốt hơn của chiêu đã luyện: giữ một phần chỗ thuần; còn yếu hơn bản cũ thì để người chơi tự đổi.
  give(g.run!, 's_ngu_kiem_3');
  assert.ok(g.learn('s_ngu_kiem_3'));
  assert.deepEqual([p().books.s_ngu_kiem_3, p().mach.chieu], [0.75, ['s_ngu_kiem_1']]);
  assert.ok(g.equip('s_ngu_kiem_3'));
  assert.deepEqual(p().mach.chieu, ['s_ngu_kiem_3'], 'đổi bản thì thế chỗ, không chiếm thêm ô');
  // Bản cũ đã quá trần thì bản mới thế chỗ ngay.
  const h = game('hoc2', (r) => { r.player.realm = 4; r.player.bag = {}; give(r, 's_ngu_kiem_1', 's_ngu_kiem_3'); r.player.books = { s_ngu_kiem_1: 1 }; r.player.mach = { chieu: ['s_ngu_kiem_1'] }; });
  assert.ok(h.learn('s_ngu_kiem_3'));
  assert.deepEqual(h.run!.player.mach.chieu, ['s_ngu_kiem_3']);
  // Phàm nhân chưa có đòn bẩm sinh.
  p().realm = 0;
  assert.ok(!playerUnit(g.run!).skills.includes(INNATE));
});

test('ô chiêu theo cảnh giới, một tuyệt kỹ, khoá bán, mất sách thì chiêu tắt, cấm đổi trong trận', () => {
  const g = game('o', (r) => { r.player.realm = 3; r.player.bag = {}; r.place = at('thanh'); give(r, 's_luu_thuy_1', 's_ngu_kiem_1', 's_van_kiem_1', 's_ba_son_1', 's_dia_chan_1', 's_kim_chung_1'); });
  const p = () => g.run!.player;
  for (const id of ['s_van_kiem_1', 's_ba_son_1', 's_luu_thuy_1', 's_ngu_kiem_1', 's_dia_chan_1', 's_kim_chung_1']) assert.ok(g.learn(id), g.message);
  assert.deepEqual(p().mach.chieu, ['s_van_kiem_1', 's_luu_thuy_1', 's_ngu_kiem_1', 's_dia_chan_1']);
  assert.match(g.equipBlock('s_ba_son_1')!, /một tuyệt kỹ/);
  assert.match(g.equipBlock('s_kim_chung_1')!, /Hết ô/);
  assert.match(g.sellBlock('s_luu_thuy_1')!, /đang vận hành/);
  assert.equal(g.sell('s_luu_thuy_1'), false);
  assert.ok(g.sell('s_kim_chung_1'));
  assert.equal(p().books.s_kim_chung_1, 0.5, 'bán rồi vẫn nhớ');
  assert.match(g.equipBlock('s_kim_chung_1')!, /Không còn giữ/);
  g.run!.place = at('tran');
  assert.match(g.sellBlock('s_ba_son_1')!, /phường thị/);
  delete p().bag.s_luu_thuy_1;
  assert.ok(!playerUnit(g.run!).skills.includes('luu_thuy'));
  // Lối theo số ô, hoà thì giữ lối cũ.
  give(g.run!, 's_luu_thuy_1');
  assert.equal(wayOf(p()), 'kiem');
  g.unequip('s_luu_thuy_1'); g.unequip('s_ngu_kiem_1');
  assert.equal(wayOf(p()), 'kiem', 'hoà thì giữ lối cũ');
  p().books.s_dia_chan_1 = 0.9;
  assert.equal(wayOf(p()), 'the', 'hoà số ô thì theo lối luyện thuần hơn');
  p().books.s_dia_chan_1 = 0.5;
  g.unequip('s_van_kiem_1');
  assert.deepEqual([wayOf(p()), p().path], ['the', 'the']);
  g.run!.place = at('hang');
  assert.ok(g.hunt(), g.message);
  const was = g.exportSave();
  for (const f of [() => g.equip('s_ngu_kiem_1'), () => g.unequip('s_dia_chan_1'), () => g.learn('s_ba_son_1')]) assert.equal(f(), false);
  assert.equal(g.exportSave(), was);
  assert.equal(g.equipBlock('s_ngu_kiem_1'), 'Đang giao chiến.');
  for (let r = 1; r < SLOTS.length; r++) assert.ok(SLOTS[r] >= SLOTS[r - 1]);
  assert.equal(slotsOf(20), SLOTS.at(-1));
});

test('uy chiêu: thuần × hợp hệ × trần ấn bản; vào đúng sát thương, hồi, khiên', () => {
  const run = createRun({ seed: 'uy', name: 'a', gender: 'nam' }, W), p = run.player;
  Object.assign(p, { realm: 4, stage: 1, el: 'kim', bag: {} });
  p.books = { s_canh_kim_3: 1, s_van_moc_3: 1, s_ngu_kiem_1: 1, s_ngu_kiem_2: 0.8 };
  const power = (id: string) => bookPower(p, id).total, near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-9, `${a} ${b}`);
  near(power('s_canh_kim_3'), 1.1);
  near(power('s_van_moc_3'), 0.85);
  near(power('s_ngu_kiem_1'), OVER_CAP ** 2); // chép tay của chiêu Luyện Khí theo tới Trúc Cơ
  near(power('s_ngu_kiem_2'), 0.8 * OVER_CAP); // toàn bản theo tới Kết Đan
  for (const id of Object.keys(p.books)) near(bookPower(p, id).parts.reduce((a, x) => a * x.mult, 1), power(id));
  p.stats = { can: 10, ngo: 10, than: 10, khi: 10 };
  teach(run, 'dan');
  const ctx = ctxOf(run);
  startBattle(ctx, { cause: { by: 'san' }, foes: beastFoes(ctx, { realm: 4, stage: () => 1, k: 1, n: 1, place: W.place(at('rung')), beast: 'loi_thu' }) });
  const u = me(run.battle!), f = run.battle!.units[1];
  f.def = 0;
  const v = (id: string, k: number) => { u.power = { [id]: k }; return estimate(run, u, id, f).v; };
  for (const id of ['hoa_cau', 'hoi_xuan', 'thuy_man']) assert.ok(Math.abs(v(id, 0.5) / v(id, 1) - 0.5) < 0.01, id);
  delete u.power;
  assert.ok(estimate(run, u, 'hoa_cau', f).v > 0, 'thiếu uy coi là 1');
});

test('chiêu mới học một nửa vẫn hơn đòn thường và Chưởng Phong; uy nhân sau thủ', () => {
  for (const path of PATH_IDS) for (const s of npcSkills(path, 9, 3)) {
    const b = BOOKS[`s_${s}_1`], def = SKILLS[s], run = createRun({ seed: 'moi', name: 'a', gender: 'nam' }, W), p = run.player;
    if (!['danh', 'lien', 'doc'].includes(def.kind)) continue;
    Object.assign(p, { realm: b.need, stage: 0, el: b.el ?? 'kim', bag: { [b.id]: 1 }, books: { [b.id]: 0.5 }, mach: { chieu: [b.id] }, stats: { can: 10, ngo: 10, than: 10, khi: 10 } });
    const ctx = ctxOf(run);
    startBattle(ctx, { cause: { by: 'san' }, foes: beastFoes(ctx, { realm: b.need, stage: () => 0, k: 1, n: 1, place: W.place(at('rung')), beast: 'hac_lang' }) });
    const u = me(run.battle!), f = run.battle!.units[1];
    f.el = undefined; u.atk *= 100; f.def = u.def * 100; // số lớn để khỏi lệch vì làm tròn
    const dot = [def.state, def.state2].reduce((a, st) => a + (st && (st.id === 'doc' || st.id === 'chay_mau') ? u.atk * st.v * st.turns * u.power![s] : 0), 0);
    const v = estimate(run, u, s, f).v + dot, plain = estimate(run, u, 'thuong', f).v, palm = estimate(run, u, INNATE, f).v;
    assert.ok(palm < plain, 'đòn bẩm sinh yếu hơn đòn thường');
    assert.ok(v > palm, `${s}: ${v} ${palm}`);
    if (b.need <= 2 || def.ult) assert.ok(v > plain || s === 'kinh_hoa', `${s}: ${v} ${plain}`);
    u.power![s] = 1;
    assert.ok(Math.abs(estimate(run, u, s, f).v / (estimate(run, { ...u, power: { [s]: 0.5 } }, s, f).v) - 2) < 0.02, 'một nửa uy là một nửa hiệu quả, kể cả trước thủ');
  }
});

test('tâm pháp: hợp hệ thuần trọn đúng ×1, không bao giờ hơn; chưa có thì rất chậm và khó đột phá', () => {
  const run = createRun({ seed: 'tam', name: 'a', gender: 'nam' }, W), p = run.player;
  for (const el of ELS) for (let realm = 0; realm <= 9; realm++) {
    Object.assign(p, { el, realm, bag: {}, books: {}, mach: { chieu: [] } });
    assert.equal(tamPower(p).total, NO_TAM);
    for (const b of BOOK_LIST.filter((x) => x.kind === 'tam' && x.need <= realm)) {
      p.bag = { [b.id]: 1 }; p.books = { [b.id]: 1 }; p.mach = { tam: b.id, chieu: [] };
      const t = tamPower(p).total;
      assert.ok(t <= 1 && t >= NO_TAM, b.id);
      assert.ok(realm > b.cap || tamWith(p, b, 0.5).total > NO_TAM, 'mới học cũng hơn không có');
      if (b.el === el && realm <= b.cap) assert.equal(t, 1, b.id);
      if (b.el !== el) assert.ok(t < 1);
      if (b.el && realm <= 2 && b.need === 0) assert.ok(t > tamWith(p, BOOKS.t_vo, 1).total, 'Thanh Tâm Dẫn Khí Thuật kém nhất');
    }
  }
  const g = game('tam2', (r) => { r.player.bag = {}; r.player.progress = 1; });
  const none = breakPlan(g.run!);
  assert.ok(none.sources.some((s) => s.label === 'Chưa có tâm pháp' && s.add < -0.25));
  assert.ok(speedSources(g.run!, W).some((s) => s.label === 'Tâm pháp' && s.mult === NO_TAM));
  give(g.run!, `t_${g.run!.player.el}`);
  g.learn(`t_${g.run!.player.el}`);
  g.run!.player.books[`t_${g.run!.player.el}`] = 1;
  assert.ok(breakPlan(g.run!).chance > none.chance + 0.25);
  const why = () => breakPlan(g.run!).sources.find((s) => /^Tâm pháp/.test(s.label))?.label;
  assert.equal(why(), undefined);
  give(g.run!, 't_vo');
  g.learn('t_vo'); g.equip('t_vo');
  assert.equal(why(), 'Tâm pháp chưa thuần, không hợp linh căn');
  g.run!.player.books.t_vo = 1;
  assert.equal(why(), 'Tâm pháp không hợp linh căn');
});

test('đột phá: chỉ thêm ô, không thêm chiêu; hỏng thì vết tổn trừ tỉ lệ, tĩnh dưỡng và đan chữa được', () => {
  let ok = 0, bad = 0;
  for (let i = 0; i < 60; i++) {
    const g = game(`dp${i}`, (r) => { const realm = i % 6; r.player.realm = realm; r.player.stage = realm ? 3 : 0; r.player.progress = 1; teach(r, PATH_IDS[i % 8], 0.9); });
    const p = () => g.run!.player, before = playerUnit(g.run!).skills.filter((x) => x !== INNATE), books = Object.keys(p().books), realm = p().realm, plan = breakPlan(g.run!);
    g.breakthrough();
    if (g.run!.dead) continue;
    assert.equal(g.outcome!.title, 'Đột phá');
    assert.equal(g.outcome!.result, p().realm > realm ? 'success' : 'failure');
    assert.ok(g.outcome!.text.length && g.outcome!.changes.length);
    assert.equal(g.outcome!.changes.includes('Thêm một ô chiêu'), p().realm > realm && slotsOf(p().realm) > slotsOf(realm));
    assert.deepEqual(playerUnit(g.run!).skills.filter((x) => x !== INNATE), before, 'không đột phá nào cho chiêu');
    assert.deepEqual(Object.keys(p().books), books);
    if (p().realm > realm) {
      ok++;
      assert.equal(p().scar, 0);
      assert.ok(!g.run!.log.some((l) => /ngộ ra|học được/.test(l.text)));
      assert.equal(g.run!.log.some((l) => /Kinh mạch rộng thêm/.test(l.text)), slotsOf(p().realm) > slotsOf(realm));
      continue;
    }
    bad++;
    assert.equal(p().scar, SCAR_ADD);
    p().injury = 0; p().demon = 0; p().progress = 1;
    for (const id of Object.keys(p().books)) p().books[id] = 0.9;
    const hurt = breakPlan(g.run!);
    assert.ok(hurt.chance < plan.chance && hurt.sources.some((s) => s.label === 'Vết tổn' && s.add < 0), 'lần sau khó hơn');
    assert.ok(!hurt.sources.some((s) => /Kinh nghiệm/.test(s.label)));
    const y = scarYears(g.run!);
    g.rest(y);
    if (g.run!.dead) continue;
    assert.ok(p().scar < 1e-6);
  }
  assert.ok(ok > 5 && bad > 10, `${ok} ${bad}`);
  const g = game('scar', (r) => { r.player.scar = SCAR_MAX; r.player.realm = 2; give(r, 'hoi.2', 'hoi'); r.player.bag.hoi = 1; });
  g.useItem('hoi.2');
  assert.equal(g.run!.player.scar, SCAR_MAX - 15);
  g.useItem('hoi');
  assert.equal(g.run!.player.scar, SCAR_MAX - 15 - 4.5);
  g.run!.player.progress = 1; g.run!.player.stage = 3; g.run!.player.scar = SCAR_MAX;
  assert.equal(breakPlan(g.run!).failScar, 0);
  assert.ok(breakPlan(g.run!).chance > 0);
});

test('tĩnh dưỡng lành nhanh hơn hẳn làm việc khác, báo đúng thời gian', () => {
  for (const realm of [0, 1, 3, 5]) {
    const g = game(`td${realm}`, (r) => { r.player.realm = realm; r.player.injury = 40; r.player.lifeBonus = 500; }), y = healYears(g.run!.player);
    assert.ok(restHeal(realm) > 2 && Math.abs(y - 40 / restHeal(realm)) < 1e-9);
    g.rest(y / 2);
    assert.ok(Math.abs(g.run!.player.injury - 20) < 1e-6, `${g.run!.player.injury}`);
  }
  assert.ok(restHeal(0) > restHeal(3) && restHeal(1) >= 10);
});

// ---------- Nguồn sách ----------

test('thôn khởi đầu: tâm pháp và chiêu đầu tiên không phải mua, mỗi việc một lần, chỉ ở thôn cũ', () => {
  for (let i = 0; i < 60; i++) {
    const g = game(`que${i}`), open = g.homeJobs().filter((j) => !j.block);
    assert.ok(open.length >= 1);
    for (const j of open) {
      const year = g.run!.year;
      assert.ok(g.homeJob(j.id), g.message);
      assert.ok(Math.abs(g.run!.year - year - j.years) < 1e-9);
      assert.equal(g.run!.player.bag[j.book], 1);
      assert.ok(BOOKS[j.book].src.includes('que'));
      assert.equal(g.homeJob(j.id), false);
    }
    const kinds = Object.keys(g.run!.player.bag).map((id) => BOOKS[id]?.kind);
    assert.ok(kinds.includes('tam') && kinds.includes('chieu'));
    // Bán mất tâm pháp thì thầy đồ chép lại, chiêu thì không.
    const tam = Object.keys(g.run!.player.bag).filter((id) => BOOKS[id]?.kind === 'tam');
    const lost = structuredClone(g.run!);
    for (const id of tam) delete lost.player.bag[id];
    assert.deepEqual(HOME_JOBS.map((j) => !homeJobs(lost).find((x) => x.id === j.id)!.block), HOME_JOBS.map((j) => j.gives === 'tam'));
    g.run!.place = at('thanh');
    assert.deepEqual(homeJobs(g.run!), []);
    assert.equal(g.homeJob('thay_do'), false);
  }
});

test('kệ sách: theo kỳ, tải lại không đổi, chỉ lưu món đã mua, mua bán không lời', () => {
  const store = new Mem(), g = game('ke', (r) => { r.place = at('cho'); r.player.stones = 5000; }, store), s = g.shelf()!;
  const id = s.books[3].id, price = s.books[3].price;
  assert.ok(g.buyBook(id), g.message);
  assert.deepEqual([g.run!.player.stones, g.run!.player.bag[id], g.run!.bought[at('cho')]], [5000 - price, 1, [s.term, [id]]]);
  assert.equal(g.buyBook(id), false);
  const h = new Game({ store, world: W, events: EVENTS, items: ITEMS });
  assert.deepEqual(h.shelf(), g.shelf());
  assert.equal(h.shelf()!.books.find((b) => b.id === id)!.block, 'Đã mua.');
  h.run!.player.stones = 0;
  assert.match(h.shelf()!.books[0].block!, /Cần \d+ linh thạch/);
  assert.equal(h.buyBook(h.shelf()!.books[0].id), false);
  h.run!.year = s.next;
  assert.notDeepEqual(h.shelf()!.books.map((b) => b.id), s.books.map((b) => b.id));
  assert.ok(h.shelf()!.books.every((b) => b.block !== 'Đã mua.'));
  // Lên cảnh giới không làm giá đổi.
  const before = ITEMS.map((i) => g.price(i.id));
  g.run!.player.realm = 8;
  assert.deepEqual(ITEMS.map((i) => g.price(i.id)), before);
  assert.deepEqual(g.shelf()!.books.map((b) => b.price), s.books.map((b) => b.price));
  for (const x of ['thon', 'tran', 'quan', 'rung']) { g.run!.place = at(x); assert.equal(g.shelf(), undefined); assert.equal(g.buyBook(id), false); }
});

test('đấu giá: lịch tất định, hạn mức kín, thắng mới trừ tiền, tải lại không đổi', () => {
  const place = at('kinh');
  const open = (seed: string, store = new Mem()) => {
    const g = game(seed, (r) => { r.place = place; r.player.stones = 1e6; }, store), i = auctionInfo(g.run!, W)!;
    g.run!.year = i.open ? g.run!.year : i.next;
    return g;
  };
  const closed = game('dg0', (r) => { r.place = place; }), i0 = auctionInfo(closed.run!, W)!;
  assert.ok(i0.to - i0.from === AUCTION_OPEN && i0.next > closed.run!.year);
  closed.run!.year = i0.to + 0.1;
  assert.match(closed.auctionInfo()!.block!, /Chưa tới phiên/);
  assert.equal(closed.auctionEnter(), false);
  assert.equal(closed.auctionInfo(at('thon')), undefined);
  let won = 0, lost = 0;
  for (let k = 0; k < 12; k++) {
    const play = (reload: boolean) => {
      const store = new Mem();
      let g = open(`dg${k}`, store);
      const lots = auctionLots(g.run!, W, place, auctionInfo(g.run!, W)!.term);
      assert.ok(lots.length >= 4 && lots.every((l) => ITEM.get(l.id) && l.start > 0 && l.step > 0 && l.start < l.value));
      assert.ok(lots.every((l) => !BOOKS[l.id] || BOOKS[l.id].edition >= 2));
      assert.equal(new Set(lots.map((l) => l.id)).size, lots.length, 'không món nào trùng');
      const year = g.run!.year;
      assert.ok(g.auctionEnter(), g.message);
      assert.ok(g.run!.year - year < 0.1);
      assert.equal(g.explore(), false);
      assert.equal(g.message, 'Đang dự đấu giá.');
      for (let j = 0; j < 400 && g.run!.auction; j++) {
        if (reload) g = new Game({ store, world: W, events: EVENTS, items: ITEMS });
        const a = g.run!.auction!, v = g.auctionView()!, was = g.run!.player.stones;
        const top = Math.max(...a.rivals.map((_, x) => rivalLimit(g.run!, a, a.at, x, v.lot)));
        if (a.at % 3 === 2) { assert.ok(g.auction({ do: 'bo' })); assert.equal(g.run!.player.stones, was); if (!reload) lost++; continue; }
        assert.ok(g.auction({ do: 'tra', steps: 1 + (j % 2) }), g.message);
        const now = g.run!.auction;
        if (now && now.at === a.at) assert.equal(g.run!.player.stones, was, 'chưa thắng thì chưa trừ');
        else { assert.ok(was - g.run!.player.stones > top - v.lot.step, 'phải hơn mọi hạn mức'); if (!reload) won++; }
      }
      assert.equal(g.run!.auction, undefined);
      assert.equal(g.outcome!.title, 'Đấu giá');
      assert.match(g.auctionInfo()!.block!, /Đã dự/);
      assert.equal(g.auctionEnter(), false);
      return g.exportSave();
    };
    assert.equal(play(true), play(false));
  }
  assert.ok(won > 20 && lost > 8, `${won} ${lost}`);
  const poor = open('dg-ngheo');
  poor.run!.player.stones = 0;
  poor.auctionEnter();
  assert.equal(poor.auction({ do: 'tra' }), false);
  assert.match(poor.auctionView()!.block!, /Cần/);
  assert.ok(poor.auction({ do: 've' }));
  assert.equal(poor.run!.auction, undefined);
  // Người thật chỉ theo tới số tiền hợp cảnh giới; luôn còn một khách vô danh.
  const real = open('dg-that');
  for (let i = 0; i < 12; i++) addNpc(real.run!, { id: `r${i}`, name: `R${i}`, gender: 'nam', age: 60, talent: 1, realm: 2, place });
  assert.ok(real.auctionEnter(), real.message);
  const ra = real.run!.auction!;
  assert.ok(ra.rivals.some((r) => r.npc) && !ra.rivals[0].npc);
  for (const [i, r] of ra.rivals.entries()) if (r.npc) assert.ok(rivalLimit(real.run!, ra, 0, i, { id: 'x', value: 1e6, start: 1, step: 1 }) <= 200 * unitOf(2));
  const n = W.def.places.filter((p) => p.kind === 'thanh' && hasAuction('dg0', p)).length;
  assert.ok(n >= 8 && n <= 34, `${n} thành có đấu giá`);
});

test('Tàng Kinh Các: người ngoài thấy cửa và lý do; đệ tử đổi bằng công, mỗi quyển một lần', () => {
  const place = at('tong'), other = at('tong', 1), g = game('tkc', (r) => { r.place = place; r.player.realm = 1; r.player.stones = 1e6; });
  let l = g.library()!;
  assert.ok(!l.member && /Chỉ đệ tử/.test(l.block!) && !l.books.length);
  assert.ok(g.sectJobs().every((j) => /Chỉ đệ tử/.test(j.block!)));
  assert.equal(g.takeBook('t_kim'), false);
  g.run!.player.stats.ngo = 99;
  for (let i = 0; i < 9 && !g.run!.flags.ky_danh; i++) { const e = g.exam()!; if (!e.open || e.block) g.run!.year = e.next; assert.ok(g.takeExam(), g.message); g.choose(2); }
  assert.equal(g.run!.flags.ky_danh, place, 'cờ lưu mã nơi');
  l = g.library()!;
  assert.ok(l.member && !l.block && l.books.length > 3);
  const b = l.books[0];
  assert.match(b.block!, /công/);
  assert.equal(g.takeBook(b.id), false);
  g.run!.cong[place] = b.cong + 5;
  const stones = g.run!.player.stones;
  assert.ok(g.takeBook(b.id), g.message);
  assert.deepEqual([g.run!.cong[place], g.run!.player.bag[b.id] >= 1, g.run!.player.stones], [5, true, stones]);
  g.run!.cong[place] = 9999;
  assert.equal(g.takeBook(b.id), false);
  g.run!.place = other;
  assert.match(g.library()!.block!, /Ngươi là đệ tử/);
  g.run!.place = at('thanh');
  assert.equal(g.library(), undefined);
  for (const f of W.def.factions!.filter((x) => x.kind === 'tong')) {
    const ids = libraryOf(f), bs = ids.map((id) => BOOKS[id]);
    assert.ok(ids.length >= 6 && bs.some((x) => x.kind === 'chieu'), f.name);
    assert.ok(bs.every((x) => x.kind !== 'tam' || x.el === f.el), 'tâm pháp theo hệ của tông');
    assert.ok(bs.every((x) => x.edition <= Math.max(1, f.tier)));
    assert.ok(bs.every((x) => x.edition < 3 || f.tier === 3));
    assert.deepEqual(ids, libraryOf(f));
  }
  const size = (t: number) => { const s = W.def.factions!.filter((x) => x.kind === 'tong' && x.tier === t).map((x) => libraryOf(x).length); return s.reduce((a, x) => a + x, 0) / s.length; };
  assert.ok(size(1) < size(2) && size(2) < size(3), 'tông lớn kho sâu hơn');
  assert.ok(BOOK_LIST.every((x) => congPrice(x) >= 1));
});

test('khảo hạch: theo kỳ tất định, mỗi kỳ một lần, không giới hạn tuổi và cảnh giới; rời tông được, có giá', () => {
  const place = at('tong'), other = at('tong', 1);
  for (const [realm, age] of [[0, 14], [2, 110], [3, 300], [7, 4000]]) {
    let g = game(`kh${realm}`, (r) => { r.place = place; r.player.realm = realm; r.player.born = r.year - age; r.player.stats = { can: 40, ngo: 40, than: 40, khi: 40 }; teach(r, 'kiem'); });
    const e = g.exam()!;
    assert.equal(e.to - (e.next - EXAM_YEARS), EXAM_OPEN);
    assert.ok(e.books > 0 && e.paths.length);
    g.run!.year = e.next - 0.01;
    assert.match(g.exam()!.block!, /Chưa tới kỳ/);
    assert.equal(g.takeExam(), false);
    g.run!.year = e.next;
    assert.ok(g.takeExam(), g.message);
    assert.equal(g.run!.active!.id, realm <= 2 ? 'khao_hach' : 'khao_hach_cao');
    g.choose(g.events.get(g.run!.active!.id)!.choices.length - 1);
    assert.equal(g.run!.flags.ky_danh, undefined, 'chỉ xem thì không vào');
    assert.match(g.exam()!.block!, /Đã dự/);
    for (let i = 0; i < 12 && !g.run!.flags.ky_danh && !g.run!.dead; i++) {
      g.run!.year = g.exam()!.next;
      assert.ok(g.takeExam(), g.message);
      g.choose(realm <= 2 ? 2 : 1);
    }
    assert.equal(g.run!.flags.ky_danh, place, `cảnh giới ${realm}, tuổi ${age}`);
    assert.equal(g.exam(), undefined);
    assert.ok(g.library()!.member);
    g.run!.cong[place] = 33;
    g.run!.place = other;
    assert.match(g.exam()!.block!, /xin rời tông trước/);
    assert.equal(g.leaveSect(), false);
    g.run!.place = place;
    const year = g.run!.year;
    assert.ok(g.leaveSect(), g.message);
    assert.ok(g.run!.year - year >= leaveYears(realm) - 1e-9);
    assert.deepEqual([g.run!.flags.ky_danh, g.run!.cong[place], g.library()!.member], [undefined, undefined, false]);
    g.run!.place = other;
    assert.ok(!/rời tông/.test(g.exam()!.block ?? ''));
  }
  // Người cao cảnh giới có đường đánh thử, thua không mất mạng.
  const fight = game('kh-danh', (r) => { r.place = place; r.player.realm = 4; r.active = { id: 'khao_hach_cao' }; teach(r, 'kiem'); });
  assert.ok(fight.choose(0));
  assert.equal(fight.run!.battle!.lethal, false);
  assert.ok(EVENTS.filter((e) => e.direct).every((e) => e.id.startsWith('khao_hach')));
});

test('việc tông: có công, có giá thật, có hạn mỗi kỳ', () => {
  const place = at('tong'), set = (realm: number) => (r: RunState) => { r.place = place; r.player.realm = realm; r.flags.ky_danh = place; r.player.bag = { thao: 9, khoang: 9, 'thao.2': 9, 'khoang.2': 9 }; teach(r, 'kiem'); };
  const g = game('viec', set(1)), cong = () => g.run!.cong[place] ?? 0;
  const nop = g.sectJobs().find((j) => j.id === 'nop')!;
  assert.ok(!nop.block);
  assert.ok(g.sectJob('nop'));
  assert.deepEqual([cong(), g.run!.player.bag[nop.need![0]]], [nop.cong, 6]);
  const gac = g.sectJobs().find((j) => j.id === 'gac')!, year = g.run!.year;
  assert.ok(g.sectJob('gac'));
  assert.ok(g.run!.year - year >= gac.years - 1e-9);
  if (g.run!.battle) { g.run!.battle.end = 'thoat'; g.battle({ do: 'dong' }); }
  const had = cong();
  assert.ok(g.sectJob('san'), g.message);
  assert.deepEqual([g.run!.battle!.cause.by, g.run!.battle!.units[1].realm], ['tong', 1]);
  assert.ok(g.run!.battle!.units.slice(1).every((u) => BEASTS[u.beast!].icon !== 'cay'));
  assert.equal(g.run!.battle!.units.length, 2, 'một con');
  g.run!.battle!.end = 'thoat';
  g.battle({ do: 'dong' });
  assert.equal(cong(), had, 'không thắng thì không có công');
  assert.match(g.sectJobs()[0].block!, /hết việc/);
  assert.equal(g.sectJob('nop'), false);
  g.run!.year += 2;
  let n = 0;
  while (g.sectJob('nop')) n++;
  assert.ok(n >= 1 && n <= JOB_LIMIT);
  // Phàm nhân trực gác cũng có lúc phải đánh; công theo cỡ tông chứ không theo người.
  let risk = 0;
  for (let i = 0; i < 60; i++) { const x = game(`pn${i}`, set(0)); x.sectJob('gac'); if (x.run!.battle) risk++; }
  assert.ok(risk > 5, `${risk}`);
  const size = (realm: number, tier: number) => { const x = game('co', set(realm)); x.run!.place = W.def.factions!.find((f) => f.kind === 'tong' && f.tier === tier)!.seat; return x.sectJobs().find((j) => j.id === 'gac')!.cong; };
  assert.equal(size(7, 1), size(2, 1));
  assert.ok(size(7, 3) > size(7, 2) && size(7, 2) > size(7, 1));
  let fights = 0, won = 0;
  for (let i = 0; i < 60; i++) {
    const x = game(`gac${i}`, set(2));
    x.sectJob('gac');
    if (!x.run!.battle) { assert.equal(x.run!.cong[place], 5 * unitOf(2)); continue; }
    fights++;
    for (const u of x.run!.battle.units.slice(1)) assert.equal(u.kind, 'nguoi');
    if (!x.run!.battle.end) x.battle({ do: 'nhanh' });
    const end = x.run!.battle!.end;
    x.battle({ do: 'dong' });
    assert.equal(x.run!.cong[place] ?? 0, end === 'thang' ? 8 * unitOf(2) : 0);
    if (end === 'thang') { won++; assert.ok(x.outcome!.changes.some((c) => /Công đóng góp \+/.test(c))); }
  }
  assert.ok(fights >= 6 && fights <= 26 && won > 0, `${fights} ${won}`);
});

test('người quen truyền: đúng lối, đủ hảo cảm, mỗi người một quyển', () => {
  const g = game('truyen', (r) => { r.player.realm = 2; r.player.bag = {}; });
  addNpc(g.run!, { id: 'n', name: 'Lý An', gender: 'nu', age: 60, talent: 1, realm: 3, place: g.run!.place });
  const why = () => askBookBlock(g.run!, 'n', W);
  assert.match(why()!, /Chưa quen/);
  g.visit('n');
  assert.match(why()!, /hảo cảm/);
  g.run!.npcs.n.affinity = 50;
  assert.equal(why(), undefined);
  const path = npcPath(g.run!.seed, { id: 'n' }, W);
  teach(g.run!, PATH_IDS.find((p) => p !== path)!);
  assert.match(why()!, /Khác lối/);
  for (const id of [...g.run!.player.mach.chieu]) g.unequip(id);
  assert.match(why()!, /Khác lối/, 'tháo hết chiêu không lách được');
  g.run!.player.bag = {};
  assert.match(why()!, /Khác lối/, 'bán sách cũng không');
  assert.equal(leanOf(g.run!.player).length, 1);
  Object.assign(g.run!.player, { mach: { chieu: [] }, books: {}, bag: {} });
  assert.ok(g.askBook('n'), g.message);
  const got = Object.keys(g.run!.player.bag).map((id) => BOOKS[id]);
  assert.ok(got.length === 1 && got[0].school === path && got[0].edition === 1 && got[0].need <= 3 && got[0].src.includes('truyen'));
  assert.match(why()!, /đã truyền/);
  assert.equal(g.askBook('n'), false);
});

test('sự kiện cho sách thật: sáu chuyện cũ, sách theo bộ lọc, học sẵn', () => {
  const six = ['thu_lau', 'tang_kinh_chay', 'gia_pha_sau', 'dao_mon_sau', 'bich_hoa_sau', 'thanh_co_cat'];
  const list = EVENTS.filter((e) => JSON.stringify(e).includes('"do":"book"')).map((e) => e.id);
  for (const id of six) assert.ok(list.includes(id), id);
  assert.ok(list.length >= 13, list.join());
  assert.ok(EVENTS.filter((e) => /"by":"nguoi"/.test(JSON.stringify(e))).length >= 4, 'sách theo lối người trong chuyện');
  const bad = (by: string) => validateEvents([{ id: 'x', title: '', text: '', weight: 1, choices: [{ text: 'a', success: [{ do: 'book', by }] }] }], new Set());
  assert.deepEqual([bad('hop').length, bad('nguoi').length, bad('la').length, bad('t_kim').length], [0, 1, 1, 0]);
  const near: BookDef[] = [];
  for (let i = 0; i < 80; i++) {
    const run = createRun({ seed: `sk${i}`, name: 'a', gender: 'nam' }, W), p = run.player, realm = i % 6;
    Object.assign(p, { realm, bag: {} });
    run.place = at('thanh', i % 20);
    const n = addNpc(run, { id: 'n', name: 'Lý An', gender: 'nu', age: 60, talent: 1, realm: 3, place: run.place }), ctx = ctxOf(run);
    const draw = (e: Parameters<typeof applyEffects>[1]) => { p.bag = {}; applyEffects(ctx, e, { npc: n.id }); return Object.keys(p.bag).map((id) => BOOKS[id]); };
    for (const by of ['hop', 'noi', 'nguoi']) for (const kind of [undefined, 'tam', 'chieu'] as const) {
      const [b] = draw([{ do: 'book', by, kind }]);
      assert.ok(b && b.src.includes('su_kien') && (!kind || b.kind === kind) && b.need <= Math.max(1, realm));
      if (by === 'nguoi' && b.kind === 'chieu') assert.equal(b.school, npcPath(run.seed, n, W));
      if (by === 'hop' && kind === 'tam') near.push(b);
    }
    Object.assign(p, { books: {}, mach: { chieu: [] } });
    const [b] = draw([{ do: 'book', by: 'hop', kind: 'chieu', edition: 2, learn: true }]);
    assert.ok(b.edition === 2);
    assert.equal(p.books[b.id], realm >= 1 ? 1 : undefined, 'lĩnh ngộ thì học được ngay và thuần trọn');
  }
  assert.ok(near.length === 80);
  // Giá trong sự kiện theo cỡ việc ở nơi, vật theo phẩm.
  const run = createRun({ seed: 'co', name: 'a', gender: 'nam' }, W);
  run.player.realm = 7;
  const u = (kind: string) => { run.place = at(kind); return unit(run, W); };
  assert.ok(u('thon') < u('tran') && u('tran') < u('thanh') && u('thanh') < u('kinh'));
  assert.equal(u('kinh'), unitOf(7));
  run.player.bag = {};
  applyEffects(ctxOf(run), [{ do: 'item', id: 'thao', add: 2 }]);
  assert.deepEqual(run.player.bag, { 'thao.4': 2 });
  run.place = at('thon');
  applyEffects(ctxOf(run), [{ do: 'item', id: 'thao', add: 1 }]);
  assert.equal((run.player.bag as Record<string, number>)['thao.2'], 1);
  const cost = (n: number) => choiceBlock(run, { text: '', effects: [{ do: 'item', id: 'thao', add: -n }] }, W);
  assert.equal(cost(3), undefined);
  assert.match(cost(4)!, /Cần 4 linh thảo trung phẩm/);
  run.place = at('kinh');
  assert.match(cost(3)!, /Cần 3 linh thảo cực phẩm/, 'việc cỡ lớn không nhận phẩm thấp');
  run.place = at('thon');
  applyEffects(ctxOf(run), [{ do: 'item', id: 'thao', add: -2 }]);
  assert.deepEqual(run.player.bag, { 'thao.4': 1 }, 'trả phẩm thấp trước');
  assert.deepEqual([0, 1, 2, 3, 4, 5, 6, 9].map(gradeOf), [1, 1, 2, 2, 3, 3, 4, 4]);
  assert.ok(potency('tu', 1) === 1 && Math.abs(potency('tu', 2) - 0.3) < 1e-9 && potency('tu.4', 3) === 1);
});

// ---------- Trận ----------

test('thú triều ra thú chạy; nơi không có loài riêng không bốc cây yêu', () => {
  const flood = EVENTS.find((e) => e.id === 'thu_trieu')!;
  for (let i = 0; i < 160; i++) {
    const realm = 1 + (i % 8), g = game(`tt${i}`, (r) => { r.place = at(i % 2 ? 'quan' : 'thanh', i % 5); r.player.realm = realm; r.active = { id: flood.id }; });
    assert.ok(g.choose(0), g.message);
    for (const u of g.run!.battle!.units.slice(1)) assert.ok(isRunner(BEASTS[u.beast!]), u.beast);
    const ctx = ctxOf(createRun({ seed: `tc${i}`, name: 'a', gender: 'nam' }, W));
    for (const kind of ['thanh', 'quan', 'tong', 'tran']) for (const u of beastFoes(ctx, { realm: i % 10, stage: () => 0, k: 1, n: 1, place: W.place(at(kind)) })) assert.notEqual(u.beast, 'thu_yeu');
  }
  const seen = new Set<string>();
  for (let i = 0; i < 80; i++) seen.add(beastFoes(ctxOf(createRun({ seed: `r${i}`, name: 'a', gender: 'nam' }, W)), { realm: 5, stage: () => 0, k: 1, n: 1, place: W.place(at('rung')) })[0].beast!);
  assert.ok(seen.has('thu_yeu'), 'rừng vẫn có');
});

test('chiêu nhiều đòn: mỗi đòn phá một phân thân, đòn còn lại trúng người', () => {
  const run = createRun({ seed: 'pt', name: 'a', gender: 'nam' }, W);
  Object.assign(run.player, { realm: 3, stage: 1 });
  teach(run, 'kiem');
  const fight = (clones: number) => {
    const r = structuredClone(run), ctx = ctxOf(r);
    startBattle(ctx, { cause: { by: 'san' }, foes: beastFoes(ctx, { realm: 3, stage: () => 1, k: 3, n: 1, place: W.place(at('rung')), beast: 'bang_hung' }) });
    const f = r.battle!.units[1];
    if (clones) f.states.push({ id: 'phan_than', turns: clones, v: 0 });
    ctx.rng.chance = () => false;
    battleAct(ctx, { do: 'chieu', id: 'luu_thuy', target: f.key });
    const beats = r.battle!.beats;
    return { ne: beats.filter((x) => x.t === 'ne').length, hit: beats.filter((x) => x.t === 'mat' && x.to === f.key).length, left: f.states.length };
  };
  assert.deepEqual([0, 1, 2, 4].map(fight), [{ ne: 0, hit: 3, left: 0 }, { ne: 1, hit: 2, left: 0 }, { ne: 2, hit: 1, left: 0 }, { ne: 3, hit: 0, left: 1 }]);
});

// ---------- Bản lưu ----------

/** Dựng bản lưu đời 3 từ một kiếp mới. */
function v3(path: string, realm: number, stage: number, el = 'loi'): Record<string, unknown> {
  const d = JSON.parse(JSON.stringify(createRun({ seed: 'cu', name: 'Cũ', gender: 'nam' }, W))) as Record<string, unknown>;
  const p = d.player as Record<string, unknown>;
  for (const k of ['origin', 'scar', 'books', 'mach']) delete p[k];
  for (const k of ['bought', 'bids', 'cong', 'jobs', 'lent', 'home']) delete d[k];
  Object.assign(p, { path, el, realm, stage, fails: 2, bag: { thao: 3, pha: 1 }, progress: 0.4 });
  d.flags = { ky_danh: W.place(at('tong')).name, phaCanh: true };
  d.version = 3;
  return d;
}
const boxed = (d: unknown) => pack(d as RunState);

test('nâng bản lưu 3 → 4: chiêu đã mở thành sách toàn bản thuần trọn, đúng lối, đúng ô', () => {
  for (const path of PATH_IDS) for (const [realm, stage] of [[0, 0], [1, 0], [1, 2], [2, 0], [3, 1], [4, 0], [6, 2], [9, 3]]) {
    const run = unpack(boxed(v3(path, realm, stage))), p = run.player, want = npcSkills(path, realm, stage);
    assert.equal(run.version, SAVE_VERSION);
    // Bản đã quá trần thì đổi lấy chân bản, sức không tụt.
    assert.deepEqual(p.mach.chieu, want.map((s, i) => `s_${s}_${realm > [1, 1, 2, 3, 4][i] + 2 ? 3 : 2}`));
    if (realm <= 7) for (const id of p.mach.chieu) assert.ok(BOOKS[id].cap >= realm, id);
    assert.ok(run.log.some((l) => /Chiêu cũ nay nằm trong sách/.test(l.text)));
    for (const id of [...p.mach.chieu, 't_loi']) assert.deepEqual([p.bag[id], p.books[id]], [1, 1]);
    assert.equal(tamPower(p).total, 1, 'nhịp tu của kiếp cũ không tụt');
    assert.deepEqual([p.books.t_loi && 't_loi', p.origin, p.scar, p.path, (p as unknown as { fails?: number }).fails], ['t_loi', 'cu', 0, path, undefined]);
    assert.ok(p.mach.chieu.length <= slotsOf(realm));
    assert.equal(wayOf(p), want.length ? path : undefined);
    assert.deepEqual(playerUnit(run).skills, [...(realm ? [INNATE] : []), ...want]);
    assert.equal(p.bag[realm > 5 ? 'thao.4' : realm > 3 ? 'thao.3' : realm > 1 ? 'thao.2' : 'thao'], 3);
    assert.equal(breakPlan({ ...run, player: { ...p, progress: 1, stage: 3 } }).sources.some((s) => s.label === 'Đan phá cảnh'), realm < 9);
    for (const id of Object.keys(p.bag)) assert.ok(ITEM.has(id), id);
  }
  // Bản 1, 2 cũng lên được; nâng hai lần ra cùng kết quả.
  const two = v3('kiem', 2, 0);
  delete (two.player as Record<string, unknown>).path; delete (two.player as Record<string, unknown>).el;
  two.version = 2;
  const up = unpack(boxed(two));
  assert.deepEqual(up.player.mach.chieu, ['s_luu_thuy_2', 's_ngu_kiem_2', 's_canh_kim_2']);
  assert.deepEqual(unpack(pack(up)), up);
  const one = { ...two, version: 1 } as Record<string, unknown>;
  one.npcs = {};
  assert.equal(unpack(boxed(one)).version, SAVE_VERSION);
  const a = unpack(boxed(v3('doc', 5, 1)));
  assert.deepEqual(unpack(boxed(v3('doc', 5, 1))), a);
  assert.deepEqual(unpack(pack(a)), a);
});

test('bản lưu 4 → 5: kiếp thường giữ nguyên sách, kiếp cũ chuyển thì đổi bản quá trần; dự phòng đời 3 cũng được cất', () => {
  const four = (origin: string) => {
    const d = JSON.parse(JSON.stringify(createRun({ seed: 'bon', name: 'a', gender: 'nam' }, W))) as Record<string, unknown> & { player: RunState['player'] };
    delete d.exams; d.version = 4;
    Object.assign(d.player, { origin, realm: 5, bag: { s_luu_thuy_2: 1, s_pha_thien_2: 1 }, books: { s_luu_thuy_2: 1, s_pha_thien_2: 1 }, mach: { chieu: ['s_luu_thuy_2', 's_pha_thien_2'] } });
    return unpack(boxed(d));
  };
  assert.deepEqual([four('thu_dong').player.mach.chieu, four('thu_dong').exams], [['s_luu_thuy_2', 's_pha_thien_2'], {}]);
  const cu = four('cu').player;
  assert.deepEqual([cu.mach.chieu, cu.bag, cu.books], [['s_luu_thuy_3', 's_pha_thien_2'], { s_luu_thuy_3: 1, s_pha_thien_2: 1 }, { s_luu_thuy_3: 1, s_pha_thien_2: 1 }]);
  const store = new Mem(), raw = boxed(v3('kiem', 3, 0));
  store.setItem(KEY, '{"app":"tienlo2","sum":"x","body":"{}"}');
  store.setItem(BACKUP, raw);
  const g = new Game({ store, world: W, events: EVENTS, items: ITEMS });
  assert.ok(g.run);
  assert.equal(store.getItem(OLD3), raw);
});

test('nạp kiếp đời 3: cất nguyên bản một lần, đổi cờ ký danh sang mã nơi, đánh dở vẫn đánh tiếp', () => {
  const store = new Mem(), raw = boxed(v3('quy', 3, 1));
  store.setItem(KEY, raw);
  let g = new Game({ store, world: W, events: EVENTS, items: ITEMS });
  assert.equal(store.getItem(OLD3), raw);
  assert.match(g.message!, /Chiêu cũ nay nằm trong sách/);
  assert.equal(g.run!.flags.ky_danh, at('tong'));
  assert.ok(W.def.starts!.includes(g.run!.home!));
  assert.ok(g.rest(1), g.message);
  g = new Game({ store, world: W, events: EVENTS, items: ITEMS });
  assert.equal(store.getItem(OLD3), raw, 'chỉ cất một lần');
  store.setItem(KEY, boxed(v3('the', 1, 0)));
  load(store);
  assert.equal(store.getItem(OLD3), raw);
  // Tên nơi không còn thì bỏ cờ.
  const lost = v3('kiem', 1, 0);
  lost.flags = { ky_danh: 'Nơi không có' };
  g.importSave(boxed(lost));
  assert.equal(g.run!.flags.ky_danh, undefined);
  // Đang giao chiến lúc nâng: trận đã chụp chiêu, không có uy.
  const mid = game('mid', (r) => { r.player.realm = 3; r.place = at('hang'); teach(r, 'quy'); });
  assert.ok(mid.hunt());
  const d = v3('quy', 3, 0);
  d.battle = JSON.parse(JSON.stringify(mid.run!.battle));
  delete ((d.battle as { units: Record<string, unknown>[] }).units[0]).power;
  d.place = mid.run!.place;
  g.importSave(boxed(d));
  assert.ok(g.run!.battle, g.message);
  if (!g.run!.battle!.end) assert.ok(g.battle({ do: 'nhanh' }), g.message);
  assert.ok(g.battle({ do: 'dong' }), g.message);
});

// ---------- Bot sống từ 12 tuổi ----------

test('500 seed: có tâm pháp và chiêu đầu tiên trước tuổi 20, không kẹt Phàm Nhân', () => {
  let late = 0, stuck = 0, tam = 0, use: number[] = [];
  for (let i = 0; i < 500; i++) {
    const l = live(`s${i}`, { world: W, until: 1, steps: 400 });
    assert.ok(l.tamAge !== undefined && l.tamAge < 20 && l.skillAge !== undefined && l.skillAge < 20, `s${i}: ${l.tamAge} ${l.skillAge}`);
    if (l.game.run!.player.realm < 1) { stuck++; continue; }
    delete l.game.run!.active;
    study(l.game);
    const p = l.game.run!.player;
    if (tamPower(p).book) tam++;
    if (!p.mach.chieu.length) late++;
    use.push(l.game.run!.year - p.born);
  }
  use = use.sort((a, b) => a - b);
  console.log(`nhập Luyện Khí tuổi giữa ${use[use.length >> 1].toFixed(0)}, muộn nhất ${use.at(-1)!.toFixed(0)}; chết hoặc kẹt ở Phàm Nhân ${stuck}/500`);
  // Thiếu sách thì không kẹt: kiếp nào không nhập đạo được cũng là do xung kích hỏng hoặc chết dọc đường.
  assert.ok(stuck <= 10, `${stuck}`);
  assert.equal(tam, 500 - stuck);
  assert.equal(late, 0, 'vào Luyện Khí là có chiêu để đặt');
});

test('cân bằng theo bộ sách thật: bot sống từ 12 tuổi, cùng cảnh giới thắng 65–85%', () => {
  const kits: RunState['player'][][] = Array.from({ length: 10 }, () => []);
  const lives = Array.from({ length: 60 }, (_, i) => live(`n${i}`, { world: W, until: 6 }));
  for (const l of lives) for (const p of l.kits) kits[p.realm].push(p);
  const T = { ...W.place(at('rung')), danger: 3 };
  const rows: string[] = [];
  for (let r = 0; r <= 5; r++) {
    const l = kits[r], win = (mode: 'thu' | 'tu') => {
      let w = 0;
      for (let i = 0; i < 400; i++) {
        const run = createRun({ seed: `c${i}`, name: 'T', gender: 'nam' }, W), rng = keyed(run.seed, 'can');
        run.player = { ...structuredClone(l[i % l.length]), injury: 0, born: run.year - 20 };
        const p = run.player, ctx = ctxOf(run);
        const o = { realm: r, stage: () => Math.max(0, Math.min(3, p.stage + rng.int(-1, 1))), k: 0.93, n: 1, place: T };
        startBattle(ctx, { cause: { by: 'san' }, foes: mode === 'tu' ? humanFoes(ctx, o) : beastFoes(ctx, o), noFlee: true });
        if (!run.battle!.end) battleAct(ctx, { do: 'nhanh' });
        if (run.battle!.end === 'thang') w++;
      }
      return w / 400;
    };
    const a = win('thu'), b = win('tu');
    rows.push(`${REALMS[r].n} ${(a * 100).toFixed(0)}/${(b * 100).toFixed(0)}`);
    assert.ok(a >= 0.63 && a <= 0.87 && b >= 0.63 && b <= 0.87, `${REALMS[r].n}: ${a} ${b}`);
  }
  console.log('thắng yêu thú/tu sĩ cùng cảnh giới (%):', rows.join(', '));
  // Càng lên càng phải có thêm sách, và phần lớn sách là tự kiếm.
  const med = (x: number[]) => x.sort((a, b) => a - b)[x.length >> 1];
  const books = [1, 2, 3, 4].map((r) => med(lives.map((l) => l.marks[r]?.books).filter((x) => x !== undefined)));
  console.log('số sách giữa lúc vào Luyện Khí..Nguyên Anh:', books.join(', '));
  assert.ok(books[0] >= 2 && books[3] > books[0]);
});
