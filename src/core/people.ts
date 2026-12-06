// Cư dân: mỗi nơi có một số chỗ, mỗi chỗ cứ một kỳ lại có người đời mới lớn lên.
// Lịch các đời cố định theo seed, nên thế giới không cạn người dù người chơi sống mấy nghìn năm.
import { addNpc, syncNpc } from './npc.ts';
import { TRUYEN_GOC, truyenSync } from './truyen.ts';
import { dongHanhTick } from './dao_lu.ts';
import { keyed } from './rng.ts';
import type { Ctx, NpcState, RunState } from './state.ts';
import type { Seat, World } from './world.ts';
import { isHonSu } from '../data/realms.ts';

/** Số năm giữa hai đời ở một chỗ. */
export const GENERATION = 80;
const MAX_GENERATIONS = 400;

function spawn(run: RunState, world: World, place: string, seat: Seat, slot: number, gen: number, year: number): void {
  const rng = keyed(run.seed, 'person', place, slot, gen);
  const gender = rng.chance(0.5) ? 'nam' : 'nu';
  const [lo, hi] = seat.realm;
  // Đời đầu có đủ lứa tuổi và cảnh giới; các đời sau vào đời còn trẻ.
  // Cảnh giới cao hiếm hơn: bình phương số ngẫu nhiên.
  const high = rng.next() ** 2;
  const realm = gen === 0 ? lo + Math.floor(high * (hi - lo + 1)) : 0;
  const names = world.def.names;
  addNpc(run, {
    id: `${place}#${slot}.${gen}`,
    name: `${seat.faction?.family ?? rng.pick(names.family)} ${rng.pick(gender === 'nam' ? names.nam : names.nu)}`,
    gender, realm, at: year, place, faction: seat.faction?.id,
    // Hồn sư thọ ngắn (70–200 năm), lên cấp nhanh: tuổi theo cảnh giới thấp hơn nhiều.
    age: gen === 0 ? (isHonSu() ? rng.int(12, 40) + realm * 6 : rng.int(16, 45) + realm * 25) : 16,
    talent: Math.round((0.3 + rng.next() * rng.next() * 1.7) * 100) / 100,
  });
}

/** Sinh các đời còn thiếu tới năm hiện tại. */
export function populate(run: RunState, world: World): void {
  for (const [place, seats] of world.seats) {
    // Nơi thành phế tích (bien_co.ts): không còn ai lớn lên ở đó.
    if (world.place(place).kind !== world.places.get(place)!.kind) continue;
    for (let slot = 0; slot < seats.length; slot++) {
      const key = `${place}#${slot}`;
      const offset = keyed(run.seed, 'slot', place, slot).next();
      const due = Math.floor((run.year - run.began) / GENERATION + offset);
      let next = run.slots[key] ?? 0;
      if (due - next > MAX_GENERATIONS) throw new Error(`Quá nhiều đời phải sinh ở ${key}`);
      for (; next <= due; next++) {
        spawn(run, world, place, seats[slot], slot, next, next === 0 ? run.began : run.began + (next - offset) * GENERATION);
      }
      run.slots[key] = next;
    }
  }
}

/** Người đã mất mà người chơi chưa từng biết thì bỏ, để bản lưu không phình mãi. */
function prune(run: RunState): void {
  const busy = new Set([run.active, ...(run.later ?? [])].flatMap((x) => [x?.npc, x?.npc2]));
  for (const n of Object.values(run.npcs)) if (!n.alive && !n.known && n.affinity === 0 && !busy.has(n.id)) delete run.npcs[n.id];
}

/** Cả thế giới bắt kịp năm hiện tại. */
export function syncWorld(ctx: Ctx): void {
  populate(ctx.run, ctx.world);
  // Thế giới hồn sư có bản đồ Đấu La (có Thánh Hồn Thôn): nhân vật truyện và bảng mốc.
  if (isHonSu() && ctx.world.places.has(TRUYEN_GOC)) truyenSync(ctx);
  // Đi cùng người chơi lâu ngày thì thân hơn (đạo lữ, người trong chiến đội).
  if (isHonSu()) dongHanhTick(ctx.run);
  for (const n of Object.values(ctx.run.npcs)) if (n.alive) syncNpc(ctx, n);
  prune(ctx.run);
}

/** Người đang ở cùng chỗ: nhìn thấy được nên đọc hiện trạng thật. */
export const peopleAt = (run: RunState, place: string): NpcState[] =>
  Object.values(run.npcs).filter((n) => n.alive && !n.an && n.place === place).sort((a, b) => b.affinity - a.affinity || b.realm - a.realm || (a.id < b.id ? -1 : 1));
