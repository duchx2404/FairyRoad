// Thế giới hồn sư, đợt H6a: nhân vật sống Đấu La 1, bảng mốc, tận mắt chứng kiến.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { Game } from '../src/core/game.ts';
import { peopleAt } from '../src/core/people.ts';
import { save, type Store } from '../src/core/save.ts';
import type { RunState } from '../src/core/state.ts';
import { voHon } from '../src/core/thuc_tinh.ts';
import { capAt, giuVai, hinhNv, mocTai, NV, nvId, vhOf } from '../src/core/truyen.ts';
import { autoAct } from '../src/core/battle.ts';
import { chienDoi, hocVienList, xepHang } from '../src/core/hoc_vien.ts';
import { hsPos } from '../src/core/state.ts';
import { World, type WorldDef } from '../src/core/world.ts';
import { MOC, NHAN_VAT, VAI } from '../src/data/hon_su/dau_la_1.ts';
import { hsLevel, useRules } from '../src/data/realms.ts';

useRules('hon_su');
const W = new World(JSON.parse(readFileSync(new URL('../src/data/world_hon_su.json', import.meta.url), 'utf8')) as WorldDef);
class Mem implements Store {
  m = new Map<string, string>();
  getItem(k: string) { return this.m.get(k) ?? null; }
  setItem(k: string, v: string) { this.m.set(k, v); }
  removeItem(k: string) { this.m.delete(k); }
}
const gameAt = (place: string, setup?: (run: RunState) => void): Game => {
  const g = new Game({ store: new Mem(), world: W, events: [] });
  g.newRun({ seed: 'truyen1', name: 'Thử', gender: 'nam' }, (run) => {
    run.place = place;
    setup?.(run);
  });
  return g;
};
const nv = (g: Game, id: string) => g.run!.npcs[nvId(id)];
const tin = (g: Game, s: string) => g.run!.log.filter((l) => l.text.startsWith('Tin lớn') && l.text.includes(s)).length;

test('dữ liệu: 80 người, nơi, võ hồn, thế lực, người dự mốc đều có thật', () => {
  assert.equal(NHAN_VAT.length, 80);
  assert.equal(NV.size, 80, 'trùng mã nhân vật');
  for (const d of NHAN_VAT) {
    for (const [, o] of d.o) if (!o.startsWith('~')) assert.ok(W.places.has(o), `${d.id}: không có nơi ${o}`);
    for (const v of [d.vh, d.vh2]) if (v) assert.ok(voHon(v), `${d.id}: không có võ hồn ${v}`);
    if (d.fac) assert.ok(W.factions.has(d.fac), `${d.id}: không có thế lực ${d.fac}`);
    assert.ok(voHon(vhOf('x', d)), `${d.id}: võ hồn gieo hỏng`);
    for (let i = 1; i < d.o.length; i++) assert.ok(d.o[i][0] > d.o[i - 1][0], `${d.id}: nơi không theo thứ tự năm`);
    for (let i = 1; i < d.cap.length; i++) assert.ok(d.cap[i][0] > d.cap[i - 1][0], `${d.id}: cấp không theo thứ tự năm`);
  }
  for (const m of MOC) {
    for (const p of m.noi) assert.ok(W.places.has(p), `${m.id}: không có nơi ${p}`);
    for (const id of [...m.ai, ...(m.can ?? [])]) {
      if (id.startsWith('@')) assert.ok(VAI.some((v) => v.id === id.slice(1)), `${m.id}: không có vai ${id}`);
      else assert.ok(NV.has(id), `${m.id}: không có nhân vật ${id}`);
    }
    for (const v of m.vai ?? []) assert.ok(VAI.some((x) => x.id === v), `${m.id}: không có vai ${v}`);
  }
  for (const v of VAI) {
    for (const id of [...v.giu, ...(Array.isArray(v.thay) ? v.thay : [])]) assert.ok(NV.has(id), `${v.id}: không có nhân vật ${id}`);
    for (const [, o] of v.o) if (!o.startsWith('~')) assert.ok(W.places.has(o), `${v.id}: không có nơi ${o}`);
  }
});

test('kiếp mới: nhân vật truyện đứng đúng chỗ, đúng cấp năm 1000; chưa quen ai', () => {
  const g = gameAt('thon20'), run = g.run!;
  assert.equal(Object.values(run.npcs).filter((n) => n.truyen).length, 80);
  const dt = nv(g, 'duong_tam');
  assert.equal(dt.place, 'thon20');
  assert.equal(hsLevel(dt.realm, dt.stage), 10);
  assert.equal(dt.vh, 'lam_ngan_thao');
  assert.ok(!dt.known);
  assert.equal(hsLevel(nv(g, 'dai_su').realm, nv(g, 'dai_su').stage), 29);
  assert.ok(peopleAt(run, 'thon20').some((n) => n.truyen === 'duong_hao'));
  // Bạch Trầm Hương 4 tuổi, chưa thức tỉnh.
  assert.equal(nv(g, 'bach_tram_huong').realm, 0);
  assert.equal(tin(g, 'Thiên Tầm Tật'), 1);
  // Tin lan khi chuyện đã xong, không lộ trước lúc người chơi kịp đến xem.
  assert.equal(tin(g, 'Lam Ngân Thảo'), 0);
  g.rest(0.3);
  assert.equal(tin(g, 'Lam Ngân Thảo'), 1);
});

test('thời gian trôi: nơi ở, cấp, ẩn đi, mất đúng năm theo truyện', () => {
  const g = gameAt('thon20', (run) => {
    run.npcs[nvId('bi_bi_dong')].affinity = 1; // có quan hệ thì không bị dọn khi mất
  });
  g.rest(6.1);
  assert.equal(nv(g, 'duong_tam').place, 'tong24');
  assert.ok(nv(g, 'duong_hao').an);
  assert.ok(!peopleAt(g.run!, 'thon20').some((n) => n.truyen === 'duong_hao'));
  g.rest(8.2); // 1014,3
  assert.ok(nv(g, 'tieu_vu').an?.includes('hiến tế'));
  assert.equal(nv(g, 'thien_nhan_tuyet').name, 'Tuyết Thanh Hà');
  g.rest(1); // 1015,3
  assert.equal(nv(g, 'thien_nhan_tuyet').name, 'Thiên Nhận Tuyết');
  assert.equal(nv(g, 'thien_nhan_tuyet').place, 'kinh2');
  // Người đã mất mà ngươi chưa từng biết thì bị dọn khỏi bản lưu (people.ts prune).
  assert.ok(!nv(g, 'ngoc_nguyen_chan')?.alive);
  g.rest(5); // 1020,3
  const bbd = nv(g, 'bi_bi_dong');
  assert.ok(!bbd.alive);
  assert.equal(bbd.died, 1019.5);
  assert.ok(!nv(g, 'duong_than')?.alive);
  assert.ok(nv(g, 'duong_tam').an?.includes('Thần giới'));
  assert.equal(Math.floor(capAt(NV.get('duong_tam')!, 1018)), 99);
});

test('tin lớn: mỗi mốc lan một lần; chuyện kín không lan', () => {
  const g = gameAt('kinh1');
  g.rest(5);
  g.rest(5);
  assert.equal(tin(g, 'Sử Lai Khắc Thất Quái: '), 1);
  assert.equal(tin(g, 'hồn thú mười vạn năm'), 1);
  assert.equal(g.run!.log.filter((l) => l.text.includes('Lò rèn')).length, 0);
  assert.equal(g.run!.log.filter((l) => l.text.includes('thác nước')).length, 0);
});

test('tận mắt chứng kiến: đúng nơi đúng năm, quen người dự chuyện, xem một lần', () => {
  const g = gameAt('thon20');
  const list = g.mocTai().map((m) => m.id);
  assert.deepEqual(list, ['thuc_tinh_duong_tam']);
  assert.ok(g.xemMoc('thuc_tinh_duong_tam'));
  assert.ok(nv(g, 'duong_tam').known);
  assert.ok(nv(g, 'duong_hao').known);
  assert.equal(g.mocTai().length, 0);
  assert.ok(!g.xemMoc('thuc_tinh_duong_tam'));
  // Nơi khác thì không thấy.
  assert.equal(mocTai(gameAt('kinh0').run!, 'kinh0').length, 0);
});

test('người cần cho mốc đã mất: chuyện không xảy ra, không lan tin', () => {
  const g = gameAt('kinh1');
  // Tiểu Vũ mất trước 1009 (vd bị giết): lễ trao giải và phục kích 1014 không thành.
  const tv = nv(g, 'tieu_vu');
  tv.alive = false;
  tv.died = 1001;
  g.rest(10);
  g.rest(5);
  assert.equal(tin(g, 'hồn thú mười vạn năm'), 0);
  assert.equal(tin(g, 'Tiểu Vũ hiến tế'), 0);
  assert.equal(tin(g, 'Sử Lai Khắc Thất Quái: '), 1);
});

test('giấu thân phận: Đường Hạo là thợ rèn tới 1009, Tuyết Thanh Hà là thái tử tới 1015', () => {
  const g = gameAt('thon20');
  const dh = nv(g, 'duong_hao');
  assert.equal(dh.realm, 0);
  assert.ok(dh.giau?.includes('thợ rèn'));
  assert.equal(dh.faction, undefined);
  assert.ok(g.visit(dh.id));
  assert.match(g.sparBlock(dh.id) ?? '', /không nhận lời/);
  assert.equal(nv(g, 'thien_nhan_tuyet').faction, 'f.toc.truyen0');
  assert.equal(nv(g, 'duong_than').name, 'Sát Lục Chi Vương');
  g.rest(9.1);
  assert.equal(hsLevel(nv(g, 'duong_hao').realm, nv(g, 'duong_hao').stage), 96); // 95 → 98 trong 1000–1019
  assert.ok(!nv(g, 'duong_hao').giau);
  assert.equal(nv(g, 'duong_hao').faction, 'f.tong13');
});

test('luận bàn với nhân vật truyện: đúng võ hồn của người ấy', () => {
  const g = gameAt('tong19');
  g.rest(0.3);
  assert.ok(g.visit(nvId('tieu_vu')));
  assert.ok(g.spar(nvId('tieu_vu')), g.message);
  const u = g.run!.battle?.units.find((x) => x.npc === nvId('tieu_vu'));
  assert.equal(u?.vh, 'nhu_cot_tho');
});

test('hình anime theo tuổi: Đường Tam 6 tuổi dùng bộ G1, 13 tuổi G2, 20 tuổi G3', () => {
  const g = gameAt('tong19');
  const dt = nv(g, 'duong_tam');
  assert.equal(hinhNv(dt, 1000.5), 'duong_tam_g1');
  assert.equal(hinhNv(dt, 1007), 'duong_tam_g2');
  assert.equal(hinhNv(dt, 1014), 'duong_tam_g3');
  assert.equal(hinhNv(nv(g, 'tieu_vu'), 1000.5), 'tieu_vu_g1'); // đã cắt hình vào game 2026-12-07
  assert.equal(hinhNv(nv(g, 'dai_su'), 1000.5), undefined); // chưa có hình
  g.rest(0.3);
  assert.ok(g.visit(dt.id));
  assert.ok(g.spar(dt.id), g.message);
  assert.equal(g.run!.battle?.units.find((x) => x.npc === dt.id)?.hinh, 'duong_tam_g1');
});

// ---------- H6b: vai, người thay, chiến đội với nhân vật truyện ----------

const hocO = (place: string, bac: 1 | 2 | 3, year = 1000) => (run: RunState) => {
  run.hv = { place, bac, vao: year, seen: year, nam: 1, ...(bac === 1 && { cong: true }) };
  run.player.stones = 1000;
};
const len = (run: RunState, cap: number) => {
  Object.assign(run.player, hsPos(cap));
  run.player.hs!.rings = Array.from({ length: Math.min(9, Math.ceil(cap / 10) - 1) }, () => ({ loai: 'man_da_la_xa', ten: 'Mạn Đà La Xà', nam: 400, huong: 'khong_che' as const }));
};

test('bạn học truyện: Tiểu Vũ vào chiến đội, đi theo người chơi, thoát truyện; ghế Thất Quái có người thay', () => {
  // Tiểu Vũ đi bộ từ Tinh Đấu, vào Nặc Đinh năm 1000,25.
  const g = gameAt('tong19', (run) => { hocO('tong19', 1)(run); run.year = 1000.3; });
  assert.ok(xepHang(g.run!, W).some((x) => x.nv === nvId('tieu_vu')), 'Tiểu Vũ phải có trong bảng học viên');
  assert.ok(g.moiVaoDoi(nvId('tieu_vu')), g.message);
  assert.ok(nv(g, 'tieu_vu').theo);
  assert.ok(chienDoi(g.run!).some((x) => x.nv === nvId('tieu_vu')));
  g.rest(6.5); // 1006,8
  assert.equal(nv(g, 'tieu_vu').place, g.run!.place, 'đi theo người chơi');
  const giu = giuVai(g.run!, 'that_quai');
  assert.equal(giu.length, 7);
  assert.ok(!giu.includes(nvId('tieu_vu')));
  assert.ok(giu.some((id) => ['hoang_vien', 'kinh_linh', 'giang_chau', 'thai_long'].map(nvId).includes(id)));
  assert.ok(g.run!.log.some((l) => l.text.includes('thế chỗ Tiểu Vũ')));
  const that = g.run!.log.find((l) => l.text.includes('Sử Lai Khắc Thất Quái: '))!.text;
  assert.ok(!that.includes('Tiểu Vũ') && that.includes('Đường Tam'), that);
  // Người giữ ghế đi theo đường của vai: năm 1007 ở Thiên Đấu Hoàng Gia Học Viện.
  g.rest(0.5);
  assert.equal(g.run!.npcs[giu.find((id) => id !== nvId('duong_tam'))!].place, 'tong6');
  // Chuyện riêng của Tiểu Vũ không xảy ra khi nàng ở trong đội.
  g.rest(3);
  assert.equal(tin(g, 'hồn thú mười vạn năm'), 0);
  // Cho rời đội thì về tuyến truyện, ghế cũ không lấy lại.
  assert.ok(g.choRoiDoi(nvId('tieu_vu')));
  assert.ok(!nv(g, 'tieu_vu').theo);
});

test('ngoài trường: chưa kết giao thì không mời được; kết giao rồi thì mời được (Thiên Nhận Tuyết)', () => {
  const g = gameAt('kinh0');
  const id = nvId('thien_nhan_tuyet');
  assert.ok(g.visit(id));
  assert.match(g.moiBlock(id) ?? '', /Chưa đủ thân/);
  g.run!.npcs[id].ket = true;
  assert.equal(g.moiBlock(id), undefined);
  assert.ok(g.moiVaoDoi(id), g.message);
  // Quá 25 tuổi thì không mời được.
  const g2 = gameAt('kinh0', (run) => { run.year = 1010; });
  g2.rest(0.1);
  g2.run!.npcs[id].ket = true;
  assert.match(g2.moiBlock(id) ?? '', /25 tuổi/);
});

test('giải độc giúp Độc Cô Nhạn: tốn Giải Độc Tán đủ phẩm, kết giao; Độc Cô Bác cần cực phẩm', () => {
  const g = gameAt('kinh0', (run) => { run.player.bag.hs_giai_doc = 1; });
  const id = nvId('doc_co_nhan');
  assert.equal(g.giaiDocInfo(id)?.block, 'Chưa quen người này.');
  assert.ok(g.visit(id));
  assert.equal(g.giaiDocInfo(id)?.block, undefined);
  assert.ok(g.giaiDoc(id), g.message);
  assert.ok(nv(g, 'doc_co_nhan').ket);
  assert.equal(g.run!.player.bag.hs_giai_doc, 0);
  assert.equal(g.giaiDocInfo(id), undefined, 'giải một lần');
  assert.equal(g.moiBlock(id), undefined);
  const g2 = gameAt('bicanh32', (run) => { run.player.bag['hs_giai_doc.3'] = 1; });
  assert.ok(g2.visit(nvId('doc_co_bac')));
  assert.match(g2.giaiDocInfo(nvId('doc_co_bac'))?.block ?? '', /cực phẩm/);
});

test('đi săn gặp nhân vật truyện bị hồn thú vây: cùng đánh, thắng thì kết giao', () => {
  let gap: Game | undefined;
  for (let i = 0; i < 80 && !gap; i++) {
    const g = new Game({ store: new Mem(), world: W, events: [] });
    g.newRun({ seed: `ket${i}`, name: 'Thử', gender: 'nam' }, (run) => {
      run.place = 'rung22';
      run.year = 1000.3;
      len(run, 19);
    });
    g.hunt();
    const b = g.run!.battle;
    if (b?.cause.by === 'san' && b.cause.ket) gap = g;
  }
  assert.ok(gap, 'không gặp ai sau 80 lần săn');
  const b = gap.run!.battle!, id = (b.cause as { ket: string }).ket;
  assert.ok(b.units.some((u) => u.side === 'ta' && u.npc === id), 'người ấy đánh cùng phe');
  for (let k = 0; k < 300 && gap.run!.battle && !gap.run!.battle.end; k++) gap.battle(autoAct(gap.run!));
  if (gap.run!.battle) gap.battle({ do: 'dong' });
  const n = gap.run!.npcs[id];
  assert.ok(n.known);
  if (gap.outcome?.result === 'success') assert.ok(n.ket);
});

test('Giáo Hoàng mất sớm: Thiên Nhận Tuyết kế vị, tin mang tên người thay', () => {
  const g = gameAt('kinh1', (run) => { run.npcs[nvId('thien_nhan_tuyet')].affinity = 1; });
  g.rest(10);
  const bbd = nv(g, 'bi_bi_dong');
  bbd.alive = false;
  bbd.died = 1010;
  g.rest(1);
  assert.deepEqual(giuVai(g.run!, 'giao_hoang'), [nvId('thien_nhan_tuyet')]);
  assert.equal(nv(g, 'thien_nhan_tuyet').place, 'kinh2', 'theo đường của vai');
  g.rest(5.6); // 1016,6
  assert.equal(tin(g, 'Giáo Hoàng Thiên Nhận Tuyết lên ngôi'), 1);
  g.rest(3); // 1019,6: Giáo Hoàng tử trận ở Song Thần Chi Chiến
  assert.ok(!nv(g, 'thien_nhan_tuyet').alive);
  assert.equal(tin(g, 'đánh bại Giáo Hoàng Thiên Nhận Tuyết'), 1);
});

test('truyền thừa Hải Thần: chỉ Đường Tam hoặc người chơi; Đường Tam rời truyện thì không ai thay', () => {
  const g = gameAt('tong19', hocO('tong19', 1));
  g.rest(0.3);
  assert.ok(g.moiVaoDoi(nvId('duong_tam')), g.message);
  g.rest(15);
  assert.deepEqual(giuVai(g.run!, 'hai_than'), []);
  g.rest(3.1);
  assert.equal(tin(g, 'Hải Thần Cửu Khảo'), 0);
  assert.equal(tin(g, 'Đại Minh và Nhị Minh'), 0, 'chuyện riêng của Đường Tam không xảy ra');
  // Giáo Hoàng không tự tử trận khi không có Đường Tam mang truyền thừa Hải Thần tới.
  assert.ok(nv(g, 'bi_bi_dong')?.alive ?? true);
});

test('người chơi nhận truyền thừa Hải Thần trước Đường Tam: đủ cấp 70, tin mang tên người chơi, Đường Tam không còn nhận', () => {
  const g = gameAt('tong39', (run) => { run.year = 1013; });
  g.rest(0.01);
  assert.match(g.haiThanInfo()?.block ?? '', /cấp 70/);
  g.run!.player.realm = hsPos(72).realm;
  g.run!.player.stage = hsPos(72).stage;
  assert.equal(g.haiThanInfo()?.block, undefined);
  assert.ok(g.nhanHaiThan(), g.message);
  assert.equal(tin(g, 'chọn Thử làm người kế thừa Hải Thần'), 1);
  assert.equal(g.haiThanInfo(), undefined);
  g.rest(6);
  assert.deepEqual(giuVai(g.run!, 'hai_than'), []);
  assert.notEqual(nv(g, 'duong_tam').place, 'tong39', 'Đường Tam không tới Hải Thần Đảo nhận truyền thừa');
  assert.equal(tin(g, 'Hải Thần Cửu Khảo'), 0);
});

test('năm 1006 học Sử Lai Khắc: gia nhập Thất Quái, người chơi chọn ai làm dự bị; Thất Quái thành chiến đội người chơi', () => {
  const g = gameAt('tong24', (run) => {
    run.year = 1006.05;
    hocO('tong24', 3, 1005)(run);
    len(run, 30);
  });
  g.rest(0.01);
  const info = g.thatQuaiInfo();
  assert.equal(info?.giu.length, 7);
  assert.ok(!g.vaoThatQuai(), 'đủ bảy người thì phải chọn dự bị');
  assert.ok(g.vaoThatQuai(nvId('ao_tu_tap')), g.message);
  const doi = chienDoi(g.run!);
  assert.equal(doi.length, 7);
  assert.ok(!doi.some((x) => x.nv === nvId('ao_tu_tap')));
  assert.ok(nv(g, 'tieu_vu').theo && nv(g, 'duong_tam').theo);
  assert.equal(g.thatQuaiInfo(), undefined, 'chọn một lần');
  g.rest(0.8);
  const that = g.run!.log.find((l) => l.text.includes('Sử Lai Khắc Thất Quái: '))!.text;
  assert.ok(that.includes('Thử') && !that.includes('Áo Tư Tạp'), that);
  // Không gặp đội gốc ở bán kết; không vô địch thì Hoàng Kim Nhất Đại vô địch.
  g.rest(2.5);
  assert.equal(tin(g, 'Hoàng Kim Nhất Đại của Võ Hồn Điện vô địch'), 1);
  assert.equal(tin(g, 'đấu thắng đội Hoàng Đấu'), 0, 'đội gốc không còn đi đường cũ');
});

test('tự lập đội ở Sử Lai Khắc năm 1006: Thất Quái gốc giữ nguyên', () => {
  const g = gameAt('tong24', (run) => {
    run.year = 1006.05;
    hocO('tong24', 3, 1005)(run);
  });
  g.rest(0.01);
  assert.ok(g.tuLapDoi(), g.message);
  assert.equal(g.thatQuaiInfo(), undefined);
  assert.equal(giuVai(g.run!, 'that_quai').length, 7);
});

test('Tiểu Vũ lộ thân phận: trong đội đứng cạnh Phong Hào Võ Hồn Điện thì lộ; ăn Tương Tư Đoạn Trường Hồng thì không', () => {
  const mk = (tuong: boolean) => {
    const g = gameAt('tong19', (run) => {
      hocO('tong19', 1)(run);
      run.player.bag.tt_tuong_tu_doan_truong_hong = 1;
    });
    g.rest(0.3);
    assert.ok(g.moiVaoDoi(nvId('tieu_vu')), g.message);
    if (tuong) assert.ok(g.tangTuongTu(nvId('tieu_vu')), g.message);
    g.run!.place = 'kinh2'; // tới Võ Hồn Thành
    g.rest(0.1);
    return g;
  };
  const lo = mk(false);
  assert.equal(nv(lo, 'tieu_vu').lo !== undefined, true);
  assert.equal(tin(lo, 'là hồn thú mười vạn năm hóa hình'), 1);
  const an = mk(true);
  assert.equal(nv(an, 'tieu_vu').lo, undefined);
  assert.equal(tin(an, 'hồn thú mười vạn năm'), 0);
  // Còn theo truyện thì lộ năm 1009 như truyện.
  const g = gameAt('kinh1');
  g.rest(10);
  assert.ok(nv(g, 'tieu_vu')?.lo !== undefined || tin(g, 'nhận ra Tiểu Vũ') === 1);
  assert.equal(tin(g, 'Võ Hồn Điện định bắt Tiểu Vũ'), 1);
});

test('Đại tái 1008: bán kết gặp Thất Quái, chung kết gặp Hoàng Kim Nhất Đại; vô địch thì tin đổi', () => {
  const g = gameAt('tong24', (run) => {
    run.year = 1008.1;
    hocO('tong24', 3, 1006)(run);
    len(run, 45);
    run.doi = hocVienList(run, W, 'tong24').slice(0, 6).map((x) => ({ id: x.id, ten: x.ten, gender: x.gender, born: x.born, tt: x.tt, t: x.t, tu: 'tong24' }));
    run.hv!.daiTai = { nam: 1008, vong: 3 };
  });
  g.rest(0.01);
  assert.ok(g.daiTai(), g.message);
  assert.ok(g.run!.battle!.units.some((u) => u.npc === nvId('dai_moc_bach')), 'bán kết có Đái Mộc Bạch');
  g.run!.battle = undefined;
  g.run!.hv!.daiTai = { nam: 1008, vong: 4 };
  assert.ok(g.daiTai(), g.message);
  assert.ok(g.run!.battle!.units.some((u) => u.npc === nvId('ho_liet_na')), 'chung kết có Hồ Liệt Na');
  g.run!.battle = undefined;
  g.run!.truyen!.daiTai = 'ta';
  g.rest(1);
  assert.equal(tin(g, 'Chiến đội của Thử vô địch'), 1);
  assert.equal(tin(g, 'Võ Hồn Điện định bắt Tiểu Vũ'), 0, 'không có lễ trao giải của Sử Lai Khắc');
});

test('Tiểu Vũ: nữ, tiên thiên mãn hồn lực (cấp 10 năm 1000); bản lưu cũ còn cấp cũ thì tải lại là theo bảng truyện ngay', () => {
  const store = new Mem(), g = new Game({ store, world: W, events: [] });
  g.newRun({ seed: 'truyen1', name: 'Thử', gender: 'nam' });
  assert.equal(capAt(NV.get('tieu_vu')!, 1000), 10);
  g.rest(0.1);
  const n = g.run!.npcs[nvId('tieu_vu')], dung = hsLevel(n.realm, n.stage);
  assert.deepEqual([n.gender, dung], ['nu', Math.floor(capAt(NV.get('tieu_vu')!, g.run!.year))]);
  assert.ok(dung >= 10);
  // Bản lưu cũ: cấp 8 lúc bảng truyện còn ghi 8.
  Object.assign(n, hsPos(8));
  save(store, g.run!);
  const lai = new Game({ store, world: W, events: [] }).run!.npcs[nvId('tieu_vu')];
  assert.equal(hsLevel(lai.realm, lai.stage), dung);
});
