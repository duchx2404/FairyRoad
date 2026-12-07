// Trạng thái một kiếp. Chỉ chứa dữ liệu JSON: không hàm, không Map/Set, không undefined trong mảng.
import { fromSeed, keyed, type Rng, type RngState } from './rng.ts';
import type { BattleState, El, PathId } from './battle-types.ts';
import type { Cot } from './hon_cot.ts';
import type { DongDoi, HocVienState } from './hoc_vien.ts';
import type { DauHonState } from './dau_hon.ts';
import type { TongState } from './tong_hs.ts';
import type { EventDef } from './events.ts';
import type { World } from './world.ts';
import { HINH_HS } from '../data/art_hon_su.ts';
import { skillBook } from '../data/books.ts';
import { EL_NAME } from '../data/els.ts';
import { ORIGIN_IDS, ORIGIN_LOOK, ORIGINS, rootName } from '../data/origins.ts';
import { playerEl } from '../data/paths.ts';
import { isHonSu, REALMS } from '../data/realms.ts';
import { thucTinh, thucTinhHoaHinh, voHon, XUAT_THAN, xuatThanName, type GieoVoHon, type HonSu, type Ring } from './thuc_tinh.ts';

export const SAVE_VERSION = 5;

export type Stat = 'can' | 'ngo' | 'than' | 'khi'; // căn cốt, ngộ tính, thần thức, khí vận
export type LifeKind = 'dot_pha' | 'that_bai' | 'qua_doi';

export interface Player {
  name: string;
  gender: 'nam' | 'nu';
  origin: string; // xuất thân; 'cu' = kiếp chuyển từ bản 3
  /** Dáng vẻ theo lối gần nhất. Lối đang theo thật sự: wayOf trong study.ts. */
  path: PathId;
  el: El;
  born: number;
  lifeBonus: number;
  stats: Record<Stat, number>;
  root: number; // hệ số tốc độ tu luyện của linh căn
  realm: number;
  stage: number;
  progress: number; // 0..1 tiểu cảnh giới hiện tại
  injury: number; // 0..100
  demon: number; // tâm ma 0..100
  stones: number;
  bag: Record<string, number>;
  scar: number; // vết tổn do xung kích hỏng 0..75, trừ tỉ lệ đột phá, chữa được
  books: Record<string, number>; // sách đã học → độ thuần 0,5..1
  mach: Mach; // sách đang vận hành
  /** Thế giới hồn sư: võ hồn, tiên thiên, hồn hoàn. Thế giới tu tiên không có. */
  hs?: HonSu;
  /** Bộ hình anime riêng (src/data/art_hon_su.ts), chỉ nhân vật truyện có; không có thì vẽ hình pixel theo lối. */
  hinh?: string;
  /** Mẫu hình anime người chơi chọn (pc_nam1…), giai đoạn g1/g2 theo tuổi (truyen.ts hinhTa). Không có thì vẽ pixel. */
  hinhBo?: string;
}

export interface Mach {
  tam?: string;
  than?: string;
  chieu: string[];
}

/** Phiên đấu giá đang dự. Hạn mức của khách khác không lưu: suy từ khoá theo món (xem market.ts). */
export interface AuctionState {
  place: string;
  term: number;
  at: number; // món thứ mấy
  price?: number; // giá đang đứng; chưa ai trả thì không có
  lead?: number; // khách đang dẫn, chỉ số trong rivals; người chơi không bao giờ dẫn khi tới lượt mình
  rivals: { name: string; npc?: string; purse?: number; out?: boolean }[]; // purse: số tiền người thật bỏ ra nổi
  lines: string[]; // lời kể trong phiên
  won: string[];
  paid: number;
}

/** Chuyện vừa xảy ra trong đời NPC; sự kiện có thể khớp vào đây. */
export interface LifeEvent {
  kind: LifeKind;
  year: number;
  ref?: string;
}

/** Điều NGƯỜI CHƠI biết về một NPC. Giao diện chỉ đọc từ đây, không đọc thẳng NpcState. */
export interface Known {
  year: number;
  realm: number;
  stage: number;
  place: string;
  dead: boolean;
  via: 'gap' | 'tin';
}

export interface NpcState {
  id: string;
  name: string;
  gender: 'nam' | 'nu';
  born: number;
  talent: number; // 0.3 .. 2
  /** Đạo cơ tổn hại: không thể đột phá đại cảnh giới nữa. */
  stuck?: boolean;
  realm: number;
  stage: number;
  home: string;
  place: string;
  faction?: string;
  alive: boolean;
  died?: number;
  cause?: string;
  affinity: number; // -100 .. 100
  /** Năm của mốc quyết định kế tiếp; mỗi mốc là một lần gieo riêng (xem npc.ts). */
  nextAt: number;
  ticks: number;
  since: number; // năm của mốc gần nhất
  life?: LifeEvent;
  known?: Known;
  /** Bộ đếm trần hảo cảm: nguồn → [kỳ, đã nhận]. */
  caps: Record<string, [number, number]>;
  /** Hồn sư: vị trí hồn cốt đã bị người chơi cướp (không còn trên người). */
  matCot?: number[];
  /** Nhân vật truyện (mã trong dau_la_1.ts): nơi ở, cấp, năm mất theo truyện, không tự tu (truyen.ts). */
  truyen?: string;
  /** Đang ẩn đi, không gặp được: lời kể thay chỗ ở. */
  an?: string;
  /** Võ hồn cố định (nhân vật truyện). */
  vh?: string;
  /** Đang giấu thân phận: lời tả bề ngoài; cấp, tên, thế lực đang là cái người ngoài thấy. */
  giau?: string;
  /** Nhân vật truyện đang ở trong chiến đội người chơi: đi theo người chơi, thoát tuyến truyện. */
  theo?: boolean;
  /** Đang ở ký túc xá riêng của Thánh Tử (ky_tuc.ts): nơi ấy; ở yên đó, nhân vật truyện thoát tuyến truyện. */
  kyTuc?: string;
  /** Đã kết giao với người chơi (cùng đánh hồn thú, được giải độc…): mời vào chiến đội được dù không học cùng trường. */
  ket?: boolean;
  /** Hồn thú hóa hình: năm bị lộ thân phận. */
  lo?: number;
  /** Hồn thú hóa hình đã ăn Tương Tư Đoạn Trường Hồng: che khí tức, không bị nhận ra. */
  tuongTu?: boolean;
  /** Đạo lữ của người chơi: năm kết (dao_lu.ts). */
  daoLu?: number;
  /** Đạo lữ đang đi cùng người chơi: theo người chơi khắp nơi, vào trận cùng; nhân vật truyện thì thoát truyện như người trong chiến đội. */
  diCung?: boolean;
  /** Con của người chơi: mã NPC người kia (đạo lữ). */
  con?: string;
  /** Hồn thú hóa hình đã hiến tế (hoa_hinh.ts): cho ai ('ta' = người chơi, hoặc mã nhân vật truyện). */
  hienTe?: string;
  /** Năm hồi sinh sau khi hiến tế. */
  hoiSinh?: number;
  /** Cấp cộng thêm (nhận hồn hoàn, hồn cốt hiến tế của người chơi hóa hình). */
  capThem?: number;
}

/** Một câu trong cuộc trò chuyện: ai nói (ta = người chơi, nv = NPC), lời, cử chỉ kèm theo (lời kể ngắn), năm. */
export interface CauChat {
  ai: 'ta' | 'nv';
  loi: string;
  cu?: string;
  nam: number;
}

export interface LogLine {
  year: number;
  text: string;
  tone?: 'good' | 'bad' | 'mark';
}

export interface ActiveEvent {
  id: string;
  npc?: string;
  npc2?: string;
  from?: string; // nơi chuỗi bắt đầu
}

/** Hậu quả chờ tới hạn. */
export interface Pending {
  id: string;
  at: number;
  place: string;
  npc?: string;
  npc2?: string;
}

/** Kết quả một lựa chọn, để giao diện kể lại; không lưu. */
export interface Outcome {
  title: string;
  choice: string;
  result?: 'success' | 'partial' | 'failure';
  text: string[];
  changes: string[];
  items: [string, number][];
  open?: 'phap'; // mời mở thẻ Công pháp
}

export interface RunState {
  version: number;
  seed: string;
  rng: RngState;
  worldId: string;
  began: number; // năm bắt đầu kiếp
  year: number;
  place: string;
  /** Nơi đã biết: nghe nói hoặc đã tới. */
  map: Record<string, 'nghe' | 'den'>;
  /** Cư dân: chỗ ở → số đời đã sinh (xem people.ts). */
  slots: Record<string, number>;
  player: Player;
  npcs: Record<string, NpcState>;
  flags: Record<string, number | string | boolean>;
  /** Sự kiện đã gặp: id → [số lần, năm gần nhất]. */
  seen: Record<string, [number, number]>;
  pity: Record<string, number>;
  draws: number; // số lần rút sự kiện, làm khoá ngẫu nhiên
  active?: ActiveEvent;
  battle?: BattleState; // đang giao chiến: mọi việc khác phải chờ
  auction?: AuctionState; // đang dự đấu giá: mọi việc khác phải chờ
  /** Thôn khởi đầu. */
  home?: string;
  /** Sách đã mua trong kỳ này: nơi → [kỳ, mã sách]. */
  bought: Record<string, [number, string[]]>;
  /** Phiên đấu giá đã dự: nơi → kỳ. */
  bids: Record<string, number>;
  /** Công đóng góp theo từng tông: nơi đóng → công. */
  cong: Record<string, number>;
  /** Kỳ khảo hạch đã dự: nơi → kỳ. */
  exams: Record<string, number>;
  /** Việc tông đã làm trong kỳ: nơi → [kỳ, số việc]. */
  jobs: Record<string, [number, number]>;
  /** Sách đã đổi ở Tàng Kinh Các: nơi → mã sách. */
  lent: Record<string, string[]>;
  later?: Pending[];
  /** Hồn hoàn vừa rơi sau trận, chờ hấp thu; làm việc khác là tan. */
  vong?: Ring;
  /** Hồn thú có tên vừa gặp khi săn (id trong HON_THU_CO_TEN), chờ chọn đánh hay rút; làm việc khác là nó bỏ đi. */
  thuTen?: string;
  /** Hồn cốt trên người kẻ vừa thua mà còn sống, chờ chọn cướp hay thôi; làm việc khác là bỏ qua. */
  cuopCot?: { ten: string; npc?: string; cot: Cot }[];
  /** Hồn sư: đang theo học ở học viện (hoc_vien.ts). */
  hv?: HocVienState;
  /** Hồn sư: chiến đội tự chọn, đồng đội mời từ bạn học (hoc_vien.ts). */
  doi?: DongDoi[];
  /** Bảo khố gia tộc (core/the_chat.ts): [tháng bắt đầu tính hạn mức (năm × 12), tổng số kim gia tộc đã chi từ tháng ấy];
   *  hạn mức tháng chi không hết thì dồn sang tháng sau. */
  baoKho?: [number, number];
  /** Chuyến đi bị chặn giữa đường (sự kiện, phục kích): xử lý xong thì tự đi nốt tới đích (travel.ts diTiep). */
  diTiep?: { to: string; hoi?: boolean };
  /** Người quen đã rủ đi săn cùng (lệnh gõ chữ, san.ts): đang đi theo người chơi từ năm nam, tới khi vào trận săn. */
  diCung?: { ids: string[]; nam: number };
  /** Hồn sư: tông môn / Võ Hồn Điện đang ở (tong_hs.ts). */
  tong?: TongState;
  /** Hồn sư: đã đăng ký ở đấu hồn trường (dau_hon.ts). */
  dh?: DauHonState;
  /** Hồn sư: hàng đã mua ở mỗi nơi trong năm (cho.ts): nơi → [năm, mã → số món]. */
  cho?: Record<string, [number, Record<string, number>]>;
  /** Hồn sư: tuyến truyện Đấu La 1 (truyen.ts): mốc đã lan tin, mốc đã tận mắt xem. */
  truyen?: TruyenState;
  /** Lựa chọn lúc tạo kiếp (xuất thân, tư chất, mẫu hình): "Chơi lại" dựng lại đúng như thế. */
  tao?: Pick<NewRun, 'xuatThan' | 'tuChat' | 'hinhBo'>;
  /** Trò chuyện với NPC (tro_chuyen.ts): mã NPC → các câu gần nhất. */
  troChuyen?: Record<string, CauChat[]>;
  log: LogLine[];
  dead?: { year: number; cause: string };
}

/** Tuyến truyện Đấu La 1 (truyen.ts). */
export interface TruyenState {
  /** Mốc đã lan tin. */
  tin: string[];
  /** Mốc đã tận mắt xem. */
  xem: string[];
  /** Vai → người giữ từng ghế (mã NPC; '' = ghế trống). */
  vai?: Record<string, string[]>;
  /** Vai người chơi đang giữ: 'that_quai' (gia nhập Thất Quái), 'hai_than' (nhận truyền thừa Hải Thần). */
  vaiTa?: string[];
  /** Năm 1006 ở Sử Lai Khắc: đã chọn gia nhập Thất Quái hay tự lập đội. */
  chonTQ?: 'vao' | 'rieng';
  /** Người chơi trong Thất Quái và đã vô địch Đại tái 1008. */
  slkThang?: boolean;
  /** Đại tái 1008 khác truyện: 'ta' chiến đội người chơi vô địch, 'hoang_kim' Hoàng Kim Nhất Đại vô địch. */
  daiTai?: 'ta' | 'hoang_kim';
  /** Tiên thảo người trong truyện đã hái ở Băng Hỏa (năm 1007,5); có mảng là đã xét. */
  ttLay?: string[];
  /** Năm người chơi nhận truyền thừa Hải Thần. */
  haiThanNam?: number;
  /** Hải Thần Cửu Khảo (hai_than.ts): số khảo người chơi đã qua (0–9). */
  khao?: number;
  /** Khảo 5: số Thánh Trụ Đấu La đã đánh bại. */
  khaoBuoc?: number;
  /** Khảo 8: năm nhận khảo (hạn năm năm). */
  khao8?: number;
  /** Năm người chơi trượt một khảo, mất truyền thừa (không nhận lại được). */
  khaoTruot?: number;
  /** Song Thần Chi Chiến của người chơi: 1 = đã thắng trận đầu, 2 = thắng cả hai. */
  songThan?: 1 | 2;
  /** Nhánh Võ Hồn Điện (la_sat.ts): nghe = đã nghe Bỉ Bỉ Đông kể; cuu = đã đẩy La Sát thần niệm ra; nuot = thất bại. */
  laSat?: 'nghe' | 'cuu' | 'nuot';
  /** Lời mời làm đệ tử Bỉ Bỉ Đông (de_tu.ts): nhan, khong = từ chối, roi = đã rời Võ Hồn Điện. */
  deTu?: 'nhan' | 'khong' | 'roi';
  /** Song Thần đứng về phía Giáo Hoàng: kết quả. */
  hoGia?: 'thang' | 'thua';
  /** Phục kích Tiểu Vũ năm 1014 (hoa_hinh.ts): song = thoát nạn; ta / duong_tam = hiến tế cho ai; chet; khong = không có phục kích. */
  tv?: 'song' | 'ta' | 'duong_tam' | 'chet' | 'khong';
  /** Năm 1009: người chơi đủ thân với Tiểu Vũ (học cùng Nặc Đinh từ 1000, hảo cảm hơn Đường Tam). */
  tvThan?: boolean;
  /** Bản thể A Ngân: ta / duong_tam = đang mang; bh = gửi ở Băng Hỏa (năm ở aNganNam, người gửi ở aNganBoi); song = đã hồi sinh. */
  aNgan?: 'ta' | 'duong_tam' | 'bh' | 'song';
  aNganNam?: number;
  aNganBoi?: 'ta' | 'duong_tam';
  /** Đã tìm sau thác nước, nói chuyện với bản thể A Ngân. */
  aNganGap?: boolean;
  /** Hồn cốt A Ngân sau thác nước đã bị lấy: ta = người chơi; duong_tam = Đường Hạo lấy cho Đường Tam năm 1009. */
  aNganCot?: 'ta' | 'duong_tam';
}

export interface News {
  year: number;
  text: string;
  tone?: LogLine['tone'];
  rank: number;
}

/** Ngữ cảnh một hành động: run là BẢN SAO, chỉ được ghi lại khi hành động xong không lỗi. */
export interface Ctx {
  run: RunState;
  rng: Rng;
  events: ReadonlyMap<string, EventDef>;
  world: World;
  /** Tin NPC đang gom: mỗi người một dòng quan trọng nhất. */
  news: Map<string, News>;
  outcome?: Outcome;
}

/** Lỗi do người chơi (chưa đủ điều kiện…): hoàn tác và báo lý do, không tính là lỗi game. */
export class PlayerError extends Error {}

export const LOG_MAX = 400;
export function addLog(ctx: Ctx, text: string, tone?: LogLine['tone'], year = ctx.run.year): void {
  ctx.run.log.push(tone ? { year, text, tone } : { year, text });
  if (ctx.run.log.length > LOG_MAX) ctx.run.log.splice(0, ctx.run.log.length - LOG_MAX);
}

/** Thọ tối đa. Thần (than_cach.ts) không giới hạn. */
export const lifespan = (p: Player): number => (p.hs?.than ? Infinity : REALMS[p.realm].life + p.lifeBonus);
export const age = (run: RunState): number => run.year - run.player.born;

export interface NewRun {
  seed: string;
  name: string;
  gender: 'nam' | 'nu';
  /** Hồn sư: đầu thai làm hồn thú hóa hình, mã võ hồn bản thể (hoa_hinh.ts). */
  hoaHinh?: string;
  /** Hồn sư: võ hồn gieo riêng với thân phận (nút Đổi võ hồn, Đổi thân phận ở hộp tạo nhân vật). */
  voHon?: GieoVoHon;
  /** Hồn sư: bắt đầu 5 tuổi năm 999, chưa thức tỉnh; 6 tuổi làm lễ thức tỉnh trong game (le_thuc_tinh.ts). */
  nho?: boolean;
  /** Xuất thân người chơi tự chọn (user 2026-12-07); không có = trời gieo. Tu tiên: mã trong ORIGINS.
   *  Hồn sư: mã trong XUAT_THAN, gia tộc thì kèm tộc "chi_thu:duong", "dich_he:ninh". */
  xuatThan?: string;
  /** Tư chất người chơi tự chỉnh (căn cốt, ngộ tính, thần thức / tinh thần lực, khí vận); không có = trời gieo. */
  tuChat?: Record<Stat, number>;
  /** Hồn sư: mẫu hình anime chọn ở hộp tạo kiếp (pc_nam1…). */
  hinhBo?: string;
}
/** Khoảng tư chất người chơi tự chỉnh lúc tạo kiếp. */
export const TU_CHAT: [number, number] = [1, 20];
const tuChatOf = (t: Record<Stat, number> | undefined, goc: Record<Stat, number>): Record<Stat, number> => {
  if (!t) return goc;
  const k = (x: number) => Math.max(TU_CHAT[0], Math.min(TU_CHAT[1], Math.round(Number.isFinite(x) ? x : 10)));
  return { can: k(t.can), ngo: k(t.ngo), than: k(t.than), khi: k(t.khi) };
};

/** Trời gieo: xuất thân, linh căn, bốn chỉ số. Tất định theo seed, không gieo lại. chon: xuất thân người chơi chọn (tu tiên). */
export function birthOf(seed: string, chon?: string): { origin: string; el: El; root: number; stats: Record<Stat, number>; rng: RngState } {
  const rng = fromSeed(`${seed}|run`), goc = keyed(seed, 'origin').pick(ORIGIN_IDS)!, origin = chon && ORIGINS[chon] ? chon : goc, add = ORIGINS[origin].stat;
  const stat = (id: Stat) => rng.int(8, 14) + (add[id] ?? 0);
  const stats = { can: stat('can'), ngo: stat('ngo'), than: stat('than'), khi: stat('khi') };
  return { origin, el: playerEl(seed), root: Math.round(rng.range(0.6, 1.6) * 100) / 100, stats, rng: rng.state };
}
/** Sách mang theo từ xuất thân. */
export function giftOf(origin: string, el: El): string | undefined {
  const gift = ORIGINS[origin]?.gift;
  return gift === 'tam' ? `t_${el}` : gift && skillBook(gift)?.id;
}

/** Vị trí (cảnh giới, bậc, tu vi) của một mức hồn lực. Mức chẵn chục là đứng ở bình cảnh, chờ hồn hoàn. */
export function hsPos(level: number): { realm: number; stage: number; progress: number } {
  if (level < 1) return { realm: 0, stage: 0, progress: Math.max(0, level) };
  if (Number.isInteger(level) && level % 10 === 0) return { realm: level / 10, stage: 9, progress: 1 };
  const realm = Math.floor(level / 10) + 1;
  return { realm, stage: Math.floor(level) - (realm - 1) * 10 - 1, progress: level - Math.floor(level) };
}

/** Kiếp hồn sư: 6 tuổi năm 1000 (cùng tuổi Đường Tam), làm lễ thức tỉnh ngay. */
function createHonSuRun(o: NewRun, world: World): RunState {
  // Đầu thai làm hồn thú hóa hình: võ hồn là bản thể, không cha mẹ, sinh ở rìa Tinh Đấu.
  const [xtChon, tocChon] = (o.xuatThan ?? '').split(':');
  const chon = xtChon && XUAT_THAN[xtChon] && xtChon !== 'hoa_hinh' ? { xt: xtChon, ...(tocChon && { toc: tocChon }) } : undefined;
  const b = birthOf(o.seed), { el, rng } = b, stats = tuChatOf(o.tuChat, b.stats);
  const bo = o.hinhBo && o.hinhBo.startsWith(`pc_${o.gender}`) && Object.keys(HINH_HS).some((k) => k.startsWith(`${o.hinhBo}_g`)) ? { hinhBo: o.hinhBo } : {};
  const t = o.hoaHinh ? thucTinhHoaHinh(o.seed, world, o.hoaHinh) : thucTinh(o.seed, world, o.voHon, chon), pos = hsPos(t.hs.tt), v = voHon(t.hs.vh)!;
  const v2 = t.hs.vh2 ? voHon(t.hs.vh2) : undefined;
  const tt = String(t.hs.tt).replace('.', ',');
  if (o.hoaHinh) {
    return {
      version: SAVE_VERSION, seed: o.seed, rng, worldId: world.def.id, began: 1000, year: 1000, place: t.home, home: t.home, map: {}, slots: {},
      player: {
        name: o.name, gender: o.gender, origin: 'hs:hoa_hinh', path: t.look, el, born: 1000 - 6, lifeBonus: 0, stats, root: 1, ...bo,
        ...pos, injury: 0, demon: 0, stones: 0, bag: {}, scar: 0, books: {}, mach: { chieu: [] }, hs: t.hs,
      },
      npcs: {}, flags: {}, seen: {}, pity: {}, draws: 0, bought: {}, bids: {}, cong: {}, exams: {}, jobs: {}, lent: {},
      log: [{ year: 1000, text: `Một kiếp mới bắt đầu: ngươi là ${v.ten} mười vạn năm, bỏ hết tu vi hóa thành người ở rìa Tinh Đấu Đại Sâm Lâm. Bề ngoài sáu tuổi, võ hồn chính là bản thể, tiên thiên hồn lực ${tt} cấp.`, tone: 'mark' }],
    };
  }
  // Bắt đầu 5 tuổi năm 999 (user 2026-12-07): một năm chuẩn bị; 6 tuổi (năm 1000, cùng Đường Tam) mới làm lễ thức tỉnh trong game
  // (le_thuc_tinh.ts). Kết quả thức tỉnh gieo sẵn theo thân phận nhưng giấu đi; chưa có hồn lực.
  const nho = !!o.nho, nam = nho ? 999 : 1000;
  return {
    version: SAVE_VERSION, seed: o.seed, rng, worldId: world.def.id, began: nam, year: nam, place: t.home, home: t.home, map: {}, slots: {},
    player: {
      name: o.name, gender: o.gender, origin: `hs:${t.xt}`, path: nho ? 'the' : t.look, el, born: 1000 - 6, lifeBonus: 0, stats, root: 1, ...bo,
      ...(nho ? hsPos(0) : pos), injury: 0, demon: 0, stones: t.stones, bag: {}, scar: 0, books: {}, mach: { chieu: [] }, hs: nho ? { ...t.hs, chuaThuc: true } : t.hs,
    },
    npcs: {}, flags: {}, seen: {}, pity: {}, draws: 0, bought: {}, bids: {}, cong: {}, exams: {}, jobs: {}, lent: {},
    log: [{ year: nam, text: nho
      ? `Một kiếp mới bắt đầu: ${xuatThanName(t.xt, t.hs.toc).toLowerCase()}, năm tuổi. Sang năm, sáu tuổi, sẽ làm lễ thức tỉnh võ hồn.`
      : `Một kiếp mới bắt đầu: ${xuatThanName(t.xt, t.hs.toc).toLowerCase()}. Lễ thức tỉnh: võ hồn ${v.ten}${v2 ? `, song sinh ${v2.ten}` : ''}, tiên thiên hồn lực ${tt} cấp.`, tone: 'mark' }],
  };
}

export function createRun(o: NewRun, world: World): RunState {
  if (isHonSu()) return createHonSuRun(o, world);
  const b = birthOf(o.seed, o.xuatThan), { origin, el, root, rng } = b, stats = tuChatOf(o.tuChat, b.stats), from = ORIGINS[origin], gift = giftOf(origin, el);
  const home = keyed(o.seed, 'start').pick(world.def.starts ?? []) ?? world.def.start;
  const map: RunState['map'] = {};
  if (from.gift === 'duong') {
    // Nơi bán sách gần nhất theo đường đi thật; phường thị, kinh đô chỉ được ưu tiên khi không xa hơn một lần rưỡi.
    const here = world.place(home), far = (p: { x: number; y: number }) => Math.hypot(p.x - here.x, p.y - here.y);
    const ways = ['cho', 'kinh', 'thanh'].flatMap((kind) => world.def.places.filter((p) => p.kind === kind).sort((a, b) => far(a) - far(b)).slice(0, 8))
      .flatMap((p) => { const r = world.route(home, p.id, 0, () => true); return r ? [{ p, r }] : []; }).sort((a, b) => a.r.len - b.r.len);
    const near = ways.find((x) => x.p.kind !== 'thanh' && x.r.len <= ways[0].r.len * 1.5) ?? ways[0];
    for (const id of near?.r.path.slice(1) ?? []) map[id] = id === near.p.id ? 'nghe' : 'den';
  }
  return {
    version: SAVE_VERSION,
    seed: o.seed,
    rng,
    worldId: world.def.id,
    began: 1000,
    year: 1000,
    place: home,
    home,
    map,
    slots: {},
    player: {
      name: o.name, gender: o.gender, origin, path: ORIGIN_LOOK[origin], el, born: 1000 - 12, lifeBonus: 0,
      stats, root,
      realm: 0, stage: 0, progress: 0, injury: 0, demon: 0, stones: from.stones, bag: { ...from.bag, ...(gift && { [gift]: 1 }) }, scar: 0, books: {}, mach: { chieu: [] },
    },
    npcs: {}, flags: {}, seen: {}, pity: {}, draws: 0, bought: {}, bids: {}, cong: {}, exams: {}, jobs: {}, lent: {},
    log: [{ year: 1000, text: `Một kiếp mới bắt đầu: ${from.name.toLowerCase()}, linh căn ${EL_NAME[el]} ${rootName(root)}.`, tone: 'mark' }],
  };
}
