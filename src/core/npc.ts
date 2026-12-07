// Đời NPC, mô phỏng theo MỐC QUYẾT ĐỊNH thay vì nhịp năm cố định.
// Mỗi NPC tự nhớ mốc kế tiếp (nextAt); mỗi mốc gieo bằng khoá (seed, id, ticks).
//  → tính bù một lần 500 năm hay năm trăm lần 1 năm cho kết quả y hệt;
//  → cảnh giới cao (thọ hàng tỉ năm) không tốn thêm vòng lặp, vì mốc dài theo cảnh giới.
import { keyed, type Rng } from './rng.ts';
import { addLog, type Ctx, type LifeKind, type NpcState, type RunState } from './state.ts';
import { BREAK_BASE, NPC_MAX_REALM, REALMS, realmName, stageYears, topStage } from '../data/realms.ts';

/** Chặn an toàn: không NPC nào cần nhiều mốc tới vậy trong một lần tính bù. */
const MAX_TICKS = 20000;
/** Xác suất tử nạn cộng dồn trong trọn một đời thọ. */
const ACCIDENT_PER_LIFE = 0.15;
/** Đột phá hỏng: xác suất bỏ mạng, và xác suất tổn đạo cơ vĩnh viễn. */
const FAIL_DEATH = 0.1;
const FAIL_STUCK = 0.25;
/** Hảo cảm (trị tuyệt đối) từ mức này thì tin lớn về người đó mới tới tai người chơi. */
export const NEWS_AFFINITY = 30;

const RANK: Record<LifeKind, number> = { qua_doi: 3, dot_pha: 2, that_bai: 1 };

export interface NewNpc {
  id: string;
  name: string;
  gender: 'nam' | 'nu';
  age: number;
  talent: number;
  realm?: number;
  place: string;
  affinity?: number;
  faction?: string;
  /** Năm vào đời; không ghi = năm hiện tại. */
  at?: number;
}

export function addNpc(run: RunState, o: NewNpc): NpcState {
  if (run.npcs[o.id]) throw new Error(`Trùng id NPC: ${o.id}`);
  const at = o.at ?? run.year;
  const n: NpcState = {
    id: o.id, name: o.name, gender: o.gender, born: at - o.age, talent: o.talent,
    realm: o.realm ?? 0, stage: 0, home: o.place, place: o.place, alive: true, affinity: o.affinity ?? 0,
    nextAt: at, ticks: 0, since: at, caps: {},
  };
  n.nextAt = at + interval(n, keyed(run.seed, 'npc', n.id, 'start').range(0.2, 1));
  if (o.faction) n.faction = o.faction;
  run.npcs[o.id] = n;
  return n;
}

/** Khoảng tới mốc kế: thời gian tu một tiểu cảnh giới, lệch ngẫu nhiên. */
function interval(n: NpcState, jitter: number): number {
  return Math.max(1, (stageYears(n.realm) / Math.max(0.2, n.talent)) * jitter);
}

/** Cảnh giới đích mà NPC tự tu tới được. */
const npcCap = (run: RunState): number => Math.min(NPC_MAX_REALM, typeof run.flags.npcCap === 'number' ? run.flags.npcCap : 9);

function tell(ctx: Ctx, n: NpcState, kind: LifeKind, year: number, text: string, tone: 'good' | 'bad'): void {
  n.life = { kind, year };
  if (!n.known || Math.abs(n.affinity) < NEWS_AFFINITY) return;
  // Tin tới tai: cập nhật hiểu biết của người chơi. Một người chỉ giữ dòng quan trọng nhất.
  n.known = { year, realm: n.realm, stage: n.stage, place: n.place, dead: !n.alive, via: 'tin' };
  const old = ctx.news.get(n.id);
  if (!old || RANK[kind] >= old.rank) ctx.news.set(n.id, { year, text, tone, rank: RANK[kind] });
}

export function kill(ctx: Ctx, n: NpcState, year: number, cause: string): void {
  n.alive = false;
  n.died = year;
  n.cause = cause;
  tell(ctx, n, 'qua_doi', year, `Tin dữ: ${n.name} đã ${cause}.`, 'bad');
}

/** Đổi chỗ ở cuối mỗi mốc: đi xa thì hay về quê, ở quê thì thỉnh thoảng sang nơi kề. */
function move(ctx: Ctx, n: NpcState, rng: Rng): void {
  const roll = rng.next();
  const pick = rng.next();
  // Con của người chơi chưa tới 16 tuổi thì ở nhà.
  if (n.con && ctx.run.year - n.born < 16) return;
  if (n.place !== n.home && roll < 0.5) n.place = n.home;
  else if (roll > 0.75) {
    const next = ctx.world.next(n.place).filter((x) => (x.road.minRealm ?? 0) <= n.realm && ctx.world.place(x.id).danger <= n.realm + 1);
    if (next.length) n.place = next[Math.floor(pick * next.length)].id;
  }
}

/** Tính bù một NPC tới năm hiện tại. Gọi bao nhiêu lần, chia nhỏ thế nào cũng ra cùng kết quả. */
export function syncNpc(ctx: Ctx, n: NpcState): void {
  // Nhân vật truyện: nơi ở, cấp, năm mất do truyen.ts đặt theo bảng, không tự tu, không tử nạn ngẫu nhiên.
  if (n.truyen) return;
  syncTu(ctx, n);
  // Đạo lữ đi cùng người chơi (dao_lu.ts): ở đâu cũng theo người chơi.
  if (n.alive && n.diCung) n.place = ctx.run.place;
  // Ở ký túc xá riêng của Thánh Tử (ky_tuc.ts): ở yên đó.
  else if (n.alive && n.kyTuc) n.place = n.kyTuc;
}
function syncTu(ctx: Ctx, n: NpcState): void {
  const to = ctx.run.year;
  const cap = npcCap(ctx.run);
  for (let guard = 0; n.alive && guard < MAX_TICKS; guard++) {
    const oldAge = n.born + REALMS[n.realm].life;
    if (oldAge <= n.nextAt) {
      if (oldAge > to) return;
      kill(ctx, n, Math.max(oldAge, n.since), 'thọ tận');
      return;
    }
    if (n.nextAt > to) return;

    const year = n.nextAt;
    const rng = keyed(ctx.run.seed, 'npc', n.id, n.ticks++);
    const hazard = 1 - Math.exp((-ACCIDENT_PER_LIFE * (year - n.since)) / REALMS[n.realm].life);
    n.since = year;
    if (rng.chance(hazard)) {
      kill(ctx, n, year, 'bỏ mạng nơi hiểm địa');
      return;
    }
    if (n.realm > 0 && n.stage < topStage(n.realm)) {
      n.stage++;
    } else if (n.realm < cap && !n.stuck) {
      const p = Math.min(0.95, BREAK_BASE[n.realm + 1] * n.talent ** 0.7);
      if (rng.chance(p)) {
        n.realm++;
        n.stage = 0;
        tell(ctx, n, 'dot_pha', year, `${n.name} đột phá ${realmName(n.realm, 0)}.`, 'good');
      } else {
        const fate = rng.next();
        if (fate < FAIL_DEATH) {
          kill(ctx, n, year, 'đột phá thất bại, thân tử đạo tiêu');
          return;
        }
        if (fate < FAIL_DEATH + FAIL_STUCK) n.stuck = true;
        tell(ctx, n, 'that_bai', year, `${n.name} xung kích ${REALMS[n.realm + 1].n} bất thành${n.stuck ? ', tổn hại đạo cơ' : ''}.`, 'bad');
      }
    }
    move(ctx, n, rng);
    n.nextAt = year + interval(n, rng.range(0.8, 1.2));
  }
}

/** Ghi các tin đã gom, cũ trước. */
export function flushNews(ctx: Ctx): void {
  for (const x of [...ctx.news.values()].sort((a, b) => a.year - b.year)) addLog(ctx, x.text, x.tone, x.year);
  ctx.news.clear();
}

/** Gặp mặt: thấy tận mắt nên biết đúng hiện trạng. */
export function meet(ctx: Ctx, id: string): NpcState {
  const n = ctx.run.npcs[id];
  if (!n) throw new Error(`Không có NPC ${id}`);
  syncNpc(ctx, n);
  n.known = { year: ctx.run.year, realm: n.realm, stage: n.stage, place: n.place, dead: !n.alive, via: 'gap' };
  return n;
}

/** Cộng hảo cảm có trần theo nguồn trong mỗi kỳ (năm); trả số thật sự cộng được. */
export function addAffinity(run: RunState, n: NpcState, amount: number, source: string, limit: number, period: number): number {
  const term = Math.floor(run.year / period);
  const used = n.caps[source]?.[0] === term ? n.caps[source][1] : 0;
  const got = amount > 0 ? Math.min(amount, Math.max(0, limit - used)) : amount;
  if (amount > 0) n.caps[source] = [term, used + got];
  n.affinity = Math.max(-100, Math.min(100, n.affinity + got));
  return got;
}
