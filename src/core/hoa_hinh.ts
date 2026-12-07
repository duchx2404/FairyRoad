// Hồn thú hóa hình (đợt H6c). Thiết kế đã chốt: mod/dau_la/TONG_HOP.md mục 2.
// - Tiểu Vũ: lộ thân phận (truyen.ts xetLo), Võ Hồn Điện phục kích ở Tinh Đấu năm 1014. Người chơi đủ ba điều kiện (học cùng Nặc Đinh
//   từ 1000; tới 1009 hảo cảm hơn Đường Tam; có mặt lúc phục kích) thì đánh lui được là nàng sống, thua là nàng hiến tế cho người chơi.
//   Hồi sinh gắn với người nhận truyền thừa Hải Thần (Đường Tam, hoặc người chơi).
// - A Ngân: bản thể Lam Ngân Hoàng ở thác nước gần Thánh Hồn Thôn; Đường Hạo mang đi năm 1009 (nếu Đường Tam còn theo truyện);
//   ai tìm sau thác nước trước đó thì nói chuyện được và tự mang nàng đi. Phục sinh: gửi ở Băng Hỏa Lưỡng Nghi Nhãn (5 năm), hoặc
//   tới Lam Ngân Sâm Lâm để Lam Ngân Vương hiến tế (ngay).
// - Người chơi đầu thai làm hồn thú hóa hình (chọn lúc tạo kiếp): khí huyết cao hơn, đồng loại không đánh; lộ thì bị Võ Hồn Điện
//   truy sát ở thành, kinh đô; sắp chết thì hiến tế cho người thân.
import { humanFoes, npcUnit, startBattle } from './battle.ts';
import type { BattleEnd, Unit } from './battle-types.ts';
import { atPeak, die } from './cultivation.ts';
import { TINH_TRUYEN } from './dao_lu.ts';
import { chienDoi, doiUnits } from './hoc_vien.ts';
import { boneName, rollBone, type Cot } from './hon_cot.ts';
import { COT_A_NGAN } from '../data/hon_su/cot_rieng.ts';
import { addNpc, kill, meet } from './npc.ts';
import { addLog, lifespan, PlayerError, type Ctx, type NpcState, type RunState } from './state.ts';
import { voHon, type Ring } from './thuc_tinh.ts';
import { bangHoaInfo, daAn, vongDu } from './tien_thao.ts';
import { NV, nvId, theoTruyen, TUONG_TU, vang } from './truyen.ts';
import { HON_THU } from '../data/hon_su/hon_thu.ts';

// Chuỗi tĩnh, không gọi nvId lúc nạp: truyen.ts và tệp này nạp vòng lẫn nhau.
const TV = 'nv.tieu_vu', DT = 'nv.duong_tam', DH = 'nv.duong_hao';
const ND = 'tong19', TD_GIUA = 'rung29', THAC = 'coc21', BH = 'bicanh32', LAM_NGAN = 'rung33', HTD = 'tong39', HTT = 'tong13';
const F_VHD = 'f.tong15';

/** Khung phục kích Tiểu Vũ ở Tinh Đấu (vòng giữa). */
export const PHUC_KICH: [number, number] = [1014, 1014.25];
/** Bản thể A Ngân gửi ở Băng Hỏa Lưỡng Nghi Nhãn: hồi phục sau ngần này năm. */
export const A_NGAN_HOI = 5;
/** Người chơi hóa hình: khí huyết nhân thêm. */
export const HOA_HINH_HP = 1.3;
/** Người chơi hóa hình đã lộ: mỗi lần tới thành, kinh đô (có phân điện Võ Hồn Điện) bị chặn với xác suất này. */
export const TRUY_SAT = 0.3;

// ---------- Lộ thân phận ----------

/** Phong Hào Đấu La của Võ Hồn Điện đang ở chỗ này (người nhận ra hồn thú hóa hình). */
export function phongHaoVhd(run: RunState, place: string): NpcState | undefined {
  return Object.values(run.npcs).find((k) => k.alive && !k.an && !k.giau && !vang(k) && k.place === place && k.realm >= 10 && k.truyen && NV.get(k.truyen)?.fac === F_VHD);
}
function loNguoiChoi(ctx: Ctx, ke: string): void {
  const hs = ctx.run.player.hs!;
  hs.lo = ctx.run.year;
  addLog(ctx, `Tin lớn: ${ke} nhận ra ${ctx.run.player.name} là hồn thú mười vạn năm hóa hình. Từ nay Võ Hồn Điện truy sát.`, 'mark');
}
/** Người chơi hóa hình đứng cùng chỗ Phong Hào Võ Hồn Điện thì lộ (trừ khi đã ăn Tương Tư Đoạn Trường Hồng). */
export const anKhiTuc = (run: RunState): boolean => daAn(run.player, TUONG_TU);
export function loTraoGiaiTa(ctx: Ctx): void {
  const hs = ctx.run.player.hs;
  if (hs?.hoaHinh && hs.lo === undefined && !anKhiTuc(ctx.run)) loNguoiChoi(ctx, 'Ở lễ trao giải tại Giáo Hoàng điện, Giáo Hoàng');
}

// ---------- Tick ----------

/** Gọi từ syncWorld (thế giới hồn sư có bản đồ Đấu La). */
export function hoaHinhTick(ctx: Ctx): void {
  const { run } = ctx, t = run.truyen, p = run.player;
  if (p.hs?.hoaHinh && p.hs.lo === undefined && !anKhiTuc(run)) {
    const ke = phongHaoVhd(run, run.place);
    if (ke) loNguoiChoi(ctx, `Ở ${ctx.world.place(run.place).name}, ${ke.name} của Võ Hồn Điện`);
  }
  if (!t) return;
  // Điều kiện thân với Tiểu Vũ: học cùng Nặc Đinh từ năm 1000; tới năm 1009 hảo cảm hơn tình của nàng với Đường Tam.
  if (run.hv?.place === ND && run.hv.vao < 1001) run.flags.nac_dinh_1000 = true;
  const tv = run.npcs[TV];
  if (run.year >= 1009 && t.tvThan === undefined) t.tvThan = !!run.flags.nac_dinh_1000 && (tv?.affinity ?? 0) > TINH_TRUYEN;
  // Phục kích năm 1014: người chơi không ra tay thì diễn ra như truyện.
  if (run.year >= PHUC_KICH[1] && !t.tv) {
    if (!tv?.alive) {
      t.tv = 'khong';
      if (tv) addLog(ctx, 'Tin lớn: Võ Hồn Điện kéo vào Tinh Đấu Đại Sâm Lâm săn hồn thú mười vạn năm, nhưng Tiểu Vũ đã mất từ trước.', 'mark', PHUC_KICH[1]);
    } else if (vang(tv) || tv.lo === undefined || tv.tuongTu) t.tv = 'khong';
    else if (theoTruyen(run, DT)) hienTe(ctx, tv, 'duong_tam', PHUC_KICH[1]);
    else {
      t.tv = 'chet';
      kill(ctx, tv, PHUC_KICH[1], 'bị Võ Hồn Điện phục kích giết ở Tinh Đấu Đại Sâm Lâm');
      addLog(ctx, 'Tin lớn: Võ Hồn Điện phục kích ở Tinh Đấu Đại Sâm Lâm, giết Tiểu Vũ, lấy hồn hoàn và hồn cốt mười vạn năm.', 'mark', PHUC_KICH[1]);
    }
  }
  // Hồi sinh: gắn với người nhận truyền thừa Hải Thần.
  if (tv?.alive && tv.hienTe && tv.hoiSinh === undefined) {
    if (tv.hienTe === 'duong_tam' && run.year >= 1018 && run.truyen?.vai?.hai_than?.includes(DT) && run.npcs[DT]?.alive) {
      tv.hoiSinh = 1018;
      addLog(ctx, 'Tin lớn: Đường Tam qua khảo hạch Hải Thần, Tiểu Vũ hồi sinh.', 'mark', 1018);
    }
    // Hiến tế cho người chơi: hồi sinh ở Hồn khảo của Hải Thần Cửu Khảo (hai_than.ts gọi tvHoiSinhTa).
  }
  // A Ngân: Đường Hạo mang đi năm 1009 nếu Đường Tam còn theo truyện (cùng khối hồn cốt, nếu người chơi chưa lấy);
  // Đường Tam đưa tới Băng Hỏa năm 1013,75.
  if (run.year >= 1009.25 && theoTruyen(run, DT) && run.npcs[DH]?.alive) {
    if (!t.aNgan) t.aNgan = 'duong_tam';
    t.aNganCot ??= 'duong_tam';
  }
  if (t.aNgan === 'duong_tam' && run.year >= 1013.75 && theoTruyen(run, DT)) Object.assign(t, { aNgan: 'bh', aNganBoi: 'duong_tam', aNganNam: 1013.75 });
  if (t.aNgan === 'bh' && run.year >= (t.aNganNam ?? 0) + A_NGAN_HOI) aNganHoiSinh(ctx, t.aNganBoi === 'ta' ? BH : HTT, t.aNganBoi === 'ta', (t.aNganNam ?? 0) + A_NGAN_HOI);
}

// ---------- Tiểu Vũ ----------

/** Tiểu Vũ đã hiến tế cho người chơi: hồi sinh nhờ Hồn khảo của Hải Thần (gọi từ hai_than.ts khi qua khảo ấy). */
export function tvHoiSinhTa(ctx: Ctx): void {
  const { run } = ctx, tv = run.npcs[TV];
  if (!tv?.alive || tv.hienTe !== 'ta' || tv.hoiSinh !== undefined) return;
  tv.hoiSinh = run.year;
  delete tv.an;
  tv.home = tv.place = HTD;
  tv.ket = true;
  tv.affinity = 100;
  meet(ctx, TV);
  ctx.outcome?.text.push('Hải Thần chi quang tụ lại giữa điện thành hình một thiếu nữ tóc đuôi sam: Tiểu Vũ mở mắt.');
  addLog(ctx, `Tin lớn: Nhờ Hồn khảo của Hải Thần, Tiểu Vũ hồi sinh trên Hải Thần Đảo bên ${run.player.name}.`, 'mark');
}

function hienTe(ctx: Ctx, tv: NpcState, cho: 'duong_tam' | 'ta', year: number): void {
  const { run } = ctx;
  tv.hienTe = cho;
  tv.an = `đã hiến tế cho ${cho === 'ta' ? run.player.name : run.npcs[DT]?.name ?? 'Đường Tam'}`;
  run.truyen!.tv = cho;
  if (cho === 'duong_tam') {
    addLog(ctx, 'Tin lớn: Võ Hồn Điện phục kích ở Tinh Đấu Đại Sâm Lâm. Tiểu Vũ hiến tế hồn hoàn và hồn cốt mười vạn năm cho Đường Tam rồi tan biến.', 'mark', year);
    return;
  }
  // Hiến tế cho người chơi: hồn hoàn giữ lại tới bình cảnh (không tan, không oán niệm), hồn cốt mười vạn năm vào túi.
  const p = run.player, hs = p.hs!, ring: Ring = { loai: 'nhu_cot_tho', ten: 'Nhu Cốt Thố', nam: 100000, huong: 'man_cong', hienTe: true };
  (hs.vongCho ??= []).push(ring);
  const cot = rollBone(ctx.rng, ring);
  if (cot) (hs.cotTui ??= []).push(cot);
  addLog(ctx, `Tin lớn: Võ Hồn Điện phục kích ở Tinh Đấu Đại Sâm Lâm. Tiểu Vũ hiến tế hồn hoàn và hồn cốt mười vạn năm cho ${p.name} rồi tan biến.`, 'mark', year);
  ctx.outcome?.text.push('Tiểu Vũ ôm lấy ngươi, thân thể hóa thành ánh hồng. Một vòng hồn hoàn đỏ mười vạn năm và một khối hồn cốt rơi vào tay ngươi.',
    'Hồn hoàn hiến tế không tan: tới bình cảnh thì hấp thu được.', ...(cot ? [`Hồn cốt: ${boneName(cot)}.`] : []));
}

export interface PhucKichInfo { than: boolean; block?: string }
/** Có mặt ở Tinh Đấu lúc Võ Hồn Điện vây Tiểu Vũ: ra tay được. than = đủ điều kiện để nàng hiến tế cho người chơi nếu thua. */
export function phucKichInfo(run: RunState): PhucKichInfo | undefined {
  const t = run.truyen, tv = run.npcs[TV];
  if (!t || t.tv || run.place !== TD_GIUA || run.year < PHUC_KICH[0] || run.year >= PHUC_KICH[1]) return undefined;
  if (!tv?.alive || vang(tv) || tv.place !== TD_GIUA || tv.lo === undefined || tv.tuongTu) return undefined;
  const block = run.dead ? 'Kiếp này đã hết.' : run.battle || run.active ? 'Đang có việc dở.' : undefined;
  return { than: !!t.tvThan, ...(block && { block }) };
}
export function phucKich(ctx: Ctx): void {
  const { run, world } = ctx, info = phucKichInfo(run);
  if (!info) throw new PlayerError('Không có chuyện ấy ở đây.');
  if (info.block) throw new PlayerError(info.block);
  const place = world.place(run.place);
  const ke = ['nguyet_quan', 'quy_mi'].map(nvId).map((id) => run.npcs[id]).filter((n) => n?.alive);
  const foes: Unit[] = ke.length ? ke.map((n, i) => ({ ...npcUnit(run, n, world), key: `d${i + 1}` }))
    : humanFoes(ctx, { realm: 10, stage: () => 4, k: 1, n: 2, place, name: 'Trưởng lão Võ Hồn Điện' });
  const ban = [TV, ...(theoTruyen(run, DT) && run.npcs[DT].place === run.place ? [DT] : [])].map((id, i) => ({ ...npcUnit(run, run.npcs[id], world), key: `t${i + 1}`, side: 'ta' as const }));
  const doi = run.doi?.length ? doiUnits(ctx, chienDoi(run)) : [];
  meet(ctx, TV);
  addLog(ctx, 'Ra tay cứu Tiểu Vũ giữa vòng vây của Võ Hồn Điện.', 'mark');
  startBattle(ctx, { cause: { by: 'phuc_kich' }, foes, allies: [...ban, ...doi], lethal: false, noFlee: true });
}
/** Đóng trận phục kích (gọi từ settle trong battle.ts). */
export function phucKichSettle(ctx: Ctx, end: BattleEnd): void {
  const { run } = ctx, t = run.truyen!, tv = run.npcs[TV], out = ctx.outcome!;
  if (!tv?.alive) return;
  if (end === 'thang') {
    t.tv = 'song';
    tv.affinity = 100;
    tv.ket = true;
    out.text.push('Võ Hồn Điện rút lui. Tiểu Vũ thoát nạn, nắm chặt tay ngươi không buông.');
    addLog(ctx, `Tin lớn: ${run.player.name} cùng Tiểu Vũ đánh lui Võ Hồn Điện ở Tinh Đấu Đại Sâm Lâm; Tiểu Vũ thoát nạn.`, 'mark');
    return;
  }
  if (t.tvThan) hienTe(ctx, tv, 'ta', run.year);
  else if (theoTruyen(run, DT)) {
    hienTe(ctx, tv, 'duong_tam', run.year);
    out.text.push('Ngươi gục xuống. Lúc tỉnh lại, khoảng rừng chỉ còn ánh hồng tan dần quanh Đường Tam.');
  } else {
    t.tv = 'chet';
    kill(ctx, tv, run.year, 'bị Võ Hồn Điện phục kích giết ở Tinh Đấu Đại Sâm Lâm');
    out.text.push('Ngươi gục xuống. Lúc tỉnh lại, Tiểu Vũ đã không còn.');
  }
}

// ---------- Hồn hoàn hiến tế đang giữ ----------

export function vongChoBlock(run: RunState): string | undefined {
  const hs = run.player.hs;
  if (!hs?.vongCho?.length) return 'Không có hồn hoàn nào đang giữ.';
  if (run.vong || run.battle || run.active) return 'Đang có việc dở.';
  if (!atPeak(run) || vongDu(run.player) >= run.player.realm) return 'Phải tới bình cảnh mới hấp thu được.';
  return undefined;
}
/** Đưa hồn hoàn hiến tế đang giữ ra để hấp thu (hộp hấp thu hồn hoàn như thường). */
export function layVongCho(ctx: Ctx): void {
  const why = vongChoBlock(ctx.run);
  if (why) throw new PlayerError(why);
  ctx.run.vong = ctx.run.player.hs!.vongCho!.shift();
}

// ---------- A Ngân ----------

export type ANganViec = 'tim' | 'mang' | 'cot' | 'gui' | 'vuong';
/** Khối hồn cốt A Ngân còn nằm trong hang sau thác: chưa ai lấy (Đường Hạo lấy năm 1009 cùng lúc mang bản thể, kể cả bản lưu cũ). */
const cotConTrongHang = (t: NonNullable<RunState['truyen']>): boolean => !t.aNganCot && t.aNgan !== 'duong_tam' && t.aNganBoi !== 'duong_tam';
/** Việc làm được với bản thể A Ngân ở chỗ đang đứng. */
export function aNganViec(run: RunState): { viec: ANganViec; block?: string }[] {
  const t = run.truyen;
  if (!t || !run.player.hs) return [];
  const busy = run.dead ? 'Kiếp này đã hết.' : run.battle || run.active ? 'Đang có việc dở.' : undefined;
  const out: { viec: ANganViec; block?: string }[] = [];
  if (run.place === THAC && !t.aNgan) out.push({ viec: 'tim', ...(busy && { block: busy }) }, ...(t.aNganGap ? [{ viec: 'mang' as const, ...(busy && { block: busy }) }] : []));
  // Hồn cốt lấy riêng: trước hay sau khi mang bản thể đi đều được, miễn đã tìm thấy hang.
  if (run.place === THAC && t.aNganGap && cotConTrongHang(t)) out.push({ viec: 'cot', ...(busy && { block: busy }) });
  if (t.aNgan === 'song') return out;
  if (t.aNgan === 'ta' && run.place === BH) {
    const bh = bangHoaInfo(run)?.block;
    const why = busy ?? (bh && !bh.startsWith('Mắt suối không còn') ? bh : undefined);
    out.push({ viec: 'gui', ...(why && { block: why }) });
  }
  if (t.aNgan === 'ta' && run.place === LAM_NGAN) out.push({ viec: 'vuong', ...(busy && { block: busy }) });
  return out;
}
export function aNgan(ctx: Ctx, viec: ANganViec): void {
  const { run } = ctx, t = run.truyen!, v = aNganViec(run).find((x) => x.viec === viec);
  if (!v) throw new PlayerError('Không làm được ở đây.');
  if (v.block) throw new PlayerError(v.block);
  const ra = (text: string[]) => { ctx.outcome = { title: 'Lam Ngân Hoàng', choice: '', result: 'success', text, changes: [], items: [] }; };
  if (viec === 'tim') {
    t.aNganGap = true;
    ra(['Sau màn nước có một hang đá khô. Giữa hang mọc một khóm Lam Ngân Thảo ánh vàng nhạt, sinh khí yếu như ngọn đèn sắp tắt.',
      'Một giọng nữ dịu dàng vang lên trong đầu ngươi: "Ta là A Ngân, Lam Ngân Hoàng. Ta đang chờ chồng con ta… Nếu có ngày gặp họ, nói giúp rằng ta vẫn còn đây."',
      'Bản thể của nàng sống được nếu được đưa tới Băng Hỏa Lưỡng Nghi Nhãn hồi phục, hoặc tới Lam Ngân Sâm Lâm để Lam Ngân Vương hiến tế.',
      ...(cotConTrongHang(t) ? ['Trong hốc đá cạnh khóm cỏ còn một khối hồn cốt ánh lam: Hữu thối cốt Lam Ngân Hoàng mười vạn năm, Đường Hạo giấu ở đây.'] : [])]);
    addLog(ctx, 'Tìm thấy bản thể A Ngân sau thác nước.', 'mark');
  } else if (viec === 'mang') {
    t.aNgan = 'ta';
    ra(['Ngươi đào cả khóm Lam Ngân Thảo cùng đất gốc, bọc kỹ mang theo.', ...(cotConTrongHang(t) ? ['Khối hồn cốt trong hốc đá vẫn nằm đó.'] : [])]);
    addLog(ctx, 'Mang bản thể A Ngân theo người.', 'mark');
  } else if (viec === 'cot') {
    t.aNganCot = 'ta';
    const c: Cot = { ...COT_A_NGAN };
    (run.player.hs!.cotTui ??= []).push(c);
    ra(['Ngươi lấy khối Hữu thối cốt Lam Ngân Hoàng mười vạn năm ra khỏi hốc đá. Sinh khí trong xương dồi dào như cả một cánh đồng cỏ mùa xuân.',
      ...(!t.aNgan ? ['Giọng A Ngân khẽ thở dài: "Đó là thứ ta để lại cho con ta… Thôi, ngươi đã tới được đây thì cũng là duyên."'] : []),
      'Hai hồn kỹ: Xuân Phong Hựu Sinh (thân thể tự hồi phục, thương thế lành nhanh gấp đôi) và Lam Ngân Phi Hành (bay được). Cất vào túi, dung hợp lúc nào cũng được.']);
    addLog(ctx, `Được hồn cốt: ${boneName(c)}.`, 'mark');
  } else if (viec === 'gui') {
    Object.assign(t, { aNgan: 'bh', aNganBoi: 'ta', aNganNam: run.year });
    ra([`Ngươi trồng khóm Lam Ngân Thảo bên mép mắt suối Băng Hỏa. Âm dương nuôi nhau, sau chừng ${A_NGAN_HOI} năm nàng sẽ hồi phục.`]);
    addLog(ctx, 'Gửi bản thể A Ngân ở Băng Hỏa Lưỡng Nghi Nhãn.', 'mark');
  } else {
    aNganHoiSinh(ctx, LAM_NGAN, true, run.year);
    ra(['Cả Lam Ngân Sâm Lâm rì rào. Lam Ngân Vương tám vạn năm cúi đầu trước Hoàng của mình rồi hiến tế, hóa thành ánh lam tràn vào khóm cỏ.', 'A Ngân hồi sinh, đứng trước mặt ngươi.']);
  }
}
function aNganHoiSinh(ctx: Ctx, place: string, ta: boolean, year: number): void {
  const { run } = ctx, t = run.truyen!;
  t.aNgan = 'song';
  if (run.npcs['a_ngan']) return;
  // Tu lại từ đầu: cảnh giới thấp; người cứu là người chơi thì mang ơn.
  const n = addNpc(run, { id: 'a_ngan', name: 'A Ngân', gender: 'nu', age: 30, talent: 1.5, realm: 3, place, at: year, affinity: ta ? 90 : 0, ...(!ta && { faction: 'f.tong13' }) });
  n.vh = 'lam_ngan_hoang';
  if (ta) { n.ket = true; meet(ctx, n.id); }
  addLog(ctx, `Tin lớn: A Ngân, Lam Ngân Hoàng, hồi sinh${ta ? ` nhờ ${run.player.name}` : ''}.`, 'mark', year);
}

// ---------- Người chơi hóa hình ----------

/** Loài hồn thú cùng loài với người chơi hóa hình (đồng loại không đánh). */
export function dongLoai(run: RunState): string | undefined {
  const hs = run.player.hs;
  if (!hs?.hoaHinh) return undefined;
  const ten = voHon(hs.vh)?.ten;
  return HON_THU.find((t) => t.id === hs.vh || t.voHon === hs.vh || t.ten === ten)?.id ?? hs.vh;
}
/** Đã lộ mà vào thành, kinh đô: có thể bị chấp pháp Võ Hồn Điện chặn (gọi sau khi tới nơi). */
export function truySat(ctx: Ctx): void {
  const { run, world } = ctx, p = run.player, place = world.place(run.place);
  if (p.hs?.lo === undefined || run.battle || run.active || run.dead || !['thanh', 'kinh'].includes(place.kind) || !ctx.rng.chance(TRUY_SAT)) return;
  addLog(ctx, `Chấp pháp Võ Hồn Điện chặn đường ở ${place.name}.`, 'bad');
  const realm = Math.min(10, p.realm + 1);
  startBattle(ctx, { cause: { by: 'truy_sat' }, foes: humanFoes(ctx, { realm, stage: () => ctx.rng.int(0, 9), k: 1, n: 2, place, name: 'Chấp pháp Võ Hồn Điện' }) });
}

/** Sắp chết (thương thế từ 80 hoặc thọ còn dưới 3 năm): hiến tế hồn hoàn, hồn cốt cho người thân đang ở cùng chỗ. */
export const HIEN_TE_THUONG = 80, HIEN_TE_THO = 3, HIEN_TE_CAP = 10;
export function hienTeAi(run: RunState): NpcState[] {
  const p = run.player;
  if (!p.hs?.hoaHinh || run.dead || run.battle || run.active) return [];
  if (p.injury < HIEN_TE_THUONG && p.born + lifespan(p) - run.year > HIEN_TE_THO) return [];
  return Object.values(run.npcs).filter((n) => n.alive && n.known && !n.an && n.place === run.place && n.affinity >= 80);
}
export function hienTeCho(ctx: Ctx, id: string): void {
  const { run } = ctx, n = run.npcs[id];
  if (!hienTeAi(run).some((x) => x.id === id)) throw new PlayerError('Không hiến tế cho người này được.');
  // Người nhận: nhân vật truyện cộng cấp; người thường lên một cảnh giới.
  if (n.truyen) n.capThem = (n.capThem ?? 0) + HIEN_TE_CAP;
  else Object.assign(n, { realm: Math.min(10, n.realm + 1), stage: 0 });
  n.affinity = 100;
  run.flags.hien_te_kiep_sau = true;
  ctx.outcome = { title: 'Hiến tế', choice: n.name, result: 'success', text: [`Ngươi tự nguyện hiến tế. Hồn hoàn mười vạn năm và hồn cốt của ${voHon(run.player.hs!.vh)?.ten ?? 'ngươi'} rơi vào ${n.name}.`], changes: [], items: [] };
  die(ctx, `hiến tế hồn hoàn và hồn cốt mười vạn năm cho ${n.name}`);
}
