// Thánh Tử Võ Hồn Điện và ký túc xá riêng (src/core/ky_tuc.ts; user 2026-12-07).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { Game } from '../src/core/game.ts';
import { cungPhungSan, thanhTu } from '../src/core/ky_tuc.ts';
import { conTenDuoc } from '../src/core/hoc_vien.ts';
import { hsPos } from '../src/core/state.ts';
import { HON_THU } from '../src/data/hon_su/hon_thu.ts';
import { hieuLenh, lamViec } from '../src/core/lenh.ts';
import type { Store } from '../src/core/save.ts';
import type { RunState } from '../src/core/state.ts';
import { mocTai, nvId } from '../src/core/truyen.ts';
import { World, type WorldDef } from '../src/core/world.ts';
import { useRules } from '../src/data/realms.ts';
import { trangBiHtml } from '../src/ui/trang_bi.ts';

useRules('hon_su');
const W = new World(JSON.parse(readFileSync(new URL('../src/data/world_hon_su.json', import.meta.url), 'utf8')) as WorldDef);
class Mem implements Store {
  m = new Map<string, string>();
  getItem(k: string) { return this.m.get(k) ?? null; }
  setItem(k: string, v: string) { this.m.set(k, v); }
  removeItem(k: string) { this.m.delete(k); }
}
const TV = nvId('tieu_vu');
/** Đích hệ Thiên gia, năm 1000, đứng ở chỗ Tiểu Vũ (Nặc Đinh); hoc: đang học ở đó. */
const gameAt = (hoc = true, setup?: (run: RunState) => void): Game => {
  const g = new Game({ store: new Mem(), world: W, events: [] });
  g.newRun({ seed: 'kytuc', name: 'Thử', gender: 'nam' }, (run) => {
    run.player.origin = 'hs:dich_he';
    run.player.hs!.toc = 'thien';
    run.year = 1000.3; // Tiểu Vũ đi bộ từ Tinh Đấu, vào Nặc Đinh năm 1000,25
    setup?.(run);
  });
  g.rest(0.05);
  const run = g.run!, noi = run.npcs[TV].place;
  run.place = noi;
  if (hoc) run.hv = { place: noi, bac: 1, vao: run.year, seen: run.year, nam: 1 };
  return g;
};

test('Thánh Tử: đích hệ Thiên gia (nữ là Thánh Nữ); người khác không phải', () => {
  assert.equal(thanhTu(gameAt().run!), 'Thánh Tử');
  const nu = new Game({ store: new Mem(), world: W, events: [] });
  nu.newRun({ seed: 'kytuc', name: 'Thử', gender: 'nu' }, (run) => { run.player.origin = 'hs:dich_he'; run.player.hs!.toc = 'thien'; });
  assert.equal(thanhTu(nu.run!), 'Thánh Nữ');
  assert.equal(thanhTu(gameAt(true, (run) => { run.player.hs!.toc = 'duong'; }).run!), undefined);
});

test('ký túc xá riêng: đang theo học mới có; đưa Tiểu Vũ về ở hẳn, bất kể hảo cảm, thoát tuyến truyện; cho rời đi thì về truyện', () => {
  const chua = gameAt(false);
  assert.equal(chua.duaKyTuc(TV), false);
  assert.match(chua.message!, /chưa theo học/);
  const g = gameAt(), run = g.run!, noi = run.hv!.place, tv = () => g.run!.npcs[TV];
  assert.equal(tv().affinity ?? 0, 0);
  assert.ok(g.duaKyTuc(TV), g.message);
  assert.deepEqual([tv().kyTuc, tv().place, g.outcome], [noi, noi, undefined]);
  assert.equal(g.duaKyTuc(TV), false, 'đã ở rồi');
  // Thoát tuyến truyện: năm 1009 truyện đưa Tiểu Vũ về Tinh Đấu, ở ký túc xá thì vẫn ở yên; người chơi đi đâu cũng vậy.
  g.run!.place = W.def.places.find((p) => p.id !== noi)!.id;
  g.rest(9.5);
  assert.deepEqual([tv().alive, tv().place, tv().kyTuc], [true, noi, noi]);
  // Cho rời đi: về tuyến truyện.
  assert.ok(g.roiKyTuc(TV), g.message);
  g.rest(0.1);
  assert.equal(tv().kyTuc, undefined);
  assert.notEqual(tv().place, noi);
});

test('Tiểu Vũ ở ký túc xá thì không còn chuyện "Ồn ào ở dãy nhà công độc sinh" (nàng là người chính)', () => {
  const co = gameAt(), khong = gameAt(), noi = co.run!.place;
  co.run!.year = khong.run!.year = 1000.3;
  assert.ok(mocTai(co.run!, noi).some((m) => m.id === 'nac_dinh'));
  assert.ok(khong.duaKyTuc(TV), khong.message);
  assert.ok(!mocTai(khong.run!, noi).some((m) => m.id === 'nac_dinh'));
});

test('Thánh Tử điều động cung phụng hộ săn: ở đâu cũng được, chọn vị nào thì sức vị ấy; người khác không được; lệnh gõ chữ', () => {
  const g = gameAt(false), run = g.run!;
  Object.assign(run.player, hsPos(20), { progress: 1 });
  const info = cungPhungSan(run)!;
  assert.ok(info.ds.some((x) => x.id === 'nv.thien_dao_luu') && info.ds.some((x) => x.id === 'nv.kim_ngac'), info.ds.map((x) => x.ten).join(', '));
  assert.equal(info.block, undefined);
  // Cung phụng đưa được tới hồn thú niên hạn cao hơn hẳn thầy học viện; ở thôn nào cũng nhờ được.
  const kim = info.ds.find((x) => x.id === 'nv.kim_ngac')!;
  assert.ok(kim.cap >= 50000, String(kim.cap));
  const loai = HON_THU.find((t) => t.chac && t.nam[1] >= 1000)!;
  assert.ok(g.nhoSan('cung_phung', loai.id, 800, loai.huong[0], 'nv.kim_ngac'), g.message);
  assert.ok(g.run!.battle, 'vào trận săn');
  assert.ok(g.run!.npcs['nv.kim_ngac'].affinity > 0, 'cung phụng thân thêm');
  // Muốn quá 10 vạn năm: giữ niên hạn của loài (loài đứng đầu vẫn tới 10 vạn), tìm đúng con có tên đủ niên hạn.
  // Thiên Đạo Lưu (cấp 99) đưa được tới 20 vạn: tìm được Thái Thản Tuyết Ma Vương 19 vạn năm.
  const tdl = cungPhungSan(gameAt(false).run!)!.ds.find((x) => x.id === 'nv.thien_dao_luu')!;
  assert.equal(tdl.cap, 200000);
  const dau = HON_THU.find((t) => t.chac && t.nam[1] >= 100000)!;
  const g1 = gameAt(false);
  Object.assign(g1.run!.player, hsPos(20), { progress: 1 });
  assert.equal(g1.nhoSan('cung_phung', dau.id, 200000, dau.huong[0], 'nv.thien_dao_luu'), false, 'loài vẫn tới 10 vạn');
  assert.match(g1.message!, /tới 100\.000 năm/);
  assert.ok(conTenDuoc(g1.run!, tdl.cap).some((t) => t.id === 'thai_than_tuyet_ma_vuong'));
  assert.ok(g1.nhoSan('cung_phung', 'ten:thai_than_tuyet_ma_vuong', undefined, undefined, 'nv.thien_dao_luu'), g1.message);
  const con = g1.run!.battle!.units.find((u) => u.side === 'dich')!.hon!;
  assert.deepEqual([con.nam, con.named], [190000, 'thai_than_tuyet_ma_vuong']);
  assert.ok(!conTenDuoc(g1.run!, tdl.cap).some((t) => t.id === 'thai_than_tuyet_ma_vuong'), 'mỗi kiếp gặp mỗi con một lần');
  // Kim Ngạc (cấp 97, chừng 12,6 vạn) không đủ sức tìm tới con 19 vạn năm.
  const g3 = gameAt(false);
  Object.assign(g3.run!.player, hsPos(20), { progress: 1 });
  assert.equal(g3.nhoSan('cung_phung', 'ten:thai_than_tuyet_ma_vuong', undefined, undefined, 'nv.kim_ngac'), false);
  assert.match(g3.message!, /không tìm được/);
  // Không phải Thánh Tử: không điều động được.
  const k = gameAt(false, (r) => { r.player.hs!.toc = 'duong'; });
  Object.assign(k.run!.player, hsPos(20), { progress: 1 });
  assert.equal(cungPhungSan(k.run!), undefined);
  assert.equal(k.nhoSan('cung_phung', loai.id, 800, loai.huong[0]), false);
  // Lệnh: "nhờ cung phụng …" hoặc gọi tên một vị.
  const lenh = (cau: string) => hieuLenh(cau, run, W).viec.map((v) => [v.lenh, v.dan, v.thay?.id]);
  assert.deepEqual(lenh(`nhờ cung phụng săn ${loai.ten}`), [['nho_san', 'cung_phung', undefined]]);
  run.npcs['nv.kim_ngac'].known = { year: run.year, realm: 10, stage: 0, place: run.place, dead: false, via: 'gap' };
  assert.deepEqual(lenh(`nhờ Kim Ngạc Đấu La giúp săn ${loai.ten}`), [['nho_san', 'cung_phung', 'nv.kim_ngac']]);
});

test('người thường ở ký túc xá thì ở yên, không đi lại', () => {
  const g = gameAt(), run = g.run!, noi = run.hv!.place;
  const ai = Object.values(run.npcs).find((n) => n.alive && !n.truyen && !n.an)!;
  ai.place = noi;
  assert.ok(g.duaKyTuc(ai.id), g.message);
  g.rest(5);
  assert.equal(g.run!.npcs[ai.id].place, noi);
});

test('lệnh gõ chữ: "Đưa Tiểu Vũ đến Ký túc xá riêng cho Thánh Tử Võ Hồn điện" là đưa về ký túc xá, không phải đi tới Võ Hồn Điện', () => {
  const g = gameAt(), cau = 'Đưa Tiểu Vũ đến Ký túc xá riêng cho Thánh Tử Võ Hồn điện';
  assert.deepEqual(hieuLenh(cau, g.run!, W).viec.map((v) => [v.lenh, v.doi?.id]), [['ky_tuc', TV]]);
  // Đứng chỗ khác: tới chỗ Tiểu Vũ trước rồi mới đưa về.
  const noi = g.run!.place;
  g.run!.place = W.def.places.find((p) => p.id !== noi && W.next(noi).some((x) => x.id === p.id))!.id;
  const out = lamViec(g, hieuLenh(cau, g.run!, W).viec);
  assert.equal(g.run!.npcs[TV].kyTuc, noi, out.join(' | '));
  assert.deepEqual(hieuLenh('mang Tiểu Vũ về ký túc xá', g.run!, W).viec.map((v) => v.lenh), ['ky_tuc']);
});

test('cung phụng hộ săn hồn thú 10 vạn năm trở lên rơi hồn cốt 100% và hiện ngay trong lưới Trang bị · Túi đồ', () => {
  const g = gameAt(false);
  // Cho đủ căn cốt / tinh thần lực để thắng dễ và hấp thu vòng 10 vạn.
  Object.assign(g.run!.player, hsPos(10), { progress: 1 });
  Object.assign(g.run!.player.stats, { can: 10000, ngo: 10000, than: 10000, khi: 10000 });
  const win = () => {
    const b = g.run!.battle!;
    b.units.find((u) => u.side === 'dich')!.hp = 1;
    g.battle({ do: 'nhanh' });
    assert.equal(g.run!.battle!.end, 'thang');
    g.battle({ do: 'dong' });
  };
  assert.ok(g.nhoSan('cung_phung', 'ten:thai_than_tuyet_ma_vuong', undefined, undefined, 'nv.thien_dao_luu'), g.message);
  win();
  assert.equal(g.run!.player.hs!.cotTui?.length, 1);
  assert.equal(g.run!.player.hs!.cotTui![0].nam, 190000);
  assert.ok(g.absorb(true, 1), g.message);
  Object.assign(g.run!.player, hsPos(20), { progress: 1 });
  const loai10v = HON_THU.find((t) => t.chac && t.nam[1] >= 100000)!;
  assert.ok(g.nhoSan('cung_phung', loai10v.id, 100000, loai10v.huong[0], 'nv.thien_dao_luu'), g.message);
  win();
  assert.equal(g.run!.player.hs!.cotTui?.length, 2);
  assert.equal(g.run!.player.hs!.cotTui![1].nam, 100000);
  const html = trangBiHtml(g, g.run!, 't:0', () => '');
  assert.match(html, /data-arg="t:0"/);
  assert.match(html, /data-arg="t:1"/);
  assert.match(html, /data-act="fuse" data-arg="0"/);
});
