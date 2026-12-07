// Thế giới hồn sư: xuất thân và lễ thức tỉnh võ hồn lúc 6 tuổi. Tất định theo seed (thiết kế docs/THE_GIOI_HON_SU.md mục 3.2).
// Chỉ đọc dữ liệu, không đổi trạng thái: state.ts gọi khi dựng kiếp mới, hộp tạo nhân vật gọi để xem trước.
import { keyed } from './rng.ts';
import type { World } from './world.ts';
import type { PathId } from './battle-types.ts';
import type { Cot } from './hon_cot.ts';
import type { ThanState } from './than_cach.ts';
import type { Huong, NhomVoHon, VoHonDef } from '../data/hon_su/kieu.ts';
import { VO_HON_DU } from '../data/hon_su/tong_hop.ts';
import { HON_THU_CO_TEN } from '../data/hon_su/hon_thu.ts';

/** Một vòng hồn hoàn đã hấp thu. */
export interface Ring {
  loai: string; // id loài hồn thú
  ten: string;
  nam: number; // niên hạn
  huong: Huong;
  /** Hồn thú tự nguyện hiến tế: không có oán niệm khi hấp thu. */
  hienTe?: boolean;
}
/** Phần riêng của người chơi ở thế giới hồn sư. */
export interface HonSu {
  vh: string; // id võ hồn chính
  vh2?: string; // song sinh võ hồn
  tt: number; // tiên thiên hồn lực (cấp)
  /** Phần lẻ căn cốt tích lũy từ luyện hóa tinh giao (core/the_chat.ts), đủ 1 thì căn cốt +1. */
  canLe?: number;
  /** Kiếp bắt đầu 5 tuổi (user 2026-12-07): chưa thức tỉnh; vh, tt, vh2 là kết quả gieo sẵn, giấu tới lễ thức tỉnh (le_thuc_tinh.ts). */
  chuaThuc?: boolean;
  /** Đã làm lễ, đang xem kết quả (đổi, mua, hay nhận); số lần đã đổi. */
  daXem?: boolean;
  doiLan?: number;
  toc?: string; // gia tộc truyền thừa (id trong TOC)
  rings: Ring[];
  /** Dãy hồn hoàn của võ hồn thứ hai (song sinh): không qua bình cảnh, chỉ cho thêm hồn kỹ; không vượt số vòng dãy chính. */
  rings2?: Ring[];
  /** Hồn cốt đã dung hợp, 7 vị trí (null = trống). */
  cot?: (Cot | null)[];
  /** Hồn cốt đang cất, chưa dung hợp. */
  cotTui?: Cot[];
  /** Hồn đan đã ngưng tụ ở cấp 99 (0–3): chuẩn Thần; phi thăng thì Thần vị cấp 4 − số hồn đan. */
  honDan?: number;
  /** Đã thành Thần (than_cach.ts): kế thừa thần vị hoặc tự ngưng tụ thần cách. */
  than?: ThanState;
  /** Trang bị (cho.ts): một vũ khí, một giáp, hai hồn đạo khí; mã vật vẫn nằm trong túi. */
  trang?: { vu_khi?: string; giap?: string; hdk?: string[] };
  /** Tiên thảo đã ăn (tien_thao.ts): công dụng lâu dài tính từ danh sách này. */
  tienThao?: string[];
  /** Cấp hồn lực tiên thảo cộng còn dư vì gặp bình cảnh: cộng tiếp khi qua bình cảnh. */
  du?: number;
  /** Số bình cảnh được qua không cần hồn hoàn (Cửu Phẩm Tử Chi). */
  boBinh?: number;
  /** Tương Tư Đoạn Trường Hồng: giữ hồn một lần (chết thì hồn còn, gượng dậy được). */
  giuHon?: boolean;
  /** Người chơi là hồn thú hóa hình (hoa_hinh.ts): niên hạn bản thể. */
  hoaHinh?: number;
  /** Hóa hình bị lộ: năm lộ. */
  lo?: number;
  /** Hồn hoàn hiến tế đang giữ (không tan), hấp thu khi tới bình cảnh. */
  vongCho?: Ring[];
}

/** Bảy gia tộc truyền thừa (user chốt). seat: tên nơi trên bản đồ hồn sư. */
export const TOC: Record<string, { ten: string; vh: string; seat: string }> = {
  duong: { ten: 'Đường gia (Hạo Thiên Tông)', vh: 'hao_thien_chuy', seat: 'Hạo Thiên Tông' },
  ninh: { ten: 'Ninh gia (Thất Bảo Lưu Ly Tông)', vh: 'that_bao_luu_ly_thap', seat: 'Thất Bảo Lưu Ly Tông' },
  ngoc: { ten: 'Ngọc gia (Lam Điện Bá Vương Long Tông)', vh: 'lam_dien_ba_vuong_long', seat: 'Lam Điện Bá Vương Long Tông' },
  doc_co: { ten: 'Độc Cô gia', vh: 'bich_lan_xa', seat: 'Thiên Đấu Thành' },
  doi: { ten: 'Hoàng tộc Đới thị', vh: 'ta_mau_bach_ho', seat: 'Tinh La Thành' },
  chu: { ten: 'Chu gia', vh: 'u_minh_linh_mieu', seat: 'Tinh La Thành' },
  thien: { ten: 'Thiên gia (Võ Hồn Điện)', vh: 'luc_duc_thien_su', seat: 'Võ Hồn Điện' },
};
const TOC_IDS = Object.keys(TOC);

/** Xuất thân. Lời tả CHỜ DUYỆT. */
export interface XuatThan {
  id: string;
  ten: string;
  about: string;
  w: number; // trọng số khi trời gieo
  stones: number; // kim hồn tệ
  /** Kế thừa võ hồn tộc, biến dị, võ hồn khác (chỉ xuất thân gia tộc). */
  ke?: [number, number, number];
}
export const XUAT_THAN: Record<string, XuatThan> = {
  nong: { id: 'nong', ten: 'Con nhà nông', about: 'Sinh ở một thôn nhỏ, cha mẹ làm ruộng. Sáu tuổi, hồn sư của Võ Hồn Điện về thôn làm lễ thức tỉnh.', w: 45, stones: 2 },
  tho: { id: 'tho', ten: 'Con nhà thợ ở trấn', about: 'Lớn lên giữa tiếng búa và tiếng chợ. Nhà không giàu nhưng đủ ăn, biết chút đường đi lối lại.', w: 25, stones: 5 },
  hon_su: { id: 'hon_su', ten: 'Con nhà hồn sư', about: 'Cha mẹ là hồn sư bình thường ở thành. Từ nhỏ đã nghe chuyện hồn hoàn, hồn thú.', w: 15, stones: 20 },
  chi_thu: { id: 'chi_thu', ten: 'Chi thứ', about: 'Sinh trong một nhánh phụ của gia tộc truyền thừa. Mang họ tộc, nhưng không ở gần tông chủ.', w: 12, stones: 50, ke: [0.8, 0.1, 0.1] },
  dich_he: { id: 'dich_he', ten: 'Đích hệ', about: 'Sinh trong dòng chính của gia tộc truyền thừa, lớn lên ngay tại nơi tộc đóng.', w: 3, stones: 200, ke: [0.9, 0.05, 0.05] },
  // Không gieo ngẫu nhiên: người chơi chọn lúc tạo kiếp (hoa_hinh.ts).
  hoa_hinh: { id: 'hoa_hinh', ten: 'Hồn thú hóa hình', about: 'Một hồn thú mười vạn năm bỏ hết tu vi, hóa thành người. Bề ngoài sáu tuổi, không cha mẹ, võ hồn chính là bản thể.', w: 0, stones: 0 },
};

/** Tỉ lệ phẩm khi thức tỉnh (user duyệt): Phế, Phổ thông, Ưu tú, Cực phẩm, Đỉnh cấp; cấp thần riêng. */
const PHAM_W = [30, 40, 20, 8, 2];
const THAN_W = 0.2;
/** Tiên thiên theo phẩm: [giá trị, trọng số]. Phế ra 0 thì là phàm nhân (đợi cơ duyên). */
const TT_OF: [number, number][][] = [
  [[0, 20], [1, 40], [2, 40]],
  [[2, 1], [3, 1], [4, 1]],
  [[4, 1], [5, 1], [6, 1]],
  [[6, 1], [7, 1], [8, 1]],
  [[8, 1], [9, 1], [10, 1]],
];
/** Song sinh: chỉ khi tiên thiên từ 8, khoảng một phần mười. */
const SONG_SINH = 0.1;

/** Võ hồn không rút ngẫu nhiên: của gia tộc, của riêng một người trong truyện, hoặc chỉ có được nhờ tiến hóa. */
const RIENG = new Set([
  ...Object.values(TOC).map((t) => t.vh), 'bich_lan_xa_hoang', 'cuu_bao_luu_ly_thap', 'lam_ngan_hoang', 'nhu_cot_tho',
  'tu_vong_chu_hoang', 'phe_hon_chu_hoang', 'mac_ngoc_than_truc',
]);
const POOL = VO_HON_DU.filter((v) => !RIENG.has(v.id));
export const voHon = (id: string): VoHonDef | undefined => VO_HON_DU.find((v) => v.id === id);

/** Dáng vẽ theo loại võ hồn (chưa có hình riêng cho hồn sư). */
export const LOOK: Record<NhomVoHon, PathId> = { khi: 'kiem', thu: 'the', thuc: 'dan', thuc_an: 'dan', ban_the: 'the' };

export interface ThucTinh {
  xt: string; // id xuất thân
  hs: HonSu;
  stones: number;
  look: PathId;
  /** Nơi sinh. */
  home: string;
}

const placeNamed = (world: World, name: string) => world.def.places.find((p) => p.name === name);

/** Rút một võ hồn theo phẩm (không gồm võ hồn riêng). */
function rollVoHon(seed: string, key: string): VoHonDef {
  const rng = keyed(seed, 'vo_hon', key);
  if (rng.chance(THAN_W / 100)) return rng.pick(POOL.filter((v) => v.tt20))!;
  const pham = rng.weighted([0, 1, 2, 3, 4], (p) => PHAM_W[p])!;
  return rng.pick(POOL.filter((v) => !v.tt20 && v.pham === pham))!;
}
/** Võ hồn mua được lúc thức tỉnh (le_thuc_tinh.ts): mọi võ hồn rút được, trừ võ hồn riêng và cấp thần. */
export const VO_HON_MUA: readonly VoHonDef[] = POOL.filter((v) => !v.tt20);
/** Chọn ở lễ thức tỉnh (user 2026-12-07: tìm rồi chọn tự do, miễn phí, chọn được song sinh): mọi võ hồn, kể cả cấp thần, của
 *  gia tộc, của riêng người trong truyện; trừ võ hồn chỉ có nhờ tiến hóa. */
const CHI_TIEN_HOA = new Set(['cuu_bao_luu_ly_thap', 'mac_ngoc_than_truc']);
export const VO_HON_CHON: readonly VoHonDef[] = VO_HON_DU.filter((v) => !CHI_TIEN_HOA.has(v.id));
/** Tiên thiên của một võ hồn; đích hệ lấy mức cao nhất của phẩm. */
export function ttOf(seed: string, v: VoHonDef, top: boolean): number {
  if (v.ttCo !== undefined) return v.ttCo;
  if (v.tt20) return 20;
  const list = TT_OF[v.pham];
  return top ? list[list.length - 1][0] : keyed(seed, 'tien_thien').weighted(list, (x) => x[1])![0];
}

/** Loài được đầu thai làm hồn thú hóa hình (duyệt đề xuất B trong TONG_HOP): võ hồn thú, cây cỏ của mod,
 *  trừ loài của con có tên trong truyện (Tiểu Vũ, A Ngân, hồn thú lớn), võ hồn riêng và võ hồn cấp thần. */
const CO_TEN = new Set(HON_THU_CO_TEN.map((t) => t.loai));
export const LOAI_HOA_HINH: readonly VoHonDef[] = VO_HON_DU.filter((v) => v.nguon === 'mod' && (v.nhom === 'thu' || v.nhom === 'thuc') && !RIENG.has(v.id) && !v.tt20 && !CO_TEN.has(v.id));
/** Niên hạn bản thể của hồn thú vừa hóa hình. */
export const NAM_HOA_HINH = 100000;
/** Rìa Tinh Đấu Đại Sâm Lâm: nơi sinh của người chơi hóa hình. */
const RIA_TINH_DAU = 'Tinh Đấu Đại Sâm Lâm (vòng ngoài)';
export function thucTinhHoaHinh(seed: string, world: World, vhId: string): ThucTinh {
  const v = LOAI_HOA_HINH.find((x) => x.id === vhId);
  if (!v) throw new Error(`Không hóa hình được loài ${vhId}`);
  const hs: HonSu = { vh: v.id, tt: ttOf(seed, v, false), rings: [], hoaHinh: NAM_HOA_HINH };
  const home = placeNamed(world, RIA_TINH_DAU)?.id ?? keyed(seed, 'start').pick(world.def.starts ?? []) ?? world.def.start;
  return { xt: 'hoa_hinh', hs, stones: 0, look: LOOK[v.nhom], home };
}

/** Gieo võ hồn tách khỏi thân phận (hộp tạo nhân vật: nút Đổi võ hồn, Đổi thân phận).
 *  seed: gieo võ hồn bằng seed riêng; giu: giữ nguyên võ hồn đã gieo khi chỉ đổi thân phận. */
export interface GieoVoHon {
  seed?: string;
  giu?: { vh: string; tt: number; vh2?: string };
}

/** Gia tộc có võ hồn này làm võ hồn truyền thừa; người ngoài tộc không thức tỉnh ra được. */
export const tocCuaVoHon = (vh: string): string | undefined => TOC_IDS.find((id) => TOC[id].vh === vh);

/** Lễ thức tỉnh: xuất thân, nơi sinh, võ hồn, tiên thiên, song sinh. */
/** chon: xuất thân người chơi tự chọn ở hộp tạo kiếp (gia tộc thì chọn được cả tộc); không có thì trời gieo. */
export function thucTinh(seed: string, world: World, g: GieoVoHon = {}, chon?: { xt: string; toc?: string }): ThucTinh {
  const rng = keyed(seed, 'xuat_than');
  const xt = chon && XUAT_THAN[chon.xt] ? XUAT_THAN[chon.xt] : rng.weighted(Object.values(XUAT_THAN), (x) => x.w)!;
  const toc = xt.ke ? (chon?.toc && TOC[chon.toc] ? chon.toc : rng.pick(TOC_IDS)!) : undefined;
  // Không gieo riêng thì võ hồn đi chung một dòng ngẫu nhiên với thân phận như cũ (seed cũ ra đúng kiếp cũ).
  const vs = g.seed ?? seed, rv = g.seed ? keyed(g.seed, 'xuat_than', 'vo_hon') : rng;
  let v: VoHonDef;
  if (g.giu) v = voHon(g.giu.vh)!;
  else if (toc) {
    const t = TOC[toc], k = rv.weighted([0, 1, 2], (i) => xt.ke![i])!;
    const own = voHon(t.vh)!;
    // Biến dị: võ hồn cùng loại, phẩm từ Ưu tú trở lên.
    v = k === 0 ? own : k === 1 ? rv.pick(POOL.filter((x) => x.nhom === own.nhom && x.pham >= 2 && !x.tt20))! : rollVoHon(vs, 'khac');
  } else v = rollVoHon(vs, 'chinh');
  // Giữ võ hồn mà đổi sang đích hệ: tiên thiên lên mức cao nhất của phẩm như mọi đích hệ.
  const tt = g.giu ? (xt.id === 'dich_he' ? Math.max(g.giu.tt, ttOf(vs, v, true)) : g.giu.tt) : ttOf(vs, v, xt.id === 'dich_he');
  const hs: HonSu = { vh: v.id, tt, rings: [] };
  if (toc) hs.toc = toc;
  if (g.giu) {
    if (g.giu.vh2) { hs.vh2 = g.giu.vh2; hs.rings2 = []; }
  } else if (tt >= 8 && keyed(vs, 'song_sinh').chance(SONG_SINH)) {
    let v2 = rollVoHon(vs, 'song_sinh');
    for (let i = 0; v2.id === v.id && i < 8; i++) v2 = rollVoHon(vs, `song_sinh${i}`);
    if (v2.id !== v.id) { hs.vh2 = v2.id; hs.rings2 = []; }
  }
  return { xt: xt.id, hs, stones: xt.stones, look: LOOK[v.nhom], home: homeOf(seed, world, xt.id, toc) };
}

/** Nơi sinh theo xuất thân: thôn, trấn, thành; gia tộc thì nơi tộc đóng (đích hệ) hoặc thành, trấn cùng nước (chi thứ). */
function homeOf(seed: string, world: World, xt: string, toc?: string): string {
  const rng = keyed(seed, 'noi_sinh'), places = world.def.places;
  const fallback = keyed(seed, 'start').pick(world.def.starts ?? []) ?? world.def.start;
  if (toc) {
    const seat = placeNamed(world, TOC[toc].seat);
    if (!seat) return fallback;
    if (xt === 'dich_he') return seat.id;
    return rng.pick(places.filter((p) => p.region === seat.region && (p.kind === 'thanh' || p.kind === 'tran')))?.id ?? seat.id;
  }
  if (xt === 'nong') return fallback;
  return rng.pick(places.filter((p) => p.kind === (xt === 'tho' ? 'tran' : 'thanh')))?.id ?? fallback;
}

export const xuatThanName = (xt: string, toc?: string): string =>
  `${XUAT_THAN[xt]?.ten ?? 'Người cũ'}${toc && TOC[toc] ? ` ${TOC[toc].ten}` : ''}`;
