// Nguồn sách không mua: việc ở thôn khởi đầu (chắc chắn có tâm pháp và chiêu đầu tiên) và người quen truyền.
import { passTime } from './cultivation.ts';
import { giveItem } from './events.ts';
import { meet } from './npc.ts';
import { keyed } from './rng.ts';
import { addLog, PlayerError, type Ctx, type RunState } from './state.ts';
import { leanOf } from './study.ts';
import type { World } from './world.ts';
import { BOOK_LIST, BOOKS, skillBook, type BookDef } from '../data/books.ts';
import { HOME_JOBS, SOLDIER_SKILLS, type HomeJob } from '../data/origins.ts';
import { npcPath } from '../data/paths.ts';
import { REALMS } from '../data/realms.ts';

// ---------- Thôn khởi đầu ----------

/** Tâm pháp thì phải còn giữ mới tính là có: bán mất thì thầy đồ chép lại cho. */
const owns = (run: RunState, kind: string): boolean => BOOK_LIST.some((b) => b.kind === kind && (run.player.bag[b.id] > 0 || (kind !== 'tam' && run.player.books[b.id] !== undefined)));
const done = (run: RunState, j: HomeJob): boolean => !!run.flags[`que:${j.id}`] && (j.gives !== 'tam' || owns(run, 'tam'));
/** Quyển mà việc ở thôn sẽ cho. */
export const homeBook = (run: RunState, j: HomeJob): string => (j.gives === 'tam' ? 't_vo' : skillBook(keyed(run.seed, 'lao_binh').pick(SOLDIER_SKILLS)!)!.id);

export interface HomeJobView extends HomeJob { book: string; block?: string }
/** Việc ở thôn khởi đầu; ở nơi khác thì không có. */
export function homeJobs(run: RunState): HomeJobView[] {
  if (run.place !== run.home) return [];
  return HOME_JOBS.map((j): HomeJobView => {
    const block = run.dead ? 'Kiếp này đã hết.' : run.active ? 'Đang có việc dở.' : done(run, j) ? 'Đã làm.' : owns(run, j.gives) ? (j.gives === 'tam' ? 'Ngươi đã có tâm pháp.' : 'Ngươi đã có sách chiêu.') : undefined;
    const v = { ...j, book: homeBook(run, j) };
    return block ? { ...v, block } : v;
  });
}
export function doHomeJob(ctx: Ctx, id: string): void {
  const { run } = ctx, j = homeJobs(run).find((x) => x.id === id);
  if (!j) throw new PlayerError('Phải về thôn cũ mới có việc này.');
  if (j.block) throw new PlayerError(j.block);
  run.flags[`que:${id}`] = true;
  passTime(ctx, j.years);
  if (run.dead) return;
  ctx.outcome = { title: j.name, choice: '', text: [j.done], changes: [], items: [] };
  giveItem(ctx, j.book, 1);
  addLog(ctx, `${j.name}, được ${BOOKS[j.book].name}.`, 'good');
}

// ---------- Người quen truyền ----------

/** Hảo cảm để được truyền chép tay, toàn bản. */
export const ASK_AFFINITY = 40;
export const ASK_FULL = 75;
export const askYears = (realm: number): number => 0.05 * REALMS[realm].turn;
/** Quyển người ấy sẽ truyền: chiêu của lối họ, vừa tầm cả hai, ngươi chưa có. */
export function askedBook(run: RunState, id: string, world: World): BookDef | undefined {
  const n = run.npcs[id], p = run.player;
  if (!n) return undefined;
  const path = npcPath(run.seed, n, world), edition = n.affinity >= ASK_FULL ? 2 : 1;
  const list = BOOK_LIST.filter((b) => b.school === path && b.edition === edition && b.src.includes('truyen') && b.need <= Math.min(n.realm, Math.max(1, p.realm + 1)) && !(p.bag[b.id] > 0) && p.books[b.id] === undefined);
  const top = Math.max(0, ...list.map((b) => b.need));
  return keyed(run.seed, 'truyen', id).pick(list.filter((b) => b.need === top));
}
export function askBookBlock(run: RunState, id: string, world: World): string | undefined {
  const n = run.npcs[id], lean = leanOf(run.player);
  if (run.dead) return 'Kiếp này đã hết.';
  if (run.active) return 'Đang có việc dở.';
  if (!n?.alive || n.place !== run.place) return 'Người này không ở đây.';
  if (!n.known) return 'Chưa quen người này.';
  if (run.flags[`truyen:${id}`]) return 'Người này đã truyền cho ngươi một quyển.';
  if (n.affinity < ASK_AFFINITY) return `Cần hảo cảm ${ASK_AFFINITY}.`;
  if (n.realm < 1) return 'Người này chưa nhập đạo.';
  if (lean.length && !lean.includes(npcPath(run.seed, n, world))) return 'Khác lối, người này không truyền.';
  if (!askedBook(run, id, world)) return 'Người này không còn gì để truyền.';
  return undefined;
}
export function askBook(ctx: Ctx, id: string): void {
  const { run, world } = ctx, why = askBookBlock(run, id, world);
  if (why) throw new PlayerError(why);
  const b = askedBook(run, id, world)!, n = meet(ctx, id);
  run.flags[`truyen:${id}`] = true;
  passTime(ctx, askYears(run.player.realm));
  if (run.dead) return;
  ctx.outcome = { title: n.name, choice: 'Xin truyền', text: [`${n.name} đọc từng câu cho ngươi chép, sửa từng chỗ ngươi chép sai.`], changes: [], items: [] };
  giveItem(ctx, b.id, 1);
  addLog(ctx, `${n.name} truyền cho ngươi ${b.name}.`, 'good');
}
