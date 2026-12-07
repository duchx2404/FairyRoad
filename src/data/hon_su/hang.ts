// Hàng hóa thế giới hồn sư (đợt H5a, user duyệt 2026-12-06; thêm Hồn Đạo Pháo theo user). Thiết kế: docs/THE_GIOI_HON_SU.md mục 0.5.
// Tiền: kim hồn tệ là đơn vị gốc trong mã (1 kim = 10 ngân = 100 đồng; hiện bằng tien() trong src/core/tien.ts).
// gia = giá mua ở tiệm (kim), price = tiệm thu lại (60% giá mua; vật liệu hồn thú chỉ để bán nên price là giá bán).
// Số liệu là đề xuất, đo lại bằng bot.
import type { ItemDef } from '../../core/game.ts';
import { TIEN_THAO } from './tien_thao.ts';

/** Bốn phẩm thuốc như bên tu tiên; dược lực đủ tới cảnh giới hồn sư này (Đại Hồn Sư, Hồn Tông, Hồn Đế, mọi cảnh giới). */
export const HS_PHAM = ['', 'hạ phẩm', 'trung phẩm', 'thượng phẩm', 'cực phẩm'];
export const HS_PHAM_GIA = [0, 1, 4, 15, 50];
export const HS_PHAM_TOP = [0, 3, 5, 7, 99];
const BAN = 0.6;
const r2 = (x: number): number => Math.round(x * 100) / 100;

type Thuoc = Omit<ItemDef, 'base' | 'grade' | 'kind' | 'price'> & { gia: number };
const THUOC: readonly Thuoc[] = [
  { id: 'hs_kim_sang', name: 'Kim Sang Dược', about: 'Đắp lên vết thương: giảm 30 thương thế; trong trận hồi 30% khí huyết.', gia: 0.5, use: [{ do: 'injury', add: -30 }], fight: { heal: 0.3 } },
  { id: 'hs_hoi_luc', name: 'Hồi Lực Tán', about: 'Trong trận hồi 30% hồn lực.', gia: 0.8, fight: { mp: 0.3 } },
  { id: 'hs_giai_doc', name: 'Giải Độc Tán', about: 'Trong trận giải độc và hồi 10% khí huyết.', gia: 0.6, fight: { giai: true, heal: 0.1 } },
  { id: 'hs_thanh_tam', name: 'Thanh Tâm Lộ', about: 'Trong trận xoá mê hoặc, hoảng sợ, câm lặng.', gia: 1, fight: { clear: true } },
];
const thuocId = (base: string, g: number): string => (g > 1 ? `${base}.${g}` : base);

/** Vật liệu hồn thú: rơi khi hạ hồn thú, theo niên hạn; chỉ để bán. */
export const VL_BAC = [10, 100, 1000, 10000, 100000];
const VL_TEN = ['mười năm', 'trăm năm', 'nghìn năm', 'vạn năm', 'mười vạn năm'];
const VL_GIA = [0.2, 1, 5, 30, 200];
export const VL_PHAN = [['da', 'Da thú'], ['nanh', 'Nanh vuốt'], ['xuong', 'Xương thú']] as const;
/** Mã vật liệu theo bộ phận và niên hạn con hồn thú. */
export const vlId = (phan: string, nam: number): string => `hs_${phan}.${Math.max(1, VL_BAC.filter((b) => nam >= b).length)}`;

/** Tinh giao theo niên hạn: giá (kim; vạn năm 5 đồng như user đặt), căn cốt mỗi viên ở mức căn cốt 10, thời gian luyện hóa (năm). */
// ngay: số ngày luyện hóa một viên (user 2026-12-07: vạn năm 400 viên chỉ mất 40 ngày; bậc khác giữ tỷ lệ cũ với vạn năm).
export const TINH_GIAO: readonly { ten: string; gia: number; can: number; ngay: number; thoi: string; ban: boolean }[] = [
  { ten: 'trăm năm', gia: 0.01, can: 0.1, ngay: 0.01, thoi: 'chừng 15 phút', ban: true },
  { ten: 'nghìn năm', gia: 0.02, can: 0.3, ngay: 0.025, thoi: 'chừng nửa canh giờ', ban: true },
  { ten: 'vạn năm', gia: 0.05, can: 1, ngay: 0.1, thoi: 'chừng hai canh giờ (10 viên một ngày)', ban: true },
  { ten: 'mười vạn năm', gia: 0.2, can: 3, ngay: 0.3, thoi: 'chừng bảy giờ (10 viên ba ngày)', ban: false },
];

/** Trang bị thường (quân chế): mạnh lúc yếu, nhạt dần theo cảnh giới (TRANG_FADE). */
type Trang = Omit<ItemDef, 'price' | 'kind'> & { gia: number; kind: 'vu_khi' | 'giap' | 'hdk' | 'am_khi' };
const TRANG: readonly Trang[] = [
  { id: 'hs_dao', kind: 'vu_khi', name: 'Đao', about: 'Đao quân chế. Công +15%.', gia: 8, tiem: 'binh', trang: { o: 'vu_khi', atk: 0.15 } },
  { id: 'hs_thuong', kind: 'vu_khi', name: 'Thương', about: 'Thương quân chế. Công +12%, thủ +5%.', gia: 8, tiem: 'binh', trang: { o: 'vu_khi', atk: 0.12, def: 0.05 } },
  { id: 'hs_kiem', kind: 'vu_khi', name: 'Kiếm', about: 'Kiếm quân chế. Công +10%, tốc +5%.', gia: 10, tiem: 'binh', trang: { o: 'vu_khi', atk: 0.1, speed: 0.05 } },
  { id: 'hs_cung', kind: 'vu_khi', name: 'Cung', about: 'Cung quân chế. Công +10%, tốc +10% (bắn trước khi địch áp sát).', gia: 12, tiem: 'binh', trang: { o: 'vu_khi', atk: 0.1, speed: 0.1 } },
  { id: 'hs_giap_da', kind: 'giap', name: 'Giáp Da', about: 'Giáp da quân chế. Thủ +15%.', gia: 5, tiem: 'binh', trang: { o: 'giap', def: 0.15 } },
  { id: 'hs_giap_sat', kind: 'giap', name: 'Giáp Sắt', about: 'Giáp sắt quân chế. Thủ +30%, nặng nên tốc −10%.', gia: 20, tiem: 'binh', trang: { o: 'giap', def: 0.3, speed: -0.1 } },
  // Ám khí: dùng một lần, sức theo công của người ném, nhạt dần theo cảnh giới như vũ khí thường.
  { id: 'hs_phi_dao', kind: 'am_khi', name: 'Phi Đao', about: 'Ném trong trận: một đòn bằng 80% công.', gia: 0.3, tiem: 'binh', fight: { dmg: 0.8 } },
  { id: 'hs_tu_tien', kind: 'am_khi', name: 'Tụ Tiễn', about: 'Ống tên giấu trong tay áo: trận sinh tử nào cũng tự bắn một phát trước khi giao chiến, bằng 120% công vào kẻ mạnh nhất.', gia: 1, tiem: 'binh', truoc: 1.2 },
  { id: 'hs_doc_cham', kind: 'am_khi', name: 'Độc Châm', about: 'Ném trong trận: một đòn bằng 40% công và gây độc. Chỉ bán ở hắc thị.', gia: 2, tiem: 'hac', fight: { dmg: 0.4, doc: true } },
  // Hồn đạo khí (Nhật Nguyệt): không nhạt theo cảnh giới.
  { id: 'hs_tru_vat', kind: 'hdk', name: 'Trữ Vật Hồn Đạo Khí', about: 'Buộc vào người thì cất được tiên thảo lâu không héo.', gia: 50, tiem: 'hdk', use: [{ do: 'flag', id: 'tru_vat', value: true }] },
  { id: 'hs_ho_than', kind: 'hdk', name: 'Hộ Thân Hồn Đạo Khí', about: 'Đeo vào ô hồn đạo khí: mỗi trận tự dựng khiên bằng 30% khí huyết.', gia: 80, tiem: 'hdk', trang: { o: 'hdk', shield: 0.3 } },
  { id: 'hs_xa_tuyen', kind: 'hdk', name: 'Hồn Đạo Xạ Tuyến', about: 'Đeo vào ô hồn đạo khí: mỗi trận bắn một phát bằng 200% công vào một kẻ.', gia: 120, tiem: 'hdk', trang: { o: 'hdk', dmg: 2 } },
  { id: 'hs_phao', kind: 'hdk', name: 'Hồn Đạo Pháo', about: 'Đeo vào ô hồn đạo khí: mỗi trận bắn một phát bằng 150% công trúng cả đội địch. Chỉ bán ở Nhật Nguyệt.', gia: 300, tiem: 'hdk', nn: true, trang: { o: 'hdk', dmg: 1.5, aoe: true } },
  { id: 'hs_phi_hanh', kind: 'hdk', name: 'Phi Hành Hồn Đạo Khí', about: 'Đeo vào ô hồn đạo khí: đi đường nhanh hơn 30%.', gia: 500, tiem: 'hdk', trang: { o: 'hdk', di: 1.3 } },
];

export const HS_ITEMS: readonly ItemDef[] = [
  ...THUOC.flatMap((t) => [1, 2, 3, 4].map((g): ItemDef => ({
    ...t, id: thuocId(t.id, g), base: t.id, grade: g, kind: 'thuoc', hs: true, tiem: 'thuoc', gia: r2(t.gia * HS_PHAM_GIA[g]), price: r2(t.gia * HS_PHAM_GIA[g] * BAN),
    name: g > 1 ? `${t.name} ${HS_PHAM[g]}` : t.name,
    about: g < 4 ? `${t.about} Đủ dược lực tới ${['', 'Đại Hồn Sư', 'Hồn Tông', 'Hồn Đế'][g]}.` : t.about,
  }))),
  ...VL_PHAN.flatMap(([phan, ten]) => VL_BAC.map((_, i): ItemDef => ({
    id: `hs_${phan}.${i + 1}`, kind: 'vat_lieu', hs: true, name: `${ten} ${VL_TEN[i]}`, about: 'Lấy từ xác hồn thú. Đem bán ở trấn, thành, kinh đô, Hồn Sư Thị.', price: VL_GIA[i],
  }))),
  ...TRANG.map((t): ItemDef => ({ ...t, hs: true, price: r2(t.gia * BAN) })),
  // Tinh giao (user 2026-12-07): giá rất rẻ vì người ta chỉ biết dùng tăng tinh lực chuyện phòng the; luyện hóa thì tăng căn cốt
  // (thể chất), quyết định niên hạn hồn hoàn chịu được (core/the_chat.ts). Tiệm thuốc bán tới vạn năm; mười vạn năm chỉ trong bảo khố.
  ...TINH_GIAO.map((t, i): ItemDef => ({
    id: `hs_tinh_giao.${i + 1}`, kind: 'tinh_giao', hs: true, tinhGiao: i, name: `Tinh giao ${t.ten}`, gia: t.gia, price: r2(t.gia * BAN), ...(t.ban && { tiem: 'thuoc' as const }),
    about: `Tinh giao hồn thú ${t.ten}. Người ta mua về để tăng tinh lực chuyện phòng the; ít ai biết luyện hóa được thì thân thể rắn lên (căn cốt tăng, chịu được hồn hoàn niên hạn cao hơn). Luyện hóa mất ${t.thoi}; căn cốt càng cao thì mỗi viên tăng càng ít.`,
  })),
  // Tiên thảo hái ở Băng Hỏa Lưỡng Nghi Nhãn (src/data/hon_su/tien_thao.ts, luật ở src/core/tien_thao.ts). Lời tả là cột đề xuất đã duyệt.
  ...TIEN_THAO.map((t): ItemDef => ({
    id: `tt_${t.id}`, kind: 'duoc', hs: true, tienThao: t.id, name: t.ten, price: 300, about: `Tiên thảo. ${t.deXuat}.`,
    ...(t.id === 'tuyet_sac_thien_nga_van' && { fight: { dmg: 5, doc: true, docV: 1.5, nguyen: true } }),
  })),
  { id: 'tt_la_cuu_pham', kind: 'duoc', hs: true, name: 'Lá Cửu Phẩm Tử Chi', price: 50, about: 'Cứu người trọng thương sắp chết: thương thế về không.', use: [{ do: 'injury', add: -100 }] },
  // Cỏ mới, không có trong nguyên tác (user đặt 2026-12-06): mọc quanh Băng Hỏa Lưỡng Nghi Nhãn; dùng cứu Bỉ Bỉ Đông (src/core/la_sat.ts).
  { id: 'hs_hoa_sat_thao', kind: 'vat_lieu', hs: true, name: 'Hóa Sát Thảo', price: 20, about: 'Cỏ lá xám đen mọc quanh Băng Hỏa Lưỡng Nghi Nhãn, lá hút sát khí. Đốt lên thì trấn được sát khí La Sát trong thức hải người khác.' },
  // Thần khí: khảo thứ bảy của Hải Thần Cửu Khảo (src/core/hai_than.ts). Không nhạt theo cảnh giới, không bán.
  { id: 'hai_than_tam_xoa_kich', kind: 'vu_khi', hs: true, name: 'Hải Thần Tam Xoa Kích', price: 0, about: 'Thần khí của Hải Thần. Công +40%, thủ +10%, không nhạt theo cảnh giới.', trang: { o: 'vu_khi', atk: 0.4, def: 0.1, than: true } },
];
