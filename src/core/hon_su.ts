// Thế giới hồn sư: hồn thú theo vùng, niên hạn, hồn hoàn và hấp thu (thiết kế docs/THE_GIOI_HON_SU.md mục 3.4).
// Số liệu (giới hạn niên hạn mỗi vòng, rủi ro, niên hạn theo vùng) là đề xuất, đo lại bằng bot.
import { atPeak, die } from './cultivation.ts';
import { honLucText, honLucThem, OAN_CHET, oanNiem, oanRisk, themHonLuc, tinhThan, ttlCanh } from './hon_cot.ts';
import type { Rng } from './rng.ts';
import { addLog, PlayerError, type Ctx, type Player, type RunState } from './state.ts';
import type { Ring } from './thuc_tinh.ts';
import { congDu, vongDu, vongThem } from './tien_thao.ts';
import type { PlaceDef, World } from './world.ts';
import { HON_THU } from '../data/hon_su/hon_thu.ts';
import type { HonThuDef, Vung } from '../data/hon_su/kieu.ts';
import { hsLevel, LAST_STAGE, WORLD_CAP } from '../data/realms.ts';

/** Vùng săn: vùng của truyện, hoặc 'hoang' = rừng núi thường (hồn thú niên hạn thấp). */
export type VungSan = Vung | 'hoang';

/** Loại nơi có hồn thú ở rừng núi thường. */
const WILD = ['hang', 'rung', 'nui', 'coc', 'dong', 'dam', 'samac', 'dao', 'khoang', 'ditich', 'bicanh'];

/** Vùng săn của một nơi; không có hồn thú thì undefined. */
export function vungOf(place: PlaceDef, world: World): VungSan | undefined {
  const n = place.name, region = world.def.regions?.find((r) => r.id === place.region)?.name ?? '';
  if (n.startsWith('Liệp Hồn')) return 'liep_hon';
  if (n.startsWith('Lạc Nhật') || n.startsWith('Băng Hỏa')) return 'lac_nhat';
  if (n === 'Băng Hải') return 'bang_hai';
  if (!WILD.includes(place.kind) && place.kind !== 'tong') return undefined;
  if (region.startsWith('Tinh Đấu')) return n.includes('lõi') || place.danger >= 5 ? 'td_loi' : n.includes('giữa') || place.danger >= 3 ? 'td_giua' : 'td_ngoai';
  if (region.startsWith('Cực Bắc')) return 'cuc_bac';
  if (region.startsWith('Tà Ma')) return 'ta_ma';
  if (region.startsWith('Hải Thần')) return place.kind === 'tong' ? undefined : 'bien';
  return place.kind === 'tong' ? undefined : 'hoang';
}

/** Niên hạn hồn thú gặp được theo vùng (rừng núi thường thì theo độ hiểm). */
const NAM_VUNG: Record<Vung, [number, number]> = {
  liep_hon: [10, 1000], td_ngoai: [10, 2000], td_giua: [1000, 20000], td_loi: [10000, 100000], lac_nhat: [100, 20000],
  cuc_bac: [1000, 100000], bang_hai: [10000, 100000], bien: [100, 100000], ta_ma: [1000, 50000], khong_ro: [10, 1000],
};
const NAM_HOANG: [number, number][] = [[10, 50], [10, 100], [50, 500], [100, 1000], [500, 3000], [1000, 5000]];
export const namRange = (v: VungSan, danger: number): [number, number] => (v === 'hoang' ? NAM_HOANG[Math.max(0, Math.min(5, danger))] : NAM_VUNG[v]);

/** Loài sống ở vùng săn. Chỉ dùng loài đã kiểm chứng; rừng núi thường lấy loài của Liệp Hồn và rìa Tinh Đấu. */
export function loaiOf(v: VungSan): HonThuDef[] {
  const vs: Vung[] = v === 'hoang' ? ['liep_hon', 'td_ngoai'] : [v];
  return HON_THU.filter((t) => t.chac && t.vung.some((x) => vs.includes(x)));
}

/** Màu hồn hoàn theo niên hạn. */
export const ringColor = (nam: number): string => (nam >= 100000 ? 'đỏ' : nam >= 10000 ? 'đen' : nam >= 1000 ? 'tím' : nam >= 100 ? 'vàng' : 'trắng');

/** Niên hạn an toàn cho từng vòng (vòng 1 là 423 năm như truyện). Vượt thì có rủi ro. */
export const RING_LIMIT = [423, 764, 1760, 5000, 12000, 20000, 50000, 100000, 100000];
export const ringLimit = (k: number): number => RING_LIMIT[Math.min(k, RING_LIMIT.length) - 1];
/** Thể chất (căn cốt) và tinh thần lực quyết định niên hạn chịu được (user 2026-12-07): mỗi điểm căn cốt hơn kém 10 là ±5%
 *  giới hạn an toàn, không trần; hồn hoàn từ vạn năm thì lấy bên yếu hơn giữa thân (căn cốt) và hồn (tinh thần lực so với
 *  mức thường của cảnh giới: chỉ số 10 cộng phần theo cảnh giới). Không truyền nam thì trả niên hạn cao nhất an toàn,
 *  đã xét cả hai bên. Đề xuất, đo lại bằng bot. */
export const THE_CHAT_K = 0.05;
/** hienTe: hồn hoàn hồn thú tự nguyện hiến tế không mang oán niệm, chỉ xét thân (căn cốt). */
export function gioiHan(p: Player, k: number, nam?: number, hienTe = false): number {
  const base = ringLimit(Math.min(MAX_RINGS, k + (vongThem(p) ? 1 : 0)));
  const than = Math.max(0.3, 1 + THE_CHAT_K * (p.stats.can - 10));
  const hon = Math.max(0.3, 1 + THE_CHAT_K * (tinhThan(p).tong - 10 - ttlCanh(p.realm)));
  const thanLim = Math.round(base * than);
  if (hienTe || thanLim < 10000) return thanLim;
  const vanLim = Math.round(base * Math.min(than, hon));
  if (nam !== undefined) return nam >= 10000 ? vanLim : thanLim;
  // Chưa biết niên hạn (số hiện ra, niên hạn gợi ý): niên hạn cao nhất hấp thu an toàn, xét cả hai bên (user 2026-12-07):
  // tinh thần lực giữ được từ vạn năm thì tới mức thấp hơn của hai bên; không giữ nổi thì chỉ tới dưới vạn năm.
  return vanLim >= 10000 ? vanLim : 9999;
}
/** Người nhiều nhất chín hồn hoàn (dãy chính). */
export const MAX_RINGS = 9;

/** Một con hồn thú cụ thể: loài, niên hạn, hướng của hồn hoàn nó rơi. */
export interface HonThuGap {
  loai: HonThuDef;
  nam: number;
  huong: Ring['huong'];
  /** Hồn thú có tên của truyện (id trong HON_THU_CO_TEN). */
  named?: string;
}
/** Gặp một con ở vùng này: niên hạn nghiêng về thấp, trong khoảng chung của vùng và loài. */
/** Xác suất một lần săn ở vùng sâu gặp hồn thú không tên từ 10 vạn năm. */
export const VAN_10_CHANCE = 0.03;
export function gapHonThu(rng: Rng, v: VungSan, danger: number, cap?: number): HonThuGap | undefined {
  const [lo, hi0] = namRange(v, danger), hi = Math.max(lo, Math.min(hi0, cap ?? Infinity));
  const fit = loaiOf(v).filter((t) => t.nam[0] <= hi && t.nam[1] >= lo);
  const loai = rng.pick(fit.length ? fit : loaiOf(v));
  if (!loai) return undefined;
  const a = Math.max(lo, loai.nam[0]), b = Math.max(a, Math.min(hi, loai.nam[1]));
  let nam = Math.round(Math.exp(Math.log(a) + (Math.log(b) - Math.log(a)) * rng.next() ** 1.6));
  // Vùng sâu, loài sống tới 10 vạn năm, không giới hạn sức: thỉnh thoảng gặp con thường đã qua 10 vạn năm (10 đến 20 vạn).
  if (b >= 100000 && rng.chance(VAN_10_CHANCE)) nam = Math.round(100000 * 2 ** rng.next());
  return { loai, nam, huong: rng.pick(loai.huong) ?? 'cuong_cong' };
}

/** Khoảng niên hạn một loài có ở vùng này (giao của vùng, loài, trần sức); không sống ở đây thì undefined. */
export function namLoai(v: VungSan, danger: number, loai: HonThuDef, cap?: number): [number, number] | undefined {
  if (!loaiOf(v).some((t) => t.id === loai.id)) return undefined;
  const [lo0, hi0] = namRange(v, danger), lo = Math.max(lo0, loai.nam[0]), hi = Math.min(hi0, loai.nam[1], cap ?? Infinity);
  return lo <= hi ? [lo, hi] : undefined;
}
/** Lần theo dấu một loài đã chọn (lệnh "săn hồn thú B"): niên hạn nghiêng về thấp như săn thường. */
export function gapLoai(rng: Rng, v: VungSan, danger: number, loai: HonThuDef, cap?: number): HonThuGap | undefined {
  const r = namLoai(v, danger, loai, cap);
  if (!r) return undefined;
  const nam = Math.round(Math.exp(Math.log(r[0]) + (Math.log(r[1]) - Math.log(r[0])) * rng.next() ** 1.6));
  return { loai, nam, huong: rng.pick(loai.huong) ?? 'cuong_cong' };
}
/** Bãi săn gần nhất theo đường đi (hỏi đường, tránh đường quá hiểm): có loài này (và hợp trần sức), hoặc có hồn thú bất kỳ. */
export function noiSan(run: RunState, world: World, loai?: HonThuDef, cap?: number): string | undefined {
  const ok = (id: string): boolean => {
    const p = world.place(id), v = vungOf(p, world);
    return !!v && (loai ? !!namLoai(v, p.danger, loai, cap) : true);
  };
  if (ok(run.place)) return run.place;
  // Chỉ tính đường cho mấy nơi gần nhất theo đường chim bay (tìm đường từng nơi trên cả bản đồ thì chậm).
  const here = world.place(run.place), chim = (p: PlaceDef) => Math.hypot(p.x - here.x, p.y - here.y);
  return world.def.places.filter((p) => ok(p.id)).sort((a, b) => chim(a) - chim(b)).slice(0, 15)
    .map((p) => ({ id: p.id, r: world.route(run.place, p.id, run.player.realm, () => true) }))
    .filter((x) => x.r).sort((a, b) => a.r!.len - b.r!.len)[0]?.id;
}

/** Sức một con hồn thú đổi ra cảnh giới hồn sư: 10 năm ≈ Hồn Sĩ, 100 ≈ Hồn Sư, nghìn ≈ Hồn Tôn, vạn ≈ Hồn Vương, 10 vạn ≈ Phong Hào. */
export function namToRealm(nam: number): { realm: number; stage: number } {
  const x = Math.log10(Math.max(10, nam)), pts = [1, 2, 4, 6.5, 10];
  const i = Math.min(3, Math.floor(x) - 1), f = x - Math.floor(x), r = Math.min(WORLD_CAP + 0.99, pts[i] + (pts[i + 1] - pts[i]) * (x >= 5 ? 1 : f));
  return { realm: Math.max(1, Math.floor(r)), stage: Math.min(LAST_STAGE, Math.floor((r - Math.floor(r)) * 10)) };
}
/** Ngược lại: niên hạn của hồn thú ngang một cảnh giới (dùng cho trận không chọn con, như bị chặn đường). */
export function realmToNam(realm: number): number {
  const pts = [1, 2, 4, 6.5, 10];
  for (let i = 0; i < 4; i++) if (realm <= pts[i + 1]) return Math.round(10 ** (1 + i + (realm - pts[i]) / (pts[i + 1] - pts[i])));
  return 100000;
}

// ---------- Hấp thu ----------

export interface AbsorbPlan {
  block?: string;
  /** Vòng thứ mấy, giới hạn an toàn, xác suất hỏng. */
  k: number;
  limit: number;
  fail: number;
  /** Oán niệm của hồn hoàn (0 nếu dưới vạn năm hoặc hồn thú hiến tế), tinh thần lực người hấp thu, xác suất bị phản phệ. */
  oan: number;
  ttl: number;
  mind: number;
}
/** Dãy hồn hoàn: 1 = võ hồn chính (qua bình cảnh), 2 = võ hồn song sinh (chỉ thêm hồn kỹ). */
export type Day = 1 | 2;

/** Hỏng khi hấp thu vượt giới hạn: mỗi phần vượt thêm 80% khả năng hỏng. */
export function absorbPlan(run: RunState, ring: Ring, day: Day = 1): AbsorbPlan {
  // Cặp băng hỏa (tiên thảo): thân thể chịu được hồn hoàn cao hơn một bậc niên hạn.
  const p = run.player, hs = p.hs, list = day === 2 ? hs?.rings2 ?? [] : hs?.rings ?? [], k = list.length + 1, limit = gioiHan(p, k, ring.nam, !!ring.hienTe);
  const oan = oanNiem(ring), ttl = tinhThan(p).tong;
  const plan: AbsorbPlan = { k, limit, fail: Math.min(0.95, Math.max(0, (ring.nam / limit - 1) * 0.8)), oan, ttl, mind: oanRisk(oan, ttl) };
  if (!hs) return { ...plan, block: 'Không phải hồn sư.' };
  if (day === 2) {
    // Song sinh: dãy thứ hai không qua bình cảnh, hấp thu lúc nào cũng được nhưng không vượt số vòng dãy chính.
    if (!hs.vh2) return { ...plan, block: 'Không có võ hồn thứ hai.' };
    if (list.length >= hs.rings.length) return { ...plan, block: `Dãy song sinh không được nhiều vòng hơn dãy chính (${hs.rings.length} vòng).` };
    return plan;
  }
  if (hs.rings.length >= MAX_RINGS) return { ...plan, block: `Đã đủ ${MAX_RINGS} hồn hoàn, không nhận thêm được.` };
  if (!atPeak(run) || vongDu(p) >= p.realm) return { ...plan, block: `Hồn lực chưa tới bình cảnh (đang cấp ${hsLevel(p.realm, p.stage)}), không giữ được hồn hoàn.` };
  return plan;
}

/** Mỗi thuộc tính (căn cốt, ngộ tính, tinh thần lực, khí vận) tăng ngần này khi hấp thu thành công một hồn hoàn (user 2026-12-07:
 *  niên hạn càng cao tăng càng nhiều): dưới nghìn năm +1, nghìn năm +2, vạn năm +3, mười vạn năm +5. Đề xuất, đo lại bằng bot. */
export const chiSoThem = (nam: number): number => (nam >= 100000 ? 5 : nam >= 10000 ? 3 : nam >= 1000 ? 2 : 1);

/** Hấp thu hồn hoàn đang chờ vào một dãy, hoặc để tan. */
export function absorb(ctx: Ctx, take: boolean, day: Day = 1): void {
  const { run } = ctx, ring = run.vong, p = run.player;
  if (!ring) throw new PlayerError('Không có hồn hoàn nào đang chờ.');
  delete run.vong;
  const name = `hồn hoàn ${ringColor(ring.nam)} ${ring.nam.toLocaleString('vi-VN')} năm của ${ring.ten}`;
  if (!take) {
    // Hồn hoàn hiến tế (hoa_hinh.ts) không tan: cất lại, tới lúc khác hấp thu.
    if (ring.hienTe && p.hs) {
      (p.hs.vongCho ??= []).unshift(ring);
      addLog(ctx, `Cất ${name} lại.`);
      return;
    }
    addLog(ctx, `Để ${name} tan đi.`);
    return;
  }
  const plan = absorbPlan(run, ring, day);
  if (plan.block) throw new PlayerError(plan.block);
  ctx.outcome = { title: 'Hấp thu hồn hoàn', choice: name, text: [], changes: [], items: [] };
  if (ctx.rng.chance(plan.fail)) {
    if (ctx.rng.chance(0.5)) {
      ctx.outcome.result = 'failure';
      ctx.outcome.text.push('Hồn hoàn quá mạnh, thân thể không chịu nổi.');
      die(ctx, `bạo thể khi hấp thu ${name}`);
      return;
    }
    p.injury = Math.max(p.injury, 70);
    ctx.outcome.result = 'failure';
    ctx.outcome.text.push('Hồn hoàn quá mạnh. Ngươi buông được trước khi bạo thể, hồn hoàn tan mất, thân mang trọng thương.');
    ctx.outcome.changes.push('Thương thế 70');
    addLog(ctx, `Hấp thu ${name} thất bại, trọng thương.`, 'bad');
    return;
  }
  // Hồn thú từ vạn năm chết rồi còn oán niệm, xông vào thức hải người hấp thu; tinh thần lực yếu thì bị phản phệ.
  if (plan.oan) {
    if (ctx.rng.chance(plan.mind)) {
      ctx.outcome.result = 'failure';
      if (plan.oan - plan.ttl >= OAN_CHET && ctx.rng.chance(0.5)) {
        ctx.outcome.text.push(`Oán niệm của ${ring.ten} xông vào thức hải. Tinh thần lực của ngươi quá yếu, không đẩy ra được.`);
        die(ctx, `oán niệm của ${ring.ten} nuốt mất thần trí khi hấp thu ${name}`);
        return;
      }
      p.injury = Math.max(p.injury, 40);
      p.stats.than = Math.max(1, p.stats.than - 1);
      ctx.outcome.text.push(`Oán niệm của ${ring.ten} xông vào thức hải. Ngươi dốc hết tinh thần lực mới đẩy được nó ra; hồn hoàn tan mất, thức hải bị tổn thương.`);
      ctx.outcome.changes.push('Tinh thần lực -1', 'Thương thế 40');
      addLog(ctx, `Hấp thu ${name} thất bại: oán niệm phản phệ.`, 'bad');
      return;
    }
    ctx.outcome.text.push(`Oán niệm của ${ring.ten} gào thét trong thức hải rồi tan dưới tinh thần lực của ngươi.`);
  } else if (ring.hienTe) ctx.outcome.text.push(`${ring.ten} tự nguyện hiến tế: không có chút oán niệm nào, hồn hoàn hòa vào ngươi êm như nước.`);
  ctx.outcome.result = 'success';
  // Hồn hoàn cải tạo cả người: bốn thuộc tính đều tăng, niên hạn càng cao tăng càng nhiều (user 2026-12-07).
  const them = chiSoThem(ring.nam);
  for (const k of ['can', 'ngo', 'than', 'khi'] as const) p.stats[k] += them;
  ctx.outcome.changes.push(`Căn cốt, ngộ tính, tinh thần lực, khí vận +${them}`);
  if (day === 2) {
    const list = (p.hs!.rings2 ??= []);
    list.push(ring);
    addLog(ctx, `Hấp thu ${name} vào võ hồn thứ hai: vòng ${list.length}.`, 'mark');
    ctx.outcome.text.push(`Võ hồn thứ hai có thêm hồn hoàn thứ ${list.length}.`);
    gain();
    return;
  }
  p.hs!.rings.push(ring);
  addLog(ctx, `Hấp thu ${name}: hồn hoàn thứ ${p.hs!.rings.length}.`, 'mark');
  ctx.outcome.text.push(`Hồn hoàn thứ ${p.hs!.rings.length} hiện quanh người ngươi.`);
  if (vongDu(p) >= p.realm) {
    Object.assign(p, { realm: p.realm + 1, stage: 0, progress: 0 });
    addLog(ctx, `Qua bình cảnh: hồn lực cấp ${hsLevel(p.realm, 0)}.`, 'good');
    gain();
    // Cấp tiên thảo còn dư vì vướng bình cảnh thì cộng tiếp.
    const du = congDu(p);
    if (du) ctx.outcome.text.push(du);
    ctx.outcome.changes.push(`Hồn lực lên cấp ${hsLevel(p.realm, p.stage)}`);
  } else ctx.outcome.text.push(`Vẫn cần thêm ${p.realm - vongDu(p)} hồn hoàn nữa mới qua được bình cảnh.`);
  /** Hồn hoàn còn tăng hồn lực theo niên hạn, không vượt bình cảnh. */
  function gain(): void {
    const s = honLucText(themHonLuc(p, honLucThem(ring!.nam)), p);
    if (s) ctx.outcome!.text.push(s);
  }
}

// ---------- Săn ----------

/** Đang ở bình cảnh và còn thiếu hồn hoàn: niên hạn an toàn của vòng kế tiếp. */
export function fitCap(run: RunState): number | undefined {
  const hs = run.player.hs;
  return hs && atPeak(run) && hs.rings.length < MAX_RINGS && vongDu(run.player) < run.player.realm ? gioiHan(run.player, hs.rings.length + 1) : undefined;
}
/** Vì sao ở đây không tìm được con vừa vòng kế: hồn thú ở đây đều già hơn mức an toàn. */
export function fitBlock(run: RunState, world: World): string | undefined {
  const cap = fitCap(run), place = world.place(run.place), v = vungOf(place, world);
  if (!cap || !v) return 'Chỉ tìm con vừa vòng kế khi đã tới bình cảnh, ở nơi có hồn thú.';
  const lo = namRange(v, place.danger)[0];
  return lo > cap ? `Hồn thú ở đây từ ${lo.toLocaleString('vi-VN')} năm trở lên, quá mức an toàn ${cap.toLocaleString('vi-VN')} năm.` : undefined;
}

/** Lý do không săn hồn thú được ở đây. */
export function hsHuntBlock(run: RunState, world: World): string | undefined {
  if (run.dead) return 'Kiếp này đã hết.';
  if (run.battle) return 'Đang giao chiến.';
  if (run.active) return 'Đang có việc dở.';
  if (!vungOf(world.place(run.place), world)) return 'Nơi này không có hồn thú.';
  if (run.player.injury >= 80) return 'Thương thế quá nặng.';
  return undefined;
}
/** Lời báo trước khi săn. */
export function hsHuntHint(run: RunState, world: World): string {
  const place = world.place(run.place), v = vungOf(place, world);
  if (!v) return '';
  const [lo, hi] = namRange(v, place.danger), p = run.player, k = (p.hs?.rings.length ?? 0) + 1;
  const fmt = (n: number) => n.toLocaleString('vi-VN');
  const need = p.hs && atPeak(run) && p.hs.rings.length < MAX_RINGS && vongDu(p) < p.realm ?`; vòng ${k} an toàn tới ${fmt(gioiHan(p, k))} năm` : '';
  return `hồn thú ${fmt(lo)} tới ${fmt(hi)} năm${need}`;
}
