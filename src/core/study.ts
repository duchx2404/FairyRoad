// Sở học: học sách, vận hành, độ thuần, uy chiêu, tâm pháp. Chiêu chỉ có từ sách đang vận hành.
import type { El, PathId } from './battle-types.ts';
import type { Rng } from './rng.ts';
import { addLog, PlayerError, type Ctx, type Player, type RunState } from './state.ts';
import type { World } from './world.ts';
import { BOOK_LIST, BOOKS, type BookDef, type BookKind, type BookSource, type Edition } from '../data/books.ts';
import { clash, EL_NAME } from '../data/els.ts';
import { PATH_IDS } from '../data/paths.ts';
import { REALMS } from '../data/realms.ts';
import { SKILLS } from '../data/skills.ts';

/** Đòn linh khí bẩm sinh, từ Luyện Khí; không chiếm ô. */
export const INNATE = 'chuong_phong';
/** Số ô chiêu theo đại cảnh giới. Đột phá chỉ thêm ô, không thêm chiêu. */
export const SLOTS = [1, 2, 3, 4, 5, 5, 6, 6, 6, 6];
export const slotsOf = (realm: number): number => SLOTS[Math.min(realm, SLOTS.length - 1)];
export const MASTERY_START = 0.5;
/** Mỗi cảnh giới vượt quá trần của sách, sức chỉ còn chừng này: chiêu tụt mạnh, tâm pháp tụt nhẹ. */
export const OVER_CAP = 0.5;
export const TAM_OVER = 0.8;

export const isUlt = (b: BookDef): boolean => !!b.skill && !!SKILLS[b.skill].ult;
/** Số năm vận hành để đi từ một nửa tới thuần trọn. */
export function masteryYears(p: Player, b: BookDef): number {
  return (REALMS[b.need].turn * 8) / Math.max(0.5, 1 + (p.stats.ngo - 10) * 0.05);
}
export const inUse = (p: Player, id: string): boolean => p.mach.tam === id || p.mach.than === id || p.mach.chieu.includes(id);
const held = (p: Player, id: string): boolean => (p.bag[id] ?? 0) > 0;
/** Sách chiêu đang vận hành và còn giữ trong tay. */
export const activeBooks = (p: Player): BookDef[] => p.mach.chieu.filter((id) => held(p, id)).map((id) => BOOKS[id]).filter((b) => b !== undefined);

// ---------- Sức của sách ----------

export interface Part { label: string; mult: number }
const fitLabel = (b: BookDef): string => (b.el ? `Hệ ${EL_NAME[b.el]}` : 'Vô hệ');
function capPart(p: Player, b: BookDef): Part[] {
  return p.realm > b.cap ? [{ label: `Quá trần ${REALMS[b.cap].n}`, mult: (b.kind === 'tam' ? TAM_OVER : OVER_CAP) ** (p.realm - b.cap) }] : [];
}
/** Sách hợp hay khắc linh căn; vô hệ thì không. */
export const rootFit = (p: Player, b: BookDef): 'hop' | 'khac' | undefined =>
  !b.el ? undefined : b.el === p.el ? 'hop' : clash(b.el, p.el) && !(b.ngu && NGU.includes(p.el)) ? 'khac' : undefined;
const NGU: readonly El[] = ['kim', 'moc', 'thuy', 'hoa'];
const product = (parts: Part[]): number => parts.reduce((a, x) => a * x.mult, 1);

/** Uy chiêu = độ thuần × hợp hệ × trần của ấn bản, kèm từng nguồn. */
export function bookPower(p: Player, id: string): { total: number; parts: Part[] } {
  const b = BOOKS[id], v = p.books[id] ?? MASTERY_START;
  const parts: Part[] = [{ label: 'Độ thuần', mult: v }];
  if (b.el === p.el) parts.push({ label: `${fitLabel(b)}, hợp linh căn`, mult: 1.1 });
  else if (b.el && clash(b.el, p.el)) parts.push({ label: `${fitLabel(b)}, khắc linh căn`, mult: 0.85 });
  parts.push(...capPart(p, b));
  return { total: product(parts), parts };
}
/** Độ hợp của tâm pháp với linh căn. */
export function tamFit(b: BookDef, el: El): number {
  if (b.el === el) return 1;
  if (!b.el) return 0.6;
  if (b.ngu && NGU.includes(el)) return 0.95;
  return clash(b.el, el) ? 0.65 : 0.8;
}
/** Chưa có tâm pháp thì tu rất chậm. */
export const NO_TAM = 0.25;
/** Tốc độ tu nếu vận hành tâm pháp này, ở độ thuần v (mặc định: độ thuần đang có). */
export function tamWith(p: Player, b: BookDef, v = p.books[b.id] ?? startOf(p, b)): { total: number; parts: Part[] } {
  const fit = tamFit(b, p.el);
  const parts: Part[] = [{ label: 'Độ thuần', mult: v }, { label: `${fitLabel(b)}${fit === 1 ? ', hợp linh căn' : ''}`, mult: fit }, ...capPart(p, b)];
  return { total: Math.max(NO_TAM, product(parts)), parts };
}
export function tamPower(p: Player): { total: number; parts: Part[]; book?: BookDef } {
  const id = p.mach.tam, b = id && held(p, id) ? BOOKS[id] : undefined;
  return b ? { ...tamWith(p, b), book: b } : { total: NO_TAM, parts: [{ label: 'Chưa có tâm pháp', mult: NO_TAM }] };
}

// ---------- Lối tu ----------

/** Các lối đứng đầu trong một chồng sách, xét theo một cách đếm. */
function leading(list: readonly BookDef[], w: (b: BookDef) => number): PathId[] {
  const n = new Map<PathId, number>();
  for (const b of list) if (b.school !== 'chung') n.set(b.school, (n.get(b.school) ?? 0) + w(b));
  const top = Math.max(0, ...n.values());
  return top ? PATH_IDS.filter((x) => (n.get(x) ?? 0) > top - 1e-9) : [];
}
/** Lối đang theo: lối chiếm nhiều ô nhất; hoà thì lối luyện thuần hơn, vẫn hoà thì giữ lối cũ. Chưa vận hành chiêu nào thì chưa thành lối. */
export function wayOf(p: Player): PathId | undefined {
  const own = activeBooks(p), most = leading(own, () => 1);
  const lead = leading(own.filter((b) => most.includes(b.school as PathId)), (b) => p.books[b.id] ?? 0);
  return lead.includes(p.path) ? p.path : lead[0];
}
/** Các lối học nhiều chiêu nhất, kể cả chiêu không vận hành; chưa học chiêu nào thì trống. Nhiều bản của một chiêu tính một. */
export function leanOf(p: Player): PathId[] {
  const own = new Map(Object.keys(p.books).map((id) => BOOKS[id]).filter((b) => b?.kind === 'chieu').map((b) => [b.skill!, b]));
  return leading([...own.values()], () => 1);
}
function settle(p: Player): void {
  p.path = wayOf(p) ?? p.path;
}

// ---------- Học, vận hành ----------

/** Lý do chưa học được; không có thì học ngay, không tốn thời gian. */
export function learnBlock(run: RunState, id: string): string | undefined {
  const p = run.player, b = BOOKS[id];
  if (!b || !held(p, id)) return 'Không có sách này.';
  if (p.books[id] !== undefined) return 'Đã học rồi.';
  if (p.realm < b.need) return `Cần ${REALMS[b.need].n}.`;
  if (run.dead) return 'Kiếp này đã hết.';
  if (run.active) return 'Đang có việc dở.';
  return undefined;
}
/** Ấn bản khác của cùng một chiêu hay tâm pháp. */
const sameText = (a: BookDef, b: BookDef): boolean => a.id.replace(/_\d$/, '') === b.id.replace(/_\d$/, '');
/** Phần chỗ đã thuần còn giữ khi sang ấn bản cao hơn: bản cũ thuần trọn thì bản mới bắt đầu ở ba phần tư. */
const KEEP = 0.5;
/** Độ thuần lúc mới học quyển này. */
export function startOf(p: Player, b: BookDef): number {
  return Math.max(MASTERY_START, ...Object.entries(p.books).filter(([x]) => BOOKS[x] && sameText(BOOKS[x], b))
    .map(([x, v]) => (BOOKS[x].edition >= b.edition ? v : MASTERY_START + (v - MASTERY_START) * KEEP)));
}
/** Sách đang vận hành mà quyển này sẽ thế chỗ: tâm pháp khác, hoặc bản khác của cùng chiêu. */
export function replaces(p: Player, b: BookDef): string | undefined {
  return b.kind === 'tam' ? p.mach.tam : b.kind === 'than' ? p.mach.than : p.mach.chieu.find((x) => BOOKS[x] && sameText(BOOKS[x], b));
}

/** full: lĩnh ngộ trọn ngay lúc học. */
export function learn(ctx: Ctx, id: string, full = false): void {
  const p = ctx.run.player, b = BOOKS[id], why = learnBlock(ctx.run, id);
  if (why) throw new PlayerError(why);
  p.books[id] = full ? 1 : startOf(p, b);
  const old = replaces(p, b), power = (x: string): number => (b.kind === 'tam' ? tamWith(p, BOOKS[x]).total : bookPower(p, x).total);
  // Chỉ tự thế chỗ khi không yếu đi; còn lại để người chơi tự đổi.
  if (!old) { if (!equipBlock(ctx.run, id)) put(p, b); } else if (!held(p, old) || (sameText(BOOKS[old], b) && b.edition > BOOKS[old].edition && power(id) >= power(old) - 1e-9)) put(p, b);
  settle(p);
  addLog(ctx, full ? `Lĩnh ngộ trọn ${b.name}.` : `Học ${b.name}.`, 'good');
}
/** Đặt vào vận hành, thế chỗ quyển cũ cùng loại nếu có. */
function put(p: Player, b: BookDef): void {
  const old = replaces(p, b);
  if (b.kind === 'tam') p.mach.tam = b.id;
  else if (b.kind === 'than') p.mach.than = b.id;
  else if (old) p.mach.chieu = p.mach.chieu.map((x) => (x === old ? b.id : x));
  else p.mach.chieu.push(b.id);
}

/** Lý do chưa đặt vào vận hành được. */
export function equipBlock(run: RunState, id: string): string | undefined {
  const p = run.player, b = BOOKS[id];
  if (!b || p.books[id] === undefined) return 'Chưa học sách này.';
  if (!held(p, id)) return 'Không còn giữ sách.';
  if (run.dead) return 'Kiếp này đã hết.';
  if (run.active) return 'Đang có việc dở.';
  if (inUse(p, id)) return 'Đang vận hành.';
  if (b.kind !== 'chieu') return undefined; // tâm pháp: thay quyển cũ
  if (replaces(p, b)) return undefined; // thay bản khác của cùng chiêu
  const own = p.mach.chieu.map((x) => BOOKS[x]).filter((x) => x !== undefined);
  if (isUlt(b) && own.some(isUlt)) return 'Chỉ vận hành được một tuyệt kỹ.';
  if (own.length >= slotsOf(p.realm)) return 'Hết ô chiêu, hãy tháo bớt.';
  return undefined;
}
export function equip(ctx: Ctx, id: string): void {
  const why = equipBlock(ctx.run, id), p = ctx.run.player;
  if (why) throw new PlayerError(why);
  put(p, BOOKS[id]);
  settle(p);
}
export function unequip(ctx: Ctx, id: string): void {
  const p = ctx.run.player;
  if (ctx.run.active) throw new PlayerError('Đang có việc dở.');
  if (!inUse(p, id)) throw new PlayerError('Sách này không vận hành.');
  if (p.mach.tam === id) delete p.mach.tam;
  else if (p.mach.than === id) delete p.mach.than;
  else p.mach.chieu = p.mach.chieu.filter((x) => x !== id);
  settle(p);
}

/** Năm trôi thì sách đang vận hành thuần thêm, làm gì cũng tính. */
export function grow(ctx: Ctx, years: number): void {
  const p = ctx.run.player;
  for (const id of [p.mach.tam, p.mach.than, ...p.mach.chieu]) {
    const b = id ? BOOKS[id] : undefined;
    if (!id || !b || !held(p, id) || p.books[id] >= 1) continue;
    p.books[id] = Math.min(1, (p.books[id] ?? MASTERY_START) + ((1 - MASTERY_START) * years) / masteryYears(p, b) + 1e-9);
    if (p.books[id] >= 1) addLog(ctx, `${b.name} đã luyện thuần.`, 'good');
  }
}

/** Chiêu người chơi mang vào trận, kèm uy từng chiêu. */
export function battleSkills(p: Player): { skills: string[]; power: Record<string, number> } {
  const skills = p.realm >= 1 ? [INNATE] : [], power: Record<string, number> = {};
  for (const b of activeBooks(p)) {
    skills.push(b.skill!);
    power[b.skill!] = Math.round(bookPower(p, b.id).total * 1000) / 1000;
  }
  return { skills, power };
}

// ---------- Rút sách ----------

/** hop: hợp linh căn; noi: hệ đậm của nơi; nguoi: lối của người trong chuyện; hoặc mã một quyển. */
export interface BookPick { by: string; kind?: BookKind; edition?: Edition; src: BookSource; school?: PathId; learn?: boolean }
/** Rút một quyển chưa có, vừa tầm người chơi. Hết quyển mới thì cho quyển trùng. */
export function pickBook(run: RunState, world: World, rng: Rng, o: BookPick): BookDef {
  if (BOOKS[o.by]) return BOOKS[o.by];
  const p = run.player, els = world.place(run.place).els ?? {}, edition = o.edition ?? 1;
  const top = Math.max(1, Math.min(4, p.realm + (edition === 1 ? 0 : 1)));
  const all = BOOK_LIST.filter((b) => b.src.includes(o.src) && (!o.kind || b.kind === o.kind) && b.need <= top && (b.edition === edition || (b.kind === 'tam' && b.need === 0))
    && (!o.school || b.school === o.school || b.kind === 'tam'));
  // Học sẵn thì phải học được ngay; hết quyển như thế mới cho sách mang về.
  const now = o.learn ? all.filter((b) => b.need <= p.realm && p.books[b.id] === undefined) : [];
  const fresh = all.filter((b) => !held(p, b.id)), pool = now.length ? now : fresh.length ? fresh : all;
  const w = (b: BookDef): number => {
    let x = 0.5 ** (top - b.need);
    if (b.kind === 'tam') x *= b.need === 0 && p.realm >= 3 ? 0.05 : p.realm >= b.need && tamFit(b, p.el) > tamPower(p).total + 1e-6 ? 2 : 0.5;
    if (o.by === 'hop') x *= b.el === p.el ? 6 : !b.el ? 2 : clash(b.el, p.el) ? 0.1 : 0.6;
    else if (o.by === 'noi') x *= b.el ? (els[b.el] !== undefined ? 3 * els[b.el] : 0.2) : 1;
    return x;
  };
  return rng.weighted(pool, w)!;
}
