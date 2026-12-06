// Thế giới hồn sư, đợt H5b: đấu hồn trường (đăng ký biệt hiệu, lên đài, huy chương, thưởng, tự cược).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { autoAct } from '../src/core/battle.ts';
import { bacOf, bangDaiLuc, bangThanh, coDauHon, CUOC_MAX, diemThang, thuong, THUONG_DAI_LUC, THUONG_THANH } from '../src/core/dau_hon.ts';
import { Game } from '../src/core/game.ts';
import { fromSeed } from '../src/core/rng.ts';
import type { Store } from '../src/core/save.ts';
import { hsPos, type RunState } from '../src/core/state.ts';
import { thucTinh } from '../src/core/thuc_tinh.ts';
import { World, type WorldDef } from '../src/core/world.ts';
import { ITEMS } from '../src/data/items.ts';
import { hsLevel, useRules } from '../src/data/realms.ts';

useRules('hon_su');
const W = new World(JSON.parse(readFileSync(new URL('../src/data/world_hon_su.json', import.meta.url), 'utf8')) as WorldDef);
const named = (n: string) => W.def.places.find((p) => p.name === n)!;
class Mem implements Store {
  m = new Map<string, string>();
  getItem(k: string) { return this.m.get(k) ?? null; }
  setItem(k: string, v: string) { this.m.set(k, v); }
  removeItem(k: string) { this.m.delete(k); }
}
const SEED = Array.from({ length: 2000 }, (_, i) => `dh${i}`).find((s) => { const t = thucTinh(s, W); return t.hs.tt >= 5 && !t.hs.vh2; })!;
const TD = named('Thiên Đấu Thành').id;
const gameAt = (o: { cap?: number; stones?: number; setup?: (run: RunState) => void } = {}): Game => {
  const g = new Game({ store: new Mem(), world: W, events: [], items: ITEMS });
  g.newRun({ seed: SEED, name: 'Thử', gender: 'nam' }, (run) => {
    run.place = TD;
    Object.assign(run.player, hsPos(o.cap ?? 25));
    // Đủ hồn hoàn theo cấp (mỗi bình cảnh một vòng), như người chơi thật.
    run.player.hs!.rings = Array.from({ length: Math.floor((o.cap ?? 25) / 10) }, (_, k) => ({ loai: 'man_da_la_xa', ten: 'Mạn Đà La Xà', nam: [400, 700, 1700][k] ?? 4000, huong: 'khong_che' as const }));
    run.player.stones = o.stones ?? 100;
    o.setup?.(run);
  });
  return g;
};
const fight = (g: Game): string | undefined => {
  g.battle({ do: 'nhanh' });
  for (let k = 0; k < 80 && g.run!.battle && !g.run!.battle.end; k++) g.battle(autoAct(g.run!));
  const end = g.run!.battle?.end;
  if (g.run!.battle) g.battle({ do: 'dong' });
  return end;
};

test('đấu hồn trường ở thành và kinh đô; phải là hồn sư, đăng ký biệt hiệu trước khi lên đài', () => {
  assert.ok(coDauHon(W, TD) && coDauHon(W, named('Tác Thác Thành').id));
  assert.ok(!coDauHon(W, named('Thánh Hồn Thôn').id));
  const g = gameAt();
  assert.ok(g.dauHonInfo()?.block?.includes('biệt hiệu'));
  assert.ok(!g.dangKyDauHon('A'), 'biệt hiệu quá ngắn');
  assert.ok(g.dangKyDauHon('  Lam   Ảnh '), g.message);
  assert.equal(g.run!.dh?.bietHieu, 'Lam Ảnh');
  assert.ok(!g.dangKyDauHon('Khác'), 'đã có biệt hiệu');
  const pham = gameAt({ cap: 0 });
  assert.ok(pham.dauHonInfo()?.dangKyBlock?.includes('hồn sư'));
});

test('lên đài: một đối thủ cùng tầm cấp, không mất mạng, không bỏ chạy; cược không quá mức và không quá tiền có', () => {
  const g = gameAt({ stones: 3 });
  g.dangKyDauHon('Thử Đài');
  assert.ok(!g.lenDai(CUOC_MAX[0] + 1), 'quá mức cược');
  assert.ok(!g.lenDai(4), 'không đủ tiền');
  assert.ok(g.lenDai(0), g.message);
  const b = g.run!.battle!, foes = b.units.filter((u) => u.side === 'dich');
  assert.equal(foes.length, 1);
  assert.ok(Math.abs(hsLevel(foes[0].realm, foes[0].stage) - 25) <= 3);
  assert.equal(b.lethal, false);
  assert.equal(b.noFlee, true);
});

test('thắng thì có thưởng và ăn cược, thua mất cược; đếm trận, lên huy chương khi đủ trận thắng', () => {
  assert.deepEqual([bacOf(0), bacOf(9), bacOf(10), bacOf(70), bacOf(300), bacOf(999)], [0, 0, 1, 3, 5, 5]);
  let thang = 0, thua = 0;
  for (let i = 0; i < 16; i++) {
    const g = gameAt({ stones: 100, setup: (run) => { run.rng = fromSeed(`dai${i}`).state; run.dh = { bietHieu: 'Thử', thang: 9, thua: 0, chuoi: 0 }; } });
    const s0 = g.run!.player.stones;
    assert.ok(g.lenDai(4), g.message);
    const end = fight(g), s1 = g.run!.player.stones;
    assert.ok(!g.run!.dead);
    if (end === 'thang') {
      thang++;
      assert.equal(Math.round((s1 - s0) * 100), Math.round((thuong(0, g.run!.player.realm) + 4 * 0.9) * 100));
      assert.equal(g.run!.dh!.thang, 10);
      assert.equal(bacOf(g.run!.dh!.thang), 1, 'lên huy chương Đồng');
      assert.ok(g.outcome!.text.some((t) => t.includes('Đồng')));
    } else if (end === 'thua') {
      thua++;
      assert.equal(Math.round((s0 - s1) * 100), 400);
      assert.deepEqual([g.run!.dh!.thua, g.run!.dh!.chuoi], [1, 0]);
    }
  }
  // Cùng tầm cấp: thắng thua đều có, không phải trận cho không.
  assert.ok(thang >= 4 && thua >= 2, `thắng ${thang}, thua ${thua}`);
});

/** Chiến đội dựng sẵn: n đồng đội cùng tầm cấp 25 (sinh năm 990, tiên thiên 7, thiên phú 1). */
const doiSan = (n: number) => (run: RunState) => {
  run.doi = Array.from({ length: n }, (_, i) => ({ id: `ban${i}`, ten: `Bạn ${i + 1}`, gender: 'nam' as const, born: 990, tt: 7, t: 1, tu: TD }));
  run.dh = { bietHieu: 'Đội Thử', thang: 0, thua: 0, chuoi: 0, diem: 0, thanh: {}, xet: Math.floor(run.year) };
};

test('đấu đội: cả chiến đội từ 3 người lên đài, đối thủ đông bằng đội ta; thắng thưởng nửa phần mỗi người, được điểm gấp đôi', () => {
  const ba = gameAt({ setup: doiSan(1) });
  assert.ok(!ba.lenDai(0, 'doi_hinh'), 'chiến đội 2 người chưa đấu đội được');
  let won = 0;
  for (let i = 0; i < 6; i++) {
    const g = gameAt({ setup: (run) => { doiSan(4)(run); run.rng = fromSeed(`doi${i}`).state; } });
    assert.ok(g.lenDai(0, 'doi_hinh'), g.message);
    const b = g.run!.battle!;
    assert.deepEqual([b.units.filter((u) => u.side === 'ta').length, b.units.filter((u) => u.side === 'dich').length], [5, 5]);
    assert.equal(b.cause.by === 'dau_hon' && b.cause.nhom, 5);
    const s0 = g.run!.player.stones, realm = g.run!.player.realm, end = fight(g);
    if (end === 'thang') {
      won++;
      assert.equal(Math.round((g.run!.player.stones - s0) * 100), Math.round(thuong(0, realm) * 2.5 * 100));
      assert.deepEqual([g.run!.dh!.diem, g.run!.dh!.thanh![TD]], [diemThang(0, 'doi_hinh'), diemThang(0, 'doi_hinh')]);
    }
  }
  assert.ok(won >= 1, `thắng ${won}/6`);
});

test('bảng đấu hồn: mỗi thành một bảng đổi theo năm, đại lục gộp ba người đầu mỗi thành; điểm thắng đưa người chơi lên bảng', () => {
  const g = gameAt({ setup: doiSan(0) });
  const b = bangThanh(g.run!, W);
  assert.equal(b.length, 12, 'kinh đô 12 người');
  assert.deepEqual(bangThanh(g.run!, W), b, 'tất định trong năm');
  assert.equal(bangThanh(g.run!, W, named('Tác Thác Thành').id).length, 8);
  const dl = bangDaiLuc(g.run!, W), n = W.def.places.filter((p) => coDauHon(W, p.id)).length;
  assert.equal(dl.length, n * 3);
  // Chưa có điểm: không ở trên bảng; có điểm ở thành này thì lên bảng thành ấy.
  assert.ok(!b.some((x) => x.ta));
  g.run!.dh!.thanh = { [TD]: 999999 };
  g.run!.dh!.diem = 999999;
  assert.equal(bangThanh(g.run!, W)[0].ta, true);
  assert.equal(bangDaiLuc(g.run!, W)[0].ta, true);
  assert.ok(!bangThanh(g.run!, W, named('Tác Thác Thành').id).some((x) => x.ta), 'điểm ở thành khác không tính');
  // Đầu năm sau: hạng 1 đại lục và đứng đầu Thiên Đấu Thành có thưởng.
  const s0 = g.run!.player.stones;
  g.rest(1);
  assert.equal(Math.round(g.run!.player.stones - s0), THUONG_DAI_LUC[0] + THUONG_THANH);
  assert.ok(g.run!.log.some((l) => l.text.includes('Thưởng bảng đấu hồn')));
});

test('khiêu chiến: chỉ người xếp trên mình, đánh đúng cấp người ấy, thắng được gấp ba điểm', () => {
  const g = gameAt({ setup: (run) => { doiSan(0)(run); run.dh!.thanh = { [TD]: 1 }; } });
  const b = bangThanh(g.run!, W), duoi = b[b.length - 1];
  assert.ok(duoi.ta, 'người chơi 1 điểm đứng cuối');
  const tren = b[0];
  assert.equal(g.thachBlock(tren.id), undefined);
  assert.ok(g.khieuChien(tren.id), g.message);
  const foe = g.run!.battle!.units.find((u) => u.side === 'dich')!;
  assert.equal(hsLevel(foe.realm, foe.stage), tren.level);
  assert.equal(foe.name, tren.ten);
  const end = fight(g);
  if (end === 'thang') assert.equal(g.run!.dh!.diem, diemThang(0, 'thach'));
  else if (end === 'thua') assert.equal(g.run!.dh!.diem, 0);
});
