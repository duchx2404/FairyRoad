// Thế giới hồn sư, đợt H6d: bản đồ đổi theo biến cố của tuyến truyện Đấu La 1 (user chốt "đổi cả bản đồ", TONG_HOP.md mục 5.3).
// - Lam Điện Bá Vương Long Tông thành phế tích khi mốc lam_dien_diet xảy ra (1015,25): hết tông để vào, người trong tông phần lớn chết,
//   số còn lại chạy về Hạo Thiên Tông (như truyện: tàn dư Lam Điện nương nhờ Đường Môn).
// - Sát Lục Chi Đô thành phế tích khi người chơi ném Tuyết Sắc Thiên Nga Vẫn xuống huyết trì (cờ sat_luc_huy, tien_thao.ts).
// - Võ Hồn Đế Quốc: đất Võ Hồn Điện đổi tên từ lúc lập quốc (mốc vo_hon_de_quoc, 1016,5) tới Song Thần Chi Chiến (mốc song_than);
//   trong thời chiến Gia Lăng Quan là chiến tuyến, hiểm hơn. Song Thần không xảy ra (Giáo Hoàng không tử trận) thì đế quốc còn đó.
// Phần đổi tính lại từ cờ trong RunState; World giữ bản đang dùng (World.setDoi).
import { kill } from './npc.ts';
import { keyed } from './rng.ts';
import { addLog, type Ctx, type RunState } from './state.ts';
import type { DoiBanDo, World } from './world.ts';

export const LAM_DIEN = 'tong14', F_LAM_DIEN = 'f.tong14', SAT_LUC_DO = 'bicanh27', GIA_LANG = 'quan26', NUOC_VHD = 'nuoc2';
const HAO_THIEN = 'tong13';
/** Người trong Lam Điện Tông (không phải nhân vật truyện) chết khi tông bị diệt với xác suất này; còn lại chạy về Hạo Thiên Tông. */
export const LAM_DIEN_CHET = 0.7;
/** Độ hiểm của Gia Lăng Quan trong thời Võ Hồn Đế Quốc đánh Thiên Đấu. */
export const CHIEN_TUYEN = 3;

/** Võ Hồn Đế Quốc đang tồn tại. */
export const deQuoc = (run: RunState): boolean => run.flags.de_quoc !== undefined && run.flags.de_quoc_tan === undefined;

/** Phần bản đồ đổi theo cờ biến cố của kiếp. */
export function doiBanDo(run: RunState): DoiBanDo {
  const f = run.flags, noi: NonNullable<DoiBanDo['noi']> = {}, nuoc: Record<string, string> = {}, diet: string[] = [];
  if (f.lam_dien_huy !== undefined) {
    noi[LAM_DIEN] = { name: 'Phế tích Lam Điện Tông', kind: 'ditich', people: undefined };
    diet.push(F_LAM_DIEN);
  }
  if (f.sat_luc_huy !== undefined) noi[SAT_LUC_DO] = { name: 'Phế tích Sát Lục Chi Đô', kind: 'ditich', danger: 2 };
  if (deQuoc(run)) {
    nuoc[NUOC_VHD] = 'Võ Hồn Đế Quốc';
    noi[GIA_LANG] = { danger: CHIEN_TUYEN };
  }
  return { noi, nuoc, diet };
}

/** Một câu kể vì sao nơi này khác xưa (thẻ Nơi chốn). */
export function bienCoNote(run: RunState, id: string): string | undefined {
  const f = run.flags, nam = (v: unknown) => Math.floor(Number(v));
  if (id === LAM_DIEN && f.lam_dien_huy !== undefined) return `Năm ${nam(f.lam_dien_huy)} Võ Hồn Điện đánh diệt Lam Điện Bá Vương Long Tông; nay chỉ còn tường đổ, tro tàn, không ai ở.`;
  if (id === SAT_LUC_DO && f.sat_luc_huy !== undefined) return `Năm ${nam(f.sat_luc_huy)} huyết trì nhiễm kịch độc, Sát Lục Chi Đô sụp đổ; sát khí tan gần hết.`;
  if (id === GIA_LANG && deQuoc(run)) return 'Chiến tuyến giữa Võ Hồn Đế Quốc và Thiên Đấu: quân hai bên giằng co dưới chân thành.';
  return undefined;
}

/** Đặt bản đồ của World theo kiếp này. */
export const apBanDo = (world: World, run?: RunState): void => world.setDoi(run && doiBanDo(run));

/** Gọi từ truyenSync sau khi xét mốc: xử lý hậu quả một lần cho mỗi biến cố, rồi đặt lại bản đồ. */
export function bienCoTick(ctx: Ctx): void {
  const { run } = ctx;
  if (run.flags.lam_dien_huy !== undefined && run.flags.lam_dien_xong === undefined) lamDienDiet(ctx, Number(run.flags.lam_dien_huy));
  apBanDo(ctx.world, run);
}

function lamDienDiet(ctx: Ctx, year: number): void {
  const { run } = ctx;
  run.flags.lam_dien_xong = year;
  for (const n of Object.values(run.npcs)) {
    if (!n.alive || n.truyen || (n.faction !== F_LAM_DIEN && n.home !== LAM_DIEN)) continue;
    if (keyed(run.seed, 'lam_dien', n.id).chance(LAM_DIEN_CHET)) kill(ctx, n, year, 'chết khi Võ Hồn Điện diệt Lam Điện Bá Vương Long Tông');
    else {
      delete n.faction;
      n.home = n.place = HAO_THIEN;
    }
  }
  if (run.tong?.fac === F_LAM_DIEN) {
    delete run.tong;
    addLog(ctx, 'Lam Điện Bá Vương Long Tông bị diệt; ngươi không còn tông môn. Cống hiến còn lại mất theo.', 'bad', year);
  }
  if (run.place === LAM_DIEN && !run.dead) addLog(ctx, 'Ngươi thoát ra khỏi biển lửa trên Lam Điện Bá Vương Long Tông.', 'bad', year);
}
