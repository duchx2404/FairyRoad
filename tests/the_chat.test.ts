// Thể chất (căn cốt), tinh giao, bảo khố gia tộc (src/core/the_chat.ts, hon_su.ts gioiHan; user 2026-12-07).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { Game } from '../src/core/game.ts';
import { hangAt } from '../src/core/cho.ts';
import { ttlCanh } from '../src/core/hon_cot.ts';
import { gioiHan, ringLimit } from '../src/core/hon_su.ts';
import { chuanNam, hieuLenh, lamViec } from '../src/core/lenh.ts';
import type { Store } from '../src/core/save.ts';
import { hsPos, type RunState } from '../src/core/state.ts';
import { BAO_KHO_CHI_THU, BAO_KHO_THANG, canThem, NGAY_NAM } from '../src/core/the_chat.ts';
import { tien } from '../src/core/tien.ts';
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
const TG = 'hs_tinh_giao.3', TG10 = 'hs_tinh_giao.4';
const gameAt = (setup?: (run: RunState) => void, place = 'thon20'): Game => {
  const g = new Game({ store: new Mem(), world: W, events: [], items: ITEMS });
  g.newRun({ seed: 'thechat', name: 'Thử', gender: 'nam' }, (run) => {
    run.place = place;
    Object.assign(run.player, hsPos(20));
    run.player.stats.can = 10;
    run.player.stats.than = 10;
    setup?.(run);
  });
  return g;
};
/** Con nhà đại gia tộc. */
const toc = (t: string, xt: 'dich_he' | 'chi_thu') => (run: RunState) => { run.player.hs!.toc = t; run.player.origin = `hs:${xt}`; };

test('thể chất là căn cốt: mỗi điểm hơn kém 10 là ±5% niên hạn chịu được, không trần; từ vạn năm xét thêm tinh thần lực', () => {
  const p = gameAt().run!.player;
  assert.equal(gioiHan(p, 3), ringLimit(3), 'căn cốt 10, tinh thần lực thường: đúng bảng');
  p.stats.can = 14;
  assert.equal(gioiHan(p, 3), Math.round(ringLimit(3) * 1.2));
  p.stats.can = 6;
  assert.equal(gioiHan(p, 3), Math.round(ringLimit(3) * 0.8));
  p.stats.can = 60;
  assert.equal(gioiHan(p, 3), Math.round(ringLimit(3) * 3.5), 'không trần');
  // Từ vạn năm: bên yếu hơn giữa thân và hồn; hồn thú hiến tế chỉ xét thân.
  p.stats.can = 20;
  assert.equal(gioiHan(p, 5, 12000), ringLimit(5), 'tinh thần lực thường thì hồn giữ ở mức bảng');
  p.stats.than = 10 + 4;
  assert.equal(gioiHan(p, 5, 12000), Math.round(ringLimit(5) * 1.2));
  assert.equal(gioiHan(p, 5, 12000, true), Math.round(ringLimit(5) * 1.5), 'hiến tế: chỉ xét thân');
  assert.equal(10 + ttlCanh(p.realm) + 4, p.stats.than + ttlCanh(p.realm), 'mức thường của hồn: chỉ số 10 cộng phần theo cảnh giới');
  // Không nói niên hạn (số hiện ra, gợi ý): một số xét cả hai bên. Căn cốt 500, vòng 1: thân chịu tới hơn vạn năm,
  // tinh thần lực không giữ nổi vạn năm thì an toàn tới 9.999; tinh thần lực đủ thì tới bên thấp hơn.
  p.stats.can = 500;
  p.stats.than = 10;
  assert.ok(gioiHan(p, 1, 0) > 10000);
  assert.equal(gioiHan(p, 1), 9999);
  assert.ok(gioiHan(p, 1, 9999) >= 9999 && gioiHan(p, 1, 10000) < 10000, 'hấp thu thật vẫn xét theo niên hạn');
  p.stats.than = 10 + 1000;
  assert.equal(gioiHan(p, 1), gioiHan(p, 1, 0), 'tinh thần lực dư thì căn cốt là bên chặn');
  p.stats.than = 10 + 480;
  assert.equal(gioiHan(p, 1), gioiHan(p, 1, 10000));
  assert.ok(gioiHan(p, 1) >= 10000 && gioiHan(p, 1) < gioiHan(p, 1, 0), 'tinh thần lực giữ được vạn năm nhưng thấp hơn thân');
});

test('tinh giao: rất rẻ ở tiệm thuốc (vạn năm 5 đồng), mười vạn năm không bán; luyện hóa mất thời gian, căn cốt tăng, càng cao càng chậm', () => {
  const tg = ITEMS.find((i) => i.id === TG)!;
  assert.equal(tien(tg.gia!), '5 đồng');
  const thanh = W.def.places.find((p) => p.kind === 'thanh')!.id;
  const g = gameAt(undefined, thanh), hang = hangAt(g.run!, W).flatMap((t) => t.hang).map((h) => h.item.id);
  assert.ok(hang.includes(TG) && !hang.includes(TG10), hang.join(','));
  // Luyện hóa: vạn năm ở căn cốt 10 thì +1, mất một ngày.
  g.run!.player.bag[TG] = 40;
  const y = g.run!.year;
  assert.ok(g.useItem(TG), g.message);
  assert.equal(g.run!.player.stats.can, 11);
  assert.ok(Math.abs(g.run!.year - y - 1 / NGAY_NAM) < 1e-9);
  assert.deepEqual(g.outcome?.changes.slice(0, 1), ['Căn cốt +1 (nay 11)']);
  // Càng cao càng chậm, nhưng vẫn lên mãi.
  assert.ok(canThem(2, 20) < canThem(2, 10) && canThem(2, 40) > 0);
  for (let i = 0; i < 39; i++) assert.ok(g.useItem(TG), g.message);
  const can = g.run!.player.stats.can;
  assert.ok(can > 20 && can < 40, `căn cốt sau 40 viên: ${can}`);
  // Luyện hóa số lượng lớn một lần: đúng bằng luyện từng viên (cùng căn cốt, cùng thời gian).
  const mot = gameAt(), lo = gameAt();
  mot.run!.player.bag[TG] = 30;
  lo.run!.player.bag[TG] = 30;
  for (let i = 0; i < 30; i++) assert.ok(mot.useItem(TG), mot.message);
  assert.ok(lo.useItem(TG, 30), lo.message);
  assert.deepEqual([lo.run!.player.stats.can, lo.run!.player.hs!.canLe, lo.run!.player.bag[TG] ?? 0], [mot.run!.player.stats.can, mot.run!.player.hs!.canLe, 0]);
  // Mỗi lần luyện một ngày, bao nhiêu viên, bậc nào cũng vậy (user 2026-12-07).
  for (const [id, so] of [[TG, 400], [TG10, 2500], ['hs_tinh_giao.1', 1]] as const) {
    const bon = gameAt(), y4 = (bon.run!.player.bag[id] = so, bon.run!.year);
    assert.ok(bon.useItem(id, so), bon.message);
    assert.ok(Math.abs((bon.run!.year - y4) * NGAY_NAM - 1) < 1e-6, `${id} × ${so}`);
  }
  assert.match(lo.outcome!.changes[0], /^Căn cốt \+\d+ \(nay \d+\)$/);
  // Lệnh gõ chữ có số lượng.
  const go = gameAt();
  go.run!.player.bag[TG] = 50;
  lamViec(go, hieuLenh('luyện hóa 20 tinh giao', go.run!, W).viec);
  assert.equal(go.run!.player.bag[TG], 30);
});

test('bảo khố gia tộc: đích hệ, chi thứ đại gia tộc nhờ người điều động ở đâu cũng được; không giới hạn số món, gia tộc chi tối đa 500 kim mỗi tháng', () => {
  assert.equal(gameAt().baoKho(), undefined, 'con nhà nông không có');
  const ct = gameAt(toc('doc_co', 'chi_thu'));
  assert.equal(ct.baoKho()?.ten, 'Độc Cô gia');
  // Ở thôn xa vẫn lấy được; tinh giao mười vạn năm chỉ có trong bảo khố.
  assert.ok(ct.layBaoKho(TG10, 1000), ct.message);
  assert.equal(ct.run!.player.bag[TG10], 1000);
  const tien0 = ct.run!.player.stones;
  assert.equal(ct.run!.player.stones, tien0, 'gia tộc trả');
  // Chi thứ: gia tộc chi tối đa 200 kim mỗi tháng (đích hệ 500); 1000 viên mười vạn năm là vừa hết.
  assert.deepEqual([ct.baoKho()!.han, ct.baoKho()!.con], [BAO_KHO_CHI_THU, 0]);
  assert.equal(ct.layBaoKho(TG10, 1), false);
  assert.equal(gameAt(toc('doc_co', 'dich_he')).baoKho()!.han, BAO_KHO_THANG);
  // Hết hạn mức tháng thì chỉ lấy được tới đó; sang tháng mới có lại.
  const dh = gameAt(toc('thien', 'dich_he'));
  const phao = dh.baoKho()!.hang.find((h) => h.gia >= 300)!;
  assert.ok(dh.layBaoKho(phao.item.id, 1), dh.message);
  assert.equal(dh.layBaoKho(phao.item.id, 1), false);
  assert.match(dh.message!, /chỉ còn chi được/);
  dh.rest(1 / 12 + 0.001);
  assert.ok(dh.layBaoKho(phao.item.id, 1), dh.message);
});

test('bảo khố: tháng nào chi không hết thì dồn sang tháng sau; lấy hết là dùng hết phần còn chi được', () => {
  const g = gameAt(toc('thien', 'dich_he'));
  assert.equal(g.baoKho()!.con, BAO_KHO_THANG);
  // Chi 100 kim tháng này, để không hai tháng: còn 400 + 500 + 500.
  assert.ok(g.layBaoKho(TG10, 500), g.message);
  g.rest(2 / 12 + 0.001);
  assert.equal(g.baoKho()!.con, 1400);
  // Lấy hết: 1.400 kim là 7.000 viên mười vạn năm, gia tộc còn 0; sang tháng lại có 500.
  const het = Math.floor(g.baoKho()!.con / g.baoKho()!.hang.find((h) => h.item.id === TG10)!.gia);
  assert.equal(het, 7000);
  assert.ok(g.layBaoKho(TG10, het), g.message);
  assert.deepEqual([g.run!.player.bag[TG10], g.baoKho()!.con], [7500, 0]);
  g.rest(1 / 12 + 0.001);
  assert.equal(g.baoKho()!.con, BAO_KHO_THANG);
});

test('lệnh gõ chữ: nhờ gia tộc điều động, lấy trong bảo khố; luyện hóa tinh giao', () => {
  const g = gameAt(toc('duong', 'dich_he'));
  const h = hieuLenh('Nhờ gia tộc mua 10 Tinh giao vạn năm rồi luyện hóa Tinh giao vạn năm', g.run!, W);
  assert.deepEqual(h.viec.map((v) => [v.lenh, v.doi?.id, v.so]), [['bao_kho', TG, 10], ['dung', TG, undefined]]);
  assert.deepEqual(hieuLenh('lấy 3 Kim Sang Dược trong bảo khố', g.run!, W).viec.map((v) => [v.lenh, v.doi?.id, v.so]), [['bao_kho', 'hs_kim_sang', 3]]);
  // "Tinh giao" không nói bậc: tinh giao vạn năm; nói bậc thì đúng bậc.
  assert.deepEqual(hieuLenh('Lấy Tinh giao từ bảo khố gia tộc', g.run!, W).viec.map((v) => [v.lenh, v.doi?.id, v.so]), [['bao_kho', TG, undefined]]);
  assert.deepEqual(hieuLenh('lấy 5 tinh giao nghìn năm trong bảo khố', g.run!, W).viec.map((v) => [v.lenh, v.doi?.id, v.so]), [['bao_kho', 'hs_tinh_giao.2', 5]]);
  assert.deepEqual(hieuLenh('luyện hóa tinh giao', g.run!, W).viec.map((v) => [v.lenh, v.doi?.id]), [['dung', TG]]);
  const out = lamViec(g, h.viec);
  assert.equal(g.run!.player.bag[TG], 9, out.join(' | '));
  assert.equal(g.run!.player.stats.can, 11, out.join(' | '));
});

test('lệnh gõ chữ: niên hạn viết bằng số ("10 vạn năm") là bậc tinh giao; "500 kim" là tiền chi, không phải số món; "tất cả", "hết"', () => {
  assert.equal(chuanNam('tinh giao 10 van nam'), 'tinh giao muoi van nam');
  assert.equal(chuanNam('tinh giao 100.000 nam va 1000 nam, ngan nam, 10000 nam, 100 nam'), 'tinh giao muoi van nam va nghin nam, nghin nam, van nam, tram nam');
  assert.equal(chuanNam('tu luyen 3 nam'), 'tu luyen 3 nam');
  const g = gameAt(toc('thien', 'dich_he'));
  const viec = (cau: string) => hieuLenh(cau, g.run!, W).viec.map((v) => [v.lenh, v.doi?.id, v.so, v.tien, v.tatCa]);
  // Câu của user: hết 500 kim hạn mức tháng, tinh giao mười vạn năm 2 ngân một viên là 2.500 viên.
  const cau = 'Dùng 500 kim điều động tất cả Tinh giao 10 vạn năm trong bảo khố';
  assert.deepEqual(viec(cau), [['bao_kho', TG10, undefined, 500, true]]);
  const out = lamViec(g, hieuLenh(cau, g.run!, W).viec);
  assert.deepEqual([g.run!.player.bag[TG10], g.run!.player.bag[TG] ?? 0, g.baoKho()!.con], [2500, 0, 0], out.join(' | '));
  assert.deepEqual(viec('lấy tất cả tinh giao 100.000 năm trong bảo khố'), [['bao_kho', TG10, undefined, undefined, true]]);
  assert.deepEqual(viec('nhờ gia tộc điều động 3 tinh giao 1000 năm'), [['bao_kho', 'hs_tinh_giao.2', 3, undefined, undefined]]);
  assert.deepEqual(viec('mua Kim Sang Dược hết 1 kim'), [['mua', 'hs_kim_sang', undefined, 1, true]]);
  // "Luyện hóa hết …": dùng hết số đang có.
  const lh = gameAt();
  lh.run!.player.bag[TG10] = 7;
  assert.deepEqual(hieuLenh('luyện hóa hết tinh giao 10 vạn năm', lh.run!, W).viec.map((v) => [v.lenh, v.doi?.id, v.tatCa]), [['dung', TG10, true]]);
  lamViec(lh, hieuLenh('luyện hóa hết tinh giao 10 vạn năm', lh.run!, W).viec);
  assert.equal(lh.run!.player.bag[TG10] ?? 0, 0);
});
