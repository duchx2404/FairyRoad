// Cửa duy nhất để đổi trạng thái. Mỗi hành động chạy trên bản sao; lỗi thì bỏ bản sao, coi như chưa xảy ra.
import { battleAct, huntBlock, sparBlock, startHunt, startSpar } from './battle.ts';
import type { BattleAct } from './battle-types.ts';
import { breakthrough, cultivate, passTime, rest } from './cultivation.ts';
import { afterSeclusion, applyEffects, choose, explore, giveItem, openDue, unit, validateEvents, type Effect, type EventDef } from './events.ts';
import { meet } from './npc.ts';
import { syncWorld } from './people.ts';
import { Rng } from './rng.ts';
import { KEY, load, LOST, pack, save, unpack, type Store } from './save.ts';
import { createRun, PlayerError, type Ctx, type NewRun, type Outcome, type RunState } from './state.ts';
import { discover, travel } from './travel.ts';
import type { World } from './world.ts';
import { REALMS } from '../data/realms.ts';

export interface ItemDef {
  id: string;
  name: string;
  about: string;
  price: number; // giá bán, tính theo cỡ cảnh giới như linh thạch trong sự kiện
  use?: Effect[];
  flag?: string; // dùng một lần, giữ hiệu lực tới khi xài
  /** Công dụng trong trận: hồi, dựng khiên (phần khí huyết tối đa), xoá hoảng sợ, mê hoặc, câm lặng. */
  fight?: { heal?: number; shield?: number; clear?: boolean };
}

/** Số năm mất cho một lần săn yêu, một lần luận bàn, theo nhịp cảnh giới. */
export const huntYears = (realm: number): number => 0.1 * REALMS[realm].turn;
export const sparYears = (realm: number): number => Math.max(0.02, 0.02 * REALMS[realm].turn);

/** Nơi bán được đồ. */
export const MARKETS = ['kinh', 'thanh', 'tran', 'cho'];

export interface GameOptions {
  store: Store;
  world: World;
  events?: readonly EventDef[];
  items?: readonly ItemDef[];
}

export class Game {
  run?: RunState;
  /** Câu báo cho người chơi của hành động gần nhất. */
  message?: string;
  /** Kết quả lựa chọn vừa rồi, để kể lại; không lưu. */
  outcome?: Outcome;
  readonly world: World;
  readonly items: ReadonlyMap<string, ItemDef>;
  private readonly store: Store;
  readonly events: ReadonlyMap<string, EventDef>;
  private readonly listeners = new Set<() => void>();
  private locked = false;

  constructor(o: GameOptions) {
    const list = o.events ?? [];
    this.items = new Map((o.items ?? []).map((i) => [i.id, i]));
    const errors = validateEvents(list, new Set(this.items.keys()));
    if (errors.length) throw new Error(`Nội dung lỗi:\n${errors.join('\n')}`);
    this.store = o.store;
    this.world = o.world;
    this.events = new Map(list.map((e) => [e.id, e]));
    const got = load(o.store);
    this.run = got.run;
    this.message = got.warning;
    if (this.run && !this.fits(this.run)) {
      // Kiếp của thế giới khác: cất bản gốc, không ghi đè mất.
      const raw = o.store.getItem(KEY);
      try {
        if (raw && !o.store.getItem(LOST)) o.store.setItem(LOST, raw);
      } catch { /* hết chỗ: bản gốc vẫn nằm ở KEY tới khi có kiếp mới */ }
      this.run = undefined;
      this.message = `Kiếp cũ thuộc thế giới khác, bản gốc được giữ ở ${LOST}.`;
    }
  }

  private fits(run: RunState): boolean {
    return run.worldId === this.world.def.id && this.world.places.has(run.place);
  }
  private ctx(run: RunState): Ctx {
    return { run, rng: new Rng(run.rng), events: this.events, world: this.world, news: new Map() };
  }

  subscribe(fn: () => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }
  private emit(): void {
    for (const fn of this.listeners) fn();
  }

  /** Tab khác vừa ghi bản lưu: tab này ngừng ghi để không đè tiến trình mới hơn. */
  lock(): void {
    this.locked = true;
    this.message = 'Game đang mở ở tab khác. Hãy tải lại trang này để chơi tiếp.';
    this.emit();
  }

  private act(fn: (ctx: Ctx) => void, fighting = false): boolean {
    if (this.locked) return false;
    this.message = undefined;
    this.outcome = undefined;
    let ok = false;
    try {
      if (!this.run) throw new PlayerError('Chưa có kiếp nào.');
      if (this.run.dead) throw new PlayerError('Kiếp này đã hết.');
      if (this.run.battle && !fighting) throw new PlayerError('Đang giao chiến.');
      const run = structuredClone(this.run);
      const ctx = this.ctx(run);
      fn(ctx);
      this.commit(run);
      this.outcome = ctx.outcome;
      ok = true;
    } catch (e) {
      if (!(e instanceof PlayerError)) {
        this.message = 'Có lỗi, hành động vừa rồi đã được hoàn tác.';
        this.emit();
        throw e;
      }
      this.message = e.message;
    }
    this.emit();
    return ok;
  }

  private commit(run: RunState): void {
    this.run = run;
    if (!save(this.store, run)) this.message = 'Không ghi được bản lưu (bộ nhớ trình duyệt đầy hoặc bị chặn).';
  }

  newRun(o: NewRun, setup?: (run: RunState) => void): void {
    if (this.locked) return;
    const run = createRun(o, this.world);
    discover(run, this.world, run.place);
    syncWorld(this.ctx(run));
    setup?.(run);
    this.message = undefined;
    this.commit(run);
    this.emit();
  }
  cultivate(years: number): boolean {
    return this.act((c) => {
      if (c.run.active) throw new PlayerError('Đang có việc dở.');
      afterSeclusion(c, cultivate(c, years));
    });
  }
  rest(years: number): boolean {
    return this.act((c) => {
      if (c.run.active) throw new PlayerError('Đang có việc dở.');
      afterSeclusion(c, rest(c, years));
    });
  }
  breakthrough(): boolean {
    return this.act((c) => {
      if (c.run.active) throw new PlayerError('Đang có việc dở.');
      breakthrough(c);
      openDue(c);
    });
  }
  explore(): boolean {
    return this.act(explore);
  }
  choose(index: number): boolean {
    return this.act((c) => choose(c, index));
  }
  visit(id: string): boolean {
    return this.act((c) => {
      const n = c.run.npcs[id];
      if (!n?.alive || n.place !== c.run.place) throw new PlayerError('Người này không ở đây.');
      meet(c, id);
    });
  }
  travel(to: string): boolean {
    return this.act((c) => {
      travel(c, to);
      openDue(c);
    });
  }
  battle(act: BattleAct): boolean {
    return this.act((c) => battleAct(c, act), true);
  }
  huntBlock(): string | undefined {
    return this.run ? huntBlock(this.run, this.world) : 'Chưa có kiếp nào.';
  }
  hunt(): boolean {
    return this.act((c) => {
      const why = huntBlock(c.run, c.world);
      if (why) throw new PlayerError(why);
      passTime(c, huntYears(c.run.player.realm));
      if (!c.run.dead) startHunt(c);
    });
  }
  sparBlock(id: string): string | undefined {
    return this.run ? sparBlock(this.run, id) : 'Chưa có kiếp nào.';
  }
  spar(id: string): boolean {
    return this.act((c) => {
      const why = sparBlock(c.run, id);
      if (why) throw new PlayerError(why);
      passTime(c, sparYears(c.run.player.realm));
      if (c.run.dead) return;
      const n = c.run.npcs[id];
      if (!n?.alive || n.place !== c.run.place) throw new PlayerError('Người này vừa rời đi.');
      startSpar(c, id);
    });
  }
  useItem(id: string): boolean {
    return this.act((c) => {
      const item = this.items.get(id), p = c.run.player;
      if (!item || !(p.bag[id] > 0)) throw new PlayerError('Không có vật này.');
      if (!item.use && !item.flag) throw new PlayerError('Vật này không dùng trực tiếp được.');
      if (item.flag && c.run.flags[item.flag]) throw new PlayerError('Dược lực lần trước vẫn còn.');
      c.outcome = { title: item.name, choice: 'Dùng', text: [], changes: [], items: [] };
      giveItem(c, id, -1);
      if (item.flag) c.run.flags[item.flag] = true;
      applyEffects(c, item.use);
    });
  }
  /** Cỡ linh thạch của sự kiện ở cảnh giới hiện tại. */
  unit(): number {
    return this.run ? unit(this.run) : 1;
  }
  price(id: string): number {
    return this.run ? (this.items.get(id)?.price ?? 0) * unit(this.run) : 0;
  }
  sell(id: string): boolean {
    return this.act((c) => {
      if (!MARKETS.includes(this.world.place(c.run.place).kind)) throw new PlayerError('Phải tới trấn, thành hoặc phường thị mới bán được.');
      if (!(c.run.player.bag[id] > 0)) throw new PlayerError('Không có vật này.');
      giveItem(c, id, -1);
      c.run.player.stones += this.price(id);
    });
  }
  exportSave(): string | undefined {
    return this.run && pack(this.run);
  }
  importSave(text: string): void {
    if (this.locked) return;
    this.message = undefined;
    try {
      const run = unpack(text);
      if (!this.fits(run)) throw new Error('Bản lưu thuộc thế giới khác.');
      this.commit(run);
    } catch (e) {
      this.message = e instanceof Error ? e.message : String(e);
    }
    this.emit();
  }
}
