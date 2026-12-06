// Mua sách ở phường thị và đấu giá. Hàng và hạn mức đều suy từ khoá (seed, nơi, kỳ): tải lại không đổi.
import { passTime } from './cultivation.ts';
import { giveItem } from './events.ts';
import { peopleAt } from './people.ts';
import { keyed } from './rng.ts';
import { addLog, PlayerError, type AuctionState, type Ctx, type RunState } from './state.ts';
import type { PlaceDef, World } from './world.ts';
import { BOOK_LIST, BOOKS, type BookDef } from '../data/books.ts';
import { gradeId, ITEM, ITEMS } from '../data/items.ts';
import { isHonSu, REALMS, unitOf } from '../data/realms.ts';
import { cotFromId, cotId, cotNgauNhien, giaCot } from './cho.ts';
import { boneName, VI_TAC_DUNG } from './hon_cot.ts';
import { tienNote } from './tien.ts';

// ---------- Phường thị ----------

/** Cỡ phường thị: 3 nơi loại phường thị, 2 kinh đô, 1 thành. Nơi khác không bán sách. */
export const shopLevel = (kind: string): number => ({ cho: 3, kinh: 2, thanh: 1 })[kind] ?? 0;
export const SHELF_YEARS = 5;
const SHELF_SIZE = [0, 6, 8, 10];
const SHELF_NEED = [0, 2, 3, 4];
/** Trọng số ấn bản theo cỡ nơi. */
const SHELF_EDITION = [[], [0, 85, 15, 0], [0, 55, 42, 3], [0, 40, 50, 10]];
/** Hệ đậm của nơi được chuộng; vô hệ thì đâu cũng có. */
const elWeight = (b: BookDef, here: PlaceDef): number => (b.el ? here.els?.[b.el] ?? 0.4 : 1);

export interface ShelfBook { id: string; price: number; block?: string }
export interface Shelf { term: number; next: number; books: ShelfBook[] }

const shelfTerm = (run: RunState): number => Math.floor(run.year / SHELF_YEARS);
function stock(run: RunState, here: PlaceDef, term: number): string[] {
  const lv = shopLevel(here.kind), rng = keyed(run.seed, 'ke', here.id, term), out: string[] = [];
  const draw = (pool: readonly BookDef[], n: number, w: (b: BookDef) => number): void => {
    for (let i = 0; i < n; i++) {
      const b = rng.weighted(pool.filter((x) => !out.includes(x.id)), w);
      if (b) out.push(b.id);
    }
  };
  const pool = BOOK_LIST.filter((b) => b.src.includes('ke') && b.need <= SHELF_NEED[lv] && SHELF_EDITION[lv][b.edition] > 0);
  const first = pool.filter((b) => b.kind === 'tam' && b.need === 0), rest = pool.filter((b) => !first.includes(b));
  draw(first, lv, (b) => elWeight(b, here));
  draw(rest.filter((b) => b.need <= 1), 2, (b) => elWeight(b, here) * SHELF_EDITION[lv][b.edition]);
  draw(rest, SHELF_SIZE[lv] - lv - 2, (b) => elWeight(b, here) * SHELF_EDITION[lv][b.edition] * (b.kind === 'tam' ? 2 : 1));
  return out;
}
/** Kệ sách ở chỗ đang đứng; nơi không bán thì không có. */
export function shelf(run: RunState, world: World): Shelf | undefined {
  const here = world.place(run.place);
  if (!shopLevel(here.kind)) return undefined;
  const term = shelfTerm(run), gone = run.bought[here.id]?.[0] === term ? run.bought[here.id][1] : [];
  const books = stock(run, here, term).map((id): ShelfBook => {
    const price = BOOKS[id].price;
    const block = gone.includes(id) ? 'Đã mua.' : run.player.stones < price ? `Cần ${price} linh thạch.` : undefined;
    return block ? { id, price, block } : { id, price };
  });
  return { term, next: (term + 1) * SHELF_YEARS, books };
}
export function buyBook(ctx: Ctx, id: string): void {
  const { run, world } = ctx, s = shelf(run, world);
  if (run.active) throw new PlayerError('Đang có việc dở.');
  if (!s) throw new PlayerError('Nơi này không bán sách.');
  const b = s.books.find((x) => x.id === id);
  if (!b) throw new PlayerError('Trên kệ không có quyển này.');
  if (b.block) throw new PlayerError(b.block);
  run.player.stones -= b.price;
  giveItem(ctx, id, 1);
  const old = run.bought[run.place];
  run.bought[run.place] = [s.term, [...(old?.[0] === s.term ? old[1] : []), id]];
  addLog(ctx, `Mua ${BOOKS[id].name}, ${dot(b.price)} linh thạch.`);
}

// ---------- Đấu giá ----------

/** Mỗi nhà mấy năm mở một phiên, phiên mở trong một năm. */
export const AUCTION_YEARS = 6;
export const AUCTION_OPEN = 1;
/** Thời gian dự một phiên. */
export const AUCTION_TIME = 0.05;
/** Nơi có nhà đấu giá: kinh đô, phường thị, và một phần năm số thành. */
export const hasAuction = (seed: string, p: PlaceDef): boolean => p.kind === 'kinh' || p.kind === 'cho' || (p.kind === 'thanh' && keyed(seed, 'nha_dau_gia', p.id).chance(0.2));

export interface AuctionInfo { open: boolean; term: number; from: number; to: number; next: number; block?: string }
/** Lịch đấu giá của một nơi; không có nhà đấu giá thì không có lịch. */
export function auctionInfo(run: RunState, world: World, place = run.place): AuctionInfo | undefined {
  if (!hasAuction(run.seed, world.place(place))) return undefined;
  const off = keyed(run.seed, 'lich_dau_gia', place).int(0, AUCTION_YEARS * 4 - 1) / 4, term = Math.floor((run.year - off) / AUCTION_YEARS);
  const from = term * AUCTION_YEARS + off, to = from + AUCTION_OPEN, open = run.year < to, next = from + AUCTION_YEARS;
  const block = run.dead ? 'Kiếp này đã hết.' : run.active ? 'Đang có việc dở.' : place !== run.place ? 'Phải tới nơi.' : !open ? 'Chưa tới phiên.' : run.bids[place] === term ? 'Đã dự phiên này.' : undefined;
  return { open, term, from, to, next, ...(block && { block }) };
}

export interface Lot { id: string; value: number; start: number; step: number }
const PILLS: readonly (readonly [string, number])[] = [['tu', 40], ['pha', 35], ['tho', 25]];
/** Tên tiền trong lời đấu giá: linh thạch (tu tiên) hay kim hồn tệ (hồn sư; giá đấu giá tính tròn kim). */
const tienTen = (): string => (isHonSu() ? 'kim hồn tệ' : 'linh thạch');
/** Tên và lời tả một món đấu giá: vật phẩm, hoặc hồn cốt (mã cot:…). */
export function lotInfo(id: string): { name: string; about: string } {
  const c = cotFromId(id);
  if (c) return { name: `Hồn cốt: ${boneName(c)}`, about: `Một khối hồn cốt chưa dung hợp. Tác dụng: ${VI_TAC_DUNG[c.vi]}.` };
  const it = ITEM.get(id);
  return { name: it?.name ?? id, about: it?.about ?? '' };
}
/** Hồn sư: một nửa là hồn cốt (từ nghìn tới mấy vạn năm, hiếm khi 10 vạn), một nửa là hàng quý (hồn đạo khí, thuốc thượng và cực phẩm). */
function hsLots(run: RunState, world: World, place: string, term: number): Lot[] {
  const here = world.place(place), big = here.kind !== 'thanh', rng = keyed(run.seed, 'mon_dau_gia', place, term), got = new Set<string>();
  const quy = ITEMS.filter((i) => i.hs && i.gia && (i.kind === 'hdk' || (i.kind === 'thuoc' && (i.grade ?? 1) >= 3)));
  return Array.from({ length: rng.int(big ? 5 : 4, big ? 6 : 5) }, (): Lot => {
    let id: string, value: number;
    if (rng.chance(0.5)) {
      const c = cotNgauNhien(rng, big ? 50000 : 10000);
      id = cotId(c); value = giaCot(c);
    } else {
      const it = rng.pick(quy.filter((x) => !got.has(x.id)))!;
      id = it.id; value = Math.round(it.gia! * 1.2);
    }
    got.add(id);
    return { id, value, start: Math.max(1, Math.ceil(value * 0.7)), step: Math.max(1, Math.round(value * 0.08)) };
  });
}
/** Các món của một phiên. */
export function auctionLots(run: RunState, world: World, place: string, term: number): Lot[] {
  if (isHonSu()) return hsLots(run, world, place, term);
  const here = world.place(place), big = here.kind !== 'thanh', rng = keyed(run.seed, 'mon_dau_gia', place, term), got = new Set<string>();
  const pool = BOOK_LIST.filter((b) => b.src.includes('dau_gia') && b.need <= (big ? 4 : 3));
  return Array.from({ length: rng.int(big ? 5 : 4, big ? 6 : 5) }, (): Lot => {
    let id: string, value: number;
    if (rng.chance(0.68)) {
      const edition = rng.chance(big ? 0.5 : 0.2) ? 3 : 2;
      const b = rng.weighted(pool.filter((x) => x.edition === edition && !got.has(x.id)), (x) => elWeight(x, here) * (x.kind === 'tam' ? 2 : 1))!;
      id = b.id; value = b.price;
    } else {
      const all = PILLS.flatMap(([base, w]) => [1, 2, 3, 4].map((g) => [gradeId(base, g), w * (big ? [0, 30, 34, 24, 12] : [0, 60, 40, 0, 0])[g]] as const));
      id = rng.weighted(all.filter((x) => !got.has(x[0])), (x) => x[1])![0];
      value = Math.round(ITEM.get(id)!.price * 1.5);
    }
    got.add(id);
    return { id, value, start: Math.max(1, Math.ceil(value * 0.7)), step: Math.max(1, Math.round(value * 0.08)) };
  });
}
/** Số linh thạch người thật ở cảnh giới này bỏ ra nổi cho một món. Hồn sư: kim hồn tệ, tăng nhanh theo cảnh giới. */
const purseOf = (realm: number): number => (isHonSu() ? Math.round(30 * Math.max(1, realm) ** 2.5) : unitOf(realm) * 200);
/** Hạn mức kín của một khách cho một món: khoá theo món nên tải lại không đổi. */
export const rivalLimit = (run: RunState, a: Pick<AuctionState, 'place' | 'term'>, at: number, rival: number, lot: Lot): number =>
  Math.min(Math.round(lot.value * keyed(run.seed, 'han_muc', a.place, a.term, at, rival).range(0.5, 1.4)), run.auction?.rivals[rival]?.purse ?? Infinity);
/** Ngắt hàng nghìn trong lời kể. */
const dot = (x: number): string => String(x).replace(/\B(?=(\d{3})+$)/g, '.');
const STRANGERS = ['Khách áo xám', 'Khách đội nón', 'Khách che mặt', 'Khách sau màn trúc'];

export type AuctionAct =
  | { do: 'tra'; steps?: number } // trả giá, hơn mấy bước (mặc định một)
  | { do: 'bo' } // bỏ món này
  | { do: 've' }; // ra về, bỏ các món còn lại

export function auctionEnter(ctx: Ctx): void {
  const { run, world } = ctx, info = auctionInfo(run, world);
  if (!info) throw new PlayerError('Nơi này không có nhà đấu giá.');
  if (info.block) throw new PlayerError(info.block);
  run.bids[run.place] = info.term;
  passTime(ctx, AUCTION_TIME);
  if (run.dead) return;
  const rng = keyed(run.seed, 'khach', run.place, info.term), n = rng.int(2, 4);
  const real = peopleAt(run, run.place).filter((x) => x.realm >= 1).sort((x, y) => y.realm - x.realm || (x.id < y.id ? -1 : 1)).slice(0, 6), rivals: AuctionState['rivals'] = [];
  for (let i = 0; i < n; i++) {
    // Luôn có ít nhất một khách vô danh, túi tiền không lường được.
    const x = i && real.length && rng.chance(0.6) ? real.splice(rng.int(0, real.length - 1), 1)[0] : undefined;
    rivals.push(x ? { name: x.name, npc: x.id, purse: purseOf(x.realm) } : { name: STRANGERS[i] });
  }
  run.auction = { place: run.place, term: info.term, at: 0, rivals, lines: [], won: [], paid: 0 };
  say(run.auction, `Phiên đấu giá mở, ngoài ngươi còn ${n} khách.`);
  present(ctx, run.auction);
}
function say(a: AuctionState, text: string): void {
  a.lines.push(text);
  if (a.lines.length > 60) a.lines.splice(0, a.lines.length - 60);
}
function present(ctx: Ctx, a: AuctionState): void {
  const lot = auctionLots(ctx.run, ctx.world, a.place, a.term)[a.at];
  if (!lot) { close(ctx, a); return; }
  delete a.price;
  delete a.lead;
  for (const r of a.rivals) delete r.out;
  say(a, `Món thứ ${a.at + 1}: ${lotInfo(lot.id).name}, giá khởi ${dot(lot.start)} ${tienTen()}.`);
}
function close(ctx: Ctx, a: AuctionState): void {
  const { run } = ctx, names = a.won.map((id) => lotInfo(id).name);
  delete run.auction;
  const text = names.length ? `Ngươi mang về ${names.join(', ')}, tốn ${dot(a.paid)} ${tienTen()}.` : 'Ngươi ra về tay không.';
  addLog(ctx, `Dự đấu giá. ${text}`, names.length ? 'good' : undefined);
  ctx.outcome = { title: 'Đấu giá', choice: '', text: [text], changes: a.paid ? [tienNote(-a.paid)] : [], items: a.won.filter((id) => !cotFromId(id)).map((id) => [id, 1] as [string, number]) };
}
export interface AuctionView { lot: Lot; left: number; price?: number; lead?: string; ask: number; block?: string }
/** Món đang đấu, cho giao diện: ask là giá phải trả nếu hơn một bước; left là số món còn sau món này. */
export function auctionView(run: RunState, world: World): AuctionView | undefined {
  const a = run.auction;
  if (!a) return undefined;
  const lots = auctionLots(run, world, a.place, a.term), lot = lots[a.at], ask = a.price === undefined ? lot.start : a.price + lot.step;
  return {
    lot, left: lots.length - a.at - 1, ask, ...(a.price !== undefined && { price: a.price }), ...(a.lead !== undefined && { lead: a.rivals[a.lead].name }),
    ...(run.player.stones < ask && { block: `Cần ${ask} ${tienTen()}.` }),
  };
}

export function auctionAct(ctx: Ctx, act: AuctionAct): void {
  const { run, world } = ctx, a = run.auction;
  if (!a) throw new PlayerError('Không ở phiên đấu giá.');
  const v = auctionView(run, world)!, { lot } = v, limit = (i: number) => rivalLimit(run, a, a.at, i, lot);
  if (act.do === 've') { say(a, 'Ngươi đứng dậy ra về.'); close(ctx, a); return; }
  if (act.do === 'bo') {
    // Các khách còn lại tranh nhau tới người hạn mức cao nhất.
    const left = a.rivals.map((_, i) => i).filter((i) => !a.rivals[i].out && (i === a.lead || limit(i) >= v.ask)).sort((x, y) => limit(y) - limit(x));
    if (!left.length) say(a, 'Không ai ra giá, món được cất đi.');
    else {
      const price = left.length > 1 ? Math.max(v.price ?? lot.start, Math.min(limit(left[0]), limit(left[1]) + lot.step)) : v.price ?? lot.start;
      say(a, `Ngươi bỏ. ${a.rivals[left[0]].name} mua được, giá ${dot(price)}.`);
    }
    a.at++;
    present(ctx, a);
    return;
  }
  const steps = act.steps ?? 1;
  if (!Number.isInteger(steps) || steps < 1 || steps > 10) throw new PlayerError('Bước giá không hợp lệ.');
  const bid = v.ask + (steps - 1) * lot.step;
  if (run.player.stones < bid) throw new PlayerError(`Cần ${bid} ${tienTen()}.`);
  a.price = bid;
  delete a.lead;
  say(a, `Ngươi trả ${dot(bid)}.`);
  for (const [i, r] of a.rivals.entries()) if (!r.out && limit(i) < bid + lot.step) { r.out = true; say(a, `${r.name} lắc đầu.`); }
  const still = a.rivals.map((_, i) => i).filter((i) => !a.rivals[i].out);
  if (still.length) {
    a.lead = keyed(run.seed, 'tra_gia', a.place, a.term, a.at, bid).pick(still)!;
    a.price = bid + lot.step;
    say(a, `${a.rivals[a.lead].name} trả ${dot(a.price)}.`);
    return;
  }
  run.player.stones -= bid;
  a.paid += bid;
  const cot = cotFromId(lot.id);
  if (cot && run.player.hs) (run.player.hs.cotTui ??= []).push(cot);
  else giveItem(ctx, lot.id, 1);
  a.won.push(lot.id);
  say(a, `Không ai trả hơn. Món về tay ngươi, giá ${dot(bid)}.`);
  a.at++;
  present(ctx, a);
}

/** Tên cảnh giới cần của sách, cho kệ và món đấu giá. */
export const needName = (id: string): string => (BOOKS[id]?.need ? REALMS[BOOKS[id].need].n : '');
