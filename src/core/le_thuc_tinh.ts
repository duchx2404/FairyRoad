// Lễ thức tỉnh trong game (user 2026-12-07): kiếp bắt đầu 5 tuổi năm 999, chưa có võ hồn; 6 tuổi (năm 1000) có nút Thức tỉnh.
// Thức tỉnh xong xem kết quả: đổi tự do (luôn ra võ hồn khác, vẫn theo luật gia tộc), tìm rồi chọn võ hồn chính và song sinh
// (user 2026-12-07: miễn phí, tiên thiên theo phẩm võ hồn chính), hoặc nhận. Nhận rồi mới có hồn lực, tu luyện, học viện…
// Kết quả gieo sẵn lúc tạo kiếp nằm ở player.hs (vh, tt, vh2) với cờ chuaThuc; giao diện không cho thấy trước khi làm lễ.
import { addLog, age, hsPos, PlayerError, type Ctx, type RunState } from './state.ts';
import { LOOK, thucTinh, ttOf, VO_HON_CHON, voHon } from './thuc_tinh.ts';

/** Tuổi làm lễ thức tỉnh. */
export const TUOI_THUC = 6;

export interface ThucTinhInfo {
  /** Đủ 6 tuổi chưa. */
  mo: boolean;
  daXem: boolean;
  vh: string; tt: number; vh2?: string;
  block?: string;
  /** Võ hồn chọn được (id), xếp phẩm cao trước. */
  chon: string[];
}

/** Lễ thức tỉnh của người chơi chưa thức tỉnh; đã thức tỉnh (hoặc không phải hồn sư) thì undefined. */
export function thucTinhInfo(run: RunState): ThucTinhInfo | undefined {
  const hs = run.player.hs;
  if (!hs?.chuaThuc) return undefined;
  const mo = age(run) >= TUOI_THUC - 1e-9;
  const block = run.dead ? 'Kiếp này đã hết.' : run.active || run.battle ? 'Đang có việc dở.'
    : !mo ? `Sáu tuổi mới làm lễ thức tỉnh (năm ${Math.ceil(run.player.born + TUOI_THUC)}).` : undefined;
  const chon = [...VO_HON_CHON].sort((a, b) => Number(!!b.tt20) - Number(!!a.tt20) || b.pham - a.pham || a.ten.localeCompare(b.ten, 'vi')).map((v) => v.id);
  return { mo, daXem: !!hs.daXem, vh: hs.vh, tt: hs.tt, ...(hs.vh2 && { vh2: hs.vh2 }), ...(block && { block }), chon };
}

/** chon: đổi võ hồn chính (giữ song sinh nếu khác); song: đặt võ hồn song sinh; bo_song: bỏ song sinh. */
export type ViecThucTinh = 'xem' | 'doi' | 'nhan' | 'bo_song' | { chon: string } | { song: string };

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
  // Chọn (miễn phí, không mở hộp kết quả: mục Lễ thức tỉnh hiện ngay võ hồn mới).
  if (viec === 'bo_song') {
    if (!hs.vh2) throw new PlayerError('Không có võ hồn song sinh.');
    datVoHon(run, hs.vh, hs.tt);
    return;
  }
  const id = 'chon' in viec ? viec.chon : viec.song, v = info.chon.includes(id) ? voHon(id) : undefined;
  if (!v) throw new PlayerError('Không chọn được võ hồn này.');
  if ('chon' in viec) {
    if (id === hs.vh) throw new PlayerError(`Đang là võ hồn ${v.ten}.`);
    // Tiên thiên theo phẩm võ hồn chính (đích hệ lấy mức cao nhất của phẩm); song sinh trùng thì bỏ.
    datVoHon(run, id, ttOf(`${run.seed}|chon|${id}`, v, p.origin.replace(/^hs:/, '') === 'dich_he'), hs.vh2 !== id ? hs.vh2 : undefined);
    return;
  }
  if (id === hs.vh) throw new PlayerError(`${v.ten} đang là võ hồn chính, song sinh phải là võ hồn khác.`);
  if (id === hs.vh2) throw new PlayerError(`Song sinh đang là ${v.ten}.`);
  datVoHon(run, hs.vh, hs.tt, id);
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
