// Tiên thảo ở Băng Hỏa Lưỡng Nghi Nhãn (thế giới hồn sư). Dữ liệu và công dụng: src/data/hon_su/tien_thao.ts (user duyệt 2026-12-04).
// Luật user đã chốt: Đường Tam chữa độc cho Độc Cô Bác nên được vào (người chơi cũng vậy); Bát Giác Huyền Băng Thảo + Liệt Hỏa Hạnh Kiều Sơ
// phải ăn thành cặp; người chơi lấy cây nào thì người trong truyện mất hẳn cơ duyên đó; cấp cộng thêm gặp bình cảnh thì dừng,
// phần dư cộng tiếp khi qua bình cảnh. Mỗi cây chỉ có một trong một kiếp.
// Cách quy đổi sang luật của game (mình đặt, ghi ở docs mục 0.6): "phẩm +1" = tiên thiên hồn lực +2 (tu nhanh hơn);
// "hồn kỹ … mạnh thêm" = sức hồn kỹ của hồn hoàn hướng ấy; "băng hỏa bất xâm" = miễn làm chậm và thiêu đốt.
import type { Huong } from '../data/hon_su/kieu.ts';
import { TIEN_THAO } from '../data/hon_su/tien_thao.ts';
import type { StateId } from './battle-types.ts';
import { honLucText, themHonLuc } from './hon_cot.ts';
import { addLog, PlayerError, type Ctx, type Outcome, type Player, type RunState } from './state.ts';
import { voHon } from './thuc_tinh.ts';

export const BANG_HOA = 'bicanh32', SAT_LUC = 'bicanh27';
export const TT = new Map(TIEN_THAO.map((t) => [t.id, t]));
export const ttItem = (id: string): string => `tt_${id}`;
const CAP = 'bat_giac_huyen_bang_thao', CAP2 = 'liet_hoa_hanh_kieu_so', U_HUONG = 'u_huong_khi_la_tien_pham', VONG_XUYEN = 'vong_xuyen_thu_thuy_lo';
const KE_QUAN = 'ke_quan_phuong_hoang_quy', KHI_LA = 'khi_la_uat_kim_huong', BAT_BIEN = 'bat_bien_tien_lan', TUONG_TU = 'tuong_tu_doan_truong_hong';
const THUY_TIEN = 'thuy_tien_ngoc_co_cot', KY_NHUNG = 'ky_nhung_thong_thien_cuc', CUU_PHAM = 'cuu_pham_tu_chi', MAC_NGOC = 'mac_ngoc_than_truc', TUYET_SAC = 'tuyet_sac_thien_nga_van';

// ---------- Người trong truyện ----------

/** Năm người trong truyện hái tiên thảo (Thất Quái ở Thiên Đấu, Đường Tam vừa chữa độc cho Độc Cô Bác). */
export const TT_TRUYEN = 1007.5;
/** Cây → [người ăn trong truyện, số cấp cây ấy góp vào bảng cấp của họ]. Người chơi lấy trước thì họ mất phần cấp này. */
const CO_DUYEN: Record<string, [string, number]> = {
  [CAP]: ['duong_tam', 10], [CAP2]: ['duong_tam', 0], [U_HUONG]: ['duong_tam', 3], [VONG_XUYEN]: ['duong_tam', 6], [TUYET_SAC]: ['duong_tam', 0],
  [KE_QUAN]: ['ma_hong_tuan', 6], [KHI_LA]: ['ninh_vinh_vinh', 6], [BAT_BIEN]: ['ao_tu_tap', 5], [TUONG_TU]: ['tieu_vu', 0],
  [THUY_TIEN]: ['chu_truc_thanh', 5], [KY_NHUNG]: ['dai_moc_bach', 6], [CUU_PHAM]: ['dai_su', 0],
};
/** Đại Sư không có Cửu Phẩm Tử Chi thì kẹt cấp 29 mãi. */
const DAI_SU_KET = 29;

/** Cấp của nhân vật truyện sau khi trừ cơ duyên đã mất (cây bị người chơi lấy, hoặc người trong truyện không đi hái). */
export function capTruyen(run: RunState, ma: string, year: number, cap: number): number {
  const lay = run.truyen?.ttLay;
  if (year < TT_TRUYEN || !lay) return cap;
  const mat = (id: string) => !lay.includes(id);
  if (ma === 'dai_su' && mat(CUU_PHAM)) return Math.min(cap, DAI_SU_KET);
  let tru = 0;
  for (const [id, [ai, cap1]] of Object.entries(CO_DUYEN)) if (ai === ma && mat(id)) tru += cap1;
  // Cặp băng hỏa: thiếu một cây là mất cả cặp.
  if (ma === 'duong_tam' && mat(CAP2) && !mat(CAP)) tru += CO_DUYEN[CAP][1];
  return Math.max(1, cap - tru);
}

/** Người trong truyện đi hái (năm 1007,5) nếu Đường Tam còn theo truyện; cây người chơi đã lấy thì họ không có. Gọi từ truyenSync. */
export function tienThaoTick(ctx: Ctx): void {
  const { run } = ctx, t = run.truyen;
  if (t && !t.ttLay && run.year >= TT_TRUYEN) {
    const dt = run.npcs['nv.duong_tam'];
    t.ttLay = dt?.alive && !dt.theo ? Object.keys(CO_DUYEN).filter((id) => !run.flags[`tt_hai:${id}`]) : [];
  }
  // Tiên thảo hái rồi không có Trữ Vật Hồn Đạo Khí thì héo sau nửa năm rời mắt suối (Tuyết Sắc Thiên Nga Vẫn là độc vật, không héo).
  // Còn ở mắt suối thì cây vẫn tươi (user 2026-12-07: hái đủ cây mất hơn một năm, cây hái trước héo ngay lúc còn đang hái).
  for (const x of TIEN_THAO) {
    const item = ttItem(x.id);
    if (x.id === TUYET_SAC || !(run.player.bag[item] > 0)) continue;
    if (run.place === BANG_HOA) { run.flags[`tt_tuoi:${x.id}`] = run.year; continue; }
    const tuoi = run.flags[`tt_tuoi:${x.id}`] ?? run.flags[`tt_hai:${x.id}`];
    if (typeof tuoi !== 'number' || run.flags.tru_vat || run.year - tuoi < HEO) continue;
    run.player.bag[item] = 0;
    addLog(ctx, `${x.ten} để lâu ngoài Băng Hỏa Lưỡng Nghi Nhãn, héo mất.`, 'bad');
  }
  // Bản lưu đã ăn Mặc Ngọc Thần Trúc lúc chỉ võ hồn chính được xét: võ hồn song sinh hệ trúc tiến hóa bù.
  const hs = run.player.hs;
  if (hs && daAn(run.player, MAC_NGOC) && !voHon(hs.vh)?.truc && hs.vh2 && voHon(hs.vh2)?.truc) addLog(ctx, tienHoaSong(hs), 'good');
}
/** Võ hồn song sinh hệ trúc hóa Mặc Ngọc Thần Trúc (võ hồn cấp thần); hồn hoàn dãy song sinh giữ nguyên. Trả lời kể. */
function tienHoaSong(hs: NonNullable<Player['hs']>): string {
  const cu = voHon(hs.vh2!)?.ten ?? 'Võ hồn song sinh';
  hs.vh2 = MAC_NGOC;
  return `Võ hồn song sinh ${cu} hóa thành Mặc Ngọc Thần Trúc, võ hồn cấp thần; hồn hoàn dãy song sinh vẫn giữ.`;
}
/** Tiên thảo rời mắt suối mà không có Trữ Vật Hồn Đạo Khí thì héo sau ngần này năm. */
export const HEO = 0.5;

/** Lúc tải bản lưu (một lần mỗi kiếp): trả lại tiên thảo đã héo nhầm theo luật cũ (héo tính từ lúc hái, kể cả khi còn ở mắt suối
 *  hái tiếp). Cây héo trước khi ngươi rời mắt suối nửa năm (mốc rời = lần hái cuối của đợt ấy trong nhật ký) thì nhặt lại, tươi
 *  từ bây giờ. */
export function traHeoNham(run: RunState): void {
  if (run.flags.tt_tra_heo || !run.player.hs) return;
  run.flags.tt_tra_heo = true;
  const TEN = new Map(TIEN_THAO.map((t) => [t.ten, t.id]));
  // Các lần hái ở mắt suối theo thời gian; một đợt là chuỗi lần hái cách nhau không quá 2 tháng (luật cũ: mỗi lần hái 1 tháng).
  const DUOI = ' ở Băng Hỏa Lưỡng Nghi Nhãn.';
  const hai = run.log.filter((l) => l.text.startsWith('Hái ') && l.text.endsWith(DUOI)).map((l) => ({ y: l.year, ten: l.text.slice(4, -DUOI.length) }));
  /** Lần hái cuối của đợt chứa lần hái thứ i: coi là lúc rời mắt suối. */
  const roiDot = (i: number): number => { let j = i; while (j + 1 < hai.length && hai[j + 1].y - hai[j].y <= 2 / 12 + 1e-9) j++; return hai[j].y; };
  for (const l of [...run.log]) {
    const m = l.text.match(/^(.+) để lâu ngoài Băng Hỏa Lưỡng Nghi Nhãn, héo mất\.$/), id = m && TEN.get(m[1]);
    if (!id || run.player.bag[ttItem(id)] > 0 || daAn(run.player, id)) continue;
    // Lần hái cây này gần nhất trước lúc héo; héo trước lúc rời mắt suối + nửa năm là héo nhầm.
    let i = -1;
    hai.forEach((h, k) => { if (h.ten === m![1] && h.y <= l.year + 1e-9) i = k; });
    if (i < 0 || !(l.year < roiDot(i) + HEO - 1e-9)) continue;
    run.player.bag[ttItem(id)] = 1;
    run.flags[`tt_tuoi:${id}`] = run.year;
    run.log.push({ year: run.year, text: `${m![1]} héo nhầm lúc ngươi còn ở mắt suối: nhặt lại được, còn tươi.`, tone: 'good' });
  }
}

// ---------- Vào mắt suối, hái ----------

/** Hái tiên thảo, Hóa Sát Thảo: xong ngay, không mất thời gian (user 2026-12-07; trước 1 tháng mỗi lần). */
export const HAI_TIME = 0;
/** Hoa độc vòng ngoài: thương thế mỗi lần vào hái; U Hương Khỉ La Tiên Phẩm còn trên cây thì nặng, bị hái đi thì nhẹ hẳn; ăn rồi thì miễn. */
export const DOC_NANG = 20, DOC_NHE = 6;

/** Cây còn trên mắt suối: chưa ai hái. */
export const conCay = (run: RunState, id: string): boolean => !run.flags[`tt_hai:${id}`] && !run.truyen?.ttLay?.includes(id);
export const daAn = (p: Player, id: string): boolean => !!p.hs?.tienThao?.includes(id);

/** Đã đánh thắng Độc Cô Bác (luận bàn hay giao chiến): cờ thắng luận bàn, hoặc dòng nhật ký "Thắng Độc Cô Bác." của bản lưu cũ. */
const daThangDcb = (run: RunState): boolean => {
  const dcb = run.npcs['nv.doc_co_bac'];
  return run.flags['thang_luan:nv.doc_co_bac'] !== undefined || (!!dcb && run.log.some((l) => l.text === `Thắng ${dcb.name}.`));
};
export interface BangHoaInfo { cay: string[]; doc: number; block?: string }
/** Ở Băng Hỏa Lưỡng Nghi Nhãn: cây còn lại, độc của hoa vòng ngoài, lý do chưa vào được. */
export function bangHoaInfo(run: RunState): BangHoaInfo | undefined {
  if (run.place !== BANG_HOA || !run.player.hs) return undefined;
  const cay = TIEN_THAO.map((t) => t.id).filter((id) => conCay(run, id));
  const doc = daAn(run.player, U_HUONG) ? 0 : conCay(run, U_HUONG) ? DOC_NANG : DOC_NHE;
  const dcb = run.npcs['nv.doc_co_bac'], canh = dcb?.alive && !dcb.an && !dcb.theo && dcb.place === BANG_HOA;
  let block: string | undefined;
  if (run.dead) block = 'Kiếp này đã hết.';
  else if (run.battle || run.active) block = 'Đang có việc dở.';
  // Vào được khi có ơn với ông (giải độc) hoặc đã đánh thắng ông (user 2026-12-07). Bản lưu trước khi có cờ thắng: xét nhật ký.
  else if (canh && !run.flags['giai_doc:doc_co_bac'] && !daThangDcb(run)) block = 'Độc Cô Bác canh giữ mắt suối, không cho người lạ bước vào. Phải có ơn với ông (giải độc cho ông) hoặc đánh thắng ông mới được vào.';
  else if (!cay.length) block = 'Mắt suối không còn cây tiên thảo nào.';
  return { cay, doc, ...(block && { block }) };
}

export function haiTienThao(ctx: Ctx, id: string): void {
  const { run } = ctx, info = bangHoaInfo(run), t = TT.get(id), p = run.player;
  if (!info || !t) throw new PlayerError('Không có cây này ở đây.');
  if (info.block) throw new PlayerError(info.block);
  if (!info.cay.includes(id)) throw new PlayerError(`${t.ten} đã có người hái.`);
  run.flags[`tt_hai:${id}`] = run.year;
  p.bag[ttItem(id)] = (p.bag[ttItem(id)] ?? 0) + 1;
  const text = [`Ngươi hái được ${t.ten}.`];
  const items: [string, number][] = [[ttItem(id), 1]];
  if (id === CUU_PHAM) {
    p.bag.tt_la_cuu_pham = (p.bag.tt_la_cuu_pham ?? 0) + 1;
    items.push(['tt_la_cuu_pham', 1]);
    text.push('Lá của nó cũng giữ lại được: cứu người trọng thương sắp chết.');
  }
  if (info.doc) {
    p.injury = Math.min(99, p.injury + info.doc);
    text.push(`Hương hoa độc vòng ngoài ngấm vào người: thương thế +${info.doc}.`);
  }
  if (id !== TUYET_SAC && !run.flags.tru_vat) text.push(`Không có Trữ Vật Hồn Đạo Khí thì ${t.ten} héo sau nửa năm.`);
  ctx.outcome = { title: 'Băng Hỏa Lưỡng Nghi Nhãn', choice: t.ten, result: 'success', text, changes: [], items };
  addLog(ctx, `Hái ${t.ten} ở Băng Hỏa Lưỡng Nghi Nhãn.`, 'good');
}

// ---------- Ăn ----------

const laLua = (vh: string): boolean => /Hỏa|Phượng|Viêm|Diễm|Lửa/.test(voHon(vh)?.ten ?? '');
const laPhuTroKhi = (vh: string): boolean => { const v = voHon(vh); return !!v && v.nhom === 'khi' && v.hop.includes('phu_tro'); };
/** Phẩm +n quy ra tiên thiên hồn lực +2n, không vượt trần (Cực phẩm 8, Đỉnh cấp 10). */
const themPham = (p: Player, n: number, tran = 10): void => {
  const hs = p.hs!;
  if (hs.tt < 20) hs.tt = Math.max(hs.tt, Math.min(tran, hs.tt + 2 * n));
};
/** Cộng cấp hồn lực; gặp bình cảnh thì phần dư để dành. */
function congCap(p: Player, lv: number): string {
  const got = themHonLuc(p, lv);
  const du = Math.round((lv - got) * 100) / 100;
  if (du > 0) p.hs!.du = (p.hs!.du ?? 0) + du;
  return [honLucText(got, p), du > 0 ? `Còn ${du.toLocaleString('vi-VN')} cấp dược lực nằm lại trong người, qua bình cảnh sẽ cộng tiếp.` : ''].filter(Boolean).join(' ');
}
/** Qua bình cảnh rồi: cộng phần cấp tiên thảo còn dư. */
export function congDu(p: Player): string {
  const du = p.hs?.du ?? 0;
  if (du <= 0) return '';
  p.hs!.du = 0;
  return congCap(p, du);
}

export function anTienThao(ctx: Ctx, id: string): void {
  const { run } = ctx, p = run.player, hs = p.hs, t = TT.get(id), item = ttItem(id);
  if (!hs || !t) throw new PlayerError('Không ăn được.');
  if (!(p.bag[item] > 0)) throw new PlayerError(`Không có ${t.ten}.`);
  if (id === TUYET_SAC) throw new PlayerError('Cực độc, không ăn được: dùng làm ám khí trong trận, hoặc ném xuống huyết trì Sát Lục Chi Đô.');
  const out: Outcome = { title: t.ten, choice: 'Ăn', result: 'success', text: [], changes: [], items: [[item, -1]] };
  ctx.outcome = out;
  p.bag[item]--;
  const list = (hs.tienThao ??= []);
  // Cặp băng hỏa: ăn cùng nhau, ngay tại mắt suối; ăn lẻ thì trọng thương, mất cây.
  if (id === CAP || id === CAP2) {
    const ban = id === CAP ? CAP2 : CAP;
    if (run.place !== BANG_HOA || !(p.bag[ttItem(ban)] > 0)) {
      p.injury = Math.max(p.injury, 70);
      out.result = 'failure';
      out.text.push(`Băng và hỏa phải đi cùng nhau. Ăn lẻ ${t.ten}${run.place !== BANG_HOA ? ' ngoài mắt suối' : ''}, dược lực một chiều xé toạc kinh mạch: trọng thương, cây mất.`);
      out.changes.push('Thương thế 70');
      addLog(ctx, `Ăn lẻ ${t.ten}, trọng thương.`, 'bad');
      return;
    }
    p.bag[ttItem(ban)]--;
    out.items.push([ttItem(ban), -1]);
    list.push(CAP, CAP2);
    out.text.push('Băng hỏa giao hòa trong người. Từ nay băng hỏa bất xâm: khí huyết +30%, miễn làm chậm và thiêu đốt, thân thể chịu được hồn hoàn cao hơn một bậc niên hạn.', congCap(p, 10));
    addLog(ctx, 'Ăn cặp Bát Giác Huyền Băng Thảo, Liệt Hỏa Hạnh Kiều Sơ.', 'good');
    return;
  }
  if (list.includes(id)) throw new PlayerError('Đã ăn cây này rồi.');
  list.push(id);
  const vh = voHon(hs.vh);
  let lv = 0;
  switch (id) {
    case U_HUONG: lv = 3; out.text.push('Bách độc bất xâm: từ nay không trúng độc.'); break;
    case VONG_XUYEN: lv = 6; out.text.push('Tinh thần lực +50%; hồn kỹ khống chế mạnh thêm 20%.'); break;
    case KE_QUAN:
      if (laLua(hs.vh)) { lv = 6; themPham(p, 1); out.text.push(`Tà hỏa bị khắc, ${vh?.ten} tiến thêm một phẩm (tiên thiên hồn lực +2); hồn kỹ lửa mạnh thêm 30%.`); }
      else { lv = 4; out.text.push('Võ hồn không mang lửa: từ nay miễn thiêu đốt.'); }
      break;
    case KHI_LA:
      if (laPhuTroKhi(hs.vh)) {
        lv = 6;
        themPham(p, 1);
        if (hs.vh === 'that_bao_luu_ly_thap') { hs.vh = 'cuu_bao_luu_ly_thap'; out.text.push('Thất Bảo Lưu Ly Tháp hóa thành Cửu Bảo Lưu Ly Tháp.'); }
        out.text.push('Võ hồn tiến thêm một phẩm (tiên thiên hồn lực +2); hồn kỹ phụ trợ mạnh thêm 50%.');
      } else { lv = 4; out.text.push('Võ hồn không phải khí phụ trợ: chỉ được hồn lực.'); }
      break;
    case BAT_BIEN: lv = 5; out.text.push('Hồn kỹ trị liệu, phụ trợ mạnh thêm 50%; hồn lực hồi gấp đôi.'); break;
    case TUONG_TU: hs.giuHon = true; out.text.push('Hộ tâm mạch, giữ hồn: một lần chết, hồn vẫn còn mà gượng dậy được. Khí tức của ngươi cũng lặng xuống.'); break;
    case THUY_TIEN: lv = 5; out.text.push('Thân pháp, né tránh +30%; khí huyết +20%; hồn kỹ mẫn công mạnh thêm 20%.'); break;
    case KY_NHUNG: lv = 6; out.text.push('Kim cương bất hoại: sát thương nhận vào giảm 20%; hồn kỹ cường công mạnh thêm 30%.'); break;
    case CUU_PHAM:
      if ((vh?.pham ?? 0) <= 1) {
        lv = 8;
        themPham(p, 2, 8);
        hs.boBinh = (hs.boBinh ?? 0) + 1;
        out.text.push('Khuyết tật của võ hồn được phá: tiến hai phẩm (tiên thiên hồn lực +4, tối đa Cực phẩm), qua được một bình cảnh không cần hồn hoàn.');
      } else lv = 5;
      break;
    case MAC_NGOC:
      if (vh?.truc) { lv = 5; hs.vh = 'mac_ngoc_than_truc'; hs.tt = Math.max(hs.tt, 20); out.text.push(`${vh.ten} hóa thành Mặc Ngọc Thần Trúc, võ hồn cấp thần; hồn hoàn, cấp vẫn giữ.`); }
      // Võ hồn song sinh hệ trúc cũng tiến hóa (user 2026-12-07: Lục Dực Thiên Sứ song sinh Cô Trúc).
      else if (hs.vh2 && voHon(hs.vh2)?.truc) { lv = 5; out.text.push(tienHoaSong(hs)); }
      else if (vh?.nhom === 'thuc') { lv = 5; out.text.push('Võ hồn cứng và dẻo hơn: phòng ngự +40%, hồn kỹ khống chế mạnh thêm 40%.'); }
      else lv = 4;
      break;
  }
  if (lv) out.text.push(congCap(p, lv));
  // Cửu Phẩm Tử Chi: đang đứng ở bình cảnh thì qua luôn.
  if (id === CUU_PHAM) out.text.push(quaBinhCanh(p));
  addLog(ctx, `Ăn ${t.ten}.`, 'good');
}

/** Số vòng tính cho bình cảnh: hồn hoàn thật cộng bình cảnh được miễn. */
export const vongDu = (p: Player): number => (p.hs?.rings.length ?? 0) + (p.hs?.boBinh ?? 0);
/** Đứng ở bình cảnh mà số vòng đã đủ (nhờ Cửu Phẩm Tử Chi): qua luôn, cộng phần cấp dư. */
export function quaBinhCanh(p: Player): string {
  if (!p.hs || p.realm <= 0 || p.progress < 1 || p.stage < 9 || vongDu(p) < p.realm || p.realm >= 10) return '';
  Object.assign(p, { realm: p.realm + 1, stage: 0, progress: 0 });
  return ['Qua bình cảnh không cần hồn hoàn.', congDu(p)].filter(Boolean).join(' ');
}

// ---------- Công dụng lâu dài trong trận ----------

export interface TtMods { hp: number; def: number; speed: number; giam: number; regen: number; mien: StateId[]; huong: Partial<Record<Huong, number>>; moi: number }
/** Công dụng lâu dài của tiên thảo đã ăn (người chơi). */
export function ttMods(p: Player): TtMods {
  const m: TtMods = { hp: 0, def: 0, speed: 0, giam: 0, regen: 1, mien: [], huong: {}, moi: 0 };
  const list = p.hs?.tienThao ?? [], vh = p.hs?.vh ?? '', add = (h: Huong, v: number) => { m.huong[h] = (m.huong[h] ?? 0) + v; };
  for (const id of list) {
    if (id === CAP) { m.hp += 0.3; m.mien.push('cham', 'thieu'); }
    if (id === U_HUONG) m.mien.push('doc');
    if (id === VONG_XUYEN) add('khong_che', 0.2);
    if (id === KE_QUAN) {
      if (laLua(vh)) m.moi += 0.3;
      else m.mien.push('thieu');
    }
    if (id === KHI_LA && laPhuTroKhi(vh)) add('phu_tro', 0.5);
    if (id === BAT_BIEN) { add('tri_lieu', 0.5); add('phu_tro', 0.5); m.regen *= 2; }
    if (id === THUY_TIEN) { m.speed += 0.3; m.hp += 0.2; add('man_cong', 0.2); }
    if (id === KY_NHUNG) { m.giam += 0.2; add('cuong_cong', 0.3); }
    if (id === MAC_NGOC && voHon(vh)?.nhom === 'thuc' && vh !== 'mac_ngoc_than_truc') { m.def += 0.4; add('khong_che', 0.4); }
  }
  return m;
}
/** Thân thể chịu được hồn hoàn cao hơn một bậc niên hạn (cặp băng hỏa). */
export const vongThem = (p: Player): boolean => daAn(p, CAP);
/** Tinh thần lực +50% (Vọng Xuyên Thu Thủy Lộ). */
export const ttlK = (p: Player): number => (daAn(p, VONG_XUYEN) ? 1.5 : 1);

// ---------- Tuyết Sắc Thiên Nga Vẫn ----------

/** Ném xuống huyết trì Sát Lục Chi Đô: huyết trì nhiễm kịch độc, Sát Lục Chi Đô sụp đổ (cờ sat_luc_huy = năm). */
export function nemHuyetTriBlock(run: RunState): string | undefined {
  if (run.place !== SAT_LUC || !(run.player.bag[ttItem(TUYET_SAC)] > 0) || run.flags.sat_luc_huy) return 'Không làm được ở đây.';
  if (run.dead) return 'Kiếp này đã hết.';
  if (run.battle || run.active) return 'Đang có việc dở.';
  return undefined;
}
export function nemHuyetTri(ctx: Ctx): void {
  const { run } = ctx, why = nemHuyetTriBlock(run);
  if (why) throw new PlayerError(why);
  run.player.bag[ttItem(TUYET_SAC)]--;
  run.flags.sat_luc_huy = run.year;
  ctx.outcome = { title: 'Huyết trì', choice: 'Ném Tuyết Sắc Thiên Nga Vẫn', result: 'success', text: ['Đóa hoa trắng chìm xuống, cả huyết trì sôi lên rồi đen kịt lại. Sát khí ngàn năm của Sát Lục Chi Đô tan rã từ gốc.'], changes: [], items: [[ttItem(TUYET_SAC), -1]] };
  addLog(ctx, 'Tin lớn: Huyết trì nhiễm kịch độc Tuyết Sắc Thiên Nga Vẫn, Sát Lục Chi Đô sụp đổ.', 'mark');
}
