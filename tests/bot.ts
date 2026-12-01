// Bot sống trọn một kiếp từ 12 tuổi bằng đúng hành động của người chơi: làm việc ở thôn, kiếm tiền, đi mua sách, học, tu, đột phá.
import { readFileSync } from 'node:fs';
import { fightPreview, huntHint } from '../src/core/battle.ts';
import { breakPlan, scarYears } from '../src/core/cultivation.ts';
import { checkChance, choiceBlock, worstInjury, type Choice } from '../src/core/events.ts';
import { Game } from '../src/core/game.ts';
import { shopLevel } from '../src/core/market.ts';
import { keyed, type Rng } from '../src/core/rng.ts';
import type { PathId } from '../src/core/battle-types.ts';
import type { Store } from '../src/core/save.ts';
import { age, type Player, type RunState } from '../src/core/state.ts';
import { activeBooks, bookPower, isUlt, slotsOf, tamPower } from '../src/core/study.ts';
import { travelPlan } from '../src/core/travel.ts';
import { World, type WorldDef } from '../src/core/world.ts';
import { BOOKS, type BookDef } from '../src/data/books.ts';
import { EVENTS } from '../src/data/events/index.ts';
import { ITEMS } from '../src/data/items.ts';
import { npcSkills } from '../src/data/paths.ts';
import { REALMS } from '../src/data/realms.ts';
import { SKILLS } from '../src/data/skills.ts';

export class Mem implements Store {
  m = new Map<string, string>();
  getItem(k: string) { return this.m.get(k) ?? null; }
  setItem(k: string, v: string) { this.m.set(k, v); }
  removeItem(k: string) { this.m.delete(k); }
}
export const worldDef = (): WorldDef => JSON.parse(readFileSync(new URL('../src/data/world.json', import.meta.url), 'utf8')) as WorldDef;
/** Bản đồ thật, không cư dân: chạy nhanh để mô phỏng hàng trăm kiếp. */
export function emptyWorld(): World {
  const d = worldDef();
  return new World({ ...d, places: d.places.map((p) => ({ ...p, people: undefined })), factions: d.factions?.map((f) => ({ ...f, members: 0 })) });
}

export interface Mark { age: number; books: number; chieu: number; stones: number; tam: number; power: number; way?: string; skills: string[]; powers: Record<string, number>; earned: number }
export interface Life {
  game: Game;
  tamAge?: number; // tuổi có sách tâm pháp trong tay
  skillAge?: number; // tuổi có sách chiêu
  useAge?: number; // tuổi có chiêu từ sách dùng được trong trận
  marks: Record<number, Mark>; // lúc vừa vào từng cảnh giới
  peak: Record<number, Mark>; // lúc viên mãn cảnh giới ấy
  kits: Player[]; // bản chụp người lúc vào từng tiểu cảnh giới
  fights: number;
  wins: number;
  events: number;
  died?: string;
}

/** Cho sẵn bộ sách chân bản thuần của một lối, đúng các chiêu người khác có ở cảnh giới ấy. */
export function teach(run: RunState, path: PathId, v = 1): RunState {
  const p = run.player;
  p.path = path;
  p.mach = { tam: `t_${p.el}`, chieu: npcSkills(path, p.realm, p.stage).map((s) => `s_${s}_3`) };
  for (const id of [p.mach.tam!, ...p.mach.chieu]) { p.bag[id] = 1; p.books[id] = v; }
  return run;
}

const mult = (b: BookDef): number => { const s = SKILLS[b.skill!]; return Math.max(0.6, s.mult * (s.hits ?? 1)) * (s.aoe ? 1.25 : 1) * (isUlt(b) ? 1.2 : 1); };
const worth = (p: Player, b: BookDef): number => mult(b) * bookPower({ ...p, books: { ...p.books, [b.id]: 1 } }, b.id).total;
const tamWorth = (p: Player, b: BookDef): number => tamPower({ ...p, bag: { [b.id]: 1 }, books: { [b.id]: 1 }, mach: { tam: b.id, chieu: [] } }).total;

/** Học hết sách đủ cảnh giới, đặt bộ tốt nhất. */
export function study(g: Game): void {
  const p = () => g.run!.player;
  for (const id of Object.keys(p().bag)) if (BOOKS[id] && !g.learnBlock(id)) g.learn(id);
  const own = Object.keys(p().books).filter((id) => p().bag[id] > 0).map((id) => BOOKS[id]).filter((b) => b.need <= p().realm);
  const tam = own.filter((b) => b.kind === 'tam').sort((a, b) => tamWorth(p(), b) - tamWorth(p(), a))[0];
  if (tam && p().mach.tam !== tam.id && (!p().mach.tam || tamWorth(p(), tam) > tamPower(p()).total * 1.15)) g.equip(tam.id);
  const best: BookDef[] = [];
  for (const b of own.filter((x) => x.kind === 'chieu').sort((x, y) => worth(p(), y) - worth(p(), x))) {
    if (best.length >= slotsOf(p().realm)) break;
    if (best.some((x) => x.skill === b.skill || (isUlt(x) && isUlt(b)))) continue;
    best.push(b);
  }
  for (const id of [...p().mach.chieu]) if (!best.some((b) => b.id === id)) g.unequip(id);
  for (const b of best) if (!p().mach.chieu.includes(b.id)) g.equip(b.id);
}

function mark(g: Game, earned: number): Mark {
  const p = g.run!.player, l = activeBooks(p), powers = Object.fromEntries(l.map((b) => [b.skill!, bookPower(p, b.id).total]));
  return { age: age(g.run!), books: Object.keys(p.bag).filter((id) => BOOKS[id]).length, chieu: l.length, stones: p.stones, tam: tamPower(p).total, power: l.length ? l.reduce((a, b) => a + bookPower(p, b.id).total, 0) / l.length : 0, skills: l.map((b) => b.skill!), powers, earned };
}

/** Quyển đáng mua nhất trong danh sách giá. */
function wanted(p: Player, list: { id: string; price: number }[]): string | undefined {
  const score = ({ id, price }: { id: string; price: number }): number => {
    const b = BOOKS[id];
    if (!b || p.bag[id] > 0 || b.need > p.realm + (b.kind === 'tam' ? 0 : 1) || price > p.stones) return 0;
    if (b.kind === 'tam') return Math.max(0, tamWorth(p, b) - (p.mach.tam ? tamWorth(p, BOOKS[p.mach.tam]) : 0.3)) * 10;
    const mine = Object.keys(p.bag).map((x) => BOOKS[x]).filter((x) => x?.kind === 'chieu');
    if (mine.some((x) => x.skill === b.skill && x.edition >= b.edition)) return 0;
    const ws = mine.map((x) => worth(p, x)).sort((x, y) => y - x), floor = ws[slotsOf(Math.max(p.realm, b.need)) - 1] ?? 0;
    return Math.max(0, worth(p, b) - floor * 1.1);
  };
  return [...list].map((x) => ({ x, s: score(x) })).filter((x) => x.s > 0.05).sort((a, b) => b.s - a.s)[0]?.x.id;
}

export function pickChoice(g: Game, rng: Rng): number {
  const run = g.run!, def = g.events.get(run.active!.id)!;
  const open = def.choices.map((c, i) => ({ c, i })).filter(({ c }) => !choiceBlock(run, c, g.world));
  const v = ({ c }: { c: Choice }): number => {
    if (c.fight && /quá sức/.test(fightPreview(run, c, g.world)) && !c.foe?.spare) return -1;
    if (c.fight && run.player.injury > 20) return -1;
    if (run.player.injury + worstInjury(run, c) >= 90) return -2;
    const gain = (l: Choice['success']) => (l ?? []).reduce((a, e) => a + (e.do === 'book' ? 60 : e.do === 'pay' ? e.add : e.do === 'item' ? e.add * 10 : e.do === 'exp' ? e.add * 60 : e.do === 'injury' ? -e.add * 0.6 : e.do === 'demon' ? -e.add : e.do === 'time' ? -e.years * 5 : 0), 0);
    const pr = c.fight ? 0.75 : c.check ? checkChance(run, c.check, g.world) : 1;
    return gain(c.effects) + pr * gain(c.success) + (1 - pr) * gain(c.failure) + rng.next();
  };
  return (open.sort((a, b) => v(b) - v(a))[0] ?? { i: 0 }).i;
}

/** Số việc mỗi lần ra ngoài trước khi về bế quan một tiểu cảnh giới. */
const OUTING = 10;
export interface LiveOptions { world: World; until?: number; maxAge?: number; steps?: number; check?: (g: Game) => void }
export function live(seed: string, o: LiveOptions): Life {
  const g = new Game({ store: new Mem(), world: o.world, events: EVENTS, items: ITEMS });
  g.newRun({ seed, name: 'Thử', gender: 'nam' });
  const rng = keyed(seed, 'bot'), life: Life = { game: g, marks: {}, peak: {}, kits: [], fights: 0, wins: 0, events: 0 };
  let spent = 0, hush = -1, out = 0, lastAt = -1;
  const run = () => g.run!, p = () => run().player, turn = () => REALMS[p().realm].turn;
  const shops = o.world.def.places.filter((x) => shopLevel(x.kind));
  const seenShelf = new Map<string, number>(); // nơi → kỳ đã xem mà không mua được gì
  const stepTo = (to: string): boolean => {
    // Đi từng chặng trên đường ngắn nhất, kể cả qua nơi chưa tới (bot coi như hỏi đường).
    const r = o.world.route(run().place, to, p().realm, () => true);
    if (!r || r.path.length < 2 || travelPlan(run(), o.world, r.path[1]).block) return false;
    return g.travel(r.path[1]);
  };
  for (let i = 0; i < (o.steps ?? 2500) && !run().dead; i++) {
    o.check?.(g);
    if (age(run()) > (o.maxAge ?? Infinity) || p().realm >= (o.until ?? 9)) break;
    const b = run().battle;
    if (b) {
      if (!b.end) g.battle({ do: 'nhanh' });
      life.fights++;
      if (run().battle!.end === 'thang') life.wins++;
      g.battle({ do: 'dong' });
      continue;
    }
    if (run().active) { life.events++; g.choose(pickChoice(g, rng)); continue; }
    study(g);
    const have = Object.keys(p().bag).map((x) => BOOKS[x]).filter((x) => x !== undefined);
    if (life.tamAge === undefined && have.some((x) => x.kind === 'tam')) life.tamAge = age(run());
    if (life.skillAge === undefined && have.some((x) => x.kind === 'chieu')) life.skillAge = age(run());
    if (life.useAge === undefined && activeBooks(p()).length) life.useAge = age(run());
    life.marks[p().realm] ??= mark(g, spent + p().stones);
    const at = p().realm * 4 + p().stage;
    if (at > lastAt) { lastAt = at; life.kits.push(structuredClone(p())); }

    const job = g.homeJobs().find((j) => !j.block);
    if (job) { g.homeJob(job.id); continue; }
    // Chữa, bán.
    if (p().injury > 45) {
      const heal = ITEMS.find((x) => x.base === 'hoi' && p().bag[x.id] > 0);
      if (heal) g.useItem(heal.id); else g.rest(Math.max(0.3, (p().injury - 15) / 2));
      continue;
    }
    for (const x of ITEMS) if (x.base === 'tu' && p().bag[x.id] > 0 && p().progress < 0.7) g.useItem(x.id);
    const kind = o.world.place(run().place).kind;
    if (['kinh', 'thanh', 'tran', 'cho'].includes(kind)) for (const x of ITEMS) if (x.base === 'khoang' || x.base === 'thao' || x.kind === 'sach') {
      const spare = x.book ? p().books[x.id] !== undefined && !p().mach.chieu.includes(x.id) && p().mach.tam !== x.id && BOOKS[x.id].cap < p().realm : true;
      while (spare && p().bag[x.id] > (x.base === 'thao' ? 2 : 0) && g.sell(x.id));
    }
    const sh = g.shelf();
    if (sh) {
      const id = wanted(p(), sh.books.filter((x) => !x.block || /Cần/.test(x.block)));
      if (id) { const price = sh.books.find((x) => x.id === id)!.price; if (g.buyBook(id)) spent += price; continue; }
      seenShelf.set(run().place, sh.term);
    }
    const au = g.auctionInfo();
    if (au && !au.block && p().stones > 60) {
      g.auctionEnter();
      for (let j = 0; j < 200 && run().auction; j++) {
        const v = g.auctionView()!, was = p().stones;
        const good = BOOKS[v.lot.id] ? wanted(p(), [{ id: v.lot.id, price: v.ask }]) : v.ask <= v.lot.value * 0.8 && p().stones > v.ask * 3;
        g.auction(good && v.ask <= v.lot.value * 1.15 && !v.block ? { do: 'tra' } : { do: 'bo' });
        spent += was - p().stones;
      }
      continue;
    }
    // Đột phá.
    const plan = breakPlan(run());
    if (!plan.block || plan.block.startsWith('Thương')) {
      life.peak[p().realm] ??= mark(g, spent + p().stones);
      const bear = p().realm < 2 ? 20 : 8;
      if (p().injury > bear) { g.rest(Math.max(0.3, (p().injury - bear) / 2)); continue; }
      if (p().scar > 20 && scarYears(run()) < (REALMS[p().realm].life + p().lifeBonus - age(run())) * 0.3) { g.rest(scarYears(run())); continue; }
      for (const x of ITEMS) if (x.base === 'pha' && p().bag[x.id] > 0 && !run().flags.phaCanh) g.useItem(x.id);
      g.breakthrough();
      continue;
    }
    if (p().realm >= 9) break;
    // Thiếu sách thì ra ngoài: đủ tiền thì tìm tiệm, thiếu tiền thì kiếm.
    const tamNow = p().mach.tam ? tamWorth(p(), BOOKS[p().mach.tam!]) : 0.3;
    const need = (p().realm > 0 && p().mach.chieu.length < slotsOf(p().realm)) || tamNow < 0.75 || (p().realm >= 3 && activeBooks(p()).some((x) => x.cap < p().realm));
    if (need && run().year > hush && out < OUTING) {
      out++;
      const goal = tamNow < 0.75 && p().realm < 2 ? 45 : [45, 70, 140, 280, 900, 1500, 2800, 4000, 4000][p().realm];
      if (p().stones >= goal) {
        const term = Math.floor(run().year / 5), here = o.world.place(run().place);
        const next = shops.filter((x) => seenShelf.get(x.id) !== term && x.id !== here.id).sort((a, c) => Math.hypot(a.x - here.x, a.y - here.y) - Math.hypot(c.x - here.x, c.y - here.y))[0];
        if (next && stepTo(next.id)) continue;
        hush = run().year + turn() * 6;
        if (next) seenShelf.set(next.id, term);
      } else {
        const hint = g.huntBlock() ? 'quá' : huntHint(run(), o.world);
        if (p().realm >= 1 && !/quá sức/.test(hint) && p().injury < 15 && rng.chance(0.5)) { g.hunt(); continue; }
        if (rng.chance(0.6) && g.explore()) continue;
        // Chỗ này cạn chuyện: sang nơi kề ít hiểm.
        const near = o.world.next(run().place).filter((x) => !travelPlan(run(), o.world, x.id).block && o.world.place(x.id).danger <= Math.max(1, p().realm));
        const to = rng.pick(near);
        if (to && g.travel(to.id)) continue;
      }
    }
    out = 0;
    if (!g.cultivate(turn() * 12)) g.rest(turn());
  }
  if (run().dead) life.died = run().dead!.cause;
  return life;
}
