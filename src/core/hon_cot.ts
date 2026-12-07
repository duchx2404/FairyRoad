// Hồn cốt và hồn thú lớn của truyện (đợt H4, thiết kế docs/THE_GIOI_HON_SU.md mục 3.4).
// Hồn cốt: rơi khi hạ hồn thú (theo niên hạn; từ 10 vạn năm chắc chắn), cất được, dung hợp vào 7 vị trí.
// Mỗi khối tăng chỉ số theo vị trí và ban một hồn kỹ (từ 10 vạn năm ban hai). Phàm nhân dung hợp hồn cốt từ vạn năm thì có hồn lực.
// Hồn thú có tên: gặp khi săn ở đúng vùng, mỗi kiếp mỗi con một lần. Số liệu là đề xuất, đo lại bằng bot.
import { addLog, hsPos, PlayerError, type Ctx, type Player, type RunState } from './state.ts';
import { die, passTime } from './cultivation.ts';
import type { Rng } from './rng.ts';
import type { Ring } from './thuc_tinh.ts';
import { voHon } from './thuc_tinh.ts';
import type { HonThuGap, VungSan } from './hon_su.ts';
import { HON_THU, HON_THU_CO_TEN } from '../data/hon_su/hon_thu.ts';
import { COT_RIENG } from '../data/hon_su/cot_rieng.ts';
import type { HonThuCoTen, HonThuDef, Huong, NhomThu, Vung } from '../data/hon_su/kieu.ts';
import { hsLevel, topStage } from '../data/realms.ts';

/** Bảy vị trí hồn cốt theo cách gọi của truyện. */
export const VI_TRI = ['Đầu cốt', 'Khu cán cốt', 'Tả tí cốt', 'Hữu tí cốt', 'Tả thối cốt', 'Hữu thối cốt', 'Ngoại phụ hồn cốt'] as const;
export const VI_TAC_DUNG = ['tinh thần lực, hồn lực tối đa', 'khí huyết, thủ', 'công', 'công', 'tốc độ', 'tốc độ', 'mọi chỉ số, thêm hồn kỹ'] as const;
/** Trọng số vị trí khi rơi: ngoại phụ hiếm. */
const VI_W = [16, 16, 16, 16, 16, 16, 4];

/** Một khối hồn cốt. */
export interface Cot extends Ring {
  vi: number; // 0..6
  /** Đã hóa thần trang của thần vị này (vd Hải Thần, khảo 9 của Hải Thần Cửu Khảo). */
  than?: string;
  /** Hồn cốt riêng của truyện (data/hon_su/cot_rieng.ts): hồn kỹ đặt sẵn, năng lực riêng. */
  rieng?: string;
}
/** Bậc sức của một khối thần trang (hồn cốt thường tối đa bậc 4 ở trăm vạn năm). Đề xuất. */
export const THAN_TRANG_BAC = 6;
/** Đủ sáu món thần trang thân thể cùng một thần vị: mọi chỉ số thêm ngần này phần. Đề xuất. */
export const THAN_TRANG_BO = 0.1;

/** Tỉ lệ rơi hồn cốt theo niên hạn của con hồn thú đã hạ. */
export const dropChance = (nam: number): number => (nam >= 100000 ? 1 : nam >= 50000 ? 0.2 : nam >= 10000 ? 0.08 : nam >= 1000 ? 0.03 : 0);
/** Rơi theo niên hạn, có tên hay không cũng vậy: từ 10 vạn năm chắc chắn rơi. */
export function rollBone(rng: Rng, ring: Ring): Cot | undefined {
  if (!rng.chance(dropChance(ring.nam))) return undefined;
  return { ...ring, vi: rng.weighted([0, 1, 2, 3, 4, 5, 6], (i) => VI_W[i])! };
}
export const boneName = (c: Cot): string => (c.than ? `${c.than} thần trang: ${VI_TRI[c.vi]}` : `${VI_TRI[c.vi]} ${c.ten} ${c.nam.toLocaleString('vi-VN')} năm`);

/** Bậc sức của một khối: nghìn năm 1, vạn năm 2, 10 vạn 3, trăm vạn 4. */
export const boneTier = (nam: number): number => Math.max(1, Math.min(4, Math.log10(Math.max(1000, nam)) - 2));

/** Hệ số chỉ số từ các khối đã dung hợp. */
export function boneMods(cot: readonly (Cot | null)[] | undefined): { hp: number; def: number; atk: number; speed: number; mp: number; regen: number; ttl: number } {
  const m = { hp: 1, def: 1, atk: 1, speed: 1, mp: 0, regen: 0, ttl: 0 };
  for (const c of cot ?? []) {
    if (!c) continue;
    const t = c.than ? THAN_TRANG_BAC : boneTier(c.nam);
    // Đầu cốt chủ về tinh thần lực.
    if (c.vi === 0) { m.ttl += 3 * t; m.mp += 2 * t; m.regen += 0.2 * t; }
    else if (c.vi === 1) { m.hp *= 1 + 0.06 * t; m.def *= 1 + 0.06 * t; }
    else if (c.vi <= 3) m.atk *= 1 + 0.05 * t;
    else if (c.vi <= 5) m.speed *= 1 + 0.05 * t;
    else { m.hp *= 1 + 0.04 * t; m.def *= 1 + 0.04 * t; m.atk *= 1 + 0.04 * t; m.speed *= 1 + 0.04 * t; m.mp += 2 * t; m.ttl += t; }
  }
  // Đủ bộ sáu món thần trang thân thể cùng thần vị.
  const bo = (cot ?? []).slice(0, 6);
  if (bo.length === 6 && bo.every((c) => c?.than && c.than === bo[0]!.than)) {
    const k = 1 + THAN_TRANG_BO;
    m.hp *= k; m.def *= k; m.atk *= k; m.speed *= k;
  }
  m.ttl = Math.round(m.ttl);
  return m;
}

// ---------- Tinh thần lực ----------
// Gốc là chỉ số than (thiên phú, sự kiện tăng giảm); cộng thêm theo cảnh giới và hồn cốt (đầu cốt nhiều nhất).
// Dùng ở: trận (mê hoặc, hoảng sợ, phong ấn đọ tinh thần lực hai bên), hấp thu hồn hoàn từ vạn năm (đọ oán niệm).

/** Mỗi cảnh giới tinh thần lực thêm 1,5. */
export const ttlCanh = (realm: number): number => Math.round(1.5 * realm);
export interface TinhThan { goc: number; canh: number; cot: number; tong: number }
export function tinhThan(p: Player): TinhThan {
  const goc = p.stats.than, canh = ttlCanh(p.realm), cot = boneMods(p.hs?.cot).ttl;
  // Vọng Xuyên Thu Thủy Lộ (tiên thảo, tien_thao.ts): tinh thần lực +50%.
  const k = p.hs?.tienThao?.includes('vong_xuyen_thu_thuy_lo') ? 1.5 : 1;
  return { goc, canh, cot, tong: Math.round((goc + canh + cot) * k) };
}
/** Tinh thần lực hồn thú: ngang hồn sư cùng sức (r: cảnh giới có phần lẻ), trên 10 vạn năm còn tăng tiếp. */
export const ttlThu = (r: number, nam: number): number => Math.round(10 + 1.5 * r + (nam > 100000 ? 9 * Math.log10(nam / 100000) : 0));
/** Oán niệm của hồn hoàn: chỉ hồn thú từ vạn năm, không có nếu nó tự nguyện hiến tế. Vạn năm 17, 10 vạn 26, trăm vạn 35. */
export const oanNiem = (r: Ring): number => (r.hienTe || r.nam < 10000 ? 0 : Math.round(17 + 9 * Math.log10(r.nam / 10000)));
/** Xác suất oán niệm phản phệ: ngang tinh thần lực thì 10%, mỗi điểm thiếu thêm 5%, mỗi điểm dư bớt 5%. */
export const oanRisk = (oan: number, ttl: number): number => (oan ? Math.max(0, Math.min(0.9, (oan - ttl + 2) * 0.05)) : 0);
/** Tinh thần lực thiếu từ ngần này điểm thì phản phệ có thể mất mạng. */
export const OAN_CHET = 6;

/** Số tháng dung hợp theo niên hạn. */
export const fuseYears = (nam: number): number => (nam >= 100000 ? 0.5 : nam >= 10000 ? 0.25 : 1 / 12);

/** Mỗi thuộc tính (căn cốt, ngộ tính, tinh thần lực, khí vận) tăng ngần này khi hấp thu thành công một hồn hoàn hay dung hợp một
 *  khối hồn cốt (user 2026-12-07): niên hạn chia 10, lấy phần nguyên, ít nhất 1. 10 năm +1, 30 năm +3, 100 năm +10, 420 năm +42,
 *  429 năm +42, 1.000 năm +100, mười vạn năm +10.000. */
export const chiSoThem = (nam: number): number => Math.max(1, Math.floor(nam / 10));
/** Cộng mức tăng vào bốn thuộc tính, ghi dòng thay đổi vào kết quả. */
export function tangChiSo(ctx: Ctx, nam: number): void {
  const them = chiSoThem(nam), p = ctx.run.player;
  for (const k of ['can', 'ngo', 'than', 'khi'] as const) p.stats[k] += them;
  ctx.outcome?.changes.push(`Căn cốt, ngộ tính, tinh thần lực, khí vận +${them.toLocaleString("vi-VN")}`);
}

/** Dung hợp khối thứ i trong túi vào vị trí của nó; vị trí đã có thì khối cũ vỡ mất. Không giới hạn theo căn cốt hay tinh thần lực
 *  (user 2026-12-07). */
export function fuse(ctx: Ctx, i: number): void {
  const p = ctx.run.player, hs = p.hs;
  const c = hs?.cotTui?.[i];
  if (!hs || !c) throw new PlayerError('Không có khối hồn cốt này.');
  if (hs.cot?.[c.vi]?.than) throw new PlayerError(`${VI_TRI[c.vi]} đã hóa thần trang, không thay được.`);
  hs.cotTui!.splice(i, 1);
  passTime(ctx, fuseYears(c.nam));
  if (ctx.run.dead) return;
  const cot = (hs.cot ??= Array(7).fill(null));
  const old = cot[c.vi];
  cot[c.vi] = c;
  ctx.outcome = { title: 'Dung hợp hồn cốt', choice: boneName(c), result: 'success', text: [`${VI_TRI[c.vi]} hòa vào xương cốt ngươi.`], changes: [], items: [] };
  if (old) ctx.outcome.text.push(`Khối cũ (${boneName(old)}) bị đẩy ra, vỡ thành bột.`);
  addLog(ctx, `Dung hợp ${boneName(c)}.`, 'mark');
  // Hồn cốt cũng cải tạo cả người: bốn thuộc tính tăng theo niên hạn như hồn hoàn.
  tangChiSo(ctx, c.nam);
  // Cơ duyên: phàm nhân không có hồn lực, dung hợp hồn cốt từ vạn năm thì hồn lực sinh ra.
  if (p.realm === 0 && p.progress <= 0 && c.nam >= 10000) {
    const lv = c.nam >= 100000 ? 10 : 5;
    Object.assign(p, hsPos(lv));
    ctx.outcome.text.push(`Sức sống của hồn cốt chảy khắp người ngươi. Lần đầu tiên, ngươi cảm thấy hồn lực: cấp ${hsLevel(p.realm, p.stage)}.`);
    addLog(ctx, `Nhờ hồn cốt, hồn lực sinh ra: cấp ${lv}.`, 'good');
    return;
  }
  // Hồn cốt cũng tăng hồn lực, niên hạn càng cao càng nhiều (không vượt bình cảnh).
  const s = honLucText(themHonLuc(p, honLucThem(c.nam)), p);
  if (s) ctx.outcome.text.push(s);
}

// ---------- Hồn lực từ hồn hoàn, hồn cốt ----------

/** Số cấp hồn lực có được theo niên hạn; giữa các mốc nội suy theo log. */
const HL_BANG: readonly [number, number][] = [[10, 0.1], [100, 0.3], [1000, 0.8], [10000, 2], [100000, 5], [1000000, 10]];
export function honLucThem(nam: number): number {
  const x = Math.log10(Math.max(10, nam));
  for (let i = 1; i < HL_BANG.length; i++) {
    const [n0, v0] = HL_BANG[i - 1], [n1, v1] = HL_BANG[i];
    if (nam <= n1) return v0 + ((v1 - v0) * (x - Math.log10(n0))) / (Math.log10(n1) - Math.log10(n0));
  }
  return HL_BANG.at(-1)![1];
}
/** Cộng hồn lực (tính bằng cấp) nhưng không vượt bình cảnh của cảnh giới đang ở. Trả số cấp thực có. */
export function themHonLuc(p: Player, lv: number): number {
  if (p.realm <= 0 || lv <= 0) return 0;
  const top = topStage(p.realm), pos = p.stage + Math.min(1, p.progress), to = Math.min(top + 1, pos + lv);
  const stage = Math.min(top, Math.floor(to + 1e-9));
  Object.assign(p, { stage, progress: Math.min(1, to - stage) });
  return to - pos;
}
/** Lời báo phần hồn lực vừa có. */
export const honLucText = (got: number, p: Player): string =>
  got >= 0.05 ? `Hồn lực tăng ${got.toLocaleString('vi-VN', { maximumFractionDigits: 1 })} cấp: nay cấp ${hsLevel(p.realm, p.stage)}${p.stage >= topStage(p.realm) && p.progress >= 1 ? ', đã tới bình cảnh' : ''}.` : '';

// ---------- Cánh ----------

/** Ngoại phụ hồn cốt dạng cánh: lấy từ hồn thú có cánh (loài chim, hoặc tên có chữ Dực). */
export function laCanh(c: Cot): boolean {
  if (c.vi !== 6) return false;
  return HON_THU.find((x) => x.id === c.loai)?.nhom === 'dieu' || /Dực/.test(c.ten);
}
/** Khối này cho bay được: ngoại phụ dạng cánh, hoặc hồn cốt riêng có phi hành (Lam Ngân Hoàng của A Ngân). */
export const bayDuoc = (c: Cot): boolean => laCanh(c) || !!(c.rieng && COT_RIENG[c.rieng]?.bay);
/** Có hồn cốt bay được đã dung hợp thì bay được, cấp thấp cũng vậy. */
export const coCanh = (p: Player): boolean => !!p.hs?.cot?.some((c) => c && bayDuoc(c));
/** Cảnh giới tính tốc độ đi đường: bay được thì đi nhanh như Phong Hào. */
export const flyRealm = (p: Player): number => (coCanh(p) ? Math.max(p.realm, 10) : p.realm);
/** Bay được thì bỏ chạy dễ hơn. */
export const FLEE_CANH = 0.25;

// ---------- Tách hồn cốt ----------

export type CachTach = 'tu' | 'cuop';
/** Thương thế khi tách theo vị trí (đầu, khu cán, tả tí, hữu tí, tả thối, hữu thối, ngoại phụ): tự tách nhẹ hơn bị cướp; đầu cốt và khu cán cốt nặng nhất. */
export const TACH_THUONG: Record<CachTach, readonly number[]> = { tu: [50, 45, 20, 20, 20, 20, 30], cuop: [90, 80, 40, 40, 40, 40, 55] };
/** Tự tách mất một tháng. */
export const TACH_YEARS = 1 / 12;

/** Vì sao chưa tự tách được khối ở vị trí vi. */
export function tachBlock(run: RunState, vi: number): string | undefined {
  const p = run.player, c = p.hs?.cot?.[vi];
  if (run.dead) return 'Kiếp này đã hết.';
  if (!c) return 'Vị trí này chưa có hồn cốt.';
  if (c.than) return `${VI_TRI[vi]} đã hóa ${c.than} thần trang, liền với thần cách, không tách được.`;
  if (p.injury + TACH_THUONG.tu[vi] >= 100) return `Thương thế đang ${Math.round(p.injury)}; tách ${VI_TRI[vi].toLowerCase()} lúc này là mất mạng.`;
  return undefined;
}
/** Tách khối ở vị trí vi ra khỏi người. Tự tách thì cất lại vào túi; bị cướp thì mất. Thương thế theo vị trí và cách tách; quá nặng thì chết. */
export function tachCot(ctx: Ctx, vi: number, cach: CachTach): Cot | undefined {
  const p = ctx.run.player, cot = p.hs?.cot, c = cot?.[vi];
  if (!c) return undefined;
  if (cach === 'tu') {
    const why = tachBlock(ctx.run, vi);
    if (why) throw new PlayerError(why);
    passTime(ctx, TACH_YEARS);
    if (ctx.run.dead) return undefined;
  }
  cot![vi] = null;
  const hurt = TACH_THUONG[cach][vi];
  p.injury = Math.min(100, p.injury + hurt);
  const o = (ctx.outcome ??= { title: cach === 'tu' ? 'Tách hồn cốt' : 'Bị cướp hồn cốt', choice: boneName(c), text: [], changes: [], items: [] });
  if (cach === 'tu') {
    (p.hs!.cotTui ??= []).push(c);
    o.result = 'success';
    o.text.push(`Ngươi tự bóc ${VI_TRI[vi].toLowerCase()} khỏi xương cốt mình. Khối hồn cốt nằm trong tay, máu chưa cầm.`);
    addLog(ctx, `Tự tách ${boneName(c)}.`, 'mark');
  } else {
    o.text.push(`${VI_TRI[vi]} của ngươi bị moi ra khỏi người.`);
    addLog(ctx, `Bị cướp ${boneName(c)}.`, 'bad');
  }
  o.changes.push(`Thương thế +${hurt}`);
  if (p.injury >= 100) die(ctx, cach === 'tu' ? `tự tách ${VI_TRI[vi].toLowerCase()}` : `bị moi ${VI_TRI[vi].toLowerCase()}`);
  return c;
}
/** Bị cướp hồn cốt: kẻ cướp nhắm khối quý nhất (niên hạn cao nhất; ngang thì đầu, khu cán trước). */
export function biCuop(ctx: Ctx): Cot | undefined {
  const cot = ctx.run.player.hs?.cot ?? [];
  let vi = -1;
  // Thần trang liền với thần cách: không moi ra được.
  cot.forEach((c, i) => { if (c && !c.than && (vi < 0 || c.nam > cot[vi]!.nam)) vi = i; });
  return vi < 0 ? undefined : tachCot(ctx, vi, 'cuop');
}

/** Tự tách một khối giao cho người khác (nộp để được đi, hay bán): kem = khối niên hạn thấp nhất (ngang thì chỗ ít đau trước), quy = khối niên hạn cao nhất.
 *  Bị thương như tự tách, không mất thời gian riêng (thời gian theo sự kiện); khối ấy không về túi. */
export function nopCot(ctx: Ctx, pick: 'kem' | 'quy'): Cot | undefined {
  const p = ctx.run.player, cot = p.hs?.cot ?? [];
  let vi = -1;
  cot.forEach((c, i) => {
    if (!c) return;
    const o = cot[vi];
    if (vi < 0 || (pick === 'kem' ? c.nam < o!.nam || (c.nam === o!.nam && TACH_THUONG.tu[i] < TACH_THUONG.tu[vi]) : c.nam > o!.nam)) vi = i;
  });
  if (vi < 0) return undefined;
  const c = cot[vi]!, hurt = TACH_THUONG.tu[vi];
  cot[vi] = null;
  p.injury = Math.min(100, p.injury + hurt);
  ctx.outcome?.changes.push(`Mất ${boneName(c)}`, `Thương thế +${hurt}`);
  addLog(ctx, `Tự tách ${boneName(c)} giao đi.`, 'bad');
  if (p.injury >= 100) die(ctx, `tự tách ${VI_TRI[vi].toLowerCase()}`);
  return c;
}

/** Người thật bị cướp hồn cốt: hảo cảm tụt ngần này (tới đáy là -100). */
export const CUOP_HAO_CAM = 80;
/** Cướp khối thứ i trong danh sách hồn cốt của kẻ vừa thua (còn sống). Kẻ ấy bị thương nặng theo vị trí; người thật thì hận ngươi. */
export function cuopNguoi(ctx: Ctx, i: number): void {
  const { run } = ctx, list = run.cuopCot, x = list?.[i];
  if (!x) throw new PlayerError('Không còn khối hồn cốt nào để cướp.');
  list!.splice(i, 1);
  if (!list!.length) delete run.cuopCot;
  (run.player.hs!.cotTui ??= []).push(x.cot);
  const vi = VI_TRI[x.cot.vi].toLowerCase();
  ctx.outcome = { title: 'Cướp hồn cốt', choice: boneName(x.cot), result: 'success', text: [`Ngươi moi ${vi} khỏi người ${x.ten} khi kẻ ấy còn nằm dưới đất. ${x.cot.vi <= 1 ? 'Người ấy ngất lịm, sống chết khó nói.' : 'Người ấy gào lên rồi lả đi.'}`], changes: [], items: [] };
  addLog(ctx, `Cướp ${boneName(x.cot)} của ${x.ten}.`, 'bad');
  const n = x.npc ? run.npcs[x.npc] : undefined;
  if (n) {
    (n.matCot ??= []).push(x.cot.vi);
    const old = n.affinity;
    n.affinity = Math.max(-100, n.affinity - CUOP_HAO_CAM);
    ctx.outcome.changes.push(`${n.name}: hảo cảm ${n.affinity - old}`);
  }
}

// ---------- Hồn cốt của hồn sư khác ----------

/** Mỗi vị trí có hồn cốt với xác suất theo cảnh giới (ngoại phụ hiếm gấp bốn). Niên hạn khối quanh niên hạn các vòng của người ấy. */
const NPC_COT = (realm: number): number => (realm >= 10 ? 0.25 : realm >= 8 ? 0.12 : realm >= 6 ? 0.05 : realm >= 4 ? 0.02 : 0);
export function npcCot(rng: Rng, realm: number, rings: readonly Ring[]): (Cot | null)[] | undefined {
  const p = NPC_COT(realm);
  if (!p || !rings.length) return undefined;
  const cot = VI_TRI.map((_, vi): Cot | null => {
    if (!rng.chance(vi === 6 ? p / 4 : p)) return null;
    const loai = rng.pick(HON_THU.filter((t) => t.chac))!, r = rng.pick(rings)!;
    return { loai: loai.id, ten: loai.ten, nam: Math.round(r.nam * rng.range(0.8, 1.5)), huong: rng.pick(loai.huong) ?? r.huong, vi };
  });
  return cot.some(Boolean) ? cot : undefined;
}

// ---------- Hồn thú có tên ----------

/** Vùng săn của từng hồn thú có tên (theo chữ ghi nơi ở trong dữ liệu). */
export function vungTen(t: HonThuCoTen): Vung {
  const v = t.vung;
  if (v.startsWith('Cực Bắc')) return 'cuc_bac';
  if (v.startsWith('Tà Ma')) return 'ta_ma';
  if (v.startsWith('Biển')) return 'bien';
  if (v.includes('lõi')) return 'td_loi';
  if (v.startsWith('Tinh Đấu')) return 'td_giua';
  return 'khong_ro';
}
const flagTen = (id: string) => `thu_ten:${id}`;
/** Hồn thú có tên kiếp này chưa gặp (mỗi kiếp một lần mỗi con). */
export const tenConGap = (run: RunState, id: string): boolean => !run.flags[flagTen(id)];
/** Hồn thú có tên còn gặp được ở vùng này trong kiếp này. */
export const namedHere = (run: RunState, v: VungSan): HonThuCoTen[] => HON_THU_CO_TEN.filter((t) => vungTen(t) === v && !run.flags[flagTen(t.id)]);
export const markNamed = (run: RunState, id: string, how: 'gap' | 'chet'): void => { run.flags[flagTen(id)] = how; };
/** Xác suất mỗi lần săn ở vùng có hồn thú có tên thì gặp một con. */
export const NAMED_CHANCE = 0.05;

/** Đổi hồn thú có tên thành con gặp trong trận: hình theo loài nếu có, hướng theo võ hồn bản thể. */
export function namedGap(rng: Rng, t: HonThuCoTen): HonThuGap {
  const loai: HonThuDef | undefined = HON_THU.find((x) => x.id === t.loai || x.voHon === t.loai);
  const vh = voHon(t.loai);
  const huong: Huong = rng.pick(loai?.huong ?? vh?.hop ?? ['cuong_cong'])!;
  const nhom: NhomThu = loai?.nhom ?? (vh?.nhom === 'thuc' ? 'thuc' : 'thu');
  const def: HonThuDef = loai ? { ...loai, ten: t.ten } : { id: t.loai, ten: t.ten, nhom, vung: [vungTen(t)], nam: [t.nam, t.nam], huong: [huong], bo: '1', chac: true, noi: t.vung, ghi: t.ghi };
  return { loai: { ...def, id: def.id, ten: t.ten }, nam: t.nam, huong, named: t.id };
}
