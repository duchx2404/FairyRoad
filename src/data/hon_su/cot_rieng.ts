// Hồn cốt riêng của truyện: hồn kỹ đặt sẵn theo truyện thay vì rút theo hướng, kèm năng lực ngoài trận.
// Tệp dữ liệu, không nạp mã khác (cultivation.ts, hon_cot.ts, hon_ky.ts cùng dùng).
import type { Huong } from './kieu.ts';

export interface CotRieng {
  /** Hồn kỹ theo truyện: [mã chiêu trong SKILLS, tên riêng]. Chiêu đã có ở hồn hoàn thì lùi sang chiêu khác cùng hướng. */
  ky: readonly (readonly [string, string])[];
  /** Bay được như có ngoại phụ hồn cốt dạng cánh: đi đường nhanh như Phong Hào, bỏ chạy dễ hơn, qua được nơi cần bay. */
  bay?: boolean;
  /** Thương thế lành nhanh gấp ngần này lần (tĩnh dưỡng và khi đi lại). Đề xuất, đo lại bằng bot. */
  lanh?: number;
  /** Tác dụng riêng, hiện ở thẻ hồn cốt. */
  tac: string;
}

export const COT_RIENG: Record<string, CotRieng> = {
  // Đấu La 1: A Ngân hiến tế cho Đường Hạo năm 994; Đường Hạo không hấp thu khối hồn cốt mà giấu sau thác nước gần Thánh Hồn Thôn
  // để dành cho Đường Tam. Hai hồn kỹ theo truyện: "Dã hỏa thiêu bất tận, xuân phong xuy hựu sinh" (thân thể tự hồi phục,
  // cụt chi cũng mọc lại) và phi hành (bay, mang theo được người khác).
  a_ngan: {
    ky: [['tich_huyet', 'Xuân Phong Hựu Sinh'], ['phu_van', 'Lam Ngân Phi Hành']],
    bay: true,
    lanh: 2,
    tac: 'bay được; thương thế lành nhanh gấp đôi',
  },
};

/** Khối hồn cốt A Ngân để lại sau thác nước: Hữu thối cốt Lam Ngân Hoàng mười vạn năm. */
export const COT_A_NGAN: { loai: string; ten: string; nam: number; huong: Huong; vi: number; rieng: string; hienTe: boolean } = {
  loai: 'lam_ngan_hoang', ten: 'Lam Ngân Hoàng', nam: 100000, huong: 'tri_lieu', vi: 5, rieng: 'a_ngan', hienTe: true,
};
