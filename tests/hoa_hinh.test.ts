// Thế giới hồn sư, đợt H6c: hồn thú hóa hình (Tiểu Vũ, A Ngân, người chơi đầu thai làm hồn thú).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { Game } from '../src/core/game.ts';
import type { Store } from '../src/core/save.ts';
import { hsPos, type RunState } from '../src/core/state.ts';
import { LOAI_HOA_HINH } from '../src/core/thuc_tinh.ts';
import { nvId } from '../src/core/truyen.ts';
import { playerUnit } from '../src/core/battle.ts';
import { dongLoai, A_NGAN_HOI } from '../src/core/hoa_hinh.ts';
import { coCanh, flyRealm } from '../src/core/hon_cot.ts';
import { boneKy } from '../src/core/hon_ky.ts';
import { lanhK } from '../src/core/cultivation.ts';
import { World, type WorldDef } from '../src/core/world.ts';
import { HON_THU } from '../src/data/hon_su/hon_thu.ts';
import { useRules } from '../src/data/realms.ts';

useRules('hon_su');
const W = new World(JSON.parse(readFileSync(new URL('../src/data/world_hon_su.json', import.meta.url), 'utf8')) as WorldDef);
class Mem implements Store {
  m = new Map<string, string>();
  getItem(k: string) { return this.m.get(k) ?? null; }
  setItem(k: string, v: string) { this.m.set(k, v); }
  removeItem(k: string) { this.m.delete(k); }
}
const gameAt = (place: string, setup?: (run: RunState) => void, o: { seed?: string; hoaHinh?: string } = {}): Game => {
  const g = new Game({ store: new Mem(), world: W, events: [] });
  g.newRun({ seed: o.seed ?? 'hoahinh1', name: 'Thử', gender: 'nam', ...(o.hoaHinh && { hoaHinh: o.hoaHinh }) }, (run) => {
    run.place = place;
    setup?.(run);
  });
  return g;
};
const nv = (g: Game, id: string) => g.run!.npcs[nvId(id)];
const tin = (g: Game, s: string) => g.run!.log.filter((l) => l.text.startsWith('Tin lớn') && l.text.includes(s)).length;
const len = (run: RunState, cap: number) => {
  Object.assign(run.player, hsPos(cap));
  run.player.hs!.rings = Array.from({ length: Math.min(9, Math.ceil(cap / 10) - 1) }, () => ({ loai: 'man_da_la_xa', ten: 'Mạn Đà La Xà', nam: 400, huong: 'khong_che' as const }));
};
/** Năm 1014 ở Tinh Đấu vòng giữa, Tiểu Vũ đã lộ và đang bị vây. */
const vay = (than: boolean): Game => {
  const g = gameAt('rung29', (run) => { run.year = 1014.05; len(run, 60); });
  const tv = nv(g, 'tieu_vu');
  tv.lo ??= 1009;
  tv.place = 'rung29';
  g.run!.truyen!.tvThan = than;
  return g;
};
const ketThuc = (g: Game, end: 'thang' | 'thua') => {
  g.run!.battle!.end = end;
  assert.ok(g.battle({ do: 'dong' }), g.message);
};

test('như truyện: Tiểu Vũ hiến tế cho Đường Tam năm 1014, ẩn đi, hồi sinh năm 1018 khi Đường Tam nhận Hải Thần', () => {
  const g = gameAt('kinh1');
  g.rest(10);
  g.rest(4.3); // 1014,3
  assert.equal(g.run!.truyen!.tv, 'duong_tam');
  assert.ok(nv(g, 'tieu_vu').an?.includes('hiến tế cho Đường Tam'));
  assert.equal(tin(g, 'Tiểu Vũ hiến tế hồn hoàn và hồn cốt mười vạn năm cho Đường Tam'), 1);
  g.rest(4); // 1018,3
  const tv = nv(g, 'tieu_vu');
  assert.equal(tv.hoiSinh, 1018);
  assert.equal(tin(g, 'Tiểu Vũ hồi sinh'), 1);
  assert.ok(!tv.an || tv.an === nv(g, 'duong_tam').an, 'hồi sinh rồi thì đi theo Đường Tam');
});

test('phục kích 1014: có mặt thì ra tay được; thắng thì Tiểu Vũ thoát nạn, kết giao, không hiến tế', () => {
  const g = vay(false);
  const info = g.phucKichInfo();
  assert.ok(info && !info.block, 'phải ra tay được');
  assert.equal(info.than, false);
  assert.ok(g.phucKich(), g.message);
  const b = g.run!.battle!;
  assert.equal(b.cause.by, 'phuc_kich');
  assert.ok(b.units.some((u) => u.side === 'ta' && u.npc === nvId('tieu_vu')), 'Tiểu Vũ đánh cùng phe');
  ketThuc(g, 'thang');
  assert.equal(g.run!.truyen!.tv, 'song');
  assert.ok(nv(g, 'tieu_vu').ket);
  g.rest(5); // qua 1018
  const tv = nv(g, 'tieu_vu');
  assert.ok(tv.alive && !tv.an && !tv.hienTe);
  assert.equal(tin(g, 'Tiểu Vũ hiến tế'), 0);
});

test('phục kích thua, đủ thân: Tiểu Vũ hiến tế cho người chơi; hồn hoàn giữ tới bình cảnh, không tan; chỉ giữ truyền thừa thì chưa hồi sinh', () => {
  const g = vay(true);
  assert.equal(g.phucKichInfo()?.than, true);
  assert.ok(g.phucKich(), g.message);
  ketThuc(g, 'thua');
  const run = g.run!, tv = nv(g, 'tieu_vu');
  assert.ok(!run.dead);
  assert.equal(tv.hienTe, 'ta');
  assert.equal(run.player.hs!.vongCho?.[0]?.nam, 100000);
  assert.ok(run.player.hs!.vongCho![0].hienTe);
  g.rest(0.3);
  assert.ok(nv(g, 'tieu_vu').an?.includes('hiến tế cho Thử'));
  // Lấy ra hấp thu rồi bỏ qua: không tan, cất lại.
  assert.equal(g.vongChoBlock(), undefined);
  assert.ok(g.layVongCho(), g.message);
  assert.ok(g.run!.vong?.hienTe);
  assert.ok(g.absorb(false), g.message);
  assert.equal(g.run!.player.hs!.vongCho?.length, 1);
  // Làm việc khác lúc đang chờ hấp thu: cũng không tan.
  assert.ok(g.layVongCho(), g.message);
  g.rest(0.01);
  assert.equal(g.run!.vong, undefined);
  assert.equal(g.run!.player.hs!.vongCho?.length, 1);
  // Chỉ giữ truyền thừa Hải Thần thì chưa hồi sinh: phải qua Hồn khảo (tests/hai_than.test.ts).
  g.run!.truyen!.vaiTa = ['hai_than'];
  g.rest(3);
  assert.equal(nv(g, 'tieu_vu').hoiSinh, undefined);
});

test('phục kích thua, chưa đủ thân: Tiểu Vũ hiến tế cho Đường Tam như truyện', () => {
  const g = vay(false);
  assert.ok(g.phucKich(), g.message);
  ketThuc(g, 'thua');
  assert.equal(nv(g, 'tieu_vu').hienTe, 'duong_tam');
  assert.equal(g.run!.player.hs!.vongCho, undefined);
});

test('đủ thân: học cùng Nặc Đinh từ 1000 và tới 1009 hảo cảm hơn tình của nàng với Đường Tam', () => {
  const g = gameAt('tong19', (run) => { run.hv = { place: 'tong19', bac: 1, vao: 1000, seen: 1000, nam: 1, cong: true }; run.player.stones = 1000; });
  g.rest(0.1);
  assert.ok(g.run!.flags.nac_dinh_1000);
  nv(g, 'tieu_vu').affinity = 95;
  g.run!.year = 1009.05;
  g.rest(0.1);
  assert.equal(g.run!.truyen!.tvThan, true);
  const khac = gameAt('kinh1');
  khac.rest(9.2);
  assert.equal(khac.run!.truyen!.tvThan, false);
});

test('A Ngân: tìm sau thác nước, mang theo, Lam Ngân Vương hiến tế thì hồi sinh ngay và mang ơn', () => {
  const g = gameAt('coc21');
  assert.deepEqual(g.aNganViec().map((v) => v.viec), ['tim']);
  assert.ok(g.aNgan('tim'), g.message);
  assert.ok(g.aNganViec().some((v) => v.viec === 'mang'));
  assert.ok(g.aNgan('mang'), g.message);
  assert.equal(g.run!.truyen!.aNgan, 'ta');
  g.run!.place = 'rung33';
  assert.ok(g.aNgan('vuong'), g.message);
  const a = g.run!.npcs.a_ngan;
  assert.ok(a?.alive && a.ket && a.affinity >= 90);
  assert.equal(g.run!.truyen!.aNgan, 'song');
  // Đường Hạo không còn mang được A Ngân đi.
  g.rest(10);
  assert.equal(g.run!.truyen!.aNgan, 'song');
});

test('hồn cốt A Ngân: lấy riêng ở thác; dung hợp thì có hai hồn kỹ theo truyện, bay được, thương thế lành nhanh gấp đôi', () => {
  const g = gameAt('coc21');
  assert.ok(g.aNgan('tim'), g.message);
  assert.deepEqual(g.aNganViec().map((v) => v.viec), ['tim', 'mang', 'cot']);
  assert.ok(g.aNgan('cot'), g.message);
  const tui = g.run!.player.hs!.cotTui!;
  assert.deepEqual([tui.length, tui[0].vi, tui[0].nam, tui[0].rieng], [1, 5, 100000, 'a_ngan']);
  assert.equal(g.run!.truyen!.aNganCot, 'ta');
  // Lấy rồi thì hết; bản thể vẫn mang đi được.
  assert.deepEqual(g.aNganViec().map((v) => v.viec), ['tim', 'mang']);
  assert.ok(g.aNgan('mang'), g.message);
  assert.ok(!coCanh(g.run!.player));
  assert.equal(lanhK(g.run!.player), 1);
  assert.ok(g.fuseBone(0), g.message);
  const p = g.run!.player;
  assert.equal(p.hs!.cot![5]?.rieng, 'a_ngan');
  assert.ok(coCanh(p), 'phi hành: bay được');
  assert.equal(lanhK(p), 2);
  assert.equal(flyRealm(p), Math.max(p.realm, 10));
  assert.deepEqual(boneKy(p.hs!.cot, new Set()).map((k) => [k.id, k.ten]), [['tich_huyet', 'Xuân Phong Hựu Sinh'], ['phu_van', 'Lam Ngân Phi Hành']]);
  // Chiêu trùng với hồn hoàn thì lùi sang chiêu khác, không trùng mã.
  const ky = boneKy(p.hs!.cot, new Set(['tich_huyet']));
  assert.equal(new Set(ky.map((k) => k.id)).size, 2);
  assert.ok(!ky.some((k) => k.id === 'tich_huyet'));
  assert.ok(playerUnit(g.run!).skills.includes('phu_van'));
});

test('hồn cốt A Ngân: tới 1009 người chơi chưa lấy thì Đường Hạo lấy cho Đường Tam, kể cả khi bản thể đã bị mang đi', () => {
  const g = gameAt('coc21');
  assert.ok(g.aNgan('tim'), g.message);
  assert.ok(g.aNgan('mang'), g.message);
  assert.ok(g.aNganViec().some((v) => v.viec === 'cot'), 'mang bản thể rồi vẫn lấy được hồn cốt');
  g.rest(9.5);
  assert.equal(g.run!.truyen!.aNganCot, 'duong_tam');
  g.run!.place = 'coc21';
  assert.ok(!g.aNganViec().some((v) => v.viec === 'cot'));
  // Bản lưu cũ: Đường Hạo đã mang bản thể đi từ trước khi có trường aNganCot.
  const cu = gameAt('coc21', (run) => { run.truyen!.aNganGap = true; run.truyen!.aNgan = 'bh'; run.truyen!.aNganBoi = 'duong_tam'; });
  assert.ok(!cu.aNganViec().some((v) => v.viec === 'cot'));
});

test('A Ngân như truyện: Đường Hạo mang đi 1009, Đường Tam gửi Băng Hỏa, hồi sinh sau ' + A_NGAN_HOI + ' năm', () => {
  const g = gameAt('kinh1');
  g.rest(9.5);
  assert.equal(g.run!.truyen!.aNgan, 'duong_tam');
  g.rest(5);
  assert.equal(g.run!.truyen!.aNgan, 'bh');
  g.rest(A_NGAN_HOI);
  assert.equal(g.run!.truyen!.aNgan, 'song');
  assert.equal(g.run!.npcs.a_ngan?.vh, 'lam_ngan_hoang');
});

test('người chơi đầu thai làm hồn thú hóa hình: không cha mẹ, khí huyết dày hơn, đồng loại khớp bảng hồn thú', () => {
  const loai = LOAI_HOA_HINH[0].id;
  const g = gameAt('rung22', undefined, { hoaHinh: loai });
  const p = g.run!.player;
  assert.equal(p.origin, 'hs:hoa_hinh');
  assert.equal(p.hs!.hoaHinh, 100000);
  assert.equal(p.hs!.vh, loai);
  const day = playerUnit(g.run!).maxHp;
  delete g.run!.player.hs!.hoaHinh;
  assert.ok(day > playerUnit(g.run!).maxHp);
  // Loài võ hồn của mod có trong bảng hồn thú (vd Kim Ngạc) thì đồng loại là loài ấy; không có thì ngoài rừng không có đồng loại.
  const v = LOAI_HOA_HINH.find((x) => HON_THU.some((t) => t.ten === x.ten))!;
  assert.ok(v, 'phải có ít nhất một loài khớp bảng hồn thú');
  assert.equal(dongLoai(gameAt('rung22', undefined, { hoaHinh: v.id }).run!), HON_THU.find((t) => t.ten === v.ten)!.id);
});

test('người chơi hóa hình đi săn: đồng loại không đánh', () => {
  // Đại Lực Kim Cương Hùng sống ở Tinh Đấu vòng giữa (rung29).
  const ten = 'Đại Lực Kim Cương Hùng', v = LOAI_HOA_HINH.find((x) => x.ten === ten)!;
  let gap = 0, lan = 0;
  for (let i = 0; i < 200 && gap < 1; i++) {
    const g = gameAt('rung29', (run) => { run.year = 1000.3; len(run, 40); }, { seed: `dl${i}`, hoaHinh: v.id });
    if (!g.hunt()) continue;
    lan++;
    const b = g.run!.battle;
    assert.ok(!b || !b.units.some((u) => u.side === 'dich' && u.name.startsWith(ten)), 'không được đánh đồng loại');
    if (g.outcome?.text.some((t) => t.includes('đồng loại'))) gap++;
  }
  assert.ok(lan > 0, 'không săn được lần nào');
  assert.ok(gap > 0, `${lan} lần săn không gặp đồng loại lần nào`);
});

test('người chơi hóa hình đứng cùng chỗ Phong Hào Võ Hồn Điện thì lộ; ăn Tương Tư Đoạn Trường Hồng thì không', () => {
  const mk = (tuong: boolean) => {
    const g = gameAt('kinh2', (run) => { if (tuong) run.player.hs!.tienThao = ['tt_tuong_tu_doan_truong_hong']; }, { hoaHinh: LOAI_HOA_HINH[0].id });
    g.rest(0.1);
    const ke = Object.values(g.run!.npcs).find((n) => n.alive && n.truyen && n.realm >= 10 && !n.an && !n.giau && ['cuc_dau_la', 'quy_dau_la', 'nguyet_quan', 'quy_mi'].includes(n.truyen));
    assert.ok(ke, 'phải có Phong Hào Võ Hồn Điện');
    ke.place = g.run!.place;
    g.rest(0.1);
    return g;
  };
  const lo = mk(false);
  assert.notEqual(lo.run!.player.hs!.lo, undefined);
  assert.equal(tin(lo, 'là hồn thú mười vạn năm hóa hình'), 1);
  assert.equal(mk(true).run!.player.hs!.lo, undefined);
});

test('người chơi hóa hình đã lộ: vào thành, kinh đô có thể bị Võ Hồn Điện truy sát', () => {
  const thanh = [...W.places.values()].find((p) => p.kind === 'thanh')!;
  const ke = W.next(thanh.id)[0].id;
  let gap = false;
  for (let i = 0; i < 40 && !gap; i++) {
    const g = gameAt(ke, (run) => {
      run.player.hs!.lo = 1000;
      run.map[thanh.id] = 'den';
      run.map[ke] = 'den';
    }, { seed: `ts${i}`, hoaHinh: LOAI_HOA_HINH[0].id });
    g.travel(thanh.id);
    if (g.run!.battle?.cause.by === 'truy_sat') gap = true;
  }
  assert.ok(gap, 'không bị chặn lần nào sau 40 lần');
});

test('người chơi hóa hình sắp chết: hiến tế cho người thân cùng chỗ, người nhận mạnh lên, kiếp kết thúc', () => {
  const g = gameAt('tong19', undefined, { hoaHinh: LOAI_HOA_HINH[0].id });
  g.rest(0.1);
  const tv = nv(g, 'tieu_vu');
  assert.equal(g.hienTeAi().length, 0, 'chưa sắp chết thì không hiến tế');
  tv.known = { year: 1000 } as typeof tv.known;
  tv.affinity = 90;
  tv.place = g.run!.place;
  g.run!.player.injury = 85;
  assert.ok(g.hienTeAi().some((n) => n.id === tv.id));
  assert.ok(g.hienTe(tv.id), g.message);
  assert.ok(g.run!.dead);
  assert.equal(nv(g, 'tieu_vu').capThem, 10);
  assert.ok(g.run!.flags.hien_te_kiep_sau);
});
