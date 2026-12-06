// Thế giới hồn sư: Hải Thần Cửu Khảo theo cốt truyện và Song Thần Chi Chiến của người chơi (src/core/hai_than.ts).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { Game } from '../src/core/game.ts';
import type { Store } from '../src/core/save.ts';
import { hsPos, type RunState } from '../src/core/state.ts';
import { giuVai, nvId } from '../src/core/truyen.ts';
import { npcUnit, playerUnit } from '../src/core/battle.ts';
import { doiThuSong, HAN_8, KHAO, NEN_NHANG, TAM_XOA, thanHoa, THANH_TRU, THEM_NAM } from '../src/core/hai_than.ts';
import { World, type WorldDef } from '../src/core/world.ts';
import { ITEMS } from '../src/data/items.ts';
import { useRules } from '../src/data/realms.ts';

useRules('hon_su');
const W = new World(JSON.parse(readFileSync(new URL('../src/data/world_hon_su.json', import.meta.url), 'utf8')) as WorldDef);
class Mem implements Store {
  m = new Map<string, string>();
  getItem(k: string) { return this.m.get(k) ?? null; }
  setItem(k: string, v: string) { this.m.set(k, v); }
  removeItem(k: string) { this.m.delete(k); }
}
const ring = (nam: number) => ({ loai: 'man_da_la_xa', ten: 'Mạn Đà La Xà', nam, huong: 'cuong_cong' as const });
/** Người chơi cấp 92, chín hồn hoàn, ở Hải Thần Đảo năm 1012, đã nhận truyền thừa. du: đủ sáu hồn cốt thân thể. */
const nhan = (du = true, setup?: (run: RunState) => void): Game => {
  const g = new Game({ store: new Mem(), world: W, events: [], items: ITEMS });
  g.newRun({ seed: 'haithan1', name: 'Thử', gender: 'nam' }, (run) => {
    run.place = 'tong39';
    run.year = 1012;
    Object.assign(run.player, hsPos(92));
    run.player.hs!.rings = Array.from({ length: 9 }, () => ring(50000));
    if (du) run.player.hs!.cot = [0, 1, 2, 3, 4, 5].map((vi) => ({ ...ring(10000), vi }));
    setup?.(run);
  });
  assert.ok(g.nhanHaiThan(), g.message);
  return g;
};
const nv = (g: Game, id: string) => g.run!.npcs[nvId(id)];
const dong = (g: Game, end: 'thang' | 'thua' | 'thoat') => {
  g.run!.battle!.end = end;
  assert.ok(g.battle({ do: 'dong' }), g.message);
};
const tin = (g: Game, s: string) => g.run!.log.filter((l) => l.text.startsWith('Tin lớn') && l.text.includes(s)).length;
/** Qua khảo hiện tại (đúng cách của từng loại khảo). */
function quaKhao(g: Game): void {
  const info = g.khaoInfo()!, d = info.def;
  if (d.loai === 'han') {
    assert.ok(g.thuKhao(), g.message); // nhận khảo
    if (g.khaoInfo()!.thieu!.length) {
      assert.ok(g.thuKhao(), g.message); // săn Ma Kình Vương
      dong(g, 'thang');
    }
    assert.ok(g.thuKhao(), g.message); // hoàn thành
    return;
  }
  const lan = d.loai === 'chuoi' ? THANH_TRU : 1;
  for (let i = 0; i < lan; i++) {
    assert.ok(g.thuKhao(), g.message);
    if (d.loai === 'viec') return;
    dong(g, d.loai === 'thoat' ? 'thoat' : 'thang');
  }
}

test('Cửu Khảo theo truyện: chín khảo, thân hòa cộng dồn tới 115%; khảo 7 được Tam Xoa Kích; khảo 9 thần vị, hồn hoàn +5 vạn năm, Ba Tắc Tây hiến tế', () => {
  const g = nhan();
  const hp0 = playerUnit(g.run!).maxHp;
  for (let so = 1; so <= KHAO.length; so++) {
    assert.equal(g.khaoInfo()?.so, so);
    quaKhao(g);
    assert.equal(g.run!.truyen!.khao, so, `khảo ${so}`);
    if (so === 7) assert.equal(g.run!.player.bag[TAM_XOA], 1);
  }
  assert.equal(g.khaoInfo(), undefined);
  assert.equal(thanHoa(g.run!), 115);
  assert.equal(g.run!.flags.than_vi, 'hai_than');
  assert.ok(g.run!.player.hs!.rings.every((r) => r.nam === 50000 + THEM_NAM));
  assert.ok(!nv(g, 'ba_tac_tay')?.alive);
  assert.ok(g.run!.player.hs!.cot!.slice(0, 6).every((c) => c?.than === 'Hải Thần'), 'hồn cốt thân thể hóa Hải Thần thần trang');
  assert.deepEqual([g.run!.player.hs!.than?.ten, g.run!.player.hs!.than?.ke], ['Hải Thần', true]);
  assert.equal(tin(g, 'kế thừa thần vị Hải Thần'), 1);
  assert.ok(playerUnit(g.run!).maxHp > hp0 * 1.3, 'Hải Thần chi quang');
});

test('khảo 2: thoát được vòng phong tỏa là qua; đánh thắng (giết hồn thú) là trượt', () => {
  const a = nhan();
  quaKhao(a);
  assert.ok(a.thuKhao(), a.message);
  assert.equal(a.run!.battle!.noFlee, undefined, 'phải thoát được');
  dong(a, 'thoat');
  assert.equal(a.run!.truyen!.khao, 2);
  const b = nhan();
  quaKhao(b);
  assert.ok(b.thuKhao(), b.message);
  dong(b, 'thang');
  assert.equal(b.run!.truyen!.khaoTruot !== undefined, true);
  assert.ok(b.run!.log.some((l) => l.text.includes('trượt khảo thứ 2')));
});

test('khảo 5 đánh bảy Thánh Trụ lần lượt, chiến đội cùng vào; khảo 6 trụ một nén nhang trước Ba Tắc Tây', () => {
  const g = nhan(true, (run) => { run.doi = [{ id: 'x1', ten: 'Bạn Một', gender: 'nam', born: 990, tt: 8, t: 1, tu: 'tong24' }]; });
  for (let i = 0; i < 4; i++) quaKhao(g);
  for (let k = 1; k <= THANH_TRU; k++) {
    assert.equal(g.khaoInfo()?.buoc ?? 1, k);
    assert.ok(g.thuKhao(), g.message);
    assert.ok(g.run!.battle!.units.some((u) => u.side === 'ta' && !u.player), 'chiến đội cùng vào');
    dong(g, 'thang');
  }
  assert.equal(g.run!.truyen!.khao, 5);
  assert.ok(g.thuKhao(), g.message);
  assert.equal(g.run!.battle!.tru, NEN_NHANG);
  assert.ok(g.run!.battle!.units.some((u) => u.side === 'dich' && u.npc === nvId('ba_tac_tay')));
  dong(g, 'thang');
  assert.equal(g.run!.truyen!.khao, 6);
});

test('khảo 7 cần cấp 90; khảo 8 đủ chín hồn hoàn, sáu hồn cốt, hạ Ma Kình Vương trong năm năm, quá hạn là trượt', () => {
  const thap = nhan(true, (run) => Object.assign(run.player, hsPos(85)));
  for (let i = 0; i < 6; i++) quaKhao(thap);
  assert.ok(thap.khaoInfo()?.block?.includes('cấp 90'));
  const g = nhan(false);
  for (let i = 0; i < 7; i++) quaKhao(g);
  assert.ok(g.thuKhao(), g.message);
  const info = g.khaoInfo()!;
  assert.equal(info.han, g.run!.truyen!.khao8! + HAN_8);
  assert.ok(info.thieu!.some((x) => x.includes('hồn cốt')));
  assert.ok(info.thieu!.includes('hạ Thâm Hải Ma Kình Vương'));
  g.rest(HAN_8 + 0.2);
  assert.ok(g.run!.truyen!.khaoTruot !== undefined, 'quá hạn');
  assert.equal(g.khaoInfo(), undefined);
});

test('trượt một khảo: mất truyền thừa, không nhận lại; Đường Tam còn theo truyện thì nhận lại', () => {
  const g = nhan();
  quaKhao(g);
  assert.ok(g.thuKhao(), g.message);
  dong(g, 'thua');
  const t = g.run!.truyen!;
  assert.ok(!t.vaiTa?.includes('hai_than'));
  assert.deepEqual(giuVai(g.run!, 'hai_than'), [nvId('duong_tam')]);
  assert.equal(g.khaoInfo(), undefined);
  assert.equal(g.haiThanInfo(), undefined, 'không nhận lại được');
  g.rest(7);
  assert.equal(tin(g, 'Đường Tam qua trọn Hải Thần Cửu Khảo'), 1);
});

test('Tiểu Vũ hiến tế cho người chơi: hồi sinh khi qua khảo 8 (hồi sinh người đồng hành)', () => {
  const g = nhan();
  Object.assign(nv(g, 'tieu_vu'), { hienTe: 'ta', an: 'đã hiến tế cho Thử' });
  g.run!.truyen!.tv = 'ta';
  for (let i = 0; i < 7; i++) quaKhao(g);
  assert.equal(nv(g, 'tieu_vu').hoiSinh, undefined);
  quaKhao(g);
  const sau = nv(g, 'tieu_vu');
  assert.notEqual(sau.hoiSinh, undefined);
  assert.ok(!sau.an && sau.place === 'tong39' && sau.ket);
});

/** Qua trọn Cửu Khảo, tới Gia Lăng Quan năm 1017 (Võ Hồn Đế Quốc đã lập). */
const toiGLQ = (): Game => {
  const g = nhan();
  for (let i = 0; i < KHAO.length; i++) quaKhao(g);
  g.rest(Math.max(0.01, 1017 - g.run!.year));
  g.run!.place = 'quan26';
  g.rest(0.01);
  return g;
};

test('Song Thần: Thiên Nhận Tuyết rồi Giáo Hoàng; hai nàng mang thần lực ngang người chơi; thắng thì Giáo Hoàng tử trận, đế quốc tan', () => {
  const g = toiGLQ();
  assert.equal(W.regionName('nuoc2'), 'Võ Hồn Đế Quốc');
  const a = g.songThanInfo();
  assert.equal(a?.tran, 1);
  assert.equal(a?.dich?.id, nvId('thien_nhan_tuyet'));
  assert.ok(g.songThan(), g.message);
  assert.ok(g.run!.battle!.lethal && g.run!.battle!.chet, 'thua là chết');
  const tnt = g.run!.battle!.units.find((u) => u.side === 'dich')!;
  assert.ok(tnt.maxHp > npcUnit(g.run!, nv(g, 'thien_nhan_tuyet'), W).maxHp * 1.3);
  dong(g, 'thang');
  assert.equal(g.songThanInfo()?.dich?.id, nvId('bi_bi_dong'));
  assert.ok(g.songThan(), g.message);
  dong(g, 'thang');
  assert.equal(g.songThanInfo(), undefined);
  assert.ok(!nv(g, 'bi_bi_dong').alive);
  assert.equal(W.regionName('nuoc2'), 'Võ Hồn Điện');
  assert.equal(tin(g, 'Song Thần Chi Chiến ở Gia Lăng Quan: Thử'), 1);
});

test('Song Thần: chưa qua trọn Cửu Khảo thì chưa đánh được; thua là chết chắc', () => {
  const g = toiGLQ();
  g.run!.truyen!.khao = 8;
  assert.ok(g.songThanInfo()?.block);
  g.run!.truyen!.khao = 9;
  assert.ok(g.songThan(), g.message);
  dong(g, 'thua');
  assert.ok(g.run!.dead);
});

test('Thiên Nhận Tuyết, Bỉ Bỉ Đông đã theo người chơi: Thiên Đạo Lưu và người ngồi ghế Giáo Hoàng đánh thay', () => {
  const g = toiGLQ();
  const run = g.run!;
  for (const id of ['thien_nhan_tuyet', 'bi_bi_dong']) run.npcs[nvId(id)].theo = true;
  const [su, hoang] = doiThuSong(run);
  assert.equal(su?.id, nvId('thien_dao_luu'));
  assert.ok(hoang && ![nvId('thien_nhan_tuyet'), nvId('bi_bi_dong'), nvId('thien_dao_luu')].includes(hoang.id));
  delete run.npcs[nvId('bi_bi_dong')].theo;
  assert.deepEqual(doiThuSong(run).map((n) => n?.id), [nvId('thien_dao_luu'), nvId('bi_bi_dong')]);
});
