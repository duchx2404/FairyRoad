// Chọn xuất thân và chỉnh tư chất lúc tạo kiếp (user 2026-12-07), cả hai thế giới.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { createRun, TU_CHAT, type NewRun } from '../src/core/state.ts';
import { Game } from '../src/core/game.ts';
import { ITEMS } from '../src/data/items.ts';
import { World, type WorldDef } from '../src/core/world.ts';
import { ORIGIN_IDS } from '../src/data/origins.ts';
import { LOAI_HOA_HINH, TOC } from '../src/core/thuc_tinh.ts';
import { useRules } from '../src/data/realms.ts';

const doc = (f: string) => new World(JSON.parse(readFileSync(new URL(`../src/data/${f}`, import.meta.url), 'utf8')) as WorldDef);
const base: NewRun = { seed: 'xt1', name: 'Thử', gender: 'nam' };

test('tu tiên: chọn xuất thân nào ra đúng xuất thân ấy; không chọn thì trời gieo như cũ', () => {
  useRules('tu_tien');
  const W = doc('world.json');
  const goc = createRun(base, W).player.origin;
  for (const id of ORIGIN_IDS) assert.equal(createRun({ ...base, xuatThan: id }, W).player.origin, id);
  assert.equal(createRun({ ...base, xuatThan: 'khong_co' }, W).player.origin, goc);
  assert.equal(createRun({ ...base, xuatThan: '' }, W).player.origin, goc);
});

test('tu tiên: tư chất chỉnh tay được giữ nguyên, ngoài khoảng thì kẹp về 1–20', () => {
  useRules('tu_tien');
  const W = doc('world.json');
  assert.deepEqual(createRun({ ...base, tuChat: { can: 20, ngo: 1, than: 15, khi: 7 } }, W).player.stats, { can: 20, ngo: 1, than: 15, khi: 7 });
  assert.deepEqual(createRun({ ...base, tuChat: { can: 99, ngo: -3, than: 12.6, khi: Number.NaN } }, W).player.stats, { can: TU_CHAT[1], ngo: TU_CHAT[0], than: 13, khi: 10 });
});

test('hồn sư: chọn xuất thân thường và gia tộc kèm tộc', () => {
  useRules('hon_su');
  const W = doc('world_hon_su.json');
  for (const xt of ['nong', 'tho', 'hon_su']) assert.equal(createRun({ ...base, nho: true, xuatThan: xt }, W).player.origin, `hs:${xt}`);
  for (const xt of ['chi_thu', 'dich_he']) {
    for (const toc of Object.keys(TOC)) {
      const p = createRun({ ...base, nho: true, xuatThan: `${xt}:${toc}` }, W).player;
      assert.equal(p.origin, `hs:${xt}`, `${xt}:${toc}`);
      assert.equal(p.hs?.toc, toc, `${xt}:${toc}`);
    }
  }
  // Mã sai hoặc cố chọn hóa hình qua ô xuất thân: về trời gieo.
  const goc = createRun({ ...base, nho: true }, W).player.origin;
  assert.equal(createRun({ ...base, nho: true, xuatThan: 'hoa_hinh' }, W).player.origin, goc);
  assert.equal(createRun({ ...base, nho: true, xuatThan: 'xyz' }, W).player.origin, goc);
});

test('chơi lại giữ nguyên xuất thân, tộc, tư chất, mẫu hình đã chọn lúc tạo kiếp (user 2026-12-07)', () => {
  useRules('hon_su');
  const W = doc('world_hon_su.json'), m = new Map<string, string>();
  const g = new Game({ store: { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => void m.set(k, v), removeItem: (k) => void m.delete(k) }, world: W, events: [], items: ITEMS });
  const tc = { can: 20, ngo: 20, than: 20, khi: 20 };
  g.newRun({ ...base, nho: true, xuatThan: 'dich_he:thien', tuChat: tc, hinhBo: 'pc_nam4' });
  const goc = g.run!.player;
  assert.equal(goc.origin, 'hs:dich_he');
  assert.equal(goc.hs?.toc, 'thien');
  g.run!.player.stats.can = 5; // đổi giữa chừng
  assert.ok(g.choiLai());
  const p = g.run!.player;
  assert.equal(p.origin, 'hs:dich_he');
  assert.equal(p.hs?.toc, 'thien');
  assert.deepEqual(p.stats, tc);
  assert.equal(p.hinhBo, 'pc_nam4');
  // Kiếp cũ chưa lưu lựa chọn: xuất thân, tộc lấy từ thân thế; chưa có hồn hoàn thì giữ chỉ số đang có.
  delete g.run!.tao;
  g.run!.player.stats.ngo = 17;
  assert.ok(g.choiLai());
  assert.equal(g.run!.player.origin, 'hs:dich_he');
  assert.equal(g.run!.player.hs?.toc, 'thien');
  assert.equal(g.run!.player.stats.ngo, 17);
  // Trời gieo hết: chơi lại ra đúng kiếp gieo ấy.
  g.newRun({ ...base, seed: 'xt9', nho: true });
  const a = structuredClone(g.run!.player);
  assert.ok(g.choiLai());
  assert.equal(g.run!.player.origin, a.origin);
  assert.deepEqual(g.run!.player.stats, a.stats);
});

test('hồn sư: tư chất chỉnh tay, kể cả khi hóa hình', () => {
  useRules('hon_su');
  const W = doc('world_hon_su.json');
  const tc = { can: 18, ngo: 19, than: 20, khi: 3 };
  assert.deepEqual(createRun({ ...base, nho: true, tuChat: tc }, W).player.stats, tc);
  assert.deepEqual(createRun({ ...base, hoaHinh: LOAI_HOA_HINH[0]!.id, tuChat: tc }, W).player.stats, tc);
});
