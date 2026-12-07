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
import { addLog, createRun, PlayerError, type Ctx, type NewRun, type NpcState, type Outcome, type RunState } from './state.ts';
import { absorb, absorbPlan, fitBlock, fitCap, ringColor, type AbsorbPlan, type Day } from './hon_su.ts';
import { discover, diTiep, travel } from './travel.ts';
import { choRoiDoi, daiTaiDanh, daiTaiInfo, diHoc, diHocInfo, moiBlock, moiVaoDoi, nhapHoc, nhapHocInfo, thaySan, thaySanInfo, thoiHoc, type DaiTai, type DiHoc, type NhapHoc, type ThaySan } from './hoc_vien.ts';
import type { Huong } from '../data/hon_su/kieu.ts';
import { banCot, banCotBlock, dangMac, hacCot, hangAt, mac, macBlock, mua, muaCot, thao, type CotBan } from './cho.ts';
import { roundTien } from './tien.ts';
import { dangKy, dauHonInfo, khieuChien, lenDai, thachBlock, type DauHonInfo } from './dau_hon.ts';
import { doiCong, ghiTenLucSinh, giaNhap, hoSanInfo, khoTong, lamViec, nhoHoSan, roiTong, thangBac, thangBlock, tongInfo, viecList, type DoiHang, type HoSanInfo, type TongInfo, type Viec, type ViecId } from './tong_hs.ts';
import { ghiTroChuyen, troChuyenBlock } from './tro_chuyen.ts';
import { chungKien, datLaiTruyen, doiHinh, seQua, GIAI_DOC_TIME, giaiDoc, HAI_THAN_TIME, giaiDocInfo, haiThanInfo, mocTai, mocXem, nhanHaiThan, tangTuongTu, thatQuaiInfo, tuLapDoi, tuongTuInfo, vaoThatQuai, XEM_TIME } from './truyen.ts';
import type { MocDef } from '../data/hon_su/dau_la_1.ts';
import { CAU_TU_TIME, cauTu, cauTuBlock, doiDiCung, ketBlock, ketDaoLu, quaBlock, tangQua } from './dao_lu.ts';
import { apBanDo } from './bien_co.ts';
import { ngungThanCach, thanCachPlan, type ThanCachPlan } from './than_cach.ts';
import { khaoInfo, songThan, songThanInfo, thuKhao, type KhaoInfo, type SongThanInfo } from './hai_than.ts';
import { haiHoaSat, hoaSatInfo, hoGia, hoGiaInfo, laSat, laSatInfo, type HoGiaInfo, type LaSatViec, type LaSatViecInfo } from './la_sat.ts';
import { deTuSan, deTuSanInfo, moiInfo, nhanMoi, type ThaySanBbd } from './de_tu.ts';
import { aNgan, aNganViec, hienTeAi, hienTeCho, layVongCho, phucKich, phucKichInfo, truySat, vongChoBlock, type ANganViec, type PhucKichInfo } from './hoa_hinh.ts';
import { anTienThao, bangHoaInfo, haiTienThao, HAI_TIME, nemHuyetTri, nemHuyetTriBlock, traHeoNham, type BangHoaInfo } from './tien_thao.ts';
import type { World } from './world.ts';
import { ghiDiCung, nhoSan, sanLenh, type NguoiDan } from './san.ts';
import { baoKho, layBaoKho, luyenTinhGiao, type BaoKho } from './the_chat.ts';
import { duaKyTuc, roiKyTuc } from './ky_tuc.ts';
import { thucTinhInfo, thucTinhViec, type ThucTinhInfo, type ViecThucTinh } from './le_thuc_tinh.ts';
import { potency } from '../data/items.ts';
import { REALMS } from '../data/realms.ts';

export interface ItemDef {
  id: string;
  name: string;
  about: string;
  price: number; // giá bán cho tiệm, tuyệt đối
  /** Hồn sư (src/data/hon_su/hang.ts): thuoc, vat_lieu, am_khi, vu_khi, giap, hdk (hồn đạo khí). */
  kind?: 'duoc' | 'lieu' | 'sach' | 'thuoc' | 'vat_lieu' | 'am_khi' | 'vu_khi' | 'giap' | 'hdk' | 'tinh_giao';
  base?: string; // mã gốc, chung cho bốn phẩm
  grade?: number; // phẩm 1..4
  book?: string; // mã sách trong data/books.ts
  use?: Effect[];
  flag?: string; // dùng một lần, giữ hiệu lực tới khi xài
  /** Công dụng trong trận: hồi, dựng khiên (phần khí huyết tối đa), xoá hoảng sợ, mê hoặc, câm lặng;
   *  hồn sư thêm: hồi hồn lực (phần tối đa), giải độc, ném một đòn (phần công), gây độc. */
  /** nguyen: không nhạt theo cảnh giới; docV: độc mỗi lượt theo phần công (mặc định 0,3). */
  fight?: { heal?: number; shield?: number; clear?: boolean; mp?: number; giai?: boolean; dmg?: number; doc?: boolean; aoe?: boolean; nguyen?: boolean; docV?: number };
  /** Hồn sư: tinh giao, bậc niên hạn (TINH_GIAO trong data/hon_su/hang.ts); dùng = luyện hóa (core/the_chat.ts). */
  tinhGiao?: number;
  /** Hồn sư: tiên thảo Băng Hỏa Lưỡng Nghi Nhãn (mã trong tien_thao.ts); dùng = ăn (core/tien_thao.ts). */
  tienThao?: string;
  /** Vật của thế giới hồn sư. */
  hs?: boolean;
  /** Hồn sư: giá mua ở tiệm (kim hồn tệ) và loại tiệm bán; nn = chỉ bán ở Nhật Nguyệt. */
  gia?: number;
  tiem?: 'thuoc' | 'binh' | 'hdk' | 'hac';
  nn?: boolean;
  /** Ám khí tự bắn trước trận sinh tử: phần công. */
  truoc?: number;
  /** Trang bị hồn sư: ô, cộng chỉ số (phần), hồn đạo khí: khiên đầu trận, một phát mỗi trận (phần công, cả đội), đi đường nhanh. */
  trang?: { o: 'vu_khi' | 'giap' | 'hdk'; /** Thần khí: không nhạt theo cảnh giới. */ than?: boolean; atk?: number; def?: number; speed?: number; shield?: number; dmg?: number; aoe?: boolean; di?: number };
}

/** Số năm mất cho một lần săn yêu, một lần luận bàn, theo nhịp cảnh giới. */
export const huntYears = (realm: number): number => 0.1 * REALMS[realm].turn;
export const sparYears = (realm: number): number => Math.max(0.02, 0.02 * REALMS[realm].turn);

/** Nơi bán được đồ; sách chỉ bán được ở phường thị, thành, kinh đô. */
export const MARKETS = ['kinh', 'thanh', 'tran', 'cho'];
/** Chờ người (choNguoi): xét lịch tới ngần này năm; không ai tới thì chờ ngần này năm rồi thôi. */
export const CHO_HAN = 1.5, CHO_KHONG = 1 / 12;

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
    apBanDo(this.world, this.run);
    if (this.run) { datLaiTruyen(this.run); traHeoNham(this.run); }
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
    apBanDo(this.world, run); // bản đồ đổi theo biến cố của kiếp này (bien_co.ts)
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
        // Hồn hoàn hiến tế (hoa_hinh.ts) không tan: cất lại.
        if (run.vong.hienTe && run.player.hs) (run.player.hs.vongCho ??= []).unshift(run.vong);
        else addLog(ctx, `Hồn hoàn ${ringColor(run.vong.nam)} của ${run.vong.ten} tan mất.`);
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
    } finally {
      apBanDo(this.world, this.run); // hoàn tác thì bản đồ về như kiếp đã lưu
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
    const tao = { ...(o.xuatThan && { xuatThan: o.xuatThan }), ...(o.tuChat && { tuChat: { ...o.tuChat } }), ...(o.hinhBo && { hinhBo: o.hinhBo }) };
    run.tao = tao; // rỗng = mọi thứ trời gieo
    discover(run, this.world, run.place);
    syncWorld(this.ctx(run));
    // Đích hệ của tộc giữ tông: sinh ra đã có tên trong tông.
    if (run.player.hs) ghiTenLucSinh(this.ctx(run));
    // setup (bản thử, kịch bản) có thể đổi năm: đặt lại chỗ ở, cấp nhân vật truyện theo năm ấy (người đi đường như Tiểu Vũ).
    if (setup) { const nam = run.year; setup(run); if (run.year !== nam) datLaiTruyen(run); }
    this.message = undefined;
    this.commit(run);
    apBanDo(this.world, run);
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
  /** Tự thành thần: bế quan ngưng tụ thần cách (than_cach.ts). */
  thanCachPlan(thao?: string): ThanCachPlan | undefined {
    return this.run && thanCachPlan(this.run, thao);
  }
  ngungThanCach(ten: string, thao?: string): boolean {
    return this.act((c) => ngungThanCach(c, ten, thao));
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
    return this.act((c) => {
      choose(c, index);
      this.diTiep(c);
    });
  }
  /** Chuyến đi bị chặn giữa đường mà chuyện đã xong (chọn xong, đánh xong): đi nốt tới đích (user 2026-12-07). */
  private diTiep(c: Ctx): void {
    if (!diTiep(c)) return;
    openDue(c);
    truySat(c);
  }
  visit(id: string): boolean {
    return this.act((c) => {
      const n = c.run.npcs[id];
      if (!n?.alive || n.an || n.place !== c.run.place) throw new PlayerError('Người này không ở đây.');
      meet(c, id);
    });
  }
  /** hoi: hỏi đường mà đi (lệnh gõ chữ), qua được nơi chưa từng tới. */
  travel(to: string, hoi = false): boolean {
    return this.act((c) => {
      travel(c, to, hoi);
      openDue(c);
      truySat(c);
    });
  }
  battle(act: BattleAct): boolean {
    return this.act((c) => {
      battleAct(c, act);
      this.diTiep(c);
    }, true);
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
  /** Lệnh gõ chữ: săn ở chỗ đang đứng, lần theo đúng loài (nếu có), có người đi cùng (san.ts). */
  sanLenh(loai: string | undefined, cung: readonly string[] = []): boolean {
    return this.act((c) => sanLenh(c, loai, cung));
  }
  /** Lễ thức tỉnh trong game (kiếp bắt đầu 5 tuổi; le_thuc_tinh.ts). */
  thucTinhInfo(): ThucTinhInfo | undefined {
    return this.run && thucTinhInfo(this.run);
  }
  thucTinhViec(viec: ViecThucTinh): boolean {
    return this.act((c) => thucTinhViec(c, viec));
  }
  /** Chơi lại từ đầu kiếp này: giữ tên, giới tính, thân phận (seed); hồn sư người thường bắt đầu lại 5 tuổi, chưa thức tỉnh. */
  choiLai(): boolean {
    const run = this.run;
    if (!run || this.locked) return false;
    const p = run.player, hoaHinh = p.origin === 'hs:hoa_hinh' ? p.hs?.vh : undefined;
    // Giữ xuất thân, tư chất, mẫu hình đã chọn lúc tạo kiếp (user 2026-12-07: chơi lại mà đổi xuất thân, chỉ số là sai).
    // Kiếp tạo trước khi có run.tao: xuất thân, tộc lấy từ thân thế; chưa hấp thu hồn hoàn, hồn cốt thì chỉ số hiện tại là chỉ số gốc.
    const xt = p.origin.startsWith('hs:') ? p.origin.slice(3) : p.origin;
    const cu = { xuatThan: p.hs?.toc && xt !== 'hoa_hinh' ? `${xt}:${p.hs.toc}` : xt, ...(p.hs && !p.hs.rings.length && !p.hs.cot?.some(Boolean) && { tuChat: { ...p.stats } }) };
    const tao = run.tao ?? cu;
    this.newRun({ seed: run.seed, name: p.name, gender: p.gender, ...(hoaHinh ? { hoaHinh } : p.hs && { nho: true }), ...tao, ...(p.hinhBo && { hinhBo: p.hinhBo }) });
    return true;
  }
  /** Bảo khố gia tộc của người chơi (đích hệ, chi thứ đại gia tộc): hàng, số kim gia tộc còn chi được tháng này. */
  baoKho(): BaoKho | undefined {
    return this.run && baoKho(this.run);
  }
  /** Nhờ người trong tộc điều động ngần này món (gia tộc trả, trong hạn mức tháng). */
  layBaoKho(id: string, so = 1): boolean {
    return this.act((c) => void layBaoKho(c, id, so));
  }
  /** Đứng ở chỗ này chờ một người (user 2026-12-07: "chờ Tiểu Vũ đi qua và làm quen"): người truyện có lịch tới / đi ngang đây
   *  trong CHO_HAN năm thì thời gian trôi tới lúc ấy và gặp; không thì chờ CHO_KHONG năm rồi thôi. */
  choNguoi(id: string): 'gap' | 'khong' | undefined {
    let kq: 'gap' | 'khong' = 'khong';
    const ok = this.act((c) => {
      const run = c.run, n = run.npcs[id];
      if (!n?.alive) throw new PlayerError('Người này không còn.');
      if (run.active) throw new PlayerError('Đang có việc dở.');
      const coMat = () => { const x = run.npcs[id]; return !!x?.alive && !x.an && x.place === run.place; };
      if (coMat()) { kq = 'gap'; return; }
      const noi = this.world.place(run.place).name, t = seQua(run, id, CHO_HAN), dau = run.year;
      passTime(c, t !== undefined ? t - run.year + 1e-6 : CHO_KHONG);
      kq = coMat() ? 'gap' : 'khong';
      const ngay = Math.max(1, Math.round((run.year - dau) * 360));
      addLog(c, kq === 'gap' ? `Chờ ở ${noi} ${ngay} ngày thì gặp ${n.name} đi ngang qua.` : `Chờ ở ${noi} ${ngay} ngày, không thấy ${n.name} đi qua.`, kq === 'gap' ? 'mark' : undefined);
    });
    return ok ? kq : undefined;
  }
  /** Ghi một lượt trò chuyện với NPC (lời NPC do Ollama viết ở giao diện); không mất thời gian, không làm tan hồn hoàn. */
  troChuyen(id: string, ta: string, nv: { loi: string; cu?: string; haoCam: number }): number | undefined {
    let doi: number | undefined;
    const ok = this.act((c) => { doi = ghiTroChuyen(c, id, ta, nv); }, false, false, true);
    return ok ? doi : undefined;
  }
  troChuyenBlock(id: string): string | undefined {
    return this.run ? troChuyenBlock(this.run, id) : 'Chưa có kiếp nào.';
  }
  /** Đổi mẫu hình anime của người chơi (chỉ đổi hình): làm lúc nào cũng được, kể cả trong trận, không làm tan hồn hoàn. */
  doiHinh(bo: string): boolean {
    return this.act((c) => doiHinh(c, bo), true, true, true);
  }
  /** Thánh Tử: đưa người đang ở cùng chỗ về ở ký túc xá riêng (ky_tuc.ts). */
  duaKyTuc(id: string): boolean {
    return this.act((c) => duaKyTuc(c, id));
  }
  /** Cho người đang ở ký túc xá riêng rời đi. */
  roiKyTuc(id: string): boolean {
    return this.act((c) => roiKyTuc(c, id));
  }
  /** Lệnh gõ chữ: ghi những người quen đã rủ đi săn cùng (đi theo người chơi tới khi vào trận). */
  ghiDiCung(ids: readonly string[]): boolean {
    return this.act((c) => ghiDiCung(c, ids));
  }
  /** Lệnh gõ chữ: nhờ thầy / trưởng lão / Giáo Hoàng dẫn đi săn đúng loài; niên hạn, hướng tự chọn nếu không nói. */
  nhoSan(ai: NguoiDan, loai: string, nam?: number, huong?: Huong, thayId?: string): boolean {
    return this.act((c) => nhoSan(c, ai, loai, nam, huong, thayId));
  }
  // ---------- Học viện (hồn sư) ----------
  nhapHocInfo(): NhapHoc | undefined {
    return this.run && nhapHocInfo(this.run, this.world);
  }
  nhapHoc(cong = false): boolean {
    return this.act((c) => nhapHoc(c, cong));
  }
  /** Thư tiến cử đi học sơ cấp ở thôn quê nhà, sau lễ thức tỉnh. */
  diHocInfo(): DiHoc | undefined {
    return this.run && diHocInfo(this.run, this.world);
  }
  diHoc(cach: 'cong' | 'phi' | 'khong'): boolean {
    return this.act((c) => diHoc(c, cach));
  }
  thoiHoc(): boolean {
    return this.act(thoiHoc);
  }
  thaySanInfo(): ThaySan | undefined {
    return this.run && thaySanInfo(this.run, this.world);
  }
  thaySan(loai: string, nam: number, huong: Huong): boolean {
    return this.act((c) => thaySan(c, loai, nam, huong));
  }
  daiTaiInfo(): DaiTai | undefined {
    return this.run && daiTaiInfo(this.run, this.world);
  }
  daiTai(): boolean {
    return this.act(daiTaiDanh);
  }
  // ---------- Tuyến truyện Đấu La 1 (hồn sư) ----------
  /** Chuyện lớn đang diễn ra ở chỗ đang đứng. */
  mocTai(): MocDef[] {
    return this.run && !this.run.dead ? mocTai(this.run, this.run.place) : [];
  }
  /** Giải độc giúp nhân vật truyện mang độc (cơ duyên kết giao); undefined = người này không cần. */
  giaiDocInfo(id: string): { thuoc?: string; block?: string } | undefined {
    return this.run && giaiDocInfo(this.run, id);
  }
  giaiDoc(id: string): boolean {
    return this.act((c) => {
      const info = giaiDocInfo(c.run, id);
      if (!info) throw new PlayerError('Người này không cần giải độc.');
      if (info.block) throw new PlayerError(info.block);
      passTime(c, GIAI_DOC_TIME);
      if (!c.run.dead) giaiDoc(c, id);
    });
  }
  /** Băng Hỏa Lưỡng Nghi Nhãn: cây còn, độc hoa vòng ngoài, lý do chưa vào được. */
  bangHoaInfo(): BangHoaInfo | undefined {
    return this.run && bangHoaInfo(this.run);
  }
  haiTienThao(id: string): boolean {
    return this.act((c) => {
      const info = bangHoaInfo(c.run);
      if (info?.block) throw new PlayerError(info.block);
      passTime(c, HAI_TIME);
      if (!c.run.dead) haiTienThao(c, id);
    });
  }
  nemHuyetTriBlock(): string | undefined {
    return this.run ? nemHuyetTriBlock(this.run) : 'Chưa có kiếp nào.';
  }
  nemHuyetTri(): boolean {
    return this.act(nemHuyetTri);
  }
  // ---------- Đạo lữ (hồn sư) ----------
  ketBlock(id: string): string | undefined {
    return this.run ? ketBlock(this.run, id) : 'Chưa có kiếp nào.';
  }
  ketDaoLu(id: string): boolean {
    return this.act((c) => ketDaoLu(c, id));
  }
  doiDiCung(id: string): boolean {
    return this.act((c) => doiDiCung(c, id));
  }
  quaBlock(id: string): string | undefined {
    return this.run ? quaBlock(this.run, id) : 'Chưa có kiếp nào.';
  }
  tangQua(id: string): boolean {
    return this.act((c) => tangQua(c, id));
  }
  cauTuBlock(id: string): string | undefined {
    return this.run ? cauTuBlock(this.run, id) : 'Chưa có kiếp nào.';
  }
  /** Ở cùng đạo lữ một năm: một nửa khả năng có con. */
  cauTu(id: string): boolean {
    return this.act((c) => {
      const why = cauTuBlock(c.run, id);
      if (why) throw new PlayerError(why);
      passTime(c, CAU_TU_TIME);
      if (c.run.dead) return;
      if (!c.run.npcs[id]?.alive) throw new PlayerError('Đạo lữ đã mất.');
      cauTu(c, id);
    });
  }
  tuongTuInfo(id: string): { block?: string } | undefined {
    return this.run && tuongTuInfo(this.run, id);
  }
  tangTuongTu(id: string): boolean {
    return this.act((c) => tangTuongTu(c, id));
  }
  /** Năm 1006 ở Sử Lai Khắc: gia nhập Thất Quái (duBi = người lùi làm dự bị) hay tự lập đội. */
  thatQuaiInfo(): { giu: NpcState[]; block?: string } | undefined {
    return this.run && thatQuaiInfo(this.run);
  }
  vaoThatQuai(duBi?: string): boolean {
    return this.act((c) => vaoThatQuai(c, duBi));
  }
  tuLapDoi(): boolean {
    return this.act(tuLapDoi);
  }
  haiThanInfo(): { block?: string } | undefined {
    return this.run && haiThanInfo(this.run);
  }
  nhanHaiThan(): boolean {
    return this.act((c) => {
      const info = haiThanInfo(c.run);
      if (info?.block) throw new PlayerError(info.block);
      passTime(c, HAI_THAN_TIME);
      if (!c.run.dead) nhanHaiThan(c);
    });
  }
  // ---------- Hải Thần Cửu Khảo, Song Thần (hai_than.ts) ----------
  khaoInfo(): KhaoInfo | undefined {
    return this.run && khaoInfo(this.run);
  }
  thuKhao(): boolean {
    return this.act(thuKhao);
  }
  songThanInfo(): SongThanInfo | undefined {
    return this.run && songThanInfo(this.run);
  }
  songThan(): boolean {
    return this.act(songThan);
  }
  // ---------- Nhánh Võ Hồn Điện: cứu Bỉ Bỉ Đông (la_sat.ts) ----------
  laSatInfo(): LaSatViecInfo[] {
    return this.run ? laSatInfo(this.run) : [];
  }
  laSat(viec: LaSatViec): boolean {
    return this.act((c) => laSat(c, viec));
  }
  hoaSatInfo(): { doc: number; block?: string } | undefined {
    return this.run && hoaSatInfo(this.run);
  }
  haiHoaSat(): boolean {
    return this.act(haiHoaSat);
  }
  hoGiaInfo(): HoGiaInfo | undefined {
    return this.run && hoGiaInfo(this.run);
  }
  hoGia(): boolean {
    return this.act(hoGia);
  }
  // ---------- Đệ tử Bỉ Bỉ Đông (de_tu.ts) ----------
  moiDeTuInfo(): { block?: string } | undefined {
    return this.run && moiInfo(this.run);
  }
  nhanMoiDeTu(nhan: boolean): boolean {
    return this.act((c) => nhanMoi(c, nhan));
  }
  deTuSanInfo(): ThaySanBbd | undefined {
    return this.run && deTuSanInfo(this.run);
  }
  deTuSan(loai: string, nam: number, huong: Huong): boolean {
    return this.act((c) => deTuSan(c, loai, nam, huong));
  }
  // ---------- Hồn thú hóa hình (hoa_hinh.ts) ----------
  phucKichInfo(): PhucKichInfo | undefined {
    return this.run && phucKichInfo(this.run);
  }
  phucKich(): boolean {
    return this.act(phucKich);
  }
  vongChoBlock(): string | undefined {
    return this.run ? vongChoBlock(this.run) : 'Chưa có kiếp nào.';
  }
  layVongCho(): boolean {
    return this.act(layVongCho);
  }
  aNganViec(): { viec: ANganViec; block?: string }[] {
    return this.run ? aNganViec(this.run) : [];
  }
  aNgan(viec: ANganViec): boolean {
    return this.act((c) => aNgan(c, viec));
  }
  hienTeAi(): NpcState[] {
    return this.run ? hienTeAi(this.run) : [];
  }
  hienTe(id: string): boolean {
    return this.act((c) => hienTeCho(c, id));
  }
  xemMoc(id: string): boolean {
    return this.act((c) => {
      if (c.run.active) throw new PlayerError('Đang có việc dở.');
      const m = mocXem(c.run, id);
      passTime(c, XEM_TIME);
      if (!c.run.dead) chungKien(c, m);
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

  /** so: số lượng (tinh giao luyện hóa nhiều viên một lần; vật khác dùng một). */
  useItem(id: string, so = 1): boolean {
    return this.act((c) => {
      const item = this.items.get(id), p = c.run.player;
      if (!item || !(p.bag[id] > 0)) throw new PlayerError('Không có vật này.');
      // Tiên thảo: ăn (tien_thao.ts).
      if (item.tienThao) return anTienThao(c, item.tienThao);
      // Tinh giao: luyện hóa, căn cốt tăng (the_chat.ts).
      if (item.tinhGiao !== undefined) return luyenTinhGiao(c, item, so);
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
    if (dangMac(run.player, id) && run.player.bag[id] <= 1) return 'Đang đeo, tháo ra trước.';
    return undefined;
  }
  sell(id: string): boolean {
    return this.act((c) => {
      const why = this.sellBlock(id);
      if (why) throw new PlayerError(why);
      giveItem(c, id, -1);
      c.run.player.stones = roundTien(c.run.player.stones + this.price(id));
    });
  }
  // ---------- Đấu hồn trường (hồn sư) ----------
  dauHonInfo(): DauHonInfo | undefined {
    return this.run && dauHonInfo(this.run, this.world);
  }
  dangKyDauHon(bietHieu: string): boolean {
    return this.act((c) => dangKy(c, bietHieu));
  }
  lenDai(cuoc = 0, ban?: string): boolean {
    return this.act((c) => lenDai(c, cuoc, ban));
  }
  thachBlock(id: string): string | undefined {
    return this.run ? thachBlock(this.run, this.world, id) : 'Chưa có kiếp nào.';
  }
  khieuChien(id: string, cuoc = 0): boolean {
    return this.act((c) => khieuChien(c, id, cuoc));
  }
  moiBlock(id: string): string | undefined {
    return this.run ? moiBlock(this.run, this.world, id) : 'Chưa có kiếp nào.';
  }
  moiVaoDoi(id: string): boolean {
    return this.act((c) => moiVaoDoi(c, id));
  }
  choRoiDoi(id: string): boolean {
    return this.act((c) => choRoiDoi(c, id));
  }
  // ---------- Tông môn, Võ Hồn Điện (hồn sư) ----------
  tongInfo(): TongInfo | undefined {
    return this.run && tongInfo(this.run, this.world);
  }
  giaNhap(): boolean {
    return this.act(giaNhap);
  }
  roiTong(): boolean {
    return this.act(roiTong);
  }
  thangBlock(): string | undefined {
    return this.run ? thangBlock(this.run, this.world) : 'Chưa có kiếp nào.';
  }
  thangBac(): boolean {
    return this.act(thangBac);
  }
  viecList(): Viec[] {
    return this.run ? viecList(this.run, this.world) : [];
  }
  lamViec(id: ViecId): boolean {
    return this.act((c) => lamViec(c, id));
  }
  khoTong(): DoiHang[] {
    return this.run ? khoTong(this.run, this.world) : [];
  }
  doiCong(id: string): boolean {
    return this.act((c) => doiCong(c, id));
  }
  hoSanInfo(): HoSanInfo | undefined {
    return this.run && hoSanInfo(this.run, this.world);
  }
  nhoHoSan(loai: string, nam: number, huong: Huong): boolean {
    return this.act((c) => nhoHoSan(c, loai, nam, huong));
  }
  // ---------- Chợ, trang bị (hồn sư) ----------
  hangAt(): ReturnType<typeof hangAt> {
    return this.run ? hangAt(this.run, this.world) : [];
  }
  mua(id: string): boolean {
    return this.act((c) => mua(c, id));
  }
  hacCot(): CotBan[] {
    return this.run ? hacCot(this.run, this.world) : [];
  }
  muaCot(i: number): boolean {
    return this.act((c) => muaCot(c, i));
  }
  banCotBlock(i: number): string | undefined {
    return this.run ? banCotBlock(this.run, this.world, i) : 'Chưa có kiếp nào.';
  }
  banCot(i: number): boolean {
    return this.act((c) => banCot(c, i));
  }
  macBlock(id: string): string | undefined {
    return this.run ? macBlock(this.run, id) : 'Chưa có kiếp nào.';
  }
  mac(id: string): boolean {
    return this.act((c) => mac(c, id));
  }
  thao(id: string): boolean {
    return this.act((c) => thao(c, id));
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
    apBanDo(this.world, this.run);
    this.emit();
  }
}
