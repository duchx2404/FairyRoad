// Thẻ Công pháp: kinh mạch trên thân người, sở học, sách chưa học, lời chỉ chỗ tìm sách.
import type { Game } from '../core/game.ts';
import { shopLevel } from '../core/market.ts';
import { mySect } from '../core/sect.ts';
import type { Player, RunState } from '../core/state.ts';
import { bookPower, inUse, INNATE, isUlt, MASTERY_START, masteryYears, NO_TAM, replaces, rootFit, SLOTS, slotsOf, startOf, tamPower, tamWith, wayOf } from '../core/study.ts';
import { travelPlan } from '../core/travel.ts';
import { BOOKS, EDITION_NAME, type BookDef } from '../data/books.ts';
import { HOME_JOBS } from '../data/origins.ts';
import { PATHS } from '../data/paths.ts';
import { REALMS } from '../data/realms.ts';
import { SKILLS } from '../data/skills.ts';
import { EL, elSvg } from './beast-art.ts';
import { btn, esc, num, pct, years } from './html.ts';
import { bookSvg, waySvg } from './vat.ts';

/** Tên không kèm ấn bản. */
export const plainName = (b: BookDef): string => b.name.replace(/ \([^)]*\)$/, '');
/** Dòng phụ: loại, hệ, cảnh giới cần, trần. */
export function bookMeta(b: BookDef): string {
  const kind = b.kind === 'tam' ? 'Tâm pháp' : `${PATHS[b.school as keyof typeof PATHS].name}${isUlt(b) ? ', tuyệt kỹ' : ''}`;
  return `${kind}${b.el ? `, hệ ${EL[b.el].name}` : ''}. ${b.need ? `Cần ${REALMS[b.need].n}, theo` : 'Theo'} kịp tới ${REALMS[b.cap].n}.`;
}
/** Dòng chiêu: làm gì, tốn gì. */
export function skillLine(b: BookDef): string {
  const s = b.skill ? SKILLS[b.skill] : undefined;
  return s ? `${s.about} ${s.cost} linh lực${s.cooldown ? `, nghỉ ${s.cooldown} hiệp` : ''}.` : b.about;
}
/** Sách hợp hay khắc linh căn người xem. */
export const fitTag = (p: Player, b: BookDef): string => ({ hop: ' <span class="an hop">hợp linh căn</span>', khac: ' <span class="an khac">khắc linh căn</span>', '': '' })[rootFit(p, b) ?? ''];
/** Tâm pháp này cho tốc độ tu bao nhiêu: lúc mới học hay bây giờ, và khi thuần trọn, so với quyển đang vận hành. */
export function tamLine(p: Player, b: BookDef): string {
  if (b.kind !== 'tam') return '';
  const v = p.books[b.id] ?? startOf(p, b), now = tamWith(p, b, v).total, full = tamWith(p, b, 1).total, cur = tamPower(p);
  const other = cur.book?.id === b.id ? '' : cur.book ? `; đang vận hành ×${num(cur.total, 2)}` : `; chưa có tâm pháp ×${num(NO_TAM, 2)}`;
  return `<p class="uy"><b>Tốc độ tu ×${num(now, 2)}</b> <span class="sub">${p.books[b.id] === undefined ? 'lúc mới học' : 'bây giờ'}${v < 1 ? `, thuần trọn ×${num(full, 2)}` : ''}${other}</span></p>`;
}
/** Số sách trong túi học được ngay. */
export const learnable = (game: Game, run: RunState): string[] => Object.keys(run.player.bag).filter((id) => BOOKS[id] && !game.learnBlock(id));
export function bookRow(p: Player, b: BookDef, extra: string, acts: string, cls = ''): string {
  return `<li class="sach ${cls}" data-book="${b.id}">${bookSvg(b, 46)}<div><b>${esc(plainName(b))}</b>${b.kind === 'tam' && b.need === 0 ? '' : ` <span class="an an${b.edition}">${EDITION_NAME[b.edition]}</span>`}${fitTag(p, b)}<p class="sub">${esc(bookMeta(b))}</p><p class="sub">${esc(skillLine(b))}</p>${extra}</div>${acts ? `<span class="acts">${acts}</span>` : ''}</li>`;
}

// ---------- Thân người ----------

/** Sáu huyệt của ô chiêu và chỗ đặt thẻ: huyệt, rồi mép trong của thẻ. */
const SPOT: [number, number, number, number][] = [[143, 106, 108, 49], [217, 106, 252, 49], [131, 154, 108, 144], [229, 154, 252, 144], [162, 236, 108, 239], [198, 236, 252, 239]];
const DAN: [number, number] = [180, 152];
/** Dáng nam: vai rộng, áo ngắn, quần bó ống, búi tóc buộc dải. Dáng nữ vẽ trong bodySvg. */
const manSvg = (deep: string): string => `
      <path d="M150 262c-6 6-12 14-12 24h25l7-22zM210 262c6 6 12 14 12 24h-25l-7-22z" fill="#4a3a26"/>
      <path d="M157 200C154 224 151 246 149 266C156 272 166 272 172 267C176 248 179 230 180 214C181 230 184 248 188 267C194 272 204 272 211 266C209 246 206 224 203 200z" fill="#c9b487"/>
      <ellipse cx="119" cy="204" rx="7" ry="8.500" fill="#eecfa6"/><ellipse cx="241" cy="204" rx="7" ry="8.500" fill="#eecfa6"/>
      <path d="M158 86C142 88 131 96 128 112C123 138 115 166 109 192C116 199 127 201 134 197C142 174 150 156 156 138zM202 86C218 88 229 96 232 112C237 138 245 166 251 192C244 199 233 201 226 197C218 174 210 156 204 138z" fill="url(#ao)"/>
      <path d="M113 178C119 184 130 186 138 183L135 197C127 201 116 199 109 192zM247 178C241 184 230 186 222 183L225 197C233 201 244 199 251 192z" fill="${deep}"/>
      <path d="M165 80C154 83 146 90 145 102L153 168C151 186 148 204 145 222C157 230 169 225 180 229C191 225 203 230 215 222C212 204 209 186 207 168L215 102C214 90 206 83 195 80z" fill="url(#ao)"/>
      <path d="M172 70v12c0 6 16 6 16 0V70z" fill="#e4c094"/>
      <path d="M165 80L186 130M195 80L170 140M180 182V227M166 184C163 198 161 212 159 226M194 184C197 198 199 212 201 226" fill="none" stroke-opacity=".6"/>
      <path d="M152 162C171 170 189 170 208 162L209 177C189 185 171 185 151 177z" fill="${deep}"/><path d="M186 180l5 30M190 179l11 26" stroke="${deep}" stroke-width="3"/>
      <path d="M161.500 50C161 66 170 75 180 75C190 75 199 66 198.500 50C198 34 162 34 161.500 50z" fill="#eccfa4"/>
      <path d="M160.500 56C155 28 167 21 180 21C193 21 205 28 199.500 56C198 46 195 41 191 38C183 41 170 41 166 39C163 44 161.500 50 160.500 56z" fill="#33271b"/><ellipse cx="180" cy="14" rx="8.500" ry="9" fill="#33271b"/><path d="M171 21h18l-1 5h-16z" fill="${deep}"/><path d="M188 23l11 7M188 24l7 12" stroke="${deep}" stroke-width="2.400"/>
      <path d="M167 50l9 1M184 51l9-1" fill="none" stroke-width="2"/><path d="M170 55c2 1.500 4 1.500 6 0M184 55c2 1.500 4 1.500 6 0M175 67c3 1 7 1 10 0" fill="none" stroke-width="1.400"/><path d="M180 55l-1.500 6" fill="none" stroke-width="1"/>`;
function bodySvg(p: Player, live: (BookDef | undefined)[], tam?: BookDef): string {
  const line = (i: number): string => {
    const [x, y, ex, ey] = SPOT[i], b = live[i], open = i < slotsOf(p.realm), col = b ? (b.el ? EL[b.el].color : '#8a5a2b') : '#9c8a68', side = x < 180 ? -1 : 1;
    const inner = i < 2 ? `M${DAN[0]} ${DAN[1]}C${DAN[0] + side * 4} 122 ${DAN[0] + side * 14} 106 ${x} ${y}` : i < 4 ? `M${DAN[0]} ${DAN[1]}C${DAN[0] + side * 10} 128 ${x - side * 14} 116 ${x} ${y}` : `M${DAN[0]} ${DAN[1]}C${DAN[0] + side * 6} 178 ${x} 200 ${x} ${y}`;
    return `<g class="mach${b ? ' chay' : open ? '' : ' kin'}" style="--c:${col}"><path d="${inner}"/><path d="M${x} ${y}L${ex} ${ey}" class="dan"/><circle cx="${x}" cy="${y}" r="${b ? 6 : 4.500}"/>${b ? `<circle cx="${x}" cy="${y}" r="2.200" fill="#fff8e6" stroke="none"/>` : ''}</g>`;
  };
  const robe = EL[p.el];
  return `<svg viewBox="0 0 360 372" aria-hidden="true"><defs><radialGradient id="khi"><stop offset="0" stop-color="${robe.color}" stop-opacity=".34"/><stop offset="1" stop-color="${robe.color}" stop-opacity="0"/></radialGradient><linearGradient id="ao" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8efd8"/><stop offset="1" stop-color="#e2d0a6"/></linearGradient></defs>
    <ellipse cx="180" cy="150" rx="104" ry="146" fill="url(#khi)"/><ellipse cx="180" cy="291" rx="60" ry="8" fill="#5b4527" opacity=".22"/>
    <g fill="none" stroke="${robe.color}" stroke-opacity=".3" stroke-dasharray="2 7"><circle cx="180" cy="152" r="62"/><circle cx="180" cy="152" r="94"/></g>
    <g stroke="#4a3a26" stroke-width="1.800" stroke-linejoin="round" stroke-linecap="round">${p.gender === 'nam' ? manSvg(robe.deep) : `
      <path d="M166 278c-7 2-12 6-12 10h22l2-10zM194 278c7 2 12 6 12 10h-22l-2-10z" fill="#4a3a26"/>
      <ellipse cx="126" cy="204" rx="6.500" ry="8" fill="#f1d9b4"/><ellipse cx="234" cy="204" rx="6.500" ry="8" fill="#f1d9b4"/>
      <path d="M160 88C149 91 141 97 138 108C131 134 122 164 113 194C120 201 133 204 142 201C147 178 152 160 157 142zM200 88C211 91 219 97 222 108C229 134 238 164 247 194C240 201 227 204 218 201C213 178 208 160 203 142z" fill="url(#ao)"/>
      <path d="M167 80C160 85 155 92 154 102L156 168C152 206 143 244 138 276C152 284 166 279 180 284C194 279 208 284 222 276C217 244 208 206 204 168L206 102C205 92 200 85 193 80z" fill="url(#ao)"/>
      <path d="M174 70v11c0 6 12 6 12 0V70z" fill="#eecfa6"/>
      <path d="M167 80L184 132M193 80L171 140M180 180C178 214 180 250 180 283M166 182C163 214 157 246 153 277M194 182C197 214 203 246 207 277" fill="none" stroke-opacity=".6"/>
      <path d="M156 164C172 171 188 171 204 164L205 178C188 185 172 185 155 178z" fill="${robe.deep}"/><path d="M176 180l-5 34M184 180l5 34" stroke="${robe.deep}" stroke-width="3"/>
      <ellipse cx="180" cy="52" rx="17.500" ry="21" fill="#f3dab6"/>
      <path d="M161.500 56C158 30 168 24 180 24C192 24 202 30 198.500 56C197 45 193 39 186 36C176 40 165 42 161.500 56z" fill="#33271b"/><path d="M171 25c-3-11 4-16 9-16s12 5 9 16c-6-3-12-3-18 0z" fill="#33271b"/><path d="M162 18l36-3" stroke="#a3700f" stroke-width="2.400"/>
      <path d="M169 54c2.500 2 5 2 7 0M184 54c2 2 4.500 2 7 0M177 65c2 1.200 4 1.200 6 0" fill="none" stroke-width="1.400"/><path d="M180 55l-1.500 5" fill="none" stroke-width="1"/>`}
    </g>
    ${SPOT.map((_, i) => line(i)).join('')}
    <g class="mach${tam ? ' chay' : ''}" style="--c:${tam ? (tam.el ? EL[tam.el].color : '#8a5a2b') : '#9c8a68'}"><path d="M180 152V300" class="dan"/><circle cx="180" cy="152" r="10"/><circle cx="180" cy="152" r="4" fill="#fff8e6" stroke="none"/></g></svg>`;
}
const LOCK = '<svg class="khoa" viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M4 7V5a4 4 0 0 1 8 0v2h1.500v8h-11V7zm2 0h4V5a2 2 0 0 0-4 0zm2 2.500a1.300 1.300 0 0 0-.6 2.400V13.500h1.200v-1.600A1.300 1.300 0 0 0 8 9.500z" fill="currentColor" fill-rule="evenodd"/></svg>';
const bar = (v: number, col: string): string => `<span class="thuan" role="img" aria-label="Độ thuần ${pct(v)}"><i style="width:${v * 100}%;background:${col}"></i></span>`;

function bodyBox(run: RunState): string {
  const p = run.player, n = slotsOf(p.realm), held = p.mach.chieu.map((id) => BOOKS[id]), tam = tamPower(p).book;
  const slot = (i: number): string => {
    const b = held[i], cls = `o o${i}`;
    if (b) {
      const v = p.books[b.id] ?? MASTERY_START, lost = !(p.bag[b.id] > 0);
      return `<button class="${cls} co" data-act="book" data-arg="${b.id}" style="--c:${b.el ? EL[b.el].color : '#8a5a2b'}"><b>${esc(plainName(b))}</b><small>${lost ? 'mất sách' : isUlt(b) ? 'tuyệt kỹ' : PATHS[b.school as keyof typeof PATHS].name}</small>${bar(v, b.el ? EL[b.el].color : '#8a5a2b')}</button>`;
    }
    return i < n ? `<span class="${cls}"><small>Ô trống</small></span>` : `<span class="${cls} kin">${LOCK}<small>${REALMS[SLOTS.findIndex((k) => k > i)].n}</small></span>`;
  };
  const own = p.mach.tam ? BOOKS[p.mach.tam] : undefined;
  return `<div class="than-nguoi">${bodySvg(p, Array.from({ length: 6 }, (_, i) => (held[i] && p.bag[held[i].id] > 0 ? held[i] : undefined)), tam)}${Array.from({ length: 6 }, (_, i) => slot(i)).join('')}
    ${own ? `<button class="o o-tam co" data-act="book" data-arg="${own.id}" style="--c:${own.el ? EL[own.el].color : '#8a5a2b'}"><small>${p.bag[own.id] > 0 ? 'Tâm pháp' : 'Tâm pháp, mất sách'}</small><b>${esc(plainName(own))}</b>${bar(p.books[own.id] ?? MASTERY_START, own.el ? EL[own.el].color : '#8a5a2b')}</button>` : '<span class="o o-tam"><small>Chưa có tâm pháp</small></span>'}</div>`;
}

// ---------- Sở học ----------

const parts = (x: { total: number; parts: { label: string; mult: number }[] }, word: string): string =>
  `<p class="uy"><b>${word} ×${num(x.total, 2)}</b> <span class="sub">${x.parts.map((q) => `${esc(q.label)} ×${num(q.mult, 2)}`).join(', ')}</span></p>`;

function learnt(game: Game, run: RunState): string {
  const p = run.player, ids = Object.keys(p.books).filter((id) => BOOKS[id]);
  const rank = (id: string) => (p.mach.tam === id ? 0 : inUse(p, id) ? 1 : 2);
  ids.sort((a, b) => rank(a) - rank(b) || BOOKS[b].need - BOOKS[a].need || BOOKS[b].edition - BOOKS[a].edition);
  if (!ids.length) return '<p class="sub">Chưa học quyển nào.</p>';
  return `<ul>${ids.map((id) => {
    const b = BOOKS[id], v = p.books[id], on = inUse(p, id), why = on ? undefined : game.equipBlock(id), col = b.el ? EL[b.el].color : '#8a5a2b';
    const left = v < 1 ? `, vận hành thêm ${years(((1 - v) / (1 - MASTERY_START)) * masteryYears(p, b))} thì thuần trọn` : '';
    const power = b.kind === 'tam' ? (p.mach.tam === id && p.bag[id] > 0 ? parts(tamPower(p), 'Tốc độ tu') : tamLine(p, b)) : parts(bookPower(p, id), 'Uy');
    return bookRow(p, b, `${bar(v, col)}<p class="sub">Thuần ${pct(v)}${left}.</p>${power}${!on && why ? `<p class="ly">${esc(why)}</p>` : ''}`,
      on ? btn('unequip', 'Tháo', !!run.dead || !!run.active, false, id) : btn('equip', replaces(p, b) ? 'Đổi sang' : 'Vận hành', !!why, !why, id), on ? 'on' : '');
  }).join('')}</ul>`;
}
function unread(game: Game, run: RunState): string {
  const p = run.player, ids = Object.keys(p.bag).filter((id) => p.bag[id] > 0 && BOOKS[id] && p.books[id] === undefined);
  if (!ids.length) return '';
  return `<section><h2>Sách chưa học (${ids.length})</h2><ul>${ids.map((id) => {
    const why = game.learnBlock(id);
    return bookRow(p, BOOKS[id], tamLine(p, BOOKS[id]) + (why ? `<p class="ly">${esc(why)}</p>` : ''), btn('learn', 'Học', !!why, !why, id));
  }).join('')}</ul></section>`;
}

// ---------- Tìm sách ở đâu ----------

function hints(game: Game, run: RunState): string {
  const { world } = game, p = run.player, here = world.place(run.place), out: string[] = [];
  const own = (kind: string) => Object.keys({ ...p.bag, ...p.books }).some((id) => BOOKS[id]?.kind === kind && (p.bag[id] > 0 || p.books[id] !== undefined));
  const li = (text: string, act = '') => out.push(`<li><span>${text}</span>${act}</li>`);
  const far = (id: string) => Math.hypot(world.place(id).x - here.x, world.place(id).y - here.y);
  const way = (id: string) => { const t = travelPlan(run, world, id); return t.block ? '' : `, đi ${years(t.years)}`; };
  for (const j of HOME_JOBS) if (run.home && (j.gives === 'tam' ? !Object.keys(p.bag).some((id) => p.bag[id] > 0 && BOOKS[id]?.kind === 'tam') : !run.flags[`que:${j.id}`] && !own('chieu'))) li(`${run.place === run.home ? 'Ngay thôn này' : `Ở ${esc(world.place(run.home).name)}, thôn cũ`}: ${esc(j.about.charAt(0).toLowerCase() + j.about.slice(1))}`, btn('pick', 'Xem', false, false, run.home));
  if (shopLevel(here.kind)) li('Phường thị ở đây bán sách.', btn('pick', 'Xem', false, false, run.place));
  else {
    const cost = (id: string) => { const t = travelPlan(run, world, id); return t.block ? Infinity : t.years; };
    const near = Object.keys(run.map).filter((id) => shopLevel(world.place(id).kind)).sort((a, b) => far(a) - far(b)).slice(0, 8).map((id) => ({ id, y: cost(id) })).sort((a, b) => a.y - b.y)[0]?.id;
    if (near) li(`${esc(world.place(near).name)} bán sách${way(near)}.`, btn('pick', 'Xem', false, false, near));
    else li('Phường thị, hoặc khu phường thị trong kinh đô, thành, có bán sách. Đi thêm để nghe nói chỗ gần nhất.');
  }
  const sale = Object.keys(run.map).filter((id) => run.map[id] === 'den').map((id) => [id, game.auctionInfo(id)] as const).filter((x) => x[1] && run.bids[x[0]] !== x[1].term).sort((a, b) => Number(b[1]!.open) - Number(a[1]!.open) || far(a[0]) - far(b[0]))[0];
  if (sale?.[1]?.open) li(`${esc(world.place(sale[0]).name)} đang mở đấu giá.`, btn('pick', 'Xem', false, false, sale[0]));
  const sect = mySect(run);
  if (sect) li(`Tàng Kinh Các ở ${esc(world.place(sect).name)}, đổi sách bằng công đóng góp.`, btn('pick', 'Xem', false, false, sect));
  else li('Tông môn có Tàng Kinh Các, chỉ mở cho đệ tử. Tới sơn môn đúng kỳ là dự được khảo hạch, tuổi nào, cảnh giới nào cũng nhận.');
  li('Người quen thân, cùng lối, có thể truyền một quyển. Tu sĩ bại trận đôi khi đánh rơi sách.');
  return `<section><h2>Tìm sách ở đâu</h2><ul class="goi">${out.join('')}</ul></section>`;
}

export function soHocTab(game: Game, run: RunState): string {
  const p = run.player, way = wayOf(p), n = slotsOf(p.realm), lack = !tamPower(p).book || !Object.keys(p.books).some((id) => BOOKS[id]?.kind === 'chieu');
  // Chưa có tâm pháp hoặc chưa học chiêu nào: việc cần làm đứng trước hình người.
  const first = `${lack && !learnable(game, run).length ? hints(game, run) : ''}${lack ? unread(game, run) : ''}`;
  return `${first}<section><h2>Kinh mạch</h2><p>${way ? `<span class="loi-tu">${waySvg(way)} <b>${PATHS[way].name}</b></span> <span class="sub">${esc(PATHS[way].about)}</span>` : '<span class="sub">Chưa thành lối. Sách đang vận hành sẽ định lối tu.</span>'}</p>
    ${bodyBox(run)}<p class="sub">Vận hành ${p.mach.chieu.length} trên ${n} chiêu. ${p.realm >= 1 ? `Ngoài sách còn ${esc(SKILLS[INNATE].name)}, không chiếm ô. ` : ''}Linh căn ${EL[p.el].name} ${elSvg(p.el, 15)}.</p></section>
    ${lack ? '' : unread(game, run)}
    <section><h2>Sở học (${Object.keys(p.books).length})</h2>${learnt(game, run)}</section>${lack && !learnable(game, run).length ? '' : hints(game, run)}`;
}
