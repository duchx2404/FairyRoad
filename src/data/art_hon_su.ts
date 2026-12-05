// SINH TỰ ĐỘNG bởi tools/hinh_hon_su.py (hình anime nhân vật hồn sư). Đừng sửa tay.
import type { Sprite } from './art.ts';

/** Hình anime: tấm 7 dáng như Sprite, thêm cỡ thân (body) và ảnh mặt vuông (mat). */
export interface AnimeSprite extends Sprite {
  body: [number, number];
  mat: string;
}

export const HINH_HS: Record<string, AnimeSprite> = {
  duong_tam_g1: { src: 'hs/duong_tam_g1.webp', w: 2604, h: 306, poses: { dung: [0, 0, 372, 306], di1: [372, 0, 372, 306], di2: [744, 0, 372, 306], thu: [1116, 0, 372, 306], danh: [1488, 0, 372, 306], phep: [1860, 0, 372, 306], thien: [2232, 0, 372, 306] }, foot: [186, 303], body: [126, 300], mat: 'hs/duong_tam_g1_mat.webp' },
  duong_tam_g2: { src: 'hs/duong_tam_g2.webp', w: 1841, h: 306, poses: { dung: [0, 0, 263, 306], di1: [263, 0, 263, 306], di2: [526, 0, 263, 306], thu: [789, 0, 263, 306], danh: [1052, 0, 263, 306], phep: [1315, 0, 263, 306], thien: [1578, 0, 263, 306] }, foot: [131, 303], body: [126, 300], mat: 'hs/duong_tam_g2_mat.webp' },
  duong_tam_g3: { src: 'hs/duong_tam_g3.webp', w: 2380, h: 306, poses: { dung: [0, 0, 340, 306], di1: [340, 0, 340, 306], di2: [680, 0, 340, 306], thu: [1020, 0, 340, 306], danh: [1360, 0, 340, 306], phep: [1700, 0, 340, 306], thien: [2040, 0, 340, 306] }, foot: [170, 303], body: [126, 300], mat: 'hs/duong_tam_g3_mat.webp' },
};
