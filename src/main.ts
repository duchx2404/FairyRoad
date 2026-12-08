// Giao diện: bản đồ bên trái, bảng nhân vật và nơi chốn bên phải.
import { EL_NAME, fightPreview, huntHint } from './core/battle.ts';
import { atPeak, breakPlan, healYears, scarYears, speed, speedSources } from './core/cultivation.ts';
import { chanceLabel, checkChance, choiceBlock, EXPLORE_YEARS, fill, worstInjury } from './core/events.ts';
import { Game, huntYears, MARKETS, sparYears } from './core/game.ts';
import { askYears } from './core/home.ts';
import { peopleAt } from './core/people.ts';
import { KEY } from './core/save.ts';
import type { SectJobId } from './core/sect.ts';
import { vungOf } from './core/hon_su.ts';
import { boneName, fuseYears, VI_TAC_DUNG, VI_TRI } from './core/hon_cot.ts';
import { age, hsPos, lifespan, type NpcState, type RunState } from './core/state.ts';
import { inUse, tamPower, wayOf } from './core/study.ts';
import type { Ring } from './core/thuc_tinh.ts';
import { discover, travelPlan } from './core/travel.ts';
import { HINH_HS } from './data/art_hon_su.ts';
import type { Huong } from './data/hon_su/kieu.ts';
import { World, type WorldDef } from './core/world.ts';
import { BOOKS } from './data/books.ts';
import { EVENTS } from './data/events/index.ts';
import { HS_EVENTS } from './data/events_hon_su/index.ts';
import { ITEMS } from './data/items.ts';
import { originName, rootName } from './data/origins.ts';
import { npcPath, PATHS } from './data/paths.ts';
import { REALMS, realmName, useRules } from './data/realms.ts';
import { cungPhungSection, cuopBox, goiYVoHon, honCotHtml, hsCultTab, kyTucSection, namedBox, ringBox, thucTinhSection, voHonTab } from './ui/hon_su.ts';
import { duaKyTucBlock } from './core/ky_tuc.ts';
import { chienDoiSection, hocVienSection } from './ui/hoc_vien.ts';
import { choSection } from './ui/cho.ts';
import { dauHonSection } from './ui/dau_hon.ts';
import { tongSection } from './ui/tong_hs.ts';
import { truyenBtns, truyenSection, vhNote } from './ui/truyen.ts';
import { daoLuBtns, daoLuNote, giaDinhSection } from './ui/dao_lu.ts';
import type { ViecId } from './core/tong_hs.ts';
import type { ANganViec } from './core/hoa_hinh.ts';
import { bienCoNote } from './core/bien_co.ts';
import type { LaSatViec } from './core/la_sat.ts';
import { hieuLenh, lamViec, MAU, taViec } from './core/lenh.ts';
import { hoiOllama, tenGoiY } from './core/lenh_ai.ts';
import { dangMac } from './core/cho.ts';
import { soTien, tien } from './core/tien.ts';

import worldJson from './data/world.json';
import worldHonSuJson from './data/world_hon_su.json';
import { badgeSvg, KIND, RING } from './ui/badges.ts';
import { BattleView, matAnimeHtml, portraitHtml } from './ui/battle.ts';
import { hinhNv, hinhTa } from './core/truyen.ts';
import { elSvg } from './ui/beast-art.ts';
import { CreateBox } from './ui/create.ts';
import { ChatBox } from './ui/tro_chuyen.ts';
import { lenhTroChuyen } from './core/tro_chuyen.ts';
import { cauHinhGemini } from './core/gemini.ts';
import { btn, coin, esc, ngayThang, num, pct, years } from './ui/html.ts';
import { MapView } from './ui/map.ts';
import { auctionHtml, auctionSection, farNote, homeSection, leaving, openGroups, readBtn, sectSection, shelfSection } from './ui/nguon_sach.ts';
import { learnable, soHocTab } from './ui/so_hoc.ts';
import { itemSvg, waySvg } from './ui/vat.ts';
import { trangBiHtml } from './ui/trang_bi.ts';

// Hai thế giới (thiết kế: docs/THE_GIOI_HON_SU.md). Thế giới hồn sư mở bằng ?the_gioi=hon_su, lưu kiếp ở khoá riêng
// để không đụng kiếp tu tiên. Luật hồn sư: đợt H1 (thức tỉnh, hồn lực, bình cảnh, săn hồn thú lấy hồn hoàn).
const QS = new URLSearchParams(location.search);
const HON_SU = QS.get('the_gioi') === 'hon_su';
const XEM_TOAN = QS.get('xem') === 'toan';
// Hộp tạo nhân vật đổi thế giới bằng cách tải lại trang với ?tao=1 để mở lại hộp ngay.
const TAO = QS.get('tao') === '1';
if (TAO) { QS.delete('tao'); history.replaceState(null, '', `${location.pathname}${QS.size ? `?${QS}` : ''}${location.hash}`); }
if (HON_SU) useRules('hon_su');
const world = new World((HON_SU ? worldHonSuJson : worldJson) as unknown as WorldDef);
const prefixed = (pre: string): Storage => ({
  getItem: (k: string) => localStorage.getItem(pre + k),
  setItem: (k: string, v: string) => localStorage.setItem(pre + k, v),
  removeItem: (k: string) => localStorage.removeItem(pre + k),
}) as Storage;
// ?the_gioi=hon_su&thu_tran=<mã bộ hình>: trận xem thử một bộ hình anime (src/data/art_hon_su.ts).
// Kiếp dựng tạm trong bộ nhớ, không đụng bản lưu thật; tải lại trang là trận mới.
const THU_TRAN = HON_SU ? QS.get('thu_tran') ?? '' : '';
const memory = (): Storage => {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) } as Storage;
};
// Mỗi thế giới một bộ sự kiện riêng; sự kiện hồn sư viết theo lô user duyệt (src/data/events_hon_su/).
const game = new Game({ store: THU_TRAN ? memory() : HON_SU ? prefixed('honsu.') : localStorage, world, events: HON_SU ? HS_EVENTS : EVENTS, items: ITEMS });
const MONEY = HON_SU ? 'Kim hồn tệ' : 'Linh thạch';
const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const panel = $('panel');
/** noi: không mở hộp; tu, phap: hộp Nhân vật thẻ Căn cơ; trang: thẻ Trang bị · Túi đồ; tui: Hành trang; nhatky: Nhật ký. */
type Tab = 'noi' | 'phap' | 'tu' | 'tui' | 'nhatky' | 'trang';
const TAB_NAME: Record<Tab, string> = { noi: 'Nơi chốn', phap: HON_SU ? 'Võ hồn' : 'Công pháp', tu: 'Tu luyện', tui: 'Hành trang', nhatky: 'Nhật ký', trang: 'Trang bị' };
let tab: Tab = 'noi';
/** Khung Nơi chốn đang thu nhỏ. */
let thu = false;
/** Ô đang xem ở thẻ Trang bị · Túi đồ (ui/trang_bi.ts): 'v:<vật>', 't:<hồn cốt túi>', 'c:<vị trí>', 'h:<vòng>', 'o:<ô đồ>'. */
let chonTb = '';
/** Cung phụng đang chọn ở mục Cung phụng hộ săn (Thánh Tử). */
let cpChon = '';
let asking = false; // đang hỏi lại vì yêu thú quá sức
let xacNhanChoiLai = false; // đã bấm Chơi lại từ đầu kiếp, chờ bấm lần hai

const SIDE = { chinh: 'chính đạo', trung: 'trung lập', ma: 'ma đạo' };
const elName = (e: string): string => EL_NAME[e as keyof typeof EL_NAME] ?? e;
const DANGER = ['Yên ổn', 'Hơi hiểm', 'Hiểm', 'Rất hiểm', 'Tử địa', 'Tuyệt địa'];
const regionName = (id: string) => world.regionName(id) ?? 'Ngoài biên';

const battle = new BattleView($('battle'), game);
const chat = new ChatBox($<HTMLDialogElement>('chat'), game);
// Seed (hộp tạo nhân vật gieo) là chỗ duy nhất dùng ngẫu nhiên thật: chọn kiếp, không phải luật chơi.
const create = new CreateBox($<HTMLDialogElement>('create'), world, (o) => {
  map.selected = undefined;
  tab = 'noi';
  game.newRun(o);
  panel.scrollTop = 0;
  centreMap(game.run!.place);
});
const map = new MapView($<HTMLCanvasElement>('map'), world, (id) => {
  map.selected = id;
  tab = 'noi';
  thu = false;
  render();
});

/** Thanh trên cùng: mặt, tên, cấp, ngày, tiền, thanh hồn lực / tu vi; nút Nơi chốn (khi đã thu), Nhân vật, Hành trang, Nhật ký. */
function thanhHtml(run: RunState): string {
  const p = run.player, ready = run.dead || HON_SU ? 0 : learnable(game, run).length, tv = HON_SU ? 'Hồn lực' : 'Tu vi';
  const nut = (t: Tab, ten: string, dem = 0) => `<button data-act="tab" data-arg="${t}" aria-pressed="${t === tab || (t === 'tu' && (tab === 'phap' || tab === 'trang'))}">${ten}${dem ? `<span class="dem">${dem}</span>` : ''}</button>`;
  return `<div class="thanh-nv"><span class="nguoi"><i>${matAnimeHtml(hinhTa(p, run.year)) || portraitHtml(p.path, p.gender, p.realm)}</i><span><b>${esc(p.name)}</b> <span class="sub">${p.hs?.than ? `Thần cấp 100, ${esc(p.hs.than.ten)}` : realmName(p.realm, p.stage)}</span>
      <span class="thanh-dong">${ngayThang(run.year).replace('ngày', 'Ngày')}. Tuổi ${Math.floor(age(run))} / ${Number.isFinite(lifespan(p)) ? Math.floor(lifespan(p)) : 'bất tận'}. ${HON_SU ? `Hồn tệ ${tien(p.stones)}` : `${MONEY} ${coin(p.stones)}`}</span>
      <span class="bar" role="img" aria-label="${tv} ${pct(p.progress)}"><i style="width:${p.progress * 100}%"></i></span>
      <span class="sub">${tv} ${pct(p.progress)}${HON_SU ? ` tới cấp kế, ${p.hs?.rings.length ?? 0} hồn hoàn` : ''}. Thương thế ${Math.round(p.injury)}${HON_SU ? '' : `. Tâm ma ${Math.round(p.demon)}`}${p.scar >= 0.5 ? `. Vết tổn ${Math.round(p.scar)}` : ''}</span></span></span>
      ${run.dead ? `<p class="mark">Kiếp này đã hết: ${esc(run.dead.cause)}.</p>` : ''}${game.message ? `<p class="msg" role="status">${esc(game.message)}</p>` : ''}</div>
    <nav class="thanh-nut">${thu ? btn('thu', 'Nơi chốn', false, true) : ''}${nut('tu', 'Nhân vật', ready)}${nut('tui', 'Hành trang')}${nut('nhatky', 'Nhật ký')}</nav>`;
}

/** Hộp lớn: Nhân vật (thẻ Căn cơ, thẻ Trang bị · Túi đồ), Hành trang, Nhật ký. */
function hopHtml(run: RunState): string {
  const nv = tab === 'tu' || tab === 'phap' || tab === 'trang';
  const ten = nv ? 'Nhân vật' : TAB_NAME[tab];
  const the = nv ? `<nav class="hop-the">${(['tu', 'trang'] as const).map((t) => `<button data-act="tab" data-arg="${t}" aria-pressed="${t === tab || (t === 'tu' && tab === 'phap')}">${t === 'tu' ? 'Căn cơ' : 'Trang bị · Túi đồ'}</button>`).join('')}</nav>` : '';
  const ruot = tab === 'trang' ? trangBiHtml(game, run, chonTb, (id) => `<ul>${vatRow(run, id, run.player.bag[id] ?? 0)}</ul>`)
    : nv ? (HON_SU ? hsCultTab(run, world, xacNhanChoiLai) + voHonTab(run) + honCotHtml(run) : cultTab(run) + soHocTab(game, run))
    : tab === 'tui' ? bagTab(run) : logTab(run);
  return `<div class="hop-dau"><h2 id="hopt">${ten}</h2>${btn('tab', '×', false, false, 'noi')}</div>${the}<div class="hop-ruot${tab === 'trang' ? ' rong' : ''}">${ruot}</div>`;
}

// ---------- Nhập hành động bằng chữ (core/lenh.ts) ----------
let lenhKq: string[] = [], lenhBan = false;
function lenhHtml(): string {
  return `<div class="lenh"><input id="lenh" type="text" maxlength="200" autocomplete="off" aria-label="Nhập hành động" placeholder="Gõ việc muốn làm, Enter: Đi đến Nặc Đinh Thành; Tìm Tiểu Vũ và làm quen; Trò chuyện với Tiểu Vũ: …" ${lenhBan ? 'disabled' : ''}>${btn('lenh', lenhBan ? 'Đang hiểu…' : 'Làm', lenhBan)}</div>
    ${lenhKq.length ? `<div class="lenh-kq">${lenhKq.map((l) => `<p>${esc(l)}</p>`).join('')}</div>` : ''}`;
}
async function chayLenh(): Promise<void> {
  const o = document.getElementById('lenh') as HTMLInputElement | null, text = o?.value.trim() ?? '';
  if (!text || !game.run || lenhBan) return;
  // "Trò chuyện với <người>: <lời>": mở hộp trò chuyện (NPC trả lời qua Ollama), có lời thì nói luôn.
  const tc = lenhTroChuyen(game.run, text);
  if (tc) {
    const why = tc.id ? game.troChuyenBlock(tc.id) : `Chưa quen ai tên ${tc.ten}.`;
    if (why) { lenhKq = [why]; render(); return; }
    if (o) o.value = '';
    lenhGo = '';
    lenhKq = [];
    render();
    chat.open(tc.id, tc.loi);
    return;
  }
  let h = hieuLenh(text, game.run, world);
  const kq: string[] = [];
  if (h.khong.length) {
    lenhBan = true;
    const ai = cauHinhGemini() ? 'Gemini' : 'Ollama';
    lenhKq = [`Chưa hiểu hết câu này, đang hỏi ${ai}…`];
    render();
    const viet = await hoiOllama(text, tenGoiY(game.run, world));
    lenhBan = false;
    const h2 = viet?.length && game.run ? hieuLenh(viet.join('. '), game.run, world) : undefined;
    if (h2?.viec.length) { kq.push(`${ai} hiểu thành: ${viet!.join('; ')}`); h = h2; }
  }
  if (!h.viec.length) {
    lenhKq = [`Chưa hiểu: "${text}".`, `Thử gõ: ${MAU.slice(0, 5).join('; ')}.`];
    render();
    return;
  }
  if (h.khong.length) kq.push(`Bỏ qua phần chưa hiểu: ${h.khong.join('; ')}.`);
  kq.push(`Hiểu: ${h.viec.map(taViec).join(' → ')}.`);
  kq.push(...lamViec(game, h.viec));
  lenhKq = kq;
  const now = document.getElementById('lenh') as HTMLInputElement | null;
  if (now) now.value = '';
  lenhGo = '';
  render();
}
/** Giữ chữ đang gõ và con trỏ qua mỗi lần vẽ lại bảng bên phải. */
let lenhGo = '';

/** Một người trong danh sách: mặt nhỏ, tên, dòng phụ. */
const person = (run: RunState, n: NpcState, sub: string, why = ''): string => {
  const path = npcPath(run.seed, n, world);
  return `<span class="nguoi"><i>${matAnimeHtml(hinhNv(n, run.year)) || portraitHtml(path, n.gender, n.realm)}</i><span><b>${esc(n.name)}</b> <span class="sub">${esc(sub)}${HON_SU ? '' : `, ${PATHS[path].name}`}</span>${why ? `<span class="ly">Xin truyền: ${esc(why)}</span>` : ''}</span></span>`;
};

function placeTab(run: RunState): string {
  const id = map.selected && run.map[map.selected] ? map.selected : run.place;
  const p = world.place(id), here = id === run.place, known = run.map[id] === 'den';
  const facs = (world.def.factions ?? []).filter((f) => f.seat === id && !world.diet.has(f.id));
  let s = `${run.dead ? `<section><p>Chuyện của ${esc(run.player.name)} dừng ở đây.</p>${btn('new', 'Bắt đầu kiếp mới', false, true)}</section>` : ''}<section><h2>${badgeSvg(p.kind)} ${esc(p.name)} <span class="sub">${KIND[p.kind]?.name ?? p.kind}, nước ${esc(regionName(p.region))}</span></h2>`;
  if (known) {
    s += `<p>${HON_SU ? 'Hồn lực nơi này' : 'Linh khí'} ×${num(p.qi, 2)}. ${DANGER[p.danger]}.</p>`;
    const bien = bienCoNote(run, id);
    if (bien) s += `<p class="sub">${esc(bien)}</p>`;
    if (p.els && !HON_SU) s += `<p class="sub">Hệ đậm: ${Object.entries(p.els).map(([e, v]) => `${elName(e)} ×${num(v)}`).join(', ')}</p>`;
    for (const f of facs) s += `<p class="sub">${esc(f.name)}: ${HON_SU ? '' : `hệ ${elName(f.el)}, `}${f.kind === 'tong' ? ['', 'tông nhỏ', 'tông vừa', 'đại tông'][f.tier] : ['', 'gia tộc nhỏ', 'gia tộc lớn'][f.tier]}, ${SIDE[f.side]}</p>`;
  } else s += '<p class="sub">Mới nghe nói, chưa từng tới.</p>';
  map.route = [];
  if (!here) {
    const note = farNote(game, id), plan = travelPlan(run, world, id);
    if (note) s += `<p>${esc(note)}</p>`;
    map.route = plan.route?.path ?? [];
    s += plan.block ? `<p class="msg">${esc(plan.block)}</p>` : `<p>${num(plan.route!.len, 0)} dặm, ${plan.route!.path.length - 1} chặng, mất ${years(plan.years)}.</p>`;
    s += btn('go', 'Lên đường', !!plan.block || !!run.dead, true, id) + btn('me', 'Về chỗ đang đứng');
    return `${s}</section>${known ? auctionSection(game, run, id) : ''}`;
  }
  const hunt = game.huntBlock(), hint = hunt ? '' : huntHint(run, world), jobs = run.dead || HON_SU ? '' : homeSection(game);
  // Việc ở thôn cho quyển sách đầu tiên: đứng trước Dò xét.
  if (jobs) s += `</section>${jobs}<section>`;
  const huntName = HON_SU ? 'Săn hồn thú' : 'Săn yêu';
  s += `<p class="sub">Ngươi đang ở đây.</p>${btn('explore', `Dò xét quanh đây (${years(EXPLORE_YEARS)})`, !!run.dead, !HON_SU || !!hunt)}${btn('hunt', `${huntName} (${years(huntYears(run.player.realm))})`, !!hunt || asking, HON_SU && !hunt, '', hunt)}`;
  if (HON_SU && !hunt && game.fitCap()) {
    const why = game.fitBlock();
    s += btn('huntfit', `Tìm con dưới ${coin(game.fitCap()!)} năm (${years(huntYears(run.player.realm) * 3)})`, !!why || asking, !why, '', why);
  }
  if (hunt) s += run.dead ? '' : `<p class="sub">${esc(hunt)}</p>`;
  else if (asking) s += `<p class="msg" role="status">Nơi đây toàn ${esc(hint)}. Thua là dễ mất mạng. Ngươi vẫn muốn săn?</p>${btn('hunt', 'Vẫn săn', false, true, 'chac')}${btn('nohunt', 'Thôi')}`;
  else s += `<p class="${hint.includes('quá sức') ? 'msg mark' : 'sub'}">Săn ở đây: ${esc(hint)}; thua có thể mất mạng.</p>`;
  // Nút làm việc với một người của thế giới hồn sư: quen rồi thì luận bàn, việc riêng với nhân vật truyện, đạo lữ; chưa thì làm quen.
  const nutChat = (n: NpcState): string => (n.known && !run.dead ? btn('chat', 'Trò chuyện', !!game.troChuyenBlock(n.id), false, n.id, game.troChuyenBlock(n.id)) : '');
  const nutHs = (n: NpcState): string => (n.known ? nutChat(n) + btn('spar', 'Luận bàn', !!game.sparBlock(n.id), false, n.id, game.sparBlock(n.id)) + truyenBtns(game, run, n) + daoLuBtns(game, run, n) : btn('meet', 'Làm quen', !!run.dead, false, n.id));
  s += `</section>${HON_SU ? thucTinhSection(game, run) + truyenSection(game, run) + hocVienSection(game, run) + kyTucSection(game, run, nutHs) + cungPhungSection(run, cpChon) + tongSection(game, run) + giaDinhSection(game, run) + chienDoiSection(run) + dauHonSection(game, run) + choSection(game, run) + auctionSection(game, run, id) : shelfSection(game, run) + auctionSection(game, run, id) + sectSection(game, run)}`;
  // Người ở ký túc xá riêng của Thánh Tử hiện ở mục ấy, không lặp lại ở đây (user 2026-12-07).
  const ppl = peopleAt(run, id).filter((n) => !n.kyTuc);
  s += `<section><h2>Người ở đây (${ppl.length})</h2>${ppl.length ? '' : '<p class="sub">Không thấy ai.</p>'}${ppl.some((n) => n.known) ? `<p class="sub">Một lần luận bàn mất ${years(sparYears(run.player.realm))}${HON_SU ? '' : `, xin truyền sách mất ${years(askYears(run.player.realm))}`}.</p>` : ''}<ul>${ppl.slice(0, 30).map((n) => {
    const ask = n.known && !HON_SU ? game.askBookBlock(n.id) : undefined;
    // Thánh Tử: đưa người ở đây về ký túc xá riêng (core/ky_tuc.ts); người đang ở đó thì ghi rõ.
    const kyTuc = HON_SU && n.place === run.place && !duaKyTucBlock(run, n) ? btn('kytuc', 'Đưa về ký túc xá', false, false, n.id) : '';
    return `<li>${person(run, n, `${realmName(n.realm, n.stage)}, ${Math.floor(run.year - n.born)} tuổi${HON_SU ? vhNote(n) + daoLuNote(n) : ''}${n.faction ? `, ${world.factions.get(n.faction)?.name ?? ''}` : ''}${n.known ? `, hảo cảm ${Math.round(n.affinity)}` : ''}`, ask)}<span class="acts doc">${n.known ? nutChat(n) + btn('spar', 'Luận bàn', !!game.sparBlock(n.id), false, n.id, game.sparBlock(n.id)) + (HON_SU ? truyenBtns(game, run, n) + daoLuBtns(game, run, n) : btn('ask', 'Xin truyền', !!ask, !ask, n.id, ask)) : btn('meet', 'Làm quen', !!run.dead, false, n.id)}${kyTuc}</span></li>`;
  }).join('')}</ul></section>`;
  const near = world.next(id).sort((a, b) => a.road.len - b.road.len);
  s += `<section><h2>Đường đi</h2><ul>${near.map(({ id: to, road }) =>
    `<li><span class="place">${badgeSvg(world.place(to).kind, 22)}<span>${esc(world.place(to).name)} <span class="sub">${road.len} dặm${road.boat ? ', đi thuyền' : ''}${road.minRealm ? `, cần ${REALMS[road.minRealm].n}` : ''}</span></span></span>${btn('pick', 'Xem', false, false, to)}</li>`).join('')}</ul></section>`;
  const friends = Object.values(run.npcs).filter((n) => n.known && n.place !== id || n.known?.dead);
  if (friends.length) s += `<section><h2>Người quen</h2><ul>${friends.map((n) =>
    `<li><span><b>${esc(n.name)}</b> <span class="sub">${n.known!.dead ? 'đã mất' : `${realmName(n.known!.realm, n.known!.stage)}, ${esc(world.place(n.known!.place).name)}`} (tin năm ${Math.floor(n.known!.year)})</span></span></li>`).join('')}</ul></section>`;
  return s;
}

function cultTab(run: RunState): string {
  const p = run.player, plan = breakPlan(run), dead = !!run.dead, peak = atPeak(run), way = wayOf(p);
  return `<section><h2>Tốc độ tu luyện ×${num(speed(run, world), 2)}</h2>
    <p class="sub">${speedSources(run, world).map((s) => `${esc(s.label)} ×${num(s.mult, 2)}`).join(', ')}</p>
    <p class="sub">Căn cốt ${p.stats.can}, ngộ tính ${p.stats.ngo}, thần thức ${p.stats.than}, khí vận ${p.stats.khi}</p>
    ${tamPower(p).book ? '' : `<p class="msg">Chưa có tâm pháp nên tu rất chậm. ${btn('tab', learnable(game, run).length ? 'Học sách' : 'Tìm sách ở đâu', false, true, 'phap')}</p>`}
    ${btn('cult', 'Bế quan 1 năm', peak || dead, !peak, '1')}${btn('cult', 'Bế quan 10 năm', peak || dead, false, '10')}${btn('rest', 'Tĩnh dưỡng 1 năm', dead, false, '1')}${btn('rest', 'Tĩnh dưỡng 10 năm', dead, false, '10')}${p.injury >= 0.5 ? `<p class="sub">Thương thế ${Math.round(p.injury)}: tĩnh dưỡng ${years(healYears(p))} thì lành, làm việc khác thì mất ${years(p.injury / 2)}.</p>` : ''}</section>
  <section><h2>Đột phá</h2><table>${plan.sources.map((s) => `<tr><td>${esc(s.label)}</td><td>${s.add >= 0 ? '+' : ''}${pct(s.add)}</td></tr>`).join('')}
    <tr class="mark"><td>Tỉ lệ</td><td>${plan.sources.length ? pct(plan.chance) : '-'}</td></tr></table>
    <p class="sub">${esc(plan.block ?? `Thất bại: thương thế +${plan.failInjury}, tâm ma +6${plan.failScar > 0 ? `, vết tổn +${Math.round(plan.failScar)}` : ''}.`)}</p>
    ${p.scar >= 0.5 ? `<p class="sub">Vết tổn ${Math.round(p.scar)} trừ vào tỉ lệ. Tĩnh dưỡng ${years(scarYears(run))} thì lành.</p>` : ''}${btn('break', 'Xung kích', dead || !!plan.block, true)}</section>
  <section><h2>Thân thế</h2><p>${esc(originName(p.origin))}. Linh căn ${EL_NAME[p.el]} ${rootName(p.root)} ${elSvg(p.el, 18)}</p><p>${way ? `${waySvg(way)} <b>${PATHS[way].name}</b>. <span class="sub">${esc(PATHS[way].about)}</span>` : '<span class="sub">Chưa thành lối tu nào.</span>'}</p>${btn('tab', 'Xem công pháp', false, false, 'phap')}</section>
  <section>${btn('new', 'Bắt đầu kiếp mới')}</section>`;
}

/** Một dòng vật phẩm có nút (Đeo / Tháo, Dùng, Luyện hóa, Xem, Bán): ở Hành trang và khung xem của thẻ Trang bị · Túi đồ. */
function vatRow(run: RunState, id: string, n: number): string {
  const p = run.player, market = MARKETS.includes(world.place(run.place).kind);
  {
    const i = game.items.get(id), b = BOOKS[id];
    if (!i) return '';
    const sell = game.sellBlock(id), off = run.dead ? 'Kiếp này đã hết.' : sell, state = b ? (inUse(p, id) ? 'đang vận hành' : p.books[id] !== undefined ? 'đã học' : 'chưa học') : '';
    // Hồn sư: trang bị có nút đeo / tháo; đang đeo thì ghi rõ.
    const mac = !!i.trang && dangMac(p, id), macOff = i.trang && !mac ? game.macBlock(id) : undefined;
    const wear = i.trang ? (mac ? btn('thao', 'Tháo', !!run.dead || !!run.battle, false, id) : btn('mac', 'Đeo', !!macOff, true, id, macOff)) : '';
    const tag = state || (mac ? 'đang đeo' : '');
    return `<li class="vat">${itemSvg(id, 42)}<span><b>${esc(i.name)}</b>${n > 1 ? ` ×${n}` : ''}${tag ? ` <span class="an">${tag}</span>` : ''}<br><span class="sub">${esc(i.about)}</span>${market && sell && sell !== 'Sách đang vận hành.' ? `<span class="ly">${esc(sell)}</span>` : ''}</span><span class="acts doc">${wear}${i.use || i.flag ? btn('use', 'Dùng', !!run.dead, true, id) : i.tienThao && !i.fight ? btn('use', 'Ăn', !!run.dead || !!run.battle, true, id) : i.tinhGiao !== undefined ? luyenBtns(run, id, n) : ''}${b ? btn('book', 'Xem', false, false, id) : ''}${market ? btn('sell', `Bán ${HON_SU ? tien(game.price(id)) : coin(game.price(id))}`, !!off, false, id, off) : ''}</span></li>`;
  }
}

function bagTab(run: RunState): string {
  const p = run.player, bag = Object.entries(p.bag).filter(([, n]) => n > 0), market = MARKETS.includes(world.place(run.place).kind);
  const cotTui = HON_SU ? p.hs?.cotTui ?? [] : [], cot = p.hs?.cot ?? [];
  const cotHtml = cotTui.length ? `<section><h2>Hồn cốt (${cotTui.length})</h2><ul>${cotTui.map((c, i) => {
    const old = cot[c.vi], why = run.dead ? 'Kiếp này đã hết.' : run.active || run.battle ? 'Đang có việc dở.' : old?.than ? `${VI_TRI[c.vi]} đã hóa thần trang, không thay được.` : '';
    return `<li><span><b>${esc(boneName(c))}</b><br><span class="sub">${VI_TRI[c.vi]}: tăng ${VI_TAC_DUNG[c.vi]}. Dung hợp mất ${years(fuseYears(c.nam))}${old ? `, khối cũ sẽ vỡ` : ''}.</span></span><span class="acts doc">${btn('fuse', 'Dung hợp', !!why, !why, String(i), why)}</span></li>`;
  }).join('')}</ul></section>` : '';
  const row = ([id, n]: [string, number]): string => vatRow(run, id, n);
  const group = (kind: string, name: string): string => {
    const kinds = kind.split(' '), list = bag.filter(([id]) => kinds.includes(game.items.get(id)?.kind ?? 'lieu'));
    return list.length ? `<section><h2>${name} (${list.reduce((a, [, n]) => a + n, 0)})</h2><ul>${list.map(row).join('')}</ul></section>` : '';
  };
  const groups = HON_SU
    ? cotHtml + group('vu_khi giap hdk', 'Trang bị') + group('thuoc', 'Thuốc') + group('tinh_giao', 'Tinh giao') + group('am_khi', 'Ám khí') + group('vat_lieu', 'Vật liệu hồn thú') + group('duoc lieu sach', 'Khác')
    : group('sach', 'Sách') + group('duoc', 'Đan dược, bùa') + group('lieu', 'Nguyên liệu');
  return `${bag.length || cotTui.length ? '' : '<section><h2>Hành trang</h2><p class="sub">Chưa có gì.</p></section>'}${groups}${market || !bag.length ? '' : `<section><p class="sub">${HON_SU ? 'Tới trấn, thành, kinh đô hoặc Hồn Sư Thị thì bán được.' : 'Tới trấn, thành, kinh đô hoặc phường thị thì bán được; sách chỉ bán ở thành, kinh đô, phường thị.'}</p></section>`}${HON_SU ? baoKhoSection(run) : ''}`;
}

/** Nút luyện hóa tinh giao: một viên, mười viên, hết (nhãn ghi tổng thời gian, nhiều viên mất nhiều năm). */
/** Luyện hóa tinh giao: mỗi lần một ngày (core/the_chat.ts LUYEN_NGAY), bao nhiêu viên cũng vậy. */
function luyenBtns(run: RunState, id: string, n: number): string {
  const off = !!run.dead || !!run.battle || !!run.active;
  return btn('luyen', 'Luyện hóa 1 viên', off, true, `${id}|1`)
    + (n > 10 ? btn('luyen', '10 viên', off, false, `${id}|10`) : '')
    + (n > 1 ? btn('luyen', `Hết ${n} viên`, off, false, `${id}|${n}`) : '');
}

/** Bảo khố gia tộc (core/the_chat.ts): đích hệ, chi thứ đại gia tộc nhờ người điều động từ bất kỳ đâu, gia tộc trả trong hạn mức tháng. */
function baoKhoSection(run: RunState): string {
  const k = game.baoKho();
  if (!k) return '';
  // Lấy hết: dùng hết số gia tộc còn chi được (đã cộng dồn các tháng trước) cho món này.
  const rows = k.hang.map((h) => {
    const het = Math.floor(k.con / h.gia + 1e-9);
    return `<li><span>${esc(h.item.name)} <span class="sub">${tien(h.gia)}</span></span><span class="acts doc">${btn('baokho', 'Lấy 1', !!h.block, false, `${h.item.id}|1`)}${het > 10 ? btn('baokho', 'Lấy 10', !!h.block, false, `${h.item.id}|10`) : ''}${het > 1 ? btn('baokho', `Lấy hết (${het.toLocaleString('vi-VN')})`, !!h.block, false, `${h.item.id}|${het}`) : ''}</span></li>`;
  }).join('');
  return `<section><details><summary><b>Bảo khố ${esc(k.ten)}</b> <span class="sub">gia tộc còn chi được ${esc(tien(k.con))}</span></summary>
    <p class="sub">Nhờ người trong tộc điều động, ở đâu cũng được. Không giới hạn số món, gia tộc trả; mỗi tháng gia tộc cấp ${k.han} kim (đích hệ 500, chi thứ 200), tháng nào chi không hết thì dồn sang tháng sau.${run.dead ? '' : ` Căn cốt ${run.player.stats.can}: tinh giao luyện hóa thì căn cốt tăng, chịu được hồn hoàn niên hạn cao hơn.`}</p><ul>${rows}</ul></details></section>`;
}

const STAT_LABEL = { can: 'căn cốt', ngo: 'ngộ tính', than: 'thần thức', khi: 'khí vận', luc: 'thực lực' };
const statLabel = (s: keyof typeof STAT_LABEL): string => (s === 'than' && HON_SU ?'tinh thần lực' : STAT_LABEL[s]);
/** Khung chuyện đang gặp, hoặc kết quả vừa xong. */
function eventBox(run: RunState): string {
  const act = run.active, def = act && game.events.get(act.id);
  if (run.vong && !act) return ringBox(game, run);
  if (run.thuTen && !act) return namedBox(run);
  if (run.cuopCot && !act) return cuopBox(game, run);
  if (act && def) {
    const ctx = { run, world };
    return `<h2 id="evt">${esc(fill(ctx, def.title, act))}</h2><p>${esc(fill(ctx, def.text, act))}</p>${game.message ? `<p class="msg" role="status">${esc(game.message)}</p>` : ''}<div class="choices">${def.choices.map((c, i) => {
      const why = choiceBlock(run, c, world), worst = worstInjury(run, c);
      const tags = [
        ...(c.effects ?? []).flatMap((e) => (e.do === 'pay' && e.add < 0 ? [`tốn ${soTien(-e.add * game.unit())}`] : e.do === 'item' && e.add < 0 ? [`tốn ${-e.add} ${game.eventItemName(e.id).toLowerCase()}`] : [])),
        ...(c.fight ? [fightPreview(run, c, world)] : c.check ? [`${statLabel(c.check.stat)}:${chanceLabel(run, checkChance(run, c.check, world))}`] : []),
        ...(c.fight ? (c.foe?.spare ? [] : ['thua có thể mất mạng']) : run.player.injury + worst >= 100 ? ['có thể mất mạng'] : worst >= 15 ? ['dễ bị thương nặng'] : []),
      ];
      return `<button data-act="choose" data-arg="${i}" ${why ? 'disabled' : ''}><span>${esc(fill(ctx, c.text, act))}</span>${tags.length || why ? `<span class="sub">${esc(why ?? tags.join(', '))}</span>` : ''}</button>`;
    }).join('')}</div>`;
  }
  const o = game.outcome;
  if (!o) return '';
  const items = o.items.filter(([, n]) => n < 0).map(([id, n]) => `${game.items.get(id)?.name ?? id} ${n}`), got = o.items.filter(([, n]) => n > 0);
  return `<h2 id="evt">${esc(o.title)}</h2>${o.result ? `<p class="${o.result === 'success' ? 'good' : 'bad'}">${{ success: 'Thành', partial: 'Được, nhưng phải trả giá', failure: 'Không thành' }[o.result]}</p>` : ''}
    ${o.text.map((t) => `<p>${esc(t)}</p>`).join('')}${o.changes.length || items.length ? `<p class="sub">${esc([...o.changes, ...items].join(', '))}</p>` : ''}${got.length ? `<ul class="duoc">${got.map(([id, n]) => `<li>${itemSvg(id, 40)}<span>${esc(game.items.get(id)?.name ?? id)} +${n}</span>${BOOKS[id] && !run.dead && run.player.bag[id] > 0 && run.player.books[id] === undefined ? readBtn(game, id) : ''}</li>`).join('')}</ul>` : ''}${run.dead ? `<p class="mark">Kiếp này đã hết: ${esc(run.dead.cause)}.</p>` : ''}<div class="choices">${o.open === 'phap' ? btn('tab', 'Xem công pháp', false, false, 'phap') : ''}${btn('ok', 'Tiếp tục', false, true)}</div>`;
}

const logTab = (run: RunState) => `<section><h2>Nhật ký</h2><div class="log">${[...run.log].reverse().slice(0, 120)
  .map((l) => `<p class="${l.tone ?? ''}">Năm ${Math.floor(l.year)}: ${esc(l.text)}</p>`).join('')}</div></section>`;

function render(): void {
  const { run } = game;
  if (!run) {
    battle.render();
    $('thanh').innerHTML = '';
    $('lenhbox').innerHTML = '';
    panel.hidden = false;
    panel.innerHTML = `<section><h1>TienLo 2</h1><p class="sub">${world.places.size} địa điểm, ${world.factions.size} thế lực.</p>${btn('new', 'Bắt đầu kiếp mới', false, true)}${game.message ? `<p class="msg">${esc(game.message)}</p>` : ''}</section>`;
    return;
  }
  const top = panel.scrollTop, hopTop = $('hop').scrollTop;
  const cu = document.getElementById('lenh') as HTMLInputElement | null, dangGo = !!cu && document.activeElement === cu, cho = cu?.selectionStart ?? null;
  if (cu) lenhGo = cu.value;
  // Ô chọn võ hồn đang gõ dở (lễ thức tỉnh): vẽ lại vẫn giữ chữ và gợi ý.
  const oCu = document.activeElement instanceof HTMLInputElement && document.activeElement.classList.contains('goi-y-o') ? document.activeElement : null;
  const goDo = oCu ? { id: oCu.id, go: oCu.value } : null;
  // Bố cục (user 2026-12-07): bản đồ toàn màn hình; thanh trên cùng (nhân vật, nút Nhân vật, Hành trang, Nhật ký); khung Nơi chốn
  // mở sẵn, thu nhỏ được; ô gõ lệnh nổi ở đáy; các thẻ khác mở trong hộp lớn.
  $('thanh').innerHTML = thanhHtml(run);
  $('lenhbox').innerHTML = run.dead ? '' : lenhHtml();
  document.querySelector('main')!.classList.toggle('mo', !thu);
  panel.hidden = thu;
  panel.innerHTML = thu ? '' : `<div class="noi-dau"><h2>Nơi chốn</h2>${btn('thu', 'Thu nhỏ')}</div>${placeTab(run)}`;
  panel.scrollTop = top;
  const moi = document.getElementById('lenh') as HTMLInputElement | null;
  if (moi) {
    moi.value = lenhGo;
    if (dangGo && !moi.disabled) { moi.focus({ preventScroll: true }); if (cho !== null) moi.setSelectionRange(cho, cho); }
  }
  const oMoi = goDo ? document.getElementById(goDo.id) as HTMLInputElement | null : null;
  if (oMoi && goDo && !oMoi.disabled) { oMoi.value = goDo.go; oMoi.focus({ preventScroll: true }); moGoiY(oMoi); }
  // ?xem=toan: chỉ để duyệt bản đồ, bản đồ vẽ như đã tới mọi nơi; kiếp thật không đổi.
  map.show(XEM_TOAN ? { ...run, map: Object.fromEntries(world.def.places.map((p) => [p.id, 'den'])) } as RunState : run);
  battle.render();
  // Đang giao chiến thì màn trận che hết; chuyện kể sau khi trận đóng.
  const bidding = !!run.auction && !run.battle;
  // Hộp Nhân vật / Hành trang / Nhật ký: đóng khi vào trận, đấu giá (màn ấy phải ở trên cùng).
  show($('hop'), tab === 'noi' || run.battle || bidding ? '' : hopHtml(run));
  if (tab !== 'noi') $('hop').scrollTop = hopTop;
  show($('event'), run.battle || bidding ? '' : eventBox(run));
  show($('auction'), bidding ? auctionHtml(game, run) : '');
  if (bidding) { const l = document.querySelector('.dg-loi'); if (l) l.scrollTop = l.scrollHeight; }
}
/** Ô chọn võ hồn (lễ thức tỉnh): mở danh sách gợi ý theo chữ đang gõ; chữ vẫn là tên đang chọn thì gợi ý từ phẩm cao xuống. */
function moGoiY(o: HTMLInputElement): void {
  const ds = o.parentElement?.querySelector<HTMLUListElement>('.goi-y-ds');
  if (!ds) return;
  ds.innerHTML = goiYVoHon(game, o.dataset.o === 'song' ? 'song' : 'chon', o.value === o.dataset.ten ? '' : o.value);
  ds.hidden = !ds.innerHTML;
}
/** Đóng gợi ý; bỏ chữ gõ dở, ô trở lại tên võ hồn đang chọn. */
function dongGoiY(giu?: Element | null): void {
  for (const g of document.querySelectorAll('.goi-y')) {
    if (giu && g.contains(giu)) continue;
    const ds = g.querySelector<HTMLUListElement>('.goi-y-ds'), o = g.querySelector<HTMLInputElement>('.goi-y-o');
    if (ds) ds.hidden = true;
    if (o && document.activeElement !== o) o.value = o.dataset.ten ?? '';
  }
}
/** Canh bản đồ: nơi nằm giữa phần không bị khung Nơi chốn che (bên phải trên máy tính, bên dưới trên điện thoại; cỡ như style.css). */
function centreMap(id: string): void {
  const mo = !thu && !!game.run, dt = matchMedia("(max-width: 820px)").matches;
  map.che = { phai: mo && !dt ? 448 : 0, duoi: mo && dt ? Math.round(innerHeight * 0.52) : 0 };
  map.centre(id);
}
function show(box: HTMLDialogElement, html: string): void {
  if (html) {
    const keep = box.open && box.contains(document.activeElement) ? (document.activeElement as HTMLElement).dataset : undefined;
    box.innerHTML = html;
    if (!box.open) box.showModal();
    box.scrollTop = 0;
    if (keep?.act) box.querySelector<HTMLElement>(`[data-act="${keep.act}"][data-arg="${keep.arg ?? ''}"]`)?.focus({ preventScroll: true });
  } else if (box.open) box.close();
}
/** Mở thẻ Công pháp và đưa một quyển vào tầm mắt. */
function showBook(id: string): void {
  if (tab !== 'phap') { tab = 'phap'; render(); }
  const li = $('hop').querySelector<HTMLElement>(`li[data-book="${id}"]`);
  li?.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  li?.classList.add('roi');
}

$('legend').innerHTML = `<summary>Chú giải</summary><ul>${Object.keys(KIND).map((k) => `<li>${badgeSvg(k, 24)}${KIND[k].name}</li>`).join('')}</ul><p>Viền ấn: độ hiểm</p><ul>${RING.map((c, i) => `<li><i style="background:${c}"></i>${DANGER[i]}</li>`).join('')}</ul><p>Ấn nền kem: mới nghe nói, chưa tới.</p>`;

/** Trận xem thử: Đường Tam (giai đoạn theo mã bộ hình) đi săn ở Liệp Hồn Sâm Lâm. Cấp và hồn hoàn theo giai đoạn. */
function thuTran(hinh: string): void {
  if (!HINH_HS[hinh]) { game.message = `Không có bộ hình ${hinh}.`; return; }
  const san = world.def.places.find((p) => vungOf(p, world) === 'liep_hon');
  const ring = (loai: string, ten: string, nam: number, huong: Huong): Ring => ({ loai, ten, nam, huong });
  const GD: Record<string, { cap: number; rings: Ring[] }> = {
    g1: { cap: 9, rings: [] },
    g2: { cap: 25, rings: [ring('man_da_la_xa', 'Mạn Đà La Xà', 423, 'khong_che'), ring('quy_dang', 'Quỷ Đằng', 700, 'doc')] },
    g3: { cap: 45, rings: [ring('man_da_la_xa', 'Mạn Đà La Xà', 423, 'khong_che'), ring('quy_dang', 'Quỷ Đằng', 700, 'doc'), ring('nhan_dien_ma_chu', 'Nhân Diện Ma Chu', 2000, 'khong_che'), ring('dia_huyet_ma_chu', 'Địa Huyệt Ma Chu', 10000, 'khong_che')] },
  };
  const gd = { ...(GD[hinh.slice(-2)] ?? GD.g3) };
  // &vong=N&huong=khong_che: thay dãy hồn hoàn bằng N vòng cùng hướng (xem các bậc, các hình thái võ hồn).
  const nVong = Number(QS.get('vong') ?? ''), huong = (QS.get('huong') ?? '') as Huong;
  if (nVong >= 1 && nVong <= 9) {
    const NAM = [400, 700, 2000, 10000, 20000, 50000, 100000, 120000, 150000];
    gd.rings = NAM.slice(0, nVong).map((nam, i) => ring('thu_tran', `Vòng ${i + 1}`, nam, huong || gd.rings[i]?.huong || 'khong_che'));
    gd.cap = Math.max(gd.cap, nVong * 10 + 5);
  } else if (huong) gd.rings = gd.rings.map((r) => ({ ...r, huong }));
  game.newRun({ seed: `thu_tran:${hinh}`, name: 'Đường Tam', gender: 'nam' }, (run) => {
    Object.assign(run.player, hsPos(gd.cap), { hinh });
    if (run.player.hs) Object.assign(run.player.hs, { vh: 'lam_ngan_thao', vh2: undefined, rings: gd.rings, rings2: undefined });
    if (san) { run.place = san.id; discover(run, world, san.id); }
  });
  game.hunt();
}

const acts: Record<string, (arg: string) => void> = {
  new: () => {
    create.open(!!game.run && !game.run.dead);
  },
  tab: (t) => { if (t !== tab) $('hop').scrollTop = 0; tab = t as Tab; game.outcome = undefined; render(); },
  // Thu nhỏ / mở lại khung Nơi chốn.
  thu: () => { thu = !thu; render(); },
  // Thẻ Trang bị · Túi đồ: chọn ô để xem.
  chon: (k) => { chonTb = k; render(); },
  book: (id) => { if (game.outcome) { game.outcome = undefined; tab = 'phap'; render(); } showBook(id); },
  learn: (id) => { if (game.learn(id)) showBook(id); },
  equip: (id) => void game.equip(id),
  unequip: (id) => void game.unequip(id),
  homejob: (id) => void game.homeJob(id),
  buybook: (id) => void game.buyBook(id),
  takebook: (id) => void game.takeBook(id),
  exam: () => void game.takeExam(),
  leave: (sure) => { leaving.on = !sure; if (sure) game.leaveSect(); else render(); },
  stay: () => render(),
  sectjob: (id) => void game.sectJob(id as SectJobId),
  ask: (id) => void game.askBook(id),
  bidenter: () => void game.auctionEnter(),
  bid: (n) => void game.auction({ do: 'tra', steps: Number(n) }),
  bidpass: () => void game.auction({ do: 'bo' }),
  bidleave: () => void game.auction({ do: 've' }),
  cult: (y) => void game.cultivate(Number(y)),
  rest: (y) => void game.rest(Number(y)),
  break: () => void game.breakthrough(),
  explore: () => void game.explore(),
  choose: (i) => void game.choose(Number(i)),
  ok: () => { game.outcome = undefined; render(); },
  absorb: (day) => void game.absorb(day !== '', day === '2' ? 2 : 1),
  tenthu: (fight) => void game.meetNamed(fight === '1'),
  fuse: (i) => {
    const vi = game.run?.player.hs?.cotTui?.[Number(i)]?.vi;
    if (game.fuseBone(Number(i)) && chonTb === `t:${i}` && vi !== undefined) { chonTb = `c:${vi}`; render(); }
  },
  tach: (vi) => {
    if (game.detachBone(Number(vi)) && chonTb === `c:${vi}`) {
      const n = game.run?.player.hs?.cotTui?.length ?? 0;
      chonTb = n ? `t:${n - 1}` : '';
      render();
    }
  },
  cuop: (i) => void game.robBone(i === '' ? undefined : Number(i)),
  dan: () => void game.condense(),
  lenh: () => void chayLenh(),
  thangoi: (t) => { ($('than_ten') as HTMLInputElement).value = t; },
  thancach: () => void game.ngungThanCach(($('than_ten') as HTMLInputElement).value, ($('than_thao') as HTMLSelectElement | null)?.value || undefined),
  use: (id) => void game.useItem(id),
  luyen: (arg) => { const [id, so] = arg.split('|'); void game.useItem(id, Number(so) || 1); },
  sell: (id) => void game.sell(id),
  meet: (id) => void game.visit(id),
  hunt: (sure) => {
    asking = !sure && !game.huntBlock() && huntHint(game.run!, world).endsWith(', quá sức');
    if (asking) render(); else game.hunt();
  },
  nohunt: () => render(),
  huntfit: () => void game.hunt(true),
  hvvao: (cong) => void game.nhapHoc(cong === 'cong'),
  baokho: (arg) => { const [id, so] = arg.split('|'); void game.layBaoKho(id, Number(so) || 1); },
  kytuc: (id) => void game.duaKyTuc(id),
  doihinh: (bo) => void game.doiHinh(bo),
  chat: (id) => chat.open(id),
  roikytuc: (id) => void game.roiKyTuc(id),
  thuctinh: (arg) => void game.thucTinhViec(arg.startsWith('chon:') ? { chon: arg.slice(5) } : arg.startsWith('song:') ? { song: arg.slice(5) } : arg === 'doi' || arg === 'nhan' || arg === 'bo_song' ? arg : 'xem'),
  choilai: () => { xacNhanChoiLai = true; render(); },
  choilaithoi: () => { xacNhanChoiLai = false; render(); },
  choilaiok: () => { xacNhanChoiLai = false; game.choiLai(); },
  dihoc: (cach) => void game.diHoc(cach === 'phi' ? 'phi' : cach === 'khong' ? 'khong' : 'cong'),
  hvthoi: () => void game.thoiHoc(),
  thaysan: () => {
    const [loai, huong] = ($('thay_loai') as HTMLSelectElement).value.split('|');
    void game.thaySan(loai, Number(($('thay_nam') as HTMLInputElement).value), huong as Huong);
  },
  // Thánh Tử: chọn cung phụng, rồi nhờ vị ấy hộ săn (ky_tuc.ts, san.ts nhoSan 'cung_phung').
  cpchon: (id) => { cpChon = id; render(); },
  cpsan: () => {
    const [loai, huong] = ($('cp_loai') as HTMLSelectElement).value.split('|');
    void game.nhoSan('cung_phung', loai, Number(($('cp_nam') as HTMLInputElement).value), huong as Huong, cpChon || undefined);
  },
  tonghosan: () => {
    const [loai, huong] = ($('tl_loai') as HTMLSelectElement).value.split('|');
    void game.nhoHoSan(loai, Number(($('tl_nam') as HTMLInputElement).value), huong as Huong);
  },
  tongvao: () => void game.giaNhap(),
  tongroi: () => void game.roiTong(),
  tongthang: () => void game.thangBac(),
  tongviec: (id) => void game.lamViec(id as ViecId),
  tongdoi: (id) => void game.doiCong(id),
  daitai: () => void game.daiTai(),
  xemmoc: (id) => void game.xemMoc(id),
  giaidoc: (id) => void game.giaiDoc(id),
  tuongtu: (id) => void game.tangTuongTu(id),
  vaotq: (id) => void game.vaoThatQuai(id || undefined),
  tulap: () => void game.tuLapDoi(),
  haithan: () => void game.nhanHaiThan(),
  haitt: (id) => void game.haiTienThao(id),
  ketdl: (id) => void game.ketDaoLu(id),
  dicung: (id) => void game.doiDiCung(id),
  tangqua: (id) => void game.tangQua(id),
  cautu: (id) => void game.cauTu(id),
  huyettri: () => void game.nemHuyetTri(),
  phuckich: () => void game.phucKich(),
  khao: () => void game.thuKhao(),
  songthan: () => void game.songThan(),
  lasat: (id) => void game.laSat(id as LaSatViec),
  hoasat: () => void game.haiHoaSat(),
  detu: (id) => void game.nhanMoiDeTu(id === '1'),
  bbdsan: () => {
    const [loai, huong] = ($('bbd_loai') as HTMLSelectElement).value.split('|');
    void game.deTuSan(loai, Number(($('bbd_nam') as HTMLInputElement).value), huong as Huong);
  },
  hogia: () => void game.hoGia(),
  angan: (id) => void game.aNgan(id as ANganViec),
  vongcho: () => void game.layVongCho(),
  hiente: (id) => void game.hienTe(id),
  mua: (id) => void game.mua(id),
  muacot: (i) => void game.muaCot(Number(i)),
  bancot: (i) => void game.banCot(Number(i)),
  dhdangky: () => void game.dangKyDauHon(($('dh_ten') as HTMLInputElement).value),
  dhdai: () => void game.lenDai(Number(($('dh_cuoc') as HTMLInputElement).value) || 0, ($('dh_ban') as HTMLSelectElement | null)?.value || undefined),
  moidoi: (id) => void game.moiVaoDoi(id),
  thach: (id) => void game.khieuChien(id, Number(($('dh_cuoc') as HTMLInputElement | null)?.value) || 0),
  roidoi: (id) => void game.choRoiDoi(id),
  mac: (id) => void game.mac(id),
  thao: (id) => void game.thao(id),
  spar: (id) => void game.spar(id),
  pick: (id) => { map.selected = id; tab = 'noi'; thu = false; panel.scrollTop = 0; centreMap(id); render(); },
  me: () => { map.selected = undefined; centreMap(game.run!.place); render(); },
  go: (id) => { if (game.travel(id)) { map.selected = undefined; centreMap(game.run!.place); render(); } },
  zoomin: () => map.zoomBy(1.5),
  zoomout: () => map.zoomBy(1 / 1.5),
};
// Ô nhập hành động: Enter là làm.
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && (e.target as HTMLElement).id === 'lenh' && !e.isComposing) { e.preventDefault(); void chayLenh(); }
});
// Ô chọn võ hồn: vào ô thì bôi đen tên để gõ đè và mở gợi ý; gõ thì lọc; mũi tên lên xuống, Enter chọn, Esc đóng.
const laOGoiY = (x: EventTarget | null): x is HTMLInputElement => x instanceof HTMLInputElement && x.classList.contains('goi-y-o');
document.addEventListener('focusin', (e) => { if (laOGoiY(e.target)) { e.target.select(); moGoiY(e.target); } dongGoiY(e.target as Element); });
document.addEventListener('input', (e) => { if (laOGoiY(e.target)) moGoiY(e.target); });
// Khung hộ săn (ui/hoc_vien.ts hoSanForm): đổi loài thì ô niên hạn theo khoảng của loài ấy (mặc định mức an toàn, không vượt khoảng);
// hồn thú có tên thì niên hạn cố định, khóa ô.
document.addEventListener('change', (e) => {
  const sel = e.target as HTMLSelectElement;
  if (!sel.classList?.contains('ho-san-loai')) return;
  const o = sel.selectedOptions[0], nam = document.getElementById(sel.id.replace(/_loai$/, '_nam')) as HTMLInputElement | null;
  if (!o || !nam) return;
  const lo = Number(o.dataset.min), hi = Number(o.dataset.max);
  nam.min = String(lo);
  nam.max = String(hi);
  nam.value = String(Math.max(lo, Math.min(hi, Number(nam.dataset.an) || hi)));
  nam.disabled = sel.value.startsWith('ten:');
});
document.addEventListener('keydown', (e) => {
  if (!laOGoiY(e.target)) return;
  const o = e.target, nut = [...(o.parentElement?.querySelectorAll<HTMLButtonElement>('.goi-y-ds button') ?? [])], i = nut.findIndex((b) => b.classList.contains('on'));
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    if (!nut.length) return;
    const k = (i + (e.key === 'ArrowDown' ? 1 : -1) + nut.length) % nut.length;
    nut.forEach((b, j) => b.classList.toggle('on', j === k));
    nut[k].scrollIntoView({ block: 'nearest' });
  } else if (e.key === 'Enter' && !e.isComposing) {
    e.preventDefault();
    const b = nut[Math.max(0, i)];
    if (b) { o.blur(); b.click(); }
  }
  else if (e.key === 'Escape') { o.value = o.dataset.ten ?? ''; o.blur(); dongGoiY(); }
});
document.addEventListener('pointerdown', (e) => { dongGoiY(e.target as Element); if (laOGoiY(e.target) && !e.target.disabled) moGoiY(e.target); });
document.addEventListener('click', (e) => {
  const b =(e.target as HTMLElement).closest<HTMLButtonElement>('button[data-act]');
  if (!b || b.disabled) return;
  // Bấm gợi ý / nút trong ô chọn võ hồn: rời ô trước (Safari không chuyển focus sang nút), vẽ lại không giữ chữ gõ dở.
  if (b.closest('.goi-y') && laOGoiY(document.activeElement)) document.activeElement.blur();
  asking = false;
  leaving.on = false;
  acts[b.dataset.act!]?.(b.dataset.arg ?? '');
});
// Phải chọn mới đi tiếp; xong rồi thì Esc là Tiếp tục. Trình duyệt vẫn cho Esc lần hai đóng hộp, nên đóng mà còn chuyện thì mở lại.
$('event').addEventListener('cancel', (e) => { e.preventDefault(); if (!game.run?.active) acts.ok(''); });
$('event').addEventListener('close', () => { if (game.run?.active) render(); else if (game.outcome) acts.ok(''); });
// Phiên đấu giá chỉ rời bằng nút Ra về.
// Hộp Nhân vật / Hành trang / Nhật ký: Esc hoặc bấm ra ngoài hộp thì đóng.
$('hop').addEventListener('cancel', (e) => { e.preventDefault(); tab = 'noi'; render(); });
$('hop').addEventListener('click', (e) => {
  const r = $('hop').getBoundingClientRect();
  if (e.target === $('hop') && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) { tab = 'noi'; render(); }
});
$('auction').addEventListener('cancel', (e) => e.preventDefault());
$('auction').addEventListener('close', () => { if (game.run?.auction) render(); });
// Nhóm sách đang mở trong Tàng Kinh Các: nhớ qua các lần vẽ lại.
panel.addEventListener('toggle', (e) => {
  const d = e.target as HTMLDetailsElement, k = d.dataset?.nhom;
  if (k) openGroups[d.open ? 'add' : 'delete'](k);
}, true);
window.addEventListener('storage', (e) => { if (e.key === KEY) game.lock(); });
game.subscribe(render);
if (THU_TRAN) thuTran(THU_TRAN);
render();
if (game.run) centreMap(game.run.place);
if (TAO) create.open(!!game.run && !game.run.dead);
