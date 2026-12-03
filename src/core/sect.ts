// Tông môn (đợt 1): khảo hạch theo kỳ, đệ tử ký danh, rời tông, Tàng Kinh Các đổi sách bằng công đóng góp, ba việc tông. Bậc, lương, nhiệm vụ dài để đợt 4.
import { startSectFight } from './battle.ts';
import { passTime } from './cultivation.ts';
import { giveItem, openEvent } from './events.ts';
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

// ---------- Khảo hạch, rời tông ----------

/** Mỗi tông mấy năm mở một kỳ khảo hạch, kỳ mở trong một năm. Không giới hạn tuổi, cảnh giới. */
export const EXAM_YEARS = 3;
export const EXAM_OPEN = 1;
export const EXAM_TIME = 0.05;
export interface ExamInfo { sect: FactionDef; open: boolean; term: number; to: number; next: number; books: number; paths: string[]; block?: string }
/** Kỳ khảo hạch ở chỗ đang đứng; đã là đệ tử ở đây thì không có. */
export function examInfo(run: RunState, world: World): ExamInfo | undefined {
  const sect = sectAt(world, run.place), mine = mySect(run);
  if (!sect || mine === run.place) return undefined;
  const off = keyed(run.seed, 'khao_hach', run.place).int(0, EXAM_YEARS * 4 - 1) / 4, term = Math.floor((run.year - off) / EXAM_YEARS), from = term * EXAM_YEARS + off;
  const open = run.year < from + EXAM_OPEN;
  const block = run.dead ? 'Kiếp này đã hết.' : run.active ? 'Đang có việc dở.' : mine ? `Ngươi là đệ tử ${sectAt(world, mine)?.name ?? 'tông khác'}, phải về đó xin rời tông trước.` : !open ? 'Chưa tới kỳ.' : run.exams[run.place] === term ? 'Đã dự kỳ này.' : undefined;
  return { sect, open, term, to: from + EXAM_OPEN, next: from + EXAM_YEARS, books: libraryOf(sect).length, paths: sectPaths(sect), ...(block && { block }) };
}
export function takeExam(ctx: Ctx): void {
  const { run, world } = ctx, e = examInfo(run, world);
  if (!e) throw new PlayerError('Nơi này không có khảo hạch cho ngươi.');
  if (e.block) throw new PlayerError(e.block);
  run.exams[run.place] = e.term;
  passTime(ctx, EXAM_TIME);
  if (!run.dead) openEvent(ctx, run.player.realm <= 2 ? 'khao_hach' : 'khao_hach_cao');
}
/** Rời tông: mất hết công ở tông ấy, và mất từng này năm bàn giao. */
export const leaveYears = (realm: number): number => 0.5 * REALMS[realm].turn;
export function leaveSect(ctx: Ctx): void {
  const { run, world } = ctx, sect = sectAt(world, run.place);
  if (run.active) throw new PlayerError('Đang có việc dở.');
  if (!sect || mySect(run) !== run.place) throw new PlayerError('Phải về tông của mình mới xin rời được.');
  const lost = run.cong[run.place] ?? 0;
  delete run.flags.ky_danh;
  delete run.cong[run.place];
  passTime(ctx, leaveYears(run.player.realm));
  if (run.dead) return;
  ctx.outcome = { title: 'Xin rời tông', choice: '', text: [`Chấp sự ${sect.name} gạch tên ngươi trong sổ đệ tử. Công còn lại không mang đi được.`], changes: lost ? [`Công đóng góp -${lost}`] : [], items: [] };
  addLog(ctx, `Rời ${sect.name}.`, 'mark');
}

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
/** Kho sách cố định của một tông: theo hệ, đường lối và cỡ. Tông lớn mới có chân bản: trọn hai lối đầu, và phần hợp hệ của lối thứ ba. */
export function libraryOf(f: FactionDef): string[] {
  const paths = sectPaths(f), need = f.tier + 1;
  return BOOK_LIST.filter((b) => {
    if (!b.src.includes('thu_cac') || b.need > need) return false;
    if (b.edition > (b.need === 0 ? 3 : f.tier)) return false;
    if (b.kind === 'tam') return b.el === f.el;
    const at = paths.indexOf(b.school), own = !b.el || b.el === f.el;
    if (b.edition === 3) return at >= 0 && (at < 2 || (at === 2 && own));
    return at >= 0 && (own || b.edition === 1 || f.tier === 3);
  }).map((b) => b.id);
}
export interface LibraryBook { id: string; cong: number; block?: string }
export interface LibraryView { sect: FactionDef; cong: number; member: boolean; block?: string; books: LibraryBook[] }
/** Tàng Kinh Các ở chỗ đang đứng; nơi không phải tông môn thì không có. Người ngoài chỉ thấy cửa và lý do. */
export function library(run: RunState, world: World): LibraryView | undefined {
  const sect = sectAt(world, run.place);
  if (!sect) return undefined;
  const member = mySect(run) === run.place, cong = run.cong[run.place] ?? 0, own = run.lent[run.place] ?? [];
  if (!member) return { sect, cong, member, block: mySect(run) ? `Ngươi là đệ tử ${sectAt(world, mySect(run)!)?.name ?? 'tông khác'}, ${sect.name} không mở cửa.` : `Chỉ đệ tử ${sect.name} mới được vào.`, books: [] };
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

/** Việc tông ở chỗ đang đứng; chỉ đệ tử mới nhận được. Công theo cỡ của tông, nơi nhỏ không trả nổi cỡ của người tu cao. */
export function sectJobs(run: RunState, world: World): SectJob[] {
  const sect = sectAt(world, run.place), p = run.player;
  if (!sect) return [];
  const base = keyed(run.seed, 'viec_tong', run.place, term(run)).chance(0.5) ? 'thao' : 'khoang', size = Math.min(p.realm, sect.tier + 1), ware = gradeId(base, gradeOf(size)), u = unitOf(size);
  const shared = run.dead ? 'Kiếp này đã hết.' : run.active ? 'Đang có việc dở.' : mySect(run) !== run.place ? 'Chỉ đệ tử mới nhận được.' : jobsLeft(run) <= 0 ? 'Kỳ này đã hết việc.' : undefined;
  const job = (j: SectJob, why?: string): SectJob => { const block = shared ?? why; return block ? { ...j, block } : j; };
  const item = ITEM.get(ware)!, hurt = p.injury >= 60 ? 'Thương thế quá nặng.' : undefined;
  return [
    job({ id: 'nop', name: `Nộp 3 ${item.name.toLowerCase()}`, about: 'Kho tông đang cần, nộp xong ghi công ngay.', cong: Math.round(item.price * 1.2), years: 0, need: [ware, 3] }, (p.bag[ware] ?? 0) < 3 ? `Cần 3 ${item.name.toLowerCase()}.` : undefined),
    job({ id: 'san', name: 'Săn yêu thú quanh sơn môn', about: 'Một con yêu thú cùng cảnh giới. Thắng mới có công, thua có thể mất mạng.', cong: 9 * u, years: 0.1 * REALMS[p.realm].turn }, p.realm < 1 ? `Cần ${REALMS[1].n}.` : hurt),
    job({ id: 'gac', name: 'Trực gác sơn môn', about: 'Ngồi gác dài ngày, có lần phải đánh kẻ lẻn vào; thua có thể mất mạng.', cong: 5 * u, years: 0.4 * REALMS[p.realm].turn }, hurt),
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
  if (id === 'san' || (id === 'gac' && ctx.rng.chance(GUARD_RISK))) {
    startSectFight(ctx, id, id === 'gac' ? Math.round(j.cong * 1.6) : j.cong, 3 + sectAt(world, run.place)!.tier * 2);
    return;
  }
  ctx.outcome = { title: j.name, choice: '', text: [id === 'nop' ? 'Chấp sự cân từng món, gạch một nét vào sổ công.' : 'Mấy phiên gác trôi qua yên ổn.'], changes: [], items: j.need ? [[j.need[0], -j.need[1]]] : [] };
  addCong(ctx, run.place, j.cong);
}
export function addCong(ctx: Ctx, place: string, add: number): void {
  ctx.run.cong[place] = (ctx.run.cong[place] ?? 0) + add;
  ctx.outcome?.changes.push(`Công đóng góp +${add}`);
}
