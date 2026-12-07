// Thế giới hồn sư, đợt H5d: tông môn hồn sư, Võ Hồn Điện, hắc thị, đấu giá có hồn cốt.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { autoAct } from '../src/core/battle.ts';
import { cotFromId, cotId, giaCot, hacCot, tiemAt } from '../src/core/cho.ts';
import { Game } from '../src/core/game.ts';
import { auctionInfo, auctionLots, lotInfo } from '../src/core/market.ts';
import { fromSeed } from '../src/core/rng.ts';
import type { Store } from '../src/core/save.ts';
import { hsPos, type RunState } from '../src/core/state.ts';
import { thucTinh, type Ring } from '../src/core/thuc_tinh.ts';
import { CAN_TONG, HO_SAN_CONG, tenBac, tongAt, VIEC_MOI_KY } from '../src/core/tong_hs.ts';
import { CUNG_PHUNG, hoDao } from '../src/core/ho_dao.ts';
import { World, type WorldDef } from '../src/core/world.ts';
import { ITEMS } from '../src/data/items.ts';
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
const SEED = Array.from({ length: 2000 }, (_, i) => `tg${i}`).find((s) => { const t = thucTinh(s, W); return t.xt === 'nong' && t.hs.tt >= 5 && t.hs.tt <= 8 && !t.hs.vh2; })!;
const HT = named('Hạo Thiên Tông').id, VHD = named('Võ Hồn Điện').id, TD = named('Thiên Đấu Thành').id;
const NHO = W.def.places.find((p) => tongAt(W, p.id)?.loai === 'thuong' && tongAt(W, p.id)!.tier === 1)!.id;
const LON = W.def.places.find((p) => tongAt(W, p.id)?.loai === 'thuong' && tongAt(W, p.id)!.tier === 2)!.id;
const ring = (nam: number): Ring => ({ loai: 'man_da_la_xa', ten: 'Mạn Đà La Xà', nam, huong: 'khong_che' });
const gameAt = (place: string, o: { cap?: number; stones?: number; setup?: (run: RunState) => void } = {}): Game => {
  const g = new Game({ store: new Mem(), world: W, events: [], items: ITEMS });
  g.newRun({ seed: SEED, name: 'Thử', gender: 'nam' }, (run) => {
    run.place = place;
    const cap = o.cap ?? 25;
    Object.assign(run.player, hsPos(cap));
    run.player.hs!.rings = Array.from({ length: Math.min(9, Math.ceil(cap / 10) - 1) }, () => ring(400));
    run.player.stones = o.stones ?? 100;
    o.setup?.(run);
  });
  return g;
};
const finish = (g: Game) => {
  if (g.run!.battle && !g.run!.battle.end) g.battle({ do: 'nhanh' });
  for (let k = 0; k < 80 && g.run!.battle && !g.run!.battle.end; k++) g.battle(autoAct(g.run!));
  const end = g.run!.battle?.end;
  if (g.run!.battle) g.battle({ do: 'dong' });
  return end;
};

test('tông trên bản đồ: thượng tam tông, tông thường, Võ Hồn Điện có phân điện ở mọi thành; học viện và Hải Thần Điện không tính', () => {
  assert.equal(tongAt(W, HT)?.loai, 'tam_tong');
  assert.equal(tongAt(W, NHO)?.loai, 'thuong');
  assert.equal(tongAt(W, VHD)?.loai, 'vhd');
  assert.equal(tongAt(W, TD)?.loai, 'vhd', 'phân điện ở kinh đô');
  assert.equal(tongAt(W, named('Tác Thác Thành').id)?.loai, 'vhd');
  assert.equal(tongAt(W, named('Hải Thần Điện').id), undefined);
  assert.equal(tongAt(W, named('Sử Lai Khắc Học Viện').id), undefined);
  assert.equal(tongAt(W, named('Thánh Hồn Thôn').id), undefined);
});

test('tông thường: từ cấp 11, thi khảo hạch không mất mạng; đậu thì thành ngoại môn, trượt thì sang năm thi lại', () => {
  assert.ok(gameAt(NHO, { cap: 9 }).tongInfo()?.block?.includes('cấp'));
  let dau = 0;
  for (let i = 0; i < 8; i++) {
    const g = gameAt(NHO, { setup: (run) => { run.rng = fromSeed(`khao${i}`).state; } });
    assert.ok(g.giaNhap(), g.message);
    assert.equal(g.run!.battle!.lethal, false);
    const end = finish(g);
    if (end === 'thang') { dau++; assert.deepEqual([g.run!.tong?.bac, g.run!.tong?.khach], [0, undefined]); }
    else { assert.equal(g.run!.tong, undefined); assert.ok(g.tongInfo()?.block?.includes('sang năm')); }
  }
  assert.ok(dau >= 3, `đậu ${dau}/8`);
});

test('thượng tam tông: người trong tộc vào thẳng (đích hệ từ nội môn); người ngoài phải đủ mạnh hoặc đủ thiên tài để làm khách khanh', () => {
  const toc = gameAt(HT, { setup: (run) => { run.player.hs!.toc = 'duong'; } });
  assert.ok(toc.giaNhap(), toc.message);
  assert.deepEqual([toc.run!.tong?.bac, toc.run!.tong?.khach], [0, undefined]);
  // Xuất thân lưu như kiếp thật ("hs:dich_he").
  const dh = gameAt(HT, { setup: (run) => { run.player.hs!.toc = 'duong'; run.player.origin = 'hs:dich_he'; } });
  dh.giaNhap();
  assert.equal(dh.run!.tong?.bac, 1);
  assert.ok(gameAt(HT, { cap: 40 }).tongInfo()?.block?.includes('khách khanh'));
  const manh = gameAt(HT, { cap: 61 });
  assert.ok(manh.giaNhap(), manh.message);
  assert.equal(manh.run!.tong?.khach, true);
  const tai = gameAt(HT, { cap: 25, setup: (run) => { run.player.hs!.tt = 9; } });
  assert.ok(tai.giaNhap(), tai.message);
  assert.equal(tai.run!.tong?.khach, true);
  assert.ok(tai.thangBlock()?.includes('Khách khanh'));
  assert.equal(tai.viecList().length, 0, 'khách khanh không nhận việc');
});

test('Thiên gia là người trong tộc của Võ Hồn Điện: vào thẳng không xét cấp; đích hệ từ Chấp sự, chi thứ từ Hồn sư phục vụ', () => {
  const dh = gameAt(VHD, { cap: 5, setup: (run) => { run.player.hs!.toc = 'thien'; run.player.origin = 'hs:dich_he'; } });
  const info = dh.tongInfo()!;
  assert.deepEqual([info.cach, info.block], ['toc', undefined]);
  assert.ok(dh.giaNhap(), dh.message);
  assert.deepEqual([dh.run!.tong?.bac, dh.run!.tong?.khach, dh.run!.flags.vo_hon_dien], [1, undefined, true]);
  assert.equal(tenBac(dh.run!.tong!, W), 'Chấp sự');
  const ct = gameAt(TD, { cap: 5, setup: (run) => { run.player.hs!.toc = 'thien'; run.player.origin = 'hs:chi_thu'; } });
  assert.ok(ct.giaNhap(), ct.message);
  assert.equal(tenBac(ct.run!.tong!, W), 'Hồn sư phục vụ');
  // Người ngoài vẫn từ cấp 21.
  assert.match(gameAt(VHD, { cap: 5 }).tongInfo()?.block ?? '', /cấp 21/);
});

test('đích hệ của tộc giữ tông sinh ra đã có tên trong tông (bậc 1); chi thứ và tộc không giữ tông thì không', () => {
  const tim = (xt: string, tocs: string[]) => Array.from({ length: 4000 }, (_, i) => `sinh${i}`).find((s) => { const t = thucTinh(s, W); return t.xt === xt && tocs.includes(t.hs.toc ?? ''); })!;
  for (const toc of ['thien', 'duong', 'ninh', 'ngoc']) {
    const seed = tim('dich_he', [toc]);
    if (!seed) continue;
    const g = new Game({ store: new Mem(), world: W, events: [], items: ITEMS });
    g.newRun({ seed, name: 'Thử', gender: 'nam' });
    const t = g.run!.tong, d = t && tongAt(W, g.run!.home!);
    assert.ok(t && d && t.fac === d.fac.id, `${toc}: có tên trong tông`);
    assert.equal(t!.bac, 1);
    assert.equal(tenBac(t!, W), toc === 'thien' ? 'Chấp sự' : 'Nội môn');
    assert.ok(g.run!.log.some((l) => l.text.startsWith('Sinh ra trong dòng chính')));
    if (toc === 'thien') assert.equal(g.run!.flags.vo_hon_dien, true);
  }
  for (const [xt, tocs] of [['chi_thu', ['thien', 'duong', 'ninh', 'ngoc']], ['dich_he', ['doc_co', 'doi', 'chu']]] as const) {
    const g = new Game({ store: new Mem(), world: W, events: [], items: ITEMS });
    g.newRun({ seed: tim(xt, [...tocs]), name: 'Thử', gender: 'nam' });
    assert.equal(g.run!.tong, undefined, `${xt} ${g.run!.player.hs!.toc}: chưa có tên`);
  }
});

test('việc tông là tùy ý; trẻ trong tộc chưa đủ cấp người ngoài vào tông thì không nhận việc phải đánh nhau', () => {
  const nho = gameAt(VHD, { cap: 7, setup: (run) => { run.player.hs!.toc = 'thien'; run.player.origin = 'hs:dich_he'; } });
  assert.ok(nho.giaNhap(), nho.message);
  const ds = nho.viecList(), danh = ds.filter((v) => v.id !== 'nop');
  assert.ok(danh.length && danh.every((v) => v.block?.startsWith('Còn nhỏ: từ cấp 21')), JSON.stringify(ds));
  assert.equal(nho.lamViec('truy'), false);
  // Không làm việc nhiều năm: vẫn là Chấp sự, bổng lộc vẫn đủ, không bị đuổi.
  const tien = nho.run!.player.stones;
  nho.rest(4);
  assert.deepEqual([nho.run!.tong?.bac, nho.run!.player.stones > tien], [1, true]);
  // Đủ cấp thì nhận được.
  const lon = gameAt(VHD, { cap: 25, setup: (run) => { run.player.hs!.toc = 'thien'; run.player.origin = 'hs:dich_he'; } });
  assert.ok(lon.giaNhap(), lon.message);
  assert.equal(lon.viecList().find((v) => v.id === 'truy')?.block, undefined);
});

test('hộ đạo giả: đích hệ Thiên gia trong Võ Hồn Điện có Phong Hào theo sát; thua trận sinh tử được cứu; phục kích dọc đường tản đi', () => {
  const thien = (o: { cap?: number; place?: string; xt?: string } = {}) => {
    const g = gameAt(VHD, { cap: o.cap ?? 7, setup: (run) => { run.player.hs!.toc = 'thien'; run.player.origin = `hs:${o.xt ?? 'dich_he'}`; } });
    g.giaNhap(); // ghi tên ở Võ Hồn Điện rồi mới tới chỗ cần thử
    if (o.place) g.run!.place = o.place;
    return g;
  };
  // Võ Hồn Điện: một cung phụng, cố định theo kiếp; vị ấy mất thì vị khác còn sống thay.
  const vhd = thien(), ten = hoDao(vhd.run!, W)!;
  assert.match(ten, /^(Kim Ngạc|Thiên Quân|Hàng Ma) Đấu La, cung phụng Võ Hồn Điện$/);
  assert.equal(hoDao(vhd.run!, W), ten, 'cố định theo kiếp');
  const chet = CUNG_PHUNG.find((id) => ten.startsWith(vhd.run!.npcs[id].name))!;
  vhd.run!.npcs[chet].alive = false;
  const thay = hoDao(vhd.run!, W)!;
  assert.ok(thay !== ten && /cung phụng Võ Hồn Điện$/.test(thay), thay);
  for (const id of CUNG_PHUNG) vhd.run!.npcs[id].alive = false;
  assert.match(hoDao(vhd.run!, W)!, /^Thiên .+, Phong Hào Đấu La của Võ Hồn Điện$/, 'hết cung phụng thì người khác của Thiên gia');
  assert.equal(hoDao(thien({ xt: 'chi_thu' }).run!, W), undefined, 'chi thứ không có');
  assert.equal(hoDao(thien({ cap: 91 }).run!, W), undefined, 'tự tới Phong Hào thì hộ đạo giả về');
  const roi = thien();
  assert.ok(roi.roiTong(), roi.message);
  assert.equal(hoDao(roi.run!, W), undefined, 'rời Võ Hồn Điện thì không còn');
  // Đích hệ Đường, Ninh, Ngọc gia ở tông nhà mình cũng có; tộc không giữ tông (Độc Cô) thì không.
  for (const [toc, tong] of [['duong', 'Hạo Thiên Tông'], ['ninh', 'Thất Bảo Lưu Ly Tông'], ['ngoc', 'Lam Điện Bá Vương Long Tông']]) {
    const g = gameAt(named(tong).id, { cap: 7, setup: (run) => { run.player.hs!.toc = toc; run.player.origin = 'hs:dich_he'; } });
    assert.ok(g.giaNhap(), g.message);
    // Tên đặt bừa, họ của tộc, cố định theo kiếp.
    const ten = hoDao(g.run!, W)!;
    assert.match(ten, new RegExp(`^${{ duong: 'Đường', ninh: 'Ninh', ngoc: 'Ngọc' }[toc]} .+, Phong Hào Đấu La của ${tong}$`), ten);
    assert.equal(hoDao(g.run!, W), ten);
  }
  assert.equal(hoDao(gameAt(TD, { setup: (run) => { run.player.hs!.toc = 'doc_co'; run.player.origin = 'hs:dich_he'; } }).run!, W), undefined);
  // Thua trận sinh tử: không chết, chỉ mang thương.
  const g = thien({ place: 'rung29' });
  assert.ok(g.hunt(), g.message);
  assert.equal(g.run!.battle?.lethal, true);
  g.run!.battle!.end = 'thua';
  assert.ok(g.battle({ do: 'dong' }), g.message);
  assert.ok(!g.run!.dead && g.run!.player.injury >= 70);
  assert.ok(g.run!.log.some((l) => l.text.includes('hộ đạo giả ra tay giữ mạng')));
  // Đi đi lại lại qua đường hiểm: không bị phục kích, có lúc kẻ phục kích tản đi.
  const [a, b] = W.def.places.flatMap((p) => W.next(p.id).filter((n) => p.danger >= 2 && W.place(n.id).danger >= 2 && !(n.road.minRealm ?? 0)).map((n) => [p.id, n.id]))[0];
  const d = thien({ place: a });
  for (const p of W.def.places) d.run!.map[p.id] = 'den';
  for (let k = 0; k < 40; k++) { assert.ok(d.travel(k % 2 ? a : b), d.message); assert.equal(d.run!.battle, undefined, 'không bị phục kích'); d.run!.player.injury = 0; }
  assert.ok(d.run!.log.some((l) => l.text.includes('lặng lẽ tản đi')), 'có lần kẻ phục kích tản đi');
});

test('Võ Hồn Điện: vào ở phân điện từ cấp 21, đặt cờ cho sự kiện, bổng lộc theo chức; cờ cũ từ sự kiện được ghi tên Hồn sư phục vụ', () => {
  assert.ok(gameAt(TD, { cap: 15 }).tongInfo()?.block?.includes('21'));
  const g = gameAt(TD);
  assert.ok(g.giaNhap(), g.message);
  assert.equal(g.run!.flags.vo_hon_dien, true);
  const s0 = g.run!.player.stones;
  g.rest(1);
  assert.equal(Math.round(g.run!.player.stones - s0), 60, '5 kim mỗi tháng');
  const cu = gameAt(TD, { setup: (run) => { run.flags.vo_hon_dien = true; } });
  const c0 = cu.run!.player.stones;
  cu.rest(1);
  assert.equal(cu.run!.tong?.bac, 0);
  assert.equal(Math.round(cu.run!.player.stones - c0), 60, 'không trả hai lần');
});

test('việc tông: mỗi kỳ 3 việc, cộng cả cống hiến lẫn công tích; lên bậc cần công tích và cấp; rời tông mất cống hiến', () => {
  const g = gameAt(LON, { cap: 31, setup: (run) => { run.tong = { fac: tongAt(W, LON)!.fac.id, bac: 0, congHien: 0, congTich: 0, vao: run.year, luong: 0 }; } });
  const nop = g.viecList().find((v) => v.id === 'nop')!;
  assert.ok(nop.block?.includes('vật liệu'));
  g.run!.player.bag = { 'hs_da.2': 2, 'hs_nanh.3': 2 };
  const nop2 = g.viecList().find((v) => v.id === 'nop')!;
  assert.equal(nop2.block, undefined);
  assert.ok(g.lamViec('nop'), g.message);
  assert.deepEqual([g.run!.tong!.congHien, g.run!.tong!.congTich], [nop2.cong, nop2.cong]);
  let done = 1;
  for (let i = 0; i < 5 && !g.viecList().find((v) => v.id === 'gac')!.block; i++) {
    g.run!.player.injury = 0;
    g.lamViec('gac');
    finish(g);
    done++;
  }
  assert.equal(done, VIEC_MOI_KY);
  assert.ok(g.viecList()[0].block?.includes('hết việc'));
  g.run!.tong!.congTich = CAN_TONG[1][0];
  assert.equal(g.thangBlock(), undefined);
  assert.ok(g.thangBac());
  assert.equal(g.run!.tong!.bac, 1);
  assert.ok(g.thangBlock()?.includes('cấp 50'));
  assert.ok(g.roiTong());
  assert.equal(g.run!.tong, undefined);
});

test('kho tông: đổi bằng cống hiến; tông nhỏ không có hồn đạo khí; trưởng lão hộ săn tốn cống hiến, chỉ khi ở bình cảnh', () => {
  const g = gameAt(NHO, { cap: 20, setup: (run) => { run.tong = { fac: tongAt(W, NHO)!.fac.id, bac: 0, congHien: 100, congTich: 0, vao: run.year, luong: 0 }; } });
  const kho = g.khoTong();
  assert.ok(kho.length && kho.every((h) => !h.id.startsWith('hs_xa') && !h.id.startsWith('hs_ho_than')));
  const h = kho.find((x) => x.id === 'hs_kim_sang')!;
  assert.ok(g.doiCong('hs_kim_sang'), g.message);
  assert.equal(g.run!.tong!.congHien, 100 - h.cong);
  assert.equal(g.run!.player.bag.hs_kim_sang, 1);
  const info = g.hoSanInfo()!;
  assert.equal(info.block, undefined, info.block);
  const c0 = g.run!.tong!.congHien;
  assert.ok(g.nhoHoSan('man_da_la_xa', 700, 'khong_che'), g.message);
  assert.equal(g.run!.tong!.congHien, c0 - HO_SAN_CONG);
  assert.equal(g.run!.battle!.lethal, false);
  assert.ok(gameAt(NHO, { cap: 25, setup: (run) => { run.tong = { fac: tongAt(W, NHO)!.fac.id, bac: 0, congHien: 100, congTich: 0, vao: run.year, luong: 0 }; } }).hoSanInfo()?.block?.includes('bình cảnh'));
  const vhd = gameAt(TD, { setup: (run) => { run.tong = { fac: tongAt(W, TD)!.fac.id, bac: 0, congHien: 999, congTich: 0, vao: run.year, luong: 0 }; } });
  assert.ok(vhd.khoTong().some((x) => x.id === 'hs_xa_tuyen'), 'Võ Hồn Điện có hồn đạo khí');
});

test('hắc thị: ở Hồn Sư Thị và kinh đô, bán Độc Châm và hồn cốt, thu mua hồn cốt bằng nửa giá', () => {
  const cho = W.def.places.find((p) => p.kind === 'cho')!.id;
  assert.ok(tiemAt(W, TD).includes('hac') && tiemAt(W, cho).includes('hac'));
  assert.ok(!tiemAt(W, named('Tác Thác Thành').id).includes('hac'));
  const g = gameAt(TD, { stones: 1e6 });
  assert.ok(g.hangAt().find((t) => t.tiem === 'hac')!.hang.some((h) => h.item.id === 'hs_doc_cham'));
  const ban = hacCot(g.run!, W);
  assert.ok(ban.length >= 1 && ban.length <= 3);
  assert.ok(g.muaCot(ban[0].i), g.message);
  assert.equal(g.run!.player.hs!.cotTui?.length, 1);
  assert.ok(g.hacCot()[0].block?.includes('Đã bán'));
  const s0 = g.run!.player.stones, c = g.run!.player.hs!.cotTui![0];
  assert.ok(g.banCot(0), g.message);
  assert.equal(g.run!.player.stones - s0, Math.round(giaCot(c) * 0.5));
  assert.equal(g.run!.player.hs!.cotTui!.length, 0);
});

test('đấu giá hồn sư: có hồn cốt và hàng quý; thắng món hồn cốt thì cất vào túi hồn cốt', () => {
  assert.equal(giaCot({ loai: 'x', ten: 'x', nam: 1000, huong: 'doc', vi: 2 }), 30);
  const c = { loai: 'man_da_la_xa', ten: 'Mạn Đà La Xà', nam: 4000, huong: 'doc' as const, vi: 6 };
  assert.deepEqual(cotFromId(cotId(c))?.nam, 4000);
  assert.ok(lotInfo(cotId(c)).name.startsWith('Hồn cốt'));
  const g = gameAt(TD, { stones: 1e7 });
  const a = auctionInfo(g.run!, W)!;
  g.run!.year = a.from + 0.01;
  const lots = auctionLots(g.run!, W, TD, auctionInfo(g.run!, W)!.term);
  assert.ok(lots.every((l) => cotFromId(l.id) || ITEMS.find((i) => i.id === l.id)?.hs));
  assert.ok(g.auctionEnter(), g.message);
  for (let k = 0; k < 40 && g.run!.auction && g.run!.auction.at === 0; k++) g.auction({ do: 'tra', steps: 10 });
  const first = lots[0];
  if (cotFromId(first.id)) assert.equal(g.run!.player.hs!.cotTui?.length, 1);
  else assert.equal(g.run!.player.bag[first.id], 1);
});
