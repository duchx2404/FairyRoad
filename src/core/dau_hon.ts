// Thế giới hồn sư, đợt H5b: đấu hồn trường (thiết kế docs/THE_GIOI_HON_SU.md mục 0.5).
// Đề xuất đã trình, user cho làm (2026-12-06): đấu 1–1 với người cùng tầm cấp, thua không chết, đăng ký biệt hiệu,
// bậc huy chương theo số trận thắng (Thiết → Đồng → Ngân → Kim → Tử Kim → Kim Cương), bậc cao thưởng lớn, được tự cược trận mình.
// Đấu đôi cùng một người trong chiến đội; user thêm (2026-12-06): đấu đội nhiều người, bảng xếp hạng đấu hồn giữa các thành.
// Số liệu là đề xuất, đo lại bằng bot.
import { humanFoes, startBattle } from './battle.ts';
import type { BattleEnd, Unit } from './battle-types.ts';
import { passTime } from './cultivation.ts';
import { chienDoi, doiUnits, type HocVien } from './hoc_vien.ts';
import { keyed } from './rng.ts';
import { addLog, hsPos, PlayerError, type Ctx, type RunState } from './state.ts';
import { roundTien, tien } from './tien.ts';
import type { World } from './world.ts';
import { hsLevel } from '../data/realms.ts';

/** Đấu hồn trường có ở mọi thành và kinh đô (như các sự kiện đã viết). */
export const coDauHon = (world: World, place: string): boolean => ['thanh', 'kinh'].includes(world.place(place).kind);

export interface DauHonState {
  bietHieu: string;
  thang: number;
  thua: number;
  /** Chuỗi thắng liền hiện tại. */
  chuoi: number;
  /** Điểm đấu hồn: tổng (bảng toàn đại lục) và theo từng thành (bảng của thành ấy). */
  diem?: number;
  thanh?: Record<string, number>;
  /** Năm gần nhất đã xét thưởng bảng xếp hạng. */
  xet?: number;
}
/** Bậc huy chương: số trận thắng cần có (đơn, đôi, đội tính chung). */
export const HUY_CHUONG = ['Thiết', 'Đồng', 'Ngân', 'Kim', 'Tử Kim', 'Kim Cương'] as const;
export const HC_THANG = [0, 10, 30, 70, 150, 300];
export const bacOf = (thang: number): number => HC_THANG.filter((x) => thang >= x).length - 1;
/** Thưởng mỗi trận thắng (kim) theo bậc, nhân thêm theo đại cảnh giới (người mạnh đánh trận lớn hơn). */
export const THUONG = [0.5, 1, 2, 4, 8, 15];
export const thuong = (bac: number, realm: number): number => roundTien(THUONG[bac] * (1 + 0.25 * Math.max(0, realm - 1)));
/** Đối thủ: hồn sư cùng tầm cấp (±3), sức thường (×1), hồn kỹ đủ 100%. User chốt 2026-12-06: không nhân chỉ số đối thủ nữa
 *  (bản trước nhân ×0,95–1,2 theo huy chương và +5% mỗi đại cảnh giới để bù hồn kỹ NPC chỉ 75%). */
const DOI_THU_K = 1;
/** Cược: thắng ăn 9 phần 10 tiền cược (đấu hồn trường giữ 1 phần), thua mất cả; tối đa theo bậc. */
export const AN_CUOC = 0.9;
export const CUOC_MAX = [5, 10, 25, 60, 150, 400];
export const TRAN_TIME = 1 / 12;
const BH_MIN = 2, BH_MAX = 20;

/** Kiểu trận: đơn, đôi (một đồng đội), đội (cả chiến đội, từ 3 người), khiêu chiến một người trên bảng xếp hạng của thành. */
export type KieuTran = 'don' | 'doi' | 'doi_hinh' | 'thach';
/** Đấu đôi thưởng gấp rưỡi; đấu đội thưởng nửa phần mỗi người trong đội (7 người = gấp 3,5). */
export const DOI_THUONG = 1.5;
export const DOI_HINH_MIN = 3;
export const doiHinhThuong = (n: number): number => n / 2;
/** Điểm đấu hồn: thắng 10 × (bậc + 1) × hệ số kiểu trận, thua trừ 5. */
const DIEM_KIEU: Record<KieuTran, number> = { don: 1, doi: 1.5, doi_hinh: 2, thach: 3 };
export const diemThang = (bac: number, kieu: KieuTran): number => Math.round(10 * (bac + 1) * DIEM_KIEU[kieu]);
export const DIEM_THUA = 5;

export const dauHon = (run: RunState): DauHonState | undefined => run.dh;

export interface DauHonInfo { dh?: DauHonState; bac: number; thuong: number; cuocMax: number; block?: string; dangKyBlock?: string }
export function dauHonInfo(run: RunState, world: World): DauHonInfo | undefined {
  if (!coDauHon(world, run.place)) return undefined;
  const p = run.player, dh = run.dh, bac = dh ? bacOf(dh.thang) : 0;
  const busy = run.dead ? 'Kiếp này đã hết.' : run.active || run.battle ? 'Đang có việc dở.' : undefined;
  const hon = !p.hs || (p.realm === 0 && p.progress <= 0) ? 'Đấu hồn trường chỉ nhận hồn sư.' : undefined;
  const dangKyBlock = busy ?? hon ?? (dh ? 'Đã có biệt hiệu.' : undefined);
  const block = busy ?? hon ?? (!dh ? 'Phải đăng ký biệt hiệu trước.' : p.injury >= 60 ? 'Thương thế còn nặng, quản sự không cho lên đài.' : undefined);
  return { ...(dh && { dh }), bac, thuong: thuong(bac, p.realm), cuocMax: CUOC_MAX[bac], ...(block && { block }), ...(dangKyBlock && { dangKyBlock }) };
}

export function dangKy(ctx: Ctx, bietHieu: string): void {
  const info = dauHonInfo(ctx.run, ctx.world), ten = bietHieu.trim().replace(/\s+/g, ' ');
  if (!info) throw new PlayerError('Nơi này không có đấu hồn trường.');
  if (info.dangKyBlock) throw new PlayerError(info.dangKyBlock);
  if (ten.length < BH_MIN || ten.length > BH_MAX) throw new PlayerError(`Biệt hiệu từ ${BH_MIN} tới ${BH_MAX} chữ.`);
  ctx.run.dh = { bietHieu: ten, thang: 0, thua: 0, chuoi: 0, diem: 0, thanh: {}, xet: Math.floor(ctx.run.year) };
  addLog(ctx, `Đăng ký ở đấu hồn trường với biệt hiệu "${ten}", nhận huy chương ${HUY_CHUONG[0]} đấu hồn.`, 'mark');
}

/** Một đối thủ hồn sư quanh một cấp (±3). */
function doiThu(ctx: Ctx, level: number, key: string): Unit {
  const { realm, stage } = hsPos(Math.max(1, level + ctx.rng.int(-3, 3)));
  const [u] = humanFoes(ctx, { realm, stage: () => stage, k: DOI_THU_K, n: 1, place: ctx.world.place(ctx.run.place) });
  return { ...u, key };
}

/** Lên đài: đơn; đôi (ban = mã một đồng đội); đội (ban = 'doi_hinh': cả chiến đội từ 3 người). cuoc = kim tự cược vào mình. */
export function lenDai(ctx: Ctx, cuoc: number, ban?: string): void {
  const { run, world } = ctx, info = dauHonInfo(run, world);
  if (!info) throw new PlayerError('Nơi này không có đấu hồn trường.');
  if (info.block) throw new PlayerError(info.block);
  const doi = chienDoi(run), hinh = ban === 'doi_hinh';
  const dd = ban && !hinh ? doi.find((x) => !x.ta && x.id === ban) : undefined;
  if (ban && !hinh && !dd) throw new PlayerError('Người này không ở trong chiến đội của ngươi.');
  if (hinh && doi.length < DOI_HINH_MIN) throw new PlayerError(`Đấu đội cần chiến đội từ ${DOI_HINH_MIN} người.`);
  const c = datCuoc(run, info, cuoc);
  passTime(ctx, TRAN_TIME);
  if (run.dead) return;
  run.player.stones = roundTien(run.player.stones - c);
  // Mỗi người bên ta có một đối thủ quanh cấp của người ấy.
  const p = run.player, ta: HocVien[] = hinh ? doi : dd ? [doi[0], dd] : [doi[0]];
  const foes = ta.map((x, i) => doiThu(ctx, i === 0 ? hsLevel(p.realm, p.stage) : x.level, `d${i + 1}`));
  addLog(ctx, `Lên đài ở đấu hồn trường${hinh ? `, đấu đội ${ta.length} người` : dd ? `, đấu đôi cùng ${dd.ten}` : ''}${c ? `, tự cược ${tien(c)}` : ''}.`);
  startBattle(ctx, { cause: { by: 'dau_hon', cuoc: c, ...(dd && { doi: true }), ...(hinh && { nhom: ta.length }) }, foes, ...(ta.length > 1 && { allies: doiUnits(ctx, ta) }), lethal: false, noFlee: true });
}
function datCuoc(run: RunState, info: DauHonInfo, cuoc: number): number {
  const c = roundTien(Math.max(0, cuoc || 0));
  if (c > info.cuocMax) throw new PlayerError(`Huy chương ${HUY_CHUONG[info.bac]} chỉ được cược tối đa ${tien(info.cuocMax)}.`);
  if (c > run.player.stones) throw new PlayerError('Không đủ tiền cược.');
  return c;
}

/** Đóng trận đấu hồn (gọi từ settle trong battle.ts). */
export function dauHonSettle(ctx: Ctx, end: BattleEnd, cause: { cuoc: number; doi?: boolean; nhom?: number; thach?: string }): void {
  const { run } = ctx, dh = run.dh, out = ctx.outcome!, p = run.player;
  if (!dh) return;
  const kieu: KieuTran = cause.thach ? 'thach' : cause.nhom ? 'doi_hinh' : cause.doi ? 'doi' : 'don', cuoc = cause.cuoc;
  const bac0 = bacOf(dh.thang), noi = run.place;
  const diem = (d: number): void => {
    dh.diem = Math.max(0, (dh.diem ?? 0) + d);
    (dh.thanh ??= {})[noi] = Math.max(0, (dh.thanh[noi] ?? 0) + d);
    out.changes.push(`Điểm đấu hồn ${d >= 0 ? '+' : ''}${d}`);
  };
  if (end === 'thang') {
    const k = kieu === 'doi' ? DOI_THUONG : kieu === 'doi_hinh' ? doiHinhThuong(cause.nhom!) : 1;
    const got = roundTien(thuong(bac0, p.realm) * k), an = roundTien(cuoc * (1 + AN_CUOC));
    dh.thang++;
    dh.chuoi++;
    p.stones = roundTien(p.stones + got + an);
    out.changes.push(`Thưởng trận ${tien(got)}`, ...(cuoc ? [`Tiền cược về ${tien(an)}`] : []));
    diem(diemThang(bac0, kieu));
    const bac = bacOf(dh.thang);
    if (bac > bac0) {
      out.text.push(`Đủ ${HC_THANG[bac]} trận thắng: "${dh.bietHieu}" lên huy chương ${HUY_CHUONG[bac]} đấu hồn.`);
      addLog(ctx, `Lên huy chương ${HUY_CHUONG[bac]} đấu hồn.`, 'good');
    }
    if (kieu === 'thach') out.text.push('Ngươi hạ được người trên bảng xếp hạng, khán đài đứng cả dậy.');
  } else {
    dh.thua++;
    dh.chuoi = 0;
    if (end === 'hoa' && cuoc) { p.stones = roundTien(p.stones + cuoc); out.changes.push(`Trả lại tiền cược ${tien(cuoc)}`); }
    else if (cuoc) out.changes.push(`Mất tiền cược ${tien(cuoc)}`);
    if (end === 'thua') diem(-DIEM_THUA);
  }
}

// ---------- Bảng xếp hạng ----------

/** Một đấu hồn sư trên bảng (NPC sinh theo seed, đổi theo năm; hoặc chính người chơi). */
export interface DauHonSu { id: string; ten: string; level: number; diem: number; place: string; ta?: boolean }
/** Mỗi thành có từng này đấu hồn sư hàng đầu; kinh đô đông hơn, mạnh hơn. */
const BANG_N = { thanh: 8, kinh: 12 } as const;
const BANG_CAP = { thanh: [10, 60], kinh: [20, 85] } as const;
const BANG_DIEM = { thanh: 25, kinh: 40 } as const;

function npcBang(run: RunState, world: World, place: string): DauHonSu[] {
  const pl = world.place(place), kind = pl.kind === 'kinh' ? 'kinh' : 'thanh', y = Math.floor(run.year), names = world.def.names;
  return Array.from({ length: BANG_N[kind] }, (_, i) => {
    const rng = keyed(run.seed, 'bang_dau_hon', place, y, i), [lo, hi] = BANG_CAP[kind], level = Math.round(lo + (hi - lo) * rng.next() ** 1.4);
    const gender = rng.chance(0.5) ? 'nam' : 'nu';
    return { id: `${place}#${y}.${i}`, ten: `${rng.pick(names.family)} ${rng.pick(gender === 'nam' ? names.nam : names.nu)}`, level, diem: Math.round(level * BANG_DIEM[kind] * rng.range(0.6, 1.4)), place };
  });
}
const me = (run: RunState, diem: number, place: string): DauHonSu => ({ id: 'ta', ten: `${run.dh!.bietHieu} (ngươi)`, level: hsLevel(run.player.realm, run.player.stage), diem, place, ta: true });
const xep = (a: DauHonSu, b: DauHonSu): number => b.diem - a.diem || Number(!!b.ta) - Number(!!a.ta);

/** Bảng của một thành: đấu hồn sư hàng đầu ở đó, người chơi chen vào theo điểm kiếm được ở thành ấy. */
export function bangThanh(run: RunState, world: World, place = run.place): DauHonSu[] {
  if (!coDauHon(world, place)) return [];
  const list = npcBang(run, world, place), d = run.dh?.thanh?.[place] ?? 0;
  return [...list, ...(run.dh && d > 0 ? [me(run, d, place)] : [])].sort(xep);
}
/** Bảng toàn đại lục: ba người đứng đầu mỗi thành, người chơi theo tổng điểm. */
export const BANG_DAI_LUC = 20;
export function bangDaiLuc(run: RunState, world: World): DauHonSu[] {
  const all = world.def.places.filter((p) => coDauHon(world, p.id)).flatMap((p) => npcBang(run, world, p.id).sort(xep).slice(0, 3));
  return [...all, ...(run.dh && (run.dh.diem ?? 0) > 0 ? [me(run, run.dh.diem!, run.place)] : [])].sort(xep);
}

/** Khiêu chiến một người xếp trên mình ở bảng của thành đang đứng (một tháng, không mất mạng). */
export function thachBlock(run: RunState, world: World, id: string): string | undefined {
  const info = dauHonInfo(run, world);
  if (!info) return 'Nơi này không có đấu hồn trường.';
  if (info.block) return info.block;
  const bang = bangThanh(run, world), i = bang.findIndex((x) => x.id === id), mine = bang.findIndex((x) => x.ta);
  if (i < 0 || bang[i].ta) return 'Không có người này trên bảng.';
  if (mine >= 0 && i > mine) return 'Chỉ khiêu chiến người xếp trên mình.';
  return undefined;
}
export function khieuChien(ctx: Ctx, id: string, cuoc = 0): void {
  const { run, world } = ctx, why = thachBlock(run, world, id);
  if (why) throw new PlayerError(why);
  const info = dauHonInfo(run, world)!, t = bangThanh(run, world).find((x) => x.id === id)!, c = datCuoc(run, info, cuoc);
  passTime(ctx, TRAN_TIME);
  if (run.dead) return;
  run.player.stones = roundTien(run.player.stones - c);
  // Người trên bảng đánh đúng cấp của mình, không dao động.
  const { realm, stage } = hsPos(t.level), [u] = humanFoes(ctx, { realm, stage: () => stage, k: DOI_THU_K, n: 1, place: world.place(run.place), name: t.ten });
  addLog(ctx, `Khiêu chiến ${t.ten} trên bảng đấu hồn${c ? `, tự cược ${tien(c)}` : ''}.`);
  startBattle(ctx, { cause: { by: 'dau_hon', cuoc: c, thach: t.id }, foes: [{ ...u, key: 'd1' }], lethal: false, noFlee: true });
}

/** Thưởng đầu năm theo bảng: top 3 toàn đại lục, đứng đầu một thành (gọi trong passTime). */
export const THUONG_DAI_LUC = [100, 50, 25];
export const THUONG_THANH = 10;
export function dauHonTick(ctx: Ctx): void {
  const { run, world } = ctx, dh = run.dh, y = Math.floor(run.year);
  if (!dh || (dh.xet ?? y) >= y) { if (dh && dh.xet === undefined) dh.xet = y; return; }
  dh.xet = y;
  let got = 0;
  const lines: string[] = [];
  const r = bangDaiLuc(run, world).findIndex((x) => x.ta);
  if (r >= 0 && r < THUONG_DAI_LUC.length) { got += THUONG_DAI_LUC[r]; lines.push(`hạng ${r + 1} toàn đại lục`); }
  for (const place of Object.keys(dh.thanh ?? {})) {
    if (bangThanh(run, world, place)[0]?.ta) { got += THUONG_THANH; lines.push(`đứng đầu ${world.place(place).name}`); }
  }
  if (!got) return;
  run.player.stones = roundTien(run.player.stones + got);
  addLog(ctx, `Thưởng bảng đấu hồn năm ${y} (${lines.join(', ')}): ${tien(got)}.`, 'good');
}
