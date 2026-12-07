// Nhập hành động bằng chữ (src/core/lenh.ts): hiểu câu thành việc, rồi làm lần lượt.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { Game } from '../src/core/game.ts';
import type { Store } from '../src/core/save.ts';
import { hsPos, type RunState } from '../src/core/state.ts';
import { hangAt } from '../src/core/cho.ts';
import { vungOf } from '../src/core/hon_su.ts';
import { CUNG_HAO_CAM, DAN_HAO_CAM } from '../src/core/san.ts';
import { hieuLenh, lamViec } from '../src/core/lenh.ts';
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
/** Đã biết đường mọi nơi (để thử đi xa). */
const gameAt = (place: string, setup?: (run: RunState) => void): Game => {
  const g = new Game({ store: new Mem(), world: W, events: [], items: ITEMS });
  g.newRun({ seed: 'lenh1', name: 'Thử', gender: 'nam' }, (run) => {
    run.place = place;
    for (const p of W.def.places) run.map[p.id] = 'den';
    setup?.(run);
  });
  return g;
};
const hieu = (g: Game, s: string) => hieuLenh(s, g.run!, W);
/** Như người chơi: gặp trận hay chuyện trên đường thì xong việc ấy (thắng / chọn đầu) rồi gõ lại lệnh, tới khi làm hết. */
const lamHet = (g: Game, s: string): string[] => {
  const out: string[] = [];
  for (let k = 0; k < 8; k++) {
    out.push(...lamViec(g, hieu(g, s).viec));
    const run = g.run!;
    if (run.battle) { run.battle.end = 'thang'; g.battle({ do: 'dong' }); }
    else if (run.active) g.choose(0);
    else break;
  }
  return out;
};

test('hiểu câu: đi tới nơi (kể cả tên học viện, tông môn), tìm người rồi làm quen, gõ không dấu cũng hiểu', () => {
  const g = gameAt('thon20');
  const a = hieu(g, 'Đi đến Nặc Đinh học viện');
  assert.equal(a.viec.length, 1);
  assert.equal(a.viec[0].lenh, 'di');
  assert.equal(a.viec[0].doi?.id, 'tong19');
  const b = hieu(g, 'Tìm Tiểu Vũ và làm quen');
  assert.deepEqual(b.viec.map((v) => [v.lenh, v.doi?.id]), [['tim', nvId('tieu_vu')], ['lam_quen', nvId('tieu_vu')]]);
  const c = hieu(g, 'di den nac dinh thanh roi tu luyen 2 nam');
  assert.deepEqual(c.viec.map((v) => v.lenh), ['di', 'tu_luyen']);
  assert.equal(c.viec[1].so, 2);
  assert.equal(hieu(g, 'tĩnh dưỡng 3 tháng').viec[0].so, 0.25);
  assert.equal(hieu(g, 'săn hồn thú vừa vòng').viec[0].vua, true);
  assert.equal(hieu(g, 'Đường Tam').viec[0].lenh, 'tim', 'chỉ gõ tên người là đi tìm');
  const d = hieu(g, 'Mình muốn ghé học viện ở Nặc Đinh xin vào học, xong thì ngồi thiền chừng ba năm');
  assert.deepEqual(d.viec.map((v) => [v.lenh, v.doi?.id, v.so]), [['nhap_hoc', 'tong19', undefined], ['tu_luyen', undefined, 3]]);
  const k = hieu(g, 'hát một bài thật hay');
  assert.equal(k.viec.length, 0);
  assert.equal(k.khong.length, 1);
});

test('làm việc: tìm Tiểu Vũ ở Nặc Đinh (đi tới nơi), làm quen; dừng khi việc không làm được', () => {
  const g = gameAt('thon20', (run) => { run.year = 1000.3; });
  const tv = g.run!.npcs[nvId('tieu_vu')];
  assert.notEqual(tv.place, g.run!.place);
  const out = lamViec(g, hieu(g, 'Tìm Tiểu Vũ và làm quen').viec);
  assert.equal(g.run!.place, tv.place, out.join(' | '));
  assert.ok(g.run!.npcs[nvId('tieu_vu')].known, out.join(' | '));
  // Việc lỗi thì dừng, không làm việc sau.
  const y = g.run!.year;
  const loi = lamViec(g, hieu(g, 'hấp thu hồn hoàn rồi tu luyện 1 năm').viec);
  assert.ok(loi.some((l) => l.includes('không được')));
  assert.equal(g.run!.year, y, 'không tu luyện sau việc lỗi');
});

test('lệnh ghi làm bằng được (user 2026-12-07): chưa biết đường thì hỏi đường mà đi, tới nơi rồi làm tiếp; nút bản đồ vẫn theo luật khám phá', () => {
  const g = new Game({ store: new Mem(), world: W, events: [], items: ITEMS });
  g.newRun({ seed: 'lenh2', name: 'Thử', gender: 'nam' }, (run) => { run.place = 'thon20'; run.year = 1000.3; });
  const tv = g.run!.npcs[nvId('tieu_vu')];
  assert.ok(g.run!.map[tv.place] !== 'den', 'chưa từng tới chỗ Tiểu Vũ');
  const out = lamHet(g, 'Tìm Tiểu Vũ và làm quen');
  assert.ok(out.some((l) => l.includes('hỏi đường')), out.join(' | '));
  assert.equal(g.run!.place, tv.place, out.join(' | '));
  assert.equal(g.run!.map[tv.place], 'den', 'đi qua rồi thì biết');
  assert.ok(g.run!.npcs[nvId('tieu_vu')].known, out.join(' | '));
  // Đích chưa từng nghe nói tới cũng đi được bằng lệnh; nút đi (travel thường) thì vẫn chặn.
  const xa = new Game({ store: new Mem(), world: W, events: [], items: ITEMS });
  xa.newRun({ seed: 'lenh2', name: 'Thử', gender: 'nam' }, (run) => { run.place = 'thon20'; });
  const dich = W.def.places.find((p) => p.name === 'Sử Lai Khắc Học Viện')!.id;
  assert.equal(xa.run!.map[dich], undefined);
  assert.equal(xa.travel(dich), false);
  assert.match(xa.message!, /Chưa biết/);
  const y = xa.run!.year;
  const di = lamHet(xa, 'Đi đến Sử Lai Khắc học viện');
  assert.equal(xa.run!.place, dich, di.join(' | '));
  assert.ok(xa.run!.year > y, 'đi đường mất thời gian');
});

/** Gõ lệnh tới khi vào đúng trận cần (trận, chuyện dọc đường thì xong rồi gõ lại). */
const lamToi = (g: Game, s: string, dung: (b: NonNullable<RunState['battle']>) => boolean): string[] => {
  const out: string[] = [];
  for (let k = 0; k < 10; k++) {
    out.push(...lamViec(g, hieu(g, s).viec));
    const run = g.run!;
    if (run.battle && dung(run.battle)) return out;
    if (run.battle) { run.battle.end = 'thang'; g.battle({ do: 'dong' }); }
    else if (run.active) g.choose(0);
    else return out;
  }
  return out;
};

test('hiểu câu săn: loài, người đi cùng (phẩy, "và"), niên hạn, hướng, cả chiến đội; nhờ thầy đích danh, trưởng lão; mua theo số lượng', () => {
  const g = gameAt('thon20');
  const a = hieu(g, 'Đi săn hồn thú Mạn Đà La Xà cùng Đường Tam, Tiểu Vũ và Đái Mộc Bạch');
  assert.equal(a.viec.length, 1, JSON.stringify(a));
  assert.deepEqual([a.viec[0].lenh, a.viec[0].thu?.id, a.viec[0].cung?.map((c) => c.id)], ['san', 'man_da_la_xa', ['duong_tam', 'tieu_vu', 'dai_moc_bach'].map(nvId)]);
  const b = hieu(g, 'săn Mạn Đà La Xà 400 năm hướng khống chế cùng cả chiến đội rồi tu luyện 1 năm');
  assert.deepEqual(b.viec.map((v) => [v.lenh, v.nam, v.huong, v.caDoi, v.so]), [['san', 400, 'khong_che', true, undefined], ['tu_luyen', undefined, undefined, undefined, 1]]);
  const c = hieu(g, 'Nhờ thầy Đại Sư giúp săn hồn thú Mạn Đà La Xà');
  assert.deepEqual([c.viec[0]?.lenh, c.viec[0]?.thu?.id, c.viec[0]?.thay?.id, c.viec[0]?.dan], ['nho_san', 'man_da_la_xa', nvId('dai_su'), 'thay']);
  assert.equal(hieu(g, 'nhờ trưởng lão dẫn đi săn Mạn Đà La Xà').viec[0].dan, 'truong_lao');
  assert.equal(hieu(g, 'Mạn Đà La Xà').viec[0].lenh, 'san', 'chỉ gõ tên loài là đi săn');
  assert.deepEqual(hieu(g, 'mua 3 Kim Sang Dược').viec.map((v) => [v.lenh, v.doi?.id, v.so]), [['mua', 'hs_kim_sang', 3]]);
});

test('săn bằng được: tìm người đi cùng (chưa quen thì làm quen), tới bãi săn có loài ấy, vào trận có đồng đội, đúng loài', () => {
  const g = gameAt('thon20', (run) => { run.year = 1000.3; Object.assign(run.player, hsPos(8)); });
  const out = lamToi(g, 'Đi săn hồn thú Mạn Đà La Xà cùng Tiểu Vũ', (b) => b.cause.by === 'san' && b.units.some((u) => u.hon?.loai === 'man_da_la_xa'));
  const run = g.run!, b = run.battle!;
  assert.ok(b, out.join(' | '));
  assert.ok(b.units.some((u) => u.side === 'ta' && u.npc === nvId('tieu_vu')), 'Tiểu Vũ đánh cùng');
  assert.deepEqual(b.units.filter((u) => u.side === 'dich').map((u) => u.hon?.loai), ['man_da_la_xa']);
  assert.ok(run.npcs[nvId('tieu_vu')].known);
  assert.ok(vungOf(W.place(run.place), W), 'đứng ở bãi săn');
  assert.equal(run.diCung, undefined, 'vào trận rồi thì không còn đi cùng');
  // Đi săn cùng thì thân thêm; không có trần mỗi năm (user chốt): săn liền mấy lần trong năm, lần nào cũng cộng đủ (tới 100).
  assert.ok(run.log.some((l) => l.text === `Tiểu Vũ: hảo cảm +${CUNG_HAO_CAM} (đi săn cùng).`), 'có hảo cảm đi săn cùng');
  const tv = () => g.run!.npcs[nvId('tieu_vu')];
  tv().affinity = 0;
  const y = g.run!.year;
  for (let k = 0; k < 5; k++) {
    if (g.run!.battle) { g.run!.battle.end = 'thang'; g.battle({ do: 'dong' }); }
    g.run!.player.injury = 0;
    assert.ok(g.sanLenh(undefined, [nvId('tieu_vu')]), g.message);
  }
  assert.ok(Math.floor(g.run!.year) === Math.floor(y), 'vẫn trong cùng một năm');
  assert.equal(tv().affinity, 5 * CUNG_HAO_CAM);
  tv().affinity = 98;
  if (g.run!.battle) { g.run!.battle.end = 'thang'; g.battle({ do: 'dong' }); }
  assert.ok(g.sanLenh(undefined, [nvId('tieu_vu')]), g.message);
  assert.equal(tv().affinity, 100);
  assert.ok(g.run!.log.some((l) => l.text === 'Tiểu Vũ: hảo cảm +2 (đi săn cùng).'), 'ghi đúng phần thật sự tăng');
});

test('săn: bị chuyện dọc đường cắt ngang thì người đã rủ vẫn đi theo; gõ lại không quay về tìm, đi tiếp tới bãi săn', () => {
  const g = gameAt('thon20', (run) => { run.year = 1000.3; Object.assign(run.player, hsPos(8)); });
  const tv = g.run!.npcs[nvId('tieu_vu')].place;
  // Rủ Tiểu Vũ xong (ghi đi cùng), rồi đang ở một nơi khác xa chỗ Tiểu Vũ.
  lamViec(g, hieu(g, 'tìm Tiểu Vũ và làm quen').viec);
  g.ghiDiCung([nvId('tieu_vu')]);
  g.run!.place = 'thon20';
  const out = lamToi(g, 'Đi săn hồn thú Mạn Đà La Xà cùng Tiểu Vũ', (b) => b.cause.by === 'san');
  assert.ok(!out.some((l) => l.includes('tìm Tiểu Vũ')), `không quay về ${tv}: ${out.join(' | ')}`);
  assert.ok(g.run!.battle?.units.some((u) => u.side === 'ta' && u.npc === nvId('tieu_vu')), out.join(' | '));
});

test('nhờ thầy đích danh: đang học Nặc Đinh, ở bình cảnh, đứng ở thôn; lệnh đưa về trường, Đại Sư dẫn săn đúng loài', () => {
  const g = gameAt('thon20', (run) => {
    run.hv = { place: 'tong19', bac: 1, vao: 1000, seen: 1000, nam: 1 };
    Object.assign(run.player, hsPos(10));
    run.player.hs!.rings = [];
  });
  const out = lamToi(g, 'Nhờ thầy Đại Sư giúp săn hồn thú Mạn Đà La Xà', (b) => b.cause.by === 'thay');
  const b = g.run!.battle;
  assert.ok(b && b.cause.by === 'thay', out.join(' | '));
  assert.equal(g.run!.place, 'tong19');
  assert.deepEqual(b.units.filter((u) => u.side === 'dich').map((u) => u.hon?.loai), ['man_da_la_xa']);
  assert.ok(g.run!.log.some((l) => l.text.includes('Ngọc Tiểu Cương dẫn đi săn')), 'đúng thầy được nhờ');
  assert.ok(g.run!.log.some((l) => l.text === `Ngọc Tiểu Cương: hảo cảm +${DAN_HAO_CAM} (dẫn ngươi đi săn).`), 'người dẫn săn thân thêm');
  // Không có tông thì không nhờ trưởng lão được, có lý do.
  const k = gameAt('thon20');
  const kq = lamViec(k, hieu(k, 'nhờ trưởng lão dẫn đi săn Mạn Đà La Xà').viec);
  assert.ok(kq.some((l) => l.includes('chưa gia nhập tông')), kq.join(' | '));
});

test('mua bằng được: chỗ này không có tiệm thì tới tiệm gần nhất còn hàng, mua đủ số lượng', () => {
  const g = gameAt('thon20', (run) => { run.player.stones = 100; });
  assert.equal(hangAt(g.run!, W).length, 0, 'thôn không có tiệm');
  const out = lamToi(g, 'mua 2 Kim Sang Dược', () => false);
  assert.equal(g.run!.player.bag.hs_kim_sang, 2, out.join(' | '));
  assert.ok(hangAt(g.run!, W).length > 0, 'đang đứng ở nơi có tiệm');
});

test('làm việc: tĩnh dưỡng theo số năm gõ; đi tới nơi đang đứng thì báo', () => {
  const g = gameAt('thon20');
  const y = g.run!.year;
  lamViec(g, hieu(g, 'tĩnh dưỡng 2 năm').viec);
  assert.ok(Math.abs(g.run!.year - y - 2) < 1e-6);
  const out = lamViec(g, hieu(g, `đi đến ${W.place('thon20').name}`).viec);
  assert.ok(out[0].includes('Đang ở'));
});

test('nơi theo vị trí: "sang thôn bên cạnh tìm Tiểu Vũ" là tới thôn kề rồi tìm ở đó, không đi thẳng tới chỗ Tiểu Vũ (user 2026-12-07)', () => {
  const g = gameAt('tong19'), tv = nvId('tieu_vu');
  const a = hieu(g, 'Sang thôn bên cạnh tìm Tiểu Vũ');
  assert.deepEqual(a.khong, []);
  assert.deepEqual(a.viec.map((v) => [v.lenh, v.doi?.id, !!v.tai]), [['di', 'thon446', false], ['tim', tv, true]]);
  // Không dấu, thêm việc sau: vẫn tìm tại chỗ, làm quen cũng tại chỗ.
  const b = hieu(g, 'sang thon gan nhat tim tieu vu roi lam quen');
  assert.deepEqual(b.viec.map((v) => [v.lenh, v.doi?.id]), [['di', 'thon446'], ['tim', tv], ['lam_quen', tv]]);
  // Tiểu Vũ không ở thôn ấy: báo không thấy, dừng, không chạy sang chỗ nàng.
  g.run!.npcs[tv].place = 'tong19';
  const out = lamHet(g, 'Sang thôn bên cạnh tìm Tiểu Vũ rồi làm quen');
  assert.equal(g.run!.place, 'thon446');
  assert.ok(out.some((s) => s.startsWith('Không thấy Tiểu Vũ ở Nam Sơn Thôn')), out.join('\n'));
  assert.ok(!g.run!.npcs[tv].known);
  // Có ở đó thì gặp.
  g.run!.npcs[tv].place = 'thon446';
  assert.ok(lamViec(g, hieu(g, 'tìm Tiểu Vũ ở đây').viec).some((s) => s.startsWith('Gặp Tiểu Vũ ở')));
});

test('nơi kèm người: "đi Nặc Đinh Thành tìm X", "tìm X ở <nơi>"; thôn không rõ tên thì để hỏi Ollama, không đoán', () => {
  const g = gameAt('thon20'), tv = nvId('tieu_vu');
  assert.deepEqual(hieu(g, 'Đi Nặc Đinh Thành tìm Tiểu Vũ').viec.map((v) => [v.lenh, v.doi?.id, !!v.tai]), [['di', 'thanh18', false], ['tim', tv, true]]);
  assert.deepEqual(hieu(g, `Tìm Tiểu Vũ ở ${W.place('tran319').name}`).viec.map((v) => [v.lenh, v.doi?.id]), [['di', 'tran319'], ['tim', tv]]);
  const c = hieu(g, 'Sang thôn Hoa Đào tìm Tiểu Vũ');
  assert.deepEqual(c.viec, []);
  assert.equal(c.khong.length, 1);
  // Tên người có chữ "Thanh" không bị hiểu là một tòa thành; "Tìm X" trơn vẫn như cũ.
  assert.deepEqual(hieu(g, 'Tìm Chu Trúc Thanh').viec.map((v) => [v.lenh, v.doi?.id, !!v.tai]), [['tim', nvId('chu_truc_thanh'), false]]);
  assert.deepEqual(hieu(g, 'Đi đến trấn gần nhất').viec.map((v) => [v.lenh, v.doi?.id]), [['di', 'tran319']]);
});

test('Tiểu Vũ đi bộ từ Tinh Đấu tới Nặc Đinh (tới 1000,25); "chờ Tiểu Vũ đi qua và làm quen" ở Nam Sơn Thôn gặp nàng trước khi vào học viện (user 2026-12-07)', () => {
  const g = gameAt('thon446', (run) => { run.year = 999.2; }), tv = nvId('tieu_vu');
  assert.equal(g.run!.year, 999.2);
  assert.equal(g.run!.npcs[tv].place, 'rung28', 'năm 999 còn ở vòng ngoài Tinh Đấu');
  const h = hieu(g, 'Chờ Tiểu Vũ đi qua và làm quen');
  assert.deepEqual(h.viec.map((v) => [v.lenh, v.doi?.id, !!v.tai]), [['cho', tv, false], ['lam_quen', tv, true]]);
  const out = lamViec(g, h.viec);
  assert.ok(out.some((s) => s.includes('đi ngang qua Nam Sơn Thôn')), out.join('\n'));
  assert.equal(g.run!.place, 'thon446', 'không chạy đi đâu');
  assert.ok(g.run!.year < 1000.25 && g.run!.year > 1000, `gặp trước khi nàng vào học viện (năm ${g.run!.year})`);
  assert.ok(g.run!.npcs[tv].known, 'làm quen được');
  // Đi tiếp thì nàng tới học viện đúng năm truyện.
  g.rest(0.1);
  assert.equal(g.run!.npcs[tv].place, 'tong19');
  // Chờ ở chỗ nàng không đi qua: chờ một tháng, không thấy.
  const g2 = gameAt('thon20', (run) => { run.year = 999.2; });
  const out2 = lamViec(g2, hieu(g2, 'đợi Tiểu Vũ').viec);
  assert.ok(out2.some((s) => s.startsWith('Chờ ở Thánh Hồn Thôn một tháng, không thấy Tiểu Vũ')), out2.join('\n'));
});

test('một vế hai việc: "về thôn bên cạnh tu luyện 1 năm", "ra trấn gần đây mua 2 Kim Sang Dược" là đi rồi làm', () => {
  const g = gameAt('tong19');
  const a = hieu(g, 'Về thôn bên cạnh tu luyện 1 năm');
  assert.deepEqual(a.viec.map((v) => [v.lenh, v.doi?.id ?? v.so]), [['di', 'thon446'], ['tu_luyen', 1]]);
  const b = hieu(g, 'Ra thị trấn gần đây mua 2 Kim Sang Dược');
  assert.deepEqual(b.viec.map((v) => v.lenh), ['di', 'mua']);
  assert.equal(b.viec[1].so, 2);
  assert.deepEqual(hieu(g, 'Sang trấn gần nhất mua 2 Kim Sang Dược').viec.map((v) => v.lenh), ['di', 'mua']);
  assert.deepEqual(hieu(g, 'Đi săn hồn thú').viec.map((v) => v.lenh), ['san']);
});
