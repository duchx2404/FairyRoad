// Thế giới hồn sư, đợt H1: thức tỉnh, hồn lực, bình cảnh, săn hồn thú, hấp thu hồn hoàn.
// Mỗi file test chạy ở tiến trình riêng, nên đổi bộ luật ở đây không ảnh hưởng test tu tiên.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { autoAct, humanFoes, mindK, playerUnit, skillName, startBattle, tronChance, ttlTen } from '../src/core/battle.ts';
import { Rng } from '../src/core/rng.ts';
import { cucHan, honDanPlan, thanVi } from '../src/core/hon_dan.ts';
import type { Ctx } from '../src/core/state.ts';
import { boneKy, CHAN_THAN, CHAN_THAN_2, dinhVi, honKyAll, honKyOf, npcHonSuOf, rowOf } from '../src/core/hon_ky.ts';
import { biCuop, boneMods, coCanh, dropChance, flyRealm, honLucThem, namedHere, npcCot, oanNiem, oanRisk, rollBone, TACH_THUONG, tachBlock, vungTen, type Cot } from '../src/core/hon_cot.ts';
import { HON_THU_CO_TEN } from '../src/data/hon_su/hon_thu.ts';
import type { Ring } from '../src/core/thuc_tinh.ts';
import { SKILLS } from '../src/data/skills.ts';
import { atPeak, healYears, speed, TU_NGOAI } from '../src/core/cultivation.ts';
import { Game } from '../src/core/game.ts';
import { absorbPlan, chiSoThem, gapHonThu, gioiHan, namToRealm, vungOf } from '../src/core/hon_su.ts';
import { applyEffects, choiceBlock, failReason, validateEvents } from '../src/core/events.ts';
import { fromSeed } from '../src/core/rng.ts';
import { HS_EVENTS } from '../src/data/events_hon_su/index.ts';
import { ITEMS } from '../src/data/items.ts';
import type { Store } from '../src/core/save.ts';
import { createRun, hsPos, lifespan, type RunState } from '../src/core/state.ts';
import { thucTinh, TOC, voHon } from '../src/core/thuc_tinh.ts';
import { World, type WorldDef } from '../src/core/world.ts';
import { hsLevel, stageYears, useRules } from '../src/data/realms.ts';

useRules('hon_su');
const W = new World(JSON.parse(readFileSync(new URL('../src/data/world_hon_su.json', import.meta.url), 'utf8')) as WorldDef);
const named = (n: string) => W.def.places.find((p) => p.name === n)!;
class Mem implements Store {
  m = new Map<string, string>();
  getItem(k: string) { return this.m.get(k) ?? null; }
  setItem(k: string, v: string) { this.m.set(k, v); }
  removeItem(k: string) { this.m.delete(k); }
}
const SEEDS = Array.from({ length: 2000 }, (_, i) => `hs${i}`);
/** Seed đầu tiên thỏa điều kiện thức tỉnh. */
const seedWhere = (ok: (t: ReturnType<typeof thucTinh>) => boolean): string => SEEDS.find((s) => ok(thucTinh(s, W)))!;
const gameAt = (seed: string, place?: string, setup?: (run: RunState) => void): Game => {
  const g = new Game({ store: new Mem(), world: W, events: [] });
  g.newRun({ seed, name: 'Thử', gender: 'nam' }, (run) => { if (place) run.place = place; setup?.(run); });
  return g;
};

test('thức tỉnh: tất định, võ hồn có thật, nơi sinh có thật, tỉ lệ phẩm gần bảng đã duyệt', () => {
  assert.deepEqual(thucTinh('abc', W), thucTinh('abc', W));
  const pham = [0, 0, 0, 0, 0], all = SEEDS.map((s) => thucTinh(s, W));
  let zero = 0, than = 0, song = 0;
  for (const t of all) {
    const v = voHon(t.hs.vh)!;
    assert.ok(v, t.hs.vh);
    assert.ok(W.places.has(t.home), t.home);
    if (t.hs.vh2) { assert.ok(voHon(t.hs.vh2)); assert.ok(t.hs.tt >= 8); song++; }
    if (t.hs.tt === 0) zero++;
    if (v.tt20) than++; else pham[v.pham]++;
    if (t.xt === 'dich_he') assert.equal(W.place(t.home).name, TOC[t.hs.toc!].seat);
  }
  // Gia tộc kéo phẩm cao lên chút ít; người thường theo bảng 30/40/20/8/2.
  assert.ok(pham[0] / all.length > 0.2 && pham[0] / all.length < 0.35, `phế ${pham[0]}`);
  assert.ok(pham[1] / all.length > 0.3 && pham[1] / all.length < 0.45, `phổ thông ${pham[1]}`);
  assert.ok(zero / all.length > 0.02 && zero / all.length < 0.1, `phàm nhân ${zero}`);
  assert.ok(than < all.length * 0.03, `cấp thần ${than}`);
  assert.ok(song > 0);
});

test('gieo lại riêng: Đổi võ hồn giữ thân phận, Đổi thân phận giữ võ hồn', () => {
  const s = SEEDS.slice(0, 200);
  // Không gieo riêng: seed cũ ra đúng kiếp cũ.
  for (const x of s) assert.deepEqual(thucTinh(x, W, {}), thucTinh(x, W));
  // Seed võ hồn riêng: xuất thân, tộc, nơi sinh, tiền không đổi; võ hồn đổi được.
  let khac = 0;
  for (const [i, x] of s.entries()) {
    const a = thucTinh(x, W), b = thucTinh(x, W, { seed: `vh${i}` });
    assert.deepEqual([b.xt, b.hs.toc, b.home, b.stones], [a.xt, a.hs.toc, a.home, a.stones]);
    if (b.hs.vh !== a.hs.vh) khac++;
  }
  assert.ok(khac > s.length / 2, `võ hồn đổi ${khac}`);
  // Giữ võ hồn: thân phận theo seed mới, võ hồn, song sinh giữ; tiên thiên chỉ lên khi thành đích hệ.
  const goc = thucTinh(seedWhere((t) => !!t.hs.vh2), W).hs, giu = { vh: goc.vh, tt: goc.tt, vh2: goc.vh2 };
  for (const x of s) {
    const t = thucTinh(x, W, { giu }), r = createRun({ seed: x, name: 'a', gender: 'nam', voHon: { giu } }, W).player;
    assert.deepEqual([t.hs.vh, t.hs.vh2, r.hs!.vh, r.hs!.vh2], [goc.vh, goc.vh2, goc.vh, goc.vh2]);
    assert.ok(t.xt === 'dich_he' ? t.hs.tt >= goc.tt : t.hs.tt === goc.tt);
    assert.equal(r.origin, `hs:${thucTinh(x, W).xt}`);
  }
});

test('kiếp hồn sư: 6 tuổi năm 1000, cảnh giới theo tiên thiên', () => {
  assert.deepEqual(hsPos(0), { realm: 0, stage: 0, progress: 0 });
  assert.deepEqual(hsPos(0.5), { realm: 0, stage: 0, progress: 0.5 });
  assert.deepEqual(hsPos(7), { realm: 1, stage: 6, progress: 0 });
  assert.deepEqual(hsPos(10), { realm: 1, stage: 9, progress: 1 });
  assert.deepEqual(hsPos(20), { realm: 2, stage: 9, progress: 1 });
  const run = createRun({ seed: seedWhere((t) => t.hs.tt === 7), name: 'A', gender: 'nu' }, W);
  assert.equal(run.year - run.player.born, 6);
  assert.equal(hsLevel(run.player.realm, run.player.stage), 7);
  assert.ok(lifespan(run.player) >= 70 && lifespan(run.player) <= 90);
  assert.ok(run.player.hs && run.player.hs.rings.length === 0);
});

test('bế quan tới bình cảnh cấp 10 rồi dừng; không xung kích được', () => {
  const g = gameAt(seedWhere((t) => t.hs.tt >= 1 && t.hs.tt <= 5));
  const y0 = g.run!.year;
  assert.ok(g.cultivate(100), g.message);
  const p = g.run!.player;
  assert.ok(atPeak(g.run!));
  assert.equal(hsLevel(p.realm, p.stage), 10);
  assert.ok(g.run!.year - y0 < 1, `mất ${g.run!.year - y0} năm`);
  assert.equal(g.cultivate(1), false);
  assert.match(g.message!, /bình cảnh/);
  assert.equal(g.breakthrough(), false);
});

test('phàm nhân không tu được', () => {
  const g = gameAt(seedWhere((t) => t.hs.tt === 0));
  assert.equal(g.cultivate(1), false);
  assert.match(g.message!, /cơ duyên/);
  // Làm việc khác cũng không sinh ra hồn lực.
  assert.ok(g.rest(1), g.message);
  assert.deepEqual([g.run!.player.realm, g.run!.player.progress], [0, 0]);
});

test('làm việc khác vẫn tăng hồn lực, bằng ' + TU_NGOAI + ' tốc độ bế quan; tới bình cảnh thì dừng', () => {
  const seed = seedWhere((t) => t.hs.tt >= 1 && t.hs.tt <= 5), cap = (g: Game) => { const p = g.run!.player; return hsLevel(p.realm, p.stage) + p.progress; };
  const at = (lv: number) => gameAt(seed, undefined, (run) => { Object.assign(run.player, hsPos(lv)); run.player.injury = 0; });
  const tu = at(12), nghi = at(12);
  assert.ok(tu.cultivate(0.5), tu.message);
  assert.ok(nghi.rest(0.5), nghi.message);
  const a = cap(tu) - 12, b = cap(nghi) - 12;
  assert.ok(a > 0 && b > 0, `bế quan +${a}, tĩnh dưỡng +${b}`);
  assert.ok(Math.abs(b / a - TU_NGOAI) < 0.01, `tỉ lệ ${b / a}`);
  // Không cộng hai lần khi bế quan: bế quan nửa năm đúng bằng tốc độ × nửa năm.
  assert.ok(Math.abs(a - (0.5 * speed(at(12).run!, W)) / stageYears(2)) < 1e-6, `bế quan +${a}`);
  // Tu ngoài cũng lên cấp, nhưng gặp bình cảnh thì dừng, không vượt.
  const gan = at(19.9);
  assert.ok(gan.rest(5), gan.message);
  assert.ok(atPeak(gan.run!));
  assert.equal(hsLevel(gan.run!.player.realm, gan.run!.player.stage), 20);
});

test('hấp thu hồn hoàn qua bình cảnh; cấp thần cần bù hai vòng; làm việc khác thì hồn hoàn tan', () => {
  const g = gameAt(seedWhere((t) => t.hs.tt >= 1 && t.hs.tt <= 5));
  g.cultivate(100);
  const ring = { loai: 'man_da_la_xa', ten: 'Mạn Đà La Xà', nam: 300, huong: 'khong_che' as const };
  g.run!.vong = { ...ring };
  assert.equal(absorbPlan(g.run!, ring).fail, 0);
  const truoc = { ...g.run!.player.stats };
  assert.ok(g.absorb(true), g.message);
  assert.equal(g.run!.player.hs!.rings.length, 1);
  // Bốn thuộc tính đều tăng theo niên hạn (300 năm: +2); niên hạn càng cao càng nhiều.
  for (const k of ['can', 'ngo', 'than', 'khi'] as const) assert.equal(g.run!.player.stats[k], truoc[k] + 2, k);
  assert.deepEqual([10, 100, 300, 1000, 1500, 10000, 12000, 100000, 1000000].map(chiSoThem), [1, 1, 2, 3, 4, 10, 11, 32, 100]);
  assert.equal(hsLevel(g.run!.player.realm, g.run!.player.stage), 11);
  // Vượt giới hạn thì có rủi ro.
  assert.ok(absorbPlan(g.run!, { ...ring, nam: gioiHan(g.run!.player, 2) * 1.5 }).fail > 0.3);
  // Chưa tới bình cảnh: không giữ được.
  g.run!.vong = { ...ring };
  assert.equal(g.absorb(true), false);
  assert.ok(g.run!.vong);
  // Làm việc khác: tan.
  g.rest(1 / 12);
  assert.equal(g.run!.vong, undefined);

  const t = gameAt(seedWhere((x) => x.hs.tt === 20));
  assert.equal(hsLevel(t.run!.player.realm, t.run!.player.stage), 20);
  t.run!.vong = { ...ring };
  t.absorb(true);
  assert.equal(hsLevel(t.run!.player.realm, t.run!.player.stage), 20);
  t.run!.vong = { ...ring, nam: 500 };
  t.absorb(true);
  assert.equal(hsLevel(t.run!.player.realm, t.run!.player.stage), 21);
});

test('tinh thần lực: đầu cốt tăng; oán niệm hồn hoàn từ vạn năm, hồn thú hiến tế thì không có', () => {
  const ring = (nam: number, hienTe = false): Ring => ({ loai: 'lang', ten: 'Lang', nam, huong: 'cuong_cong', ...(hienTe && { hienTe }) });
  assert.equal(oanNiem(ring(9999)), 0);
  assert.equal(oanNiem(ring(10000)), 17);
  assert.equal(oanNiem(ring(100000)), 26);
  assert.equal(oanNiem(ring(100000, true)), 0);
  assert.equal(oanRisk(26, 24), 0.2);
  assert.equal(oanRisk(26, 28), 0);
  assert.equal(oanRisk(0, 1), 0);
  // Đầu cốt chủ về tinh thần lực; ngoại phụ thêm chút ít; vị trí khác không.
  const cot = (vi: number, nam: number): Cot => ({ ...ring(nam), vi });
  assert.equal(boneMods([cot(0, 100000)]).ttl, 9);
  assert.equal(boneMods([cot(6, 100000)]).ttl, 3);
  assert.equal(boneMods([cot(1, 100000), cot(2, 100000)]).ttl, 0);
  // Trận: chiêu tinh thần đọ tinh thần lực; chiêu khác và thế giới tu tiên (không có tinh thần lực) giữ nguyên.
  assert.equal(mindK({ ttl: 20 }, { ttl: 10 }, 'me'), 1.5);
  assert.equal(mindK({ ttl: 10 }, { ttl: 30 }, 'so'), 0.4);
  assert.equal(mindK({ ttl: 10 }, { ttl: 30 }, 'choang'), 1);
  assert.equal(mindK({}, { ttl: 30 }, 'me'), 1);

  // Hồn hoàn 2 vạn năm cho vòng 6: tinh thần lực quá yếu thì oán niệm phản phệ, có khi mất mạng; từ vạn năm hồn yếu
  // thì niên hạn chịu được cũng thấp đi (user 2026-12-07: xét cả tinh thần lực). Căn cốt 10 cho thân ở mức thường.
  const at = (seed: string, than: number) => gameAt(seed, undefined, (run) => {
    Object.assign(run.player, hsPos(60));
    run.player.stats.than = than;
    run.player.stats.can = 10;
    run.player.hs!.rings = Array.from({ length: 5 }, () => ring(1000));
    run.rng = fromSeed(seed).state;
  });
  const g0 = at('oan', 1), plan = absorbPlan(g0.run!, ring(20000));
  assert.ok(plan.fail > 0, 'hồn yếu: chịu được ít hơn 2 vạn năm');
  assert.equal(absorbPlan(at('oan', 10).run!, ring(20000)).fail, 0, 'thân, hồn ở mức thường: chịu đủ 2 vạn năm');
  assert.equal(plan.oan, 20);
  assert.equal(plan.ttl, 1 + 9);
  assert.ok(Math.abs(plan.mind - 0.6) < 1e-9, String(plan.mind));
  const seen = { thanh: 0, phan_phe: 0, chet: 0 };
  for (let i = 0; i < 60; i++) {
    const g = at(`oan${i}`, 1);
    g.run!.vong = ring(20000);
    g.absorb(true);
    const r = g.run!;
    if (r.dead) { seen.chet++; assert.match(r.dead.cause, /oán niệm|bạo thể/); }
    else if (r.player.hs!.rings.length === 6) seen.thanh++;
    else { seen.phan_phe++; assert.equal(r.player.stats.than, 1); assert.ok(r.player.injury >= 40); }
  }
  assert.ok(seen.thanh && seen.phan_phe && seen.chet, JSON.stringify(seen));
  // Thức hải bị tổn thương thì mất 1 tinh thần lực.
  for (let i = 0; ; i++) {
    const g = at(`tt${i}`, 12);
    g.run!.vong = ring(20000);
    g.absorb(true);
    assert.equal(g.run!.dead, undefined);
    if (g.run!.player.hs!.rings.length === 5) { assert.equal(g.run!.player.stats.than, 11); break; }
    assert.ok(i < 400);
  }
  // Hiến tế: tinh thần lực yếu mấy cũng không bị phản phệ.
  assert.equal(absorbPlan(g0.run!, ring(20000, true)).mind, 0);
  for (let i = 0; i < 20; i++) {
    const g = at(`ht${i}`, 1);
    g.run!.vong = ring(20000, true);
    assert.ok(g.absorb(true), g.message);
    assert.equal(g.run!.player.hs!.rings.length, 6);
  }
});

test('hấp thu hồn hoàn, dung hợp hồn cốt đều tăng hồn lực theo niên hạn, không vượt bình cảnh', () => {
  const ns = [10, 100, 1000, 10000, 100000, 1000000];
  ns.forEach((n, i) => i && assert.ok(honLucThem(n) > honLucThem(ns[i - 1])));
  assert.equal(honLucThem(10000), 2);
  // Hồn hoàn vòng 5 1 vạn năm ở bình cảnh cấp 50: qua bình cảnh lên cấp 51, cộng thêm 2 cấp. Tinh thần lực cao để oán niệm không phản phệ.
  const g = gameAt('hl', undefined, (run) => { Object.assign(run.player, hsPos(50), { stats: { ...run.player.stats, than: 30 } }); run.player.hs!.rings = Array.from({ length: 4 }, () => ({ loai: 'lang', ten: 'Lang', nam: 1000, huong: 'cuong_cong' as const })); });
  g.run!.vong = { loai: 'lang', ten: 'Lang', nam: 10000, huong: 'cuong_cong' };
  assert.ok(g.absorb(true), g.message);
  assert.equal(hsLevel(g.run!.player.realm, g.run!.player.stage), 53);
  // Hồn cốt 10 vạn năm: thêm 5 cấp, chặn ở bình cảnh cấp 60.
  g.run!.player.hs!.cotTui = [{ loai: 'lang', ten: 'Lang', nam: 100000, huong: 'cuong_cong', vi: 2 }, { loai: 'lang', ten: 'Lang', nam: 100000, huong: 'cuong_cong', vi: 3 }];
  // Dung hợp hồn cốt cũng tăng bốn thuộc tính theo niên hạn (10 vạn năm: +32); không giới hạn theo căn cốt, tinh thần lực.
  Object.assign(g.run!.player.stats, { can: 1, than: 1 });
  const truoc = { ...g.run!.player.stats };
  assert.ok(g.fuseBone(0), g.message);
  for (const k of ['can', 'ngo', 'than', 'khi'] as const) assert.equal(g.run!.player.stats[k], truoc[k] + 32, k);
  // +5 cấp từ hồn cốt; trong lúc dung hợp hồn lực vẫn tự tăng theo tốc độ tu luyện (chỉ số cao thì nhanh hơn) nên có thể nhỉnh hơn.
  const lv = hsLevel(g.run!.player.realm, g.run!.player.stage);
  assert.ok(lv >= 58 && lv <= 59, String(lv));
  assert.ok(g.fuseBone(0), g.message);
  assert.deepEqual([g.run!.player.realm, g.run!.player.stage, g.run!.player.progress], [6, 9, 1]);
});

test('cánh bay, tách hồn cốt, bị cướp, giết hồn sư thu hồn cốt', () => {
  const canh: Cot = { loai: 'lang', ten: 'Lục Dực Ám Kim Hổ', nam: 20000, huong: 'cuong_cong', vi: 6 };
  const g = gameAt('canh', undefined, (run) => { Object.assign(run.player, hsPos(25)); run.player.hs!.cot = [null, null, null, null, null, null, canh]; });
  const p = g.run!.player;
  assert.ok(coCanh(p));
  assert.equal(flyRealm(p), 10);
  assert.ok(!coCanh({ ...p, hs: { ...p.hs!, cot: [null, null, null, null, null, null, { ...canh, ten: 'Lang' }] } }));
  // Tự tách: khối về túi, thương theo vị trí; thương nặng quá thì không cho tách.
  p.hs!.cot![0] = { loai: 'lang', ten: 'Lang', nam: 5000, huong: 'cuong_cong', vi: 0 };
  p.injury = 60;
  assert.match(tachBlock(g.run!, 0)!, /mất mạng/);
  p.injury = 0;
  assert.ok(g.detachBone(0), g.message);
  assert.equal(g.run!.player.injury, TACH_THUONG.tu[0]);
  assert.equal(g.run!.player.hs!.cot![0], null);
  assert.equal(g.run!.player.hs!.cotTui!.length, 1);
  assert.ok(TACH_THUONG.tu.every((v, i) => v < TACH_THUONG.cuop[i]));
  assert.ok(TACH_THUONG.cuop[0] > TACH_THUONG.cuop[2] && TACH_THUONG.cuop[1] > TACH_THUONG.cuop[6]);
  // Bị cướp: mất khối quý nhất, thương nặng hơn; quá 100 thì chết.
  const ctxOf = (run: RunState): Ctx => ({ run, rng: new Rng(run.rng), events: new Map(), world: W, news: new Map() });
  const run = structuredClone(g.run!);
  run.player.hs!.cot![1] = { loai: 'lang', ten: 'Lang', nam: 90000, huong: 'cuong_cong', vi: 1 };
  run.player.injury = 0;
  const lost = biCuop(ctxOf(run));
  assert.equal(lost?.vi, 1);
  assert.equal(run.player.injury, TACH_THUONG.cuop[1]);
  assert.equal(run.dead, undefined);
  biCuop(ctxOf(run));
  assert.ok(run.dead, 'cướp thêm cánh khi đang thương 80 thì chết');
  // Hồn sư khác có hồn cốt theo cảnh giới; giết chết thì thu hết.
  const r = fromSeed('npc');
  assert.equal(npcCot(r, 3, [{ loai: 'lang', ten: 'Lang', nam: 500, huong: 'cuong_cong' }]), undefined);
  const k = Array.from({ length: 200 }, () => npcCot(r, 10, [{ loai: 'lang', ten: 'Lang', nam: 50000, huong: 'cuong_cong' }])).filter(Boolean).length;
  assert.ok(k > 120, `Phong Hào có hồn cốt ${k}/200`);
  for (let i = 0; ; i++) {
    assert.ok(i < 50);
    const h = gameAt(`giet${i}`, undefined, (x) => { Object.assign(x.player, hsPos(95)); });
    const ctx = ctxOf(h.run!);
    const list = humanFoes(ctx, { realm: 10, stage: () => 5, k: 1, n: 1, place: W.place(h.run!.place) });
    const cot = list[0].cot?.filter(Boolean) ?? [];
    if (!cot.length) continue;
    startBattle(ctx, { cause: { by: 'duong' }, foes: list });
    list[0].hp = 0;
    h.run!.battle!.end = 'thang';
    assert.ok(h.battle({ do: 'dong' }), h.message);
    assert.deepEqual(h.run!.player.hs!.cotTui, cot);
    break;
  }
  // Trận không sinh tử: kẻ thua còn sống, hỏi cướp; cướp từng khối, hay bỏ đi; làm việc khác là bỏ qua.
  for (let i = 0; ; i++) {
    assert.ok(i < 50);
    const h = gameAt(`cuop${i}`, undefined, (x) => { Object.assign(x.player, hsPos(95)); });
    const ctx = ctxOf(h.run!);
    const list = humanFoes(ctx, { realm: 10, stage: () => 5, k: 1, n: 1, place: W.place(h.run!.place) });
    const cot = list[0].cot?.filter(Boolean) ?? [];
    if (!cot.length) continue;
    startBattle(ctx, { cause: { by: 'duong' }, foes: list, lethal: false });
    list[0].hp = 0;
    h.run!.battle!.end = 'thang';
    assert.ok(h.battle({ do: 'dong' }), h.message);
    assert.equal(h.run!.player.hs!.cotTui ?? undefined, undefined);
    assert.equal(h.run!.cuopCot!.length, cot.length);
    assert.ok(h.robBone(0), h.message);
    assert.deepEqual(h.run!.player.hs!.cotTui, [cot[0]]);
    if (h.run!.cuopCot) {
      assert.ok(h.robBone(), h.message);
      assert.equal(h.run!.cuopCot, undefined);
    }
    break;
  }
  // Người quen: hận ngươi, mất hẳn khối ấy.
  const h = gameAt('cuop_npc', undefined, (x) => { Object.assign(x.player, hsPos(60)); });
  const n = Object.values(h.run!.npcs)[0];
  const a0 = n.affinity;
  h.run!.cuopCot = [{ ten: n.name, npc: n.id, cot: { loai: 'lang', ten: 'Lang', nam: 30000, huong: 'cuong_cong', vi: 2 } }];
  assert.ok(h.robBone(0), h.message);
  const m = h.run!.npcs[n.id];
  assert.deepEqual(m.matCot, [2]);
  assert.equal(m.affinity, Math.max(-100, a0 - 80));
  assert.equal(h.run!.cuopCot, undefined);
  h.run!.cuopCot = [{ ten: n.name, npc: n.id, cot: { loai: 'lang', ten: 'Lang', nam: 30000, huong: 'cuong_cong', vi: 3 } }];
  h.rest(1 / 12);
  assert.equal(h.run!.cuopCot, undefined);
});

test('cấp 99 là cực hạn, chín hồn hoàn là hết; hồn đan ngưng tụ ở cấp 99, có thể hỏng, tối đa 3, Thần vị theo số hồn đan', () => {
  const nine = Array.from({ length: 9 }, () => ({ loai: 'lang', ten: 'Lang', nam: 50000, huong: 'cuong_cong' as const }));
  const g = gameAt('dan', undefined, (run) => { Object.assign(run.player, hsPos(98.5)); run.player.hs!.rings = nine.map((r) => ({ ...r })); });
  g.cultivate(100);
  const p = () => g.run!.player;
  assert.equal(hsLevel(p().realm, p().stage), 99);
  assert.equal(p().progress, 1);
  assert.ok(cucHan(g.run!));
  assert.equal(g.cultivate(1), false);
  assert.match(g.message!, /cực hạn/);
  // Không nhận vòng thứ mười.
  assert.match(absorbPlan(g.run!, nine[0]).block!, /Đã đủ 9 hồn hoàn/);
  // Thần vị: 1 hồn đan cấp 3, 2 cấp 2, 3 cấp 1.
  assert.deepEqual([thanVi(0), thanVi(1), thanVi(2), thanVi(3)], [undefined, 3, 2, 1]);
  // Ngưng tụ: chưa tới 99 thì không được; thương nặng thì không được; tỉ lệ viên sau thấp hơn.
  assert.match(honDanPlan({ ...g.run!, player: { ...p(), ...hsPos(95) } }).block!, /cấp 99/);
  assert.match(honDanPlan({ ...g.run!, player: { ...p(), injury: 60 } }).block!, /Thương thế/);
  const c1 = honDanPlan(g.run!).chance;
  assert.ok(c1 > honDanPlan({ ...g.run!, player: { ...p(), hs: { ...p().hs!, honDan: 1 } } }).chance);
  // Thử nhiều lần: có thành, có hỏng; hỏng thì thương và tụt về cấp 98; thành thì thân thể ×1,3 mỗi viên.
  let thanh = 0, hong = 0;
  for (let i = 0; i < 40; i++) {
    const h = gameAt(`dan${i}`, undefined, (run) => { Object.assign(run.player, hsPos(98.5)); run.player.hs!.rings = nine.map((r) => ({ ...r })); run.rng = fromSeed(`dan${i}`).state; });
    h.cultivate(100);
    const hp0 = playerUnit(h.run!).maxHp;
    assert.ok(h.condense(), h.message);
    const q = h.run!.player;
    if (q.hs!.honDan === 1) {
      thanh++;
      assert.ok(Math.abs(playerUnit(h.run!).maxHp / hp0 - 1.3) < 0.01);
    } else {
      hong++;
      assert.equal(hsLevel(q.realm, q.stage), 98);
      assert.equal(q.injury, 40);
    }
  }
  assert.ok(thanh && hong, `thành ${thanh}, hỏng ${hong}`);
  const full = gameAt('dan_du', undefined, (run) => { Object.assign(run.player, hsPos(98.5)); run.player.hs!.honDan = 3; });
  assert.match(honDanPlan(full.run!).block!, /Đã đủ 3 hồn đan/);
  // Có hồn đan: hồi phục nhanh thêm 50% (lành thương, hồi hồn lực trong trận); không cộng dồn theo số viên.
  const khong = gameAt('hoi', undefined, (run) => { Object.assign(run.player, hsPos(98.5), { injury: 60 }); });
  const co = gameAt('hoi', undefined, (run) => { Object.assign(run.player, hsPos(98.5), { injury: 60 }); run.player.hs!.honDan = 2; });
  assert.ok(Math.abs(healYears(khong.run!.player) / healYears(co.run!.player) - 1.5) < 1e-9);
  assert.ok(Math.abs(playerUnit(co.run!).regen / playerUnit(khong.run!).regen - 1.5) < 0.02);
  khong.rest(1); co.rest(1);
  assert.ok(Math.abs((60 - co.run!.player.injury) / (60 - khong.run!.player.injury) - 1.5) < 1e-6);
});

test('Đế Thiên có 2 hồn đan, mạnh hơn Thâm Hải Ma Kình Vương; Thiên Mộng Băng Tàm yếu đánh, tinh thần lực cao, hay lẩn mất', () => {
  const foe = (id: string, seed = 'ten') => {
    const g = gameAt(seed, undefined, (run) => { Object.assign(run.player, hsPos(95)); run.thuTen = id; run.flags[`thu_ten:${id}`] = 'gap'; run.rng = fromSeed(seed).state; });
    g.meetNamed(true);
    return { g, f: g.run!.battle?.units.find((u) => u.side === 'dich') };
  };
  const de = foe('de_thien').f!, kinh = foe('tham_hai_ma_kinh_vuong').f!, long = foe('ngan_long_vuong').f!;
  assert.ok(de.maxHp > kinh.maxHp * 1.2, `${de.maxHp} / ${kinh.maxHp}`);
  assert.ok(long.maxHp > de.maxHp, 'Ngân Long Vương ba hồn đan mạnh nhất');
  // Từ 40 vạn năm đều có hồn đan: 1–2, riêng Ngân Long Vương 3.
  for (const t of HON_THU_CO_TEN) assert.equal(!!t.honDan, t.nam >= 400000, t.ten);
  assert.equal(HON_THU_CO_TEN.find((x) => x.id === 'ngan_long_vuong')!.honDan, 3);
  const t = HON_THU_CO_TEN.find((x) => x.id === 'thien_mong_bang_tam')!;
  assert.ok(ttlTen(t) > ttlTen(HON_THU_CO_TEN.find((x) => x.id === 'tham_hai_ma_kinh_vuong')!) + 15);
  let tron = 0, danh = 0;
  for (let i = 0; i < 40; i++) {
    const { g, f } = foe('thien_mong_bang_tam', `tm${i}`);
    if (f) { danh++; assert.ok(f.maxHp < kinh.maxHp * 0.6); } else { tron++; assert.match(g.outcome!.text[0], /lẩn/); assert.equal(g.run!.flags['thu_ten:thien_mong_bang_tam'], undefined, 'lẩn mất thì còn gặp lại'); }
  }
  assert.ok(tron > danh && danh > 0, `trốn ${tron}, đánh ${danh}`);
  // Tinh thần lực cao thì khó lừa hơn.
  const g = gameAt('tm_ttl', undefined, (run) => { Object.assign(run.player, hsPos(95)); });
  const lo = tronChance(g.run!, t);
  g.run!.player.stats.than = 40;
  assert.ok(tronChance(g.run!, t) < lo);
});

test('đi xa (user chốt): chừng 30% chuyến có chuyện, tối đa một lần; xử lý xong tự đi tiếp tới đích', () => {
  const VHD = W.def.places.find((p) => p.name === 'Võ Hồn Điện')!.id, THT = W.def.places.find((p) => p.name === 'Thánh Hồn Thôn')!.id;
  let chan = 0;
  for (let i = 0; i < 60; i++) {
    const g = new Game({ store: new Mem(), world: W, events: HS_EVENTS });
    g.newRun({ seed: `dixa${i}`, name: 'Thử', gender: 'nam' }, (run) => {
      run.place = VHD;
      Object.assign(run.player, hsPos(30));
      run.player.stones = 100;
      for (const p of W.def.places) run.map[p.id] = 'den';
    });
    assert.ok(g.travel(THT), g.message);
    let lan = 0;
    for (let k = 0; k < 10 && (g.run!.battle || g.run!.active) && !g.run!.dead; k++) {
      if (k === 0) lan++;
      const run = g.run!;
      if (run.battle) { if (!run.battle.end) run.battle.end = 'thang'; assert.ok(g.battle({ do: 'dong' }), g.message); }
      else { let ok = false; for (let c = 0; c < 4 && !ok; c++) ok = g.choose(c); assert.ok(ok, g.message); }
    }
    chan += lan;
    if (!g.run!.dead && !g.run!.battle && !g.run!.active) assert.equal(g.run!.place, THT, `chuyến ${i}: phải tới đích`);
  }
  assert.ok(chan >= 10 && chan <= 28, `bị chặn ${chan}/60 chuyến`);
});

test('sự kiện hồn sư nói tiền bằng hồn tệ, không phải linh thạch', () => {
  const g = gameAt('tien', undefined, (run) => { run.player.stones = 0; });
  const why = choiceBlock(g.run!, { text: 'Nộp tiền', effects: [{ do: 'pay', add: -3 }] }, W)!;
  assert.match(why, /^Cần .*kim/);
  assert.doesNotMatch(why, /linh thạch/);
  assert.match(choiceBlock(g.run!, { text: 'Trả', need: { stones: 5 } }, W)!, /^Cần 5 kim/);
});

test('lô 6: sự kiện nhòm ngó hồn cốt chỉ đến với người có hồn cốt; nộp khối kém, bán khối quý, bay đi cần cánh', () => {
  const ev = (id: string) => HS_EVENTS.find((e) => e.id === id)!;
  const g = gameAt('lo6', undefined, (run) => { Object.assign(run.player, hsPos(55)); });
  assert.equal(ev('hs_san_cot_chan_duong').when!.cot, 1);
  assert.match(failReason(g.run!, { cot: 1 }, W)!, /hồn cốt/);
  const bone = (vi: number, nam: number): Cot => ({ loai: 'lang', ten: 'Lang', nam, huong: 'cuong_cong', vi });
  const run = g.run!;
  run.player.hs!.cot = [bone(0, 50000), null, bone(2, 3000), null, bone(4, 3000), null, null];
  assert.equal(failReason(run, { cot: 1 }, W), undefined);
  // Bay đi cần cánh.
  const bay = ev('hs_san_cot_chan_duong').choices.find((x) => x.text === 'Bay đi')!;
  assert.match(failReason(run, bay.need, W)!, /cánh/);
  // Nộp khối kém nhất: niên hạn thấp nhất, ngang thì chỗ ít đau (tay trước chân như nhau, lấy vị trí đầu tiên).
  const ctx: Ctx = { run, rng: new Rng(run.rng), events: new Map(), world: W, news: new Map() };
  run.player.injury = 0;
  applyEffects(ctx, [{ do: 'boneGive', pick: 'kem' }]);
  assert.equal(run.player.hs!.cot![2], null);
  assert.equal(run.player.injury, TACH_THUONG.tu[2]);
  // Bán khối quý nhất: đầu cốt 5 vạn năm.
  applyEffects(ctx, [{ do: 'boneGive', pick: 'quy' }]);
  assert.equal(run.player.hs!.cot![0], null);
  // Khối đã giao đi không về túi.
  assert.equal((run.player.hs!.cotTui ?? []).length, 0);
});

test('mốc user chốt: cấp 95 có 3 vòng trên 10 vạn năm đủ sức đánh 79 vạn chưa hồn đan và 40 vạn 1 hồn đan, không đánh được con 2 hồn đan', () => {
  const MOC: [string, number, number][] = [['m79_0', 790000, 0], ['m40_1', 400000, 1], ['m40_2', 400000, 2]];
  const LOAI = ['ta_nhan_bao_quan', 'am_kim_khung_trao_hung'];
  const fake = MOC.flatMap(([id, nam, honDan]) => LOAI.map((loai, j) => ({ id: `${id}_${j}`, ten: id, loai, nam, vung: 'Tinh Đấu Đại Sâm Lâm (lõi)', ghi: '', honDan })));
  HON_THU_CO_TEN.push(...fake);
  try {
    const ba = [300, 700, 1500, 4000, 10000, 18000, 120000, 150000, 200000];
    const wins = (id: string) => {
      let n = 0;
      for (let j = 0; j < LOAI.length; j++) for (let i = 0; i < 10; i++) {
        const g = gameAt(`moc${i}`, undefined, (run) => {
          Object.assign(run.player, hsPos(95));
          const hop = voHon(run.player.hs!.vh)!.hop;
          run.player.hs!.rings = ba.map((nam, k) => ({ loai: 'lang', ten: 'Lang', nam, huong: hop[k % hop.length] }));
          run.thuTen = `${id}_${j}`; run.rng = fromSeed(`moc_r${i}`).state;
        });
        g.meetNamed(true);
        g.battle({ do: 'nhanh' });
        if (g.run!.battle?.end === 'thang') n++;
      }
      return n;
    };
    const [a, b, c2] = MOC.map(([id]) => wins(id));
    assert.ok(a >= 6 && a <= 17, `79 vạn chưa hồn đan: ${a}/20`);
    assert.ok(b >= 6 && b <= 17, `40 vạn 1 hồn đan: ${b}/20`);
    // User 2026-12-05: hồn hoàn 10 vạn năm cho hai hồn kỹ đủ sức; chấp nhận thỉnh thoảng thắng con 2 hồn đan (đo 12/60).
    assert.ok(c2 <= 7, `40 vạn 2 hồn đan: ${c2}/20`);
  } finally {
    HON_THU_CO_TEN.splice(HON_THU_CO_TEN.length - fake.length, fake.length);
  }
});

test('vùng săn và sức hồn thú theo niên hạn', () => {
  assert.equal(vungOf(named('Liệp Hồn Sâm Lâm'), W), 'liep_hon');
  assert.equal(vungOf(named('Tinh Đấu Đại Sâm Lâm (vùng lõi)'), W), 'td_loi');
  assert.equal(vungOf(named('Lạc Nhật Sâm Lâm'), W), 'lac_nhat');
  assert.equal(vungOf(named('Thiên Đấu Thành'), W), undefined);
  let last = 0;
  for (const nam of [10, 50, 100, 400, 1000, 5000, 10000, 50000, 100000]) {
    const { realm, stage } = namToRealm(nam), lv = realm * 10 + stage;
    assert.ok(lv >= last, `${nam}`);
    last = lv;
  }
  assert.equal(namToRealm(100000).realm, 10);
});

test('sự kiện hồn sư: hợp lệ, không dùng thứ của tu tiên, đánh được, dò xét chơi được nhiều kiếp', () => {
  assert.deepEqual(validateEvents(HS_EVENTS, new Set(ITEMS.map((i) => i.id))), []);
  for (const e of HS_EVENTS) for (const ch of e.choices) for (const ef of [...(ch.effects ?? []), ...(ch.success ?? []), ...(ch.failure ?? []), ...(ch.partial ?? [])]) {
    assert.ok(!['demon', 'item', 'book', 'rare'].includes(ef.do), `${e.id}: ${ef.do}`);
  }
  // Mọi lựa chọn đánh nhau dựng được trận và đóng được.
  for (const e of HS_EVENTS) e.choices.forEach((ch, i) => {
    if (!ch.fight) return;
    const g = new Game({ store: new Mem(), world: W, events: HS_EVENTS });
    g.newRun({ seed: e.id, name: 'Thử', gender: 'nam' }, (run) => { Object.assign(run.player, hsPos(15)); run.player.hs!.rings.push({ loai: 'lang', ten: 'Lang', nam: 50, huong: 'man_cong' }); });
    g.run!.active = { id: e.id };
    assert.ok(g.choose(i), `${e.id}: ${g.message}`);
    finish(g);
    assert.equal(g.run!.battle, undefined, e.id);
  });
  // Dò xét nhiều lần ở thành và thôn: luôn gặp chuyện hoặc báo hết chuyện, không lỗi.
  let seen = 0;
  for (const name of ['Thiên Đấu Thành', 'Thánh Hồn Thôn', 'Nặc Đinh Thành']) {
    const g = new Game({ store: new Mem(), world: W, events: HS_EVENTS });
    g.newRun({ seed: `do${name}`, name: 'Thử', gender: 'nu' }, (run) => { run.place = named(name).id; Object.assign(run.player, hsPos(15)); });
    for (let i = 0; i < 30 && !g.run!.dead; i++) {
      if (!g.explore()) break;
      for (let j = 0; j < 4 && g.run!.active; j++) {
        const def = g.events.get(g.run!.active.id)!;
        assert.ok(g.choose(def.choices.length - 1) || g.choose(0), `${def.id}: ${g.message}`);
        finish(g);
      }
      if (g.run!.vong) g.absorb(false);
      seen++;
    }
  }
  assert.ok(seen >= 10, `chỉ gặp ${seen} chuyện`);
});

test('chuỗi thú triều: điềm báo → tràn tới → con đầu đàn → sau thú triều', () => {
  // Giữ thành thua thì bỏ qua con đầu đàn, đi thẳng tới sau thú triều; thử nhiều kiếp tới khi có trọn bốn bước.
  const seen: string[] = [];
  for (let i = 0; i < 60 && !(seen.includes('hs_thu_trieu_vuong') && seen.includes('hs_thu_trieu_sau')); i++) {
    const g = new Game({ store: new Mem(), world: W, events: HS_EVENTS });
    g.newRun({ seed: `tt${i}`, name: 'Thử', gender: 'nam' }, (run) => { run.place = named('Nặc Đinh Thành').id; Object.assign(run.player, hsPos(35)); run.player.hs!.rings.push(...Array.from({ length: 3 }, () => ({ loai: 'lang', ten: 'Lang', nam: 50, huong: 'man_cong' as const }))); });
    g.run!.active = { id: 'hs_thu_trieu_diem' };
    seen.length = 0;
    // Luôn chọn lựa chọn đầu (báo, giữ thành, đánh, dựng lại thành); chờ chuyện về sau bằng tĩnh dưỡng.
    for (let step = 0; step < 40 && !g.run!.dead; step++) {
      if (g.run!.active) {
        seen.push(g.run!.active.id);
        assert.ok(g.choose(0), g.message);
        // Test kiểm chuỗi nối đúng, không kiểm sức: trận nào cũng cho thắng rồi đóng.
        if (g.run!.battle) { g.run!.battle.end = 'thang'; assert.ok(g.battle({ do: 'dong' }), g.message); }
        if (g.run!.vong) g.absorb(false);
      } else if (!g.rest(0.05)) break;
      if (seen.includes('hs_thu_trieu_sau') && !g.run!.active) break;
    }
  }
  assert.deepEqual(seen.filter((id) => id.startsWith('hs_thu_trieu')), ['hs_thu_trieu_diem', 'hs_thu_trieu_toi', 'hs_thu_trieu_vuong', 'hs_thu_trieu_sau']);
});

test('hồn kỹ: mỗi vòng một chiêu (từ 10 vạn năm hai chiêu) không trùng, vòng 7 là Võ Hồn Chân Thân, niên hạn cao mạnh hơn, người khác cũng có', () => {
  const H: Ring['huong'][] = ['cuong_cong', 'man_cong', 'khong_che', 'doc', 'phong_ngu', 'tu_cuong', 'phu_tro', 'tri_lieu'];
  for (const h of H) {
    const rings = Array.from({ length: 9 }, (_, i): Ring => ({ loai: 'lang', ten: 'Lang', nam: [300, 700, 1500, 4000, 10000, 18000, 40000, 80000, 100000][i], huong: h }));
    const ky = honKyOf(rings, 'thiet_kiem');
    // Vòng 9 là 10 vạn năm: hai hồn kỹ, chiêu thứ hai đủ sức như chiêu thứ nhất.
    assert.equal(ky.length, 10, h);
    assert.equal(new Set(ky.map((x) => x.id)).size, 10, h);
    assert.equal(ky[9].thu, 'Đệ cửu hồn kỹ thứ hai');
    assert.equal(ky[9].vong, 9);
    assert.equal(ky[9].power, ky[8].power, h);
    assert.ok(ky.every((x) => SKILLS[x.id]), h);
    assert.equal(ky[6].id, CHAN_THAN);
    assert.equal(ky[0].thu, 'Đệ nhất hồn kỹ');
    // Tên riêng theo võ hồn: hai chữ đầu tên võ hồn + tên tác dụng; vòng 7 là "<võ hồn> Chân Thân".
    assert.match(ky[0].ten, /^Thiết Kiếm \S+ \S+$/);
    assert.equal(ky[6].ten, 'Thiết Kiếm Chân Thân');
    assert.equal(new Set(ky.map((x) => x.ten)).size, 10, h);
    assert.ok(ky[8].power > ky[0].power);
  }
  // Hợp võ hồn thì mạnh hơn.
  const vh = voHon('thiet_kiem')!, hop = vh.hop[0], khac = H.find((h) => !vh.hop.includes(h))!;
  assert.ok(honKyOf([{ loai: '', ten: '', nam: 300, huong: hop }], vh.id)[0].power > honKyOf([{ loai: '', ten: '', nam: 300, huong: khac }], vh.id)[0].power);
  // Người chơi vào trận có đúng các hồn kỹ, gọi theo tên hồn kỹ.
  const g = gameAt('hk', named('Liệp Hồn Sâm Lâm').id, (run) => {
    Object.assign(run.player, hsPos(25));
    run.player.hs!.rings = [{ loai: 'lang', ten: 'Lang', nam: 300, huong: 'cuong_cong' }, { loai: 'lang', ten: 'Lang', nam: 600, huong: 'khong_che' }];
  });
  const u = playerUnit(g.run!);
  assert.equal(u.skills.length, 3);
  assert.equal(skillName(u, u.skills[1]), honKyOf(g.run!.player.hs!.rings, g.run!.player.hs!.vh)[0].ten);
  // Thế giới hồn sư không có hệ ngũ hành.
  assert.equal(u.el, undefined);
  // NPC hồn sư: số vòng theo cảnh giới, tất định.
  assert.deepEqual(npcHonSuOf('s', 'n1', 5), npcHonSuOf('s', 'n1', 5));
  assert.equal(npcHonSuOf('s', 'n1', 5).rings.length, 4);
  assert.equal(npcHonSuOf('s', 'n1', 1).rings.length, 0);
});

test('song sinh: dãy thứ hai hấp thu lúc nào cũng được, không vượt dãy chính, không qua bình cảnh, thêm hồn kỹ không trùng', () => {
  const seed = seedWhere((t) => !!t.hs.vh2);
  const g = gameAt(seed);
  const hs = g.run!.player.hs!;
  assert.ok(hs.vh2 && hs.rings2);
  const ring = { loai: 'lang', ten: 'Lang', nam: 300, huong: 'cuong_cong' as const };
  // Chưa có vòng nào ở dãy chính thì dãy song sinh chưa nhận.
  g.run!.vong = { ...ring };
  assert.equal(g.absorb(true, 2), false);
  // Đưa dãy chính lên hai vòng.
  Object.assign(g.run!.player, hsPos(25));
  g.run!.player.hs!.rings = [{ ...ring }, { ...ring, nam: 600, huong: 'khong_che' }];
  const lv = hsLevel(g.run!.player.realm, g.run!.player.stage);
  for (const nam of [200, 500]) {
    g.run!.vong = { ...ring, nam };
    assert.ok(g.absorb(true, 2), g.message);
  }
  assert.equal(g.run!.player.hs!.rings2!.length, 2);
  // Hồn hoàn dãy song sinh cũng tăng hồn lực, nhưng không qua bình cảnh (không đổi cảnh giới).
  const p = g.run!.player, gained = p.stage + p.progress - (hsPos(25).stage + hsPos(25).progress);
  assert.ok(Math.abs(gained - honLucThem(200) - honLucThem(500)) < 1e-9, String(gained));
  assert.ok(hsLevel(p.realm, p.stage) > lv && p.realm === hsPos(25).realm);
  Object.assign(p, { realm: 3, stage: 9, progress: 0.5 });
  p.hs!.rings2 = p.hs!.rings2!.slice(0, 1);
  g.run!.vong = { ...ring, nam: 700 };
  assert.ok(g.absorb(true, 2), g.message);
  const q = g.run!.player;
  assert.deepEqual([q.realm, q.stage, q.progress], [3, 9, 1]);
  g.run!.vong = { ...ring };
  assert.equal(g.absorb(true, 2), false);
  assert.match(g.message!, /không được nhiều vòng hơn/);
  // Hồn kỹ hai dãy không trùng chiêu; chân thân của dãy hai có id riêng.
  const all = honKyAll({ vh: 'thiet_kiem', rings: Array(7).fill(ring), vh2: 'moc_thuan', rings2: Array(7).fill(ring) });
  const ids = [...all.chinh, ...all.song].map((x) => x.id);
  assert.equal(new Set(ids).size, 14);
  assert.ok(ids.includes(CHAN_THAN) && ids.includes(CHAN_THAN_2));
  assert.ok(all.song[0].ten.startsWith(voHon('moc_thuan')!.ten.split(' ').slice(0, 2).join(' ')));
  // Trong trận có đủ hồn kỹ của cả hai dãy.
  assert.equal(playerUnit(g.run!).skills.length, 1 + 2 + 2);
});

test('định vị và đồng đội: thú triều cả thành cùng đánh, địch nhắm hàng trước nhiều nhất', () => {
  // Định vị theo hướng chiếm nhiều nhất trong hồn hoàn; chưa có vòng thì theo võ hồn.
  const r = (huong: Ring['huong']): Ring => ({ loai: '', ten: '', nam: 300, huong });
  assert.equal(dinhVi('thiet_kiem', [r('tri_lieu'), r('tri_lieu'), r('cuong_cong')]), 'tri_lieu');
  assert.equal(rowOf('thiet_kiem', [r('phong_ngu')]), 0);
  assert.equal(rowOf('thiet_kiem', [r('phu_tro'), r('tri_lieu')]), 2);
  assert.equal(dinhVi('thiet_kiem', []), voHon('thiet_kiem')!.hop[0]);
  // Trận giữ thành: người chơi + 3 hồn sư giữ thành, 4 hồn thú.
  const hits = [0, 0, 0];
  let mixed = 0;
  for (let i = 0; i < 25; i++) {
    const g = new Game({ store: new Mem(), world: W, events: HS_EVENTS });
    g.newRun({ seed: `dv${i}`, name: 'Thử', gender: 'nam' }, (run) => { Object.assign(run.player, hsPos(35)); run.player.hs!.rings = [r('tri_lieu'), r('phu_tro'), r('tri_lieu')]; });
    g.run!.active = { id: 'hs_thu_trieu_toi', from: g.run!.place };
    assert.ok(g.choose(0), g.message);
    const b = g.run!.battle!;
    assert.equal(b.units.filter((u) => u.side === 'ta').length, 4);
    assert.equal(b.units.filter((u) => u.side === 'dich').length, 4);
    assert.ok(b.units.filter((u) => u.side === 'ta' && !u.player).every((u) => u.name.startsWith('Hồn sư giữ thành') && u.row !== undefined));
    assert.equal(b.units.find((u) => u.player)!.row, 2);
    const rows = new Map(b.units.map((u) => [u.key, u.row ?? 1]));
    if (new Set(b.units.filter((u) => u.side === 'ta').map((u) => u.row)).size > 1) mixed++;
    g.battle({ do: 'nhanh' });
    // Đếm đòn hồn thú nhắm vào từng hàng (chỉ đòn đầu mỗi hiệp, trước khi hàng trước gục).
    for (const x of g.run!.battle!.beats) if (x.t === 'chieu' && x.who?.startsWith('d') && x.to && !x.to.startsWith('d') && rows.has(x.to)) hits[rows.get(x.to)!]++;
    if (g.run!.battle) g.battle({ do: 'dong' });
  }
  assert.ok(mixed > 10, `ít trận có nhiều hàng: ${mixed}`);
  // Người chơi trị liệu đứng hàng sau: hàng trước hứng nhiều đòn hơn hàng sau.
  assert.ok(hits[0] > hits[2], `đòn vào hàng trước ${hits[0]}, hàng sau ${hits[2]}`);
});

test('hồn cốt: tỉ lệ rơi, dung hợp mất thời gian, thay khối cũ, tăng chỉ số, ban hồn kỹ, phàm nhân có hồn lực', () => {
  assert.deepEqual([500, 2000, 20000, 60000, 100000].map(dropChance), [0, 0.03, 0.08, 0.2, 1]);
  const bone = (vi: number, nam: number, huong: Ring['huong'] = 'cuong_cong'): Cot => ({ loai: 'lang', ten: 'Lang', nam, huong, vi });
  // Dung hợp: mất thời gian, vào đúng vị trí, khối cũ vỡ.
  const g = gameAt('cot', undefined, (run) => { Object.assign(run.player, hsPos(35)); run.player.hs!.cotTui = [bone(2, 5000), bone(2, 30000), bone(1, 200000, 'phong_ngu')]; });
  const before = playerUnit(g.run!), y0 = g.run!.year;
  assert.ok(g.fuseBone(0), g.message);
  assert.ok(g.run!.year - y0 > 0);
  assert.equal(g.run!.player.hs!.cot![2]!.nam, 5000);
  assert.ok(g.fuseBone(0), g.message);
  assert.equal(g.run!.player.hs!.cot![2]!.nam, 30000);
  assert.match(g.outcome!.text.join(' '), /vỡ/);
  assert.ok(g.fuseBone(0), g.message);
  const after = playerUnit(g.run!);
  assert.ok(after.atk > before.atk && after.maxHp > before.maxHp && after.def > before.def);
  // Hồn kỹ: khối 10 vạn năm ban hai hồn kỹ, không trùng với hồn kỹ từ hồn hoàn; tên theo loài.
  const ky = boneKy(g.run!.player.hs!.cot, new Set());
  assert.equal(ky.length, 3);
  assert.equal(new Set(ky.map((k) => k.id)).size, 3);
  assert.ok(ky.every((k) => k.ten.startsWith('Lang ') && SKILLS[k.id]));
  assert.equal(after.skills.length - before.skills.length, 3);
  // Phàm nhân dung hợp hồn cốt vạn năm thì có hồn lực.
  const f = gameAt(seedWhere((t) => t.hs.tt === 0), undefined, (run) => { run.player.hs!.cotTui = [bone(0, 20000)]; });
  assert.equal(f.cultivate(1), false);
  assert.ok(f.fuseBone(0), f.message);
  assert.equal(hsLevel(f.run!.player.realm, f.run!.player.stage), 5);
  assert.ok(f.cultivate(0.1), f.message);
});

test('hồn cốt rơi theo niên hạn, không theo tên: từ 10 vạn năm chắc chắn, con thường cũng vậy', () => {
  const r = fromSeed('cot');
  const roll = (nam: number) => Array.from({ length: 200 }, () => rollBone(r, { loai: 'lang', ten: 'Lang', nam, huong: 'cuong_cong' })).filter(Boolean).length;
  assert.equal(roll(100000), 200);
  assert.equal(roll(150000), 200);
  const n9 = roll(90000);
  assert.ok(n9 > 10 && n9 < 80, `9 vạn năm rơi ${n9}/200`);
  // Vùng sâu có hồn thú không tên từ 10 vạn năm; khi giới hạn sức thì không gặp.
  const deep = Array.from({ length: 2000 }, () => gapHonThu(r, 'td_loi', 0)!.nam);
  const big = deep.filter((n) => n >= 100000).length;
  assert.ok(big > 20 && big < 120, `vùng lõi gặp ${big}/2000 con từ 10 vạn năm`);
  assert.ok(deep.every((n) => n <= 200000));
  assert.ok(Array.from({ length: 500 }, () => gapHonThu(r, 'td_loi', 0, 50000)!.nam).every((n) => n <= 50000));
});

test('hồn thú có tên: gặp ở đúng vùng, hỏi đánh hay rút, mỗi kiếp một lần; hạ được thì có hồn hoàn và hồn cốt', () => {
  assert.equal(vungTen(HON_THU_CO_TEN.find((t) => t.id === 'tuyet_de')!), 'cuc_bac');
  assert.equal(vungTen(HON_THU_CO_TEN.find((t) => t.id === 'de_thien')!), 'td_loi');
  assert.equal(vungTen(HON_THU_CO_TEN.find((t) => t.id === 'ta_de')!), 'ta_ma');
  const loi = named('Tinh Đấu Đại Sâm Lâm (vùng lõi)').id;
  let g: Game | undefined;
  for (let i = 0; i < 200 && !g?.run?.thuTen; i++) {
    g = gameAt(`ten${i}`, loi, (run) => { Object.assign(run.player, hsPos(95)); run.rng = fromSeed(`ten${i}`).state; });
    g.hunt();
    if (g.run!.battle) { g.run!.battle.end = 'thoat'; g.battle({ do: 'dong' }); }
  }
  const id = g!.run!.thuTen!;
  assert.ok(id, 'săn 200 lần ở vùng lõi không gặp con nào');
  assert.equal(vungTen(HON_THU_CO_TEN.find((t) => t.id === id)!), 'td_loi');
  // Đánh: trận với đúng con ấy; con ở vùng lõi đều từ 10 vạn năm nên thắng là có hồn cốt, con ấy chết hẳn.
  assert.ok(g!.meetNamed(true), g!.message);
  const b = g!.run!.battle!, foe = b.units.find((u) => u.side === 'dich')!;
  assert.equal(foe.hon!.named, id);
  foe.hp = 0;
  b.end = 'thang';
  assert.ok(g!.battle({ do: 'dong' }), g!.message);
  assert.equal(g!.run!.player.hs!.cotTui!.length, 1);
  assert.equal(g!.run!.flags[`thu_ten:${id}`], 'chet');
  assert.ok(!namedHere(g!.run!, 'td_loi').some((t) => t.id === id));
  // Rút: không gặp lại trong kiếp này.
  const h = gameAt('rut', loi, (run) => { run.thuTen = 'xich_vuong'; run.flags['thu_ten:xich_vuong'] = 'gap'; });
  assert.ok(h.meetNamed(false), h.message);
  assert.equal(h.run!.thuTen, undefined);
  assert.ok(!namedHere(h.run!, 'td_loi').some((t) => t.id === 'xich_vuong'));
});

test('huy chương Võ Hồn Điện: mỗi tháng một đồng kim hồn tệ', () => {
  const g = gameAt('tro_cap', undefined, (run) => { run.flags.huy_chuong = true; });
  const s0 = g.run!.player.stones;
  g.rest(1);
  g.rest(0.5);
  assert.equal(g.run!.player.stones - s0, 18);
});

/** Đánh cho xong trận rồi đóng màn kết. */
const finish = (g: Game) => {
  if (g.run!.battle && !g.run!.battle.end) g.battle({ do: 'nhanh' });
  for (let k = 0; k < 50 && g.run!.battle && !g.run!.battle.end; k++) g.battle(autoAct(g.run!));
  if (g.run!.battle) g.battle({ do: 'dong' });
};

test('săn ở Liệp Hồn Sâm Lâm: gặp hồn thú thật, thắng thì có hồn hoàn chờ hấp thu', () => {
  const seed = seedWhere((t) => t.hs.tt >= 6 && t.hs.tt <= 9), lh = named('Liệp Hồn Sâm Lâm').id;
  let rings = 0;
  for (let i = 0; i < 20; i++) {
    const g = gameAt(seed, lh, (run) => { run.rng = fromSeed(`san${i}`).state; });
    g.cultivate(100);
    assert.ok(g.hunt(), g.message);
    assert.ok(g.run!.battle!.units.filter((u) => u.side === 'dich').every((u) => u.hon && u.hon.nam >= 10 && u.hon.nam <= 1000));
    finish(g);
    assert.equal(g.run!.battle, undefined);
    if (g.run!.vong) {
      rings++;
      assert.equal(g.absorbPlan()!.block, undefined);
    }
  }
  assert.ok(rings >= 5, `20 trận chỉ thắng ${rings}`);
});

test('tìm con vừa vòng kế: chỉ gặp hồn thú dưới mức an toàn, thắng nhiều hơn', () => {
  const seed = seedWhere((t) => t.hs.tt >= 6 && t.hs.tt <= 9), lh = named('Liệp Hồn Sâm Lâm').id;
  let rings = 0, dead = 0;
  for (let i = 0; i < 20; i++) {
    const g = gameAt(seed, lh, (run) => { run.rng = fromSeed(`vua${i}`).state; });
    g.cultivate(100);
    assert.ok(g.hunt(true), g.message);
    assert.ok(g.run!.battle!.units.every((u) => u.side !== 'dich' || u.hon!.nam <= gioiHan(g.run!.player, 1)));
    finish(g);
    if (g.run!.vong) rings++;
    if (g.run!.dead) dead++;
  }
  // Liệp Hồn Sâm Lâm có quân canh: thua không chết.
  assert.ok(rings >= 6 && dead === 0, `thắng ${rings}, chết ${dead}`);
  // Chưa tới bình cảnh thì không tìm kiểu này; nơi toàn hồn thú già thì báo.
  const g = gameAt(seed, lh);
  assert.equal(g.hunt(true), false);
  const far = gameAt(seed, named('Tinh Đấu Đại Sâm Lâm (vùng lõi)').id);
  far.cultivate(100);
  assert.match(far.fitBlock()!, /quá mức an toàn/);
});

test('Lam Ngân Thảo: bảng hồn kỹ riêng 4 hướng, bộ 2 chỉ khi hồn hoàn từ 10 vạn năm', () => {
  const nam = [400, 700, 2000, 10000, 20000, 50000, 100000, 120000, 150000];
  const rings = nam.map((n): Ring => ({ loai: 'x', ten: 'x', nam: n, huong: 'cuong_cong' }));
  const ky = honKyOf(rings, 'lam_ngan_thao');
  // 6 vòng dưới 10 vạn năm một chiêu, 3 vòng từ 10 vạn năm hai chiêu.
  assert.equal(ky.length, 12);
  assert.deepEqual(ky.slice(0, 3).map((k) => k.ten), ['Lam Ngân Đột Thứ', 'Bá Vương Thương Ý', 'Kim Quang Phá Giáp Thương']);
  assert.equal(SKILLS[ky[1].id].state?.id, 'cuong');
  assert.equal(ky[6].thu, 'Võ Hồn Chân Thân');
  assert.equal(ky[6].ten, 'Lam Ngân Bá Vương Thương');
  assert.equal(ky[7].ten, 'Thương Minh Chấn Hồn');
  assert.equal(ky[7].thu, 'Đệ thất hồn kỹ thứ hai');
  assert.deepEqual(ky.slice(8).map((k) => k.ten), ['Bá Vương Cuồng Bạo', 'Phá Diệt Thương', 'Vương Giả Chi Lộ', 'Cô Chú Nhất Thương']);
  assert.equal(SKILLS[ky[8].id].kind, 'linh_vuc');
  assert.equal(ky[9].power, ky[8].power, 'bộ 2 không yếu hơn bộ 1');
  assert.equal(new Set(ky.map((k) => k.id)).size, ky.length, 'không trùng chiêu');
  // Đủ 9 vòng 10 vạn năm: 18 hồn kỹ của cả bảng, đúng tên đã duyệt.
  const H = ['cuong_cong', 'khong_che', 'doc', 'tri_lieu'] as const;
  for (const h of H) {
    const all = honKyOf(nam.map((): Ring => ({ loai: 'x', ten: 'x', nam: 100000, huong: h })), 'lam_ngan_thao');
    assert.equal(all.length, 18, h);
    assert.ok(all.every((k) => k.id.startsWith('lnt_')), h);
    assert.equal(new Set(all.map((k) => k.ten)).size, 18, h);
  }
  const ten = (h: (typeof H)[number], i: number) => honKyOf(nam.map((): Ring => ({ loai: 'x', ten: 'x', nam: 100000, huong: h })), 'lam_ngan_thao')[i].ten;
  assert.equal(ten('khong_che', 13), 'Thiên La Lĩnh Vực');
  assert.equal(ten('doc', 12), 'Vạn Độc Thiên La');
  assert.equal(ten('tri_lieu', 14), 'Khởi Tử Hồi Sinh');
  // Hướng không có trong bảng vẫn dùng bộ chung.
  const pn = honKyOf(rings.map((r) => ({ ...r, huong: 'phong_ngu' as const })), 'lam_ngan_thao');
  assert.equal(pn[6].ten, 'Lam Ngân Thảo Chân Thân');
  assert.ok(!pn.some((k) => k.id.startsWith('lnt_')));
});

test('cơ chế trận mới: hồi / khiên cả đội, tịnh hóa, hồi hồn lực, hồi sinh, tái sinh, phản đòn, thôn lực, ký sinh, lĩnh vực', () => {
  const thu = HON_THU_CO_TEN.find((x) => x.nam >= 100000 && !x.honDan)!;
  const tran = (huong: Ring['huong']) => {
    const g = gameAt('co_che', undefined, (run) => {
      Object.assign(run.player, hsPos(95));
      run.player.hs!.vh = 'lam_ngan_thao';
      run.player.hs!.rings = Array.from({ length: 9 }, () => ({ loai: 'lang', ten: 'Lang', nam: 100000, huong }));
      run.thuTen = thu.id;
      run.rng = fromSeed('co_che').state;
    });
    g.meetNamed(true);
    // Trạng thái trận được nạp lại sau mỗi thao tác: luôn lấy lại từ g.run.
    const b = () => g.run!.battle!, p = () => b().units.find((u) => u.player)!;
    const dt = () => b().units.find((u) => u.key === 'dt')!, foe = () => b().units.find((u) => u.side === 'dich')!;
    // Một đồng đội đã gục, chép từ người chơi.
    b().units.push({ ...structuredClone(p()), key: 'dt', player: undefined, name: 'Đồng đội', hp: 0, skills: [] });
    const chieu = (id: string, mp = p().maxMp) => { p().mp = mp; p().cd = {}; b().used = []; g.battle({ do: 'chieu', id }); };
    const has = (u: ReturnType<typeof p>, id: string) => u.states.find((s) => s.id === id);
    return { g, b, p, dt, foe, chieu, has };
  };

  // Trị liệu.
  {
    const { p, dt, chieu, has, b } = tran('tri_lieu');
    chieu('lnt_khoi_tu');
    assert.equal(dt().hp, Math.round(dt().maxHp * 0.3), 'đồng đội gục được cứu trước');
    chieu('lnt_khoi_tu');
    assert.ok(has(dt(), 'tai_sinh'), 'không ai gục thì người yếu nhất được tái sinh');
    p().hp = Math.round(p().maxHp * 0.5);
    chieu('lnt_van_hoa_thuan');
    assert.ok(p().shield > 0 && dt().shield > 0, 'khiên cả đội');
    const truoc = dt().hp;
    chieu('lnt_sinh_co');
    assert.ok(p().hp > p().maxHp * 0.5 && dt().hp > truoc, 'hồi cả đội');
    p().states.push({ id: 'doc', turns: 3, v: 50 }, { id: 'so', turns: 2, v: 20 }, { id: 'cuong', turns: 2, v: 10 });
    chieu('lnt_tinh_hoa');
    assert.deepEqual(p().states.map((s) => s.id), ['cuong'], 'tịnh hóa chỉ gỡ trạng thái xấu');
    dt().mp = 0;
    chieu('lnt_thanh_tam', SKILLS.lnt_thanh_tam.cost);
    assert.ok(p().mp > 0 && dt().mp > 0, 'hồi hồn lực cả đội');
    chieu('lnt_phan_chan');
    assert.ok(has(p(), 'phan_don'));
    chieu('lnt_sinh_menh_lv');
    assert.deepEqual(b().fields, [{ who: p().key, skill: 'lnt_sinh_menh_lv', turns: 2 }]);
  }
  // Tái sinh: gục thì đứng dậy với 30% máu, dùng một lần.
  {
    const { p, b, g, has } = tran('tri_lieu');
    p().states.push({ id: 'tai_sinh', turns: 9, v: 30 });
    for (let i = 0; i < 6 && has(p(), 'tai_sinh') && !b().end; i++) {
      p().hp = 1; p().shield = 0;
      g.battle({ do: 'het_luot' });
    }
    assert.notEqual(b().end, 'thua');
    assert.ok(b().beats.some((x) => /được sinh cơ nâng dậy/.test(x.text)));
    assert.equal(has(p(), 'tai_sinh'), undefined, 'tái sinh dùng một lần');
  }
  // Cường công: thôn lực, lĩnh vực tăng phúc, dồn hồn lực.
  {
    const { p, dt, chieu, has } = tran('cuong_cong');
    chieu('lnt_thon_luc');
    assert.ok(has(p(), 'thon_luc'));
    chieu('lnt_cuong_bao');
    assert.ok(has(p(), 'cuong')!.v >= 45 && has(p(), 'giap') && has(p(), 'toc'), 'bản thân tăng mạnh');
    assert.equal(has(dt(), 'cuong'), undefined, 'người gục không nhận lĩnh vực');
    chieu('lnt_co_chu');
    assert.equal(p().mp, 0, 'Cô Chú Nhất Thương dồn hết hồn lực');
  }
  // Khống chế: ký sinh gắn người gieo, lĩnh vực giữ 3 hiệp rồi tan.
  {
    const { p, foe, chieu, has, b, g } = tran('khong_che');
    chieu('lnt_ky_sinh');
    if (has(foe(), 'ky_sinh')) assert.equal(has(foe(), 'ky_sinh')!.by, p().key);
    chieu('lnt_thien_la_lv');
    for (let i = 0; i < 5 && !b().end && b().fields; i++) g.battle({ do: 'het_luot' });
    assert.ok(b().end || (!b().fields && b().beats.some((x) => /Lĩnh vực Thiên La Lĩnh Vực tan đi/.test(x.text))), 'lĩnh vực tan sau 3 hiệp');
  }
});
