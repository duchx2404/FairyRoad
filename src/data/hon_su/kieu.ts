// Kiểu dữ liệu của thế giới hồn sư (thiết kế: docs/THE_GIOI_HON_SU.md).

/** Hướng hồn kỹ: hồn hoàn mang hướng nào thì ban hồn kỹ hướng đó; võ hồn hợp hướng nào thì mạnh thêm. */
export type Huong = 'cuong_cong' | 'man_cong' | 'khong_che' | 'doc' | 'phong_ngu' | 'tu_cuong' | 'phu_tro' | 'tri_lieu';
export const TEN_HUONG: Record<Huong, string> = {
  cuong_cong: 'cường công', man_cong: 'mẫn công', khong_che: 'khống chế', doc: 'độc',
  phong_ngu: 'phòng ngự', tu_cuong: 'tự cường', phu_tro: 'phụ trợ', tri_lieu: 'trị liệu',
};

/** Loại võ hồn. */
export type NhomVoHon = 'khi' | 'thu' | 'thuc' | 'thuc_an' | 'ban_the';
export const TEN_NHOM: Record<NhomVoHon, string> = { khi: 'Khí', thu: 'Thú', thuc: 'Cây cỏ', thuc_an: 'Thức ăn', ban_the: 'Bản thể' };

/** Phẩm võ hồn 0..4; tiên thiên hồn lực theo phẩm (cấp thần cố định 20). */
export const TEN_PHAM = ['Phế võ hồn', 'Phổ thông', 'Ưu tú', 'Cực phẩm', 'Đỉnh cấp'];
export const TIEN_THIEN = ['0–2', '2–4', '4–6', '6–8', '8–10'];

export interface VoHonGoc {
  id: string;
  ten: string;
  nhom: NhomVoHon;
  pham: number;
  hop: Huong[];
  /** Cấp thần: tiên thiên 20 cấp. */
  tt20?: boolean;
  /** Tiên thiên hồn lực cố định, thay cho khoảng theo phẩm (vd Cô Trúc 0,5 cấp). */
  ttCo?: number;
  /** Võ hồn hệ trúc: hợp cường công, mẫn công, khống chế, phòng ngự; ăn Mặc Ngọc Thần Trúc thì tiến hóa thành võ hồn Mặc Ngọc Thần Trúc. */
  truc?: boolean;
}
export interface VoHonDef extends VoHonGoc {
  /** mod: bảng của mod Đấu La; nhan_vat: võ hồn của nhân vật truyện; hon_thu: sinh từ loài hồn thú; moi: đặt mới. */
  nguon: 'mod' | 'nhan_vat' | 'hon_thu' | 'moi';
  /** Ai mang võ hồn này trong truyện. */
  ai?: string;
}

/** Vùng hồn thú sinh sống (gắn với loại nơi và vùng trên bản đồ). */
export type Vung = 'liep_hon' | 'td_ngoai' | 'td_giua' | 'td_loi' | 'lac_nhat' | 'cuc_bac' | 'bang_hai' | 'bien' | 'ta_ma' | 'khong_ro';
export const TEN_VUNG: Record<Vung, string> = {
  liep_hon: 'Liệp Hồn Sâm Lâm', td_ngoai: 'Tinh Đấu vòng ngoài', td_giua: 'Tinh Đấu vòng giữa', td_loi: 'Tinh Đấu vùng lõi',
  lac_nhat: 'Lạc Nhật Sâm Lâm', cuc_bac: 'Cực Bắc Chi Địa', bang_hai: 'Băng Hải', bien: 'Biển quanh Hải Thần Đảo',
  ta_ma: 'Tà Ma Sâm Lâm', khong_ro: 'Truyện không nói nơi ở',
};

/** Nhóm hình của hồn thú (để vẽ và để xếp). */
export type NhomThu = 'thu' | 'dieu' | 'xa' | 'trung' | 'thuy' | 'thuc' | 'linh';
export const TEN_NHOM_THU: Record<NhomThu, string> = { thu: 'Thú', dieu: 'Chim', xa: 'Rắn', trung: 'Trùng', thuy: 'Thủy tộc', thuc: 'Thực vật', linh: 'U linh, nguyên tố' };

export interface HonThuDef {
  id: string;
  ten: string;
  nhom: NhomThu;
  /** Vùng trên bản đồ game (đề xuất, theo nơi ở trong truyện). */
  vung: Vung[];
  /** Niên hạn thường gặp trong game [thấp, cao] (đề xuất; truyện chỉ cho vài con cụ thể). */
  nam: [number, number];
  /** Hướng của hồn hoàn rơi ra (đề xuất, theo hồn kỹ / tả trong truyện). */
  huong: Huong[];
  /** Bộ truyện có loài này: '1', '1, 2'… */
  bo: string;
  /** Đã có nguồn chắc; false = tên hoặc chi tiết chưa đối chiếu được với truyện, cần tra trước khi dùng. */
  chac: boolean;
  /** Nơi ở theo truyện. */
  noi: string;
  /** Con cụ thể trong truyện, ai hấp thu, điều chưa chắc. */
  ghi: string;
  /** Võ hồn cùng loài, khác id loài. */
  voHon?: string;
}

/** Tiên thảo (tiên phẩm dược thảo) mọc ở Băng Hỏa Lưỡng Nghi Nhãn: mỗi kiếp mỗi cây một lần. */
export interface TienThaoDef {
  id: string;
  ten: string;
  /** Người dùng trong truyện Đấu La 1. */
  ai: string;
  /** Công dụng theo nguồn tra (bài tổng hợp trên mạng, không phải nguyên văn truyện). */
  truyen: string;
  /** Đề xuất luật trong game (chờ duyệt). */
  deXuat: string;
  /** Tên khác, chỗ các nguồn lệch nhau. */
  ghi?: string;
}

/** Hồn thú có tên của truyện: mỗi kiếp gặp một lần. */
export interface HonThuCoTen {
  id: string;
  ten: string;
  loai: string; // id võ hồn bản thể
  nam: number; // niên hạn thời Đấu La 1
  vung: string;
  ghi: string;
  /** Số hồn đan (như hồn sư cấp 99): mỗi viên mạnh thêm ×1,3. */
  honDan?: number;
  /** Sức đánh so với con cùng niên hạn (1 = thường); con không giỏi đánh thì thấp. */
  chien?: number;
  /** Tinh thần lực cộng thêm so với con cùng niên hạn. */
  ttl?: number;
  /** Giỏi lẩn trốn, mô phỏng khí tức: định đánh thì nó tìm cách lẩn mất (tinh thần lực của ngươi càng cao càng khó lừa). */
  tron?: boolean;
}
