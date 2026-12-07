// Thế giới hồn sư, đợt H5d: tông môn hồn sư và Võ Hồn Điện (thiết kế docs/THE_GIOI_HON_SU.md mục 0.5).
// Khung theo game tham khảo (CO_CHE.md mục 7): bậc, cống hiến (tiêu) tách công tích (xét bậc), việc theo kỳ, bổng lộc, rời tông mất cống hiến.
// User chốt: thượng tam tông (Hạo Thiên, Thất Bảo Lưu Ly, Lam Điện) chỉ nhận người trong tộc, người ngoài làm khách khanh nếu đủ mạnh hoặc đủ thiên tài;
// cống hiến đổi tiên thảo (chưa có nguồn: tiên thảo chỉ ở Băng Hỏa Lưỡng Nghi Nhãn), hồn đạo khí, thuốc, trưởng lão hộ săn.
// Võ Hồn Điện: phân điện ở mọi thành và kinh đô; chức theo truyện. Số liệu là đề xuất, đo lại bằng bot.
// User chốt 2026-12-06: KHÔNG có hạn vắng, vắng bao lâu cũng không bị trục xuất (khác game tham khảo).
import { beastFoes, humanFoes, startBattle } from './battle.ts';
import type { BattleEnd } from './battle-types.ts';
import { passTime } from './cultivation.ts';
import { giveItem } from './events.ts';
import { hoSan, thayCap } from './hoc_vien.ts';
import { roiDeTu } from './de_tu.ts';
import { fitCap } from './hon_su.ts';
import { addLog, PlayerError, type Ctx, type RunState } from './state.ts';
import { roundTien, tien } from './tien.ts';
import { TOC } from './thuc_tinh.ts';
import type { FactionDef, World } from './world.ts';
import { HON_THU } from '../data/hon_su/hon_thu.ts';
import type { HonThuDef, Huong } from '../data/hon_su/kieu.ts';
import { VL_BAC, VL_PHAN } from '../data/hon_su/hang.ts';
import { ITEMS } from '../data/items.ts';
import { hsLevel, REALMS } from '../data/realms.ts';

export type LoaiTong = 'thuong' | 'tam_tong' | 'vhd';
const VHD = 'Võ Hồn Điện';
const TAM_TONG = ['Hạo Thiên Tông', 'Thất Bảo Lưu Ly Tông', 'Lam Điện Bá Vương Long Tông'];
/** Không phải tông để gia nhập ở đợt này: học viện (hoc_vien.ts), Hải Thần Điện (để H6). */
const KHONG = ['Hải Thần Điện'];

export interface TongDef { fac: FactionDef; loai: LoaiTong; tier: number }
const facVhd = (world: World): FactionDef | undefined => (world.def.factions ?? []).find((f) => f.name === VHD);
/** Tông ở chỗ đang đứng. Võ Hồn Điện có phân điện ở mọi thành và kinh đô. */
export function tongAt(world: World, place: string): TongDef | undefined {
  const fac = (world.def.factions ?? []).find((f) => f.kind === 'tong' && f.seat === place && !f.name.includes('Học Viện') && !KHONG.includes(f.name));
  if (fac && world.diet.has(fac.id)) return undefined; // tông đã bị diệt (bien_co.ts)
  if (fac) return { fac, loai: fac.name === VHD ? 'vhd' : TAM_TONG.includes(fac.name) ? 'tam_tong' : 'thuong', tier: fac.tier };
  const vhd = facVhd(world);
  return vhd && ['thanh', 'kinh'].includes(world.place(place).kind) ? { fac: vhd, loai: 'vhd', tier: 3 } : undefined;
}
const tongOf = (world: World, facId: string): TongDef | undefined => {
  const fac = (world.def.factions ?? []).find((f) => f.id === facId);
  return fac && { fac, loai: fac.name === VHD ? 'vhd' : TAM_TONG.includes(fac.name) ? 'tam_tong' : 'thuong', tier: fac.tier };
};

export interface TongState {
  fac: string;
  bac: number;
  /** Khách khanh của thượng tam tông (người ngoài tộc): không xét bậc. */
  khach?: boolean;
  congHien: number;
  congTich: number;
  vao: number;
  /** Số tháng bổng lộc đã lĩnh. */
  luong: number;
  /** Việc trong kỳ: [kỳ, số việc]. */
  viec?: [number, number];
}

/** Bậc: tên, công tích và cấp hồn lực cần để lên. */
export const BAC_TONG = ['Ngoại môn', 'Nội môn', 'Chân truyền', 'Trưởng lão'] as const;
export const BAC_VHD = ['Hồn sư phục vụ', 'Chấp sự', 'Chủ giáo', 'Hồng y chủ giáo', 'Trưởng lão'] as const;
export const CAN_TONG: [number, number][] = [[0, 11], [40, 30], [150, 50], [400, 70]];
export const CAN_VHD: [number, number][] = [[0, 21], [40, 40], [150, 60], [400, 80], [1000, 95]];
/** Bổng lộc (kim mỗi tháng). Tông nhỏ trả ít hơn tông lớn; khách khanh trả cố định. */
const LUONG_TONG = [0.3, 1, 3, 8], LUONG_VHD = [5, 8, 15, 30, 60], LUONG_KHACH = 5, TIER_K = [0, 0.5, 0.75, 1];
/** Khách khanh thượng tam tông: đủ mạnh (cấp) hoặc đủ thiên tài (tiên thiên hồn lực). */
export const KHACH_CAP = 60, KHACH_TT = 9;

export const tenBac = (t: TongState, world: World): string => t.khach ? 'Khách khanh' : (tongOf(world, t.fac)?.loai === 'vhd' ? BAC_VHD : BAC_TONG)[t.bac];
const canBac = (d: TongDef): [number, number][] => (d.loai === 'vhd' ? CAN_VHD : CAN_TONG);
export const luongThang = (t: TongState, d: TongDef): number => roundTien(t.khach ? LUONG_KHACH : d.loai === 'vhd' ? LUONG_VHD[t.bac] : LUONG_TONG[t.bac] * TIER_K[d.tier]);

// ---------- Gia nhập ----------

export interface TongInfo { d: TongDef; member: boolean; cach?: 'khao' | 'toc' | 'khach' | 'vhd'; block?: string }
/** Xem tông ở chỗ đang đứng và cách vào. */
export function tongInfo(run: RunState, world: World): TongInfo | undefined {
  const d = tongAt(world, run.place), p = run.player, t = run.tong;
  if (!d) return undefined;
  if (t?.fac === d.fac.id) return { d, member: true };
  const lv = hsLevel(p.realm, p.stage), toc = p.hs?.toc && TOC[p.hs.toc]?.seat === d.fac.name;
  // Người trong tộc của tông (thượng tam tông; Thiên gia với Võ Hồn Điện, user 2026-12-07) vào thẳng, không xét cấp.
  const cach = toc && d.loai !== 'thuong' ? 'toc' : d.loai === 'vhd' ? 'vhd' : d.loai === 'tam_tong' ? 'khach' : 'khao';
  let block: string | undefined;
  if (run.dead) block = 'Kiếp này đã hết.';
  else if (run.active || run.battle) block = 'Đang có việc dở.';
  else if (!p.hs) block = 'Chỉ hồn sư.';
  else if (t) block = `Ngươi đang ở ${tongOf(world, t.fac)?.fac.name ?? 'tông khác'}, phải rời đó trước.`;
  else if (cach === 'khach' && lv < KHACH_CAP && (p.hs.chuaThuc || p.hs.tt < KHACH_TT)) block = `${d.fac.name} chỉ nhận người trong tộc. Người ngoài làm khách khanh phải đủ mạnh (từ cấp ${KHACH_CAP}) hoặc đủ thiên tài (tiên thiên từ ${KHACH_TT}).`;
  else if (cach === 'vhd' && lv < CAN_VHD[0][1]) block = `Võ Hồn Điện nhận hồn sư từ cấp ${CAN_VHD[0][1]}.`;
  else if (cach === 'khao' && lv < CAN_TONG[0][1]) block = `${d.fac.name} nhận đệ tử từ cấp ${CAN_TONG[0][1]} (đã có hồn hoàn).`;
  else if (cach === 'khao' && run.flags[`khao:${d.fac.id}`] === Math.floor(run.year)) block = 'Năm nay đã thi khảo hạch ở đây, sang năm thi lại.';
  return { d, member: false, cach, ...(block && { block }) };
}
export const KHAO_TIME = 1 / 12;
export function giaNhap(ctx: Ctx): void {
  const { run, world } = ctx, info = tongInfo(run, world);
  if (!info || info.member) throw new PlayerError('Nơi này không có tông để vào.');
  if (info.block) throw new PlayerError(info.block);
  const d = info.d;
  if (info.cach === 'khao') {
    // Khảo hạch: đấu một trận với đệ tử ngang cấp, thắng thì được ghi tên ngoại môn.
    run.flags[`khao:${d.fac.id}`] = Math.floor(run.year);
    passTime(ctx, KHAO_TIME);
    if (run.dead) return;
    const p = run.player, [foe] = humanFoes(ctx, { realm: p.realm, stage: () => p.stage, k: 1, n: 1, place: world.place(run.place), name: `Đệ tử ${d.fac.name}` });
    addLog(ctx, `Thi khảo hạch vào ${d.fac.name}.`);
    startBattle(ctx, { cause: { by: 'tong_hs', viec: 'khao', cong: 0, fac: d.fac.id }, foes: [foe], lethal: false, noFlee: true });
    return;
  }
  // Đích hệ vào từ bậc 1 (nội môn; Võ Hồn Điện là Chấp sự). Kiếp hồn sư lưu xuất thân dạng "hs:dich_he".
  const dichHe = run.player.origin.replace(/^hs:/, '') === 'dich_he';
  vao(ctx, d, info.cach === 'khach', info.cach === 'toc' && dichHe ? 1 : 0);
}
/** Đích hệ của tộc giữ một tông (thượng tam tông; Thiên gia với Võ Hồn Điện) sinh ra đã có tên trong tông, bậc 1
 *  (user 2026-12-07). Gọi lúc tạo kiếp; tông đã bị diệt thì thôi. Chi thứ vẫn tự về tộc ghi tên. */
export function ghiTenLucSinh(ctx: Ctx): void {
  const { run, world } = ctx, p = run.player, toc = p.hs?.toc ? TOC[p.hs.toc] : undefined;
  if (!toc || run.tong || p.origin.replace(/^hs:/, '') !== 'dich_he') return;
  const d = tongAt(world, run.home ?? run.place);
  if (!d || d.loai === 'thuong' || d.fac.name !== toc.seat) return;
  run.tong = { fac: d.fac.id, bac: 1, congHien: 0, congTich: 0, vao: run.year, luong: 0 };
  if (d.loai === 'vhd') run.flags.vo_hon_dien = true; // cờ cho các sự kiện đã viết (lô 2)
  addLog(ctx, `Sinh ra trong dòng chính ${toc.ten}: từ nhỏ đã có tên trong ${d.fac.name}, bậc ${tenBac(run.tong, world)}.`, 'mark');
}
function vao(ctx: Ctx, d: TongDef, khach: boolean, bac: number): void {
  const { run } = ctx;
  run.tong = { fac: d.fac.id, bac, ...(khach && { khach: true }), congHien: 0, congTich: 0, vao: run.year, luong: 0 };
  if (d.loai === 'vhd') run.flags.vo_hon_dien = true; // cờ cho các sự kiện đã viết (lô 2)
  const ten = tenBac(run.tong, ctx.world);
  ctx.outcome ??= { title: d.fac.name, choice: 'Gia nhập', result: 'success', text: [], changes: [], items: [] };
  ctx.outcome.text.push(khach ? `${d.fac.name} mời ngươi làm khách khanh: không phải nhận việc, mỗi tháng có bổng lộc, được nhờ trưởng lão hộ săn.` : `Ngươi được ghi tên vào ${d.fac.name}, bậc ${ten}.`);
  addLog(ctx, `Gia nhập ${d.fac.name} (${ten}).`, 'mark');
}

export function roiTong(ctx: Ctx): void {
  const { run, world } = ctx, t = run.tong;
  if (!t) throw new PlayerError('Ngươi không ở tông nào.');
  if (run.active || run.battle) throw new PlayerError('Đang có việc dở.');
  const d = tongOf(world, t.fac);
  delete run.tong;
  if (d?.loai === 'vhd') {
    delete run.flags.vo_hon_dien;
    roiDeTu(run); // thôi làm đệ tử Bỉ Bỉ Đông (de_tu.ts)
  }
  addLog(ctx, `Rời ${d?.fac.name ?? 'tông'}; ${t.congHien} cống hiến còn lại bỏ lại.`, 'mark');
}

// ---------- Bổng lộc, thăng bậc ----------

/** Gọi đầu passTime (trước khi năm trôi): người đã có cờ Võ Hồn Điện từ sự kiện thì ghi tên Hồn sư phục vụ từ lúc ấy. */
export function tongGhiTen(ctx: Ctx): void {
  const { run, world } = ctx;
  if (run.tong || !run.flags.vo_hon_dien || !run.player.hs) return;
  const vhd = facVhd(world);
  if (vhd) run.tong = { fac: vhd.id, bac: 0, congHien: 0, congTich: 0, vao: typeof run.flags.vo_hon_dien === 'number' ? run.flags.vo_hon_dien : run.year, luong: 0 };
}
/** Gọi trong passTime sau khi năm đã trôi: bổng lộc từng tháng. */
export function tongTick(ctx: Ctx): void {
  const { run, world } = ctx;
  const t = run.tong, d = t && tongOf(world, t.fac);
  if (!t || !d) return;
  const due = Math.floor((run.year - t.vao) * 12 + 1e-9);
  if (due > t.luong) {
    run.player.stones = roundTien(run.player.stones + (due - t.luong) * luongThang(t, d));
    t.luong = due;
  }
}

export function thangBlock(run: RunState, world: World): string | undefined {
  const t = run.tong, d = t && tongOf(world, t.fac);
  if (!t || !d) return 'Ngươi không ở tông nào.';
  if (t.khach) return 'Khách khanh không xét bậc.';
  const can = canBac(d)[t.bac + 1];
  if (!can) return 'Đã ở bậc cao nhất người ngoài được lên.';
  const lv = hsLevel(run.player.realm, run.player.stage);
  if (t.congTich < can[0] || lv < can[1]) return `Lên ${(d.loai === 'vhd' ? BAC_VHD : BAC_TONG)[t.bac + 1]} cần ${can[0]} công tích (có ${t.congTich}) và cấp ${can[1]} (đang ${lv}).`;
  return run.battle || run.active ? 'Đang có việc dở.' : undefined;
}
export function thangBac(ctx: Ctx): void {
  const why = thangBlock(ctx.run, ctx.world);
  if (why) throw new PlayerError(why);
  const t = ctx.run.tong!;
  t.bac++;
  addLog(ctx, `Lên ${tenBac(t, ctx.world)} của ${tongOf(ctx.world, t.fac)!.fac.name}.`, 'good');
}

// ---------- Việc ----------

export const VIEC_KY = 2, VIEC_MOI_KY = 3;
const ky = (run: RunState): number => Math.floor(run.year / VIEC_KY);
export type ViecId = 'san' | 'gac' | 'nop' | 'truy' | 'tran';
export interface Viec { id: ViecId; ten: string; about: string; cong: number; years: number; block?: string }
const GAC_RISK = 0.25;
/** Vật liệu nộp được: bậc niên hạn tương ứng cảnh giới (Hồn Sĩ, Hồn Sư: mười năm; … Hồn Vương trở lên: vạn năm). */
const vlBac = (realm: number): number => Math.min(VL_BAC.length - 1, Math.floor(Math.max(0, realm - 1) / 2) + 1);
const vlCo = (run: RunState, bac: number): string[] => VL_PHAN.flatMap(([phan]) => Array.from({ length: VL_BAC.length - bac + 1 }, (_, i) => `hs_${phan}.${bac + i}`)).filter((id) => run.player.bag[id] > 0);

export function viecList(run: RunState, world: World): Viec[] {
  const t = run.tong, d = t && tongOf(world, t.fac), here = tongAt(world, run.place);
  if (!t || !d || t.khach) return [];
  const p = run.player, r = p.realm, left = VIEC_MOI_KY - (t.viec?.[0] === ky(run) ? t.viec[1] : 0);
  const shared = run.dead ? 'Kiếp này đã hết.' : run.active || run.battle ? 'Đang có việc dở.' : here?.fac.id !== t.fac ? `Phải tới ${d.loai === 'vhd' ? 'một phân điện Võ Hồn Điện' : d.fac.name} mới nhận việc.` : left <= 0 ? `Kỳ này đã hết việc (mỗi ${VIEC_KY} năm ${VIEC_MOI_KY} việc).` : undefined;
  // Việc phải đánh nhau chỉ giao cho người đủ cấp mà người ngoài cần để vào tông này (user 2026-12-07: trẻ con
  // trong tộc có tên từ nhỏ thì chưa phải làm gì). Việc là tùy ý: không làm cũng không bị phạt.
  const lv = hsLevel(p.realm, p.stage), tu = canBac(d)[0][1];
  const hurt = lv < tu ? `Còn nhỏ: từ cấp ${tu} mới nhận việc này (đang cấp ${lv}).` : p.injury >= 60 ? 'Thương thế còn nặng.' : undefined;
  const vb = vlBac(r), vl = vlCo(run, vb).reduce((s, id) => s + p.bag[id], 0);
  const mk = (v: Viec, why?: string): Viec => ({ ...v, ...((shared ?? why) && { block: shared ?? why }) });
  if (d.loai === 'vhd') return [
    mk({ id: 'truy', ten: 'Truy bắt tà hồn sư', about: 'Một tà hồn sư cùng tầm cấp. Thắng mới có công, thua có thể mất mạng.', cong: 8 + 4 * r, years: 0.15 }, hurt),
    mk({ id: 'tran', ten: 'Trấn giữ phân điện', about: 'Ba tháng trực ở phân điện; có lúc phải đánh kẻ gây sự.', cong: 4 + 2 * r, years: 0.25 }, hurt),
    mk({ id: 'nop', ten: `Nộp 3 vật liệu hồn thú từ ${['', 'mười', 'trăm', 'nghìn', 'vạn', 'mười vạn'][vb]} năm`, about: 'Kho Võ Hồn Điện thu mua để chế tác.', cong: 5 + 2 * r, years: 0 }, vl < 3 ? 'Chưa đủ 3 món vật liệu hợp niên hạn.' : undefined),
  ];
  return [
    mk({ id: 'san', ten: 'Săn hồn thú quanh sơn môn', about: 'Một con hồn thú cùng tầm. Thắng mới có công, thua có thể mất mạng.', cong: 6 + 3 * r, years: 0.1 }, hurt),
    mk({ id: 'gac', ten: 'Trực gác sơn môn', about: 'Ba tháng gác; có lần phải đánh kẻ lẻn vào.', cong: 4 + 2 * r, years: 0.25 }, hurt),
    mk({ id: 'nop', ten: `Nộp 3 vật liệu hồn thú từ ${['', 'mười', 'trăm', 'nghìn', 'vạn', 'mười vạn'][vb]} năm`, about: 'Kho tông đang cần.', cong: 5 + 2 * r, years: 0 }, vl < 3 ? 'Chưa đủ 3 món vật liệu hợp niên hạn.' : undefined),
  ];
}
export function lamViec(ctx: Ctx, id: ViecId): void {
  const { run, world } = ctx, v = viecList(run, world).find((x) => x.id === id), t = run.tong!;
  if (!v) throw new PlayerError('Không có việc này.');
  if (v.block) throw new PlayerError(v.block);
  t.viec = [ky(run), (t.viec?.[0] === ky(run) ? t.viec[1] : 0) + 1];
  if (id === 'nop') {
    let need = 3;
    for (const vid of vlCo(run, vlBac(run.player.realm))) { const n = Math.min(need, run.player.bag[vid]); giveItem(ctx, vid, -n); need -= n; if (!need) break; }
  }
  if (v.years) passTime(ctx, v.years);
  if (run.dead) return;
  const p = run.player, place = world.place(run.place), fac = t.fac;
  if (id === 'san') {
    startBattle(ctx, { cause: { by: 'tong_hs', viec: id, cong: v.cong, fac }, foes: beastFoes(ctx, { realm: p.realm, stage: () => p.stage, k: 1, n: 1, place }) });
    return;
  }
  if (id === 'truy' || ((id === 'gac' || id === 'tran') && ctx.rng.chance(GAC_RISK))) {
    const [foe] = humanFoes(ctx, { realm: p.realm, stage: () => p.stage, k: 1, n: 1, place, ...(id === 'truy' && { name: 'Tà hồn sư' }) });
    startBattle(ctx, { cause: { by: 'tong_hs', viec: id, cong: id === 'truy' ? v.cong : Math.round(v.cong * 1.6), fac }, foes: [foe] });
    return;
  }
  ctx.outcome = { title: v.ten, choice: '', result: 'success', text: [id === 'nop' ? 'Chấp sự cân từng món, gạch một nét vào sổ công.' : 'Mấy tháng trôi qua yên ổn.'], changes: [], items: [] };
  congThem(ctx, v.cong);
}
function congThem(ctx: Ctx, n: number): void {
  const t = ctx.run.tong;
  if (!t) return;
  t.congHien += n;
  t.congTich += n;
  ctx.outcome?.changes.push(`Cống hiến +${n}`, `Công tích +${n}`);
}
/** Đóng trận của tông (gọi từ settle trong battle.ts). */
export function tongSettle(ctx: Ctx, end: BattleEnd, cause: { viec: string; cong: number; fac: string }): void {
  if (end !== 'thang') return;
  if (cause.viec === 'khao') {
    const d = tongOf(ctx.world, cause.fac);
    if (d && !ctx.run.tong) vao(ctx, d, false, 0);
    return;
  }
  if (ctx.run.tong?.fac === cause.fac) congThem(ctx, cause.cong);
}

// ---------- Đổi cống hiến ----------

/** Một kim giá tiệm đổi bằng chừng này cống hiến. */
export const CONG_MOI_KIM = 2;
export interface DoiHang { id: string; ten: string; cong: number; block?: string }
export function khoTong(run: RunState, world: World): DoiHang[] {
  const t = run.tong, d = t && tongOf(world, t.fac), here = tongAt(world, run.place);
  if (!t || !d || here?.fac.id !== t.fac) return [];
  const maxPham = d.loai === 'vhd' ? 4 : d.tier + 1, hdk = d.loai === 'vhd' || d.tier >= 3;
  return ITEMS.filter((i) => i.hs && i.gia && ((i.kind === 'thuoc' && (i.grade ?? 1) <= maxPham) || (hdk && i.kind === 'hdk'))).map((i) => {
    const cong = Math.ceil(i.gia! * CONG_MOI_KIM), block = run.active || run.battle ? 'Đang có việc dở.' : t.congHien < cong ? `Cần ${cong} cống hiến.` : undefined;
    return { id: i.id, ten: i.name, cong, ...(block && { block }) };
  });
}
export function doiCong(ctx: Ctx, id: string): void {
  const h = khoTong(ctx.run, ctx.world).find((x) => x.id === id);
  if (!h) throw new PlayerError('Kho tông không có món này.');
  if (h.block) throw new PlayerError(h.block);
  ctx.run.tong!.congHien -= h.cong;
  giveItem(ctx, id, 1);
  addLog(ctx, `Đổi ${h.ten} ở kho tông, ${h.cong} cống hiến.`);
}

/** Trưởng lão hộ săn: tốn cống hiến; sức trưởng lão theo cỡ tông (tông nhỏ Hồn Tông, tông vừa Hồn Đế, tông lớn và Võ Hồn Điện Hồn Đấu La). */
export const HO_SAN_CONG = 30;
const TRUONG_LAO = [0, 5, 7, 9];
export interface HoSanInfo { thay: { ten: string; realm: number }; cap: number; loai: HonThuDef[]; block?: string }
export function hoSanInfo(run: RunState, world: World): HoSanInfo | undefined {
  const t = run.tong, d = t && tongOf(world, t.fac), here = tongAt(world, run.place);
  // Chưa thức tỉnh (kiếp bắt đầu 5 tuổi): chưa có gì để săn hồn hoàn, không hiện việc nhờ hộ săn.
  if (!t || !d || here?.fac.id !== t.fac || run.player.hs?.chuaThuc) return undefined;
  const realm = d.loai === 'vhd' ? 9 : TRUONG_LAO[d.tier], cap = thayCap(realm), loai = HON_THU.filter((x) => x.chac && x.nam[0] <= cap);
  const ten = `Trưởng lão ${d.fac.name} (${REALMS[realm].n})`;
  const block = run.dead ? 'Kiếp này đã hết.' : run.active || run.battle ? 'Đang có việc dở.' : !fitCap(run) ? 'Chỉ nhờ hộ săn khi đã tới bình cảnh, cần hồn hoàn kế tiếp.'
    : run.player.injury >= 60 ? 'Thương thế còn nặng.' : !t.khach && t.congHien < HO_SAN_CONG ? `Cần ${HO_SAN_CONG} cống hiến.` : undefined;
  return { thay: { ten, realm }, cap, loai, ...(block && { block }) };
}
export function nhoHoSan(ctx: Ctx, loai: string, nam: number, huong: Huong): void {
  const info = hoSanInfo(ctx.run, ctx.world);
  if (!info) throw new PlayerError('Phải ở tông của mình mới nhờ được.');
  if (info.block) throw new PlayerError(info.block);
  const t = ctx.run.tong!;
  hoSan(ctx, info.thay, info.cap, info.loai, loai, nam, huong);
  // Khách khanh được hộ săn không mất cống hiến (phần đãi ngộ); đệ tử trả cống hiến.
  if (!t.khach) t.congHien -= HO_SAN_CONG;
}
/** Tóm tắt cho giao diện ở nơi khác. */
export const tongTen = (run: RunState, world: World): string | undefined => {
  const t = run.tong, d = t && tongOf(world, t.fac);
  return t && d ? `${d.fac.name}, ${tenBac(t, world)}, ${t.congHien} cống hiến, ${t.congTich} công tích, bổng lộc ${tien(luongThang(t, d))} mỗi tháng` : undefined;
};
