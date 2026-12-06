// Thế giới hồn sư: tự thành thần bằng ngưng tụ thần cách (src/core/than_cach.ts); Hải Thần thần trang (khảo 9).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { Game } from '../src/core/game.ts';
import type { Store } from '../src/core/save.ts';
import { hsPos, lifespan, type RunState } from '../src/core/state.ts';
import { playerUnit } from '../src/core/battle.ts';
import { boneMods, boneName, type Cot } from '../src/core/hon_cot.ts';
import { goiYTen, THAN_CACH_THAO, THAN_LUC } from '../src/core/than_cach.ts';
import { voHon } from '../src/core/thuc_tinh.ts';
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
/** Đầy cấp 99, chín hồn hoàn; honDan viên hồn đan. */
const cucHan = (seed: string, honDan: number, setup?: (run: RunState) => void): Game => {
  const g = new Game({ store: new Mem(), world: W, events: [], items: ITEMS });
  g.newRun({ seed, name: 'Thử', gender: 'nam' }, (run) => {
    run.place = 'kinh0';
    Object.assign(run.player, hsPos(99), { progress: 1 });
    run.player.hs!.rings = Array.from({ length: 9 }, () => ring(100000));
    if (honDan) run.player.hs!.honDan = honDan;
    setup?.(run);
  });
  return g;
};

test('ngưng tụ thần cách: cần đầy cấp 99 và ít nhất một hồn đan; tiên thảo trợ giúp tăng tỉ lệ; tên thần vị tự gõ', () => {
  assert.ok(cucHan('tc0', 0).thanCachPlan()?.block?.includes('hồn đan'));
  assert.ok(cucHan('tc0b', 1, (run) => Object.assign(run.player, hsPos(95))).thanCachPlan()?.block?.includes('cấp 99'));
  const g = cucHan('tc1', 2, (run) => { run.player.bag.tt_bat_bien_tien_lan = 1; });
  const goc = g.thanCachPlan()!, tro = g.thanCachPlan('tt_bat_bien_tien_lan')!;
  assert.equal(goc.block, undefined);
  assert.equal(goc.cap, 2, 'hai hồn đan: thần vị cấp 2');
  assert.deepEqual(goc.thao, ['tt_bat_bien_tien_lan']);
  assert.ok(Math.abs(tro.chance - Math.min(0.9, goc.chance + THAN_CACH_THAO)) < 1e-9);
  assert.equal(g.ngungThanCach('  '), false, 'phải đặt tên');
});

test('gợi ý năm tên thần vị: theo võ hồn, định vị; không trùng nhau, không trùng thần vị trong truyện', () => {
  for (const seed of ['g1', 'g2', 'g3', 'g4', 'g5', 'g6']) {
    const g = cucHan(seed, 1);
    const ds = goiYTen(g.run!), vh = voHon(g.run!.player.hs!.vh)!;
    assert.equal(ds.length, 5, seed);
    assert.equal(new Set(ds).size, 5);
    assert.ok(ds.every((t) => t.endsWith('Thần') && !['Hải Thần', 'Tu La Thần', 'Thiên Sứ Thần', 'La Sát Thần', 'Thú Thần'].includes(t)));
    assert.equal(ds[0], `${vh.ten.split(' ').slice(0, 2).join(' ')} Thần`, 'tên đầu theo võ hồn chính');
  }
});

test('thành thần: Thần cấp 100 tên tự đặt, thần lực theo cấp thần vị, thọ không giới hạn; hỏng thì trọng thương, tụt cấp, giữ hồn đan', () => {
  let thanh: Game | undefined, hong: Game | undefined;
  for (let i = 0; i < 40 && (!thanh || !hong); i++) {
    const g = cucHan(`tc_${i}`, 1, (run) => { run.player.bag.tt_bat_bien_tien_lan = 1; });
    const hp0 = playerUnit(g.run!).maxHp;
    assert.ok(g.ngungThanCach('Lam Hải Thần', 'tt_bat_bien_tien_lan'), g.message);
    assert.equal(g.run!.player.bag.tt_bat_bien_tien_lan, 0, 'đốt tiên thảo');
    if (g.run!.player.hs!.than) {
      thanh ??= g;
      const t = g.run!.player.hs!.than!;
      assert.deepEqual([t.ten, t.cap, t.ke], ['Lam Hải Thần', 3, false]);
      assert.equal(g.run!.flags.than_vi, 'tu_sang');
      assert.equal(lifespan(g.run!.player), Infinity);
      assert.ok(Math.abs(playerUnit(g.run!).maxHp / hp0 - (1 + THAN_LUC[3])) < 0.02);
      assert.ok(g.thanCachPlan()?.block?.includes('đã là Thần'));
      assert.ok(g.run!.log.some((l) => l.text.startsWith('Tin lớn') && l.text.includes('Lam Hải Thần')));
    } else {
      hong ??= g;
      assert.ok(g.run!.player.injury >= 40);
      assert.equal(g.run!.player.hs!.honDan, 1);
      assert.ok(g.thanCachPlan()?.block, 'trọng thương hoặc chưa đầy cấp thì chưa thử lại được');
    }
  }
  assert.ok(thanh && hong, 'phải gặp cả thành lẫn hỏng trong 40 lần');
});

test('Hải Thần thần trang: hồn cốt thân thể hóa thần trang, mạnh hơn hồn cốt trăm vạn năm, đủ bộ thêm sức; không thay được', () => {
  const thuong: Cot[] = [0, 1, 2, 3, 4, 5].map((vi) => ({ ...ring(1000000), vi }));
  const trang: Cot[] = thuong.map((c) => ({ ...c, than: 'Hải Thần' }));
  const a = boneMods(thuong), b = boneMods(trang);
  assert.ok(b.hp > a.hp && b.atk > a.atk && b.speed > a.speed && b.ttl > a.ttl);
  const thieu = boneMods([...trang.slice(0, 5), { ...ring(1000000), vi: 5 }]);
  assert.ok(b.atk > thieu.atk, 'đủ bộ sáu món thêm sức');
  assert.equal(boneName(trang[0]), 'Hải Thần thần trang: Đầu cốt');
  const g = cucHan('tc_trang', 0, (run) => {
    run.player.hs!.cot = [...trang, null];
    run.player.hs!.cotTui = [{ ...ring(100000), vi: 2 }];
  });
  assert.equal(g.fuseBone(0), false);
  assert.ok(g.message?.includes('thần trang'));
  assert.equal(g.detachBone(0), false, 'không tách được');
  assert.ok(g.message?.includes('thần trang'));
});
