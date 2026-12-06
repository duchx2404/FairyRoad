// Hồn đan (user chốt 2026-12-05): ngưng tụ hồn lực ở cấp 99 (cực hạn của người) thành hồn đan; có thể thất bại.
// Có hồn đan là chuẩn Thần, mỗi viên làm thân thể mạnh thêm ×1,3. Tối đa 3 viên.
// Phi thăng lên Thần giới: 1 hồn đan được Thần vị cấp 3, 2 hồn đan cấp 2, 3 hồn đan cấp 1. Thần giới (tranh chức Thần Vương) là phần riêng, chưa làm.
// Số liệu tỉ lệ, thời gian, cái giá khi hỏng là đề xuất, user chưa chốt.
import { atPeak, passTime } from './cultivation.ts';
import { tinhThan } from './hon_cot.ts';
import { addLog, PlayerError, type Ctx, type Player, type RunState } from './state.ts';
import { hsLevel, WORLD_CAP } from '../data/realms.ts';

export const HON_DAN_MAX = 3;
/** Mỗi hồn đan: khí huyết, công, thủ nhân thêm. */
export const HON_DAN_K = 1.3;
/** Mỗi lần ngưng tụ mất một năm. */
export const HON_DAN_YEARS = 1;
/** Tỉ lệ gốc của viên thứ nhất, hai, ba. */
const BASE = [0.5, 0.3, 0.15];
/** Thất bại: thương thế cộng thêm; hồn lực tụt về đầu cấp 98. */
export const HONG_THUONG = 40;
/** Đang thương từ ngần này thì không được thử. */
const THUONG_CHAN = 50;

export const honDanOf = (p: Player): number => p.hs?.honDan ?? 0;
/** Thân thể nhân theo số hồn đan. */
export const honDanK = (p: Player): number => HON_DAN_K ** honDanOf(p);
/** Thần vị khi phi thăng: 1 hồn đan cấp 3, 2 cấp 2, 3 cấp 1; chưa có hồn đan thì không có. */
export const thanVi = (n: number): number | undefined => (n > 0 ? HON_DAN_MAX + 1 - Math.min(HON_DAN_MAX, n) : undefined);
/** Đầy cấp 99: cực hạn của người. */
export const cucHan = (run: RunState): boolean => !!run.player.hs && run.player.realm >= WORLD_CAP && atPeak(run);

export interface HonDanPlan {
  block?: string;
  n: number; // viên thứ mấy sắp ngưng tụ (1..3)
  chance: number;
}
/** Tỉ lệ thành: gốc theo viên thứ mấy, cộng tinh thần lực trên 30 và ngộ tính trên 10 (mỗi điểm 1%). */
export function honDanPlan(run: RunState): HonDanPlan {
  const p = run.player, have = honDanOf(p), n = have + 1;
  const chance = have >= HON_DAN_MAX ? 0 : Math.max(0.05, Math.min(0.85, BASE[have] + (tinhThan(p).tong - 30) * 0.01 + (p.stats.ngo - 10) * 0.01));
  const plan = { n, chance };
  if (run.dead) return { ...plan, block: 'Kiếp này đã hết.' };
  if (!p.hs) return { ...plan, block: 'Không phải hồn sư.' };
  if (have >= HON_DAN_MAX) return { ...plan, block: `Đã đủ ${HON_DAN_MAX} hồn đan.` };
  if (p.hs.than) return { ...plan, block: 'Đã là Thần: hồn đan đã hóa vào thần cách.' };
  if (!cucHan(run)) return { ...plan, block: `Phải đầy cấp 99 mới ngưng tụ được hồn đan (đang cấp ${hsLevel(p.realm, p.stage)}).` };
  if (p.injury >= THUONG_CHAN) return { ...plan, block: `Thương thế ${Math.round(p.injury)}: phải tĩnh dưỡng cho bớt dưới ${THUONG_CHAN} mới ngưng tụ được.` };
  return plan;
}

/** Bế quan ngưng tụ một viên hồn đan. */
export function ngungDan(ctx: Ctx): void {
  const { run } = ctx, p = run.player, plan = honDanPlan(run);
  if (plan.block) throw new PlayerError(plan.block);
  passTime(ctx, HON_DAN_YEARS);
  if (run.dead) return;
  ctx.outcome = { title: 'Ngưng tụ hồn đan', choice: `Hồn đan thứ ${plan.n}`, text: [], changes: [], items: [] };
  if (ctx.rng.chance(plan.chance)) {
    p.hs!.honDan = plan.n;
    ctx.outcome.result = 'success';
    ctx.outcome.text.push(`Một năm bế quan. Hồn lực trong người cuộn lại, nén mãi, rồi đông thành một viên hồn đan ở đan điền.${plan.n === 1 ? ' Từ nay ngươi là chuẩn Thần.' : ''}`);
    ctx.outcome.changes.push(`Hồn đan ${plan.n}/${HON_DAN_MAX}`, `Phi thăng sẽ được Thần vị cấp ${thanVi(plan.n)}`);
    addLog(ctx, `Ngưng tụ thành hồn đan thứ ${plan.n}.`, 'good');
    return;
  }
  p.injury = Math.min(99, p.injury + HONG_THUONG);
  Object.assign(p, { realm: WORLD_CAP, stage: 7, progress: 0 }); // đầu cấp 98
  ctx.outcome.result = 'failure';
  ctx.outcome.text.push('Hồn lực nén tới một nửa thì vỡ tung, xé khắp kinh mạch. Ngươi giữ được mạng, nhưng hồn lực tụt hẳn một cấp.');
  ctx.outcome.changes.push(`Thương thế +${HONG_THUONG}`, `Hồn lực về cấp ${hsLevel(p.realm, p.stage)}`);
  addLog(ctx, `Ngưng tụ hồn đan thứ ${plan.n} thất bại.`, 'bad');
}
