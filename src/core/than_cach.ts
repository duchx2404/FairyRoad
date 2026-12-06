// Thế giới hồn sư: thành thần (user chốt 2026-12-06).
// - Kế thừa thần vị: Hải Thần (hai_than.ts, khảo 9) đặt hs.than với ke = true.
// - Tự thành thần, không kế thừa: đầy cấp 99, có ít nhất một hồn đan; bế quan ngưng tụ thần cách. Có tỉ lệ (như ngưng hồn đan);
//   tiên thảo trợ giúp: đốt một cây tiên thảo trong túi lúc ngưng tụ thì dễ thành hơn. Hỏng thì trọng thương, hồn lực tụt về cấp 98.
//   Thành: cấp 100 (Thần), thần vị cấp theo số hồn đan (1 viên cấp 3, 2 viên cấp 2, 3 viên cấp 1), tên thần vị người chơi tự gõ;
//   thần lực theo cấp thần vị, thọ không giới hạn; ở lại nhân gian (phi thăng Thần giới để H8).
// Số liệu tỉ lệ, thần lực là đề xuất.
import { passTime } from './cultivation.ts';
import { cucHan, honDanOf, HONG_THUONG, thanVi } from './hon_dan.ts';
import { tinhThan } from './hon_cot.ts';
import { dinhVi } from './hon_ky.ts';
import { voHon } from './thuc_tinh.ts';
import type { Huong } from '../data/hon_su/kieu.ts';
import { addLog, PlayerError, type Ctx, type RunState } from './state.ts';
import { ITEMS } from '../data/items.ts';
import { hsLevel, WORLD_CAP } from '../data/realms.ts';

export interface ThanState {
  /** Tên thần vị (vd "Hải Thần", hoặc tên người chơi tự đặt). */
  ten: string;
  /** Cấp thần vị: 1 cao nhất, 3 thấp nhất. */
  cap: number;
  /** Kế thừa (true) hay tự ngưng tụ thần cách. */
  ke: boolean;
  nam: number;
}

export const THAN_CACH_YEARS = 1;
/** Tỉ lệ gốc, mỗi hồn đan thêm, đốt tiên thảo thêm. */
export const THAN_CACH_GOC = 0.25, THAN_CACH_HD = 0.1, THAN_CACH_THAO = 0.2;
/** Thần lực (cộng khí huyết, công, thủ) theo cấp thần vị tự tạo; cấp 1 ngang người kế thừa Hải Thần đủ thân hòa. */
export const THAN_LUC = [0, 0.345, 0.23, 0.115];
export const THUONG_CHAN = 50;
const TUYET_SAC = 'tt_tuyet_sac_thien_nga_van'; // cực độc, không dùng được

export const laThan = (run: RunState): boolean => !!run.player.hs?.than;
/** Tiên thảo trong túi dùng trợ giúp được. */
export const thaoTro = (run: RunState): string[] =>
  Object.keys(run.player.bag).filter((id) => run.player.bag[id] > 0 && id !== TUYET_SAC && !!ITEMS.find((i) => i.id === id)?.tienThao);

export interface ThanCachPlan { chance: number; cap?: number; thao: string[]; block?: string }
export function thanCachPlan(run: RunState, thao?: string): ThanCachPlan {
  const p = run.player, hd = honDanOf(p), list = run.player.hs ? thaoTro(run) : [];
  const chance = Math.max(0.05, Math.min(0.9, THAN_CACH_GOC + hd * THAN_CACH_HD + (p.hs ? (tinhThan(p).tong - 30) * 0.01 : 0) + (p.stats.ngo - 10) * 0.01 + (thao ? THAN_CACH_THAO : 0)));
  const plan = { chance, thao: list, ...(hd && { cap: thanVi(hd) }) };
  let block: string | undefined;
  if (run.dead) block = 'Kiếp này đã hết.';
  else if (!p.hs) block = 'Không phải hồn sư.';
  else if (laThan(run)) block = 'Ngươi đã là Thần.';
  else if (run.active || run.battle) block = 'Đang có việc dở.';
  else if (!cucHan(run)) block = `Phải đầy cấp 99 (đang cấp ${hsLevel(p.realm, p.stage)}).`;
  else if (!hd) block = 'Phải có ít nhất một hồn đan làm nền cho thần cách.';
  else if (p.injury >= THUONG_CHAN) block = `Thương thế ${Math.round(p.injury)}: phải tĩnh dưỡng cho bớt dưới ${THUONG_CHAN}.`;
  else if (thao && !list.includes(thao)) block = 'Không có cây tiên thảo ấy.';
  return { ...plan, ...(block && { block }) };
}
/** Bế quan ngưng tụ thần cách. ten: tên thần vị người chơi gõ; thao: tiên thảo đốt trợ giúp (tùy chọn). */
export function ngungThanCach(ctx: Ctx, ten: string, thao?: string): void {
  const { run } = ctx, p = run.player, ten2 = ten.trim().replace(/\s+/g, ' ').slice(0, 24);
  const plan = thanCachPlan(run, thao);
  if (plan.block) throw new PlayerError(plan.block);
  if (!ten2) throw new PlayerError('Đặt tên cho thần vị của ngươi trước.');
  passTime(ctx, THAN_CACH_YEARS);
  if (run.dead) return;
  ctx.outcome = { title: 'Ngưng tụ thần cách', choice: ten2, text: [], changes: [], items: [] };
  if (thao) {
    p.bag[thao]--;
    ctx.outcome.items.push([thao, -1]);
  }
  if (ctx.rng.chance(plan.chance)) {
    p.hs!.than = { ten: ten2, cap: plan.cap!, ke: false, nam: run.year };
    run.flags.than_vi = 'tu_sang';
    ctx.outcome.result = 'success';
    ctx.outcome.text.push(`Một năm bế quan. Hồn đan trong người tan ra rồi kết lại thành một điểm sáng không thuộc về nhân gian: thần cách. Ngươi bước qua cấp 100, thành ${ten2}.`);
    ctx.outcome.changes.push(`Thần vị: ${ten2} (cấp ${plan.cap})`, `Thần lực +${Math.round(THAN_LUC[plan.cap!] * 1000) / 10}%`, 'Thọ không giới hạn');
    addLog(ctx, `Tin lớn: ${p.name} tự ngưng tụ thần cách, không nhờ truyền thừa, thành ${ten2}, thần vị cấp ${plan.cap}.`, 'mark');
    return;
  }
  p.injury = Math.min(99, p.injury + HONG_THUONG);
  Object.assign(p, { realm: WORLD_CAP, stage: 7, progress: 0 }); // đầu cấp 98
  ctx.outcome.result = 'failure';
  ctx.outcome.text.push('Thần cách vừa thành hình thì vỡ vụn, phản chấn khắp kinh mạch. Ngươi giữ được mạng, hồn lực tụt hẳn một cấp; hồn đan vẫn còn.');
  ctx.outcome.changes.push(`Thương thế +${HONG_THUONG}`, `Hồn lực về cấp ${hsLevel(p.realm, p.stage)}`);
  addLog(ctx, 'Ngưng tụ thần cách thất bại.', 'bad');
}
// ---------- Gợi ý tên thần vị ----------

/** Thần vị đã có trong truyện: không gợi ý trùng. */
const THAN_TRUYEN = new Set(['Hải Thần', 'Tu La Thần', 'Thiên Sứ Thần', 'La Sát Thần', 'Thú Thần', 'Sát Thần', 'Thực Thần', 'Thần Vương',
  'Sinh Mệnh Thần', 'Hủy Diệt Thần', 'Thiện Lương Thần', 'Tà Ác Thần', 'Long Thần']);
/** Theo định vị (hướng hồn hoàn chiếm nhiều nhất). */
const THEO_HUONG: Record<Huong, string[]> = {
  cuong_cong: ['Phá Thiên Thần', 'Chiến Hồn Thần'], man_cong: ['Tật Phong Thần', 'Lưu Quang Thần'], khong_che: ['Thiên La Thần', 'Trấn Ngục Thần'],
  doc: ['Vạn Độc Thần', 'U Độc Thần'], phong_ngu: ['Bất Diệt Thần', 'Kim Thành Thần'], tu_cuong: ['Bất Khuất Thần', 'Liệt Hồn Thần'],
  phu_tro: ['Thủ Hộ Thần', 'Huyền Quang Thần'], tri_lieu: ['Sinh Cơ Thần', 'Từ Quang Thần'],
};
/** Theo nhóm võ hồn. */
const THEO_NHOM: Record<string, string> = { khi: 'Vạn Binh Thần', thu: 'Hoang Thú Thần', thuc: 'Vạn Mộc Thần', thuc_an: 'Bách Vị Thần', ban_the: 'Pháp Thân Thần' };
/** Dự phòng khi các cách trên trùng nhau. */
const DU_PHONG = ['Vĩnh Hằng Thần', 'Tinh Hà Thần', 'Thái Sơ Thần', 'Hư Không Thần', 'Thiên Mệnh Thần', 'Luân Hồi Thần'];
/** "Lam Ngân Thảo" → "Lam Ngân Thần": lấy hai chữ đầu của tên, thêm "Thần". */
const thanTu = (ten: string): string => `${ten.trim().split(/\s+/).slice(0, 2).join(' ')} Thần`;
/** Năm tên thần vị hợp với người chơi: theo võ hồn chính, võ hồn song sinh, định vị, hồn thú của hồn hoàn mạnh nhất, nhóm võ hồn. */
export function goiYTen(run: RunState): string[] {
  const hs = run.player.hs;
  if (!hs) return [];
  const vh = voHon(hs.vh), vh2 = hs.vh2 ? voHon(hs.vh2) : undefined, huong = dinhVi(hs.vh, hs.rings);
  const manh = [...hs.rings].sort((a, b) => b.nam - a.nam)[0];
  const ung = [
    vh && thanTu(vh.ten),
    vh2 && thanTu(vh2.ten),
    ...THEO_HUONG[huong],
    manh && manh.ten !== vh?.ten && thanTu(manh.ten),
    vh && THEO_NHOM[vh.nhom],
    ...DU_PHONG,
  ].filter((x): x is string => !!x && !THAN_TRUYEN.has(x));
  return [...new Set(ung)].slice(0, 5);
}

/** Thần lực của người chơi tự thành thần (người kế thừa Hải Thần đã có Hải Thần chi quang). */
export const thanLucTa = (run: RunState): number => {
  const t = run.player.hs?.than;
  return t && !t.ke ? THAN_LUC[t.cap] ?? 0 : 0;
};
