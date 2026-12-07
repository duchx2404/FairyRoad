// Thánh Tử Võ Hồn Điện và ký túc xá riêng (user 2026-12-07).
// - Đích hệ Thiên gia là Thánh Tử (nữ là Thánh Nữ) Võ Hồn Điện.
// - Thánh Tử đang theo học thì có ký túc xá riêng trong học viện ấy.
// - Thánh Tử ra lệnh là người của Võ Hồn Điện đưa một người (đang ở cùng chỗ với người chơi) về ở hẳn ký túc xá ấy, bất kể hảo cảm.
//   Nhân vật truyện thì thoát tuyến truyện như khi vào chiến đội (truyen.ts vang); người thường thôi đi lại (npc.ts syncNpc).
//   Cho rời đi thì người ấy trở về con đường của mình.
import { CUNG_PHUNG } from './ho_dao.ts';
import { thayCap } from './hoc_vien.ts';
import { fitCap } from './hon_su.ts';
import { meet } from './npc.ts';
import { addLog, PlayerError, type Ctx, type NpcState, type RunState } from './state.ts';

/** "Thánh Tử" / "Thánh Nữ" nếu người chơi là đích hệ Thiên gia. */
export function thanhTu(run: RunState): string | undefined {
  const p = run.player;
  return p.origin === 'hs:dich_he' && p.hs?.toc === 'thien' ? (p.gender === 'nu' ? 'Thánh Nữ' : 'Thánh Tử') : undefined;
}
/** Nơi có ký túc xá riêng của Thánh Tử: học viện đang theo học. */
export const kyTucOf = (run: RunState): string | undefined => (thanhTu(run) ? run.hv?.place : undefined);
/** Những người đang ở ký túc xá riêng (có thể ở học viện cũ nếu đã đổi trường). */
export const oKyTuc = (run: RunState): NpcState[] => Object.values(run.npcs).filter((n) => n.alive && n.kyTuc);

/** Lý do chưa đưa người này về ký túc xá được; không có thì đưa được. */
export function duaKyTucBlock(run: RunState, n: NpcState | undefined): string | undefined {
  const tt = thanhTu(run);
  if (!tt) return 'Chỉ Thánh Tử Võ Hồn Điện mới có ký túc xá riêng.';
  if (!kyTucOf(run)) return `${tt} chưa theo học ở học viện nào nên chưa có ký túc xá riêng.`;
  if (!n?.alive || n.an) return 'Không gặp được người này.';
  if (n.kyTuc) return `${n.name} đã ở ký túc xá riêng của ngươi.`;
  if (n.place !== run.place) return `Phải tới chỗ ${n.name} mới đưa đi được.`;
  if (run.dead) return 'Kiếp này đã hết.';
  if (run.active || run.battle) return 'Đang có việc dở.';
  return undefined;
}

/** Đưa người này về ở ký túc xá riêng: theo lệnh Thánh Tử, không cần họ đồng ý. */
export function duaKyTuc(ctx: Ctx, id: string): void {
  const { run, world } = ctx, n = run.npcs[id], block = duaKyTucBlock(run, n);
  if (block) throw new PlayerError(block);
  const noi = kyTucOf(run)!;
  if (!n.known) meet(ctx, id);
  n.kyTuc = noi;
  n.place = noi;
  // Chỉ ghi nhật ký, không mở hộp kết quả (như bảo khố); lệnh gõ chữ làm tiếp việc sau.
  addLog(ctx, `Theo lệnh ${thanhTu(run)}, người của Võ Hồn Điện đưa ${n.name} về ở ký túc xá riêng của ngươi ở ${world.place(noi).name}.`, 'mark');
}

// ---------- Cung phụng hộ săn (user 2026-12-07) ----------
// Thánh Tử điều động được mọi cung phụng Võ Hồn Điện (đại cung phụng Thiên Đạo Lưu và các cung phụng) săn hồn hoàn cho mình, ở đâu
// cũng được: chọn một vị, sức người ấy quyết định niên hạn tối đa (như thầy học viện, hoc_vien.ts thayCap); vị ấy thân thêm.

/** Cung phụng Võ Hồn Điện trong truyện: đại cung phụng trước. */
export const CUNG_PHUNG_SAN = ['nv.thien_dao_luu', ...CUNG_PHUNG, 'nv.xa_long', 'nv.thu_huyet'];
export interface CungPhungSan { ds: { id: string; ten: string; realm: number; cap: number }[]; block?: string }
/** Những cung phụng còn sống, gặp được, kèm niên hạn tối đa mỗi vị đưa được; không phải Thánh Tử thì undefined. */
export function cungPhungSan(run: RunState): CungPhungSan | undefined {
  if (!thanhTu(run) || !run.player.hs || run.player.hs.chuaThuc) return undefined;
  const ds = CUNG_PHUNG_SAN.map((id) => run.npcs[id]).filter((n): n is NpcState => !!n?.alive && !n.an)
    .map((n) => { const realm = n.realm + n.stage / 10; return { id: n.id, ten: n.name, realm, cap: thayCap(realm) }; });
  let block: string | undefined;
  if (run.dead) block = 'Kiếp này đã hết.';
  else if (run.active || run.battle) block = 'Đang có việc dở.';
  else if (!fitCap(run)) block = 'Cung phụng chỉ đi săn khi ngươi đã tới bình cảnh, cần hồn hoàn kế tiếp.';
  else if (run.player.injury >= 60) block = 'Thương thế còn nặng, cung phụng không cho đi.';
  return { ds, ...(block && { block }) };
}

/** Cho người đang ở ký túc xá riêng rời đi: trở về con đường của mình. */
export function roiKyTuc(ctx: Ctx, id: string): void {
  const { run } = ctx, n = run.npcs[id];
  if (!n?.kyTuc) throw new PlayerError('Người này không ở ký túc xá riêng của ngươi.');
  if (run.dead) throw new PlayerError('Kiếp này đã hết.');
  delete n.kyTuc;
  addLog(ctx, `${n.name} rời ký túc xá riêng của ngươi, trở về con đường của mình.`);
}
