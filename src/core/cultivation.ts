// Thời gian, tu luyện, đột phá của người chơi.
import { flushNews } from './npc.ts';
import { syncWorld } from './people.ts';
import type { World } from './world.ts';
import { addLog, age, lifespan, PlayerError, type Ctx, type Outcome, type Player, type RunState } from './state.ts';
import { grow, INNATE, slotsOf, tamPower, type Part } from './study.ts';
import { BREAK_BASE, LAST_STAGE, REALMS, realmName, stageYears, WORLD_CAP } from '../data/realms.ts';
import { SKILLS } from '../data/skills.ts';

/** Thời gian trôi: thế giới tính bù; hết thọ thì dừng đúng năm hết thọ. Trả số năm thật sự trôi. */
export function passTime(ctx: Ctx, years: number): number {
  const { run } = ctx;
  if (!(years >= 0) || !Number.isFinite(years)) throw new Error(`Số năm không hợp lệ: ${years}`);
  const left = run.player.born + lifespan(run.player) - run.year;
  const real = Math.max(0, Math.min(years, left));
  run.year += real;
  run.player.injury = Math.max(0, run.player.injury - real * HEAL);
  grow(ctx, real);
  syncWorld(ctx);
  flushNews(ctx);
  if (years >= left) die(ctx, 'thọ nguyên cạn kiệt');
  return real;
}

export function die(ctx: Ctx, cause: string): void {
  if (ctx.run.dead) return;
  ctx.run.dead = { year: ctx.run.year, cause };
  ctx.run.active = undefined;
  addLog(ctx, `${ctx.run.player.name} ${cause}, hưởng thọ ${Math.floor(age(ctx.run))} tuổi.`, 'mark');
}

/** Tốc độ tu luyện, kèm từng nguồn để giao diện giải thích. */
export function speedSources(run: RunState, world: World): { label: string; mult: number }[] {
  const p = run.player;
  return [
    { label: 'Linh căn', mult: p.root },
    { label: 'Tâm pháp', mult: tamPower(p).total },
    { label: 'Linh khí nơi này', mult: world.place(run.place).qi },
    { label: 'Ngộ tính', mult: 1 + (p.stats.ngo - 10) * 0.04 },
    { label: 'Thương thế', mult: 1 - p.injury / 200 },
  ];
}
export const speed = (run: RunState, world: World): number => Math.max(0.02, speedSources(run, world).reduce((x, s) => x * s.mult, 1));

export const atPeak = (run: RunState): boolean => {
  const p = run.player;
  return p.progress >= 1 && (p.realm === 0 || p.stage >= LAST_STAGE);
};

/** Bế quan. Dừng sớm khi chạm đỉnh cảnh giới để khỏi phí thọ. */
export function cultivate(ctx: Ctx, years: number): number {
  const { run } = ctx;
  const p = run.player;
  if (years <= 0) throw new PlayerError('Phải chọn số năm bế quan.');
  if (atPeak(run)) throw new PlayerError('Đã chạm đỉnh cảnh giới, cần đột phá.');
  const v = speed(run, ctx.world);
  let need = (1 - p.progress) * stageYears(p.realm);
  if (p.realm > 0) need += (LAST_STAGE - p.stage) * stageYears(p.realm);
  const real = passTime(ctx, Math.min(years, need / v));
  if (run.dead) return real;
  // Sai số dấu phẩy động: thiếu chút xíu cũng coi là đủ.
  p.progress += (real * v) / stageYears(p.realm) + 1e-9;
  while (p.progress >= 1 && p.realm > 0 && p.stage < LAST_STAGE) {
    p.progress -= 1;
    p.stage++;
    addLog(ctx, `Tiến vào ${realmName(p.realm, p.stage)}.`, 'good');
  }
  p.progress = Math.min(1, p.progress);
  return real;
}

/** Thương thế tự lành mỗi năm; tĩnh dưỡng thêm chừng này mỗi nhịp cảnh giới. */
const HEAL = 2, REST_HEAL = 8;
export const restHeal = (realm: number): number => HEAL + REST_HEAL / REALMS[realm].turn;
/** Số năm tĩnh dưỡng để lành hẳn thương thế. */
export const healYears = (p: Player): number => p.injury / restHeal(p.realm);
/** Vết tổn lành trong một nhịp cảnh giới tĩnh dưỡng. */
export const SCAR_HEAL = 12.5;
/** Tĩnh dưỡng: lúc nào cũng làm được, nên không thể kẹt (đỉnh cảnh giới mà thương nặng, hoặc chạm trần giới). */
export function rest(ctx: Ctx, years: number): number {
  if (years <= 0) throw new PlayerError('Phải chọn số năm tĩnh dưỡng.');
  const p = ctx.run.player;
  const real = passTime(ctx, years);
  p.injury = Math.max(0, p.injury - real * (restHeal(p.realm) - HEAL));
  p.demon = Math.max(0, p.demon - real);
  p.scar = Math.max(0, p.scar - (real / REALMS[p.realm].turn) * SCAR_HEAL);
  return real;
}

/** Vết tổn thêm sau mỗi lần xung kích hỏng, và mức nặng nhất. */
export const SCAR_ADD = 25;
export const SCAR_MAX = 75;
/** Số năm tĩnh dưỡng để lành hẳn vết tổn. */
export const scarYears = (run: RunState): number => (run.player.scar / SCAR_HEAL) * REALMS[run.player.realm].turn;

export interface BreakPlan {
  target: number;
  block?: string; // lý do chưa xung kích được
  sources: { label: string; add: number }[];
  chance: number;
  failInjury: number;
  failScar: number;
}

/** Vì sao tâm pháp còn trừ tỉ lệ: chưa thuần, không hợp linh căn, hay quá trần. */
const tamWhy = (parts: readonly Part[]): string => `Tâm pháp ${['chưa thuần', 'không hợp linh căn', 'quá trần'].filter((_, i) => (parts[i]?.mult ?? 1) < 1).join(', ')}`;

/** Tính trước, không đổi gì, không rút ngẫu nhiên. Màn chuẩn bị và lúc gieo dùng CHUNG hàm này. */
export function breakPlan(run: RunState): BreakPlan {
  const p = run.player;
  const target = p.realm + 1;
  const plan: BreakPlan = { target, sources: [], chance: 0, failInjury: 30 + p.realm * 3, failScar: Math.min(SCAR_ADD, SCAR_MAX - p.scar) };
  if (target >= REALMS.length || p.realm >= WORLD_CAP) return { ...plan, block: 'Cần phi thăng mới lên tiếp được.' };
  if (!atPeak(run)) plan.block = `Chưa viên mãn ${REALMS[p.realm].n}.`;
  else if (p.injury > 50) plan.block = 'Thương thế quá nặng.';
  const tam = tamPower(p);
  plan.sources = [
    { label: 'Tỉ lệ gốc', add: BREAK_BASE[target] },
    { label: 'Căn cốt', add: (p.stats.can - 10) * 0.01 },
    { label: 'Ngộ tính', add: (p.stats.ngo - 10) * 0.01 },
    { label: 'Thương thế', add: -p.injury * 0.003 },
    { label: 'Tâm ma', add: -p.demon * 0.002 },
    { label: 'Đan phá cảnh', add: typeof run.flags.phaCanh === 'number' ? run.flags.phaCanh : run.flags.phaCanh ? 0.08 : 0 },
    { label: tam.book ? tamWhy(tam.parts) : 'Chưa có tâm pháp', add: BREAK_BASE[target] * (tam.total - 1) * 0.6 },
    { label: 'Vết tổn', add: (-BREAK_BASE[target] * p.scar) / 100 },
  ].filter((s) => Math.abs(s.add) > 1e-9);
  plan.chance = Math.max(0.01, Math.min(0.95, plan.sources.reduce((x, s) => x + s.add, 0)));
  return plan;
}

export function breakthrough(ctx: Ctx): boolean {
  const { run } = ctx;
  const p = run.player;
  const plan = breakPlan(run);
  if (plan.block) throw new PlayerError(plan.block);
  const ok = ctx.rng.chance(plan.chance), was = { injury: p.injury, demon: p.demon, scar: p.scar, life: lifespan(p) };
  delete run.flags.phaCanh;
  passTime(ctx, REALMS[p.realm].turn);
  if (run.dead) return false;
  const out: Outcome = { title: 'Đột phá', choice: 'Xung kích', result: ok ? 'success' : 'failure', text: [], changes: [], items: [] };
  ctx.outcome = out;
  if (ok) {
    p.realm = plan.target;
    p.stage = 0;
    p.progress = 0;
    p.scar = 0;
    addLog(ctx, `Đột phá thành công: ${realmName(p.realm, 0)}.`, 'mark');
    out.text.push(`Ngươi đã là ${realmName(p.realm, 0)}.`);
    out.changes.push(`Thọ nguyên +${Math.round(lifespan(p) - was.life)} năm`);
    if (slotsOf(p.realm) > slotsOf(p.realm - 1)) {
      addLog(ctx, 'Kinh mạch rộng thêm, vận hành được thêm một chiêu.', 'good');
      out.text.push('Kinh mạch rộng thêm, vận hành được thêm một chiêu.');
      out.changes.push('Thêm một ô chiêu');
    }
    if (p.realm === 1) out.text.push(`Linh khí nhập thể, ngươi biết đánh ra ${SKILLS[INNATE].name}. Muốn có chiêu thật sự thì phải học từ sách.`);
    out.open = 'phap';
  } else {
    p.scar = Math.min(SCAR_MAX, p.scar + SCAR_ADD);
    p.progress = 0.6;
    p.injury = Math.min(100, p.injury + plan.failInjury);
    p.demon = Math.min(100, p.demon + 6);
    addLog(ctx, `Xung kích ${REALMS[plan.target].n} thất bại, thân mang thương thế, kinh mạch có vết tổn.`, 'bad');
    out.text.push(`Xung kích ${REALMS[plan.target].n} thất bại, tu vi rơi lại.`);
    const add = (name: string, x: number) => { if (Math.round(x) > 0) out.changes.push(`${name} +${Math.round(x)}`); };
    add('Thương thế', plan.failInjury);
    add('Tâm ma', p.demon - was.demon);
    add('Vết tổn', p.scar - was.scar);
  }
  return ok;
}
