// Đi lại và hiểu biết về bản đồ. Đi từng chặng; chặng hiểm có thể gặp chuyện giữa đường và dừng lại ở đó.
import { startAmbush } from './battle.ts';
import { passTime } from './cultivation.ts';
import { drawEvent, hasEvent } from './events.ts';
import { flyRealm } from './hon_cot.ts';
import { diNhanh } from './cho.ts';
import { addLog, PlayerError, type Ctx, type RunState } from './state.ts';
import { hoDao } from './ho_dao.ts';
import { travelYears, type Route, type World } from './world.ts';

/** User chốt 2026-12-07 (trước: mỗi chặng 6% × độ hiểm, cộng dồn, chuyến dài bị cắt ngang mấy lần, đứng lại giữa đường):
 *  mỗi chuyến có chuyện với xác suất CHUYEN_CO, tối đa một lần; xử lý xong (chọn xong, đánh xong) thì tự đi tiếp tới đích. */
export const CHUYEN_CO = 0.3;
/** Trọng số chọn chặng có chuyện theo độ hiểm, và chia sự kiện / phục kích (phục kích chỉ ở chặng hiểm từ 2). */
const ROAD_W = 2, AMBUSH_W = 1;

/** Tới nơi: biết rõ chỗ này và nghe nói các nơi kề. */
export function discover(run: RunState, world: World, id: string): void {
  run.map[id] = 'den';
  for (const n of world.next(id)) run.map[n.id] ??= 'nghe';
}

export interface TravelPlan {
  route?: Route;
  years: number;
  block?: string;
}

/** Tính trước chuyến đi; không đổi gì. Chỉ đi qua nơi đã từng tới, đích chỉ cần nghe nói.
 *  hoi: hỏi đường, theo biển chỉ dẫn (lệnh gõ chữ, user 2026-12-07): đích chưa nghe nói, đường qua nơi chưa từng tới cũng đi được;
 *  đường quá hiểm so với cảnh giới thì vẫn tránh. */
export function travelPlan(run: RunState, world: World, to: string, hoi = false): TravelPlan {
  if (to === run.place) return { years: 0, block: 'Đang ở đây rồi.' };
  if (!world.places.has(to) || (!hoi && !run.map[to])) return { years: 0, block: 'Chưa biết nơi này.' };
  const known = hoi ? () => true : (id: string) => run.map[id] === 'den';
  const route = world.route(run.place, to, run.player.realm, known);
  if (!route) {
    const ever = world.route(run.place, to, 99, known);
    return { years: 0, block: ever ? 'Đường quá hiểm, cảnh giới chưa đủ.' : 'Chưa biết đường tới.' };
  }
  return { route, years: travelYears(route.len, flyRealm(run.player)) / diNhanh(run.player) };
}

/** Trả true nếu tới nơi, false nếu bị chặn giữa đường (sự kiện ở run.active, trận ở run.battle) hoặc hết thọ.
 *  Bị chặn thì ghi run.diTiep: xử lý xong, Game gọi diTiep() đi nốt (lien = đoạn đi nốt, không gieo chuyện nữa). */
export function travel(ctx: Ctx, to: string, hoi = false, lien = false): boolean {
  const { run, world } = ctx;
  if (run.active) throw new PlayerError('Đang có việc dở.');
  const plan = travelPlan(run, world, to, hoi);
  if (plan.block || !plan.route) throw new PlayerError(plan.block ?? 'Không đi được.');
  const { path } = plan.route;
  // Gieo một lần cho cả chuyến: có chuyện không (CHUYEN_CO), ở chặng nào (theo độ hiểm), sự kiện hay phục kích.
  const ev = hasEvent(ctx, 'duong'), nguy = path.slice(1).map((id) => {
    const d = world.place(id).danger;
    return { ev: ev ? d * ROAD_W : 0, am: d >= 2 ? d * AMBUSH_W : 0 };
  });
  let cat = -1, phuc = false;
  if (!lien && nguy.some((n) => n.ev + n.am > 0) && ctx.rng.chance(CHUYEN_CO)) {
    cat = ctx.rng.weighted(nguy.map((_, i) => i), (i) => nguy[i].ev + nguy[i].am) ?? -1;
    if (cat >= 0) phuc = ctx.rng.chance(nguy[cat].am / (nguy[cat].ev + nguy[cat].am));
  }
  const dung = (i: number): boolean => {
    if (i < path.length - 1) run.diTiep = { to, ...(hoi && { hoi }) };
    return i === path.length - 1;
  };
  for (let i = 1; i < path.length; i++) {
    const road = world.next(run.place).filter((n) => n.id === path[i] && (n.road.minRealm ?? 0) <= run.player.realm)
      .sort((a, b) => a.road.len - b.road.len)[0].road;
    // Bay được (ngoại phụ hồn cốt dạng cánh) thì đi nhanh như Phong Hào.
    passTime(ctx, travelYears(road.len, flyRealm(run.player)) / diNhanh(run.player)); // hồn đạo khí phi hành
    if (run.dead) return false;
    run.place = path[i];
    discover(run, world, path[i]);
    if (i - 1 !== cat) continue;
    if (!phuc) {
      // Không có chuyện nào hợp ở đây thì đi tiếp.
      if (drawEvent(ctx, 'duong')) return dung(i);
      continue;
    }
    // Có hộ đạo giả Phong Hào theo sát (ho_dao.ts): kẻ phục kích thấy uy áp là tản đi, đi tiếp.
    if (hoDao(run, world)) { addLog(ctx, `Gần ${world.place(path[i]).name} có kẻ rình phục kích, thấy uy áp của hộ đạo giả thì lặng lẽ tản đi.`); continue; }
    startAmbush(ctx);
    return dung(i);
  }
  delete run.diTiep;
  return true;
}

/** Đi nốt chuyến bị chặn (run.diTiep) khi chuyện đã xong: không còn sự kiện chờ chọn, không còn trận. Trả true nếu có đi. */
export function diTiep(ctx: Ctx): boolean {
  const { run, world } = ctx, d = run.diTiep;
  if (!d || run.dead || run.active || run.battle) return false;
  delete run.diTiep;
  if (run.place === d.to) return false;
  // Đường không còn đi được (vd thua trận, thương nặng mà đường hiểm hơn cảnh giới) thì thôi, đứng lại.
  if (travelPlan(run, world, d.to, d.hoi).block) return false;
  travel(ctx, d.to, d.hoi, true);
  const ten = world.place(d.to).name;
  if (ctx.outcome) ctx.outcome.text.push(`Xong chuyện, ngươi đi tiếp tới ${ten}.`);
  addLog(ctx, `Đi tiếp tới ${ten}.`);
  return true;
}
