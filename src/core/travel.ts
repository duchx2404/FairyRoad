// Đi lại và hiểu biết về bản đồ. Đi từng chặng; chặng hiểm có thể gặp chuyện giữa đường và dừng lại ở đó.
import { AMBUSH, startAmbush } from './battle.ts';
import { passTime } from './cultivation.ts';
import { drawEvent, hasEvent } from './events.ts';
import { flyRealm } from './hon_cot.ts';
import { diNhanh } from './cho.ts';
import { addLog, PlayerError, type Ctx, type RunState } from './state.ts';
import { hoDao } from './ho_dao.ts';
import { travelYears, type Route, type World } from './world.ts';

/** Xác suất gặp chuyện mỗi chặng cho một bậc nguy hiểm. */
const ROAD_RISK = 0.06;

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

/** Trả true nếu tới nơi, false nếu bị chặn giữa đường (sự kiện ở run.active, trận ở run.battle) hoặc hết thọ. */
export function travel(ctx: Ctx, to: string, hoi = false): boolean {
  const { run, world } = ctx;
  if (run.active) throw new PlayerError('Đang có việc dở.');
  const plan = travelPlan(run, world, to, hoi);
  if (plan.block || !plan.route) throw new PlayerError(plan.block ?? 'Không đi được.');
  const { path } = plan.route;
  for (let i = 1; i < path.length; i++) {
    const road = world.next(run.place).filter((n) => n.id === path[i] && (n.road.minRealm ?? 0) <= run.player.realm)
      .sort((a, b) => a.road.len - b.road.len)[0].road;
    // Bay được (ngoại phụ hồn cốt dạng cánh) thì đi nhanh như Phong Hào.
    passTime(ctx, travelYears(road.len, flyRealm(run.player)) / diNhanh(run.player)); // hồn đạo khí phi hành
    if (run.dead) return false;
    run.place = path[i];
    discover(run, world, path[i]);
    const danger = world.place(path[i]).danger;
    if (hasEvent(ctx, 'duong') && ctx.rng.chance(danger * ROAD_RISK)) {
      drawEvent(ctx, 'duong');
      return i === path.length - 1;
    }
    if (danger >= 2 && ctx.rng.chance(danger * AMBUSH)) {
      // Có hộ đạo giả Phong Hào theo sát (ho_dao.ts): kẻ phục kích thấy uy áp là tản đi, đi tiếp.
      if (hoDao(run, world)) { addLog(ctx, `Gần ${world.place(path[i]).name} có kẻ rình phục kích, thấy uy áp của hộ đạo giả thì lặng lẽ tản đi.`); continue; }
      startAmbush(ctx);
      return i === path.length - 1;
    }
  }
  return true;
}
