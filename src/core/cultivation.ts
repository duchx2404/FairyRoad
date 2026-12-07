// Thời gian, tu luyện, đột phá của người chơi.
import { flushNews } from './npc.ts';
import { hocVienTick, tocHoc } from './hoc_vien.ts';
import { dauHonTick } from './dau_hon.ts';
import { tongGhiTen, tongTick } from './tong_hs.ts';
import { quaBinhCanh } from './tien_thao.ts';
import { SONG_TU, songTu } from './dao_lu.ts';
import { chiDiem } from './de_tu.ts';
import { syncWorld } from './people.ts';
import type { World } from './world.ts';
import { addLog, age, lifespan, PlayerError, type Ctx, type Outcome, type Player, type RunState } from './state.ts';
import { grow, INNATE, slotsOf, tamPower, type Part } from './study.ts';
import { BREAK_BASE, hsLevel, LAST_STAGE, REALMS, realmName, stageYears, topStage, WORLD_CAP } from '../data/realms.ts';
import { SKILLS } from '../data/skills.ts';
import { COT_RIENG } from '../data/hon_su/cot_rieng.ts';

/** Tiền tháng: cờ, số kim hồn tệ mỗi tháng, cờ ghi số tháng đã trả. */
// Bổng lộc Võ Hồn Điện (cờ vo_hon_dien) chuyển sang tong_hs.ts từ H5d: trả theo chức.
const PAY: [string, number, string][] = [['huy_chuong', 1, 'tro_cap']];

/** Hồn sư làm việc khác (đi đường, dò xét, săn, học, tĩnh dưỡng…) vẫn tăng hồn lực, bằng ngần này phần tốc độ khi bế quan
 *  (user 2026-12-07: làm gì cũng tăng nhưng chậm hơn tập trung tu luyện). Đề xuất, đo lại bằng bot. */
export const TU_NGOAI = 0.3;

/** Thời gian trôi: thế giới tính bù; hết thọ thì dừng đúng năm hết thọ. Trả số năm thật sự trôi.
 *  tu: đang bế quan (cultivateHonSu tự cộng hồn lực đủ tốc độ), không cộng phần tu ngoài nữa. */
export function passTime(ctx: Ctx, years: number, tu = false): number {
  const { run } = ctx;
  // Tốc độ tính ở chỗ đứng trước khi thời gian trôi (đi đường thì là chặng vừa rời).
  const tuNgoai = !tu && run.player.hs && !noHonLuc(run.player) && !atPeak(run) ? speed(run, ctx.world) * TU_NGOAI : 0;
  if (!(years >= 0) || !Number.isFinite(years)) throw new Error(`Số năm không hợp lệ: ${years}`);
  const left = run.player.born + lifespan(run.player) - run.year;
  const real = Math.max(0, Math.min(years, left));
  // Tiền tháng của hồn sư (cờ = năm bắt đầu): huy chương Võ Hồn Điện một đồng, người của Võ Hồn Điện năm đồng bổng lộc.
  for (const [flag] of PAY) if (run.flags[flag] === true) run.flags[flag] = run.year;
  tongGhiTen(ctx);
  run.year += real;
  for (const [flag, per, paidKey] of PAY) {
    const since = run.flags[flag];
    if (typeof since !== 'number') continue;
    const due = Math.floor((run.year - since) * 12 + 1e-9), paid = Number(run.flags[paidKey] ?? 0);
    if (due > paid) { run.player.stones += (due - paid) * per; run.flags[paidKey] = due; }
  }
  run.player.injury = Math.max(0, run.player.injury - real * HEAL * lanhK(run.player));
  if (tuNgoai > 0 && real > 0) tangHonLuc(ctx, real * tuNgoai);
  hocVienTick(ctx);
  dauHonTick(ctx);
  tongTick(ctx);
  grow(ctx, real);
  syncWorld(ctx);
  flushNews(ctx);
  if (years >= left) die(ctx, 'thọ nguyên cạn kiệt');
  return real;
}

export function die(ctx: Ctx, cause: string): void {
  if (ctx.run.dead) return;
  // Tương Tư Đoạn Trường Hồng: giữ hồn một lần (không cứu được thọ tận).
  const hs = ctx.run.player.hs;
  if (hs?.giuHon && !cause.startsWith('thọ nguyên') && !cause.startsWith('hiến tế')) {
    delete hs.giuHon;
    ctx.run.player.injury = 95;
    ctx.outcome?.text.push('Tương Tư Đoạn Trường Hồng giữ lại hồn ngươi. Rất lâu sau ngươi mới gượng dậy được, thương thế cực nặng.');
    addLog(ctx, `Suýt ${cause}: Tương Tư Đoạn Trường Hồng giữ lại hồn, gượng sống được.`, 'mark');
    return;
  }
  ctx.run.dead = { year: ctx.run.year, cause };
  ctx.run.active = undefined;
  addLog(ctx, `${ctx.run.player.name} ${cause}, hưởng thọ ${Math.floor(age(ctx.run))} tuổi.`, 'mark');
}

/** Tốc độ tu luyện, kèm từng nguồn để giao diện giải thích. */
export function speedSources(run: RunState, world: World): { label: string; mult: number }[] {
  const p = run.player;
  if (p.hs) {
    // Hồn sư: tiên thiên trên 5 cấp thì mỗi cấp nhanh thêm 5%, cấp thần thêm 50%; song sinh thêm 10%.
    const tt = p.hs.tt >= 20 ? 1.5 : 1 + Math.max(0, p.hs.tt - 5) * 0.05;
    return [
      { label: 'Tiên thiên hồn lực', mult: tt },
      ...(p.hs.vh2 ? [{ label: 'Song sinh võ hồn', mult: 1.1 }] : []),
      { label: 'Hồn lực nơi này', mult: world.place(run.place).qi },
      ...(tocHoc(run, world) !== 1 ? [{ label: run.hv?.cong ? 'Học viện (công độc sinh)' : 'Học viện', mult: tocHoc(run, world) }] : []),
      ...((dl) => (dl ? [{ label: `Song tu với ${dl.name}`, mult: SONG_TU }] : []))(songTu(run)),
      ...(chiDiem(run) !== 1 ? [{ label: 'Giáo Hoàng chỉ điểm', mult: chiDiem(run) }] : []),
      { label: 'Ngộ tính', mult: 1 + (p.stats.ngo - 10) * 0.04 },
      { label: 'Thương thế', mult: 1 - p.injury / 200 },
    ];
  }
  return [
    { label: 'Linh căn', mult: p.root },
    { label: 'Tâm pháp', mult: tamPower(p).total },
    { label: 'Linh khí nơi này', mult: world.place(run.place).qi },
    { label: 'Ngộ tính', mult: 1 + (p.stats.ngo - 10) * 0.04 },
    { label: 'Thương thế', mult: 1 - p.injury / 200 },
  ];
}
export const speed = (run: RunState, world: World): number => Math.max(0.02, speedSources(run, world).reduce((x, s) => x * s.mult, 1));

/** Tu tiên: viên mãn, chờ đột phá. Hồn sư: đứng ở bình cảnh (cấp 10, 20…), chờ hồn hoàn. */
export const atPeak = (run: RunState): boolean => {
  const p = run.player;
  if (p.hs) return p.progress >= 1 && p.realm > 0 && p.stage >= topStage(p.realm);
  return p.progress >= 1 && (p.realm === 0 || p.stage >= LAST_STAGE);
};

/** Hồn sư không có chút hồn lực nào: sống như phàm nhân, phải có cơ duyên mới tu được. */
export const noHonLuc = (p: Player): boolean => !!p.hs && p.realm === 0 && p.progress <= 0;

/** Bế quan hồn sư: tu từng cấp, cấp 1 tới thẳng không cần hồn hoàn, dừng ở bình cảnh. */
function cultivateHonSu(ctx: Ctx, years: number): number {
  const { run } = ctx, p = run.player, v = speed(run, ctx.world);
  if (p.hs?.chuaThuc) throw new PlayerError('Chưa thức tỉnh võ hồn: sáu tuổi làm lễ thức tỉnh rồi mới tu luyện được.');
  if (noHonLuc(p)) throw new PlayerError('Tiên thiên hồn lực bằng không: không tu luyện được. Phải có cơ duyên mới có hồn lực.');
  if (p.realm >= WORLD_CAP && atPeak(run)) throw new PlayerError(`Đã tới cực hạn của người: cấp ${hsLevel(p.realm, p.stage)}.`);
  // Bình cảnh được miễn (Cửu Phẩm Tử Chi): qua luôn.
  const qua = atPeak(run) ? quaBinhCanh(p) : '';
  if (qua) addLog(ctx, qua, 'good');
  if (atPeak(run)) throw new PlayerError(`Đã tới bình cảnh cấp ${hsLevel(p.realm, p.stage)}: cần hấp thu hồn hoàn mới lên tiếp được.`);
  // Số năm tới bình cảnh, để không phí thọ.
  const top = topStage(p.realm);
  let need = (1 - p.progress) * stageYears(p.realm);
  if (p.realm === 0) need += LAST_STAGE * stageYears(1) + stageYears(1);
  else need += (top - p.stage) * stageYears(p.realm);
  const real = passTime(ctx, Math.min(years, need / v), true);
  if (run.dead) return real;
  tangHonLuc(ctx, real * v + 1e-9);
  return real;
}

/** Cộng hồn lực ứng với ngần này năm tu ở tốc độ ×1: lên từng cấp, cấp 1 tới thẳng, dừng ở bình cảnh (bế quan và tu ngoài dùng chung). */
function tangHonLuc(ctx: Ctx, x1Years: number): void {
  const { run } = ctx, p = run.player, top = topStage(p.realm);
  let left = x1Years;
  while (left > 0 && !atPeak(run)) {
    const per = stageYears(p.realm), step = Math.min(left, (1 - p.progress) * per);
    p.progress += step / per;
    left -= step;
    if (p.progress < 1 - 1e-9) break;
    if (p.realm === 0) {
      Object.assign(p, { realm: 1, stage: 0, progress: 0 });
      addLog(ctx, 'Hồn lực đạt cấp 1: thành Hồn Sĩ.', 'good');
    } else if (p.stage < top) {
      p.stage++;
      p.progress = 0;
      addLog(ctx, `Hồn lực lên cấp ${hsLevel(p.realm, p.stage)}.`, 'good');
    } else {
      p.progress = 1;
      const qua = quaBinhCanh(p);
      if (qua) {
        addLog(ctx, qua, 'good');
        continue;
      }
      addLog(ctx, p.realm >= WORLD_CAP ? `Hồn lực đầy cấp ${hsLevel(p.realm, p.stage)}: cực hạn của người. Từ đây chỉ còn ngưng tụ hồn đan.` : `Hồn lực đầy cấp ${hsLevel(p.realm, p.stage)}, chạm bình cảnh: cần hồn hoàn thứ ${(p.hs?.rings.length ?? 0) + 1}.`, 'mark');
    }
  }
  p.progress = Math.min(1, p.progress);
}

/** Bế quan. Dừng sớm khi chạm đỉnh cảnh giới để khỏi phí thọ. */
export function cultivate(ctx: Ctx, years: number): number {
  const { run } = ctx;
  const p = run.player;
  if (years <= 0) throw new PlayerError('Phải chọn số năm bế quan.');
  if (p.hs) return cultivateHonSu(ctx, years);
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
/** Hồn sư có hồn đan: hồi phục nhanh thêm 50% (lành thương, hồi hồn lực trong trận). */
export const HON_DAN_HOI = 1.5;
export const hoiK = (p: Player): number => (p.hs?.honDan ? HON_DAN_HOI : 1);
/** Thương thế lành nhanh: hồn đan, và hồn cốt riêng có tự hồi phục (Lam Ngân Hoàng của A Ngân). Hồn lực trong trận vẫn theo hoiK. */
export const lanhK = (p: Player): number =>
  (p.hs?.cot ?? []).reduce((k, c) => k * (c?.rieng ? COT_RIENG[c.rieng]?.lanh ?? 1 : 1), hoiK(p));
/** Số năm tĩnh dưỡng để lành hẳn thương thế. */
export const healYears = (p: Player): number => p.injury / (restHeal(p.realm) * lanhK(p));
/** Vết tổn lành trong một nhịp cảnh giới tĩnh dưỡng. */
export const SCAR_HEAL = 12.5;
/** Tĩnh dưỡng: lúc nào cũng làm được, nên không thể kẹt (đỉnh cảnh giới mà thương nặng, hoặc chạm trần giới). */
export function rest(ctx: Ctx, years: number): number {
  if (years <= 0) throw new PlayerError('Phải chọn số năm tĩnh dưỡng.');
  const p = ctx.run.player;
  const real = passTime(ctx, years);
  p.injury = Math.max(0, p.injury - real * (restHeal(p.realm) - HEAL) * lanhK(p));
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
  if (p.hs) return { ...plan, block: 'Hồn sư qua bình cảnh bằng cách hấp thu hồn hoàn, không xung kích.' };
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
