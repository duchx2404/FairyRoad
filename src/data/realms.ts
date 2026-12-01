// Bảng cảnh giới: giữ nguyên của TienLo bản 1 (src/data/core.ts, commit a2bd73e).

export interface Realm {
  n: string;
  life: number; // thọ nguyên (năm)
  turn: number; // nhịp tu luyện (năm)
  pow: number; // sức chiến đấu gốc
}

export const REALMS: readonly Realm[] = [
  { n: 'Phàm Nhân', life: 72, turn: 0.25, pow: 5 },
  { n: 'Luyện Khí', life: 120, turn: 0.5, pow: 24 },
  { n: 'Trúc Cơ', life: 220, turn: 1, pow: 90 },
  { n: 'Kết Đan', life: 460, turn: 2, pow: 320 },
  { n: 'Nguyên Anh', life: 900, turn: 4, pow: 1100 },
  { n: 'Hóa Thần', life: 1800, turn: 8, pow: 3600 },
  { n: 'Luyện Hư', life: 3500, turn: 15, pow: 11000 },
  { n: 'Hợp Thể', life: 6000, turn: 30, pow: 34000 },
  { n: 'Đại Thừa', life: 10000, turn: 50, pow: 100000 },
  { n: 'Độ Kiếp', life: 15000, turn: 80, pow: 300000 },
  // Linh Giới
  { n: 'Nhân Tiên', life: 20000, turn: 100, pow: 9e5 },
  { n: 'Địa Tiên', life: 30000, turn: 120, pow: 2.7e6 },
  { n: 'Thiên Tiên', life: 50000, turn: 150, pow: 8.1e6 },
  // Tiên Giới
  { n: 'Chân Tiên', life: 80000, turn: 180, pow: 2.4e7 },
  { n: 'Huyền Tiên', life: 130000, turn: 220, pow: 7.3e7 },
  { n: 'Kim Tiên', life: 200000, turn: 260, pow: 2.2e8 },
  // Thần Giới
  { n: 'Thái Ất Kim Tiên', life: 350000, turn: 320, pow: 6.6e8 },
  { n: 'Đại La Kim Tiên', life: 600000, turn: 400, pow: 2e9 },
  { n: 'Chuẩn Thánh', life: 1e6, turn: 500, pow: 6e9 },
  // Hồng Hoang
  { n: 'Thánh Nhân', life: 1e7, turn: 700, pow: 1.8e10 },
  { n: 'Hợp Đạo', life: 1e8, turn: 1000, pow: 5.4e10 },
  // Hỗn Độn
  { n: 'Đại Đạo', life: 1e9, turn: 1500, pow: 1.6e11 },
];

/** Quãng đường đi được mỗi năm (dặm) theo cảnh giới; số của TienLo bản 1. */
export const SPEED = [1000, 1800, 4000, 8000, 16000, 32000, 64000, 128000, 260000, 500000, 8e5, 1.1e6, 1.5e6, 2e6, 2.6e6, 3.4e6, 4.5e6, 6e6, 8e6, 1.2e7, 2e7, 4e7];

/** Cỡ linh thạch của từng cảnh giới: thưởng của việc và của địch cỡ ấy, giá sách cần cảnh giới ấy. */
export const UNIT = [1, 2, 4, 8, 15, 28, 50, 85, 130, 200];
export const unitOf = (realm: number): number => UNIT[Math.max(0, Math.min(realm, UNIT.length - 1))];

export const STAGES =['Sơ Kỳ', 'Trung Kỳ', 'Hậu Kỳ', 'Viên Mãn'] as const;
export const LAST_STAGE = STAGES.length - 1;
/** Tỉ lệ gốc đột phá LÊN cảnh giới theo chỉ số. */
export const BREAK_BASE = [0, 0.75, 0.32, 0.24, 0.18, 0.14, 0.11, 0.08, 0.06, 0.05, 0.06, 0.06, 0.055, 0.05, 0.05, 0.045, 0.04, 0.04, 0.035, 0.03, 0.03, 0.025];

/** Luật Đại Đạo: chỉ một người, nên NPC tự tu không vượt Hợp Đạo. */
export const NPC_MAX_REALM = 20;
/** Tự tu trong một giới chỉ tới Độ Kiếp; phi thăng sẽ nối sau. */
export const WORLD_CAP = 9;

export const realmName = (r: number, st: number): string => (r === 0 ? REALMS[0].n : `${REALMS[r].n} ${STAGES[st]}`);
/** Số năm tu một tiểu cảnh giới với tốc độ ×1. */
export const stageYears = (r: number): number => REALMS[r].turn * 12;
