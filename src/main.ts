// Giao diện: bản đồ bên trái, bảng nhân vật và nơi chốn bên phải.
import { EL_NAME, fightPreview, huntHint } from './core/battle.ts';
import { atPeak, breakPlan, speed, speedSources } from './core/cultivation.ts';
import { chanceLabel, checkChance, choiceBlock, fill, worstInjury } from './core/events.ts';
import { Game, huntYears, MARKETS, sparYears } from './core/game.ts';
import { peopleAt } from './core/people.ts';
import { KEY } from './core/save.ts';
import { age, lifespan, type NpcState, type RunState } from './core/state.ts';
import { travelPlan } from './core/travel.ts';
import { World, type WorldDef } from './core/world.ts';
import { EVENTS } from './data/events/index.ts';
import { ITEMS } from './data/items.ts';
import { npcPath, PATHS } from './data/paths.ts';
import { REALMS, realmName } from './data/realms.ts';
import { SKILLS } from './data/skills.ts';
import worldJson from './data/world.json';
import { badgeSvg, KIND, RING } from './ui/badges.ts';
import { BattleView, portraitHtml } from './ui/battle.ts';
import { elSvg } from './ui/beast-art.ts';
import { CreateBox } from './ui/create.ts';
import { MapView } from './ui/map.ts';

const world = new World(worldJson as unknown as WorldDef);
const game = new Game({ store: localStorage, world, events: EVENTS, items: ITEMS });
const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const panel = $('panel');
let tab: 'noi' | 'tu' | 'tui' | 'nhatky' = 'noi';
let asking = false; // đang hỏi lại vì yêu thú quá sức

const esc = (s: unknown) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const num = (x: number, d = 1) => x.toFixed(d).replace(/\.0+$/, '').replace('.', ',');
const pct = (x: number) => `${num(x * 100)}%`;
const btn = (act: string, text: string, off = false, main = false, arg = '', why = '') =>
  `<button data-act="${act}" data-arg="${esc(arg)}" ${off ? 'disabled' : ''} ${why ? `title="${esc(why)}"` : ''} class="${main ? 'main' : ''}">${esc(text)}</button>`;
const years = (y: number) => (y < 1 / 12 ? `${Math.max(1, Math.round(y * 365))} ngày` : y < 1 ? `${Math.round(y * 12)} tháng` : `${num(y)} năm`);
const SIDE = { chinh: 'chính đạo', trung: 'trung lập', ma: 'ma đạo' };
const elName = (e: string): string => EL_NAME[e as keyof typeof EL_NAME] ?? e;
const DANGER = ['Yên ổn', 'Hơi hiểm', 'Hiểm', 'Rất hiểm', 'Tử địa', 'Tuyệt địa'];
const regionName = (id: string) => world.def.regions?.find((r) => r.id === id)?.name ?? 'Ngoài biên';

const battle = new BattleView($('battle'), game);
// Seed là chỗ duy nhất dùng ngẫu nhiên thật: chọn kiếp, không phải luật chơi.
const create = new CreateBox($<HTMLDialogElement>('create'), world, (o) => {
  map.selected = undefined;
  tab = 'noi';
  game.newRun({ ...o, seed: crypto.randomUUID() });
  map.centre(game.run!.place);
});
const map = new MapView($<HTMLCanvasElement>('map'), world, (id) => {
  map.selected = id;
  tab = 'noi';
  render();
});

function head(run: RunState): string {
  const p = run.player;
  return `<section><h1 class="nguoi"><i>${portraitHtml(p.path, p.gender, p.realm)}</i><span>${esc(p.name)} <span class="sub">${realmName(p.realm, p.stage)}</span></span></h1>
    <p>Năm ${Math.floor(run.year)}. Tuổi ${Math.floor(age(run))} / ${Math.floor(lifespan(p))}. Linh thạch ${p.stones}</p>
    <div class="bar" role="img" aria-label="Tu vi ${pct(p.progress)}"><i style="width:${p.progress * 100}%"></i></div>
    <p class="sub">Tu vi ${pct(p.progress)}. Thương thế ${Math.round(p.injury)}. Tâm ma ${Math.round(p.demon)}</p>
    ${run.dead ? `<p class="mark">Kiếp này đã hết: ${esc(run.dead.cause)}.</p>` : ''}
    ${game.message ? `<p class="msg" role="status">${esc(game.message)}</p>` : ''}
    <nav>${(['noi', 'tu', 'tui', 'nhatky'] as const).map((t) => `<button data-act="tab" data-arg="${t}" aria-pressed="${t === tab}">${{ noi: 'Nơi chốn', tu: 'Tu luyện', tui: 'Hành trang', nhatky: 'Nhật ký' }[t]}</button>`).join('')}</nav></section>`;
}

/** Một người trong danh sách: mặt nhỏ, tên, dòng phụ. */
const person = (run: RunState, n: NpcState, sub: string): string => {
  const path = npcPath(run.seed, n, world);
  return `<span class="nguoi"><i>${portraitHtml(path, n.gender, n.realm)}</i><span><b>${esc(n.name)}</b> <span class="sub">${esc(sub)}, ${PATHS[path].name}</span></span></span>`;
};

function placeTab(run: RunState): string {
  const id = map.selected && run.map[map.selected] ? map.selected : run.place;
  const p = world.place(id), here = id === run.place, known = run.map[id] === 'den';
  const facs = (world.def.factions ?? []).filter((f) => f.seat === id);
  let s = `<section><h2>${badgeSvg(p.kind)} ${esc(p.name)} <span class="sub">${KIND[p.kind]?.name ?? p.kind}, nước ${esc(regionName(p.region))}</span></h2>`;
  if (known) {
    s += `<p>Linh khí ×${num(p.qi, 2)}. ${DANGER[p.danger]}.</p>`;
    if (p.els) s += `<p class="sub">Hệ đậm: ${Object.entries(p.els).map(([e, v]) => `${elName(e)} ×${num(v)}`).join(', ')}</p>`;
    for (const f of facs) s += `<p class="sub">${esc(f.name)}: hệ ${elName(f.el)}, ${f.kind === 'tong' ? ['', 'tông nhỏ', 'tông vừa', 'đại tông'][f.tier] : ['', 'gia tộc nhỏ', 'gia tộc lớn'][f.tier]}, ${SIDE[f.side]}</p>`;
  } else s += '<p class="sub">Mới nghe nói, chưa từng tới.</p>';
  map.route = [];
  if (!here) {
    const plan = travelPlan(run, world, id);
    map.route = plan.route?.path ?? [];
    s += plan.block ? `<p class="msg">${esc(plan.block)}</p>` : `<p>${num(plan.route!.len, 0)} dặm, ${plan.route!.path.length - 1} chặng, mất ${years(plan.years)}.</p>`;
    s += btn('go', 'Lên đường', !!plan.block || !!run.dead, true, id) + btn('me', 'Về chỗ đang đứng');
    return `${s}</section>`;
  }
  const hunt = game.huntBlock(), hint = hunt ? '' : huntHint(run, world);
  s += `<p class="sub">Ngươi đang ở đây.</p>${btn('explore', 'Dò xét quanh đây (1 mùa)', !!run.dead, true)}${btn('hunt', `Săn yêu (${years(huntYears(run.player.realm))})`, !!hunt || asking, false, '', hunt)}`;
  if (hunt) s += run.dead ? '' : `<p class="sub">${esc(hunt)}</p>`;
  else if (asking) s += `<p class="msg" role="status">Nơi đây toàn ${esc(hint)}. Thua là dễ mất mạng. Ngươi vẫn muốn săn?</p>${btn('hunt', 'Vẫn săn', false, true, 'chac')}${btn('nohunt', 'Thôi')}`;
  else s += `<p class="${hint.includes('quá sức') ? 'msg mark' : 'sub'}">Săn ở đây: ${esc(hint)}; thua có thể mất mạng.</p>`;
  s += '</section>';
  const ppl = peopleAt(run, id);
  s += `<section><h2>Người ở đây (${ppl.length})</h2>${ppl.length ? '' : '<p class="sub">Không thấy ai.</p>'}${ppl.some((n) => n.known) ? `<p class="sub">Một lần luận bàn mất ${years(sparYears(run.player.realm))}.</p>` : ''}<ul>${ppl.slice(0, 30).map((n) =>
    `<li>${person(run, n, `${realmName(n.realm, n.stage)}, ${Math.floor(run.year - n.born)} tuổi${n.faction ? `, ${world.factions.get(n.faction)?.name ?? ''}` : ''}`)}${n.known ? btn('spar', 'Luận bàn', !!game.sparBlock(n.id), false, n.id, game.sparBlock(n.id)) : btn('meet', 'Làm quen', !!run.dead, false, n.id)}</li>`).join('')}</ul></section>`;
  const near = world.next(id).sort((a, b) => a.road.len - b.road.len);
  s += `<section><h2>Đường đi</h2><ul>${near.map(({ id: to, road }) =>
    `<li><span class="place">${badgeSvg(world.place(to).kind, 22)}<span>${esc(world.place(to).name)} <span class="sub">${road.len} dặm${road.boat ? ', đi thuyền' : ''}${road.minRealm ? `, cần ${REALMS[road.minRealm].n}` : ''}</span></span></span>${btn('pick', 'Xem', false, false, to)}</li>`).join('')}</ul></section>`;
  const friends = Object.values(run.npcs).filter((n) => n.known && n.place !== id || n.known?.dead);
  if (friends.length) s += `<section><h2>Người quen</h2><ul>${friends.map((n) =>
    `<li><span><b>${esc(n.name)}</b> <span class="sub">${n.known!.dead ? 'đã mất' : `${realmName(n.known!.realm, n.known!.stage)}, ${esc(world.place(n.known!.place).name)}`} (tin năm ${Math.floor(n.known!.year)})</span></span></li>`).join('')}</ul></section>`;
  return s;
}

function cultTab(run: RunState): string {
  const p = run.player, plan = breakPlan(run), dead = !!run.dead, peak = atPeak(run);
  return `<section><h2>Tốc độ tu luyện ×${num(speed(run, world), 2)}</h2>
    <p class="sub">${speedSources(run, world).map((s) => `${esc(s.label)} ×${num(s.mult, 2)}`).join(', ')}</p>
    <p class="sub">Căn cốt ${p.stats.can}, ngộ tính ${p.stats.ngo}, thần thức ${p.stats.than}, khí vận ${p.stats.khi}</p>
    ${btn('cult', 'Bế quan 1 năm', peak || dead, !peak, '1')}${btn('cult', 'Bế quan 10 năm', peak || dead, false, '10')}${btn('rest', 'Tĩnh dưỡng 1 năm', dead, false, '1')}${btn('rest', 'Tĩnh dưỡng 10 năm', dead, false, '10')}</section>
  <section><h2>Đột phá</h2><table>${plan.sources.map((s) => `<tr><td>${esc(s.label)}</td><td>${s.add >= 0 ? '+' : ''}${pct(s.add)}</td></tr>`).join('')}
    <tr class="mark"><td>Tỉ lệ</td><td>${plan.sources.length ? pct(plan.chance) : '-'}</td></tr></table>
    <p class="sub">${esc(plan.block ?? `Thất bại: thương thế +${plan.failInjury}, tâm ma +6.`)}</p>${btn('break', 'Xung kích', dead || !!plan.block, true)}</section>
  <section><h2>${PATHS[p.path].name}, hệ ${EL_NAME[p.el]} ${elSvg(p.el, 18)}</h2><p>${esc(PATHS[p.path].about)}</p><ul class="chieu">${PATHS[p.path].skills.map((k) => {
    const c = SKILLS[k.id], open = p.realm > k.realm || (p.realm === k.realm && p.stage >= k.stage);
    return `<li class="${open ? '' : 'kin'}"><span><b>${esc(c.name)}</b>${c.ult ? ' <span class="mark">Tuyệt kỹ</span>' : ''} ${elSvg(c.el ?? p.el, 15)}<br><span class="sub">${esc(c.about)}</span></span><span class="sub">${open ? `${c.cost} linh lực${c.cooldown ? `,<br>nghỉ ${c.cooldown} hiệp` : ''}` : `mở ở<br>${realmName(k.realm, k.stage)}`}</span></li>`;
  }).join('')}</ul></section>
  <section>${btn('new', 'Bắt đầu kiếp mới')}</section>`;
}

function bagTab(run: RunState): string {
  const bag = Object.entries(run.player.bag), market = MARKETS.includes(world.place(run.place).kind);
  return `<section><h2>Hành trang</h2>${bag.length ? '' : '<p class="sub">Chưa có gì.</p>'}<ul>${bag.map(([id, n]) => {
    const i = game.items.get(id);
    return i ? `<li><span><b>${esc(i.name)}</b> ×${n}<br><span class="sub">${esc(i.about)}</span></span><span class="acts">${i.use || i.flag ? btn('use', 'Dùng', !!run.dead, true, id) : ''}${market ? btn('sell', `Bán ${game.price(id)}`, !!run.dead, false, id) : ''}</span></li>` : '';
  }).join('')}</ul>${market || !bag.length ? '' : '<p class="sub">Tới trấn, thành, kinh đô hoặc phường thị thì bán được.</p>'}</section>`;
}

const STAT_LABEL = { can: 'căn cốt', ngo: 'ngộ tính', than: 'thần thức', khi: 'khí vận', luc: 'thực lực' };
/** Khung chuyện đang gặp, hoặc kết quả vừa xong. */
function eventBox(run: RunState): string {
  const act = run.active, def = act && game.events.get(act.id);
  if (act && def) {
    const ctx = { run, world };
    return `<h2 id="evt">${esc(fill(ctx, def.title, act))}</h2><p>${esc(fill(ctx, def.text, act))}</p>${game.message ? `<p class="msg" role="status">${esc(game.message)}</p>` : ''}<div class="choices">${def.choices.map((c, i) => {
      const why = choiceBlock(run, c, world), worst = worstInjury(run, c);
      const tags = [
        ...(c.effects ?? []).flatMap((e) => (e.do === 'pay' && e.add < 0 ? [`tốn ${-e.add * game.unit()} linh thạch`] : e.do === 'item' && e.add < 0 ? [`tốn ${-e.add} ${game.items.get(e.id)?.name.toLowerCase()}`] : [])),
        ...(c.fight ? [fightPreview(run, c, world)] : c.check ? [`${STAT_LABEL[c.check.stat]}: ${chanceLabel(run, checkChance(run, c.check, world))}`] : []),
        ...(c.fight ? (c.foe?.spare ? [] : ['thua có thể mất mạng']) : run.player.injury + worst >= 100 ? ['có thể mất mạng'] : worst >= 15 ? ['dễ bị thương nặng'] : []),
      ];
      return `<button data-act="choose" data-arg="${i}" ${why ? 'disabled' : ''}><span>${esc(fill(ctx, c.text, act))}</span>${tags.length || why ? `<span class="sub">${esc(why ?? tags.join(', '))}</span>` : ''}</button>`;
    }).join('')}</div>`;
  }
  const o = game.outcome;
  if (!o) return '';
  const items = o.items.filter(([, n]) => n).map(([id, n]) => `${game.items.get(id)?.name ?? id} ${n > 0 ? `+${n}` : n}`);
  return `<h2 id="evt">${esc(o.title)}</h2>${o.result ? `<p class="${o.result === 'success' ? 'good' : 'bad'}">${{ success: 'Thành', partial: 'Được, nhưng phải trả giá', failure: 'Không thành' }[o.result]}</p>` : ''}
    ${o.text.map((t) => `<p>${esc(t)}</p>`).join('')}${o.changes.length || items.length ? `<p class="sub">${esc([...o.changes, ...items].join(', '))}</p>` : ''}${run.dead ? `<p class="mark">Kiếp này đã hết: ${esc(run.dead.cause)}.</p>` : ''}<div class="choices">${btn('ok', 'Tiếp tục', false, true)}</div>`;
}

const logTab = (run: RunState) => `<section><h2>Nhật ký</h2><div class="log">${[...run.log].reverse().slice(0, 120)
  .map((l) => `<p class="${l.tone ?? ''}">Năm ${Math.floor(l.year)}: ${esc(l.text)}</p>`).join('')}</div></section>`;

function render(): void {
  const { run } = game;
  if (!run) {
    battle.render();
    panel.innerHTML = `<section><h1>TienLo 2</h1><p class="sub">${world.places.size} địa điểm, ${world.factions.size} thế lực.</p>${btn('new', 'Bắt đầu kiếp mới', false, true)}${game.message ? `<p class="msg">${esc(game.message)}</p>` : ''}</section>`;
    return;
  }
  const top = panel.scrollTop;
  if (tab !== 'noi') map.route = [];
  panel.innerHTML = head(run) + { noi: placeTab, tu: cultTab, tui: bagTab, nhatky: logTab }[tab](run);
  panel.scrollTop = top;
  map.show(run);
  battle.render();
  // Đang giao chiến thì màn trận che hết; chuyện kể sau khi trận đóng.
  const box = $<HTMLDialogElement>('event'), html = run.battle ? '' : eventBox(run);
  if (html) {
    box.innerHTML = html;
    if (!box.open) box.showModal();
    box.scrollTop = 0;
  } else if (box.open) box.close();
}

$('legend').innerHTML = `<summary>Chú giải</summary><ul>${Object.keys(KIND).map((k) => `<li>${badgeSvg(k, 24)}${KIND[k].name}</li>`).join('')}</ul><p>Viền ấn: độ hiểm</p><ul>${RING.map((c, i) => `<li><i style="background:${c}"></i>${DANGER[i]}</li>`).join('')}</ul><p>Ấn nền kem: mới nghe nói, chưa tới.</p>`;

const acts: Record<string, (arg: string) => void> = {
  new: () => {
    create.open(!!game.run && !game.run.dead);
  },
  tab: (t) => { tab = t as typeof tab; render(); },
  cult: (y) => void game.cultivate(Number(y)),
  rest: (y) => void game.rest(Number(y)),
  break: () => void game.breakthrough(),
  explore: () => void game.explore(),
  choose: (i) => void game.choose(Number(i)),
  ok: () => { game.outcome = undefined; render(); },
  use: (id) => void game.useItem(id),
  sell: (id) => void game.sell(id),
  meet: (id) => void game.visit(id),
  hunt: (sure) => {
    asking = !sure && !game.huntBlock() && huntHint(game.run!, world).endsWith(', quá sức');
    if (asking) render(); else game.hunt();
  },
  nohunt: () => render(),
  spar: (id) => void game.spar(id),
  pick: (id) => { map.selected = id; map.centre(id); render(); },
  me: () => { map.selected = undefined; map.centre(game.run!.place); render(); },
  go: (id) => { if (game.travel(id)) { map.selected = undefined; map.centre(game.run!.place); render(); } },
  zoomin: () => map.zoomBy(1.5),
  zoomout: () => map.zoomBy(1 / 1.5),
};
document.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-act]');
  if (!b || b.disabled) return;
  asking = false;
  acts[b.dataset.act!]?.(b.dataset.arg ?? '');
});
// Phải chọn mới đi tiếp; xong rồi thì Esc là Tiếp tục. Trình duyệt vẫn cho Esc lần hai đóng hộp, nên đóng mà còn chuyện thì mở lại.
$('event').addEventListener('cancel', (e) => { e.preventDefault(); if (!game.run?.active) acts.ok(''); });
$('event').addEventListener('close', () => { if (game.run?.active) render(); else if (game.outcome) acts.ok(''); });
window.addEventListener('storage', (e) => { if (e.key === KEY) game.lock(); });
game.subscribe(render);
render();
if (game.run) map.centre(game.run.place);
