// Nguồn sách ở nơi chốn: việc ở thôn, phường thị, đấu giá, Tàng Kinh Các và việc tông.
import type { Game } from '../core/game.ts';
import { AUCTION_OPEN, AUCTION_TIME, lotInfo, shopLevel } from '../core/market.ts';
import { EXAM_OPEN, EXAM_TIME, jobsLeft, jobsReset, leaveYears, sectAt } from '../core/sect.ts';
import type { RunState } from '../core/state.ts';
import { BOOKS, type BookDef } from '../data/books.ts';
import { npcPath, PATHS } from '../data/paths.ts';
import { portraitHtml } from './battle.ts';
import { btn, coin, esc, ngayThang, years } from './html.ts';
import { bookMeta, bookRow, fitTag, plainName, skillLine, tamLine } from './so_hoc.ts';
import { itemSvg } from './vat.ts';

/** Nhãn nhỏ: đã có, chưa đủ cảnh giới. */
function ownTag(run: RunState, b: BookDef): string {
  const p = run.player;
  if (p.books[b.id] !== undefined) return '<p class="ly tot">Ngươi đã học quyển này.</p>';
  if (p.bag[b.id] > 0) return '<p class="ly tot">Trong túi đã có.</p>';
  return p.realm < b.need ? `<p class="ly">Chưa đủ cảnh giới để học.</p>` : '';
}

export function homeSection(game: Game): string {
  const jobs = game.homeJobs().filter((j) => !j.block || !/^(Đã làm|Ngươi đã có)/.test(j.block));
  if (!jobs.length) return '';
  return `<section><h2>Việc ở thôn</h2><ul class="viec">${jobs.map((j) => `<li><span><b>${esc(j.name)}</b> <span class="sub">${years(j.years)}</span><p class="sub">${esc(j.about)} Được ${esc(BOOKS[j.book].name)}.</p>${j.block ? `<p class="ly">${esc(j.block)}</p>` : ''}</span>${btn('homejob', 'Nhận việc', !!j.block, !j.block, j.id)}</li>`).join('')}</ul></section>`;
}

const SHOP = ['', 'Phường thị trong thành', 'Phường thị kinh đô', 'Phường thị'];
/** Nút cho một quyển vừa có trong tay: học ngay nếu được, không thì xem. */
export const readBtn = (game: Game, id: string): string => (game.learnBlock(id) ? btn('book', 'Xem sách', false, false, id) : btn('learn', 'Học', false, true, id));
export function shelfSection(game: Game, run: RunState): string {
  const s = game.shelf();
  if (!s) return '';
  return `<section class="ke"><h2>${SHOP[shopLevel(game.world.place(run.place).kind)]}</h2><p class="sub">Ngươi có ${coin(run.player.stones)} linh thạch. Kệ đổi hàng vào ${ngayThang(s.next)}.</p><ul>${s.books.map((x) => {
    const b = BOOKS[x.id], sold = x.block === 'Đã mua.';
    const have = run.player.bag[b.id] > 0, fresh = have && run.player.books[b.id] === undefined;
    return bookRow(run.player, b, sold ? '<p class="ly tot">Đã mua.</p>' : ownTag(run, b) + (have ? '' : tamLine(run.player, b)) + (x.block ? `<p class="ly">Còn thiếu ${coin(x.price - run.player.stones)} linh thạch.</p>` : ''), `<span class="gia-sach">${coin(x.price)}<small>linh thạch</small></span>${sold ? (fresh ? readBtn(game, x.id) : '') : btn('buybook', have ? 'Mua thêm bản nữa' : 'Mua', !!x.block || !!run.active || !!run.dead, !x.block && !have, x.id)}`, sold && !fresh ? 'het' : '');
  }).join('')}</ul></section>`;
}

/** Lịch đấu giá của nơi đang xem. */
export function auctionSection(game: Game, run: RunState, place: string): string {
  const a = game.auctionInfo(place);
  if (!a) return '';
  const here = place === run.place, done = run.bids[place] === a.term;
  const when = a.open ? `Phiên đang mở tới hết ${ngayThang(a.to - 1e-6)}${done ? ', ngươi đã dự' : ''}. ` : '';
  return `<section class="dg-lich"><h2>Nhà đấu giá</h2><p>${when}Phiên kế mở ${ngayThang(a.next)}, còn ${years(a.next - run.year)}. <span class="sub">Mỗi phiên mở ${years(AUCTION_OPEN)}.</span></p>${here ? `${btn('bidenter', `Vào phiên (${years(AUCTION_TIME)})`, !!a.block, !a.block)}${a.block && a.block !== 'Chưa tới phiên.' ? `<p class="ly">${esc(a.block)}</p>` : ''}` : ''}</section>`;
}

const DOOR = `<svg class="cua" viewBox="0 0 120 92" width="120" height="92" aria-hidden="true"><path d="M4 26C24 22 44 14 60 4c16 10 36 18 56 22l-6 8H10z" fill="#4b3a8f"/><path d="M10 34h100v5H10z" fill="#33275f"/><path d="M16 39h8v48h-8zM96 39h8v48h-8z" fill="#8f2219"/><path d="M28 42h64v45H28z" fill="#6d4726"/><path d="M60 42v45" stroke="#2d1a0d" stroke-width="2"/><g fill="#d6b254"><circle cx="38" cy="52" r="2"/><circle cx="48" cy="52" r="2"/><circle cx="38" cy="63" r="2"/><circle cx="48" cy="63" r="2"/><circle cx="72" cy="52" r="2"/><circle cx="82" cy="52" r="2"/><circle cx="72" cy="63" r="2"/><circle cx="82" cy="63" r="2"/></g><g fill="none" stroke="#d6b254" stroke-width="2"><circle cx="54" cy="70" r="4"/><circle cx="66" cy="70" r="4"/></g><path d="M8 87h104v4H8z" fill="#a08a5f"/></svg>`;
/** Nhóm kho đang mở, nhớ qua các lần vẽ. */
export const openGroups = new Set<string>(['tam']);
/** Khảo hạch ở sơn môn: lịch, kho của tông, nút dự. */
function examSection(game: Game, run: RunState): string {
  const e = game.exam();
  if (!e) return '';
  const quiet = e.block === 'Chưa tới kỳ.' || (e.block === 'Đã dự kỳ này.' && e.open);
  return `<section><h2>Khảo hạch nhập môn</h2><p>${e.open ? `Kỳ này mở tới hết ${ngayThang(e.to - 1e-6)}. ` : ''}Kỳ kế mở ${ngayThang(e.next)}, còn ${years(e.next - run.year)}. <span class="sub">Mỗi kỳ mở ${years(EXAM_OPEN)}, tuổi nào, cảnh giới nào cũng nhận.</span></p>
    <p class="sub">Đậu thì thành đệ tử ${esc(e.sect.name)}. Tàng Kinh Các có ${e.books} quyển, dạy ${e.paths.map((x) => PATHS[x as keyof typeof PATHS].name).join(', ')}. Mỗi người chỉ ở một tông.</p>
    ${btn('exam', `Dự khảo hạch (${years(EXAM_TIME)})`, !!e.block, !e.block)}${e.block && (!quiet || e.open) ? `<p class="ly">${esc(e.block)}</p>` : ''}</section>`;
}
/** Đang hỏi lại việc rời tông. */
export const leaving = { on: false };
function leaveBox(run: RunState, name: string, cong: number): string {
  if (run.dead) return '';
  return leaving.on
    ? `<p class="msg" role="status">Rời ${esc(name)} thì mất ${coin(cong)} công, tốn ${years(leaveYears(run.player.realm))}. Sách đã đổi vẫn giữ. Ngươi vẫn rời?</p>${btn('leave', 'Vẫn rời', !!run.active, true, 'chac')}${btn('stay', 'Thôi')}`
    : btn('leave', 'Xin rời tông', !!run.active);
}
export function sectSection(game: Game, run: RunState): string {
  const lib = game.library();
  if (!lib) return '';
  if (!lib.member) return `${examSection(game, run)}<section><h2>Tàng Kinh Các</h2><div class="cua-dong">${DOOR}<p>${esc(lib.block)}</p></div></section>`;
  const groups = new Map<string, typeof lib.books>();
  for (const x of lib.books) { const k = BOOKS[x.id].kind === 'tam' ? 'tam' : BOOKS[x.id].school; groups.set(k, [...(groups.get(k) ?? []), x]); }
  const jobs = game.sectJobs(), left = jobsLeft(run);
  return `<section><h2>Việc tông</h2><p>Công đóng góp: <b>${coin(lib.cong)}</b>. <span class="sub">Kỳ này còn ${left} việc, kỳ mới từ ${ngayThang(jobsReset(run))}.</span></p><ul class="viec">${jobs.map((j) => `<li><span><b>${esc(j.name)}</b> <span class="sub">+${coin(j.cong)} công${j.years ? `, ${years(j.years)}` : ''}</span><p class="sub">${esc(j.about)}</p>${j.block ? `<p class="ly">${esc(j.block)}</p>` : ''}</span>${btn('sectjob', 'Nhận việc', !!j.block, !j.block, j.id)}</li>`).join('')}</ul></section>
  <section class="ke"><h2>Tàng Kinh Các</h2><p class="sub">${esc(lib.sect.name)}. Đổi sách bằng công, mỗi quyển một lần.</p>${[...groups].map(([k, list]) => `<details data-nhom="${k}" ${openGroups.has(k) ? 'open' : ''}><summary>${k === 'tam' ? 'Tâm pháp' : PATHS[k as keyof typeof PATHS].name} (${list.length})</summary><ul>${list.map((x) => {
    const b = BOOKS[x.id], got = x.block === 'Đã đổi.';
    const have = run.player.bag[b.id] > 0, fresh = have && run.player.books[b.id] === undefined;
    return bookRow(run.player, b, got ? '<p class="ly tot">Đã đổi.</p>' : ownTag(run, b) + (have ? '' : tamLine(run.player, b)) + (x.block ? `<p class="ly">Còn thiếu ${coin(x.cong - lib.cong)} công.</p>` : ''), `<span class="gia-sach">${coin(x.cong)}<small>công</small></span>${got ? (fresh ? readBtn(game, x.id) : '') : btn('takebook', have ? 'Đổi thêm bản nữa' : 'Đổi', !!x.block || !!run.active || !!run.dead, !x.block && !have, x.id)}`, got && !fresh ? 'het' : '');
  }).join('')}</ul></details>`).join('')}</section><section>${leaveBox(run, lib.sect.name, lib.cong)}</section>`;
}
/** Câu báo nơi đang xem từ xa có gì về sách. */
export function farNote(game: Game, place: string): string {
  const p = game.world.place(place), sect = sectAt(game.world, place);
  return shopLevel(p.kind) ? 'Nơi này bán sách.' : sect ? `${sect.name} có Tàng Kinh Các.` : '';
}

// ---------- Màn đấu giá ----------

const VEIL = '<svg viewBox="0 0 24 24" width="38" height="38" aria-hidden="true"><path d="M12 2c4.500 0 6.500 3 6.500 7.500 0 2-.6 3.700-1.500 5 3 1 4.500 3.500 5 7.500H2c.5-4 2-6.500 5-7.500-.9-1.300-1.500-3-1.500-5C5.500 5 7.500 2 12 2z" fill="#5d5142"/><path d="M8 9.500c2.500 1.200 5.500 1.200 8 0-.2 3.500-1.500 6-4 6s-3.800-2.500-4-6z" fill="#8d7f68"/></svg>';
export function auctionHtml(game: Game, run: RunState): string {
  const a = run.auction, v = game.auctionView();
  if (!a || !v) return '';
  const it = lotInfo(v.lot.id), b = BOOKS[v.lot.id], gold = run.player.stones, last = a.lines.length, tt = run.player.hs ? 'kim hồn tệ' : 'linh thạch';
  const face = (npc?: string) => {
    const n = npc ? run.npcs[npc] : undefined;
    return n ? portraitHtml(npcPath(run.seed, n, game.world), n.gender, n.realm) : VEIL;
  };
  const bid = (steps: number) => {
    const cost = v.ask + (steps - 1) * v.lot.step, off = gold < cost;
    return `<button data-act="bid" data-arg="${steps}" class="${steps === 1 ? 'main' : ''}" ${off ? 'disabled' : ''}><b>Trả ${coin(cost)}</b><small>${off ? `không đủ ${tt}` : v.price === undefined ? (steps === 1 ? 'giá khởi' : `hơn ${steps - 1} bước`) : steps === 1 ? 'hơn một bước' : `hơn ${steps} bước`}</small></button>`;
  };
  return `<header><h2 id="dgt">Đấu giá ở ${esc(game.world.place(a.place).name)}</h2><p class="sub">Món thứ ${a.at + 1}, còn ${v.left} món sau. Ngươi có <b>${coin(Math.floor(gold))}</b> ${tt}${a.won.length ? `, đã mua ${a.won.length} món` : ''}.</p></header>
    <div class="dg-mon"><span class="dg-hinh">${itemSvg(v.lot.id, 86)}</span><div><h3>${esc(b ? plainName(b) : it.name)} ${b ? `<span class="an an${b.edition}">${esc(it.name.match(/\(([^)]*)\)$/)?.[1] ?? '')}</span>${fitTag(run.player, b)}` : ''}</h3><p class="sub">${esc(b ? `${bookMeta(b)} ${skillLine(b)}` : it.about)}</p>${b ? ownTag(run, b) : ''}</div></div>
    <p class="dg-gia">${v.price === undefined ? `Giá khởi <b>${coin(v.lot.start)}</b>, chưa ai trả.` : `<b>${coin(v.price)}</b> ${tt}, ${esc(v.lead ?? '')} đang dẫn.`} <span class="sub">Mỗi bước ${coin(v.lot.step)}.</span></p>
    <ul class="dg-khach">${a.rivals.map((r, i) => `<li class="${r.out ? 'thoi' : i === a.lead ? 'dan' : ''}"><i>${face(r.npc)}</i><span>${esc(r.name)}<small>${r.out ? 'đã thôi' : i === a.lead ? 'đang dẫn' : 'còn theo'}</small></span></li>`).join('')}</ul>
    <div class="dg-loi" role="log" aria-live="polite">${a.lines.slice(-24).map((l, i, all) => `<p class="${i >= all.length - Math.min(4, last) ? 'moi' : ''} ${l.startsWith('Món thứ') ? 'mark' : l.startsWith('Không ai trả hơn') ? 'good' : ''}">${esc(l)}</p>`).join('')}</div>
    ${game.message ? `<p class="msg" role="status">${esc(game.message)}</p>` : ''}
    <div class="dg-nut">${bid(1)}${bid(3)}${bid(6)}<button data-act="bidpass">Bỏ món này</button><button data-act="bidleave">Ra về</button></div>`;
}
