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
  pc_nam1_g1: { src: 'hs/pc_nam1_g1.webp', w: 1659, h: 306, poses: { dung: [0, 0, 237, 306], di1: [237, 0, 237, 306], di2: [474, 0, 237, 306], thu: [711, 0, 237, 306], danh: [948, 0, 237, 306], phep: [1185, 0, 237, 306], thien: [1422, 0, 237, 306] }, foot: [118, 303], body: [126, 300], mat: 'hs/pc_nam1_g1_mat.webp' },
  pc_nam1_g2: { src: 'hs/pc_nam1_g2.webp', w: 1995, h: 306, poses: { dung: [0, 0, 285, 306], di1: [285, 0, 285, 306], di2: [570, 0, 285, 306], thu: [855, 0, 285, 306], danh: [1140, 0, 285, 306], phep: [1425, 0, 285, 306], thien: [1710, 0, 285, 306] }, foot: [142, 303], body: [126, 300], mat: 'hs/pc_nam1_g2_mat.webp' },
  pc_nam2_g1: { src: 'hs/pc_nam2_g1.webp', w: 1645, h: 306, poses: { dung: [0, 0, 235, 306], di1: [235, 0, 235, 306], di2: [470, 0, 235, 306], thu: [705, 0, 235, 306], danh: [940, 0, 235, 306], phep: [1175, 0, 235, 306], thien: [1410, 0, 235, 306] }, foot: [117, 303], body: [126, 300], mat: 'hs/pc_nam2_g1_mat.webp' },
  pc_nam2_g2: { src: 'hs/pc_nam2_g2.webp', w: 1967, h: 306, poses: { dung: [0, 0, 281, 306], di1: [281, 0, 281, 306], di2: [562, 0, 281, 306], thu: [843, 0, 281, 306], danh: [1124, 0, 281, 306], phep: [1405, 0, 281, 306], thien: [1686, 0, 281, 306] }, foot: [140, 303], body: [126, 300], mat: 'hs/pc_nam2_g2_mat.webp' },
  pc_nam3_g1: { src: 'hs/pc_nam3_g1.webp', w: 1687, h: 306, poses: { dung: [0, 0, 241, 306], di1: [241, 0, 241, 306], di2: [482, 0, 241, 306], thu: [723, 0, 241, 306], danh: [964, 0, 241, 306], phep: [1205, 0, 241, 306], thien: [1446, 0, 241, 306] }, foot: [120, 303], body: [126, 300], mat: 'hs/pc_nam3_g1_mat.webp' },
  pc_nam3_g2: { src: 'hs/pc_nam3_g2.webp', w: 1967, h: 306, poses: { dung: [0, 0, 281, 306], di1: [281, 0, 281, 306], di2: [562, 0, 281, 306], thu: [843, 0, 281, 306], danh: [1124, 0, 281, 306], phep: [1405, 0, 281, 306], thien: [1686, 0, 281, 306] }, foot: [140, 303], body: [126, 300], mat: 'hs/pc_nam3_g2_mat.webp' },
  pc_nam4_g1: { src: 'hs/pc_nam4_g1.webp', w: 1701, h: 306, poses: { dung: [0, 0, 243, 306], di1: [243, 0, 243, 306], di2: [486, 0, 243, 306], thu: [729, 0, 243, 306], danh: [972, 0, 243, 306], phep: [1215, 0, 243, 306], thien: [1458, 0, 243, 306] }, foot: [121, 303], body: [126, 300], mat: 'hs/pc_nam4_g1_mat.webp' },
  pc_nam4_g2: { src: 'hs/pc_nam4_g2.webp', w: 1995, h: 306, poses: { dung: [0, 0, 285, 306], di1: [285, 0, 285, 306], di2: [570, 0, 285, 306], thu: [855, 0, 285, 306], danh: [1140, 0, 285, 306], phep: [1425, 0, 285, 306], thien: [1710, 0, 285, 306] }, foot: [142, 303], body: [126, 300], mat: 'hs/pc_nam4_g2_mat.webp' },
  tieu_vu_g1: { src: 'hs/tieu_vu_g1.webp', w: 1848, h: 306, poses: { dung: [0, 0, 264, 306], di1: [264, 0, 264, 306], di2: [528, 0, 264, 306], thu: [792, 0, 264, 306], danh: [1056, 0, 264, 306], phep: [1320, 0, 264, 306], thien: [1584, 0, 264, 306] }, foot: [132, 303], body: [126, 300], mat: 'hs/tieu_vu_g1_mat.webp' },
  tieu_vu_g2: { src: 'hs/tieu_vu_g2.webp', w: 2065, h: 306, poses: { dung: [0, 0, 295, 306], di1: [295, 0, 295, 306], di2: [590, 0, 295, 306], thu: [885, 0, 295, 306], danh: [1180, 0, 295, 306], phep: [1475, 0, 295, 306], thien: [1770, 0, 295, 306] }, foot: [147, 303], body: [126, 300], mat: 'hs/tieu_vu_g2_mat.webp' },
};
