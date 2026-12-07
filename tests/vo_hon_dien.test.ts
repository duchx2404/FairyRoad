// Thế giới hồn sư: nhánh Võ Hồn Điện — đệ tử Bỉ Bỉ Đông (de_tu.ts), cứu bà khỏi La Sát Thần, Song Thần đứng về phía bà (la_sat.ts).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { Game } from '../src/core/game.ts';
import type { Store } from '../src/core/save.ts';
import { hsPos, type RunState } from '../src/core/state.ts';
import { speedSources } from '../src/core/cultivation.ts';
import { nvId } from '../src/core/truyen.ts';
import { LA_SAT_HAN, TRAN_SAT } from '../src/core/la_sat.ts';
import { World, type WorldDef } from '../src/core/world.ts';
import { VO_HON_DU } from '../src/data/hon_su/tong_hop.ts';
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
const F_VHD = 'f.tong15';
const gameAt = (place: string, setup?: (run: RunState) => void): Game => {
  const g = new Game({ store: new Mem(), world: W, events: [], items: ITEMS });
  g.newRun({ seed: 'vhd1', name: 'Thử', gender: 'nam' }, (run) => {
    run.place = place;
    setup?.(run);
  });
  return g;
};
const nv = (g: Game, id: string) => g.run!.npcs[nvId(id)];
const ketThuc = (g: Game, end: 'thang' | 'thua') => {
  g.run!.battle!.end = end;
  assert.ok(g.battle({ do: 'dong' }), g.message);
};
const thuong = VO_HON_DU.find((v) => v.pham === 1 && !v.tt20)!.id;
const tuChat = (tt: number, vh = thuong) => (run: RunState) => Object.assign(run.player.hs!, { tt, vh, vh2: undefined });

test('thức tỉnh mãn hồn lực hoặc võ hồn Đỉnh cấp: Võ Hồn Điện mời làm đệ tử Bỉ Bỉ Đông trong năm 1000', () => {
  assert.ok(gameAt('thon20', tuChat(10)).moiDeTuInfo());
  const dinh = VO_HON_DU.find((v) => v.pham === 4 && !v.tt20)!.id;
  assert.ok(gameAt('thon20', tuChat(7, dinh)).moiDeTuInfo());
  assert.equal(gameAt('thon20', tuChat(9)).moiDeTuInfo(), undefined);
  const g = gameAt('thon20', tuChat(10));
  g.rest(1.1);
  assert.equal(g.moiDeTuInfo(), undefined, 'hết năm 1000 thì hết lời mời');
  const tu = gameAt('thon20', tuChat(10));
  assert.ok(tu.nhanMoiDeTu(false), tu.message);
  assert.equal(tu.run!.truyen!.deTu, 'khong');
  assert.equal(tu.moiDeTuInfo(), undefined);
});

test('lời mời chỉ tới sau lễ thức tỉnh (không lộ tư chất gieo sẵn); người Thiên gia, người đã ở Võ Hồn Điện thì không được mời', () => {
  const g = new Game({ store: new Mem(), world: W, events: [], items: ITEMS });
  g.newRun({ seed: 'vhd1', name: 'Thử', gender: 'nam', nho: true }, (run) => { Object.assign(run.player.hs!, { tt: 10, vh: thuong, vh2: undefined }); });
  assert.equal(g.moiDeTuInfo(), undefined, '5 tuổi chưa thức tỉnh');
  g.rest(1);
  assert.equal(g.moiDeTuInfo(), undefined, 'sáu tuổi mà chưa làm lễ');
  assert.ok(g.thucTinhViec('xem') && g.thucTinhViec('nhan'), g.message);
  assert.equal(g.run!.player.hs!.tt, 10);
  assert.ok(g.moiDeTuInfo(), 'thức tỉnh mãn hồn lực trong năm 1000 thì có lời mời');
  assert.equal(gameAt('thon20', (run) => { tuChat(10)(run); run.player.hs!.toc = 'thien'; }).moiDeTuInfo(), undefined, 'người Thiên gia');
  assert.equal(gameAt('thon20', (run) => { tuChat(10)(run); run.tong = { fac: F_VHD, bac: 1, congHien: 0, congTich: 0, vao: 1000, luong: 0 }; }).moiDeTuInfo(), undefined, 'đã ở Võ Hồn Điện');
});

test('nhận làm đệ tử: vào Võ Hồn Điện, về Võ Hồn Thành, thầy chỉ điểm, đồng môn Hoàng Kim Nhất Đại, thầy dẫn đi săn; rời Võ Hồn Điện thì thôi', () => {
  const g = gameAt('thon20', tuChat(10));
  assert.ok(g.nhanMoiDeTu(true), g.message);
  const run = g.run!;
  assert.equal(run.tong?.fac, F_VHD);
  assert.equal(run.place, 'kinh2');
  assert.ok(nv(g, 'bi_bi_dong').affinity >= 60 && nv(g, 'bi_bi_dong').known);
  assert.ok(speedSources(run, W).some((s) => s.label === 'Giáo Hoàng chỉ điểm'));
  for (const id of ['ho_liet_na', 'ta_nguyet', 'diem']) assert.ok(nv(g, id).ket && nv(g, id).known, id);
  assert.ok(g.deTuSanInfo(), 'thầy dẫn đi săn');
  Object.assign(g.run!.player, hsPos(10));
  g.rest(0.01);
  assert.ok(g.moiVaoDoi(nvId('ho_liet_na')), g.message);
  assert.ok(g.roiTong(), g.message);
  assert.equal(g.run!.truyen!.deTu, 'roi');
  assert.ok(!speedSources(g.run!, W).some((s) => s.label === 'Giáo Hoàng chỉ điểm'));
  assert.equal(g.deTuSanInfo(), undefined);
});

/** Người Võ Hồn Điện ở Võ Hồn Thành năm 1010. */
const vhd = (setup?: (run: RunState) => void): Game => gameAt('kinh2', (run) => {
  run.year = 1010;
  Object.assign(run.player, hsPos(60));
  run.tong = { fac: F_VHD, bac: 0, congHien: 0, congTich: 0, vao: 1005, luong: 0 };
  setup?.(run);
});

const viec = (g: Game) => g.laSatInfo().map((x) => x.viec);
const chan = (g: Game, v: string) => g.laSatInfo().find((x) => x.viec === v)?.block;

test('cứu Bỉ Bỉ Đông bằng cách đánh: diện kiến, đốt Hóa Sát Thảo, vào thức hải đánh La Sát thần niệm; thắng thì bà tỉnh', () => {
  assert.deepEqual(viec(gameAt('kinh2', (run) => { run.year = 1010; })), [], 'không phải người Võ Hồn Điện');
  const g = vhd();
  assert.deepEqual(viec(g), ['nghe']);
  assert.ok(g.laSat('nghe'), g.message);
  assert.equal(g.run!.truyen!.laSat, 'nghe');
  assert.deepEqual(viec(g), ['cam_hoa', 'vao']);
  assert.ok(chan(g, 'vao'), 'chưa có Hóa Sát Thảo');
  g.run!.player.bag[TRAN_SAT] = 1;
  assert.ok(g.laSat('vao'), g.message);
  assert.equal(g.run!.battle?.cause.by, 'la_sat');
  assert.equal(g.run!.battle?.lethal, false);
  assert.equal(g.run!.player.bag[TRAN_SAT], 0);
  ketThuc(g, 'thang');
  assert.equal(g.run!.truyen!.laSat, 'cuu');
  assert.equal(nv(g, 'bi_bi_dong').affinity, 100);
  assert.deepEqual(viec(g), []);
});

test('cứu Bỉ Bỉ Đông bằng cảm hóa: hảo cảm 100, không đánh, không cần cỏ; mất một năm, thương thế nặng, mất thọ', () => {
  const g = vhd();
  assert.ok(g.laSat('nghe'), g.message);
  assert.ok(chan(g, 'cam_hoa'), 'hảo cảm chưa đủ');
  nv(g, 'bi_bi_dong').affinity = 100;
  const y = g.run!.year, tho = g.run!.player.lifeBonus;
  assert.equal(chan(g, 'cam_hoa'), undefined);
  assert.ok(g.laSat('cam_hoa'), g.message);
  assert.equal(g.run!.battle, undefined, 'không có trận');
  assert.equal(g.run!.truyen!.laSat, 'cuu');
  assert.ok(g.run!.year >= y + 1 - 1e-9);
  assert.ok(g.run!.player.injury >= 50);
  assert.equal(g.run!.player.lifeBonus, tho - 5);
});

test('thua trong thức hải: La Sát thần niệm nuốt hẳn tâm trí bà, không thử lại; quá năm 1016 thì không còn cơ hội', () => {
  const g = vhd((run) => { run.player.bag[TRAN_SAT] = 1; });
  assert.ok(g.laSat('nghe'), g.message);
  assert.ok(g.laSat('vao'), g.message);
  ketThuc(g, 'thua');
  assert.ok(!g.run!.dead);
  assert.equal(g.run!.truyen!.laSat, 'nuot');
  assert.deepEqual(viec(g), []);
  const muon = vhd((run) => { run.year = LA_SAT_HAN; });
  assert.deepEqual(viec(muon), []);
});

test('Hóa Sát Thảo: hái quanh Băng Hỏa Lưỡng Nghi Nhãn khi vào được mắt suối, mỗi năm một lần', () => {
  const g = gameAt('bicanh32', (run) => {
    run.year = 1005;
    Object.assign(run.player, hsPos(30));
    run.flags['giai_doc:doc_co_bac'] = 1004;
  });
  assert.equal(g.hoaSatInfo()?.block, undefined);
  assert.ok(g.haiHoaSat(), g.message);
  assert.equal(g.run!.player.bag[TRAN_SAT], 1);
  assert.ok(g.hoaSatInfo()?.block, 'năm nay đã hái');
  const cam = gameAt('bicanh32', (run) => { run.year = 1005; });
  assert.ok(cam.hoaSatInfo()?.block?.includes('Độc Cô Bác'));
  assert.equal(gameAt('kinh2').hoaSatInfo(), undefined);
});

/** Đã cứu Bỉ Bỉ Đông; tới Gia Lăng Quan đầu năm 1019 (Đường Tam đã nhận Hải Thần như truyện). */
const toiGLQ = (): Game => {
  const g = gameAt('kinh1');
  g.rest(10);
  g.rest(9.05);
  g.run!.truyen!.laSat = 'cuu';
  g.run!.place = 'quan26';
  Object.assign(g.run!.player, hsPos(95));
  g.rest(0.01);
  return g;
};

test('Song Thần: đã cứu Bỉ Bỉ Đông thì đứng về phía bà đánh Đường Tam; thắng thì Đường Tam tử trận, bà sống, đế quốc còn', () => {
  const g = toiGLQ();
  const info = g.hoGiaInfo();
  assert.ok(info, 'phải mở trận');
  assert.ok(info.dich.some((n) => n.id === nvId('duong_tam')));
  assert.ok(g.hoGia(), g.message);
  const b = g.run!.battle!;
  assert.equal(b.cause.by, 'ho_gia');
  assert.ok(b.lethal);
  assert.ok(b.units.some((u) => u.side === 'ta' && u.npc === nvId('bi_bi_dong')), 'Bỉ Bỉ Đông đánh cùng');
  ketThuc(g, 'thang');
  assert.ok(!nv(g, 'duong_tam').alive);
  g.rest(1);
  assert.ok(nv(g, 'bi_bi_dong').alive, 'Bỉ Bỉ Đông không tử trận');
  assert.equal(g.run!.flags.de_quoc_tan, undefined);
  assert.equal(W.regionName('nuoc2'), 'Võ Hồn Đế Quốc');
  assert.equal(g.run!.log.filter((l) => l.text.startsWith('Tin lớn') && l.text.includes('đứng về phía Giáo Hoàng')).length, 1);
});

test('Song Thần phe Giáo Hoàng: thua là chết, truyện đi như cũ; không cứu bà thì không có trận này', () => {
  const g = toiGLQ();
  assert.ok(g.hoGia(), g.message);
  ketThuc(g, 'thua');
  assert.ok(g.run!.dead);
  const k = gameAt('kinh1');
  k.rest(10);
  k.rest(9.05);
  k.run!.place = 'quan26';
  k.rest(0.01);
  assert.equal(k.hoGiaInfo(), undefined);
});
