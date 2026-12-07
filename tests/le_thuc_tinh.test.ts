// Lễ thức tỉnh trong game (src/core/le_thuc_tinh.ts; user 2026-12-07): bắt đầu 5 tuổi năm 999, 6 tuổi có nút Thức tỉnh,
// đổi tự do, mua võ hồn bằng kim hồn tệ theo phẩm, chơi lại từ đầu kiếp.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { Game } from '../src/core/game.ts';
import { diHocInfo } from '../src/core/hoc_vien.ts';
import { moTa } from '../src/core/le_thuc_tinh.ts';
import { hieuLenh, lamViec } from '../src/core/lenh.ts';
import type { Store } from '../src/core/save.ts';
import { age, hsPos, type RunState } from '../src/core/state.ts';
import { LOOK, voHon, VO_HON_MUA } from '../src/core/thuc_tinh.ts';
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
const nho = (seed = 'thuctinh1', setup?: (run: RunState) => void): Game => {
  const g = new Game({ store: new Mem(), world: W, events: [], items: ITEMS });
  g.newRun({ seed, name: 'Thử', gender: 'nam', nho: true }, setup);
  return g;
};

test('bắt đầu 5 tuổi năm 999: chưa thức tỉnh, chưa có hồn lực, chưa tu luyện, chưa học viện; võ hồn gieo sẵn không lộ', () => {
  const g = nho(), run = g.run!, p = run.player;
  assert.deepEqual([run.year, Math.floor(age(run)), p.realm, p.progress, p.hs!.chuaThuc, p.path], [999, 5, 0, 0, true, 'the']);
  assert.ok(run.log[0].text.includes('năm tuổi'));
  assert.equal(g.cultivate(1), false);
  assert.match(g.message!, /Chưa thức tỉnh/);
  assert.equal(diHocInfo(run, W), undefined);
  const info = g.thucTinhInfo()!;
  assert.equal(info.mo, false);
  assert.match(info.block!, /Sáu tuổi/);
  assert.equal(g.thucTinhViec('xem'), false);
  // Làm việc khác cũng không sinh hồn lực khi chưa thức tỉnh.
  g.rest(0.5);
  assert.deepEqual([g.run!.player.realm, g.run!.player.progress], [0, 0]);
});

test('sáu tuổi (năm 1000): Thức tỉnh, đổi tự do (luôn khác, giữ thân phận), chọn miễn phí, nhận thì có hồn lực', () => {
  const g = nho('thuctinh2', (run) => { run.player.stones = 100; });
  g.rest(1);
  assert.ok(g.run!.year >= 1000);
  assert.equal(g.thucTinhInfo()!.mo, true);
  assert.equal(g.thucTinhViec('nhan'), false, 'phải làm lễ trước');
  assert.ok(g.thucTinhViec('xem'), g.message);
  assert.match(g.outcome!.text[0], /Võ hồn:/);
  const origin = g.run!.player.origin, toc = g.run!.player.hs!.toc;
  for (let i = 0; i < 5; i++) {
    const cu = g.run!.player.hs!.vh;
    assert.ok(g.thucTinhViec('doi'), g.message);
    assert.notEqual(g.run!.player.hs!.vh, cu, 'đổi là ra võ hồn khác');
    assert.equal(g.outcome, undefined, 'đổi võ hồn không mở hộp kết quả');
    assert.deepEqual([g.run!.player.origin, g.run!.player.hs!.toc], [origin, toc], 'thân phận giữ nguyên');
  }
  // Chọn một võ hồn Ưu tú: miễn phí.
  const uu = VO_HON_MUA.find((v) => v.pham === 2 && v.id !== g.run!.player.hs!.vh)!;
  assert.ok(g.thucTinhViec({ chon: uu.id }), g.message);
  assert.deepEqual([g.run!.player.hs!.vh, g.run!.player.stones], [uu.id, 100]);
  // Nhận: hết cờ chưa thức tỉnh, có hồn lực theo tiên thiên, dáng theo loại võ hồn.
  const tt = g.run!.player.hs!.tt;
  assert.ok(g.thucTinhViec('nhan'), g.message);
  const p = g.run!.player;
  assert.equal(p.hs!.chuaThuc, undefined);
  assert.deepEqual([p.realm, p.stage], [hsPos(tt).realm, hsPos(tt).stage]);
  assert.equal(p.path, LOOK[voHon(uu.id)!.nhom]);
  assert.ok(g.run!.log.some((l) => l.text.startsWith(`Lễ thức tỉnh: võ hồn ${uu.ten}`)));
  assert.equal(g.thucTinhInfo(), undefined, 'thức tỉnh rồi thì hết lễ');
});

test('lời tả lễ thức tỉnh: ghi phẩm cho cả võ hồn song sinh', () => {
  assert.equal(moTa('hao_thien_chuy', 9, 'lam_ngan_hoang'), `Võ hồn: Hạo Thiên Chùy (${voHon('hao_thien_chuy')!.tt20 ? 'cấp thần' : 'Đỉnh cấp'}), tiên thiên hồn lực 9 cấp; song sinh Lam Ngân Hoàng (Đỉnh cấp).`);
  assert.match(moTa('truong_thuong', 3, 'cuoc_go'), /Trường Thương \(\S[^)]*\).*song sinh Cuốc Gỗ \(\S[^)]*\)\.$/);
});

test('chọn võ hồn: miễn phí, cả cấp thần; tiên thiên theo phẩm võ hồn chính; chọn, bỏ song sinh', () => {
  const g = nho('thuctinh3', (run) => { run.player.stones = 0; });
  g.rest(1);
  assert.equal(g.thucTinhViec({ chon: 'hao_thien_chuy' }), false, 'làm lễ trước');
  assert.ok(g.thucTinhViec('xem'), g.message);
  const info = g.thucTinhInfo()!;
  assert.ok(info.chon.includes('luc_duc_thien_su') && info.chon.includes('hao_thien_chuy') && info.chon.includes('lam_ngan_hoang'), 'cả cấp thần, gia tộc, của riêng người trong truyện');
  assert.ok(!info.chon.includes('mac_ngoc_than_truc') && !info.chon.includes('cuu_bao_luu_ly_thap'), 'trừ võ hồn chỉ có nhờ tiến hóa');
  // Võ hồn chính cấp thần: tiên thiên 20; không mất tiền, không mở hộp.
  assert.ok(g.thucTinhViec({ chon: 'luc_duc_thien_su' }), g.message);
  const hs = () => g.run!.player.hs!;
  assert.deepEqual([hs().vh, hs().tt, g.run!.player.stones, g.outcome], ['luc_duc_thien_su', 20, 0, undefined]);
  assert.equal(g.thucTinhViec({ chon: 'luc_duc_thien_su' }), false, 'đang là võ hồn này');
  // Song sinh: khác võ hồn chính; đổi võ hồn chính thì giữ song sinh, tiên thiên theo võ hồn chính mới.
  assert.equal(g.thucTinhViec({ song: 'luc_duc_thien_su' }), false);
  assert.ok(g.thucTinhViec({ song: 'lam_ngan_hoang' }), g.message);
  assert.deepEqual([hs().vh, hs().vh2, hs().tt], ['luc_duc_thien_su', 'lam_ngan_hoang', 20]);
  const pho = VO_HON_MUA.find((v) => v.pham === 1 && !v.ttCo)!;
  assert.ok(g.thucTinhViec({ chon: pho.id }), g.message);
  assert.deepEqual([hs().vh, hs().vh2], [pho.id, 'lam_ngan_hoang']);
  assert.ok(hs().tt < 20);
  // Chọn võ hồn chính trùng song sinh thì bỏ song sinh; bỏ song sinh bằng tay.
  assert.ok(g.thucTinhViec({ chon: 'lam_ngan_hoang' }), g.message);
  assert.deepEqual([hs().vh, hs().vh2], ['lam_ngan_hoang', undefined]);
  assert.equal(g.thucTinhViec('bo_song'), false);
  assert.ok(g.thucTinhViec({ song: pho.id }), g.message);
  assert.ok(g.thucTinhViec('bo_song'), g.message);
  assert.equal(hs().vh2, undefined);
  // Nhận: mang theo song sinh đã chọn.
  assert.ok(g.thucTinhViec({ song: 'hao_thien_chuy' }), g.message);
  assert.ok(g.thucTinhViec('nhan'), g.message);
  assert.deepEqual([hs().vh, hs().vh2, hs().chuaThuc], ['lam_ngan_hoang', 'hao_thien_chuy', undefined]);
});

test('chơi lại từ đầu kiếp: giữ tên, giới tính, thân phận; về 5 tuổi năm 999, chưa thức tỉnh', () => {
  const g = nho('thuctinh4');
  const truoc = { origin: g.run!.player.origin, home: g.run!.home, seed: g.run!.seed };
  g.rest(1.5);
  g.thucTinhViec('xem');
  g.thucTinhViec('nhan');
  assert.ok(g.choiLai());
  const run = g.run!;
  assert.deepEqual([run.seed, run.player.name, run.player.origin, run.home, run.year, run.player.hs!.chuaThuc], [truoc.seed, 'Thử', truoc.origin, truoc.home, 999, true]);
  // Lệnh gõ chữ "thức tỉnh" ở sáu tuổi.
  g.rest(1);
  lamViec(g, hieuLenh('thức tỉnh võ hồn', g.run!, W).viec);
  assert.equal(g.run!.player.hs!.daXem, true);
});
