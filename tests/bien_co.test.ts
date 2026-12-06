// Thế giới hồn sư, đợt H6d: bản đồ đổi theo biến cố (Lam Điện thành phế tích, Võ Hồn Đế Quốc, Sát Lục Chi Đô sụp).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { Game } from '../src/core/game.ts';
import type { Store } from '../src/core/save.ts';
import type { RunState } from '../src/core/state.ts';
import { nvId } from '../src/core/truyen.ts';
import { tongAt } from '../src/core/tong_hs.ts';
import { CHIEN_TUYEN, F_LAM_DIEN, GIA_LANG, LAM_DIEN, NUOC_VHD, SAT_LUC_DO } from '../src/core/bien_co.ts';
import { World, type WorldDef } from '../src/core/world.ts';
import { useRules } from '../src/data/realms.ts';

useRules('hon_su');
const W = new World(JSON.parse(readFileSync(new URL('../src/data/world_hon_su.json', import.meta.url), 'utf8')) as WorldDef);
class Mem implements Store {
  m = new Map<string, string>();
  getItem(k: string) { return this.m.get(k) ?? null; }
  setItem(k: string, v: string) { this.m.set(k, v); }
  removeItem(k: string) { this.m.delete(k); }
}
const gameAt = (place: string, setup?: (run: RunState) => void): Game => {
  const g = new Game({ store: new Mem(), world: W, events: [] });
  g.newRun({ seed: 'bienco1', name: 'Thử', gender: 'nam' }, (run) => {
    run.place = place;
    setup?.(run);
  });
  return g;
};
const tin = (g: Game, s: string) => g.run!.log.filter((l) => l.text.startsWith('Tin lớn') && l.text.includes(s)).length;
const GOC = W.places.get(LAM_DIEN)!.name;

test('Lam Điện Tông bị diệt năm 1015: thành phế tích, hết tông để vào, người trong tông chết hoặc chạy về Hạo Thiên Tông', () => {
  const g = gameAt('kinh1');
  const nguoi = () => Object.values(g.run!.npcs).filter((n) => n.alive && !n.truyen && (n.faction === F_LAM_DIEN || n.home === LAM_DIEN));
  assert.ok(nguoi().length > 0, 'phải có người trong tông lúc đầu');
  assert.ok(tongAt(W, LAM_DIEN));
  g.rest(10);
  g.rest(5.1); // 1015,1
  assert.equal(W.place(LAM_DIEN).name, GOC);
  g.rest(0.3); // 1015,4
  assert.equal(g.run!.flags.lam_dien_huy, 1015.25);
  const p = W.place(LAM_DIEN);
  assert.equal(p.name, 'Phế tích Lam Điện Tông');
  assert.equal(p.kind, 'ditich');
  assert.equal(tongAt(W, LAM_DIEN), undefined);
  assert.ok(W.diet.has(F_LAM_DIEN));
  assert.equal(nguoi().length, 0);
  assert.equal(tin(g, 'Lam Điện Bá Vương Long Tông'), 1);
  // Nhân vật truyện: Ngọc Nguyên Chấn tử trận, Ngọc Thiên Hằng ở Hạo Thiên Tông.
  assert.ok(!g.run!.npcs[nvId('ngoc_nguyen_chan')]?.alive);
  g.rest(10);
  assert.ok(!Object.values(g.run!.npcs).some((n) => n.alive && !n.an && n.place === LAM_DIEN && n.truyen), 'không ai theo truyện ở phế tích');
});

test('người chơi trong Lam Điện Tông lúc tông bị diệt: mất tông môn', () => {
  const g = gameAt('kinh1', (run) => { run.tong = { fac: F_LAM_DIEN, bac: 0, khach: true, congHien: 30, congTich: 0, vao: 1000, luong: 0 }; });
  g.rest(10);
  assert.equal(g.run!.tong?.fac, F_LAM_DIEN);
  g.rest(5.5);
  assert.equal(g.run!.tong, undefined);
  assert.ok(g.run!.log.some((l) => l.text.includes('không còn tông môn')));
});

test('Võ Hồn Đế Quốc: đất Võ Hồn Điện đổi tên từ 1016,5 tới Song Thần Chi Chiến; Gia Lăng Quan là chiến tuyến', () => {
  const g = gameAt('kinh1');
  const goc = W.regionName(NUOC_VHD), hiem = W.places.get(GIA_LANG)!.danger;
  assert.equal(goc, 'Võ Hồn Điện');
  g.rest(10);
  g.rest(6.6); // 1016,6
  assert.equal(W.regionName(NUOC_VHD), 'Võ Hồn Đế Quốc');
  assert.equal(W.place(GIA_LANG).danger, CHIEN_TUYEN);
  g.rest(4); // 1020,6: Song Thần xong
  assert.notEqual(g.run!.flags.de_quoc_tan, undefined);
  assert.equal(W.regionName(NUOC_VHD), goc);
  assert.equal(W.place(GIA_LANG).danger, hiem);
});

test('Đường Tam rời truyện trước 1019: không có Song Thần, Võ Hồn Đế Quốc còn đó', () => {
  const g = gameAt('kinh1');
  g.rest(10);
  const dt = g.run!.npcs[nvId('duong_tam')];
  dt.alive = false;
  dt.died = 1010;
  dt.affinity = 1;
  g.rest(11);
  assert.notEqual(g.run!.flags.de_quoc, undefined);
  assert.equal(g.run!.flags.de_quoc_tan, undefined);
  assert.equal(W.regionName(NUOC_VHD), 'Võ Hồn Đế Quốc');
});

test('Sát Lục Chi Đô sụp sớm: thành phế tích, bớt hiểm; nhân vật truyện không tới đó nữa', () => {
  const g = gameAt('kinh1', (run) => { run.flags.sat_luc_huy = 1005; });
  assert.equal(W.place(SAT_LUC_DO).name, 'Phế tích Sát Lục Chi Đô');
  assert.equal(W.place(SAT_LUC_DO).kind, 'ditich');
  g.rest(10);
  g.rest(2); // 1012
  assert.ok(!Object.values(g.run!.npcs).some((n) => n.alive && !n.an && n.place === SAT_LUC_DO && n.truyen));
  assert.equal(tin(g, 'Địa Ngục Lộ'), 0);
});

test('bản đồ đổi theo từng kiếp: hai kiếp dùng chung bản đồ không lẫn nhau; hành động hỏng thì bản đồ về như bản lưu', () => {
  const a = gameAt('kinh1');
  a.rest(10);
  a.rest(6);
  assert.equal(W.place(LAM_DIEN).name, 'Phế tích Lam Điện Tông');
  const b = gameAt('kinh1');
  assert.equal(W.place(LAM_DIEN).name, GOC);
  b.rest(0.1);
  assert.equal(W.place(LAM_DIEN).name, GOC);
  a.rest(0.1);
  assert.equal(W.place(LAM_DIEN).name, 'Phế tích Lam Điện Tông');
  assert.equal(b.travel('khong_co'), false);
  assert.equal(W.place(LAM_DIEN).name, GOC);
});
