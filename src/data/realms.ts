// Bảng cảnh giới. Hai bộ luật: tu tiên (giữ nguyên của TienLo bản 1, src/data/core.ts, commit a2bd73e) và hồn sư.
// Mỗi trang chỉ mở một thế giới, nên bộ luật chọn một lần lúc khởi động bằng useRules(); mặc định là tu tiên.
// Các bảng là `export let` để nơi nhập luôn đọc đúng bộ đang dùng.

export interface Realm {
  n: string;
  life: number; // thọ nguyên (năm)
  turn: number; // nhịp tu luyện (năm)
  pow: number; // sức chiến đấu gốc
}

export type RuleId = 'tu_tien' | 'hon_su';

const TT_REALMS: readonly Realm[] = [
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

/**
 * Hồn sư (thiết kế docs/THE_GIOI_HON_SU.md mục 3.3). Mỗi cảnh giới 10 cấp hồn lực: Hồn Sĩ cấp 1–10, Hồn Sư 11–20…
 * Phong Hào Đấu La 91–100. turn = số năm bế quan tu trọn một cảnh giới ở tốc độ ×1 ("Nhịp Đấu La" của mod).
 * Thọ nguyên và sức chiến đấu là số đề xuất, đo lại bằng bot.
 */
const HS_REALMS: readonly Realm[] = [
  { n: 'Phàm Nhân', life: 70, turn: 0.5, pow: 5 },
  { n: 'Hồn Sĩ', life: 80, turn: 0.5, pow: 12 },
  { n: 'Hồn Sư', life: 85, turn: 0.8, pow: 26 },
  { n: 'Đại Hồn Sư', life: 90, turn: 1.2, pow: 55 },
  { n: 'Hồn Tôn', life: 100, turn: 1.6, pow: 115 },
  { n: 'Hồn Tông', life: 110, turn: 2, pow: 240 },
  { n: 'Hồn Vương', life: 120, turn: 2.4, pow: 500 },
  { n: 'Hồn Đế', life: 135, turn: 2.8, pow: 1000 },
  { n: 'Hồn Thánh', life: 150, turn: 3.2, pow: 2000 },
  { n: 'Hồn Đấu La', life: 170, turn: 4, pow: 4000 },
  { n: 'Phong Hào Đấu La', life: 200, turn: 4.8, pow: 8000 },
  { n: 'Thần', life: 1e6, turn: 10, pow: 1e5 },
];

interface Rules {
  realms: readonly Realm[];
  stages: readonly string[];
  speed: readonly number[];
  unit: readonly number[];
  breakBase: readonly number[];
  npcMax: number;
  worldCap: number;
}
const TU_TIEN: Rules = {
  realms: TT_REALMS,
  stages: ['Sơ Kỳ', 'Trung Kỳ', 'Hậu Kỳ', 'Viên Mãn'],
  /** Quãng đường đi được mỗi năm (dặm) theo cảnh giới; số của TienLo bản 1. */
  speed: [1000, 1800, 4000, 8000, 16000, 32000, 64000, 128000, 260000, 500000, 8e5, 1.1e6, 1.5e6, 2e6, 2.6e6, 3.4e6, 4.5e6, 6e6, 8e6, 1.2e7, 2e7, 4e7],
  /** Cỡ linh thạch của từng cảnh giới: thưởng của việc và của địch cỡ ấy, giá sách cần cảnh giới ấy. */
  unit: [1, 2, 4, 8, 15, 28, 50, 85, 130, 200],
  /** Tỉ lệ gốc đột phá LÊN cảnh giới theo chỉ số. */
  breakBase: [0, 0.75, 0.32, 0.24, 0.18, 0.14, 0.11, 0.08, 0.06, 0.05, 0.06, 0.06, 0.055, 0.05, 0.05, 0.045, 0.04, 0.04, 0.035, 0.03, 0.03, 0.025],
  /** Luật Đại Đạo: chỉ một người, nên NPC tự tu không vượt Hợp Đạo. */
  npcMax: 20,
  /** Tự tu trong một giới chỉ tới Độ Kiếp; phi thăng sẽ nối sau. */
  worldCap: 9,
};
const HON_SU: Rules = {
  realms: HS_REALMS,
  /** Mười cấp trong một cảnh giới; tên hiện bằng số cấp (realmName). */
  stages: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
  /** Đi đường: Thánh Hồn Thôn tới Nặc Đinh vài tuần, Thiên Đấu tới Tinh La vài tháng. */
  speed: [20000, 24000, 28000, 33000, 40000, 48000, 58000, 70000, 85000, 105000, 130000, 300000],
  unit: [1, 2, 4, 8, 15, 28, 50, 85, 130, 200, 300, 500],
  /** NPC qua bình cảnh: coi như tìm được hồn hoàn hợp niên hạn; càng cao càng khó. */
  breakBase: [0, 1, 0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2, 0.1, 0],
  npcMax: 10,
  /** Cấp 100 (Thần) cần khảo hạch thần, chưa làm. */
  worldCap: 10,
};

export let RULES: RuleId = 'tu_tien';
export let REALMS: readonly Realm[] = TU_TIEN.realms;
export let SPEED: readonly number[] = TU_TIEN.speed;
export let UNIT: readonly number[] = TU_TIEN.unit;
export let STAGES: readonly string[] = TU_TIEN.stages;
export let LAST_STAGE = STAGES.length - 1;
export let BREAK_BASE: readonly number[] = TU_TIEN.breakBase;
export let NPC_MAX_REALM = TU_TIEN.npcMax;
export let WORLD_CAP = TU_TIEN.worldCap;

/** Chọn bộ luật cho cả trang. Gọi trước khi dựng World và Game. */
export function useRules(id: RuleId): void {
  const r = id === 'hon_su' ? HON_SU : TU_TIEN;
  RULES = id;
  REALMS = r.realms;
  SPEED = r.speed;
  UNIT = r.unit;
  STAGES = r.stages;
  LAST_STAGE = r.stages.length - 1;
  BREAK_BASE = r.breakBase;
  NPC_MAX_REALM = r.npcMax;
  WORLD_CAP = r.worldCap;
}
export const isHonSu = (): boolean => RULES === 'hon_su';
/** Bậc cao nhất tu được trong một cảnh giới. Hồn sư: cấp 99 là cực hạn của người (Phong Hào dừng ở bậc 8 = cấp 99); cấp 100 là Thần. */
export const topStage = (realm: number): number => (RULES === 'hon_su' && realm >= WORLD_CAP ? LAST_STAGE - 1 : LAST_STAGE);

export const unitOf = (realm: number): number => UNIT[Math.max(0, Math.min(realm, UNIT.length - 1))];

/** Cấp hồn lực (1..100) của một cảnh giới hồn sư và một bậc trong đó. */
export const hsLevel = (r: number, st: number): number => (r === 0 ? 0 : (r - 1) * 10 + st + 1);
export const realmName = (r: number, st: number): string =>
  r === 0 ? REALMS[0].n : RULES === 'hon_su' ? `${REALMS[r].n} cấp ${hsLevel(r, st)}` : `${REALMS[r].n} ${STAGES[st]}`;
/** Số năm tu một tiểu cảnh giới (một cấp hồn lực) với tốc độ ×1. */
export const stageYears = (r: number): number => (RULES === 'hon_su' ? REALMS[r].turn / 10 : REALMS[r].turn * 12);
