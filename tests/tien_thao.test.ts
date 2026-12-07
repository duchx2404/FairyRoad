// Thế giới hồn sư: tiên thảo ở Băng Hỏa Lưỡng Nghi Nhãn (vào mắt suối, hái, héo, ăn, công dụng, người trong truyện mất cơ duyên).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { playerUnit } from '../src/core/battle.ts';
import { Game } from '../src/core/game.ts';
import { absorbPlan } from '../src/core/hon_su.ts';
import type { Store } from '../src/core/save.ts';
import { hsPos, type RunState } from '../src/core/state.ts';
import { capAt, NV, nvId } from '../src/core/truyen.ts';
import { World, type WorldDef } from '../src/core/world.ts';
import { TIEN_THAO } from '../src/data/hon_su/tien_thao.ts';
import { traHeoNham } from '../src/core/tien_thao.ts';
import { ITEMS } from '../src/data/items.ts';
import { hsLevel, useRules } from '../src/data/realms.ts';

useRules('hon_su');
const W = new World(JSON.parse(readFileSync(new URL('../src/data/world_hon_su.json', import.meta.url), 'utf8')) as WorldDef);
class Mem implements Store {
  m = new Map<string, string>();
  getItem(k: string) { return this.m.get(k) ?? null; }
  setItem(k: string, v: string) { this.m.set(k, v); }
  removeItem(k: string) { this.m.delete(k); }
}
const BH = 'bicanh32';
const ring = (nam: number) => ({ loai: 'man_da_la_xa', ten: 'Mạn Đà La Xà', nam, huong: 'cuong_cong' as const });
/** Kiếp ở một nơi, cấp đặt sẵn (đủ hồn hoàn cho cấp ấy), đã giải độc cho Độc Cô Bác nếu vao. */
const gameAt = (place: string, o: { cap?: number; vao?: boolean; setup?: (run: RunState) => void } = {}): Game => {
  const g = new Game({ store: new Mem(), world: W, events: [], items: ITEMS });
  g.newRun({ seed: 'tien_thao', name: 'Thử', gender: 'nam' }, (run) => {
    run.place = place;
    const cap = o.cap ?? 35;
    Object.assign(run.player, hsPos(cap));
    run.player.hs!.rings = Array.from({ length: Math.min(9, Math.ceil(cap / 10) - 1) }, () => ring(500));
    if (o.vao ?? true) run.flags['giai_doc:doc_co_bac'] = 1000;
    o.setup?.(run);
  });
  return g;
};
const lv = (g: Game) => hsLevel(g.run!.player.realm, g.run!.player.stage);

test('vào mắt suối: Độc Cô Bác canh, phải giải độc cho ông; đủ 13 cây; mỗi cây hái một lần', () => {
  const chua = gameAt(BH, { vao: false });
  assert.match(chua.bangHoaInfo()?.block ?? '', /Độc Cô Bác/);
  // Đánh thắng ông cũng được vào (user 2026-12-07): cờ thắng luận bàn, hoặc dòng nhật ký "Thắng Độc Cô Bác." của bản lưu cũ.
  const thang = gameAt(BH, { vao: false, setup: (run) => { run.flags['thang_luan:nv.doc_co_bac'] = 1001; } });
  assert.equal(thang.bangHoaInfo()?.block, undefined);
  const cu = gameAt(BH, { vao: false });
  cu.run!.log.push({ year: cu.run!.year, text: `Thắng ${cu.run!.npcs['nv.doc_co_bac'].name}.`, tone: 'good' });
  assert.equal(cu.bangHoaInfo()?.block, undefined);
  const g = gameAt(BH);
  assert.equal(g.bangHoaInfo()?.block, undefined);
  assert.equal(g.bangHoaInfo()?.cay.length, TIEN_THAO.length);
  assert.ok(g.haiTienThao('ky_nhung_thong_thien_cuc'), g.message);
  assert.equal(g.run!.player.bag.tt_ky_nhung_thong_thien_cuc, 1);
  assert.equal(g.run!.player.injury, 20, 'hoa độc vòng ngoài khi U Hương còn trên cây');
  assert.ok(!g.bangHoaInfo()!.cay.includes('ky_nhung_thong_thien_cuc'));
  assert.ok(!g.haiTienThao('ky_nhung_thong_thien_cuc'));
});

test('ăn Kỳ Nhung Thông Thiên Cúc: +6 cấp, giảm 20% sát thương nhận vào, cường công mạnh thêm', () => {
  const g = gameAt(BH, { cap: 33 });
  const truoc = playerUnit(g.run!);
  assert.ok(g.haiTienThao('ky_nhung_thong_thien_cuc'));
  assert.ok(g.useItem('tt_ky_nhung_thong_thien_cuc'), g.message);
  assert.equal(lv(g), 39);
  const sau = playerUnit(g.run!);
  assert.equal(sau.giam, 0.2);
  const k = sau.skills.find((s) => s !== truoc.skills[0] && truoc.power?.[s]);
  if (k) assert.ok(sau.power![k] > truoc.power![k], 'hồn kỹ cường công mạnh hơn');
});

test('Mặc Ngọc Thần Trúc: võ hồn song sinh hệ trúc cũng tiến hóa; bản lưu đã ăn mà chưa tiến hóa thì tự bù', () => {
  const g = gameAt(BH, { cap: 33, setup: (run) => { run.player.hs!.vh = 'luc_duc_thien_su'; run.player.hs!.vh2 = 'co_truc'; run.player.hs!.rings2 = []; } });
  assert.ok(g.haiTienThao('mac_ngoc_than_truc'), g.message);
  assert.ok(g.useItem('tt_mac_ngoc_than_truc'), g.message);
  assert.deepEqual([g.run!.player.hs!.vh, g.run!.player.hs!.vh2], ['luc_duc_thien_su', 'mac_ngoc_than_truc']);
  assert.ok(g.outcome!.text.some((t) => /Cô Trúc hóa thành Mặc Ngọc Thần Trúc/.test(t)), g.outcome!.text.join(' | '));
  // Bản lưu cũ: đã ăn, song sinh vẫn Cô Trúc; thời gian trôi thì tiến hóa bù.
  const cu = gameAt(BH, { cap: 33, setup: (run) => { run.player.hs!.vh = 'luc_duc_thien_su'; run.player.hs!.vh2 = 'co_truc'; run.player.hs!.tienThao = ['mac_ngoc_than_truc']; } });
  cu.rest(1 / 12);
  assert.equal(cu.run!.player.hs!.vh2, 'mac_ngoc_than_truc');
  assert.ok(cu.run!.log.some((l) => /Cô Trúc hóa thành Mặc Ngọc Thần Trúc/.test(l.text)));
});

test('hái xong ngay; còn ở mắt suối thì không héo; bản lưu có cây héo nhầm lúc còn đang hái thì nhặt lại', () => {
  const g = gameAt(BH);
  const y0 = g.run!.year;
  for (const t of TIEN_THAO) assert.ok(g.haiTienThao(t.id), g.message);
  assert.equal(g.run!.year, y0, 'hái không mất thời gian');
  g.rest(1);
  assert.ok(TIEN_THAO.every((t) => (g.run!.player.bag[`tt_${t.id}`] ?? 0) === 1), 'còn ở mắt suối một năm vẫn tươi');
  // Bản lưu cũ: hái mỗi lần một tháng, Bát Giác héo khi đang hái cây thứ bảy; Tương Tư héo một tháng sau lần hái cuối.
  const cu = gameAt(BH);
  const run = cu.run!, y = run.year, ten = (id: string) => TIEN_THAO.find((t) => t.id === id)!.ten;
  TIEN_THAO.slice(0, 12).forEach((t, i) => { run.flags[`tt_hai:${t.id}`] = y + i / 12; run.log.push({ year: y + i / 12, text: `Hái ${t.ten} ở Băng Hỏa Lưỡng Nghi Nhãn.`, tone: 'good' }); });
  run.log.push({ year: y + 6 / 12, text: `${ten('bat_giac_huyen_bang_thao')} để lâu ngoài Băng Hỏa Lưỡng Nghi Nhãn, héo mất.`, tone: 'bad' });
  run.log.push({ year: y + 12 / 12, text: `${ten('tuong_tu_doan_truong_hong')} để lâu ngoài Băng Hỏa Lưỡng Nghi Nhãn, héo mất.`, tone: 'bad' });
  run.log.push({ year: y + 30 / 12, text: `${ten('ke_quan_phuong_hoang_quy')} để lâu ngoài Băng Hỏa Lưỡng Nghi Nhãn, héo mất.`, tone: 'bad' });
  traHeoNham(run);
  assert.deepEqual(['bat_giac_huyen_bang_thao', 'tuong_tu_doan_truong_hong', 'ke_quan_phuong_hoang_quy'].map((id) => run.player.bag[`tt_${id}`] ?? 0), [1, 1, 0], 'héo quá nửa năm sau khi rời mắt suối thì là héo thật');
  traHeoNham(run);
  assert.equal(run.log.filter((l) => /héo nhầm/.test(l.text)).length, 2, 'chỉ trả một lần');
});

test('cấp cộng gặp bình cảnh thì dừng, phần dư cộng tiếp khi qua bình cảnh', () => {
  const g = gameAt(BH, { cap: 37 });
  assert.ok(g.haiTienThao('vong_xuyen_thu_thuy_lo'));
  g.run!.player.progress = 0; // lúc hái hồn lực cũng tăng chút ít (tu ngoài); đưa về đúng cấp 37 để đo phần dư
  assert.ok(g.useItem('tt_vong_xuyen_thu_thuy_lo'));
  assert.equal(lv(g), 40);
  assert.equal(g.run!.player.hs!.du, 2, 'cấp 37 + 6: dừng ở 40 (đầy bình cảnh), dư 2');
  g.run!.vong = ring(1500);
  assert.ok(g.absorb(true), g.message);
  assert.ok(lv(g) >= 43, `cấp ${lv(g)}`);
  assert.equal(g.run!.player.hs!.du, 0);
});

test('cặp băng hỏa: ăn lẻ thì trọng thương mất cây; ăn đủ cặp tại mắt suối thì +10 cấp, khí huyết, chịu hồn hoàn cao hơn một bậc', () => {
  const g = gameAt(BH, { cap: 25 });
  assert.ok(g.haiTienThao('bat_giac_huyen_bang_thao'));
  g.run!.player.injury = 0;
  assert.ok(g.useItem('tt_bat_giac_huyen_bang_thao'));
  assert.equal(g.run!.player.injury, 70);
  assert.equal(g.run!.player.bag.tt_bat_giac_huyen_bang_thao, 0);
  const g2 = gameAt(BH, { cap: 25 });
  const hp = playerUnit(g2.run!).maxHp;
  assert.ok(g2.haiTienThao('bat_giac_huyen_bang_thao'));
  assert.ok(g2.haiTienThao('liet_hoa_hanh_kieu_so'));
  g2.run!.player.injury = 0;
  const truoc = absorbPlan(g2.run!, ring(1000)).limit;
  assert.ok(g2.useItem('tt_liet_hoa_hanh_kieu_so'), g2.message);
  assert.equal(lv(g2), 30);
  assert.ok(playerUnit(g2.run!).maxHp > hp * 1.25);
  assert.deepEqual(playerUnit(g2.run!).mien, ['cham', 'thieu']);
  assert.ok(absorbPlan(g2.run!, ring(1000)).limit > truoc);
});

test('héo: không có Trữ Vật Hồn Đạo Khí thì nửa năm là héo; có thì giữ được', () => {
  const g = gameAt(BH);
  assert.ok(g.haiTienThao('bat_bien_tien_lan'));
  // Nửa năm tính từ lúc rời mắt suối.
  g.run!.place = W.next(BH)[0].id;
  g.rest(0.4);
  assert.equal(g.run!.player.bag.tt_bat_bien_tien_lan, 1);
  g.rest(0.2);
  assert.equal(g.run!.player.bag.tt_bat_bien_tien_lan, 0);
  const g2 = gameAt(BH, { setup: (run) => { run.flags.tru_vat = true; } });
  assert.ok(g2.haiTienThao('bat_bien_tien_lan'));
  g2.rest(2);
  assert.equal(g2.run!.player.bag.tt_bat_bien_tien_lan, 1);
});

test('người trong truyện hái năm 1007,5; cây người chơi lấy trước thì họ mất cơ duyên (Đái Mộc Bạch trừ cấp, Đại Sư kẹt 29)', () => {
  const g = gameAt(BH);
  assert.ok(g.haiTienThao('ky_nhung_thong_thien_cuc'));
  assert.ok(g.haiTienThao('cuu_pham_tu_chi'));
  g.run!.place = 'kinh1';
  g.rest(8);
  const lay = g.run!.truyen!.ttLay!;
  assert.ok(lay.includes('ke_quan_phuong_hoang_quy'));
  assert.ok(!lay.includes('ky_nhung_thong_thien_cuc'));
  const dmb = g.run!.npcs[nvId('dai_moc_bach')];
  assert.equal(hsLevel(dmb.realm, dmb.stage), Math.floor(capAt(NV.get('dai_moc_bach')!, g.run!.year)) - 6);
  g.rest(10); // 1018
  const ds = g.run!.npcs[nvId('dai_su')];
  assert.equal(hsLevel(ds.realm, ds.stage), 29);
  // Mắt suối chỉ còn cây người trong truyện không lấy.
  g.run!.place = BH;
  g.rest(0.01);
  assert.deepEqual(g.bangHoaInfo()?.cay, ['mac_ngoc_than_truc']);
});

test('Cửu Phẩm Tử Chi với võ hồn phổ thông: tiến hai phẩm, qua bình cảnh không cần hồn hoàn', () => {
  const g = gameAt(BH, { cap: 20, setup: (run) => { run.player.hs!.vh = 'cuoc_go'; run.player.hs!.tt = 3; } });
  assert.ok(g.haiTienThao('cuu_pham_tu_chi'));
  assert.equal(g.run!.player.bag.tt_la_cuu_pham, 1);
  assert.ok(g.useItem('tt_cuu_pham_tu_chi'), g.message);
  assert.equal(g.run!.player.hs!.tt, 7);
  assert.equal(g.run!.player.hs!.rings.length, 1);
  assert.ok(lv(g) >= 21, `qua bình cảnh cấp 20 không cần hồn hoàn: cấp ${lv(g)}`);
  assert.ok(g.useItem('tt_la_cuu_pham'));
  assert.equal(g.run!.player.injury, 0);
});

test('Tương Tư Đoạn Trường Hồng tự ăn: giữ hồn một lần', () => {
  const g = gameAt(BH, { cap: 40 }); // đứng ở bình cảnh để hấp thu được
  assert.ok(g.haiTienThao('tuong_tu_doan_truong_hong'));
  assert.ok(g.useItem('tt_tuong_tu_doan_truong_hong'), g.message);
  assert.ok(g.run!.player.hs!.giuHon);
  g.run!.vong = ring(900000); // vượt xa giới hạn: dễ bạo thể
  for (let i = 0; i < 30 && !g.run!.dead && g.run!.player.hs!.giuHon; i++) {
    g.run!.vong = ring(900000);
    g.absorb(true);
  }
  assert.ok(!g.run!.dead, 'lần chết đầu được giữ hồn');
  assert.ok(!g.run!.player.hs!.giuHon);
});

test('Tuyết Sắc Thiên Nga Vẫn: không ăn được; ném xuống huyết trì thì Sát Lục Chi Đô sụp, mốc Địa Ngục Lộ không còn', () => {
  const g = gameAt(BH);
  assert.ok(g.haiTienThao('tuyet_sac_thien_nga_van'));
  assert.ok(!g.useItem('tt_tuyet_sac_thien_nga_van'));
  assert.match(g.message ?? '', /Cực độc/);
  g.run!.place = 'bicanh27';
  g.rest(0.01);
  assert.equal(g.nemHuyetTriBlock(), undefined);
  assert.ok(g.nemHuyetTri(), g.message);
  assert.ok(g.run!.flags.sat_luc_huy);
  g.rest(14);
  assert.equal(g.run!.log.filter((l) => l.text.includes('Địa Ngục Lộ')).length, 0);
});
