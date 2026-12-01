// Tông môn (đợt 1): đệ tử ký danh, Tàng Kinh Các đổi sách bằng công đóng góp, ba việc tông. Bậc, lương, nhiệm vụ dài để đợt 4.
import { startSectFight } from './battle.ts';
import { passTime } from './cultivation.ts';
import { giveItem } from './events.ts';
import { keyed } from './rng.ts';
import { addLog, PlayerError, type Ctx, type RunState } from './state.ts';
import type { FactionDef, World } from './world.ts';
import { BOOK_LIST, BOOKS, type BookDef } from '../data/books.ts';
import { gradeId, gradeOf, ITEM } from '../data/items.ts';
import { CHINH, PATH_IDS } from '../data/paths.ts';
import { REALMS, unitOf } from '../data/realms.ts';

/** Nơi tông môn mà người chơi là đệ tử ký danh. */
export const mySect = (run: RunState): string | undefined => (typeof run.flags.ky_danh === 'string' ? run.flags.ky_danh : undefined);
export const sectAt = (world: World, place: string): FactionDef | undefined => (world.def.factions ?? []).find((f) => f.kind === 'tong' && f.seat === place);

// ---------- Tàng Kinh Các ----------

/** Một linh thạch giá sách bằng chừng này công. */
const CONG_RATE = 0.4;
export const congPrice = (b: BookDef): number => Math.max(1, Math.round(b.price * CONG_RATE));
/** Lối một tông truyền dạy: theo phe, tông lớn dạy nhiều lối hơn. */
export function sectPaths(f: FactionDef): string[] {
  const rng = keyed(f.id, 'loi'), out: string[] = [];
  const side = PATH_IDS.filter((p) => f.side === 'trung' || (f.side === 'chinh') === CHINH.includes(p));
  for (let i = 0; i < f.tier + 1 && side.length; i++) out.push(side.splice(rng.int(0, side.length - 1), 1)[0]);
  return out;
}
/** Kho sách cố định của một tông: theo hệ, đường lối và cỡ. Tông lớn mới có chân bản, và chỉ của hệ mình. */
export function libraryOf(f: FactionDef): string[] {
  const paths = sectPaths(f), need = f.tier + 1;
  return BOOK_LIST.filter((b) => {
    if (!b.src.includes('thu_cac') || b.need > need) return false;
    if (b.edition > (b.need === 0 ? 3 : f.tier)) return false;
    if (b.kind === 'tam') return b.el === f.el;
    if (b.edition === 3) return paths[0] === b.school && (!b.el || b.el === f.el);
    return paths.includes(b.school) && (!b.el || b.el === f.el || b.edition === 1);
  }).map((b) => b.id);
}
export interface LibraryBook { id: string; cong: number; block?: string }
export interface LibraryView { sect: FactionDef; cong: number; member: boolean; block?: string; books: LibraryBook[] }
/** Tàng Kinh Các ở chỗ đang đứng; nơi không phải tông môn thì không có. Người ngoài chỉ thấy cửa và lý do. */
export function library(run: RunState, world: World): LibraryView | undefined {
  const sect = sectAt(world, run.place);
  if (!sect) return undefined;
  const member = mySect(run) === run.place, cong = run.cong[run.place] ?? 0, own = run.lent[run.place] ?? [];
  if (!member) return { sect, cong, member, block: mySect(run) ? `Ngươi là đệ tử ${sectAt(world, mySect(run)!)?.name ?? 'tông khác'}, ${sect.name} không mở cửa.` : `Chỉ đệ tử ${sect.name} mới được vào. Hãy dự khảo hạch nhập môn.`, books: [] };
  return {
    sect, cong, member,
    books: libraryOf(sect).map((id): LibraryBook => {
      const cost = congPrice(BOOKS[id]), block = own.includes(id) ? 'Đã đổi.' : cong < cost ? `Cần ${cost} công.` : undefined;
      return block ? { id, cong: cost, block } : { id, cong: cost };
    }),
  };
}
export function takeBook(ctx: Ctx, id: string): void {
  const { run, world } = ctx, lib = library(run, world);
  if (run.active) throw new PlayerError('Đang có việc dở.');
  if (!lib) throw new PlayerError('Nơi này không có Tàng Kinh Các.');
  if (lib.block) throw new PlayerError(lib.block);
  const b = lib.books.find((x) => x.id === id);
  if (!b) throw new PlayerError('Tàng Kinh Các không có quyển này.');
  if (b.block) throw new PlayerError(b.block);
  run.cong[run.place] -= b.cong;
  (run.lent[run.place] ??= []).push(id);
  giveItem(ctx, id, 1);
  addLog(ctx, `Đổi ${BOOKS[id].name} ở Tàng Kinh Các, ${b.cong} công.`);
}

// ---------- Việc tông ----------

/** Một kỳ việc tông (năm) và số việc mỗi kỳ. */
export const JOB_YEARS = 2;
export const JOB_LIMIT = 3;
const GUARD_RISK = 0.25;

export type SectJobId = 'nop' | 'san' | 'gac';
export interface SectJob { id: SectJobId; name: string; about: string; cong: number; years: number; need?: [string, number]; block?: string }
const term = (run: RunState): number => Math.floor(run.year / JOB_YEARS);
export const jobsLeft = (run: RunState): number => JOB_LIMIT - (run.jobs[run.place]?.[0] === term(run) ? run.jobs[run.place][1] : 0);
export const jobsReset = (run: RunState): number => (term(run) + 1) * JOB_YEARS;

/** Việc tông ở chỗ đang đứng; chỉ đệ tử mới nhận được. */
export function sectJobs(run: RunState, world: World): SectJob[] {
  const sect = sectAt(world, run.place), p = run.player;
  if (!sect) return [];
  const base = keyed(run.seed, 'viec_tong', run.place, term(run)).chance(0.5) ? 'thao' : 'khoang', grade = gradeOf(Math.min(p.realm, 9)), ware = gradeId(base, grade), u = unitOf(p.realm);
  const shared = run.dead ? 'Kiếp này đã hết.' : run.active ? 'Đang có việc dở.' : mySect(run) !== run.place ? 'Chỉ đệ tử mới nhận được.' : jobsLeft(run) <= 0 ? 'Kỳ này đã hết việc.' : undefined;
  const job = (j: SectJob, why?: string): SectJob => { const block = shared ?? why; return block ? { ...j, block } : j; };
  const item = ITEM.get(ware)!, hurt = p.injury >= 60 ? 'Thương thế quá nặng.' : undefined;
  return [
    job({ id: 'nop', name: `Nộp 3 ${item.name.toLowerCase()}`, about: 'Kho tông đang cần, nộp xong ghi công ngay.', cong: Math.round(item.price * 1.2), years: 0, need: [ware, 3] }, (p.bag[ware] ?? 0) < 3 ? `Cần 3 ${item.name.toLowerCase()}.` : undefined),
    job({ id: 'san', name: 'Săn yêu thú quanh sơn môn', about: 'Yêu thú ngang sức ngươi. Thắng mới có công, thua có thể mất mạng.', cong: 9 * u, years: 0.1 * REALMS[p.realm].turn }, p.realm < 1 ? `Cần ${REALMS[1].n}.` : hurt),
    job({ id: 'gac', name: 'Trực gác sơn môn', about: 'Ngồi gác dài ngày, có lần phải đánh kẻ lẻn vào.', cong: 5 * u, years: 0.4 * REALMS[p.realm].turn }, hurt),
  ];
}
export function doSectJob(ctx: Ctx, id: SectJobId): void {
  const { run, world } = ctx, j = sectJobs(run, world).find((x) => x.id === id);
  if (!j) throw new PlayerError('Nơi này không có việc tông.');
  if (j.block) throw new PlayerError(j.block);
  run.jobs[run.place] = [term(run), JOB_LIMIT - jobsLeft(run) + 1];
  if (j.need) giveItem(ctx, j.need[0], -j.need[1]);
  if (j.years) passTime(ctx, j.years);
  if (run.dead) return;
  if (id === 'san' || (id === 'gac' && run.player.realm >= 1 && ctx.rng.chance(GUARD_RISK))) {
    startSectFight(ctx, id, id === 'gac' ? Math.round(j.cong * 1.6) : j.cong);
    return;
  }
  ctx.outcome = { title: j.name, choice: '', text: [id === 'nop' ? 'Chấp sự cân từng món, gạch một nét vào sổ công.' : 'Mấy phiên gác trôi qua yên ổn.'], changes: [], items: j.need ? [[j.need[0], -j.need[1]]] : [] };
  addCong(ctx, run.place, j.cong);
}
export function addCong(ctx: Ctx, place: string, add: number): void {
  ctx.run.cong[place] = (ctx.run.cong[place] ?? 0) + add;
  ctx.outcome?.changes.push(`Công đóng góp +${add}`);
}
