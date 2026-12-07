// Thể chất và bảo khố gia tộc (user 2026-12-07).
// - Thể chất là căn cốt: cùng tinh thần lực quyết định niên hạn hồn hoàn chịu được (hon_su.ts gioiHan), tăng không trần.
// - Tinh giao: rẻ vì người ta chỉ biết dùng cho chuyện phòng the; luyện hóa thì căn cốt tăng. Mỗi lần luyện một ngày,
//   căn cốt càng cao thì mỗi viên tăng càng ít (vẫn lên mãi được, chỉ chậm dần).
// - Bảo khố gia tộc: đích hệ, chi thứ của đại gia tộc nhờ người điều động từ bất kỳ đâu; không giới hạn số món, chỉ tính
//   theo giá, gia tộc cấp 500 kim hồn tệ mỗi tháng (chi thứ 200), tháng nào chi không hết thì dồn sang tháng sau.
import { passTime } from './cultivation.ts';
import { giveItem } from './events.ts';
import type { ItemDef } from './game.ts';
import { addLog, PlayerError, type Ctx, type RunState } from './state.ts';
import { TOC } from './thuc_tinh.ts';
import { roundTien, tien } from './tien.ts';
import { TINH_GIAO } from '../data/hon_su/hang.ts';
import { ITEMS } from '../data/items.ts';

// ---------- Tinh giao ----------

/** Số ngày một năm: lịch 360 ngày, tháng 30 ngày (html.ts ngayThang, years()). */
export const NGAY_NAM = 360;
/** Mỗi lần luyện hóa tinh giao mất ngần này ngày, bất kể niên hạn và số viên (user 2026-12-07). */
export const LUYEN_NGAY = 1;

/** Căn cốt một viên tinh giao thêm ở mức căn cốt hiện tại: mức của bậc × 10 / căn cốt (dưới 10 tính như 10). */
export const canThem = (bac: number, can: number): number => (TINH_GIAO[bac]?.can ?? 0) * 10 / Math.max(10, can);

/** Luyện hóa ngần này viên tinh giao (user 2026-12-07: cho luyện số lượng lớn): mỗi lần mất một ngày (LUYEN_NGAY), căn cốt tăng
 *  từng viên một (càng cao càng ít), phần lẻ cộng dồn. Thọ nguyên cạn giữa chừng thì chỉ tính những viên đã luyện xong. */
export function luyenTinhGiao(ctx: Ctx, item: ItemDef, so = 1): void {
  const { run } = ctx, p = run.player, hs = p.hs, t = TINH_GIAO[item.tinhGiao ?? -1];
  if (!hs || !t) throw new PlayerError('Chỉ hồn sư luyện hóa được tinh giao.');
  const co = p.bag[item.id] ?? 0, n = Math.min(Math.max(1, Math.floor(so)), co);
  if (!(co > 0)) throw new PlayerError('Không có vật này.');
  ctx.outcome = { title: item.name, choice: n > 1 ? `Luyện hóa ${n} viên` : 'Luyện hóa', text: [], changes: [], items: [] };
  // Mỗi lần luyện mất một ngày, bất kể niên hạn và số viên; thọ nguyên cạn giữa ngày thì chỉ tính phần đã luyện xong.
  const nam = LUYEN_NGAY / NGAY_NAM;
  const real = passTime(ctx, nam), xong = run.dead ? Math.min(n, Math.floor((n * real) / nam + 1e-9)) : n;
  giveItem(ctx, item.id, -n);
  if (!xong) return;
  const can0 = p.stats.can;
  let le = hs.canLe ?? 0;
  for (let i = 0; i < xong; i++) {
    le += canThem(item.tinhGiao!, p.stats.can);
    const nguyen = Math.floor(le + 1e-9);
    p.stats.can += nguyen;
    // Làm tròn sau mỗi viên như luyện từng viên một, để luyện một lúc nhiều viên ra đúng kết quả ấy.
    le = Math.round((le - nguyen) * 1000) / 1000;
  }
  hs.canLe = le;
  const them = p.stats.can - can0;
  ctx.outcome.text.push(them
    ? `Ngươi ngồi luyện hóa ${xong > 1 ? `${xong} viên ` : ''}${item.name}. Tinh khí thấm vào xương cốt, thân thể rắn thêm: chịu được hồn hoàn niên hạn cao hơn.`
    : `Ngươi ngồi luyện hóa ${xong > 1 ? `${xong} viên ` : ''}${item.name}. Tinh khí thấm dần vào xương cốt.`);
  if (them) ctx.outcome.changes.push(`Căn cốt +${them} (nay ${p.stats.can})`);
  if (hs.canLe > 0) ctx.outcome.changes.push(`Tích lũy ${Math.round(hs.canLe * 100)}% tới điểm căn cốt kế`);
  addLog(ctx, `Luyện hóa ${xong > 1 ? `${xong} viên ` : ''}${item.name}${them ? `: căn cốt +${them}, nay ${p.stats.can}` : ''}.`, them ? 'good' : undefined);
}

// ---------- Bảo khố gia tộc ----------

/** Gia tộc chi tối đa ngần này kim hồn tệ mỗi tháng cho một người (user chốt): đích hệ 500, chi thứ 200. */
export const BAO_KHO_THANG = 500, BAO_KHO_CHI_THU = 200;
const hanMuc = (run: RunState): number => (run.player.origin.replace(/^hs:/, '') === 'chi_thu' ? BAO_KHO_CHI_THU : BAO_KHO_THANG);
export interface HangKho { item: ItemDef; gia: number; block?: string }
export interface BaoKho { toc: string; ten: string; /** Hạn mức tháng của người chơi. */ han: number; con: number; hang: HangKho[] }

const thangNay = (run: RunState): number => Math.floor(run.year * 12 + 1e-9);
/** Hạn mức cộng dồn (user 2026-12-07): tháng nào chi không hết thì phần còn lại dồn sang tháng sau. run.baoKho = [tháng bắt đầu
 *  tính, tổng đã chi từ đó]; chưa điều động lần nào thì tính từ tháng đầu kiếp. Bản lưu cũ ([tháng, đã chi trong tháng ấy]) đọc
 *  theo cách này là cộng dồn từ tháng ấy. */
const soKho = (run: RunState): [number, number] => run.baoKho ?? [Math.floor(run.began * 12 + 1e-9), 0];
const conChi = (run: RunState): number => { const [tu, chi] = soKho(run); return roundTien(hanMuc(run) * Math.max(1, thangNay(run) - tu + 1) - chi); };
/** Tên tộc gọn: "Thiên gia (Võ Hồn Điện)" → "Thiên gia". */
const tenToc = (ten: string): string => ten.split(' (')[0];

/** Bảo khố của tộc người chơi (đích hệ hoặc chi thứ của đại gia tộc); không phải người của tộc thì undefined. */
export function baoKho(run: RunState): BaoKho | undefined {
  const p = run.player, toc = p.hs?.toc ? TOC[p.hs.toc] : undefined;
  if (!toc || !['dich_he', 'chi_thu'].includes(p.origin.replace(/^hs:/, ''))) return undefined;
  const han = hanMuc(run), con = conChi(run);
  const busy = run.dead ? 'Kiếp này đã hết.' : run.active || run.battle ? 'Đang có việc dở.' : undefined;
  // Mọi món có giá (chợ, hồn đạo khí, tinh giao kể cả mười vạn năm), trừ hàng hắc thị.
  const hang = ITEMS.filter((i) => i.hs && i.gia && i.tiem !== 'hac').map((item): HangKho => {
    const block = busy ?? (item.gia! > con ? `Gia tộc chỉ còn chi được ${tien(con)}.` : undefined);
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
  // Số món lấy được tính thẳng (lấy hết có thể là hàng nghìn món); làm tròn tới đồng như khi cộng từng món.
  const da = Math.min(Math.max(1, Math.floor(so)), Math.floor(info.con / h.gia + 1e-9));
  if (!da) throw new PlayerError(`${info.ten} chỉ còn chi được ${tien(info.con)}, không đủ cho ${h.item.name} (${tien(h.gia)}).`);
  const [tu, chi] = soKho(run);
  run.baoKho = [tu, roundTien(chi + da * h.gia)];
  giveItem(ctx, id, da);
  // Như mua ở tiệm: chỉ ghi nhật ký, không mở hộp kết quả (lệnh gõ chữ làm tiếp việc sau).
  addLog(ctx, `Người của ${info.ten} mang tới ${da} ${h.item.name}${da < so ? ' (gia tộc chỉ chi được chừng ấy)' : ''}. Gia tộc còn chi được ${tien(conChi(run))}.`);
  return da;
}
