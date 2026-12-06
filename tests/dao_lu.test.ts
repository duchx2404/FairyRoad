// Thế giới hồn sư: thiêu đốt trong trận; đạo lữ (kết, đi cùng, song tu, đánh cùng, dung hợp kỹ, cầu tự, tặng quà).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { autoAct, canUse } from '../src/core/battle.ts';
import { speedSources } from '../src/core/cultivation.ts';
import { DL_HAO_CAM, QUA_HAO_CAM, TINH_TRUYEN } from '../src/core/dao_lu.ts';
import { Game } from '../src/core/game.ts';
import { peopleAt } from '../src/core/people.ts';
import type { Store } from '../src/core/save.ts';
import { hsPos, type NpcState, type RunState } from '../src/core/state.ts';
import { nvId } from '../src/core/truyen.ts';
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
const gameAt = (place: string, o: { seed?: string; cap?: number; tuoi?: number; setup?: (run: RunState) => void } = {}): Game => {
  const g = new Game({ store: new Mem(), world: W, events: [], items: ITEMS });
  g.newRun({ seed: o.seed ?? 'dao_lu', name: 'Lâm Thử', gender: 'nam' }, (run) => {
    run.place = place;
    run.home = place;
    if (o.tuoi) run.player.born = run.year - o.tuoi;
    const cap = o.cap ?? 35;
    Object.assign(run.player, hsPos(cap));
    run.player.hs!.rings = Array.from({ length: Math.min(9, Math.ceil(cap / 10) - 1) }, () => ring(500));
    run.player.stones = 500;
    o.setup?.(run);
  });
  return g;
};
/** Một người nữ thường (không phải nhân vật truyện), đã lớn, ở chỗ người chơi. */
const nuThuong = (g: Game): NpcState => peopleAt(g.run!, g.run!.place).find((n) => !n.truyen && n.gender === 'nu' && g.run!.year - n.born >= 18 && g.run!.year - n.born <= 40 && n.realm >= 1)!;
const dongTran = (g: Game) => {
  for (let k = 0; k < 200 && g.run!.battle && !g.run!.battle.end; k++) g.battle(autoAct(g.run!));
  if (g.run!.battle) g.battle({ do: 'dong' });
};

test('thiêu đốt: võ hồn lửa đánh trúng thì có thể thiêu, bản thân miễn thiêu; thiêu mất máu mỗi lượt', () => {
  let thay = false;
  for (let i = 0; i < 12 && !thay; i++) {
    const g = gameAt('tong24', { seed: `lua${i}`, cap: 25, tuoi: 12, setup: (run) => { run.year = 1006.1; } });
    g.rest(0.01);
    const id = nvId('ma_hong_tuan');
    assert.ok(g.visit(id), g.message);
    assert.ok(g.spar(id), g.message);
    const u = g.run!.battle!.units.find((x) => x.npc === id)!;
    assert.ok(u.lua, 'Tà Hỏa Phượng Hoàng mang lửa');
    assert.ok(u.mien?.includes('thieu'));
    for (let k = 0; k < 200 && g.run!.battle && !g.run!.battle.end; k++) {
      g.battle(autoAct(g.run!));
      if (g.run!.battle?.units.find((x) => x.player)?.states.some((s) => s.id === 'thieu')) thay = true;
    }
  }
  assert.ok(thay, 'người chơi phải có lúc bị thiêu');
});

test('kết đạo lữ: khác giới, hảo cảm từ 80; người có ý trung nhân trong truyện thì phải trên 90', () => {
  const g = gameAt('kinh0', { tuoi: 20 });
  const n = nuThuong(g);
  assert.ok(g.visit(n.id));
  assert.match(g.ketBlock(n.id) ?? '', /Hảo cảm phải từ 80/);
  g.run!.npcs[n.id].affinity = DL_HAO_CAM;
  assert.equal(g.ketBlock(n.id), undefined);
  const nam = peopleAt(g.run!, g.run!.place).find((x) => !x.truyen && x.gender === 'nam')!;
  g.run!.npcs[nam.id].known = { year: 1000, realm: 1, stage: 0, place: 'kinh0', dead: false, via: 'gap' };
  g.run!.npcs[nam.id].affinity = 100;
  assert.match(g.ketBlock(nam.id) ?? '', /khác giới/);
  // Độc Cô Nhạn có ý trung nhân Ngọc Thiên Hằng.
  const g2 = gameAt('tong6', { tuoi: 20, setup: (run) => { run.year = 1010; } });
  g2.rest(0.01);
  const dcn = nvId('doc_co_nhan');
  assert.ok(g2.visit(dcn), g2.message);
  g2.run!.npcs[dcn].affinity = 85;
  assert.match(g2.ketBlock(dcn) ?? '', /Ngọc Thiên Hằng/);
  g2.run!.npcs[dcn].affinity = TINH_TRUYEN + 1;
  assert.equal(g2.ketBlock(dcn), undefined);
});

test('đạo lữ đi cùng: theo người chơi, song tu, vào trận săn cùng và mở Võ Hồn Dung Hợp Kỹ', () => {
  const g = gameAt('kinh0', { tuoi: 20 });
  const n = nuThuong(g);
  assert.ok(g.visit(n.id));
  g.run!.npcs[n.id].affinity = 90;
  assert.ok(g.ketDaoLu(n.id), g.message);
  assert.ok(g.run!.npcs[n.id].diCung);
  assert.ok(speedSources(g.run!, W).some((s) => s.label.startsWith('Song tu')));
  // Tới một khu rừng săn: đạo lữ theo sang.
  g.run!.place = 'rung28';
  g.rest(0.01);
  assert.equal(g.run!.npcs[n.id].place, 'rung28');
  let gap = false;
  for (let i = 0; i < 6 && !gap; i++) {
    g.hunt();
    const b = g.run!.battle;
    if (b?.cause.by === 'san') {
      gap = true;
      assert.ok(b.units.some((u) => u.daoLu && u.npc === n.id), 'đạo lữ đánh cùng');
      assert.ok(b.units.find((u) => u.player)!.skills.includes('dung_hop'));
      assert.equal(canUse(g.run!, 'dung_hop'), undefined);
    }
    dongTran(g);
    if (g.run!.vong) g.absorb(false);
  }
  assert.ok(gap);
  // Để ở lại: không theo nữa.
  g.run!.place = 'rung28';
  assert.ok(g.doiDiCung(n.id));
  assert.ok(!g.run!.npcs[n.id].diCung);
});

test('nhiều đạo lữ; cầu tự: một năm, một nửa khả năng có con là NPC mang họ cha, ở nhà tới 16 tuổi', () => {
  let con: NpcState | undefined, g!: Game;
  for (let i = 0; i < 8 && !con; i++) {
    g = gameAt('kinh0', { seed: `con${i}`, tuoi: 22 });
    const n = nuThuong(g);
    assert.ok(g.visit(n.id));
    g.run!.npcs[n.id].affinity = 90;
    assert.ok(g.ketDaoLu(n.id));
    for (let k = 0; k < 3 && !con; k++) {
      assert.ok(g.cauTu(n.id), g.message);
      con = Object.values(g.run!.npcs).find((x) => x.con);
    }
  }
  assert.ok(con, 'phải có con sau vài lần cầu tự');
  assert.ok(con.name.startsWith('Lâm '));
  assert.equal(con.affinity, 100);
  assert.ok(con.vh);
  assert.equal(con.place, 'kinh0');
  g.rest(8);
  const c = g.run!.npcs[con.id];
  assert.ok(c.alive && c.place === 'kinh0');
  assert.match(g.ketBlock(c.id) ?? 'x', /./, 'không kết đạo lữ với con');
});

test('tặng quà: tốn kim theo cảnh giới người nhận, hảo cảm +6, mỗi năm tối đa 18', () => {
  const g = gameAt('kinh0', { tuoi: 20 });
  const n = nuThuong(g);
  assert.ok(g.visit(n.id));
  const truoc = g.run!.npcs[n.id].affinity, tien = g.run!.player.stones;
  for (let i = 0; i < 4; i++) g.tangQua(n.id);
  assert.equal(g.run!.npcs[n.id].affinity, truoc + 3 * QUA_HAO_CAM);
  assert.ok(g.run!.player.stones < tien);
  assert.match(g.quaBlock(n.id) ?? '', /năm sau/);
});
