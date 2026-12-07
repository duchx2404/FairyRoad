// Thế giới hồn sư, đợt H5c: học viện (nhập học, học phí, hạn vắng, ra trường, thầy dẫn săn, xếp hạng, chiến đội, Đại tái).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { autoAct } from '../src/core/battle.ts';
import { speedSources } from '../src/core/cultivation.ts';
import { thuong } from '../src/core/dau_hon.ts';
import { Game } from '../src/core/game.ts';
import { chienDoi, DOI, hocVienAt, hocVienList, isDaiTai, nextDaiTai, thayCap, xepHang } from '../src/core/hoc_vien.ts';
import { fromSeed } from '../src/core/rng.ts';
import type { Store } from '../src/core/save.ts';
import { hsPos, type RunState } from '../src/core/state.ts';
import { thucTinh, type Ring } from '../src/core/thuc_tinh.ts';
import { World, type WorldDef } from '../src/core/world.ts';
import { useRules } from '../src/data/realms.ts';

useRules('hon_su');
const W = new World(JSON.parse(readFileSync(new URL('../src/data/world_hon_su.json', import.meta.url), 'utf8')) as WorldDef);
const named = (n: string) => W.def.places.find((p) => p.name === n)!;
class Mem implements Store {
  m = new Map<string, string>();
  getItem(k: string) { return this.m.get(k) ?? null; }
  setItem(k: string, v: string) { this.m.set(k, v); }
  removeItem(k: string) { this.m.delete(k); }
}
const SEEDS = Array.from({ length: 2000 }, (_, i) => `hv${i}`);
/** Con nhà nông, có hồn lực, một võ hồn. */
const SEED = SEEDS.find((s) => { const t = thucTinh(s, W); return t.xt === 'nong' && t.hs.tt >= 5 && !t.hs.vh2; })!;
const ND = named('Nặc Đinh Sơ Cấp Hồn Sư Học Viện').id, SLK = named('Sử Lai Khắc Học Viện').id, TD = named('Thiên Đấu Hoàng Gia Học Viện').id;
const ring = (nam: number): Ring => ({ loai: 'man_da_la_xa', ten: 'Mạn Đà La Xà', nam, huong: 'khong_che' });
/** Kiếp ở một nơi, tuổi và cấp đặt sẵn (đủ hồn hoàn cho cấp ấy). */
const gameAt = (place: string, o: { tuoi?: number; cap?: number; stones?: number; setup?: (run: RunState) => void } = {}): Game => {
  const g = new Game({ store: new Mem(), world: W, events: [] });
  g.newRun({ seed: SEED, name: 'Thử', gender: 'nam' }, (run) => {
    run.place = place;
    if (o.tuoi) run.player.born = run.year - o.tuoi;
    if (o.cap) {
      Object.assign(run.player, hsPos(o.cap));
      run.player.hs!.rings = Array.from({ length: Math.min(9, Math.ceil(o.cap / 10) - 1) }, () => ring(400));
    }
    run.player.stones = o.stones ?? 100;
    o.setup?.(run);
  });
  return g;
};
const finish = (g: Game) => {
  if (g.run!.battle && !g.run!.battle.end) g.battle({ do: 'nhanh' });
  for (let k = 0; k < 80 && g.run!.battle && !g.run!.battle.end; k++) g.battle(autoAct(g.run!));
  if (g.run!.battle) g.battle({ do: 'dong' });
};

test('học viện trên bản đồ: Nặc Đinh sơ cấp, Sử Lai Khắc và hoàng gia cao cấp, học viện nhỏ dạy sơ và trung cấp', () => {
  assert.deepEqual([hocVienAt(W, ND)?.tu, hocVienAt(W, ND)?.den], [1, 1]);
  assert.deepEqual([hocVienAt(W, SLK)?.tu, hocVienAt(W, SLK)?.den], [3, 3]);
  assert.deepEqual([hocVienAt(W, TD)?.tu, hocVienAt(W, TD)?.den], [3, 3]);
  assert.deepEqual([hocVienAt(W, named('Cổ Tân Học Viện').id)?.tu, hocVienAt(W, named('Cổ Tân Học Viện').id)?.den], [1, 2]);
  assert.equal(hocVienAt(W, named('Hạo Thiên Tông').id), undefined);
});

test('nhập học sơ cấp: đóng học phí, có cờ cho sự kiện, tu ở trường nhanh hơn; công độc sinh không học phí', () => {
  const g = gameAt(ND);
  assert.equal(g.nhapHocInfo()?.bac, 1);
  assert.ok(g.nhapHoc(), g.message);
  assert.equal(g.run!.player.stones, 90);
  assert.equal(g.run!.hv?.bac, 1);
  assert.equal(g.run!.flags.hoc_vien, true);
  assert.ok(speedSources(g.run!, W).some((s) => s.label === 'Học viện' && s.mult > 1));
  // Học tiếp hai năm: đóng thêm hai năm học phí.
  g.rest(2);
  assert.equal(g.run!.player.stones, 70);
  const c = gameAt(ND, { stones: 0 });
  assert.ok(c.nhapHocInfo()?.block, 'không tiền thì không vào được');
  assert.ok(c.nhapHoc(true), c.message);
  assert.equal(c.run!.hv?.cong, true);
  c.rest(2);
  assert.equal(c.run!.player.stones, 0);
});

test('thư tiến cử: thức tỉnh ở Thánh Hồn Thôn thì Tố Vân Đào tiến cử làm công độc sinh ở Nặc Đinh; đi đường thật rồi nhập học', () => {
  const THT = named('Thánh Hồn Thôn').id;
  const g = gameAt(THT, { stones: 2, setup: (run) => { run.home = THT; } });
  const t = g.diHocInfo()!;
  assert.ok(t, 'phải có thư tiến cử');
  assert.equal(t.d.place, ND);
  assert.equal(t.chapSu, 'Tố Vân Đào');
  assert.equal(t.congBlock, undefined);
  assert.match(t.block ?? '', /Học phí/, 'nhà nông 2 kim không đủ học phí, vẫn làm công độc sinh được');
  const y0 = g.run!.year;
  assert.ok(g.diHoc('cong'), g.message);
  const run = g.run!;
  assert.deepEqual([run.place, run.hv?.place, run.hv?.cong, run.map[ND]], [ND, ND, true, 'den']);
  assert.ok(run.year - y0 >= t.years, 'mất thời gian đi đường');
  assert.match(g.outcome!.text[0], /rời Thánh Hồn Thôn/);
  assert.equal(g.diHocInfo(), undefined, 'đã vào học thì hết thư');
});

test('thư tiến cử: chỉ ở thôn quê nhà, có hồn lực, dưới 12 tuổi; thôn xa thì tới học viện sơ cấp gần nhất; từ chối thì thôi', () => {
  const CD = named('Cẩm Điền Thôn').id, THT = named('Thánh Hồn Thôn').id;
  const xa = gameAt(CD, { setup: (run) => { run.home = CD; } });
  assert.equal(xa.diHocInfo()?.d.fac.name, 'Cổ Tân Học Viện');
  assert.equal(xa.diHocInfo()?.chapSu, undefined);
  assert.ok(xa.diHoc('phi'), xa.message);
  assert.deepEqual([xa.run!.hv?.cong, xa.run!.player.stones], [undefined, 90]);
  const khong = gameAt(THT, { setup: (run) => { run.home = THT; } });
  assert.ok(khong.diHoc('khong'), khong.message);
  assert.deepEqual([khong.run!.place, khong.diHocInfo()], [THT, undefined]);
  // Không phải quê nhà, quê không phải thôn, quá tuổi, không có chút hồn lực nào: không có thư.
  assert.equal(gameAt(THT, { setup: (run) => { run.home = CD; } }).diHocInfo(), undefined);
  assert.equal(gameAt(ND, { setup: (run) => { run.home = ND; } }).diHocInfo(), undefined);
  assert.equal(gameAt(THT, { tuoi: 12, setup: (run) => { run.home = THT; } }).diHocInfo(), undefined);
  assert.equal(gameAt(THT, { setup: (run) => { run.home = THT; Object.assign(run.player, hsPos(0)); } }).diHocInfo(), undefined);
  // Hồn lực chưa tới cấp 1: vẫn có thư nhưng chưa đi được, có lý do.
  const non = gameAt(THT, { setup: (run) => { run.home = THT; Object.assign(run.player, hsPos(0.5)); } });
  assert.match(non.diHocInfo()?.congBlock ?? '', /cấp tối thiểu 1/);
  assert.ok(!non.diHoc('cong'));
});

test('vắng trường bao lâu cũng không bị xoá tên (user chốt), nhưng xa trường thì không được tu nhanh; đủ tuổi thì ra trường', () => {
  const g = gameAt(ND, { stones: 1000 });
  g.nhapHoc();
  g.run!.place = named('Thánh Hồn Thôn').id;
  g.rest(3);
  assert.ok(g.run!.hv, 'vẫn giữ tên sau 3 năm vắng');
  assert.ok(!speedSources(g.run!, W).some((s) => s.label.startsWith('Học viện')), 'xa trường không tu nhanh');
  const t = gameAt(ND, { tuoi: 11 });
  t.nhapHoc();
  t.rest(1.2);
  assert.equal(t.run!.hv, undefined);
  assert.equal(t.run!.flags.tot_nghiep_1, true);
});

test('cao cấp: Sử Lai Khắc dưới 13 tuổi từ cấp 25; hoàng gia người ngoài gia tộc phải từ cấp 30', () => {
  assert.ok(gameAt(SLK, { tuoi: 12, cap: 20 }).nhapHocInfo()?.block);
  assert.ok(gameAt(SLK, { tuoi: 13, cap: 29 }).nhapHocInfo()?.block);
  const g = gameAt(SLK, { tuoi: 12, cap: 29 });
  assert.equal(g.nhapHocInfo()?.block, undefined);
  assert.ok(g.nhapHoc(), g.message);
  assert.equal(g.run!.hv?.bac, 3);
  assert.equal(g.run!.player.stones, 112, 'cao cấp có học bổng, không học phí');
  assert.ok(gameAt(TD, { tuoi: 14, cap: 27 }).nhapHocInfo()?.block?.includes('gia tộc'));
  assert.equal(gameAt(TD, { tuoi: 14, cap: 31 }).nhapHocInfo()?.block, undefined);
  // Con nhà gia tộc (xuất thân lưu như kiếp thật "hs:chi_thu", "hs:dich_he") vào hoàng gia không cần cấp 30.
  for (const xt of ['hs:chi_thu', 'hs:dich_he']) assert.equal(gameAt(TD, { tuoi: 14, cap: 27, setup: (run) => { run.player.origin = xt; } }).nhapHocInfo()?.block, undefined, xt);
});

test('thầy dẫn săn: chỉ khi ở bình cảnh, không quá sức thầy, trận không mất mạng, thắng thì có đúng hồn hoàn đã chọn', () => {
  const g = gameAt(ND, { cap: 9 });
  g.nhapHoc();
  assert.ok(g.thaySanInfo()?.block, 'chưa tới bình cảnh');
  let won = 0;
  for (let i = 0; i < 10; i++) {
    const h = gameAt(ND, { cap: 10, setup: (run) => { run.rng = fromSeed(`thay${i}`).state; } });
    h.nhapHoc();
    const info = h.thaySanInfo()!;
    assert.equal(info.block, undefined, info.block);
    assert.ok(info.cap >= 423 && info.cap === thayCap(info.thay!.realm));
    assert.ok(!h.thaySan('man_da_la_xa', info.cap + 1, 'khong_che'), 'quá sức thầy');
    assert.ok(h.thaySan('man_da_la_xa', 423, 'khong_che'), h.message);
    const b = h.run!.battle!;
    assert.equal(b.lethal, false);
    assert.deepEqual(b.units.filter((u) => u.side === 'dich').map((u) => [u.hon?.loai, u.hon?.nam, u.hon?.huong]), [['man_da_la_xa', 423, 'khong_che']]);
    finish(h);
    assert.ok(!h.run!.dead);
    if (h.run!.vong) { won++; assert.deepEqual([h.run!.vong.nam, h.run!.vong.huong], [423, 'khong_che']); }
  }
  assert.ok(won >= 5, `thắng ${won}/10`);
});

/** Mời n bạn học mạnh nhất vào chiến đội. */
const moiTop = (g: Game, n = DOI - 1): void => {
  for (const x of xepHang(g.run!, W).filter((h) => !h.ta).slice(0, n)) assert.ok(g.moiVaoDoi(x.id), g.message);
};

test('học viên và chiến đội tự chọn: mời bạn học bất kỳ, tối đa 7 người, đồng đội đi theo khi ra trường và lớn lên theo năm', () => {
  const g = gameAt(SLK, { tuoi: 12, cap: 29 });
  g.nhapHoc();
  const list = hocVienList(g.run!, W, SLK);
  assert.ok(list.length >= 10 && list.every((x) => x.level >= 1 && x.level <= 70));
  assert.deepEqual(hocVienList(g.run!, W, SLK), list, 'tất định');
  assert.ok(hocVienList(g.run!, W, ND).length > 0, 'sơ cấp cũng có học viên');
  // Chọn tuỳ ý: mời người yếu nhất cũng được.
  const yeu = [...list].sort((a, b) => a.level - b.level)[0];
  assert.ok(g.moiVaoDoi(yeu.id), g.message);
  assert.ok(!g.moiVaoDoi(yeu.id), 'đã trong đội');
  moiTop(g, DOI - 2);
  assert.equal(chienDoi(g.run!).length, DOI);
  const thua = list.find((x) => !g.run!.doi!.some((d) => d.id === x.id))!;
  assert.ok(g.moiBlock(thua.id)?.includes('đủ'));
  assert.ok(g.choRoiDoi(yeu.id));
  assert.equal(chienDoi(g.run!).length, DOI - 1);
  // Ra khỏi trường vẫn giữ đội; năm sau đồng đội mạnh lên.
  const lv0 = chienDoi(g.run!)[1].level;
  g.thoiHoc();
  g.rest(2);
  assert.equal(chienDoi(g.run!).length, DOI - 1);
  assert.ok(chienDoi(g.run!)[1].level > lv0);
  assert.ok(g.moiBlock(thua.id)?.includes('học viện'), 'không còn học thì không mời được');
});

test('Đại tái: năm năm một kỳ, chiến đội tự chọn đủ 7 người đánh đủ năm vòng, vô địch có hồn cốt', () => {
  assert.ok(isDaiTai(1008) && isDaiTai(1013.5) && !isDaiTai(1009));
  assert.equal(nextDaiTai(1009), 1013);
  const g = gameAt(SLK, { tuoi: 12, cap: 69, setup: (run) => { run.year = 1008.1; run.player.born = run.year - 12; } });
  g.nhapHoc();
  assert.ok(g.daiTaiInfo()?.block?.includes('đủ 7'), 'chưa có đội');
  moiTop(g);
  assert.equal(g.daiTaiInfo()?.block, undefined, g.daiTaiInfo()?.block);
  let vong = 0;
  for (let k = 0; k < 6 && !g.daiTaiInfo()?.block; k++) {
    assert.ok(g.daiTai(), g.message);
    const b = g.run!.battle!;
    assert.equal(b.units.filter((u) => u.side === 'ta').length, DOI);
    assert.equal(b.units.filter((u) => u.side === 'dich').length, DOI);
    assert.equal(b.lethal, false);
    finish(g);
    vong = g.run!.hv!.daiTai!.vong;
  }
  assert.ok(g.run!.hv!.daiTai!.done);
  if (vong === 5) {
    assert.equal(g.run!.flags.dai_tai_vo_dich, 1008);
    assert.equal(g.run!.player.hs!.cotTui?.length, 1);
  }
  const off = gameAt(SLK, { tuoi: 12, cap: 69, setup: (run) => { run.year = 1009.1; run.player.born = run.year - 12; } });
  off.nhapHoc();
  assert.ok(off.daiTaiInfo()?.block?.includes('1013'));
});

test('đấu đôi ở đấu hồn trường: đánh cùng một người trong chiến đội, hai đối thủ, thắng thưởng gấp rưỡi', () => {
  const g = gameAt(SLK, { tuoi: 12, cap: 29 });
  g.nhapHoc();
  moiTop(g, 1);
  const ban = g.run!.doi![0];
  g.run!.place = named('Thiên Đấu Thành').id;
  g.dangKyDauHon('Song Ảnh');
  assert.ok(!g.lenDai(0, 'khong_co'), 'không phải đồng đội');
  assert.ok(g.lenDai(0, ban.id), g.message);
  const b = g.run!.battle!;
  assert.deepEqual([b.units.filter((u) => u.side === 'ta').length, b.units.filter((u) => u.side === 'dich').length], [2, 2]);
  assert.ok(b.units.some((u) => u.side === 'ta' && u.name === ban.ten));
  assert.deepEqual(b.cause, { by: 'dau_hon', cuoc: 0, doi: true });
  const s0 = g.run!.player.stones, realm = g.run!.player.realm;
  finish(g);
  if (g.run!.dh!.thang === 1) assert.equal(Math.round((g.run!.player.stones - s0) * 100), Math.round(thuong(0, realm) * 1.5 * 100));
  else assert.equal(g.run!.player.stones, s0);
});
