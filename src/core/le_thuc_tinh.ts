// Lễ thức tỉnh trong game (user 2026-12-07): kiếp bắt đầu 5 tuổi năm 999, chưa có võ hồn; 6 tuổi (năm 1000) có nút Thức tỉnh.
// Thức tỉnh xong xem kết quả: đổi tự do (luôn ra võ hồn khác, vẫn theo luật gia tộc), mua võ hồn bằng kim hồn tệ theo phẩm
// (con nhà gia tộc trừ vào hạn mức bảo khố trước), hoặc nhận. Nhận rồi mới có hồn lực, tu luyện, học viện…
// Kết quả gieo sẵn lúc tạo kiếp nằm ở player.hs (vh, tt, vh2) với cờ chuaThuc; giao diện không cho thấy trước khi làm lễ.
import { addLog, age, hsPos, PlayerError, type Ctx, type RunState } from './state.ts';
import { baoKho } from './the_chat.ts';
import { LOOK, thucTinh, ttOf, VO_HON_MUA, voHon } from './thuc_tinh.ts';
import { roundTien, tien } from './tien.ts';

/** Tuổi làm lễ thức tỉnh. */
export const TUOI_THUC = 6;
/** Giá mua võ hồn theo phẩm (kim hồn tệ): Phế, Phổ thông, Ưu tú, Cực phẩm, Đỉnh cấp. Đề xuất, user chốt kim hồn tệ theo phẩm. */
export const GIA_PHAM = [1, 10, 50, 200, 1000];

export interface VoHonMua { id: string; ten: string; pham: number; gia: number; block?: string }
export interface ThucTinhInfo {
  /** Đủ 6 tuổi chưa. */
  mo: boolean;
  daXem: boolean;
  vh: string; tt: number; vh2?: string;
  block?: string;
  /** Có thể trả: tiền mang theo cộng phần bảo khố gia tộc còn chi được tháng này. */
  coTien: number;
  mua: VoHonMua[];
}

/** Lễ thức tỉnh của người chơi chưa thức tỉnh; đã thức tỉnh (hoặc không phải hồn sư) thì undefined. */
export function thucTinhInfo(run: RunState): ThucTinhInfo | undefined {
  const hs = run.player.hs;
  if (!hs?.chuaThuc) return undefined;
  const mo = age(run) >= TUOI_THUC - 1e-9;
  const block = run.dead ? 'Kiếp này đã hết.' : run.active || run.battle ? 'Đang có việc dở.'
    : !mo ? `Sáu tuổi mới làm lễ thức tỉnh (năm ${Math.ceil(run.player.born + TUOI_THUC)}).` : undefined;
  const kho = baoKho(run)?.con ?? 0, coTien = roundTien(run.player.stones + kho);
  const mua = VO_HON_MUA.map((v): VoHonMua => {
    const gia = GIA_PHAM[v.pham] ?? GIA_PHAM[GIA_PHAM.length - 1];
    const why = block ?? (!hs.daXem ? 'Làm lễ thức tỉnh trước.' : v.id === hs.vh ? 'Đang là võ hồn này.' : gia > coTien ? `Cần ${tien(gia)}, ngươi có ${tien(coTien)}${kho ? ' (gồm phần bảo khố gia tộc)' : ''}.` : undefined);
    return { id: v.id, ten: v.ten, pham: v.pham, gia, ...(why && { block: why }) };
  }).sort((a, b) => b.pham - a.pham || a.ten.localeCompare(b.ten, 'vi'));
  return { mo, daXem: !!hs.daXem, vh: hs.vh, tt: hs.tt, ...(hs.vh2 && { vh2: hs.vh2 }), ...(block && { block }), coTien, mua };
}

export type ViecThucTinh = 'xem' | 'doi' | 'nhan' | { mua: string };

/** Làm lễ (xem), đổi võ hồn, mua võ hồn, hoặc nhận. */
export function thucTinhViec(ctx: Ctx, viec: ViecThucTinh): void {
  const { run, world } = ctx, p = run.player, hs = p.hs, info = thucTinhInfo(run);
  if (!hs || !info) throw new PlayerError('Đã thức tỉnh rồi.');
  if (info.block) throw new PlayerError(info.block);
  if (viec !== 'xem' && !hs.daXem) throw new PlayerError('Làm lễ thức tỉnh trước.');
  const ra = (title: string, text: string): void => { ctx.outcome = { title, choice: '', result: 'success', text: [text], changes: [], items: [] }; };
  if (viec === 'xem') {
    hs.daXem = true;
    ra('Lễ thức tỉnh', `Chấp sự Võ Hồn Điện đặt sáu viên đá đen quanh ngươi, hồn lực tràn vào người. ${moTa(hs.vh, hs.tt, hs.vh2)} Chưa ưng thì đổi, hoặc mua võ hồn khác; ưng thì nhận.`);
    return;
  }
  if (viec === 'doi') {
    // Gieo lại theo đúng thân phận (con nhà gia tộc vẫn dễ ra võ hồn tộc); luôn ra võ hồn khác cái đang có.
    const cu = hs.vh;
    let n = hs.doiLan ?? 0, t = thucTinh(run.seed, world, { seed: `${run.seed}|doi|${++n}` });
    for (let i = 0; t.hs.vh === cu && i < 50; i++) t = thucTinh(run.seed, world, { seed: `${run.seed}|doi|${++n}` });
    hs.doiLan = n;
    datVoHon(run, t.hs.vh, t.hs.tt, t.hs.vh2);
    // Không mở hộp kết quả (user 2026-12-07): mục Lễ thức tỉnh đã hiện ngay võ hồn mới.
    return;
  }
  if (viec === 'nhan') {
    delete hs.chuaThuc;
    delete hs.daXem;
    delete hs.doiLan;
    Object.assign(p, hsPos(hs.tt));
    const v = voHon(hs.vh)!;
    p.path = LOOK[v.nhom];
    const v2 = hs.vh2 ? voHon(hs.vh2) : undefined, tt = String(hs.tt).replace('.', ',');
    ra('Thức tỉnh', `Ngươi nhận võ hồn ${v.ten}${v2 ? `, song sinh ${v2.ten}` : ''}. Tiên thiên hồn lực ${tt} cấp.${hs.tt > 0 ? ' Từ nay là hồn sư, tu luyện được.' : ' Không có hồn lực: phải có cơ duyên mới tu luyện được.'}`);
    addLog(ctx, `Lễ thức tỉnh: võ hồn ${v.ten}${v2 ? `, song sinh ${v2.ten}` : ''}, tiên thiên hồn lực ${tt} cấp.`, 'mark');
    return;
  }
  // Mua: trừ phần bảo khố gia tộc còn chi được tháng này trước, rồi tới tiền mang theo.
  const h = info.mua.find((x) => x.id === viec.mua);
  if (!h) throw new PlayerError('Không mua được võ hồn này.');
  if (h.block) throw new PlayerError(h.block);
  const kho = baoKho(run), tuKho = Math.min(kho?.con ?? 0, h.gia);
  if (kho && tuKho > 0) {
    const thang = Math.floor(run.year * 12 + 1e-9), da = run.baoKho?.[0] === thang ? run.baoKho[1] : 0;
    run.baoKho = [thang, roundTien(da + tuKho)];
  }
  p.stones = roundTien(p.stones - (h.gia - tuKho));
  const v = voHon(h.id)!;
  datVoHon(run, v.id, ttOf(`${run.seed}|mua|${v.id}`, v, p.origin.replace(/^hs:/, '') === 'dich_he'));
  ra('Mua võ hồn', `Ngươi trả ${tien(h.gia)}${tuKho ? ` (gia tộc trả ${tien(tuKho)})` : ''}, chấp sự Võ Hồn Điện làm lễ dẫn ${v.ten} vào người ngươi. ${moTa(hs.vh, hs.tt, hs.vh2)}`);
  addLog(ctx, `Mua võ hồn ${v.ten}, ${tien(h.gia)}.`);
}

function datVoHon(run: RunState, vh: string, tt: number, vh2?: string): void {
  const hs = run.player.hs!;
  hs.vh = vh;
  hs.tt = tt;
  if (vh2) { hs.vh2 = vh2; hs.rings2 = []; } else { delete hs.vh2; delete hs.rings2; }
}
const PHAM = ['Phế võ hồn', 'Phổ thông', 'Ưu tú', 'Cực phẩm', 'Đỉnh cấp'];
/** "Võ hồn: X (Ưu tú), tiên thiên hồn lực 6 cấp; song sinh Y." */
export function moTa(vh: string, tt: number, vh2?: string): string {
  const v = voHon(vh), v2 = vh2 ? voHon(vh2) : undefined;
  // Phẩm ghi cho cả võ hồn song sinh (user 2026-12-07).
  const pham = (x: NonNullable<typeof v>): string => ` (${x.tt20 ? 'cấp thần' : PHAM[x.pham]})`;
  return `Võ hồn: ${v?.ten ?? vh}${v ? pham(v) : ''}, tiên thiên hồn lực ${String(tt).replace('.', ',')} cấp${v2 ? `; song sinh ${v2.ten}${pham(v2)}` : ''}.`;
}
