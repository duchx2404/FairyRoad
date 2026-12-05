// Võ hồn của thế giới hồn sư. CHỜ DUYỆT (docs/VO_HON_HON_THU.md, trang xem bảng).
// Ba nguồn: bảng của mod Đấu La; võ hồn của nhân vật truyện mà mod chưa có; võ hồn sinh từ loài hồn thú (hon_thu.ts).
// Loại, phẩm, hướng hợp của võ hồn nhân vật là do ta xếp theo cấp và cách đánh của người mang, truyện không ghi.
import type { VoHonDef, VoHonGoc } from './kieu.ts';
import { VO_HON_MOD } from './vo_hon_mod.ts';

/** Võ hồn của nhân vật Đấu La 1 (bảng nhân vật trong mod/dau_la/TONG_HOP.md) mà bảng của mod chưa có. */
const NHAN_VAT: (VoHonGoc & { ai: string })[] = [
  { id: 'mieu_ung', ten: 'Miêu Ưng', nhom: 'thu', pham: 3, hop: ['man_cong', 'cuong_cong'], ai: 'Phất Lan Đức' },
  { id: 'huong_trang', ten: 'Hương Tràng', nhom: 'thuc_an', pham: 3, hop: ['phu_tro', 'tri_lieu'], ai: 'Áo Tư Tạp' },
  { id: 'yeu_ho', ten: 'Yêu Hồ', nhom: 'thu', pham: 3, hop: ['khong_che', 'phu_tro'], ai: 'Hồ Liệt Na' },
  { id: 'hoa_diem_linh_chu', ten: 'Hỏa Diễm Lĩnh Chủ', nhom: 'ban_the', pham: 3, hop: ['cuong_cong', 'tu_cuong'], ai: 'Diễm' },
  { id: 'doc_lang', ten: 'Độc Lang', nhom: 'thu', pham: 1, hop: ['doc', 'man_cong'], ai: 'Tố Vân Đào, Hoàng Viễn' },
  { id: 'lang', ten: 'Lang', nhom: 'thu', pham: 1, hop: ['man_cong', 'cuong_cong'], ai: 'Tiêu Trần Vũ' },
  { id: 'chien_ho', ten: 'Chiến Hổ', nhom: 'thu', pham: 2, hop: ['cuong_cong', 'tu_cuong'], ai: 'Vương Thánh' },
  { id: 'duong_dau', ten: 'Đường Đậu', nhom: 'thuc_an', pham: 3, hop: ['phu_tro', 'tri_lieu'], ai: 'Thiệu Hâm' },
  { id: 'long_van_con', ten: 'Long Văn Côn', nhom: 'khi', pham: 3, hop: ['cuong_cong', 'phong_ngu'], ai: 'Lý Úc Tùng' },
  { id: 'tinh_la_ky', ten: 'Tinh La Kỳ', nhom: 'khi', pham: 3, hop: ['khong_che', 'phu_tro'], ai: 'Lư Kỳ Bân' },
  { id: 'dai_luc_tinh_tinh', ten: 'Đại Lực Tinh Tinh', nhom: 'thu', pham: 3, hop: ['cuong_cong', 'tu_cuong'], ai: 'Thái Thản, Thái Nặc, Thái Long (Lực chi nhất tộc)' },
  { id: 'kho_lau', ten: 'Khô Lâu', nhom: 'thu', pham: 2, hop: ['khong_che', 'cuong_cong'], ai: 'Kinh Linh' },
  { id: 'tri_lieu_quyen_truong', ten: 'Trị Liệu Quyền Trượng', nhom: 'khi', pham: 2, hop: ['tri_lieu', 'phu_tro'], ai: 'Giáng Châu' },
  { id: 'pha_hon_thuong', ten: 'Phá Hồn Thương', nhom: 'khi', pham: 3, hop: ['cuong_cong', 'man_cong'], ai: 'Dương Vô Địch (Phá chi nhất tộc)' },
  { id: 'ban_giap_cu_te', ten: 'Bản Giáp Cự Tê', nhom: 'thu', pham: 3, hop: ['phong_ngu', 'cuong_cong'], ai: 'Ngưu Cao (Ngự chi nhất tộc)' },
  { id: 'tiem_vi_vu_yen', ten: 'Tiêm Vĩ Vũ Yến', nhom: 'thu', pham: 3, hop: ['man_cong', 'phu_tro'], ai: 'Bạch Hạc, Bạch Trầm Hương (Mẫn chi nhất tộc)' },
  { id: 'kim_cuong_tac', ten: 'Kim Cương Tạc', nhom: 'khi', pham: 3, hop: ['cuong_cong', 'phu_tro'], ai: 'Lâu Cao' },
  { id: 'ky_nhung_thong_thien_cuc', ten: 'Kỳ Nhung Thông Thiên Cúc', nhom: 'thuc', pham: 4, hop: ['khong_che', 'doc', 'phu_tro'], ai: 'Nguyệt Quan (Cúc Đấu La)' },
  { id: 'ban_long_con', ten: 'Bàn Long Côn', nhom: 'khi', pham: 4, hop: ['cuong_cong', 'phong_ngu'], ai: 'Thiên Quân Đấu La, Hàng Ma Đấu La' },
  { id: 'thanh_tu_xa_mau', ten: 'Thanh Tử Xà Mâu', nhom: 'khi', pham: 4, hop: ['man_cong', 'doc'], ai: 'Xà Long (Xà Mâu Đấu La)' },
  { id: 'thu_huyet_ha_don', ten: 'Thứ Huyết Hà Đồn', nhom: 'thu', pham: 3, hop: ['doc', 'phong_ngu'], ai: 'Thứ Huyết (Thứ Đồn Đấu La)' },
  { id: 'hac_yeu', ten: 'Hắc Yêu', nhom: 'thu', pham: 3, hop: ['khong_che', 'doc'], ai: 'Mộng Thần Cơ (loại chưa rõ)' },
  { id: 'thien_tinh_lo', ten: 'Thiên Tinh Lô', nhom: 'khi', pham: 3, hop: ['phu_tro', 'tri_lieu'], ai: 'Bạch Bảo Sơn' },
  { id: 'thien_thanh_dang', ten: 'Thiên Thanh Đằng', nhom: 'thuc', pham: 3, hop: ['khong_che', 'tri_lieu'], ai: 'Trí Lâm' },
  { id: 'huyen_vu_quy', ten: 'Huyền Vũ Quy', nhom: 'thu', pham: 2, hop: ['phong_ngu', 'cuong_cong'], ai: 'Thạch Mặc, Thạch Ma' },
  { id: 'phong_linh_dieu', ten: 'Phong Linh Điểu', nhom: 'thu', pham: 2, hop: ['man_cong', 'phu_tro'], ai: 'Ngự Phong' },
  { id: 'quy_bao', ten: 'Quỷ Báo', nhom: 'thu', pham: 2, hop: ['man_cong', 'cuong_cong'], ai: 'Áo Tư La' },
  { id: 'doc_giac_hoa_bao_long', ten: 'Độc Giác Hỏa Bạo Long', nhom: 'thu', pham: 3, hop: ['cuong_cong', 'tu_cuong'], ai: 'Hỏa Vô Song' },
  { id: 'hoa_anh', ten: 'Hỏa Ảnh', nhom: 'thu', pham: 2, hop: ['man_cong', 'cuong_cong'], ai: 'Hỏa Vũ (loại chưa rõ)' },
  { id: 'tat_phong_song_dau_lang', ten: 'Tật Phong Song Đầu Lang', nhom: 'thu', pham: 3, hop: ['man_cong', 'cuong_cong'], ai: 'Phong Tiếu Thiên' },
  { id: 'nhai_ti', ten: 'Nhai Tí', nhom: 'thu', pham: 4, hop: ['cuong_cong', 'tu_cuong'], ai: 'Qua Long' },
  { id: 'hai_long', ten: 'Hải Long', nhom: 'thu', pham: 4, hop: ['cuong_cong', 'khong_che'], ai: 'Hải Long Đấu La' },
];

/** Võ hồn hệ trúc hợp cả bốn hướng (user chốt 2026-12-04). */
const HOP_TRUC: VoHonGoc['hop'] = ['cuong_cong', 'man_cong', 'khong_che', 'phong_ngu'];

/** Võ hồn user đặt thêm (2026-12-04). Mặc Ngọc Thần Trúc là võ hồn cấp thần. */
const MOI: VoHonGoc[] = [
  { id: 'co_truc', ten: 'Cô Trúc', nhom: 'thuc', pham: 0, ttCo: 0.5, truc: true, hop: HOP_TRUC },
  { id: 'mac_ngoc_than_truc', ten: 'Mặc Ngọc Thần Trúc', nhom: 'thuc', pham: 4, tt20: true, truc: true, hop: HOP_TRUC },
];

/** Võ hồn trúc trong danh sách cây cỏ của mod (mục 3 DANH_SACH_VO_HON.md, không nằm trong bảng VO_HON của mod);
 *  user cho vào hệ trúc 2026-12-04: hướng hợp theo hệ trúc, phẩm user đặt lại (Lôi Kiếp Trúc Đỉnh cấp, Trúc Diệp Ngư Phổ thông). */
const TRUC_MOD: VoHonGoc[] = [
  { id: 'loi_kiep_truc', ten: 'Lôi Kiếp Trúc', nhom: 'thuc', pham: 4, truc: true, hop: HOP_TRUC },
  { id: 'truc_diep_ngu', ten: 'Trúc Diệp Ngư', nhom: 'thuc', pham: 1, truc: true, hop: HOP_TRUC },
];

/** Người mang các võ hồn đã có trong bảng của mod. */
const AI_MOD: Record<string, string> = {
  lam_ngan_thao: 'Đường Tam', lam_ngan_hoang: 'A Ngân', hao_thien_chuy: 'Đường Tam, Đường Hạo, Đường Khiếu, Đường Thần',
  nhu_cot_tho: 'Tiểu Vũ', la_tam_phao: 'Đại Sư', ta_mau_bach_ho: 'Đái Mộc Bạch, Đái Duy Tư', u_minh_linh_mieu: 'Chu Trúc Thanh, Chu Trúc Vân',
  ta_hoa_phuong_hoang: 'Mã Hồng Tuấn', that_bao_luu_ly_thap: 'Ninh Vinh Vinh, Ninh Phong Trí', that_sat_kiem: 'Trần Tâm', cot_long: 'Cổ Dung',
  bich_lan_xa_hoang: 'Độc Cô Bác', bich_lan_xa: 'Độc Cô Nhạn', lam_dien_ba_vuong_long: 'Ngọc Thiên Hằng, Ngọc Thiên Tâm, Ngọc Nguyên Chấn, Ngọc La Miện',
  tu_vong_chu_hoang: 'Bỉ Bỉ Đông', phe_hon_chu_hoang: 'Bỉ Bỉ Đông', luc_duc_thien_su: 'Thiên Nhận Tuyết, Thiên Đạo Lưu, Thiên Tầm Tật',
  nguyet_nhan: 'Tà Nguyệt', hoa_long: 'Liễu Nhị Long', kim_ngac: 'Kim Ngạc Đấu La', cuu_tam_hai_duong: 'Diệp Linh Linh',
  bang_phuong_hoang: 'Thủy Băng Nhi', dai_luc_kim_cuong_hung: 'Triệu Vô Cực',
};

export const VO_HON: VoHonDef[] = [
  ...VO_HON_MOD.map((v) => ({ ...v, nguon: 'mod' as const, ...(AI_MOD[v.id] ? { ai: AI_MOD[v.id] } : {}) })),
  ...NHAN_VAT.map((v) => ({ ...v, nguon: 'nhan_vat' as const })),
  ...TRUC_MOD.map((v) => ({ ...v, nguon: 'mod' as const })),
  ...MOI.map((v) => ({ ...v, nguon: 'moi' as const })),
];
