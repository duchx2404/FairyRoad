// Thế giới hồn sư, đợt H5a: tiền ba đơn vị, tiệm, mua bán, trang bị, ám khí, hồn đạo khí, vật liệu hồn thú.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { autoAct, battleItems, playerUnit } from '../src/core/battle.ts';
import { fade, tiemAt } from '../src/core/cho.ts';
import { Game } from '../src/core/game.ts';
import { vungOf } from '../src/core/hon_su.ts';
import { fromSeed } from '../src/core/rng.ts';
import type { Store } from '../src/core/save.ts';
import { hsPos, type RunState } from '../src/core/state.ts';
import { tien, tienNote } from '../src/core/tien.ts';
import { travelPlan } from '../src/core/travel.ts';
import { thucTinh } from '../src/core/thuc_tinh.ts';
import { World, type WorldDef } from '../src/core/world.ts';
import { ITEM, ITEMS, potency } from '../src/data/items.ts';
import { vlId } from '../src/data/hon_su/hang.ts';
import { useRules } from '../src/data/realms.ts';

useRules('hon_su');
const W = new World(JSON.parse(readFileSync(new URL('../src/data/world_hon_su.json', import.meta.url), 'utf8')) as WorldDef);
const region = (id: string) => W.def.regions!.find((r) => r.id === id)!.name;
const where = (ok: (p: WorldDef['places'][number]) => boolean) => W.def.places.find(ok)!;
const NN_THANH = where((p) => p.kind === 'thanh' && region(p.region) === 'Nhật Nguyệt Đế Quốc').id;
const THANH = where((p) => p.kind === 'thanh' && region(p.region) === 'Thiên Đấu Đế Quốc' && !p.name.includes('Hải')).id;
const TRAN = where((p) => p.kind === 'tran' && region(p.region) === 'Thiên Đấu Đế Quốc' && !p.name.includes('Hải')).id;
const LIEP_HON = where((p) => p.name === 'Liệp Hồn Sâm Lâm').id;
const HOANG = where((p) => vungOf(p, W) === 'hoang' && p.danger <= 1 && p.kind === 'rung').id;
class Mem implements Store {
  m = new Map<string, string>();
  getItem(k: string) { return this.m.get(k) ?? null; }
  setItem(k: string, v: string) { this.m.set(k, v); }
  removeItem(k: string) { this.m.delete(k); }
}
const SEED = Array.from({ length: 2000 }, (_, i) => `cho${i}`).find((s) => { const t = thucTinh(s, W); return t.hs.tt >= 5 && !t.hs.vh2; })!;
const gameAt = (place: string, o: { cap?: number; stones?: number; setup?: (run: RunState) => void } = {}): Game => {
  const g = new Game({ store: new Mem(), world: W, events: [], items: ITEMS });
  g.newRun({ seed: SEED, name: 'Thử', gender: 'nam' }, (run) => {
    run.place = place;
    if (o.cap) Object.assign(run.player, hsPos(o.cap));
    run.player.stones = o.stones ?? 1000;
    o.setup?.(run);
  });
  return g;
};

test('tiền ba đơn vị: 1 kim = 10 ngân = 100 đồng', () => {
  assert.equal(tien(3.25), '3 kim 2 ngân 5 đồng');
  assert.equal(tien(0.5), '5 ngân');
  assert.equal(tien(0.07), '7 đồng');
  assert.equal(tien(12), '12 kim');
  assert.equal(tien(0), '0 đồng');
  assert.equal(tienNote(-1.5), 'Hồn tệ −1 kim 5 ngân');
});

test('tiệm theo loại nơi: trấn có tiệm thuốc, thành thêm binh khí, Nhật Nguyệt có hồn đạo khí và mới bán Hồn Đạo Pháo', () => {
  assert.deepEqual(tiemAt(W, TRAN), ['thuoc']);
  assert.deepEqual(tiemAt(W, THANH), ['thuoc', 'binh']);
  assert.ok(tiemAt(W, NN_THANH).includes('hdk'));
  const g = gameAt(NN_THANH), all = g.hangAt().flatMap((t) => t.hang);
  assert.ok(all.some((h) => h.item.id === 'hs_phao'));
  assert.ok(!all.some((h) => h.item.id === 'hs_doc_cham'), 'độc châm để hắc thị');
  // Trấn chỉ bán thuốc tới trung phẩm.
  const tran = gameAt(TRAN).hangAt().flatMap((t) => t.hang);
  assert.ok(tran.every((h) => (h.item.grade ?? 1) <= 2));
  // Giá trôi ±20% quanh giá gốc, cố định trong năm.
  for (const h of all) assert.ok(h.gia >= h.item.gia! * 0.8 - 0.01 && h.gia <= h.item.gia! * 1.2 + 0.01, h.item.id);
  assert.deepEqual(gameAt(NN_THANH).hangAt(), g.hangAt());
});

test('mua: trừ tiền tới đồng, hết tồn thì chờ sang năm; bán lại được 6 phần 10 giá gốc', () => {
  const g = gameAt(TRAN, { stones: 100 });
  const h = g.hangAt()[0].hang.find((x) => x.item.id === 'hs_kim_sang')!;
  assert.ok(g.mua('hs_kim_sang'), g.message);
  assert.equal(g.run!.player.stones, Math.round((100 - h.gia) * 100) / 100);
  assert.equal(g.run!.player.bag.hs_kim_sang, 1);
  for (let i = 1; i < h.con; i++) assert.ok(g.mua('hs_kim_sang'), g.message);
  assert.ok(!g.mua('hs_kim_sang'), 'hết hàng');
  g.rest(1);
  assert.ok(g.mua('hs_kim_sang'), 'sang năm có hàng');
  const s0 = g.run!.player.stones;
  assert.ok(g.sell('hs_kim_sang'), g.message);
  assert.equal(Math.round((g.run!.player.stones - s0) * 100) / 100, ITEM.get('hs_kim_sang')!.price);
  assert.ok(!gameAt(TRAN, { stones: 0.1 }).mua('hs_kim_sang'), 'không đủ tiền');
});

test('trang bị: vũ khí, giáp thêm chỉ số và nhạt dần theo cảnh giới; tối đa 2 hồn đạo khí; đang đeo không bán được', () => {
  assert.deepEqual([fade(2), fade(4), fade(6), fade(9)], [1, 0.5, 0.05, 0.05]);
  const g = gameAt(THANH, { cap: 15, setup: (run) => { run.player.bag = { hs_dao: 1, hs_giap_sat: 1, hs_ho_than: 1, hs_xa_tuyen: 1, hs_phi_hanh: 1 }; } });
  const u0 = playerUnit(g.run!);
  assert.ok(g.mac('hs_dao') && g.mac('hs_giap_sat'), g.message);
  const u1 = playerUnit(g.run!);  assert.ok(Math.abs(u1.atk / u0.atk - 1.15) < 0.02, `công ${u1.atk / u0.atk}`);
  assert.ok(Math.abs(u1.def / u0.def - 1.3) < 0.02, `thủ ${u1.def / u0.def}`);
  assert.ok(u1.speed < u0.speed, 'giáp sắt nặng');
  assert.ok(g.mac('hs_ho_than') && g.mac('hs_xa_tuyen'));
  assert.ok(!g.mac('hs_phi_hanh'), 'chỉ 2 hồn đạo khí');
  assert.ok(g.sellBlock('hs_dao')?.includes('tháo'));
  assert.ok(g.thao('hs_dao'));
  assert.equal(g.sellBlock('hs_dao'), undefined);
  // Hồn Vương: đao gần như vô dụng.
  const cao = gameAt(THANH, { cap: 65, setup: (run) => { run.player.bag = { hs_dao: 1 }; } });
  const c0 = playerUnit(cao.run!).atk;
  cao.mac('hs_dao');
  assert.ok(playerUnit(cao.run!).atk / c0 < 1.01);
});

test('hồn đạo khí trong trận: hộ thân dựng khiên đầu trận, xạ tuyến bắn một phát mỗi trận không mất vật', () => {
  const g = gameAt(LIEP_HON, { cap: 15, setup: (run) => { run.player.bag = { hs_ho_than: 1, hs_xa_tuyen: 1 }; run.rng = fromSeed('sung').state; } });
  g.mac('hs_ho_than');
  g.mac('hs_xa_tuyen');
  assert.ok(g.hunt(), g.message);
  const b = g.run!.battle!, me = b.units.find((u) => u.player)!;
  assert.ok(me.shield > 0, 'khiên hộ thân');
  assert.ok(battleItems(g.run!).some((x) => x.id === 'hs_xa_tuyen'));
  const foe = b.units.find((u) => u.side === 'dich')!, hp0 = foe.hp;
  assert.ok(g.battle({ do: 'vat', id: 'hs_xa_tuyen' }), g.message);
  const b2 = g.run!.battle!;
  assert.ok(b2.units.find((u) => u.side === 'dich')!.hp < hp0 || !!b2.end);
  assert.equal(g.run!.player.bag.hs_xa_tuyen, 1);
  assert.ok(!battleItems(g.run!).some((x) => x.id === 'hs_xa_tuyen'), 'một phát mỗi trận');
});

test('ám khí: phi đao ném mất một chiếc; tụ tiễn tự bắn đầu trận sinh tử', () => {
  const g = gameAt(LIEP_HON, { cap: 15, setup: (run) => { run.player.bag = { hs_phi_dao: 3 }; run.rng = fromSeed('dao').state; } });
  g.hunt();
  assert.ok(g.battle({ do: 'vat', id: 'hs_phi_dao' }), g.message);
  assert.equal(g.run!.player.bag.hs_phi_dao, 2);
  const t = gameAt(HOANG, { cap: 15, setup: (run) => { run.player.bag = { hs_tu_tien: 2 }; run.rng = fromSeed('tien').state; } });
  assert.ok(t.hunt(), t.message);
  assert.equal(t.run!.battle!.lethal, true);
  assert.equal(t.run!.player.bag.hs_tu_tien, 1);
  assert.ok(t.run!.battle!.beats.some((x) => x.text.includes('Tụ Tiễn')));
  // Bãi săn Liệp Hồn không sinh tử: không bắn.
  const l = gameAt(LIEP_HON, { cap: 15, setup: (run) => { run.player.bag = { hs_tu_tien: 2 }; } });
  l.hunt();
  assert.equal(l.run!.player.bag.hs_tu_tien, 2);
});

test('thuốc hồn sư: dược lực theo phẩm và cảnh giới; hồi lực tán hồi hồn lực trong trận', () => {
  assert.equal(potency('hs_kim_sang', 3), 1);
  assert.ok(Math.abs(potency('hs_kim_sang', 6) - 0.09) < 1e-9);
  assert.equal(potency('hs_kim_sang.3', 6), 1);
  const g = gameAt(LIEP_HON, { cap: 25, setup: (run) => { run.player.bag = { hs_hoi_luc: 1 }; run.rng = fromSeed('luc').state; } });
  g.hunt();
  const me = () => g.run!.battle!.units.find((u) => u.player)!;
  me().mp = 0;
  assert.ok(g.battle({ do: 'vat', id: 'hs_hoi_luc' }), g.message);
  assert.ok(me().mp > 0);
});

test('hạ hồn thú rơi vật liệu theo niên hạn; hồn đạo khí phi hành đi nhanh hơn 30%', () => {
  assert.deepEqual([vlId('da', 10), vlId('da', 423), vlId('nanh', 5000), vlId('xuong', 20000), vlId('da', 150000)], ['hs_da.1', 'hs_da.2', 'hs_nanh.3', 'hs_xuong.4', 'hs_da.5']);
  let got = 0;
  for (let i = 0; i < 10; i++) {
    const g = gameAt(LIEP_HON, { cap: 30, setup: (run) => { run.rng = fromSeed(`vl${i}`).state; } });
    g.hunt();
    g.battle({ do: 'nhanh' });
    for (let k = 0; k < 80 && g.run!.battle && !g.run!.battle.end; k++) g.battle(autoAct(g.run!));
    const won = g.run!.battle?.end === 'thang';
    g.battle({ do: 'dong' });
    if (won) { got++; assert.ok(Object.keys(g.run!.player.bag).some((id) => /^hs_(da|nanh|xuong)\.\d$/.test(id))); }
  }
  assert.ok(got >= 5, `thắng ${got}`);
  const f = gameAt(THANH, { setup: (run) => { run.player.bag = { hs_phi_hanh: 1 }; } });
  const to = Object.keys(f.run!.map).find((id) => f.run!.map[id] && id !== f.run!.place && travelPlan(f.run!, W, id).route)!;
  const y0 = travelPlan(f.run!, W, to).years;
  f.mac('hs_phi_hanh');
  assert.ok(Math.abs(travelPlan(f.run!, W, to).years * 1.3 - y0) < 1e-9);
});
