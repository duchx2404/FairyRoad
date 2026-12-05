// SINH TỰ ĐỘNG bởi tools/hinh_hon_su.py (hình võ hồn theo hướng phát triển và bậc). Đừng sửa tay.
import type { Huong } from './hon_su/kieu.ts';

export interface VoHonHinh { src: string; w: number; h: number }
/** Võ hồn -> hướng -> 3 bậc (1–3 vòng, 4–6 vòng, 7–9 vòng). */
export const VO_HON_HINH: Record<string, Partial<Record<Huong, VoHonHinh[]>>> = {
  lam_ngan_thao: {
    cuong_cong: [{ src: 'hs/vh/lam_ngan_thao_cuong_cong_1.webp', w: 44, h: 420 }, { src: 'hs/vh/lam_ngan_thao_cuong_cong_2.webp', w: 58, h: 420 }, { src: 'hs/vh/lam_ngan_thao_cuong_cong_3.webp', w: 58, h: 420 }],
    doc: [{ src: 'hs/vh/lam_ngan_thao_doc_1.webp', w: 420, h: 144 }, { src: 'hs/vh/lam_ngan_thao_doc_2.webp', w: 411, h: 420 }, { src: 'hs/vh/lam_ngan_thao_doc_3.webp', w: 371, h: 420 }],
    khong_che: [{ src: 'hs/vh/lam_ngan_thao_khong_che_1.webp', w: 420, h: 147 }, { src: 'hs/vh/lam_ngan_thao_khong_che_2.webp', w: 400, h: 420 }, { src: 'hs/vh/lam_ngan_thao_khong_che_3.webp', w: 364, h: 420 }],
    tri_lieu: [{ src: 'hs/vh/lam_ngan_thao_tri_lieu_1.webp', w: 265, h: 420 }, { src: 'hs/vh/lam_ngan_thao_tri_lieu_2.webp', w: 259, h: 420 }, { src: 'hs/vh/lam_ngan_thao_tri_lieu_3.webp', w: 339, h: 420 }],
  },
};
