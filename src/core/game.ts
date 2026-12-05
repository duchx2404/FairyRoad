// Cửa duy nhất để đổi trạng thái. Mỗi hành động chạy trên bản sao; lỗi thì bỏ bản sao, coi như chưa xảy ra.
import { battleAct, huntBlock, sparBlock, startHunt, startNamed, startSpar } from './battle.ts';
import { cuopNguoi, fuse, tachCot } from './hon_cot.ts';
import { ngungDan } from './hon_dan.ts';
import { HON_THU_CO_TEN } from '../data/hon_su/hon_thu.ts';
import type { BattleAct } from './battle-types.ts';
import { breakthrough, cultivate, passTime, rest } from './cultivation.ts';
import { afterSeclusion, applyEffects, choose, eventItem, explore, giveItem, openDue, unit, validateEvents, type Effect, type EventDef } from './events.ts';
import { askBook, askBookBlock, doHomeJob, homeJobs, type HomeJobView } from './home.ts';
import { auctionAct, auctionEnter, auctionInfo, auctionView, buyBook, shelf, shopLevel, type AuctionAct, type AuctionInfo, type AuctionView, type Shelf } from './market.ts';
import { meet } from './npc.ts';
import { syncWorld } from './people.ts';
import { keyed, Rng } from './rng.ts';
import { KEY, load, LOST, openSave, pack, save, type Store } from './save.ts';
import { doSectJob, examInfo, leaveSect, library, sectJobs, takeBook, takeExam, type ExamInfo, type LibraryView, type SectJob, type SectJobId } from './sect.ts';
import { equip, equipBlock, inUse, learn, learnBlock, unequip } from './study.ts';
import { addLog, createRun, PlayerError, type Ctx, type NewRun, type Outcome, type RunState } from './state.ts';
import { absorb, absorbPlan, fitBlock, fitCap, ringColor, type AbsorbPlan, type Day } from './hon_su.ts';
import { discover, travel } from './travel.ts';
import type { World } from './world.ts';
import { potency } from '../data/items.ts';
import { REALMS } from '../data/realms.ts';

export interface ItemDef {
  id: string;
  name: string;
  about: string;
  price: number; // giá bán cho tiệm, tuyệt đối
  kind?: 'duoc' | 'lieu' | 'sach';
  base?: string; // mã gốc, chung cho bốn phẩm
  grade?: number; // phẩm 1..4
  book?: string; // mã sách trong data/books.ts
  use?: Effect[];
  flag?: string; // dùng một lần, giữ hiệu lực tới khi xài
  /** Công dụng trong trận: hồi, dựng khiên (phần khí huyết tối đa), xoá hoảng sợ, mê hoặc, câm lặng. */
  fight?: { heal?: number; shield?: number; clear?: boolean };
}

/** Số năm mất cho một lần săn yêu, một lần luận bàn, theo nhịp cảnh giới. */
export const huntYears = (realm: number): number => 0.1 * REALMS[realm].turn;
export const sparYears = (realm: number): number => Math.max(0.02, 0.02 * REALMS[realm].turn);

/** Nơi bán được đồ; sách chỉ bán được ở phường thị, thành, kinh đô. */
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
    if (run.worldId !== this.world.def.id || !this.world.places.has(run.place)) return false;
    // Phần nâng cấp cần bản đồ: cờ ký danh bản cũ lưu tên nơi, và thôn khởi đầu.
    const sect = run.flags.ky_danh;
    if (sect !== undefined && !this.world.places.has(String(sect))) {
      const id = this.world.def.places.find((p) => p.kind === 'tong' && p.name === sect)?.id;
      if (id) run.flags.ky_danh = id; else delete run.flags.ky_danh;
    }
    run.home ??= keyed(run.seed, 'start').pick(this.world.def.starts ?? []) ?? this.world.def.start;
    return true;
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

  private act(fn: (ctx: Ctx) => void, fighting = false, bidding = false, ring = false): boolean {
    if (this.locked) return false;
    this.message = undefined;
    this.outcome = undefined;
    let ok = false;
    try {
      if (!this.run) throw new PlayerError('Chưa có kiếp nào.');
      if (this.run.dead) throw new PlayerError('Kiếp này đã hết.');
      if (this.run.battle && !fighting) throw new PlayerError('Đang giao chiến.');
      if (this.run.auction && !bidding) throw new PlayerError('Đang dự đấu giá.');
      const run = structuredClone(this.run);
      const ctx = this.ctx(run);
      // Hồn hoàn chỉ chờ tới việc kế tiếp: làm việc khác là để nó tan. Hồn thú có tên vừa gặp cũng bỏ đi.
      if (run.vong && !ring) {
        addLog(ctx, `Hồn hoàn ${ringColor(run.vong.nam)} của ${run.vong.ten} tan mất.`);
        delete run.vong;
      }
      if (run.thuTen && !ring) delete run.thuTen;
      if (run.cuopCot && !ring) delete run.cuopCot;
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
      breakthrough(c); // hậu quả tới hạn để việc sau mở, cho kịp xem kết quả xung kích
    });
  }
  explore(): boolean {
    return this.act(explore);
  }
  /** Hồn hoàn đang chờ: hấp thu hay để tan. */
  absorbPlan(day: Day = 1): AbsorbPlan | undefined {
    return this.run?.vong && absorbPlan(this.run, this.run.vong, day);
  }
  /** Hồn thú có tên vừa gặp: đánh, hay lặng lẽ rút (mỗi kiếp mỗi con chỉ gặp một lần). */
  meetNamed(fight: boolean): boolean {
    return this.act((c) => {
      const id = c.run.thuTen;
      if (!id) throw new PlayerError('Không có hồn thú nào trước mặt.');
      delete c.run.thuTen;
      const t = HON_THU_CO_TEN.find((x) => x.id === id)!;
      if (fight) startNamed(c, id);
      else addLog(c, `Lặng lẽ rút khỏi lãnh địa của ${t.ten}.`);
    }, false, false, true);
  }
  /** Dung hợp khối hồn cốt thứ i trong túi. */
  fuseBone(i: number): boolean {
    return this.act((c) => {
      if (c.run.active) throw new PlayerError('Đang có việc dở.');
      fuse(c, i);
    });
  }
  /** Đầy cấp 99: bế quan ngưng tụ một viên hồn đan (có thể hỏng). */
  condense(): boolean {
    return this.act((c) => {
      if (c.run.active) throw new PlayerError('Đang có việc dở.');
      ngungDan(c);
    });
  }
  /** Kẻ vừa thua còn mang hồn cốt: cướp khối thứ i, hoặc (không có i) thôi. */
  robBone(i?: number): boolean {
    return this.act((c) => {
      if (!c.run.cuopCot) throw new PlayerError('Không có ai để cướp.');
      if (i === undefined) {
        addLog(c, 'Ngươi bỏ đi, không đụng tới hồn cốt của kẻ thua.');
        delete c.run.cuopCot;
      } else cuopNguoi(c, i);
    }, false, false, true);
  }
  /** Tự tách khối hồn cốt ở vị trí vi, cất lại vào túi; bị thương theo vị trí. */
  detachBone(vi: number): boolean {
    return this.act((c) => {
      if (c.run.active) throw new PlayerError('Đang có việc dở.');
      tachCot(c, vi, 'tu');
    });
  }
  /** day: 1 = võ hồn chính, 2 = võ hồn song sinh. */
  absorb(take: boolean, day: Day = 1): boolean {
    return this.act((c) => absorb(c, take, day), false, false, true);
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
  /** fit: hồn sư tìm con vừa vòng hồn hoàn kế tiếp, mất gấp ba thời gian. */
  hunt(fit = false): boolean {
    return this.act((c) => {
      const why = huntBlock(c.run, c.world);
      if (why) throw new PlayerError(why);
      const cap = fit ? fitCap(c.run) : undefined;
      if (fit && !cap) throw new PlayerError('Chỉ tìm con vừa vòng kế khi đã tới bình cảnh.');
      if (cap && fitBlock(c.run, c.world)) throw new PlayerError(fitBlock(c.run, c.world)!);
      passTime(c, huntYears(c.run.player.realm) * (fit ? 3 : 1));
      if (!c.run.dead) startHunt(c, cap);
    });
  }
  /** Niên hạn an toàn của vòng kế tiếp nếu đang ở bình cảnh. */
  fitCap(): number | undefined {
    return this.run && fitCap(this.run);
  }
  fitBlock(): string | undefined {
    return this.run ? fitBlock(this.run, this.world) : 'Chưa có kiếp nào.';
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
      // Thời gian đã trôi thật: người ấy đi mất thì kể lại, không hoàn tác để khỏi bấm mãi không được.
      if (!n?.alive || n.place !== c.run.place) c.outcome = { title: 'Luận bàn', choice: n?.name ?? '', text: ['Chờ tới hẹn thì đối phương đã rời đi.'], changes: [], items: [] };
      else startSpar(c, id);
    });
  }
  // ---------- Sở học ----------
  learnBlock(id: string): string | undefined {
    return this.run ? this.busy() ?? learnBlock(this.run, id) : 'Chưa có kiếp nào.';
  }
  learn(id: string): boolean {
    return this.act((c) => learn(c, id));
  }
  equipBlock(id: string): string | undefined {
    return this.run ? this.busy() ?? equipBlock(this.run, id) : 'Chưa có kiếp nào.';
  }
  equip(id: string): boolean {
    return this.act((c) => equip(c, id));
  }
  unequip(id: string): boolean {
    return this.act((c) => unequip(c, id));
  }
  /** Đang trong trận hay phiên đấu giá. */
  private busy(): string | undefined {
    return this.run?.battle ? 'Đang giao chiến.' : this.run?.auction ? 'Đang dự đấu giá.' : undefined;
  }

  // ---------- Nguồn sách ----------
  homeJobs(): HomeJobView[] {
    return this.run ? homeJobs(this.run) : [];
  }
  homeJob(id: string): boolean {
    return this.act((c) => doHomeJob(c, id));
  }
  shelf(): Shelf | undefined {
    return this.run && shelf(this.run, this.world);
  }
  buyBook(id: string): boolean {
    return this.act((c) => buyBook(c, id));
  }
  /** Lịch đấu giá ở chỗ đang đứng, hoặc ở một nơi đã tới. */
  auctionInfo(place?: string): AuctionInfo | undefined {
    return this.run && auctionInfo(this.run, this.world, place);
  }
  auctionEnter(): boolean {
    return this.act(auctionEnter);
  }
  auctionView(): AuctionView | undefined {
    return this.run && auctionView(this.run, this.world);
  }
  auction(act: AuctionAct): boolean {
    return this.act((c) => auctionAct(c, act), false, true);
  }
  library(): LibraryView | undefined {
    return this.run && library(this.run, this.world);
  }
  takeBook(id: string): boolean {
    return this.act((c) => takeBook(c, id));
  }
  exam(): ExamInfo | undefined {
    return this.run && examInfo(this.run, this.world);
  }
  takeExam(): boolean {
    return this.act(takeExam);
  }
  leaveSect(): boolean {
    return this.act(leaveSect);
  }
  sectJobs(): SectJob[] {
    return this.run ? sectJobs(this.run, this.world) : [];
  }
  sectJob(id: SectJobId): boolean {
    return this.act((c) => doSectJob(c, id));
  }
  askBookBlock(npc: string): string | undefined {
    return this.run ? this.busy() ?? askBookBlock(this.run, npc, this.world) : 'Chưa có kiếp nào.';
  }
  askBook(npc: string): boolean {
    return this.act((c) => askBook(c, npc));
  }

  useItem(id: string): boolean {
    return this.act((c) => {
      const item = this.items.get(id), p = c.run.player;
      if (!item || !(p.bag[id] > 0)) throw new PlayerError('Không có vật này.');
      if (!item.use && !item.flag) throw new PlayerError('Vật này không dùng trực tiếp được.');
      if (item.flag && c.run.flags[item.flag]) throw new PlayerError('Dược lực lần trước vẫn còn.');
      const k = potency(id, p.realm);
      c.outcome = { title: item.name, choice: 'Dùng', text: [], changes: [], items: [] };
      giveItem(c, id, -1);
      if (item.flag) c.run.flags[item.flag] = item.flag === 'phaCanh' ? Math.round(0.08 * k * 1e4) / 1e4 : true;
      applyEffects(c, k === 1 ? item.use : item.use?.map((e) => ('add' in e ? { ...e, add: Math.round(e.add * k * 1e3) / 1e3 } : e)));
    });
  }
  /** Cỡ linh thạch của sự kiện ở chỗ đang đứng. */
  unit(): number {
    return this.run ? unit(this.run, this.world) : 1;
  }
  /** Tên vật mà chuyện ở chỗ đang đứng đòi hoặc cho, kèm phẩm. */
  eventItemName(id: string): string {
    return this.items.get(this.run ? eventItem(this.run, this.world, id) : id)?.name ?? id;
  }
  /** Giá tiệm trả cho một vật. */
  price(id: string): number {
    return this.items.get(id)?.price ?? 0;
  }
  sellBlock(id: string): string | undefined {
    const run = this.run, item = this.items.get(id);
    if (!run || !item || !(run.player.bag[id] > 0)) return 'Không có vật này.';
    const kind = this.world.place(run.place).kind;
    if (item.kind === 'sach' && !shopLevel(kind)) return 'Sách chỉ bán được ở phường thị, thành, kinh đô.';
    if (!MARKETS.includes(kind)) return 'Phải tới trấn, thành hoặc phường thị mới bán được.';
    if (inUse(run.player, id) && run.player.bag[id] <= 1) return 'Sách đang vận hành.';
    return undefined;
  }
  sell(id: string): boolean {
    return this.act((c) => {
      const why = this.sellBlock(id);
      if (why) throw new PlayerError(why);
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
      const { run, warning } = openSave(text);
      if (!run || !this.fits(run)) throw new Error('Bản lưu thuộc thế giới khác.');
      this.message = warning;
      this.commit(run);
    } catch (e) {
      this.message = e instanceof Error ? e.message : String(e);
    }
    this.emit();
  }
}
