// Thế giới hồn sư, đợt H5c: học viện (thiết kế docs/THE_GIOI_HON_SU.md mục 0.5).
// User chốt 2026-12-06: đang học thì nhờ thầy đưa đi săn đúng hồn hoàn mình muốn, không vượt quá sức thầy.
// Chiến đội: lúc đầu là top 7 tự thành đội; user đổi (2026-12-06): vào học viện thì TÙY Ý CHỌN bạn học làm đồng đội,
// chiến đội tự chọn đủ 7 người thì dự Đại tái (thay luật top 7); đồng đội đi theo người chơi kể cả khi ra trường.
// Số liệu (tuổi, cấp, học phí, tốc tu, hạn vắng, sức học viên, chu kỳ Đại tái) là đề xuất, đo lại bằng bot.
import { honThuUnits, humanFoes, npcUnit, startBattle } from './battle.ts';
import { meet } from './npc.ts';
import { doiTruyen, loTraoGiai, lopTruyen, moiTruyenBlock, nvId, taGiu } from './truyen.ts';
import { diNhanh } from './cho.ts';
import { flyRealm, markNamed, namedGap, tenConGap } from './hon_cot.ts';
import { discover } from './travel.ts';
import type { BattleEnd, Unit } from './battle-types.ts';
import { passTime } from './cultivation.ts';
import { fitCap, gioiHan, realmToNam } from './hon_su.ts';
import { keyed } from './rng.ts';
import { addLog, age, hsPos, PlayerError, type Ctx, type NpcState, type RunState } from './state.ts';
import { travelYears, type FactionDef, type Route, type World } from './world.ts';
import { HON_THU, HON_THU_CO_TEN } from '../data/hon_su/hon_thu.ts';
import type { HonThuCoTen, HonThuDef, Huong } from '../data/hon_su/kieu.ts';
import { hsLevel } from '../data/realms.ts';
import type { Cot } from './hon_cot.ts';

/** Bậc học: 1 sơ cấp, 2 trung cấp, 3 cao cấp. */
export type BacHoc = 1 | 2 | 3;
export const TEN_BAC = ['', 'sơ cấp', 'trung cấp', 'cao cấp'] as const;

/** Học viện cao cấp (theo truyện). Nặc Đinh chỉ dạy sơ cấp; học viện nhỏ khác dạy cả sơ cấp lẫn trung cấp. */
const CAO_CAP = ['Sử Lai Khắc Học Viện', 'Thiên Đấu Hoàng Gia Học Viện', 'Tinh La Hoàng Gia Học Viện', 'Nhật Nguyệt Hoàng Gia Hồn Đạo Sư Học Viện',
  'Lam Bá Học Viện', 'Thần Phong Học Viện', 'Sí Hỏa Học Viện', 'Thiên Thủy Học Viện', 'Lôi Đình Học Viện'];
/** Học viện hoàng gia: chỉ nhận con nhà gia tộc, hoặc người đủ thiên tài (cấp cao hơn hẳn). */
const HOANG_GIA = ['Thiên Đấu Hoàng Gia Học Viện', 'Tinh La Hoàng Gia Học Viện'];
const SU_LAI_KHAC = 'Sử Lai Khắc Học Viện';

export interface HocVienDef {
  fac: FactionDef;
  place: string;
  /** Bậc thấp nhất và cao nhất học viện dạy. */
  tu: BacHoc;
  den: BacHoc;
}
export function hocVienAt(world: World, place: string): HocVienDef | undefined {
  const fac = (world.def.factions ?? []).find((f) => f.kind === 'tong' && f.seat === place && f.name.includes('Học Viện'));
  if (!fac) return undefined;
  if (CAO_CAP.includes(fac.name)) return { fac, place, tu: 3, den: 3 };
  if (fac.name.includes('Sơ Cấp')) return { fac, place, tu: 1, den: 1 };
  return { fac, place, tu: 1, den: 2 };
}

/** Đang theo học. */
export interface HocVienState {
  place: string;
  bac: BacHoc;
  /** Năm vào học, năm cuối còn có mặt ở học viện. */
  vao: number;
  seen: number;
  /** Số năm học phí / học bổng đã tính. */
  nam: number;
  /** Công độc sinh: làm việc trong trường thay học phí, tu chậm hơn người học phí. */
  cong?: boolean;
  /** Đại tái đã dự: năm → vòng đã qua (5 = vô địch); done = đã xong. */
  daiTai?: { nam: number; vong: number; done?: boolean };
}

/** Tuổi được vào [từ, tới), cấp hồn lực tối thiểu, tuổi ra trường. */
export const TUOI_VAO: Record<BacHoc, [number, number]> = { 1: [6, 12], 2: [12, 16], 3: [10, 17] };
export const CAP_VAO: Record<BacHoc, number> = { 1: 1, 2: 20, 3: 25 };
export const TUOI_RA: Record<BacHoc, number> = { 1: 12, 2: 16, 3: 20 };
/** Sử Lai Khắc: dưới 13 tuổi, từ cấp 25. Hoàng gia: người ngoài gia tộc phải từ cấp 30. */
const SLK_TUOI = 13;
const HG_THIEN_TAI = 30;
/** Học phí (kim hồn tệ mỗi năm, đóng đầu năm); cao cấp có học bổng thay học phí. */
export const HOC_PHI: Record<BacHoc, number> = { 1: 10, 2: 20, 3: 0 };
export const HOC_BONG: Record<BacHoc, number> = { 1: 0, 2: 0, 3: 12 };
/** Tốc tu khi đang ở học viện; công độc sinh chỉ được nửa phần thêm. Sử Lai Khắc riêng. */
const TOC: Record<BacHoc, number> = { 1: 1.1, 2: 1.15, 3: 1.25 };
const TOC_SLK = 1.3;
// User chốt 2026-12-06: vắng trường bao lâu cũng KHÔNG bị xoá tên (trước đây quá 1 năm thì xoá). Ở trường mới được tu nhanh và nhờ thầy.
export const VAO_TIME = 1 / 12;

export const hocVien = (run: RunState): HocVienState | undefined => run.hv;

/** Bậc mà người chơi sẽ vào ở học viện này (theo tuổi và cấp); không vào được thì undefined. */
function bacVao(run: RunState, d: HocVienDef): BacHoc | undefined {
  const a = age(run), lv = hsLevel(run.player.realm, run.player.stage);
  for (let b = d.den; b >= d.tu; b--) {
    const bac = b as BacHoc, [lo, hi] = TUOI_VAO[bac];
    if (a >= lo && a < hi && lv >= CAP_VAO[bac]) return bac;
  }
  return undefined;
}

export interface NhapHoc { d: HocVienDef; bac?: BacHoc; phi: number; block?: string; congBlock?: string }
/** Xem điều kiện nhập học ở chỗ đang đứng. */
export function nhapHocInfo(run: RunState, world: World): NhapHoc | undefined {
  const d = hocVienAt(world, run.place), p = run.player;
  if (!d || run.hv?.place === run.place) return undefined;
  const bac = bacVao(run, d), phi = bac ? HOC_PHI[bac] : 0, a = age(run), lv = hsLevel(p.realm, p.stage);
  const tuoi = `${TUOI_VAO[d.tu][0]} tới ${TUOI_VAO[d.den][1] - 1} tuổi`;
  let block: string | undefined;
  if (run.dead) block = 'Kiếp này đã hết.';
  else if (run.active || run.battle) block = 'Đang có việc dở.';
  else if (!p.hs || (p.realm === 0 && p.progress <= 0)) block = 'Học viện chỉ nhận hồn sư.';
  else if (run.hv) block = `Ngươi đang học ở ${world.place(run.hv.place).name}, phải xin thôi học trước.`;
  else if (!bac) block = `Học viện này nhận ${tuoi}, cấp tối thiểu ${CAP_VAO[d.tu]}${d.den > d.tu ? ` (trung cấp từ cấp ${CAP_VAO[d.den]})` : ''}; ngươi ${Math.floor(a)} tuổi, cấp ${lv}.`;
  else if (d.fac.name === SU_LAI_KHAC && a >= SLK_TUOI) block = `Sử Lai Khắc chỉ nhận người dưới ${SLK_TUOI} tuổi.`;
  // Kiếp hồn sư lưu xuất thân dạng "hs:chi_thu", "hs:dich_he".
  else if (HOANG_GIA.includes(d.fac.name) && !['chi_thu', 'dich_he'].includes(p.origin.replace(/^hs:/, '')) && lv < HG_THIEN_TAI)
    block = `Học viện hoàng gia chỉ nhận con nhà gia tộc, người ngoài phải là thiên tài (từ cấp ${HG_THIEN_TAI}).`;
  else if (p.stones < phi) block = `Học phí ${phi} kim hồn tệ một năm, ngươi không đủ.`;
  const congBlock = block && !block.startsWith('Học phí') ? block : bac !== 1 ? 'Chỉ học viện sơ cấp nhận công độc sinh.' : undefined;
  return { d, ...(bac && { bac }), phi, ...(block && { block }), ...(congBlock && { congBlock }) };
}

export function nhapHoc(ctx: Ctx, cong: boolean): void {
  const { run, world } = ctx, info = nhapHocInfo(run, world);
  if (!info) throw new PlayerError('Nơi này không có học viện cho ngươi.');
  const why = cong ? info.congBlock : info.block;
  if (why) throw new PlayerError(why);
  const bac = info.bac!;
  passTime(ctx, VAO_TIME);
  if (run.dead) return;
  if (!cong) run.player.stones -= HOC_PHI[bac];
  run.player.stones += HOC_BONG[bac];
  run.hv = { place: run.place, bac, vao: run.year, seen: run.year, nam: 1, ...(cong && { cong: true }) };
  // Cờ cho các sự kiện đã viết (lô 1, lô 3).
  run.flags[['', 'hoc_vien', 'hoc_vien_trung', 'hoc_vien_cao'][bac]] = true;
  if (cong) run.flags.cong_doc = true;
  const ten = info.d.fac.name;
  ctx.outcome = { title: 'Nhập học', choice: ten, result: 'success', text: [cong
    ? `Ngươi vào ${ten} làm công độc sinh: ban ngày làm việc trong trường, không phải đóng học phí.`
    : `Ngươi vào ${ten}, học ${TEN_BAC[bac]}.${HOC_PHI[bac] ? ` Học phí ${HOC_PHI[bac]} kim hồn tệ một năm.` : ''}${HOC_BONG[bac] ? ` Học viện cấp học bổng ${HOC_BONG[bac]} kim hồn tệ một năm.` : ''}`,
    'Ở trường thì tu luyện nhanh hơn và nhờ thầy đưa đi săn hồn hoàn được. Đi xa bao lâu cũng vẫn giữ tên trong sổ học viên.'], changes: [], items: [] };
  addLog(ctx, `Vào học ${ten} (${TEN_BAC[bac]}${cong ? ', công độc sinh' : ''}).`, 'mark');
}

// ---------- Thư tiến cử đi học sơ cấp ----------
// User 2026-12-07: thức tỉnh ở thôn nhỏ thì phải có chuyện đi học sơ cấp (vd Thánh Hồn Thôn: làm công độc sinh ở Nặc Đinh,
// như Đường Tam). Chấp sự làm lễ thức tỉnh để lại thư tiến cử vào học viện sơ cấp gần nhất; đi đường có người dẫn,
// không gặp chuyện giữa đường. Từ chối thì thôi; quá tuổi sơ cấp, đã vào học, rời thôn thì không còn.

export interface DiHoc {
  d: HocVienDef;
  route: Route;
  years: number;
  /** Chấp sự làm lễ thức tỉnh (Thánh Hồn Thôn năm 1000: Tố Vân Đào). */
  chapSu?: string;
  phi: number;
  block?: string;
  congBlock?: string;
}
/** Thư tiến cử ở thôn quê nhà, sau lễ thức tỉnh; undefined nếu không có. */
export function diHocInfo(run: RunState, world: World): DiHoc | undefined {
  const p = run.player;
  if (!p.hs || run.hv || run.place !== run.home || world.place(run.home).kind !== 'thon') return undefined;
  if (run.flags.di_hoc_khong || run.flags.hoc_vien || run.flags.tot_nghiep_1 || age(run) >= TUOI_VAO[1][1]) return undefined;
  // Không có chút hồn lực nào thì chấp sự không tiến cử (học viện chỉ nhận hồn sư).
  if (p.realm === 0 && p.progress <= 0) return undefined;
  const best = world.def.places.map((x) => hocVienAt(world, x.id)).filter((d): d is HocVienDef => !!d && d.tu === 1)
    .map((d) => ({ d, route: world.route(run.place, d.place, 99, () => true) })).filter((x): x is { d: HocVienDef; route: Route } => !!x.route)
    .sort((a, b) => a.route.len - b.route.len)[0];
  if (!best) return undefined;
  // Điều kiện nhập học tính như khi đã đứng ở học viện.
  const vao = nhapHocInfo({ ...run, place: best.d.place }, world);
  if (!vao) return undefined;
  const tvd = run.npcs[nvId('to_van_dao')];
  const chapSu = tvd?.alive && run.year < 1000.25 && world.place(run.home).name === 'Thánh Hồn Thôn' ? tvd.name : undefined;
  return {
    d: best.d, route: best.route, years: travelYears(best.route.len, flyRealm(p)) / diNhanh(p), phi: vao.phi,
    ...(chapSu && { chapSu }), ...(vao.block && { block: vao.block }), ...(vao.congBlock && { congBlock: vao.congBlock }),
  };
}
/** Cầm thư tiến cử đi học (công độc sinh hoặc đóng học phí), hoặc ở nhà tự tu. */
export function diHoc(ctx: Ctx, cach: 'cong' | 'phi' | 'khong'): void {
  const { run, world } = ctx, info = diHocInfo(run, world);
  if (!info) throw new PlayerError('Không có thư tiến cử nào.');
  const ten = info.d.fac.name;
  if (cach === 'khong') {
    run.flags.di_hoc_khong = true;
    ctx.outcome = { title: 'Thư tiến cử', choice: 'Ở nhà tự tu', result: 'success', text: [`Ngươi cất lá thư tiến cử vào ${ten} xuống đáy rương. Ở nhà, ngươi tự mình tu luyện.`], changes: [], items: [] };
    addLog(ctx, `Không đi học ở ${ten}, ở nhà tự tu.`);
    return;
  }
  const why = cach === 'cong' ? info.congBlock : info.block;
  if (why) throw new PlayerError(why);
  const from = world.place(run.place).name;
  passTime(ctx, info.years);
  if (run.dead) return;
  for (const id of info.route.path) discover(run, world, id);
  run.place = info.d.place;
  nhapHoc(ctx, cach === 'cong');
  ctx.outcome?.text.unshift(`Ngươi cầm thư tiến cử rời ${from}, đi ${thoiGian(info.years)} đường mới tới ${world.place(info.d.place).name}.`);
}
/** Thời gian đi đường đọc được: ngày, tháng, năm. */
export const thoiGian = (y: number): string =>
  y < 1 / 12 ? `${Math.max(1, Math.round(y * 360))} ngày` : y < 1 ? `${Math.round(y * 12)} tháng` : `${(Math.round(y * 10) / 10).toLocaleString('vi-VN')} năm`;

export function thoiHoc(ctx: Ctx): void {
  const { run, world } = ctx, hv = run.hv;
  if (!hv) throw new PlayerError('Ngươi không theo học ở đâu.');
  if (run.active || run.battle) throw new PlayerError('Đang có việc dở.');
  delete run.hv;
  addLog(ctx, `Xin thôi học ở ${world.place(hv.place).name}.`, 'mark');
}

/** Tốc tu do học viện (chỉ khi đang ở trường); 1 nếu không học. */
export function tocHoc(run: RunState, world: World): number {
  const hv = run.hv;
  if (!hv || run.place !== hv.place) return 1;
  const k = hocVienAt(world, hv.place)?.fac.name === SU_LAI_KHAC ? TOC_SLK : TOC[hv.bac];
  return hv.cong ? 1 + (k - 1) / 2 : k;
}

/** Gọi trong passTime sau khi năm đã trôi: học phí, học bổng, ra trường. Vắng trường không bị xoá tên (user chốt). */
export function hocVienTick(ctx: Ctx): void {
  const { run, world } = ctx, hv = run.hv;
  if (!hv) return;
  const ten = world.place(hv.place).name;
  if (run.place === hv.place) hv.seen = run.year;
  // Mỗi năm học tròn: đóng học phí năm kế, nhận học bổng.
  const due = Math.floor(run.year - hv.vao + 1e-9) + 1;
  for (; hv.nam < due; hv.nam++) {
    if (age(run) >= TUOI_RA[hv.bac]) break;
    const phi = hv.cong ? 0 : HOC_PHI[hv.bac];
    if (run.player.stones < phi) {
      delete run.hv;
      addLog(ctx, `Không đóng nổi học phí năm mới, phải thôi học ở ${ten}.`, 'bad');
      return;
    }
    run.player.stones += HOC_BONG[hv.bac] - phi;
  }
  if (age(run) >= TUOI_RA[hv.bac]) {
    delete run.hv;
    run.flags[`tot_nghiep_${hv.bac}`] = true;
    addLog(ctx, `Tốt nghiệp ${TEN_BAC[hv.bac]} ở ${ten}.`, 'good');
  }
}

// ---------- Thầy dẫn đi săn ----------

/** Thầy giỏi nhất của học viện còn sống ở trường; trường không có ai đủ sức thì có thầy mời ngoài theo bậc. */
// Sơ cấp: thầy Hồn Tôn (Đại Sư dẫn Đường Tam săn Mạn Đà La Xà 423 năm), tới khoảng 560 năm; trung cấp Hồn Tông, tới khoảng 1.600 năm;
// cao cấp Hồn Thánh, tới khoảng 2 vạn năm.
const THAY_TOI_THIEU: Record<BacHoc, number> = { 1: 4, 2: 5, 3: 8 };
export function thayOf(run: RunState, world: World): { ten: string; realm: number } | undefined {
  const hv = run.hv, d = hv && hocVienAt(world, hv.place);
  if (!hv || !d) return undefined;
  const best = Object.values(run.npcs).filter((n) => n.alive && n.faction === d.fac.id && n.realm >= 2).sort((a, b) => b.realm - a.realm || b.stage - a.stage)[0];
  const min = THAY_TOI_THIEU[d.den];
  return best && best.realm >= min ? { ten: best.name, realm: best.realm + best.stage / 10 } : { ten: 'Thầy hướng dẫn', realm: min };
}
/** Niên hạn cao nhất thầy đưa đi được: hồn thú yếu hơn thầy nửa đại cảnh giới. Từ Phong Hào trở lên (sau khi trừ nửa cảnh giới
 *  vẫn từ 10) đưa được quá 10 vạn năm, mỗi 0,3 cảnh giới gấp đôi (user 2026-12-07: muốn chọn 20 vạn năm):
 *  cung phụng cấp 97 chừng 12,6 vạn, Thiên Đạo Lưu cấp 99 chừng 20 vạn. */
export const thayCap = (realm: number): number => {
  const r = Math.max(1, realm - 0.5);
  return r > 10 ? Math.round(100000 * 2 ** ((r - 10) / 0.3)) : realmToNam(r);
};

export interface ThaySan { thay?: { ten: string; realm: number }; cap: number; loai: HonThuDef[]; block?: string }
export function thaySanInfo(run: RunState, world: World): ThaySan | undefined {
  const hv = run.hv;
  if (!hv || run.place !== hv.place) return undefined;
  const thay = thayOf(run, world), cap = thay ? thayCap(thay.realm) : 0;
  const loai = HON_THU.filter((t) => t.chac && t.nam[0] <= cap);
  let block: string | undefined;
  if (run.dead) block = 'Kiếp này đã hết.';
  else if (run.active || run.battle) block = 'Đang có việc dở.';
  else if (!fitCap(run)) block = 'Thầy chỉ dẫn đi săn khi ngươi đã tới bình cảnh, cần hồn hoàn kế tiếp.';
  else if (run.player.injury >= 60) block = 'Thương thế còn nặng, thầy không cho đi.';
  return { ...(thay && { thay }), cap, loai, ...(block && { block }) };
}
export const THAY_SAN_TIME = 0.25;
/** Thầy đánh con hồn thú trọng thương trước: sức chỉ còn ngang con hợp cảnh giới trò, còn chừng này phần máu, mất uy áp.
 *  Trò ra đòn quyết định; thua thì thầy kéo ra. */
export const THAY_HP = 0.5;

export function thaySan(ctx: Ctx, loaiId: string, nam: number, huong: Huong): void {
  const { run, world } = ctx, info = thaySanInfo(run, world);
  if (!info) throw new PlayerError('Phải ở học viện mới nhờ thầy được.');
  if (info.block) throw new PlayerError(info.block);
  hoSan(ctx, info.thay!, info.cap, info.loai, loaiId, nam, huong);
}
/** Người lớn dẫn đi săn (thầy học viện, trưởng lão tông môn): kiểm loài, niên hạn, hướng; mất 3 tháng; con thú đã bị đánh trọng thương. */
export function hoSan(ctx: Ctx, thay: { ten: string; realm: number }, cap: number, list: readonly HonThuDef[], loaiId: string, nam: number, huong: Huong): void {
  const { run } = ctx, loai = list.find((t) => t.id === loaiId);
  if (!loai) throw new PlayerError(`${thay.ten} không đưa đi săn loài này được.`);
  const hi = Math.min(loai.nam[1], cap);
  if (!(nam >= loai.nam[0] && nam <= hi)) throw new PlayerError(`${loai.ten}: chọn niên hạn từ ${loai.nam[0].toLocaleString('vi-VN')} tới ${hi.toLocaleString('vi-VN')} năm.`);
  if (!loai.huong.includes(huong)) throw new PlayerError(`${loai.ten} không cho hồn hoàn hướng này.`);
  passTime(ctx, THAY_SAN_TIME);
  if (run.dead) return;
  addLog(ctx, `${thay.ten} dẫn đi săn ${loai.ten} ${Math.round(nam).toLocaleString('vi-VN')} năm.`);
  // Con thú thật (tên, niên hạn, hồn hoàn) nhưng sức chỉ còn ngang một con hợp cảnh giới trò, máu còn một phần.
  const p = run.player, [that] = honThuUnits(ctx, [{ loai, nam: Math.round(nam), huong }], 1);
  const [yeu] = honThuUnits(ctx, [{ loai, nam: realmToNam(p.realm + p.stage / 10), huong }], 1);
  const foe = { ...yeu, name: that.name, hon: that.hon!, hp: Math.round(yeu.maxHp * THAY_HP) };
  startBattle(ctx, { cause: { by: 'thay', thay: thay.ten }, foes: [foe], lethal: false, uy: 0 });
}
/** Hồn thú có tên người dẫn tìm được (user 2026-12-07: muốn hồn hoàn quá 10 vạn năm thì tìm đúng con có niên hạn ấy, không kéo
 *  niên hạn loài): niên hạn không quá sức người dẫn, kiếp này chưa gặp. */
export const conTenDuoc = (run: RunState, cap: number): HonThuCoTen[] => HON_THU_CO_TEN.filter((t) => t.nam <= cap && tenConGap(run, t.id));
/** Người dẫn tìm tới đúng con hồn thú có tên ấy (đi xa, mất như một chuyến hộ săn), đánh nó trọng thương trước; ngươi ra đòn
 *  quyết định, thua thì được kéo ra. Con ấy tính là đã gặp; giết được thì tính là đã chết như khi tự săn. */
export function hoSanTen(ctx: Ctx, thay: { ten: string; realm: number }, cap: number, tenId: string): void {
  const { run } = ctx, t = conTenDuoc(run, cap).find((x) => x.id === tenId);
  if (!t) throw new PlayerError(`${thay.ten} không tìm được con hồn thú này (quá sức, hoặc kiếp này đã gặp nó).`);
  passTime(ctx, THAY_SAN_TIME);
  if (run.dead) return;
  const g = namedGap(ctx.rng, t);
  markNamed(run, t.id, 'gap');
  addLog(ctx, `${thay.ten} tìm tới ${t.ten} ${t.nam.toLocaleString('vi-VN')} năm (${t.vung}), dẫn ngươi theo.`);
  const p = run.player, [that] = honThuUnits(ctx, [g], 1);
  const [yeu] = honThuUnits(ctx, [{ loai: g.loai, nam: realmToNam(p.realm + p.stage / 10), huong: g.huong }], 1);
  const foe = { ...yeu, name: that.name, hon: that.hon!, hp: Math.round(yeu.maxHp * THAY_HP) };
  startBattle(ctx, { cause: { by: 'thay', thay: thay.ten }, foes: [foe], lethal: false, uy: 0 });
}
/** Lời báo rủi ro hấp thu cho niên hạn đã chọn. */
export const thayRisk = (run: RunState, nam: number): string => {
  const k = (run.player.hs?.rings.length ?? 0) + 1, lim = gioiHan(run.player, k, nam);
  return nam > lim ? `Quá mức an toàn của vòng ${k} (${lim.toLocaleString('vi-VN')} năm): hấp thu có thể hỏng.` : '';
};

// ---------- Xếp hạng, chiến đội, Đại tái ----------

/** Một học viên (sinh theo seed, không lưu trừ khi vào chiến đội): tên, năm sinh, tiên thiên, thiên phú, cấp ở năm đang xét. */
/** nv: nhân vật truyện (mã NPC); cấp, tên lấy từ NPC thật (truyen.ts). */
export interface HocVien { id: string; ten: string; gender: 'nam' | 'nu'; born: number; tt: number; t: number; level: number; ta?: boolean; nv?: string }
/** Đồng đội trong chiến đội: bản chép của học viên lúc mời, đi theo người chơi (user chốt 2026-12-06), lớn lên theo năm. */
export type DongDoi = Omit<HocVien, 'level' | 'ta'> & { tu: string };
/** Nhân vật truyện như một học viên (cấp, tên theo NPC thật). */
const hvTruyen = (n: NpcState): HocVien => ({ id: n.id, nv: n.id, ten: n.name, gender: n.gender, born: n.born, tt: 0, t: 0, level: hsLevel(n.realm, n.stage) });
/** Mỗi lứa tuổi mấy học viên, thiên phú thấp nhất và cao nhất. Sử Lai Khắc ít người mà giỏi. */
const LOP: Record<string, [number, number, number]> = { [SU_LAI_KHAC]: [2, 0.9, 1.45], 'Thiên Đấu Hoàng Gia Học Viện': [6, 0.7, 1.3], 'Tinh La Hoàng Gia Học Viện': [6, 0.7, 1.3] };
const LOP_KHAC: [number, number, number] = [4, 0.6, 1.2];
const LOP_NHO: [number, number, number] = [4, 0.5, 1.1];
/** Cấp = tiên thiên + mỗi năm sau thức tỉnh 3 cấp × thiên phú. Học viên trong trường tới cấp 70; đồng đội đã ra đời tới 95. */
const CAP_NAM = 3, CAP_TRAN = 70, CAP_DOI = 95;
export const levelAt = (x: Pick<HocVien, 'tt' | 't' | 'born'>, year: number, cap = CAP_TRAN): number => Math.max(1, Math.min(cap, Math.floor(x.tt + (year - x.born - 6) * CAP_NAM * x.t)));
/** Tuổi học viên theo bậc học viện dạy: sơ cấp 6–11, trung cấp 12–15, cao cấp 12–20. */
const tuoiHoc = (d: HocVienDef): [number, number] => [d.tu === 3 ? 12 : TUOI_VAO[d.tu][0], d.den === 3 ? 20 : TUOI_VAO[d.den][1] - 1];

export function hocVienList(run: RunState, world: World, place: string): HocVien[] {
  const d = hocVienAt(world, place);
  if (!d) return [];
  const [n, lo, hi] = LOP[d.fac.name] ?? (d.den === 3 ? LOP_KHAC : LOP_NHO), [a0, a1] = tuoiHoc(d), y = Math.floor(run.year), names = world.def.names, out: HocVien[] = [];
  for (let born = y - a1; born <= y - a0; born++) for (let i = 0; i < n; i++) {
    const rng = keyed(run.seed, 'hoc_vien', place, born, i), gender = rng.chance(0.5) ? 'nam' : 'nu';
    const tt = rng.int(4, 9), t = Math.round((lo + (hi - lo) * rng.next() ** 1.5) * 100) / 100;
    const x = { id: `${place}#${born}.${i}`, ten: `${rng.pick(names.family)} ${rng.pick(gender === 'nam' ? names.nam : names.nu)}`, gender, born, tt, t } as const;
    out.push({ ...x, level: levelAt(x, run.year) });
  }
  return out;
}
/** Bảng xếp hạng học viện người chơi đang học, người chơi chen vào theo cấp. */
export function xepHang(run: RunState, world: World): HocVien[] {
  const hv = run.hv;
  if (!hv) return [];
  const p = run.player, me: HocVien = { id: 'ta', ten: p.name, gender: p.gender, born: p.born, tt: 0, t: 0, level: hsLevel(p.realm, p.stage), ta: true };
  // Nhân vật truyện đang học ở đây cũng là bạn học (H6b).
  return [...hocVienList(run, world, hv.place), ...lopTruyen(run, hv.place).map(hvTruyen), me].sort((a, b) => b.level - a.level || Number(!!b.ta) - Number(!!a.ta));
}
export const DOI = 7;
/** Chiến đội tự chọn (user chốt 2026-12-06, thay luật top 7): người chơi và tới 6 đồng đội, cấp tính theo năm hiện tại. */
export function chienDoi(run: RunState): HocVien[] {
  const p = run.player;
  return [{ id: 'ta', ten: p.name, gender: p.gender, born: p.born, tt: 0, t: 0, level: hsLevel(p.realm, p.stage), ta: true },
    ...(run.doi ?? []).flatMap((x) => {
      if (!x.nv) return [{ ...x, level: levelAt(x, run.year, CAP_DOI) }];
      const n = run.npcs[x.nv];
      return n?.alive ? [hvTruyen(n)] : [];
    })];
}
/** Mời vào chiến đội: bạn học đang học cùng trường (tùy ý), hoặc nhân vật truyện đã kết giao đang ở cùng chỗ (H6b). */
export function moiBlock(run: RunState, world: World, id: string): string | undefined {
  if (run.dead) return 'Kiếp này đã hết.';
  if (run.battle || run.active) return 'Đang có việc dở.';
  if ((run.doi ?? []).some((x) => x.id === id)) return 'Đã ở trong chiến đội.';
  if ((run.doi ?? []).length >= DOI - 1) return `Chiến đội đã đủ ${DOI} người.`;
  const oTruong = !!run.hv && run.place === run.hv.place;
  if (run.npcs[id]?.truyen) return moiTruyenBlock(run, id, oTruong && lopTruyen(run, run.place).some((n) => n.id === id));
  if (!oTruong) return 'Phải đang ở học viện mình theo học mới mời bạn học được.';
  if (!hocVienList(run, world, run.hv!.place).some((x) => x.id === id)) return 'Không có học viên này.';
  return undefined;
}
export function moiVaoDoi(ctx: Ctx, id: string): void {
  const { run, world } = ctx, why = moiBlock(run, world, id);
  if (why) throw new PlayerError(why);
  const n = run.npcs[id];
  if (n?.truyen) {
    // Nhân vật truyện vào đội thì đi theo người chơi, thoát truyện; ghế của họ trong truyện có người thay (truyen.ts).
    (run.doi ??= []).push({ id, nv: id, ten: n.name, gender: n.gender, born: n.born, tt: 0, t: 0, tu: run.place });
    n.theo = true;
    n.ket = true;
    meet(ctx, id);
    addLog(ctx, `${n.name} vào chiến đội của ngươi.`, 'mark');
    return;
  }
  const x = hocVienList(run, world, run.hv!.place).find((h) => h.id === id)!;
  (run.doi ??= []).push({ id: x.id, ten: x.ten, gender: x.gender, born: x.born, tt: x.tt, t: x.t, tu: run.hv!.place });
  addLog(ctx, `${x.ten} vào chiến đội của ngươi.`, 'mark');
}
export function choRoiDoi(ctx: Ctx, id: string): void {
  const { run } = ctx, x = (run.doi ?? []).find((d) => d.id === id);
  if (!x) throw new PlayerError('Người này không ở trong chiến đội.');
  if (run.battle) throw new PlayerError('Đang giao chiến.');
  run.doi = run.doi!.filter((d) => d.id !== id);
  const n = x.nv ? run.npcs[x.nv] : undefined;
  // Nhân vật truyện rời đội thì về tuyến truyện, ghế cũ đã có người thay thì không lấy lại.
  if (n) delete n.theo;
  addLog(ctx, `${n?.name ?? x.ten} rời chiến đội${n ? ', trở về con đường của mình' : ''}.`);
}

/** Đại tái mỗi 5 năm, từ năm 1003 (truyện: 1008). Người dự từ 25 tuổi trở xuống. */
export const DAI_TAI_GOC = 1003, DAI_TAI_KY = 5, DAI_TAI_TUOI = 25;
export const VONG = ['Vòng loại thứ nhất', 'Vòng loại thứ hai', 'Vòng loại thứ ba', 'Bán kết', 'Chung kết'] as const;
/** Đối thủ mỗi vòng mạnh dần bằng CẤP (so với cấp trung bình đội ta), sức thường ×1: user chốt 2026-12-06 không nhân chỉ số đối thủ. */
const VONG_CAP = [-4, -2, 0, 2, 4];
export const TRAN_TIME = 1 / 12;
export const isDaiTai = (year: number): boolean => Math.floor(year) >= DAI_TAI_GOC && (Math.floor(year) - DAI_TAI_GOC) % DAI_TAI_KY === 0;
export const nextDaiTai = (year: number): number => {
  const y = Math.max(DAI_TAI_GOC, Math.floor(year));
  return y + ((DAI_TAI_KY - ((y - DAI_TAI_GOC) % DAI_TAI_KY)) % DAI_TAI_KY);
};

export interface DaiTai { doi: HocVien[]; vong: number; block?: string; next: number }
export function daiTaiInfo(run: RunState, world: World): DaiTai | undefined {
  const hv = run.hv;
  if (!hv || hv.bac < 3 || run.place !== hv.place) return undefined;
  const doi = chienDoi(run), y = Math.floor(run.year), dt = hv.daiTai?.nam === y ? hv.daiTai : undefined, vong = dt?.vong ?? 0;
  const gia = doi.filter((x) => run.year - x.born > DAI_TAI_TUOI);
  let block: string | undefined;
  if (run.dead) block = 'Kiếp này đã hết.';
  else if (run.active || run.battle) block = 'Đang có việc dở.';
  else if (!isDaiTai(run.year)) block = `Đại tái kỳ tới vào năm ${nextDaiTai(run.year)}.`;
  else if (doi.length < DOI) block = `Chiến đội phải đủ ${DOI} người (đang có ${doi.length}): mời thêm bạn học.`;
  else if (gia.length) block = `Đại tái chỉ cho người từ ${DAI_TAI_TUOI} tuổi trở xuống: ${gia.map((x) => x.ten).join(', ')} đã quá tuổi.`;
  else if (dt?.done) block = vong >= VONG.length ? 'Chiến đội đã vô địch kỳ này.' : 'Chiến đội đã bị loại kỳ này.';
  else if (run.player.injury >= 60) block = 'Thương thế còn nặng, chờ lành rồi hẵng lên đài.';
  return { doi, vong, next: nextDaiTai(run.year + (isDaiTai(run.year) ? 1 : 0)), ...(block && { block }) };
}

/** Đồng đội trong trận: mỗi người sức theo cấp của mình. */
export function doiUnits(ctx: Ctx, doi: HocVien[]): Unit[] {
  const place = ctx.world.place(ctx.run.place);
  return doi.filter((x) => !x.ta).map((x, i) => {
    // Nhân vật truyện đánh bằng đúng võ hồn, cấp của mình.
    const n = x.nv ? ctx.run.npcs[x.nv] : undefined;
    if (n) return { ...npcUnit(ctx.run, n, ctx.world), key: `a${i + 1}`, side: 'ta' as const };
    const { realm, stage } = hsPos(Math.max(1, x.level));
    const [u] = humanFoes(ctx, { realm, stage: () => stage, k: 1, n: 1, place, name: x.ten, gender: x.gender });
    return { ...u, key: `a${i + 1}`, side: 'ta' as const };
  });
}
/** Đại tái năm của truyện: bán kết gặp Sử Lai Khắc Thất Quái (người đang giữ ghế), chung kết gặp Hoàng Kim Nhất Đại của Võ Hồn Điện. */
export const DAI_TAI_TRUYEN = 1008;
const VONG_TRUYEN: Record<number, { doi: 'slk' | 'hoang_kim'; ten: string }> = { 3: { doi: 'slk', ten: 'Sử Lai Khắc' }, 4: { doi: 'hoang_kim', ten: 'Võ Hồn Điện' } };
/** Đội gặp ở vòng này năm của truyện (tên đội, người có tên); năm khác thì không có. */
export function doiTruyenVong(run: RunState, vong: number): { ten: string; nguoi: NpcState[] } | undefined {
  const v = VONG_TRUYEN[vong];
  if (Math.floor(run.year) !== DAI_TAI_TRUYEN || !v) return undefined;
  const nguoi = doiTruyen(run, v.doi);
  return nguoi.length ? { ten: v.doi === 'slk' ? 'Sử Lai Khắc Thất Quái' : 'Hoàng Kim Nhất Đại của Võ Hồn Điện', nguoi } : undefined;
}
/** Chiến đội học viện khác, cùng tầm cấp với đội ta. Năm 1008: bán kết, chung kết là đội trong truyện, thiếu người thì bù người vô danh cùng tầm. */
function doiDich(ctx: Ctx, doi: HocVien[], vong: number): Unit[] {
  const place = ctx.world.place(ctx.run.place), d = hocVienAt(ctx.world, ctx.run.hv!.place)!, tr = doiTruyenVong(ctx.run, vong);
  const others = CAO_CAP.filter((x) => x !== d.fac.name), ten = tr ? VONG_TRUYEN[vong].ten : ctx.rng.pick(others)!.replace(' Học Viện', '');
  const co = (tr?.nguoi ?? []).slice(0, DOI).map((n, i) => ({ ...npcUnit(ctx.run, n, ctx.world), key: `d${i + 1}` }));
  const avg = tr ? tr.nguoi.reduce((s, n) => s + hsLevel(n.realm, n.stage), 0) / tr.nguoi.length : doi.reduce((s, x) => s + x.level, 0) / doi.length + VONG_CAP[vong];
  return [...co, ...Array.from({ length: DOI - co.length }, (_, j) => {
    const i = co.length + j, { realm, stage } = hsPos(Math.max(1, Math.round(avg + ctx.rng.range(-6, 6))));
    const [u] = humanFoes(ctx, { realm, stage: () => stage, k: 1, n: 1, place, name: `${ten} ${i + 1}` });
    return { ...u, key: `d${i + 1}` };
  })];
}

export function daiTaiDanh(ctx: Ctx): void {
  const { run, world } = ctx, info = daiTaiInfo(run, world);
  if (!info) throw new PlayerError('Chỉ dự Đại tái khi đang học ở học viện cao cấp.');
  if (info.block) throw new PlayerError(info.block);
  const hv = run.hv!, y = Math.floor(run.year);
  if (hv.daiTai?.nam !== y) hv.daiTai = { nam: y, vong: 0 };
  passTime(ctx, TRAN_TIME);
  if (run.dead) return;
  const tr = doiTruyenVong(run, info.vong);
  addLog(ctx, `Đại tái: ${VONG[info.vong]}${tr ? `, gặp ${tr.ten}` : ''}.`);
  startBattle(ctx, { cause: { by: 'dai_tai', vong: info.vong }, foes: doiDich(ctx, info.doi!, info.vong), allies: doiUnits(ctx, info.doi!), lethal: false, noFlee: true });
}

/** Thưởng theo vòng đã qua khi dừng: 0..5 (5 = vô địch). */
export const THUONG = [0, 5, 10, 20, 50, 100];
/** Đóng trận Đại tái (gọi từ settle trong battle.ts). */
export function daiTaiSettle(ctx: Ctx, end: BattleEnd, vong: number): void {
  const { run } = ctx, hv = run.hv, out = ctx.outcome!;
  if (!hv?.daiTai) return;
  if (end === 'thang') {
    hv.daiTai.vong = vong + 1;
    if (hv.daiTai.vong < VONG.length) {
      out.text.push(`Chiến đội thắng ${VONG[vong].toLowerCase()}. Trận kế: ${VONG[vong + 1].toLowerCase()}.`);
      return;
    }
  }
  hv.daiTai.done = true;
  const qua = hv.daiTai.vong, tien = THUONG[qua];
  // Năm của truyện: đội ta thắng bán kết (loại Thất Quái) thì kết quả khác truyện; thua chung kết thì Hoàng Kim Nhất Đại vô địch.
  // Người chơi trong Thất Quái: vô địch thì như truyện (Thất Quái vô địch), không thì Hoàng Kim Nhất Đại vô địch.
  if (hv.daiTai.nam === DAI_TAI_TRUYEN && run.truyen) {
    if (taGiu(run, 'that_quai')) {
      if (qua >= VONG.length) run.truyen.slkThang = true;
      else run.truyen.daiTai = 'hoang_kim';
    } else if (qua >= 4) run.truyen.daiTai = qua >= VONG.length ? 'ta' : 'hoang_kim';
  }
  // Vô địch thì lên lễ trao giải ở Giáo Hoàng điện: hồn thú hóa hình trong đội chưa ăn Tương Tư Đoạn Trường Hồng sẽ bị nhận ra.
  if (qua >= VONG.length) loTraoGiai(ctx);
  run.player.stones += tien;
  if (tien) out.changes.push(`Kim hồn tệ +${tien}`);
  if (qua >= VONG.length) {
    run.flags.dai_tai_vo_dich = hv.daiTai.nam;
    const cot = thuongCot(ctx);
    (run.player.hs!.cotTui ??= []).push(cot);
    out.text.push(`Chiến đội vô địch Đại tái tinh anh hồn sư toàn đại lục năm ${hv.daiTai.nam}! Phần thưởng của ngươi có một khối hồn cốt.`);
    addLog(ctx, `Vô địch Đại tái năm ${hv.daiTai.nam}.`, 'good');
  } else {
    out.text.push(`Chiến đội dừng ở ${VONG[qua].toLowerCase()}.`);
    addLog(ctx, `Đại tái năm ${hv.daiTai.nam}: dừng ở ${VONG[qua].toLowerCase()}.`, 'mark');
  }
}
/** Hồn cốt thưởng vô địch: một khối vạn năm (1 tới 3 vạn) của loài đã kiểm chứng. */
function thuongCot(ctx: Ctx): Cot {
  const loai = ctx.rng.pick(HON_THU.filter((t) => t.chac && t.nam[1] >= 10000))!;
  return { loai: loai.id, ten: loai.ten, nam: ctx.rng.int(10000, 30000), huong: ctx.rng.pick(loai.huong) ?? 'cuong_cong', vi: ctx.rng.int(0, 5) };
}
