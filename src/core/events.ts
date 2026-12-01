// Sự kiện là DỮ LIỆU: điều kiện, trọng số, lựa chọn, hiệu ứng. Không viết hàm trong nội dung.
import { startEventFight } from './battle.ts';
import type { PathId } from './battle-types.ts';
import { die, passTime } from './cultivation.ts';
import { addAffinity, meet } from './npc.ts';
import { keyed, type Rng } from './rng.ts';
import { addLog, age, PlayerError, type Ctx, type LifeKind, type NpcState, type Pending, type RunState, type Stat } from './state.ts';
import type { World } from './world.ts';
import { BEASTS } from '../data/beasts.ts';
import { PATHS } from '../data/paths.ts';
import { REALMS } from '../data/realms.ts';

export interface Cond {
  realm?: [number, number];
  age?: [number, number];
  place?: string[];
  kind?: string[]; // loại địa điểm
  danger?: [number, number];
  /** Có thế lực đóng ở đây: tông môn hoặc gia tộc. */
  fac?: 'tong' | 'toc';
  /** Một trong các hệ này nằm trong ba hệ đậm nhất ở đây. */
  el?: string[];
  stones?: number;
  item?: string;
  flag?: string;
  notFlag?: string;
  injury?: number; // thương thế ít nhất
  demon?: number; // tâm ma ít nhất
}

export type Effect =
  | { do: 'time'; years: number }
  | { do: 'stones'; add: number }
  /** Linh thạch theo cỡ cảnh giới (xem unit). Âm trong effects = giá phải trả, âm trong nhánh kết quả = mất tới đâu hay tới đó. */
  | { do: 'pay'; add: number }
  | { do: 'item'; id: string; add: number }
  | { do: 'stat'; id: Stat; add: number }
  | { do: 'injury'; add: number }
  | { do: 'demon'; add: number }
  | { do: 'exp'; add: number } // phần của một tiểu cảnh giới
  | { do: 'life'; add: number } // phần trăm thọ của cảnh giới
  | { do: 'affinity'; add: number; who?: 2 }
  | { do: 'flag'; id: string; value: number | string | boolean }
  | { do: 'reveal'; n: number } // nghe nói thêm mấy nơi gần nhất
  | { do: 'later'; id: string; years: [number, number] } // hậu quả về sau
  | { do: 'say'; text: string } // kể kết quả
  | { do: 'log'; text: string; tone?: 'good' | 'bad' | 'mark' }
  | { do: 'die'; cause: string }
  /** Món hiếm có bảo hiểm xui theo nhóm. */
  | { do: 'rare'; id: string; chance: number; group: string };

export type CheckStat = Stat | 'luc'; // lực = sức chiến đấu theo cảnh giới

export interface Choice {
  text: string;
  need?: Cond;
  check?: { stat: CheckStat; diff: number };
  /** Đánh thật thay vì gieo: yêu thú, tu sĩ, bọn cướp. check.diff thành hệ số mạnh. */
  fight?: 'thu' | 'tu' | 'cuop';
  foe?: { beast?: string; path?: PathId; name?: string; gender?: 'nam' | 'nu'; ma?: boolean; n?: number; spare?: boolean }; // ma: lối ma đạo; spare: thua không mất mạng
  effects?: Effect[]; // luôn chạy; phần âm là giá phải trả
  success?: Effect[];
  partial?: Effect[];
  failure?: Effect[];
}

export type Where = 'noi' | 'duong' | 'tu';

/** Ai dính vào sự kiện. quen = người quen; here = đang ở cùng chỗ. */
export interface Who {
  quen?: boolean;
  here?: boolean;
  hc?: [number, number]; // khoảng hảo cảm
  cao?: boolean; // cảnh giới cao hơn người chơi
  realm?: [number, number];
  age?: [number, number];
  two?: boolean; // cần hai người
  thu?: boolean; // chỉ có thư, không gặp mặt
}

export interface EventDef {
  id: string;
  title: string;
  text: string; // {npc} {npc2} người liên quan, {noi} nơi đang đứng, {cu} nơi chuỗi bắt đầu, {nuoc} nước, {tong} đại tông của nước
  weight: number;
  /** Gặp ở đâu: dò xét nơi đang đứng (mặc định), giữa đường, hay lúc bế quan. */
  on?: Where;
  when?: Cond;
  who?: Who;
  /** Chỉ ra khi một người quen vừa có chuyện này (trong LIFE_WINDOW năm) và người chơi đã biết. */
  life?: LifeKind[];
  /** Hậu quả của chuyện trước, không tự rút ngẫu nhiên. */
  chain?: boolean;
  back?: boolean; // chuỗi: chỉ nổ khi trở lại nơi cũ
  alive?: boolean; // chuỗi: người liên quan phải còn sống
  max?: number; // số lần mỗi kiếp
  cooldown?: number; // số năm nghỉ
  choices: Choice[];
}

export const LIFE_WINDOW = 10;
export const EXPLORE_YEARS = 0.25;

/** Linh thạch trong sự kiện tính theo cỡ này, để thưởng phạt không vô nghĩa ở cảnh giới cao. */
const UNIT = [1, 2, 4, 8, 15, 28, 50, 85, 130, 200];
export const unit = (run: RunState): number => UNIT[Math.min(run.player.realm, UNIT.length - 1)];

/** Lý do không thoả, để giao diện hiện lựa chọn mờ kèm lời giải thích. */
export function failReason(run: RunState, c: Cond | undefined, world: World): string | undefined {
  if (!c) return undefined;
  const p = run.player, here = world.place(run.place);
  if (c.realm && (p.realm < c.realm[0] || p.realm > c.realm[1])) return p.realm < c.realm[0] ? `Cần ${REALMS[c.realm[0]].n}.` : 'Cảnh giới không hợp.';
  if (c.age && (age(run) < c.age[0] || age(run) > c.age[1])) return 'Tuổi không hợp.';
  if (c.place && !c.place.includes(run.place)) return 'Không ở đúng nơi.';
  if (c.kind && !c.kind.includes(here.kind)) return 'Không ở đúng nơi.';
  if (c.danger && (here.danger < c.danger[0] || here.danger > c.danger[1])) return 'Không ở đúng nơi.';
  if (c.fac && !(world.def.factions ?? []).some((f) => f.kind === c.fac && f.seat === here.id)) return 'Không ở đúng nơi.';
  if (c.el && !c.el.some((e) => here.els?.[e] !== undefined)) return 'Không ở đúng nơi.';
  if (c.stones && p.stones < c.stones) return `Cần ${c.stones} linh thạch.`;
  if (c.item && !(p.bag[c.item] > 0)) return 'Thiếu vật phẩm.';
  if (c.flag && !run.flags[c.flag]) return 'Chưa đủ cơ duyên.';
  if (c.notFlag && run.flags[c.notFlag]) return 'Việc này đã qua.';
  if (c.injury && p.injury < c.injury) return 'Không hợp lúc này.';
  if (c.demon && p.demon < c.demon) return 'Không hợp lúc này.';
  return undefined;
}

/** Điều kiện của lựa chọn, kể cả giá phải trả. */
export function choiceBlock(run: RunState, c: Choice, world: World): string | undefined {
  const why = failReason(run, c.need, world);
  if (why) return why;
  for (const e of c.effects ?? []) {
    if (e.do === 'pay' && e.add < 0 && run.player.stones < -e.add * unit(run)) return `Cần ${-e.add * unit(run)} linh thạch.`;
    if (e.do === 'item' && e.add < 0 && (run.player.bag[e.id] ?? 0) < -e.add) return 'Thiếu vật phẩm.';
  }
  return undefined;
}

/** Người quen đang có chuyện khớp sự kiện. Chỉ xét điều người chơi đã biết. */
function lifeNpcs(run: RunState, def: EventDef): NpcState[] {
  if (!def.life) return [];
  return Object.values(run.npcs).filter(
    (n) => n.known && n.life && def.life!.includes(n.life.kind) && run.year - n.life.year <= LIFE_WINDOW
      && n.known.year >= n.life.year && !run.flags[`life:${def.id}:${n.id}:${n.life.year}`],
  );
}

/** Người hợp vai. Người quen xét theo điều đã biết, nhưng phải còn sống thật để chuyện không vô lý. */
function whoNpcs(run: RunState, w: Who): NpcState[] {
  const p = run.player;
  return Object.values(run.npcs).filter((n) => n.alive && (!w.quen || (n.known && !n.known.dead)) && (w.quen !== false || !n.known)
    && (!w.here || n.place === run.place) && (!w.hc || (n.affinity >= w.hc[0] && n.affinity <= w.hc[1])) && (!w.cao || n.realm > p.realm)
    && (!w.realm || (n.realm >= w.realm[0] && n.realm <= w.realm[1])) && (!w.age || (run.year - n.born >= w.age[0] && run.year - n.born <= w.age[1])));
}
const castOf = (run: RunState, def: EventDef): NpcState[] => (def.life ? lifeNpcs(run, def) : def.who ? whoNpcs(run, def.who) : []);

export function eventWeight(run: RunState, def: EventDef, world: World): number {
  if (def.chain) return 0;
  const [count, last] = run.seen[def.id] ?? [0, -Infinity];
  if (def.max !== undefined && count >= def.max) return 0;
  const gap = run.year - last;
  if (def.cooldown && gap < def.cooldown) return 0;
  if (failReason(run, def.when, world)) return 0;
  if ((def.life || def.who) && castOf(run, def).length < (def.who?.two ? 2 : 1)) return 0;
  // Vừa gặp thì hiếm ra lại, hồi dần trong 20 năm. Chuyện người quen được ưu tiên.
  return def.weight * (count ? Math.min(1, 0.1 + (gap / 20) * 0.9) : 1) * (def.life ? 4 : 1);
}

export const hasEvent = (ctx: Ctx, on: Where): boolean =>
  [...ctx.events.values()].some((d) => (d.on ?? 'noi') === on && eventWeight(ctx.run, d, ctx.world) > 0);

/** Hậu quả tới hạn: mở chuyện đầu tiên hợp lúc, hợp nơi. Người cần sống mà đã mất thì bỏ. */
export function openDue(ctx: Ctx): boolean {
  const { run } = ctx;
  if (run.active || run.battle || run.dead || !run.later) return false;
  run.later = run.later.filter((l) => {
    const d = ctx.events.get(l.id);
    return d && (!d.alive || (l.npc && run.npcs[l.npc]?.alive && (!l.npc2 || run.npcs[l.npc2]?.alive))) && (!l.npc || run.npcs[l.npc]);
  });
  const i = run.later.findIndex((l) => {
    const d = ctx.events.get(l.id)!;
    return l.at <= run.year && (!d.back || l.place === run.place) && !failReason(run, d.when, ctx.world);
  });
  if (i < 0) return false;
  const [l] = run.later.splice(i, 1);
  start(run, ctx.events.get(l.id)!, l.npc, l.npc2, l.place);
  return true;
}

function start(run: RunState, def: EventDef, npc?: string, npc2?: string, from?: string): void {
  run.seen[def.id] = [(run.seen[def.id]?.[0] ?? 0) + 1, run.year];
  run.active = { id: def.id };
  if (npc) run.active.npc = npc;
  if (npc2) run.active.npc2 = npc2;
  if (from) run.active.from = from;
}

/** Rút một sự kiện. Khoá theo số lần rút, nên tải lại ra đúng sự kiện cũ. */
export function drawEvent(ctx: Ctx, on: Where = 'noi'): EventDef | undefined {
  const { run } = ctx;
  if (run.active) throw new PlayerError('Đang có việc dở.');
  const rng = keyed(run.seed, 'event', run.draws++);
  const pool = [...ctx.events.values()].filter((d) => (d.on ?? 'noi') === on).map((d) => ({ d, w: eventWeight(run, d, ctx.world) })).filter((x) => x.w > 0);
  const def = rng.weighted(pool, (x) => x.w)?.d;
  if (!def) return undefined;
  const cast = castOf(run, def), npc = rng.pick(cast);
  if (npc && def.life) run.flags[`life:${def.id}:${npc.id}:${npc.life!.year}`] = true;
  start(run, def, npc?.id, def.who?.two ? rng.pick(cast.filter((n) => n !== npc))?.id : undefined);
  return def;
}

/** Dò xét quanh đây: mất một mùa, rồi gặp chuyện. Hết chuyện thì báo, không mất thời gian. */
export function explore(ctx: Ctx): void {
  if (ctx.run.active) throw new PlayerError('Đang có việc dở.');
  if (!hasEvent(ctx, 'noi')) throw new PlayerError('Quanh đây không còn chuyện gì mới. Hãy đi nơi khác.');
  passTime(ctx, EXPLORE_YEARS);
  if (ctx.run.dead || openDue(ctx)) return;
  drawEvent(ctx);
}

/** Chuyện trong lúc bế quan: càng lâu càng dễ gặp, tính theo nhịp tu của cảnh giới. */
export function afterSeclusion(ctx: Ctx, years: number): void {
  const { run } = ctx;
  if (run.dead || run.active || run.battle || openDue(ctx) || !hasEvent(ctx, 'tu')) return;
  if (ctx.rng.chance(Math.min(0.35, years / (REALMS[run.player.realm].turn * 40)))) drawEvent(ctx, 'tu');
}

/** Chỉ số dùng để kiểm: cảnh giới giúp mọi thứ một chút; lực gần như hoàn toàn theo cảnh giới. */
export function checkValue(run: RunState, stat: CheckStat): number {
  const p = run.player;
  if (stat === 'luc') return 9 + p.realm * 2.2 + p.stage * 0.55 + (p.stats.can - 10) * 0.4 - p.injury / 25;
  return p.stats[stat] + p.realm * 0.5;
}
/** Tỉ lệ thành: đường cong logistic, 5 điểm chênh là rất rõ. Đánh nhau ở nơi hiểm thì khó hơn. */
export function checkChance(run: RunState, check: NonNullable<Choice['check']>, world: World): number {
  const d = checkValue(run, check.stat) - check.diff - (check.stat === 'luc' ? world.place(run.place).danger * 1.6 : 0);
  return Math.max(0.03, Math.min(0.97, 1 / (1 + Math.exp(-d / 2.5))));
}
/** Phần "được nhưng phải trả giá" trong số lần không thành; càng quá sức càng hiếm. */
export const partialChance = (p: number): number => (1 - p) * Math.min(0.5, p);

export function rollCheck(run: RunState, c: Choice, rng: Rng, world: World): 'success' | 'partial' | 'failure' {
  const p = checkChance(run, c.check!, world);
  const x = rng.next();
  return x < p ? 'success' : c.partial && x < p + partialChance(p) ? 'partial' : 'failure';
}

/** Thần thức càng cao càng thấy rõ tỉ lệ. */
export function chanceLabel(run: RunState, p: number): string {
  const t = run.player.stats.than;
  if (t >= 16) return `${Math.round(p * 100)}%`;
  if (t >= 11) return `khoảng ${Math.round(p * 10) * 10}%`;
  return p >= 0.7 ? 'nhiều phần được' : p >= 0.35 ? 'khó đoán' : 'hiểm';
}

/** Cái giá tệ nhất về thương thế, để giao diện cảnh báo trước. */
export function worstInjury(run: RunState, c: Choice): number {
  const sum = (l?: Effect[]) => (l ?? []).reduce((a, e) => a + (e.do === 'injury' ? e.add : 0), 0);
  const worst = sum(c.effects) + Math.max(0, sum(c.success), sum(c.partial), sum(c.failure));
  return worst >= 15 && run.player.bag.bua > 0 ? worst / 2 : worst;
}

/** Bảo hiểm xui: điểm cộng dồn bằng tổng tỉ lệ đã trượt; quá 1 thì tỉ lệ tăng dần, tới 3 thì chắc trúng. */
export function pityChance(p: number, points: number): number {
  if (p <= 0) return 0;
  if (points <= 1) return p;
  return Math.min(1, p + (1 - p) * Math.min(1, (points - 1) / 2) ** 2);
}

const STAT_NAME: Record<Stat, string> = { can: 'Căn cốt', ngo: 'Ngộ tính', than: 'Thần thức', khi: 'Khí vận' };
const signed = (x: number) => (x > 0 ? `+${x}` : `${x}`);

export function applyEffects(ctx: Ctx, effects: readonly Effect[] | undefined, act: { npc?: string; npc2?: string; from?: string } = {}): void {
  const { run } = ctx;
  const p = run.player;
  const note = (s: string) => ctx.outcome?.changes.push(s);
  for (const e of effects ?? []) {
    if (run.dead) return;
    switch (e.do) {
      case 'time': passTime(ctx, e.years); note(e.years >= 1 ? `Mất ${e.years} năm` : `Mất ${Math.max(1, Math.round(e.years * 12))} tháng`); break;
      case 'stones':
        if (p.stones + e.add < 0) throw new PlayerError('Không đủ linh thạch.');
        p.stones += e.add;
        note(`Linh thạch ${signed(e.add)}`);
        break;
      case 'pay': {
        const got = Math.max(-p.stones, e.add * unit(run));
        p.stones += got;
        if (got) note(`Linh thạch ${signed(got)}`);
        break;
      }
      case 'item': giveItem(ctx, e.id, e.add); break;
      case 'stat': p.stats[e.id] = Math.max(1, p.stats[e.id] + e.add); note(`${STAT_NAME[e.id]} ${signed(e.add)}`); break;
      case 'injury': {
        let add = e.add;
        if (add >= 15 && p.bag.bua > 0) { add = Math.round(add / 2); giveItem(ctx, 'bua', -1); }
        note(`Thương thế ${signed(add)}`);
        if (p.injury + add >= 100) die(ctx, 'trọng thương không qua khỏi');
        else p.injury = Math.max(0, p.injury + add);
        break;
      }
      case 'demon': p.demon = Math.max(0, Math.min(100, p.demon + e.add)); note(`Tâm ma ${signed(e.add)}`); break;
      case 'exp': p.progress = Math.max(0, Math.min(1, p.progress + e.add)); note(`Tu vi ${e.add > 0 ? '+' : '-'}${String(Math.round(Math.abs(e.add) * 1000) / 10).replace('.', ',')}%`); break;
      case 'life': { const y = Math.round((REALMS[p.realm].life * e.add) / 100); p.lifeBonus += y; note(`Thọ nguyên ${signed(y)}`); break; }
      case 'affinity': {
        const n = run.npcs[(e.who === 2 ? act.npc2 : act.npc) ?? ''];
        if (n) { const got = addAffinity(run, n, e.add, 'su_kien', 30, 10); if (got) note(`${n.name}: hảo cảm ${signed(got)}`); }
        break;
      }
      case 'flag': run.flags[e.id] = typeof e.value === 'string' ? fill(ctx, e.value, act) : e.value; break;
      case 'reveal': { const l = revealNear(ctx, e.n); if (l.length) note(`Nghe nói tới ${l.join(', ')}`); break; }
      case 'later': {
        const l: Pending = { id: e.id, at: run.year + ctx.rng.range(e.years[0], e.years[1]), place: act.from ?? run.place };
        if (act.npc) l.npc = act.npc;
        if (act.npc2) l.npc2 = act.npc2;
        (run.later ??= []).push(l);
        break;
      }
      case 'say': { const s = fill(ctx, e.text, act); ctx.outcome?.text.push(s); addLog(ctx, s); break; }
      case 'log': addLog(ctx, fill(ctx, e.text, act), e.tone); break;
      case 'die': die(ctx, e.cause); break;
      case 'rare': {
        const points = run.pity[e.group] ?? 0;
        if (ctx.rng.chance(pityChance(e.chance, points))) {
          run.pity[e.group] = 0;
          giveItem(ctx, e.id, 1);
        } else run.pity[e.group] = points + e.chance;
        break;
      }
      default: e satisfies never;
    }
  }
}

export function giveItem(ctx: Ctx, id: string, add: number): void {
  const bag = ctx.run.player.bag, n = (bag[id] ?? 0) + add;
  if (n < 0) throw new PlayerError('Không đủ vật phẩm.');
  if (n === 0) delete bag[id];
  else bag[id] = n;
  ctx.outcome?.items.push([id, add]);
}

/** Nghe nói thêm những nơi chưa biết gần nhất. */
function revealNear({ run, world }: Ctx, n: number): string[] {
  const here = world.place(run.place);
  const list = world.def.places.filter((p) => !run.map[p.id]).map((p) => ({ p, d: Math.hypot(p.x - here.x, p.y - here.y) })).sort((a, b) => a.d - b.d).slice(0, n);
  for (const { p } of list) run.map[p.id] = 'nghe';
  return list.map(({ p }) => p.name);
}

/** Điền tên người và nơi vào lời kể. */
export function fill(ctx: Pick<Ctx, 'run' | 'world'>, text: string, act: { npc?: string; npc2?: string; from?: string } = {}): string {
  const { run, world } = ctx;
  if (!text.includes('{')) return text;
  const here = world.place(run.place), name = (id?: string) => (id ? run.npcs[id]?.name : undefined) ?? 'người ấy';
  const great = (world.def.factions ?? []).find((f) => f.kind === 'tong' && f.tier === 3 && world.place(f.seat).region === here.region)?.name ?? 'đại tông';
  const toc = (world.def.factions ?? []).find((f) => f.kind === 'toc' && f.seat === here.id);
  return text.replaceAll('{npc}', name(act.npc)).replaceAll('{npc2}', name(act.npc2)).replaceAll('{ta}', run.player.name)
    .replaceAll('{noi}', here.name).replaceAll('{cu}', act.from ? world.place(act.from).name : here.name)
    .replaceAll('{nuoc}', world.def.regions?.find((r) => r.id === here.region)?.name ?? 'vùng này').replaceAll('{tong}', great)
    .replaceAll('{toc}', toc ? `${toc.family} gia` : 'gia tộc nơi này');
}

export function choose(ctx: Ctx, index: number): void {
  const { run } = ctx;
  const act = run.active;
  const def = act && ctx.events.get(act.id);
  if (!act || !def) throw new PlayerError('Không có sự kiện nào.');
  const c = def.choices[index];
  if (!c) throw new Error(`Không có lựa chọn ${index} ở ${def.id}`);
  const why = choiceBlock(run, c, ctx.world);
  if (why) throw new PlayerError(why);
  const result = c.fight ? undefined : c.check ? rollCheck(run, c, ctx.rng, ctx.world) : 'success';
  ctx.outcome = { title: fill(ctx, def.title, act), choice: c.text, result: c.check ? result : undefined, text: [], changes: [], items: [] };
  for (const id of [act.npc, act.npc2]) {
    const n = id ? run.npcs[id] : undefined;
    // Thư từ thì không biết người ấy giờ ra sao; gặp mặt thì biết.
    if (n?.alive && !def.who?.thu && (def.who || def.alive || n.place === run.place)) meet(ctx, n.id);
  }
  run.active = undefined;
  applyEffects(ctx, c.effects, act);
  // Đánh thật: nhánh kết quả áp khi trận đóng (xem battle.ts).
  if (result) applyEffects(ctx, c[result], act);
  else if (!run.dead) {
    startEventFight(ctx, def, index, c, act);
    const { changes, items } = ctx.outcome;
    if (changes.length || items.length) run.battle!.paid = { changes, items };
    ctx.outcome = undefined;
  }
}

/** Kiểm nội dung lúc nạp: sai thì báo rõ, không để lỗi lộ ra giữa kiếp chơi. */
export function validateEvents(list: readonly EventDef[], items: ReadonlySet<string>): string[] {
  const errors: string[] = [];
  const ids = new Set<string>(), all = new Map(list.map((d) => [d.id, d])), called = new Set<string>();
  for (const d of list) {
    const bad = (m: string) => errors.push(`${d.id}: ${m}`);
    if (ids.has(d.id)) bad('trùng id');
    ids.add(d.id);
    if (!(d.weight > 0)) bad('trọng số phải > 0');
    if (!d.choices.length) bad('không có lựa chọn');
    const cast = d.life || d.who || d.chain, body = JSON.stringify(d);
    if (!cast && body.includes('{npc}')) bad('dùng {npc} nhưng không có life, who hay chain');
    if (!d.who?.two && !d.chain && body.includes('{npc2}')) bad('dùng {npc2} nhưng không có who.two');
    const slot = body.match(/\{(?!npc2?\}|noi\}|cu\}|nuoc\}|tong\}|toc\}|ta\})[^"{}:]*\}/);
    if (slot) bad(`chỗ điền lạ ${slot[0]}`);
    if ((d.back || d.alive) && !d.chain) bad('back/alive chỉ dùng cho chuỗi');
    const costs = (c: Choice) => (c.effects ?? []).some((e) => (e.do === 'pay' || e.do === 'item') && e.add < 0);
    if (d.choices.length && d.choices.every((c) => c.need || costs(c))) bad('mọi lựa chọn đều có điều kiện: có thể kẹt');
    const conds = [d.when, ...d.choices.map((c) => c.need)];
    for (const c of conds) if (c?.item && !items.has(c.item)) bad(`vật lạ ${c.item}`);
    for (const c of d.choices) {
      if ((c.partial || c.failure) && !c.check) bad('có nhánh thất bại nhưng không có check');
      if (c.fight && c.check?.stat !== 'luc') bad('đánh nhau phải kiểm lực');
      if (c.foe && (!c.fight || (c.foe.beast && !BEASTS[c.foe.beast]) || (c.foe.path && !PATHS[c.foe.path]) || (c.foe.n ?? 1) > 4)) bad('kẻ địch khai sai');
      for (const e of [c.effects, c.success, c.partial, c.failure].flatMap((x) => x ?? [])) {
        if ((e.do === 'item' || e.do === 'rare') && !items.has(e.id)) bad(`vật lạ ${e.id}`);
        if (e.do === 'affinity' && !cast) bad('hiệu ứng affinity nhưng sự kiện không có người');
        if (e.do === 'later') { called.add(e.id); if (!all.get(e.id)?.chain) bad(`chuỗi lạ ${e.id}`); else if (all.get(e.id)!.alive && !cast) bad(`chuỗi ${e.id} cần người`); }
      }
    }
  }
  for (const d of list) if (d.chain && !called.has(d.id)) errors.push(`${d.id}: chuỗi không ai gọi tới`);
  return errors;
}
