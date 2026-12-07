// Nhân vật sống và bảng mốc Đấu La 1 (truyện chữ), đợt H6a.
// Nguồn: mod/dau_la/TONG_HOP.md mục 3 (bảng mốc) và mục 4 (bảng nhân vật). Năm game = 994 + tuổi Đường Tam.
// Cấp hồn lực theo năm là SỐ ƯỚC TÍNH từ các mốc truyện có ghi (vd Đại Sư kẹt cấp 29, Phất Lan Đức Hồn Thánh),
// chỗ bảng ghi "?" thì đoán theo vai; sửa một chỗ ở đây là cả game theo.
// Võ hồn để trống = bảng ghi "?": game gieo một võ hồn vô danh hợp cấp người ấy (truyen.ts).

/** Nơi ở theo năm: mã nơi trên bản đồ hồn sư, hoặc '~lời' khi người ấy ẩn đi (không gặp được). */
export type NoiTheoNam = [number, string][];

export interface NhanVatDef {
  id: string;
  ten: string;
  gt: 'nam' | 'nu';
  /** Tuổi năm 1000 (Đường Tam 6 tuổi). */
  tuoi: number;
  vh?: string;
  /** Võ hồn song sinh (chỉ để kể; trận đánh dùng võ hồn chính). */
  vh2?: string;
  fac?: string;
  o: NoiTheoNam;
  /** Các mốc đổi nơi trong `o` (ghi năm tới nơi) mà người ấy đi bộ theo đường ngắn nhất: có mặt ở từng chặng dọc đường đúng lúc,
   *  người chơi chờ được ở dọc đường (truyen.ts dựng lịch từ bản đồ). */
  diBo?: number[];
  /** Cấp hồn lực theo năm, nội suy thẳng giữa hai mốc; trước 6 tuổi là 0. */
  cap: [number, number][];
  /** Năm mất theo truyện và cách mất. */
  mat?: [number, string];
  /** Đổi tên hiện ra từ năm ấy (Tuyết Thanh Hà lộ là Thiên Nhận Tuyết). */
  ten2?: [number, string];
  /** Nhân vật chính (TONG_HOP mục 4a). */
  chinh?: boolean;
  /** Hồn thú hóa hình: niên hạn bản thể (đợt H6c dùng). */
  hoaHinh?: number;
  /** Giấu thân phận tới năm `den`: người ngoài chỉ thấy bề ngoài này, không luận bàn được, không thấy võ hồn. */
  giau?: GiauDef;
  /** Mang độc trong người: người chơi giải độc giúp được (cơ duyên kết giao). */
  doc?: string;
}
export interface GiauDef {
  den: number;
  /** Lời tả bề ngoài hiện trong danh sách người. */
  la: string;
  /** Tên người ngoài biết. */
  ten?: string;
  /** Cấp lộ ra ngoài (mặc định cấp thật). */
  cap?: number;
  /** Thế lực người ngoài tưởng (mặc định không ghi). */
  fac?: string;
}

// Mã nơi (src/data/world_hon_su.json).
const THON = 'thon20', ND = 'tong19', NDT = 'thanh18', TT = 'thanh23', SLK = 'tong24', CT = 'thanh25';
const TD = 'kinh0', TL = 'kinh1', VHT = 'kinh2', TDHG = 'tong6', LB = 'tong7', TP = 'tong8', SH = 'tong9', TTH = 'tong10', LD = 'tong11';
const TBLL = 'tong12', HTT = 'tong13', LDT = 'tong14', GLQ = 'quan26', SLCD = 'bicanh27', TD_NGOAI = 'rung28', TD_GIUA = 'rung29', TD_LOI = 'rung30', BH = 'bicanh32', HTD = 'tong39';
// Thế lực.
const F_TDHG = 'f.tong6', F_LB = 'f.tong7', F_TP = 'f.tong8', F_SH = 'f.tong9', F_TTH = 'f.tong10', F_TBLL = 'f.tong12', F_HTT = 'f.tong13', F_LDT = 'f.tong14';
const F_VHD = 'f.tong15', F_ND = 'f.tong19', F_SLK = 'f.tong24', F_HTD = 'f.tong39';
const F_TUYET = 'f.toc.truyen0', F_DOC_CO = 'f.toc.truyen1', F_DOI = 'f.toc.truyen2', F_CHU = 'f.toc.truyen3', F_LUC = 'f.toc.truyen4', F_PHA = 'f.toc.truyen5', F_NGU = 'f.toc.truyen6', F_MAN = 'f.toc.truyen7';

/** Đường đi của vai Sử Lai Khắc Thất Quái 1006–1009 (học viện, Thiên Đấu, Đại tái). Ai giữ ghế thì đi theo đường này. */
const THAT_QUAI: NoiTheoNam = [[1006, SLK], [1007, TDHG], [1008, TD], [1008.75, VHT]];
/** Thành viên gốc Thất Quái sau Đại tái (lịch riêng của từng người). */
const SAU_DAI_TAI: NoiTheoNam = [[1009.5, SLK], [1013, TD], [1014.5, HTT], [1015, HTD], [1018, GLQ], [1020, HTT]];
const THAN_GIOI = '~đã lên Thần giới';
const SONG_THAN = 1019.5;

export const NHAN_VAT: readonly NhanVatDef[] = [
  // ---------- 4a. Nhân vật chính ----------
  {
    id: 'duong_tam', ten: 'Đường Tam', gt: 'nam', tuoi: 6, vh: 'lam_ngan_thao', vh2: 'hao_thien_chuy', chinh: true,
    // 1006–1009 đi theo vai Thất Quái, từ 1015 theo vai truyền thừa Hải Thần (VAI ở cuối file).
    o: [[1000, THON], [1000.25, ND], [1009.25, '~theo cha khổ luyện, không rõ tung tích'], [1011, SLCD], [1013, TD], [1013.75, BH], [1014, TD_GIUA], [1014.5, HTT]],
    cap: [[1000, 10], [1000.3, 11], [1006, 29], [1006.5, 31], [1009, 40], [1011, 50], [1013, 65], [1014, 70], [1015, 73], [1018, 99]],
  },
  {
    id: 'tieu_vu', ten: 'Tiểu Vũ', gt: 'nu', tuoi: 6, vh: 'nhu_cot_tho', chinh: true, hoaHinh: 100000,
    // Từ 1014,25 (phục kích): hiến tế / hồi sinh / thoát nạn do hoa_hinh.ts quyết; thoát nạn thì về lõi Tinh Đấu.
    // Theo truyện: hóa hình rồi rời Tinh Đấu Đại Sâm Lâm, vào Nặc Đinh học cùng đợt Đường Tam (1000,25). Trước đó còn ở vòng ngoài
    // Tinh Đấu; chặng tới Nặc Đinh đi bộ dọc đường (diBo), ngang qua các thôn trấn, chờ được ở dọc đường (user 2026-12-07).
    o: [[999, TD_NGOAI], [1000.25, ND], [1009.25, TD_LOI], [1013.9, TD_GIUA], [1014.25, TD_LOI]],
    diBo: [1000.25],
    // Tiên thiên mãn hồn lực: cấp 10 lúc vào Nặc Đinh (user 2026-12-07).
    cap: [[1000, 10], [1006, 29], [1009, 38], [1014, 50], [1018, 90]],
  },
  {
    id: 'duong_hao', ten: 'Đường Hạo', gt: 'nam', tuoi: 34, vh: 'hao_thien_chuy', fac: F_HTT, chinh: true, giau: { den: 1009, la: 'thợ rèn trong thôn, suốt ngày say rượu', cap: 0 },
    o: [[1000, THON], [1006, '~bỏ làng ra đi, không rõ tung tích'], [1009, VHT], [1009.25, '~ẩn cư, không rõ tung tích'], [1019, GLQ], [1020, '~ẩn cư, không rõ tung tích']],
    cap: [[1000, 95], [1019, 98]],
  },
  {
    id: 'dai_su', ten: 'Ngọc Tiểu Cương', gt: 'nam', tuoi: 36, vh: 'la_tam_phao', fac: F_ND, chinh: true,
    o: [[1000, ND], [1006, SLK], [1007, TDHG], [1008.75, VHT], [1009.5, LB], [1014.5, HTT], [1018, GLQ], [1020, HTT]],
    cap: [[1000, 29], [1013, 29], [1018, 45]],
  },
  { id: 'phat_lan_duc', ten: 'Phất Lan Đức', gt: 'nam', tuoi: 36, vh: 'mieu_ung', fac: F_SLK, chinh: true, o: [[1000, SLK], [1007, TDHG], [1008.75, VHT], [1009.5, SLK], [1014.5, HTT], [1018, GLQ], [1020, SLK]], cap: [[1000, 76], [1019, 85]] },
  { id: 'trieu_vo_cuc', ten: 'Triệu Vô Cực', gt: 'nam', tuoi: 36, vh: 'dai_luc_kim_cuong_hung', fac: F_SLK, chinh: true, o: [[1000, SLK], [1007, TDHG], [1009.5, SLK]], cap: [[1000, 74], [1019, 80]] },
  { id: 'dai_moc_bach', ten: 'Đái Mộc Bạch', gt: 'nam', tuoi: 8.5, vh: 'ta_mau_bach_ho', fac: F_DOI, chinh: true, o: [[1000, TL], [1003.5, SLK], ...SAU_DAI_TAI], cap: [[1000, 12], [1006, 37], [1009, 45], [1014, 60], [1018, 80], [1019, 88]] },
  { id: 'chu_truc_thanh', ten: 'Chu Trúc Thanh', gt: 'nu', tuoi: 6, vh: 'u_minh_linh_mieu', fac: F_CHU, chinh: true, o: [[1000, TL], [1005.5, SLK], ...SAU_DAI_TAI], cap: [[1000, 7], [1006, 27], [1009, 39], [1014, 55], [1018, 78]] },
  { id: 'ma_hong_tuan', ten: 'Mã Hồng Tuấn', gt: 'nam', tuoi: 6, vh: 'ta_hoa_phuong_hoang', chinh: true, o: [[1000, SLK], ...SAU_DAI_TAI], cap: [[1000, 6], [1006, 27], [1009, 39], [1014, 55], [1018, 78]] },
  { id: 'ao_tu_tap', ten: 'Áo Tư Tạp', gt: 'nam', tuoi: 7.5, vh: 'huong_trang', chinh: true, o: [[1000, SLK], ...SAU_DAI_TAI], cap: [[1000, 6], [1006, 27], [1009, 38], [1014, 55], [1018, 78]] },
  { id: 'ninh_vinh_vinh', ten: 'Ninh Vinh Vinh', gt: 'nu', tuoi: 6, vh: 'that_bao_luu_ly_thap', fac: F_TBLL, chinh: true, o: [[1000, TBLL], ...SAU_DAI_TAI], cap: [[1000, 9], [1006, 26], [1009, 38], [1014, 55], [1018, 79]] },
  { id: 'ninh_phong_tri', ten: 'Ninh Phong Trí', gt: 'nam', tuoi: 36, vh: 'that_bao_luu_ly_thap', fac: F_TBLL, chinh: true, o: [[1000, TBLL], [1018, GLQ], [1020, TBLL]], cap: [[1000, 77], [1019, 82]] },
  { id: 'tran_tam', ten: 'Trần Tâm', gt: 'nam', tuoi: 56, vh: 'that_sat_kiem', fac: F_TBLL, chinh: true, o: [[1000, TBLL], [1018, GLQ], [1020, TBLL]], cap: [[1000, 95], [1019, 97]] },
  { id: 'co_dung', ten: 'Cổ Dung', gt: 'nam', tuoi: 56, vh: 'cot_long', fac: F_TBLL, chinh: true, o: [[1000, TBLL], [1018, GLQ], [1020, TBLL]], cap: [[1000, 95], [1019, 96]] },
  { id: 'doc_co_bac', ten: 'Độc Cô Bác', gt: 'nam', tuoi: 66, vh: 'bich_lan_xa_hoang', fac: F_DOC_CO, chinh: true, doc: 'Độc của chính võ hồn Bích Lân Xà Hoàng ngấm vào người mấy chục năm, phát lên là đau như dao cắt.', o: [[1000, BH], [1018, GLQ], [1020, BH]], cap: [[1000, 91], [1009, 92], [1015, 95]] },
  { id: 'doc_co_nhan', ten: 'Độc Cô Nhạn', gt: 'nu', tuoi: 11, vh: 'bich_lan_xa', fac: F_DOC_CO, chinh: true, doc: 'Độc tố của võ hồn Bích Lân Xà tích trong người, cùng một bệnh với ông nội.', o: [[1000, TD], [1004, TDHG], [1015, TD]], cap: [[1000, 15], [1007, 40], [1014, 52]] },
  { id: 'ngoc_thien_hang', ten: 'Ngọc Thiên Hằng', gt: 'nam', tuoi: 12, vh: 'lam_dien_ba_vuong_long', fac: F_LDT, chinh: true, o: [[1000, LDT], [1004, TDHG], [1015, HTT]], cap: [[1000, 18], [1007, 42], [1014, 58]] },
  {
    id: 'bi_bi_dong', ten: 'Bỉ Bỉ Đông', gt: 'nu', tuoi: 36, vh: 'tu_vong_chu_hoang', vh2: 'phe_hon_chu_hoang', fac: F_VHD, chinh: true,
    // Đi Gia Lăng Quan và tử trận năm 1019 là của vai Giáo Hoàng (VAI).
    o: [[1000, VHT]], cap: [[1000, 95], [1016, 99]],
  },
  {
    id: 'thien_nhan_tuyet', ten: 'Tuyết Thanh Hà', ten2: [1015, 'Thiên Nhận Tuyết'], gt: 'nu', tuoi: 16, vh: 'luc_duc_thien_su', fac: F_VHD, chinh: true,
    giau: { den: 1015, la: 'thái tử Thiên Đấu Đế Quốc', fac: F_TUYET },
    o: [[1000, TD], [1015.25, VHT], [1019, GLQ], [1019.75, VHT]], cap: [[1000, 40], [1007, 60], [1015, 90], [1019, 99]],
  },
  { id: 'thien_dao_luu', ten: 'Thiên Đạo Lưu', gt: 'nam', tuoi: 130, vh: 'luc_duc_thien_su', fac: F_VHD, chinh: true, o: [[1000, VHT], [1019, GLQ], [1019.75, VHT]], cap: [[1000, 99]] },
  { id: 'ho_liet_na', ten: 'Hồ Liệt Na', gt: 'nu', tuoi: 11, vh: 'yeu_ho', fac: F_VHD, chinh: true, o: [[1000, VHT], [1011, SLCD], [1013, VHT], [1019, GLQ], [1019.75, VHT]], cap: [[1000, 18], [1009, 45], [1014, 60], [1019, 75]] },
  { id: 'ta_nguyet', ten: 'Tà Nguyệt', gt: 'nam', tuoi: 11, vh: 'nguyet_nhan', fac: F_VHD, chinh: true, o: [[1000, VHT], [1019, GLQ], [1019.75, VHT]], cap: [[1000, 18], [1009, 46], [1014, 60], [1019, 74]] },
  { id: 'diem', ten: 'Diễm', gt: 'nam', tuoi: 11, vh: 'hoa_diem_linh_chu', fac: F_VHD, chinh: true, o: [[1000, VHT], [1019, GLQ], [1019.75, VHT]], cap: [[1000, 17], [1009, 44], [1014, 58], [1019, 72]] },
  { id: 'lieu_nhi_long', ten: 'Liễu Nhị Long', gt: 'nu', tuoi: 36, vh: 'hoa_long', fac: F_LB, chinh: true, o: [[1000, LB], [1018, GLQ], [1020, LB]], cap: [[1000, 76], [1019, 82]] },
  { id: 'tan_minh', ten: 'Tần Minh', gt: 'nam', tuoi: 16, fac: F_TDHG, chinh: true, o: [[1000, TDHG]], cap: [[1000, 40], [1007, 58], [1019, 70]] },
  { id: 'duong_khieu', ten: 'Đường Khiếu', gt: 'nam', tuoi: 38, vh: 'hao_thien_chuy', fac: F_HTT, chinh: true, o: [[1000, HTT]], cap: [[1000, 93], [1015, 95]] },
  { id: 'ba_tac_tay', ten: 'Ba Tắc Tây', gt: 'nu', tuoi: 150, fac: F_HTD, chinh: true, o: [[1000, HTD]], cap: [[1000, 99]] },
  { id: 'tuyet_bang', ten: 'Tuyết Băng', gt: 'nam', tuoi: 11, fac: F_TUYET, chinh: true, o: [[1000, TD]], cap: [[1000, 8], [1015, 20]] },

  // ---------- 4b. Nhân vật bổ sung ----------
  { id: 'lao_kiet_khac', ten: 'Lão Kiệt Khắc', gt: 'nam', tuoi: 65, o: [[1000, THON]], cap: [[1000, 0]] },
  { id: 'to_van_dao', ten: 'Tố Vân Đào', gt: 'nam', tuoi: 30, vh: 'doc_lang', fac: F_VHD, o: [[1000, THON], [1000.25, NDT]], cap: [[1000, 26], [1015, 32]] },
  { id: 'tieu_tran_vu', ten: 'Tiêu Trần Vũ', gt: 'nam', tuoi: 11, vh: 'lang', o: [[1000, ND], [1001, NDT]], cap: [[1000, 11], [1006, 25]] },
  { id: 'vuong_thanh', ten: 'Vương Thánh', gt: 'nam', tuoi: 8, vh: 'chien_ho', o: [[1000, ND], [1004, NDT]], cap: [[1000, 8], [1006, 22]] },
  { id: 'thieu_ham', ten: 'Thiệu Hâm', gt: 'nam', tuoi: 60, vh: 'duong_dau', fac: F_SLK, o: [[1000, SLK]], cap: [[1000, 71]] },
  { id: 'ly_uc_tung', ten: 'Lý Úc Tùng', gt: 'nam', tuoi: 45, vh: 'long_van_con', fac: F_SLK, o: [[1000, SLK]], cap: [[1000, 63]] },
  { id: 'lu_ky_ban', ten: 'Lư Kỳ Bân', gt: 'nam', tuoi: 45, vh: 'tinh_la_ky', fac: F_SLK, o: [[1000, SLK]], cap: [[1000, 66]] },
  { id: 'thai_long', ten: 'Thái Long', gt: 'nam', tuoi: 6, vh: 'dai_luc_tinh_tinh', fac: F_LUC, o: [[1000, CT], [1006, LB], [1007, SLK], [1009.5, LB]], cap: [[1000, 8], [1007, 37], [1009, 40]] },
  { id: 'hoang_vien', ten: 'Hoàng Viễn', gt: 'nam', tuoi: 6, vh: 'doc_lang', o: [[1000, TT], [1007, SLK]], cap: [[1000, 6], [1007, 30], [1009, 35]] },
  { id: 'kinh_linh', ten: 'Kinh Linh', gt: 'nam', tuoi: 6, vh: 'kho_lau', o: [[1000, TT], [1007, SLK]], cap: [[1000, 6], [1007, 30], [1009, 35]] },
  { id: 'giang_chau', ten: 'Giáng Châu', gt: 'nu', tuoi: 6, vh: 'tri_lieu_quyen_truong', o: [[1000, TT], [1007, SLK]], cap: [[1000, 6], [1007, 29], [1009, 34]] },
  { id: 'thai_than', ten: 'Thái Thản', gt: 'nam', tuoi: 70, vh: 'dai_luc_tinh_tinh', fac: F_LUC, o: [[1000, CT], [1014.5, HTT], [1018, GLQ], [1020, HTT]], cap: [[1000, 85]] },
  { id: 'thai_nac', ten: 'Thái Nặc', gt: 'nam', tuoi: 40, vh: 'dai_luc_tinh_tinh', fac: F_LUC, o: [[1000, CT], [1014.5, HTT]], cap: [[1000, 58]] },
  { id: 'duong_vo_dich', ten: 'Dương Vô Địch', gt: 'nam', tuoi: 70, vh: 'pha_hon_thuong', fac: F_PHA, o: [[1000, TT], [1014.5, HTT], [1018, GLQ], [1020, HTT]], cap: [[1000, 81], [1019, 82]] },
  { id: 'nguu_cao', ten: 'Ngưu Cao', gt: 'nam', tuoi: 70, vh: 'ban_giap_cu_te', fac: F_NGU, o: [[1000, NDT], [1014.5, HTT], [1018, GLQ], [1020, HTT]], cap: [[1000, 84], [1019, 87]] },
  { id: 'bach_hac', ten: 'Bạch Hạc', gt: 'nam', tuoi: 70, vh: 'tiem_vi_vu_yen', fac: F_MAN, o: [[1000, TD], [1014.5, HTT], [1018, GLQ], [1020, HTT]], cap: [[1000, 81], [1019, 85]] },
  { id: 'bach_tram_huong', ten: 'Bạch Trầm Hương', gt: 'nu', tuoi: 4, vh: 'tiem_vi_vu_yen', fac: F_MAN, o: [[1000, TD], [1015, HTD], [1018, GLQ], [1020, HTT]], cap: [[1002, 7], [1014, 50], [1018, 60]] },
  { id: 'lau_cao', ten: 'Lâu Cao', gt: 'nam', tuoi: 60, vh: 'kim_cuong_tac', o: [[1000, CT], [1014.5, HTT]], cap: [[1000, 72]] },
  { id: 'duong_nguyet_hoa', ten: 'Đường Nguyệt Hoa', gt: 'nu', tuoi: 35, fac: F_HTT, o: [[1000, TD]], cap: [[1000, 9]] },
  {
    id: 'duong_than', ten: 'Đường Thần', gt: 'nam', tuoi: 125, vh: 'hao_thien_chuy', fac: F_HTT, giau: { den: 1013, la: 'kẻ đứng đầu Sát Lục Chi Đô', ten: 'Sát Lục Chi Vương' },
    o: [[1000, SLCD], [1013, '~rời Sát Lục Chi Đô, không rõ tung tích'], [1016, HTD]], cap: [[1000, 99]], mat: [1017, 'trút hơi thở cuối trong lòng Ba Tắc Tây trên Hải Thần Đảo'],
  },
  { id: 'nguyet_quan', ten: 'Nguyệt Quan', gt: 'nam', tuoi: 70, vh: 'ky_nhung_thong_thien_cuc', fac: F_VHD, o: [[1000, VHT], [1019, GLQ]], cap: [[1000, 95]], mat: [SONG_THAN, 'bị Đường Tam giết ở Gia Lăng Quan'] },
  { id: 'quy_mi', ten: 'Quỷ Mị', gt: 'nam', tuoi: 70, fac: F_VHD, o: [[1000, VHT], [1019, GLQ]], cap: [[1000, 95]], mat: [SONG_THAN, 'bị Đường Tam giết ở Gia Lăng Quan'] },
  { id: 'kim_ngac', ten: 'Kim Ngạc Đấu La', gt: 'nam', tuoi: 120, vh: 'kim_ngac', fac: F_VHD, o: [[1000, VHT], [1019, GLQ]], cap: [[1000, 97], [1019, 98]], mat: [SONG_THAN, 'tự bạo đỡ đòn cho Thiên Nhận Tuyết ở Gia Lăng Quan'] },
  { id: 'thien_quan', ten: 'Thiên Quân Đấu La', gt: 'nam', tuoi: 110, vh: 'ban_long_con', fac: F_VHD, o: [[1000, VHT], [1019, GLQ]], cap: [[1000, 96]], mat: [SONG_THAN, 'tử trận ở Gia Lăng Quan dưới tay Đái Mộc Bạch và Mã Hồng Tuấn'] },
  { id: 'hang_ma', ten: 'Hàng Ma Đấu La', gt: 'nam', tuoi: 110, vh: 'ban_long_con', fac: F_VHD, o: [[1000, VHT], [1019, GLQ]], cap: [[1000, 96]], mat: [SONG_THAN, 'tử trận ở Gia Lăng Quan dưới tay Đái Mộc Bạch và Mã Hồng Tuấn'] },
  { id: 'xa_long', ten: 'Xà Long', gt: 'nam', tuoi: 75, vh: 'thanh_tu_xa_mau', fac: F_VHD, giau: { den: 1015, la: 'lão hộ vệ theo sát thái tử', fac: F_TUYET }, o: [[1000, TD], [1015.25, VHT], [1019, GLQ], [1019.75, VHT]], cap: [[1000, 92], [1019, 94]] },
  { id: 'thu_huyet', ten: 'Thứ Huyết', gt: 'nam', tuoi: 75, vh: 'thu_huyet_ha_don', fac: F_VHD, giau: { den: 1015, la: 'lão hộ vệ theo sát thái tử', fac: F_TUYET }, o: [[1000, TD], [1015.25, VHT], [1019, GLQ], [1019.75, VHT]], cap: [[1000, 92], [1019, 93]] },
  { id: 'tat_lap_tu', ten: 'Tát Lạp Tư', gt: 'nam', tuoi: 60, fac: F_VHD, o: [[1000, TD]], cap: [[1000, 87]] },
  { id: 'ho_dien_chan', ten: 'Hô Diên Chấn', gt: 'nam', tuoi: 60, o: [[1000, VHT], [1019, GLQ]], cap: [[1000, 88]], mat: [SONG_THAN, 'bị Đường Tam giết ở Gia Lăng Quan'] },
  { id: 'tuyet_da', ten: 'Tuyết Dạ Đại Đế', gt: 'nam', tuoi: 60, fac: F_TUYET, o: [[1000, TD]], cap: [[1000, 20]], mat: [1017, 'trúng độc, băng hà ở Thiên Đấu Thành'] },
  { id: 'tuyet_tinh', ten: 'Tuyết Tinh thân vương', gt: 'nam', tuoi: 45, fac: F_TUYET, o: [[1000, TD]], cap: [[1000, 40]] },
  { id: 'tuyet_kha', ten: 'Tuyết Kha', gt: 'nu', tuoi: 8, fac: F_TUYET, o: [[1000, TD]], cap: [[1000, 5], [1015, 25]] },
  { id: 'mong_than_co', ten: 'Mộng Thần Cơ', gt: 'nam', tuoi: 75, vh: 'hac_yeu', fac: F_TDHG, o: [[1000, TDHG]], cap: [[1000, 86]] },
  { id: 'bach_bao_son', ten: 'Bạch Bảo Sơn', gt: 'nam', tuoi: 75, vh: 'thien_tinh_lo', fac: F_TDHG, o: [[1000, TDHG]], cap: [[1000, 85]] },
  { id: 'tri_lam', ten: 'Trí Lâm', gt: 'nam', tuoi: 72, vh: 'thien_thanh_dang', fac: F_TDHG, o: [[1000, TDHG]], cap: [[1000, 83]] },
  { id: 'diep_linh_linh', ten: 'Diệp Linh Linh', gt: 'nu', tuoi: 8, vh: 'cuu_tam_hai_duong', o: [[1000, TD], [1004, TDHG], [1015, TD]], cap: [[1000, 10], [1007, 35], [1014, 48]] },
  { id: 'thach_mac', ten: 'Thạch Mặc', gt: 'nam', tuoi: 9, vh: 'huyen_vu_quy', o: [[1000, TD], [1004, TDHG], [1015, TD]], cap: [[1000, 12], [1007, 38], [1014, 50]] },
  { id: 'thach_ma', ten: 'Thạch Ma', gt: 'nam', tuoi: 9, vh: 'huyen_vu_quy', o: [[1000, TD], [1004, TDHG], [1015, TD]], cap: [[1000, 12], [1007, 37], [1014, 49]] },
  { id: 'ngu_phong', ten: 'Ngự Phong', gt: 'nam', tuoi: 9, vh: 'phong_linh_dieu', o: [[1000, TD], [1004, TDHG], [1015, TD]], cap: [[1000, 11], [1007, 36], [1014, 48]] },
  { id: 'ao_tu_la', ten: 'Áo Tư La', gt: 'nam', tuoi: 9, vh: 'quy_bao', o: [[1000, TD], [1004, TDHG], [1015, TD]], cap: [[1000, 11], [1007, 36], [1014, 48]] },
  { id: 'hoa_vo_song', ten: 'Hỏa Vô Song', gt: 'nam', tuoi: 9, vh: 'doc_giac_hoa_bao_long', fac: F_SH, o: [[1000, SH]], cap: [[1000, 13], [1007, 42], [1013, 53]] },
  { id: 'hoa_vu', ten: 'Hỏa Vũ', gt: 'nu', tuoi: 9, vh: 'hoa_anh', fac: F_SH, o: [[1000, SH], [1015, TP]], cap: [[1000, 13], [1007, 43], [1013, 54]] },
  { id: 'phong_tieu_thien', ten: 'Phong Tiếu Thiên', gt: 'nam', tuoi: 10, vh: 'tat_phong_song_dau_lang', fac: F_TP, o: [[1000, TP]], cap: [[1000, 14], [1007, 44], [1013, 61]] },
  { id: 'thuy_bang_nhi', ten: 'Thủy Băng Nhi', gt: 'nu', tuoi: 9, vh: 'bang_phuong_hoang', fac: F_TTH, o: [[1000, TTH]], cap: [[1000, 13], [1007, 43], [1013, 52]] },
  { id: 'thuy_nguyet_nhi', ten: 'Thủy Nguyệt Nhi', gt: 'nu', tuoi: 8, fac: F_TTH, o: [[1000, TTH]], cap: [[1000, 10], [1007, 35], [1013, 45]] },
  { id: 'ngoc_thien_tam', ten: 'Ngọc Thiên Tâm', gt: 'nam', tuoi: 10, vh: 'lam_dien_ba_vuong_long', fac: F_LDT, o: [[1000, LDT], [1004, LD], [1010, VHT]], cap: [[1000, 14], [1007, 43], [1014, 55]] },
  { id: 'ngoc_nguyen_chan', ten: 'Ngọc Nguyên Chấn', gt: 'nam', tuoi: 75, vh: 'lam_dien_ba_vuong_long', fac: F_LDT, o: [[1000, LDT]], cap: [[1000, 95]], mat: [1015, 'tử trận khi Võ Hồn Điện diệt Lam Điện Bá Vương Long Tông'] },
  { id: 'ngoc_la_mien', ten: 'Ngọc La Miện', gt: 'nam', tuoi: 70, vh: 'lam_dien_ba_vuong_long', fac: F_LDT, o: [[1000, LDT], [1015, '~tông môn bị diệt, không rõ tung tích']], cap: [[1000, 86]] },
  { id: 'dai_duy_tu', ten: 'Đái Duy Tư', gt: 'nam', tuoi: 11, vh: 'ta_mau_bach_ho', fac: F_DOI, o: [[1000, TL]], cap: [[1000, 16], [1007, 45], [1014, 60]] },
  { id: 'chu_truc_van', ten: 'Chu Trúc Vân', gt: 'nu', tuoi: 9, vh: 'u_minh_linh_mieu', fac: F_CHU, o: [[1000, TL]], cap: [[1000, 13], [1007, 42], [1014, 55]] },
  { id: 'qua_long', ten: 'Qua Long', gt: 'nam', tuoi: 70, vh: 'nhai_ti', fac: F_TUYET, o: [[1000, TD], [1016, GLQ]], cap: [[1000, 82]] },
  { id: 'hai_long', ten: 'Hải Long Đấu La', gt: 'nam', tuoi: 90, vh: 'hai_long', fac: F_HTD, o: [[1000, HTD]], cap: [[1000, 95]] },
];

/** Mốc lớn của truyện. Có mặt ở `noi` trong [nam, den) thì được tận mắt chứng kiến; chuyện xong (năm `den`, hoặc `tinNam` nếu ghi) thì tin lan khắp đại lục. */
export interface MocDef {
  id: string;
  /** Tên ngắn hiện ở nơi chốn trước khi đến xem; không lộ chuyện. */
  ten: string;
  nam: number;
  /** Hết lúc xem được (mặc định nam + 0,5). */
  den?: number;
  /** Năm tin lan ra (mặc định = den). */
  tinNam?: number;
  noi: string[];
  /** Tin đồn; bỏ trống = chuyện kín, chỉ người có mặt mới biết. */
  tin?: string;
  /** Lời kể khi tận mắt thấy. */
  xem: string;
  /** Người dự chuyện: có mặt thì được quen. '@vai' = những người đang giữ vai ấy. */
  ai: string[];
  /** Người cần còn sống và còn theo truyện (không ở trong chiến đội người chơi) thì chuyện mới xảy ra. */
  can?: string[];
  /** Vai phải có người giữ thì chuyện mới xảy ra; trong lời, {vai} đổi thành tên người đang giữ. */
  vai?: string[];
  /** Chỉ xảy ra khi Đại tái 1008 ra kết quả như truyện (Sử Lai Khắc vô địch). */
  slk?: boolean;
  /** Tin thay khi Đại tái 1008 ra kết quả khác: 'ta' chiến đội người chơi vô địch, 'hoang_kim' Hoàng Kim Nhất Đại vô địch. {ta} = tên người chơi. */
  tinKhac?: Partial<Record<'ta' | 'hoang_kim', string>>;
  /** Vai đầu tiên trong `vai` phải do chính người này giữ (vd mốc Hải Thần của Đường Tam; người chơi nhận truyền thừa thì không có). */
  cua?: string;
  /** Chỉ xảy ra khi Thất Quái là đội gốc (người chơi không gia nhập Thất Quái). */
  thatQuaiGoc?: boolean;
  /** Người hóa hình này phải đã bị lộ thân phận (Tiểu Vũ ăn Tương Tư Đoạn Trường Hồng thì không lộ). */
  lo?: string;
  /** Cờ (giá trị là năm) mà có trước lúc tin lan thì chuyện không xảy ra (vd sat_luc_huy: Sát Lục Chi Đô đã sụp). */
  huy?: string;
  /** Cờ đặt (giá trị là năm tin lan) khi chuyện thật sự xảy ra: biến cố đổi bản đồ (core/bien_co.ts). */
  co?: string;
}

/** Vai trong truyện: ai giữ ghế thì đi theo đường của vai trong khung năm [tu, den); người giữ chết hoặc vào chiến đội người chơi thì người thay lấp ghế.
 *  Người chơi giữ vai (gia nhập Thất Quái, nhận truyền thừa Hải Thần) thì vai đi theo người chơi, không xếp người thay. */
export interface VaiDef {
  id: string;
  ten: string;
  /** Người giữ ghế theo truyện, mỗi ghế một người. */
  giu: string[];
  tu: number;
  den?: number;
  o: NoiTheoNam;
  /** Người thay theo thứ tự ưu tiên; rỗng = không ai thay (truyền thừa Hải Thần chỉ Đường Tam hoặc người chơi). */
  thay: string[];
  /** Chọn người thay có cấp gần người cũ nhất (mặc định: người đầu tiên còn hợp trong danh sách). */
  gan?: boolean;
  /** Người giữ vai mất năm ấy, nếu vai `neu` do nhân vật truyện giữ (Giáo Hoàng chỉ tử trận khi Đường Tam mang truyền thừa Hải Thần tới đánh). */
  mat?: [number, string];
  neu?: string;
}

export const VAI: readonly VaiDef[] = [
  {
    id: 'that_quai', ten: 'Sử Lai Khắc Thất Quái', giu: ['duong_tam', 'tieu_vu', 'dai_moc_bach', 'chu_truc_thanh', 'ma_hong_tuan', 'ao_tu_tap', 'ninh_vinh_vinh'],
    tu: 1006, den: 1009.25, o: THAT_QUAI, thay: ['hoang_vien', 'kinh_linh', 'giang_chau', 'thai_long'], gan: true,
  },
  {
    id: 'giao_hoang', ten: 'Giáo Hoàng Võ Hồn Điện', giu: ['bi_bi_dong'], tu: 1000, den: SONG_THAN, o: [[1000, VHT], [1019, GLQ]],
    thay: ['thien_nhan_tuyet', 'kim_ngac', 'nguyet_quan', 'quy_mi'], mat: [SONG_THAN, 'tử trận ở Gia Lăng Quan trong Song Thần Chi Chiến'], neu: 'hai_than',
  },
  // User chốt 2026-12-06: chỉ Đường Tam hoặc người chơi nhận truyền thừa Hải Thần; không ai khác thay.
  { id: 'hai_than', ten: 'truyền thừa Hải Thần', giu: ['duong_tam'], tu: 1015, o: [[1015, HTD], [1018, GLQ], [1020, THAN_GIOI]], thay: [] },
];

export const MOC: readonly MocDef[] = [
  {
    id: 'chuyen_cu', ten: 'Chuyện cũ', nam: 1000, den: 1000, noi: [], ai: [],
    tin: 'Chuyện cũ người ta còn kể: sáu năm trước Hạo Thiên Đấu La Đường Hạo đánh trọng thương Giáo Hoàng Thiên Tầm Tật rồi biến mất. Nay ngồi ghế Giáo Hoàng Võ Hồn Điện là Bỉ Bỉ Đông.',
    xem: '',
  },
  {
    id: 'thuc_tinh_duong_tam', ten: 'Lễ thức tỉnh ở Võ Hồn phân điện trong thôn', nam: 1000, den: 1000.25, noi: [THON], ai: ['duong_tam', 'to_van_dao', 'duong_hao', 'lao_kiet_khac'], can: ['duong_tam'],
    tin: 'Ở Thánh Hồn Thôn, chấp sự Võ Hồn Điện Tố Vân Đào thức tỉnh cho con trai người thợ rèn: võ hồn Lam Ngân Thảo, ai cũng tưởng phế, vậy mà tiên thiên hồn lực đầy mười cấp.',
    xem: 'Ngươi đứng trong đám trẻ ở Võ Hồn phân điện của thôn. Thằng bé họ Đường mở bàn tay ra là một nhánh Lam Ngân Thảo, nhưng quả cầu thủy tinh sáng rực tới mức chấp sự Tố Vân Đào phải đứng bật dậy.',
  },
  {
    id: 'nac_dinh', ten: 'Ồn ào ở dãy nhà công độc sinh', nam: 1000.25, den: 1001, noi: [ND], ai: ['duong_tam', 'tieu_vu', 'dai_su', 'tieu_tran_vu', 'vuong_thanh'], can: ['duong_tam', 'tieu_vu'],
    tin: 'Nặc Đinh Học Viện có hai học viên mới đáng chú ý là Đường Tam và Tiểu Vũ. Đại Sư Ngọc Tiểu Cương nhận Đường Tam làm đệ tử; cậu lấy hồn hoàn đầu tiên ở Liệp Hồn Sâm Lâm từ một con Mạn Đà La Xà.',
    xem: 'Dãy nhà công độc sinh ồn ào: một bé gái tóc đuôi sam vừa đánh ngã Vương Thánh, đầu nhóm công độc sinh, rồi tuyên bố từ nay nàng là lão đại. Ngoài sân, một người đàn ông gầy gò tự xưng Đại Sư đang hỏi chuyện Đường Tam.',
  },
  {
    id: 'duong_hao_di', ten: 'Lò rèn đầu thôn im tiếng', nam: 1006, den: 1006.5, noi: [THON], ai: ['lao_kiet_khac'],
    xem: 'Lò rèn đầu thôn đóng cửa, bếp nguội đã lâu. Lão Kiệt Khắc nói người thợ rèn họ Đường bỏ đi rồi, không để lại lời nào.',
  },
  {
    id: 'that_quai', ten: 'Kỳ khảo hạch của Sử Lai Khắc', nam: 1006, den: 1006.75, noi: [SLK, TT], ai: ['@that_quai', 'phat_lan_duc', 'trieu_vo_cuc'], vai: ['that_quai'],
    tin: 'Sử Lai Khắc Học Viện ở Tác Thác Thành chọn ra bảy học viên quái tài, người ta gọi là Sử Lai Khắc Thất Quái: {that_quai}.',
    xem: 'Cổng Sử Lai Khắc chỉ là một cái cổng gỗ trong thôn nhỏ, nhưng kỳ khảo hạch thì gắt đến mức hầu hết thí sinh bị đánh văng ra ngoài. Ngươi thấy Triệu Vô Cực một mình đỡ đòn hợp kích của bảy đứa trẻ.',
  },
  {
    id: 'hon_hoan_3', ten: 'Tiếng động lạ ở Tinh Đấu', nam: 1006.25, den: 1006.75, noi: [], ai: [], can: ['duong_tam'],
    tin: 'Người ta kể Đường Tam của Sử Lai Khắc lấy hồn hoàn thứ ba ở Tinh Đấu Đại Sâm Lâm từ một con Nhân Diện Ma Chu.',
    xem: '',
  },
  {
    id: 'hoang_dau', ten: 'Trận so tài với đội Hoàng Đấu', nam: 1007, den: 1008, noi: [TDHG], ai: ['@that_quai', 'doc_co_nhan', 'ngoc_thien_hang', 'tan_minh', 'dai_su'], vai: ['that_quai'], thatQuaiGoc: true,
    tin: 'Sử Lai Khắc Thất Quái về Thiên Đấu Hoàng Gia Học Viện, đấu thắng đội Hoàng Đấu của Ngọc Thiên Hằng.',
    xem: 'Trên sân đấu của Thiên Đấu Hoàng Gia Học Viện, đội Hoàng Đấu của Ngọc Thiên Hằng và Độc Cô Nhạn đang so tài với bảy học viên áo xanh của Sử Lai Khắc.',
  },
  {
    id: 'dai_tai', ten: 'Đại tái tinh anh hồn sư toàn đại lục', nam: 1008, den: 1008.75, noi: [TD], ai: ['@that_quai', 'phong_tieu_thien', 'hoa_vo_song', 'thuy_bang_nhi'],
    tin: 'Đại tái tinh anh hồn sư toàn đại lục khai mạc ở Thiên Đấu Thành; vòng chung kết sẽ đánh ở Võ Hồn Thành.',
    xem: 'Quảng trường Thiên Đấu Thành chật người. Các chiến đội Thần Phong, Sí Hỏa, Thiên Thủy, Sử Lai Khắc lần lượt lên đài.',
  },
  {
    id: 'vo_dich', ten: 'Trận chung kết Đại tái', nam: 1008.75, den: 1009, noi: [VHT], ai: ['@that_quai', 'ho_liet_na', 'ta_nguyet', 'diem'], vai: ['that_quai'],
    tin: 'Sử Lai Khắc Thất Quái thắng Hoàng Kim Nhất Đại của Võ Hồn Điện, vô địch Đại tái tinh anh hồn sư toàn đại lục.',
    tinKhac: {
      ta: 'Chiến đội của {ta} vô địch Đại tái tinh anh hồn sư toàn đại lục; cả Sử Lai Khắc Thất Quái lẫn Hoàng Kim Nhất Đại của Võ Hồn Điện đều dừng bước.',
      hoang_kim: 'Hoàng Kim Nhất Đại của Võ Hồn Điện vô địch Đại tái tinh anh hồn sư toàn đại lục; Sử Lai Khắc Thất Quái bị loại giữa đường.',
    },
    xem: 'Trên đài chung kết ở Võ Hồn Thành, Hồ Liệt Na, Tà Nguyệt, Diễm của Võ Hồn Điện đối đầu bảy học viên Sử Lai Khắc.',
  },
  {
    id: 'trao_giai', ten: 'Lễ trao giải đại tái ở Giáo Hoàng điện', nam: 1009, den: 1009.25, noi: [VHT], ai: ['duong_tam', 'tieu_vu', 'duong_hao', 'bi_bi_dong', 'ho_liet_na', 'ta_nguyet', 'diem'], can: ['duong_tam', 'tieu_vu'], slk: true, lo: 'tieu_vu',
    tin: 'Ở lễ trao giải Đại tái, Võ Hồn Điện định bắt Tiểu Vũ; Hạo Thiên Đấu La Đường Hạo hiện thân đánh Bỉ Bỉ Đông, mang Đường Tam đi. Tiểu Vũ trốn về Tinh Đấu Đại Sâm Lâm.',
    xem: 'Lễ trao giải đang dở thì cả Giáo Hoàng điện rung chuyển: một hán tử áo đen vác chùy bước vào, một mình đối đầu Giáo Hoàng Bỉ Bỉ Đông.',
  },
  {
    id: 'thac_nuoc', ten: 'Bóng người bên thác nước', nam: 1009.25, den: 1009.5, noi: ['coc21'], ai: ['duong_hao', 'duong_tam'], can: ['duong_tam'],
    xem: 'Ngươi nấp sau tảng đá, thấy hán tử vác chùy dẫn một thiếu niên vào sau thác nước. Lúc ra, thiếu niên ôm theo một khóm Lam Ngân Thảo, mắt đỏ hoe.',
  },
  {
    id: 'dia_nguc_lo', ten: 'Hai người lạ trong Sát Lục Chi Đô', nam: 1011, den: 1013, tinNam: 1013, noi: [SLCD], ai: ['duong_tam', 'ho_liet_na', 'duong_than'], can: ['duong_tam'], huy: 'sat_luc_huy',
    tin: 'Có người đi qua Địa Ngục Lộ của Sát Lục Chi Đô mà còn sống: Đường Tam, và cả Hồ Liệt Na của Võ Hồn Điện.',
    xem: 'Trong Sát Lục Chi Đô, giữa đám người giết chóc, có một thiếu niên tóc lam lặng lẽ tích sát khí, và một thiếu nữ Võ Hồn Điện luôn đi sau hắn.',
  },
  {
    id: 'nguyet_hien', ten: 'Khách lạ ở Nguyệt Hiên', nam: 1013, den: 1013.75, noi: [TD], ai: ['duong_tam', 'duong_nguyet_hoa'], can: ['duong_tam'],
    xem: 'Ở Nguyệt Hiên, chủ nhân Đường Nguyệt Hoa đang dạy một thanh niên lễ nghi quý tộc. Sát khí trên người hắn nặng đến mức hoa trong phòng héo dần.',
  },
  // Phục kích Tiểu Vũ ở Tinh Đấu năm 1014: không còn là mốc chỉ để xem; người chơi ra tay được (hoa_hinh.ts), tin lan theo kết cục.
  {
    id: 'duong_mon', ten: 'Bốn vị tộc trưởng tới chân núi', nam: 1014.5, den: 1015, noi: [HTT], ai: ['duong_tam', 'thai_than', 'duong_vo_dich', 'nguu_cao', 'bach_hac'], can: ['duong_tam'],
    tin: 'Bốn tộc đơn thuộc tính Lực, Phá, Ngự, Mẫn trở về dưới trướng Đường Môn của Đường Tam.',
    xem: 'Dưới chân núi Hạo Thiên Tông, bốn vị tộc trưởng già quỳ trước một thanh niên mang chùy, xin trở về tông môn.',
  },
  {
    id: 'lam_dien_diet', ten: 'Khói lửa trên tông môn', nam: 1015, den: 1015.25, noi: [LDT], ai: ['ngoc_nguyen_chan'], co: 'lam_dien_huy',
    tin: 'Võ Hồn Điện đánh diệt Lam Điện Bá Vương Long Tông; tông môn thành phế tích.',
    xem: 'Lửa trùm khắp Lam Điện Bá Vương Long Tông. Người của Võ Hồn Điện đi khắp nơi lùng kẻ còn sống.',
  },
  {
    id: 'cung_bien', ten: 'Hoàng cung đóng cửa', nam: 1015, den: 1015.25, noi: [TD], ai: ['thien_nhan_tuyet', 'xa_long', 'thu_huyet'], can: ['thien_nhan_tuyet'],
    tin: 'Thiên Đấu cung biến: thái tử Tuyết Thanh Hà lộ thân phận thật là Thiên Nhận Tuyết của Võ Hồn Điện.',
    xem: 'Hoàng cung Thiên Đấu đóng chặt cửa. Trên lầu cao, người mà cả thành gọi là thái tử Tuyết Thanh Hà dang ra sáu cánh vàng.',
  },
  {
    id: 'hai_than', ten: 'Người đang qua khảo hạch Hải Thần', nam: 1015, den: 1018, tinNam: 1018, noi: [HTD], ai: ['@hai_than', 'ba_tac_tay', 'hai_long'], vai: ['hai_than'], cua: 'duong_tam',
    tin: '{hai_than} qua trọn Hải Thần Cửu Khảo trên Hải Thần Đảo, nhận truyền thừa Hải Thần.',
    xem: 'Trên Hải Thần Đảo, đại cung phụng Ba Tắc Tây dõi theo một người trẻ tuổi đang qua từng khảo hạch của Hải Thần.',
  },
  {
    id: 'vo_hon_de_quoc', ten: 'Đại lễ trên quảng trường Võ Hồn Thành', nam: 1016, den: 1016.5, noi: [VHT], ai: ['@giao_hoang'], vai: ['giao_hoang'], co: 'de_quoc',
    tin: 'Võ Hồn Điện lập Võ Hồn Đế Quốc, Giáo Hoàng {giao_hoang} lên ngôi, đem quân đánh cả Thiên Đấu lẫn Tinh La.',
    xem: 'Trên quảng trường Võ Hồn Thành, Giáo Hoàng đội vương miện, tuyên bố lập Võ Hồn Đế Quốc.',
  },
  {
    id: 'tro_ve', ten: 'Quân trên tường thành reo hò', nam: 1018, den: 1019, noi: [GLQ], ai: ['@hai_than', 'tieu_vu'], vai: ['hai_than'], cua: 'duong_tam',
    tin: '{hai_than} mang truyền thừa Hải Thần trở về đại lục, tới Gia Lăng Quan.',
    xem: 'Trên tường Gia Lăng Quan, quân Thiên Đấu reo hò: người kế thừa Hải Thần đã trở về.',
  },
  {
    id: 'dai_minh', ten: 'Đại Minh, Nhị Minh', nam: 1018, den: 1018.5, noi: [], ai: [], vai: ['hai_than'], cua: 'duong_tam',
    tin: 'Đại Minh và Nhị Minh của Tinh Đấu Đại Sâm Lâm hiến tế cho Đường Tam; từ nay không ai gặp lại hai con ấy nữa.',
    xem: '',
  },
  {
    id: 'song_than', ten: 'Trận chiến trên bầu trời Gia Lăng Quan', nam: 1019, den: SONG_THAN, tinNam: SONG_THAN, noi: [GLQ], ai: ['@hai_than', '@giao_hoang', 'thien_dao_luu'], vai: ['hai_than', 'giao_hoang'], cua: 'duong_tam', co: 'de_quoc_tan',
    tin: 'Song Thần Chi Chiến ở Gia Lăng Quan: {hai_than} đánh bại Giáo Hoàng {giao_hoang}. Giáo Hoàng tử trận, Võ Hồn Đế Quốc tan rã.',
    xem: 'Hai luồng thần lực, một xanh thẳm một đỏ máu, va nhau trên bầu trời Gia Lăng Quan.',
  },
  {
    id: 'than_gioi', ten: 'Thần giới', nam: 1020, den: 1020, noi: [], ai: [], vai: ['hai_than'], cua: 'duong_tam',
    tin: '{hai_than} rời nhân gian, lên Thần giới.',
    xem: '',
  },
];
