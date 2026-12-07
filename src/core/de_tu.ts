// Thế giới hồn sư: đệ tử Giáo Hoàng Bỉ Bỉ Đông (user chốt 2026-12-06).
// - Thức tỉnh tiên thiên mãn hồn lực (từ 10) hoặc võ hồn Đỉnh cấp (kể cả võ hồn thứ hai): sứ giả Võ Hồn Điện tới mời ngay trong năm 1000;
//   người chơi nhận hoặc từ chối. Hồn thú hóa hình không được mời.
// - Nhận: vào Võ Hồn Điện ngay (bỏ yêu cầu cấp), chuyển tới Võ Hồn Thành; Giáo Hoàng chỉ điểm (tu nhanh hơn khi ở cùng chỗ với bà);
//   đồng môn Hoàng Kim Nhất Đại (Hồ Liệt Na, Tà Nguyệt, Diễm) quen sẵn, mời vào chiến đội được; Bỉ Bỉ Đông dẫn đi săn.
//   Vẫn vào học viện được. Rời Võ Hồn Điện thì thôi làm đệ tử. Là người Võ Hồn Điện nên mở luôn nhánh cứu bà (la_sat.ts).
import { passTime } from './cultivation.ts';
import { hoSan, thayCap } from './hoc_vien.ts';
import { fitCap } from './hon_su.ts';
import { meet } from './npc.ts';
import { addLog, PlayerError, type Ctx, type NpcState, type RunState } from './state.ts';
import { voHon } from './thuc_tinh.ts';
import { discover } from './travel.ts';
import { vang } from './truyen.ts';
import { HON_THU } from '../data/hon_su/hon_thu.ts';
import type { Huong } from '../data/hon_su/kieu.ts';
import { REALMS } from '../data/realms.ts';

// Chuỗi tĩnh: truyen.ts nạp vòng với tệp này.
const BBD = 'nv.bi_bi_dong', DONG_MON = ['nv.ho_liet_na', 'nv.ta_nguyet', 'nv.diem'];
const VHT = 'kinh2', F_VHD = 'f.tong15';
/** Lời mời còn tới hết năm này. */
export const MOI_HAN = 1001;
/** Giáo Hoàng chỉ điểm: tốc tu khi ở cùng chỗ với bà. */
export const CHI_DIEM = 1.2;
/** Hảo cảm khởi đầu của thầy với đệ tử. */
export const THAY_HAO_CAM = 60;
export const DI_TIME = 1 / 12;

const DINH_CAP = 4;
/** Thức tỉnh đủ tư chất: tiên thiên từ 10 hoặc võ hồn Đỉnh cấp. */
export function duTuChat(run: RunState): boolean {
  const hs = run.player.hs;
  // Chưa thức tỉnh (kiếp bắt đầu 5 tuổi): chưa ai biết tư chất; võ hồn, tiên thiên gieo sẵn không được lộ ra.
  if (!hs || hs.hoaHinh || hs.chuaThuc) return false;
  return hs.tt >= 10 || [hs.vh, hs.vh2].some((id) => !!id && (voHon(id)?.pham ?? 0) >= DINH_CAP);
}
const thay = (run: RunState): NpcState | undefined => {
  const n = run.npcs[BBD];
  return n?.alive && !vang(n) ? n : undefined;
};
/** Đang là đệ tử Bỉ Bỉ Đông (còn ở Võ Hồn Điện, bà còn sống). */
export const laDeTu = (run: RunState): boolean => run.truyen?.deTu === 'nhan' && run.tong?.fac === F_VHD && !!thay(run);

// ---------- Lời mời ----------

export function moiInfo(run: RunState): { block?: string } | undefined {
  const t = run.truyen;
  if (!t || t.deTu || run.year >= MOI_HAN || !duTuChat(run) || !thay(run)) return undefined;
  // Đã là người Võ Hồn Điện (đích hệ Thiên gia có tên từ lúc sinh) hoặc người Thiên gia: không có chuyện sứ giả tới mời vào.
  if (run.tong?.fac === F_VHD || run.player.hs?.toc === 'thien') return undefined;
  if (run.dead) return { block: 'Kiếp này đã hết.' };
  if (run.battle || run.active) return { block: 'Đang có việc dở.' };
  if (run.tong && run.tong.fac !== F_VHD) return { block: 'Ngươi đang ở tông khác, phải rời đó trước.' };
  return {};
}
export function nhanMoi(ctx: Ctx, nhan: boolean): void {
  const { run, world } = ctx, info = moiInfo(run), t = run.truyen!;
  if (!info) throw new PlayerError('Không có lời mời nào.');
  if (info.block) throw new PlayerError(info.block);
  if (!nhan) {
    t.deTu = 'khong';
    addLog(ctx, 'Từ chối lời mời của Võ Hồn Điện.');
    return;
  }
  passTime(ctx, DI_TIME);
  if (run.dead) return;
  t.deTu = 'nhan';
  run.tong ??= { fac: F_VHD, bac: 0, congHien: 0, congTich: 0, vao: run.year, luong: 0 };
  run.flags.vo_hon_dien = run.year;
  run.place = run.home = VHT;
  discover(run, world, VHT);
  const bbd = thay(run)!;
  meet(ctx, bbd.id);
  bbd.affinity = Math.max(bbd.affinity, THAY_HAO_CAM);
  for (const id of DONG_MON) {
    const n = run.npcs[id];
    if (!n?.alive) continue;
    meet(ctx, id);
    n.ket = true;
  }
  ctx.outcome = { title: 'Võ Hồn Điện', choice: 'Nhận lời', result: 'success', changes: [], items: [], text: [
    'Sứ giả Võ Hồn Điện đưa ngươi về Võ Hồn Thành. Trong Giáo Hoàng điện, Bỉ Bỉ Đông nhìn võ hồn của ngươi rất lâu rồi nhận làm đệ tử.',
    'Đồng môn của ngươi là Hoàng Kim Nhất Đại: Hồ Liệt Na, Tà Nguyệt, Diễm.',
  ] };
  addLog(ctx, 'Vào Võ Hồn Điện, bái Giáo Hoàng Bỉ Bỉ Đông làm thầy.', 'mark');
}
/** Rời Võ Hồn Điện thì thôi làm đệ tử (gọi từ roiTong). */
export function roiDeTu(run: RunState): void {
  if (run.truyen?.deTu === 'nhan') run.truyen.deTu = 'roi';
}

// ---------- Quyền lợi ----------

/** Tốc tu thêm khi ở cùng chỗ với thầy (speedSources). */
export function chiDiem(run: RunState): number {
  return laDeTu(run) && thay(run)!.place === run.place && !thay(run)!.an ? CHI_DIEM : 1;
}
/** Bỉ Bỉ Đông dẫn đi săn: ở cùng chỗ với bà, tới bình cảnh. */
export interface ThaySanBbd { thay: { ten: string; realm: number }; cap: number; loai: typeof HON_THU; block?: string }
export function deTuSanInfo(run: RunState): ThaySanBbd | undefined {
  const bbd = thay(run);
  if (!laDeTu(run) || !bbd || bbd.an || bbd.place !== run.place) return undefined;
  const cap = thayCap(bbd.realm), loai = HON_THU.filter((x) => x.chac && x.nam[0] <= cap);
  const block = run.dead ? 'Kiếp này đã hết.' : run.active || run.battle ? 'Đang có việc dở.'
    : !fitCap(run) ? 'Thầy chỉ dẫn đi săn khi ngươi đã tới bình cảnh, cần hồn hoàn kế tiếp.' : run.player.injury >= 60 ? 'Thương thế còn nặng, thầy không cho đi.' : undefined;
  return { thay: { ten: `Giáo Hoàng ${bbd.name} (${REALMS[bbd.realm].n})`, realm: bbd.realm }, cap, loai, ...(block && { block }) };
}
export function deTuSan(ctx: Ctx, loai: string, nam: number, huong: Huong): void {
  const info = deTuSanInfo(ctx.run);
  if (!info) throw new PlayerError('Phải ở cùng chỗ với thầy mới nhờ được.');
  if (info.block) throw new PlayerError(info.block);
  hoSan(ctx, info.thay, info.cap, info.loai, loai, nam, huong);
}
