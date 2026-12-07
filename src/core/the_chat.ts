// Thể chất và bảo khố gia tộc (user 2026-12-07).
// - Thể chất là căn cốt: cùng tinh thần lực quyết định niên hạn hồn hoàn chịu được (hon_su.ts gioiHan), tăng không trần.
// - Tinh giao: rẻ vì người ta chỉ biết dùng cho chuyện phòng the; luyện hóa thì căn cốt tăng. Mỗi viên tốn thời gian,
//   căn cốt càng cao thì mỗi viên tăng càng ít (vẫn lên mãi được, chỉ chậm dần).
// - Bảo khố gia tộc: đích hệ, chi thứ của đại gia tộc nhờ người điều động từ bất kỳ đâu; không giới hạn số món, chỉ tính
//   theo giá, gia tộc chi tối đa 500 kim hồn tệ mỗi tháng.
import { passTime } from './cultivation.ts';
import { giveItem } from './events.ts';
import type { ItemDef } from './game.ts';
import { addLog, PlayerError, type Ctx, type RunState } from './state.ts';
import { TOC } from './thuc_tinh.ts';
import { roundTien, tien } from './tien.ts';
import { TINH_GIAO } from '../data/hon_su/hang.ts';
import { ITEMS } from '../data/items.ts';

// ---------- Tinh giao ----------

/** Căn cốt một viên tinh giao thêm ở mức căn cốt hiện tại: mức của bậc × 10 / căn cốt (dưới 10 tính như 10). */
export const canThem = (bac: number, can: number): number => (TINH_GIAO[bac]?.can ?? 0) * 10 / Math.max(10, can);

/** Luyện hóa một viên tinh giao: mất thời gian theo bậc; căn cốt tăng, phần lẻ cộng dồn. */
export function luyenTinhGiao(ctx: Ctx, item: ItemDef): void {
  const { run } = ctx, p = run.player, hs = p.hs, t = TINH_GIAO[item.tinhGiao ?? -1];
  if (!hs || !t) throw new PlayerError('Chỉ hồn sư luyện hóa được tinh giao.');
  if (!(p.bag[item.id] > 0)) throw new PlayerError('Không có vật này.');
  ctx.outcome = { title: item.name, choice: 'Luyện hóa', text: [], changes: [], items: [] };
  giveItem(ctx, item.id, -1);
  passTime(ctx, t.nam);
  if (run.dead) return;
  const tong = (hs.canLe ?? 0) + canThem(item.tinhGiao!, p.stats.can), nguyen = Math.floor(tong + 1e-9);
  hs.canLe = Math.round((tong - nguyen) * 1000) / 1000;
  p.stats.can += nguyen;
  ctx.outcome.text.push(nguyen
    ? `Ngươi ngồi luyện hóa ${item.name}. Tinh khí thấm vào xương cốt, thân thể rắn thêm một bậc: chịu được hồn hoàn niên hạn cao hơn.`
    : `Ngươi ngồi luyện hóa ${item.name}. Tinh khí thấm dần vào xương cốt.`);
  if (nguyen) ctx.outcome.changes.push(`Căn cốt +${nguyen}`);
  if (hs.canLe > 0) ctx.outcome.changes.push(`Tích lũy ${Math.round(hs.canLe * 100)}% tới điểm căn cốt kế`);
  addLog(ctx, `Luyện hóa ${item.name}${nguyen ? `: căn cốt +${nguyen}, nay ${p.stats.can}` : ''}.`, nguyen ? 'good' : undefined);
}

// ---------- Bảo khố gia tộc ----------

/** Gia tộc chi tối đa ngần này kim hồn tệ mỗi tháng cho một người (user chốt): đích hệ 500, chi thứ 200. */
export const BAO_KHO_THANG = 500, BAO_KHO_CHI_THU = 200;
const hanMuc = (run: RunState): number => (run.player.origin.replace(/^hs:/, '') === 'chi_thu' ? BAO_KHO_CHI_THU : BAO_KHO_THANG);
export interface HangKho { item: ItemDef; gia: number; block?: string }
export interface BaoKho { toc: string; ten: string; /** Hạn mức tháng của người chơi. */ han: number; con: number; hang: HangKho[] }

const thangNay = (run: RunState): number => Math.floor(run.year * 12 + 1e-9);
const daChi = (run: RunState): number => (run.baoKho?.[0] === thangNay(run) ? run.baoKho[1] : 0);
/** Tên tộc gọn: "Thiên gia (Võ Hồn Điện)" → "Thiên gia". */
const tenToc = (ten: string): string => ten.split(' (')[0];

/** Bảo khố của tộc người chơi (đích hệ hoặc chi thứ của đại gia tộc); không phải người của tộc thì undefined. */
export function baoKho(run: RunState): BaoKho | undefined {
  const p = run.player, toc = p.hs?.toc ? TOC[p.hs.toc] : undefined;
  if (!toc || !['dich_he', 'chi_thu'].includes(p.origin.replace(/^hs:/, ''))) return undefined;
  const han = hanMuc(run), con = roundTien(han - daChi(run));
  const busy = run.dead ? 'Kiếp này đã hết.' : run.active || run.battle ? 'Đang có việc dở.' : undefined;
  // Mọi món có giá (chợ, hồn đạo khí, tinh giao kể cả mười vạn năm), trừ hàng hắc thị.
  const hang = ITEMS.filter((i) => i.hs && i.gia && i.tiem !== 'hac').map((item): HangKho => {
    const block = busy ?? (item.gia! > con ? `Tháng này gia tộc chỉ còn chi được ${tien(con)}.` : undefined);
    return { item, gia: item.gia!, ...(block && { block }) };
  });
  return { toc: p.hs!.toc!, ten: tenToc(toc.ten), han, con, hang };
}

/** Nhờ người trong tộc điều động: lấy (hoặc mua hộ) ngần này món, gia tộc trả, trong hạn mức tháng. Trả số món đã lấy. */
export function layBaoKho(ctx: Ctx, id: string, so = 1): number {
  const { run } = ctx, info = baoKho(run);
  if (!info) throw new PlayerError('Ngươi không phải người của đại gia tộc nào.');
  const h = info.hang.find((x) => x.item.id === id);
  if (!h) throw new PlayerError('Bảo khố gia tộc không có món này.');
  if (run.dead || run.active || run.battle) throw new PlayerError(h.block ?? 'Đang có việc dở.');
  const thang = thangNay(run);
  let chi = daChi(run), da = 0;
  while (da < Math.max(1, so) && chi + h.gia <= hanMuc(run) + 1e-9) { chi = roundTien(chi + h.gia); da++; }
  if (!da) throw new PlayerError(`Tháng này ${info.ten} chỉ còn chi được ${tien(info.con)}, không đủ cho ${h.item.name} (${tien(h.gia)}).`);
  run.baoKho = [thang, chi];
  giveItem(ctx, id, da);
  // Như mua ở tiệm: chỉ ghi nhật ký, không mở hộp kết quả (lệnh gõ chữ làm tiếp việc sau).
  addLog(ctx, `Người của ${info.ten} mang tới ${da} ${h.item.name}${da < so ? ' (tháng này gia tộc chỉ chi được chừng ấy)' : ''}. Tháng này gia tộc còn chi được ${tien(hanMuc(run) - chi)}.`);
  return da;
}
