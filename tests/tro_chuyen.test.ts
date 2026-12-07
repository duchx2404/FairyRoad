// Trò chuyện với NPC (tro_chuyen.ts) và hình anime người chơi, Tiểu Vũ (truyen.ts hinhTa, hinhNv), 2026-12-07.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { Game } from '../src/core/game.ts';
import type { Store } from '../src/core/save.ts';
import { createRun, type NpcState, type RunState } from '../src/core/state.ts';
import { A_NGAN, GIU_CAU, heThong, heThongNv, honANgan, lenhTroChuyen, locCuChi, TRAN_NAM, troChuyenBlock } from '../src/core/tro_chuyen.ts';
import { boHinhTa, hinhNv, hinhTa, nvId } from '../src/core/truyen.ts';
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
const quen = (run: RunState, n: NpcState) => { n.known = { year: run.year, realm: n.realm, stage: n.stage, place: n.place, dead: false, via: 'gap' }; };
/** Kiếp mới, đứng cạnh Tiểu Vũ (đã quen hoặc chưa). */
const canhTieuVu = (daQuen = true): Game => {
  const g = new Game({ store: new Mem(), world: W, events: [], items: ITEMS });
  g.newRun({ seed: 'tc1', name: 'Thử', gender: 'nam' }, (run) => {
    const n = run.npcs[nvId('tieu_vu')];
    run.place = n.place;
    if (daQuen) quen(run, n);
  });
  return g;
};
const TV = nvId('tieu_vu');

test('trò chuyện: phải quen và ở cùng chỗ', () => {
  const g = canhTieuVu(false);
  assert.match(troChuyenBlock(g.run!, TV)!, /Chưa quen/);
  const g2 = canhTieuVu();
  assert.equal(troChuyenBlock(g2.run!, TV), undefined);
  g2.run!.npcs[TV].place = 'khong_phai_day';
  assert.match(troChuyenBlock(g2.run!, TV)!, /không ở đây/);
});

test('trò chuyện: hảo cảm mỗi câu kẹp -10..+3, cả năm không quá +6; lịch sử giữ có hạn', () => {
  const g = canhTieuVu(), goc = g.run!.npcs[TV].affinity;
  assert.equal(g.troChuyen(TV, 'Chào muội', { loi: 'Chào ca!', haoCam: 50 }), 3);
  assert.equal(g.troChuyen(TV, 'Muội ăn cà rốt không?', { loi: 'Có chứ!', cu: 'Mắt nàng sáng lên.', haoCam: 3 }), 3);
  assert.equal(g.troChuyen(TV, 'Thêm nữa nhé', { loi: 'Ừ.', haoCam: 3 }), 0, 'đủ trần năm');
  assert.equal(g.run!.npcs[TV].affinity, goc + TRAN_NAM);
  assert.equal(g.troChuyen(TV, 'Đồ thỏ ngốc', { loi: 'Hừ!', haoCam: -99 }), -10);
  const ds = g.run!.troChuyen![TV];
  assert.equal(ds.length, 8);
  assert.deepEqual(ds[3], { ai: 'nv', loi: 'Có chứ!', cu: 'Mắt nàng sáng lên.', nam: g.run!.year });
  for (let i = 0; i < 20; i++) g.troChuyen(TV, `câu ${i}`, { loi: 'ừ', haoCam: 0 });
  assert.equal(g.run!.troChuyen![TV].length, GIU_CAU);
  // Sang năm mới lại được cộng.
  g.run!.year += 1;
  assert.equal(g.troChuyen(TV, 'Năm mới vui vẻ', { loi: 'Ca cũng vậy!', haoCam: 2 }), 2);
});

test('trò chuyện: lời rỗng hoặc chưa quen thì không ghi', () => {
  const g = canhTieuVu(false);
  assert.equal(g.troChuyen(TV, 'Chào', { loi: 'Chào', haoCam: 1 }), undefined);
  assert.equal(g.run!.troChuyen, undefined);
  const g2 = canhTieuVu();
  assert.equal(g2.troChuyen(TV, '   ', { loi: 'Chào', haoCam: 1 }), undefined);
});

test('hồ sơ đóng vai: tính cách nguyên tác, điều giữ kín, luật xưng hô', () => {
  const g = canhTieuVu(), run = g.run!;
  const s = heThongNv(run, W, run.npcs[TV]);
  assert.match(s, /Tiểu Vũ/);
  assert.match(s, /nhu cốt thố mười vạn năm/);
  assert.match(s, /ĐIỀU GIỮ KÍN/);
  assert.match(s, /không dùng "mình", "tớ", "cậu"/);
  assert.match(s, /ĐỜI MÌNH[^\n]*Tinh Đấu Đại Sâm Lâm/);
  // Năm 1000 nàng còn đang đi đường, không nhà; chỗ đang đứng không phải quê (user 2026-12-07).
  assert.match(s, /không có nhà, không có người thân/);
  assert.match(s, /không phải quê nhà/);
  // Lời kể cử chỉ lộ "tai thỏ" thì bỏ vế ấy.
  assert.equal(locCuChi(run, TV, 'Tiểu Vũ nghiêng đầu, đôi tai thỏ trên đầu khẽ động đậy.'), 'Tiểu Vũ nghiêng đầu.');
  // Chuyện trong game đã qua có mình dự: sang năm 1001, Tiểu Vũ biết chuyện ở Nặc Đinh với Đường Tam.
  run.year = 1001.5;
  run.truyen!.tin.push('nac_dinh');
  assert.match(heThongNv(run, W, run.npcs[TV]), /CHUYỆN ĐÃ QUA/);
  // Đường Hạo đang giấu thân phận: hồ sơ nói vỏ bọc người ngoài thấy.
  const dh = run.npcs[nvId('duong_hao')];
  if (dh?.giau) assert.match(heThongNv(run, W, dh), /Phải giữ đúng vỏ bọc/);
});

test('lệnh gõ trò chuyện: tìm đúng người đã quen, tách lời muốn nói', () => {
  const g = canhTieuVu(), run = g.run!;
  assert.deepEqual(lenhTroChuyen(run, 'Trò chuyện với Tiểu Vũ: muội đi đâu đấy?'), { id: TV, ten: 'Tiểu Vũ', loi: 'muội đi đâu đấy?' });
  assert.equal(lenhTroChuyen(run, 'noi chuyen voi tieu vu')!.id, TV);
  assert.equal(lenhTroChuyen(run, 'Nói chuyện với Người Lạ')!.id, '');
  assert.equal(lenhTroChuyen(run, 'Đi đến Nặc Đinh Thành'), undefined);
});

test('hồn A Ngân: tìm thấy sau thác thì nói chuyện được bằng thần niệm; mang theo thì ở đâu cũng nói được; không đổi hảo cảm', () => {
  const g = new Game({ store: new Mem(), world: W, events: [], items: ITEMS });
  g.newRun({ seed: 'an1', name: 'Thử', gender: 'nam' }, (run) => { run.place = 'coc21'; });
  assert.match(troChuyenBlock(g.run!, A_NGAN)!, /Không cảm nhận/, 'chưa tìm thấy');
  assert.ok(g.aNgan('tim'));
  g.outcome = undefined;
  assert.equal(honANgan(g.run!), 'hang');
  assert.equal(troChuyenBlock(g.run!, A_NGAN), undefined);
  const s = heThong(g.run!, W, A_NGAN)!;
  assert.match(s, /thần niệm/);
  assert.match(s, /Đường Hạo/); // trong phần giữ kín
  // Biết đời mình: Đường Hạo trồng bản thể nàng trong hang sau thác (user 2026-12-07).
  assert.match(s, /ĐỜI MÌNH[^\n]*trồng vào hang đá khô sau màn thác nước/);
  // Biết người chơi đã nghe gì: lời tự giới thiệu lúc tìm thấy; điều chưa kể mà họ nói ra thì phải bất ngờ.
  assert.match(s, /NGƯỜI CHƠI ĐÃ BIẾT GÌ[\s\S]*Ta là A Ngân, Lam Ngân Hoàng[\s\S]*bất ngờ, cảnh giác/);
  assert.equal(lenhTroChuyen(g.run!, 'Trò chuyện với A Ngân: nàng là ai?')!.id, A_NGAN);
  assert.equal(g.troChuyen(A_NGAN, 'Nàng là ai?', { loi: 'Ta là A Ngân.', haoCam: 3 }), 0);
  assert.equal(g.run!.troChuyen![A_NGAN].length, 2);
  // Rời thác mà không mang theo: không nói được.
  g.run!.place = 'thon20';
  assert.ok(troChuyenBlock(g.run!, A_NGAN));
  // Mang bản thể theo: đi đâu cũng nói được.
  g.run!.place = 'coc21';
  assert.ok(g.aNgan('mang'));
  g.run!.place = 'thon20';
  assert.equal(honANgan(g.run!), 'theo');
  assert.equal(troChuyenBlock(g.run!, A_NGAN), undefined);
});

test('hình anime: Tiểu Vũ và người chơi đổi giai đoạn theo tuổi; chọn mẫu ở hộp tạo kiếp, đổi được trong game', () => {
  const run = createRun({ seed: 'h1', name: 'A', gender: 'nam', nho: true, hinhBo: 'pc_nam2' }, W);
  assert.equal(run.player.hinhBo, 'pc_nam2');
  assert.equal(hinhTa(run.player, run.year), 'pc_nam2_g1');
  assert.equal(hinhTa(run.player, run.player.born + 12), 'pc_nam2_g2');
  // Mẫu sai giới hoặc không có thì bỏ.
  assert.equal(createRun({ seed: 'h1', name: 'A', gender: 'nu', nho: true, hinhBo: 'pc_nam2' }, W).player.hinhBo, undefined);
  assert.deepEqual(boHinhTa('nam'), ['pc_nam1', 'pc_nam2', 'pc_nam3', 'pc_nam4']);
  const g = canhTieuVu(), tv = g.run!.npcs[TV];
  assert.equal(hinhNv(tv, tv.born + 6), 'tieu_vu_g1');
  assert.equal(hinhNv(tv, tv.born + 14), 'tieu_vu_g2');
  assert.ok(g.doiHinh('pc_nam3'));
  assert.equal(g.run!.player.hinhBo, 'pc_nam3');
  assert.ok(!g.doiHinh('khong_co'));
  assert.ok(g.doiHinh(''));
  assert.equal(g.run!.player.hinhBo, undefined);
});
