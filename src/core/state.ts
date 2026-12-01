// Trạng thái một kiếp. Chỉ chứa dữ liệu JSON: không hàm, không Map/Set, không undefined trong mảng.
import { fromSeed, keyed, type Rng, type RngState } from './rng.ts';
import type { BattleState, El, PathId } from './battle-types.ts';
import type { EventDef } from './events.ts';
import type { World } from './world.ts';
import { playerEl } from '../data/paths.ts';
import { REALMS } from '../data/realms.ts';

export const SAVE_VERSION = 3;

export type Stat = 'can' | 'ngo' | 'than' | 'khi'; // căn cốt, ngộ tính, thần thức, khí vận
export type LifeKind = 'dot_pha' | 'that_bai' | 'qua_doi';

export interface Player {
  name: string;
  gender: 'nam' | 'nu';
  path: PathId;
  el: El;
  born: number;
  lifeBonus: number;
  stats: Record<Stat, number>;
  root: number; // hệ số tốc độ tu luyện của linh căn
  realm: number;
  stage: number;
  progress: number; // 0..1 tiểu cảnh giới hiện tại
  injury: number; // 0..100
  demon: number; // tâm ma 0..100
  stones: number;
  bag: Record<string, number>;
  fails: number; // số lần đột phá hỏng ở cảnh giới hiện tại
}

/** Chuyện vừa xảy ra trong đời NPC; sự kiện có thể khớp vào đây. */
export interface LifeEvent {
  kind: LifeKind;
  year: number;
  ref?: string;
}

/** Điều NGƯỜI CHƠI biết về một NPC. Giao diện chỉ đọc từ đây, không đọc thẳng NpcState. */
export interface Known {
  year: number;
  realm: number;
  stage: number;
  place: string;
  dead: boolean;
  via: 'gap' | 'tin';
}

export interface NpcState {
  id: string;
  name: string;
  gender: 'nam' | 'nu';
  born: number;
  talent: number; // 0.3 .. 2
  /** Đạo cơ tổn hại: không thể đột phá đại cảnh giới nữa. */
  stuck?: boolean;
  realm: number;
  stage: number;
  home: string;
  place: string;
  faction?: string;
  alive: boolean;
  died?: number;
  cause?: string;
  affinity: number; // -100 .. 100
  /** Năm của mốc quyết định kế tiếp; mỗi mốc là một lần gieo riêng (xem npc.ts). */
  nextAt: number;
  ticks: number;
  since: number; // năm của mốc gần nhất
  life?: LifeEvent;
  known?: Known;
  /** Bộ đếm trần hảo cảm: nguồn → [kỳ, đã nhận]. */
  caps: Record<string, [number, number]>;
}

export interface LogLine {
  year: number;
  text: string;
  tone?: 'good' | 'bad' | 'mark';
}

export interface ActiveEvent {
  id: string;
  npc?: string;
  npc2?: string;
  from?: string; // nơi chuỗi bắt đầu
}

/** Hậu quả chờ tới hạn. */
export interface Pending {
  id: string;
  at: number;
  place: string;
  npc?: string;
  npc2?: string;
}

/** Kết quả một lựa chọn, để giao diện kể lại; không lưu. */
export interface Outcome {
  title: string;
  choice: string;
  result?: 'success' | 'partial' | 'failure';
  text: string[];
  changes: string[];
  items: [string, number][];
}

export interface RunState {
  version: number;
  seed: string;
  rng: RngState;
  worldId: string;
  began: number; // năm bắt đầu kiếp
  year: number;
  place: string;
  /** Nơi đã biết: nghe nói hoặc đã tới. */
  map: Record<string, 'nghe' | 'den'>;
  /** Cư dân: chỗ ở → số đời đã sinh (xem people.ts). */
  slots: Record<string, number>;
  player: Player;
  npcs: Record<string, NpcState>;
  flags: Record<string, number | string | boolean>;
  /** Sự kiện đã gặp: id → [số lần, năm gần nhất]. */
  seen: Record<string, [number, number]>;
  pity: Record<string, number>;
  draws: number; // số lần rút sự kiện, làm khoá ngẫu nhiên
  active?: ActiveEvent;
  battle?: BattleState; // đang giao chiến: mọi việc khác phải chờ
  later?: Pending[];
  log: LogLine[];
  dead?: { year: number; cause: string };
}

export interface News {
  year: number;
  text: string;
  tone?: LogLine['tone'];
  rank: number;
}

/** Ngữ cảnh một hành động: run là BẢN SAO, chỉ được ghi lại khi hành động xong không lỗi. */
export interface Ctx {
  run: RunState;
  rng: Rng;
  events: ReadonlyMap<string, EventDef>;
  world: World;
  /** Tin NPC đang gom: mỗi người một dòng quan trọng nhất. */
  news: Map<string, News>;
  outcome?: Outcome;
}

/** Lỗi do người chơi (chưa đủ điều kiện…): hoàn tác và báo lý do, không tính là lỗi game. */
export class PlayerError extends Error {}

export const LOG_MAX = 400;
export function addLog(ctx: Ctx, text: string, tone?: LogLine['tone'], year = ctx.run.year): void {
  ctx.run.log.push(tone ? { year, text, tone } : { year, text });
  if (ctx.run.log.length > LOG_MAX) ctx.run.log.splice(0, ctx.run.log.length - LOG_MAX);
}

export const lifespan = (p: Player): number => REALMS[p.realm].life + p.lifeBonus;
export const age = (run: RunState): number => run.year - run.player.born;

export interface NewRun {
  seed: string;
  name: string;
  gender: 'nam' | 'nu';
  path: PathId;
}

export function createRun(o: NewRun, world: World): RunState {
  const rng = fromSeed(`${o.seed}|run`);
  const stat = () => rng.int(8, 14);
  return {
    version: SAVE_VERSION,
    seed: o.seed,
    rng: rng.state,
    worldId: world.def.id,
    began: 1000,
    year: 1000,
    place: keyed(o.seed, 'start').pick(world.def.starts ?? []) ?? world.def.start,
    map: {},
    slots: {},
    player: {
      name: o.name, gender: o.gender, path: o.path, el: playerEl(o.seed), born: 1000 - 12, lifeBonus: 0,
      stats: { can: stat(), ngo: stat(), than: stat(), khi: stat() },
      root: Math.round(rng.range(0.6, 1.6) * 100) / 100,
      realm: 0, stage: 0, progress: 0, injury: 0, demon: 0, stones: 20, bag: {}, fails: 0,
    },
    npcs: {}, flags: {}, seen: {}, pity: {}, draws: 0,
    log: [{ year: 1000, text: 'Một kiếp mới bắt đầu.', tone: 'mark' }],
  };
}
