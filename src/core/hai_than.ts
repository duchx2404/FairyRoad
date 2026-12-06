// Thế giới hồn sư: Hải Thần Cửu Khảo và Song Thần Chi Chiến của người chơi (user chốt 2026-12-06).
// - Chín khảo theo cốt truyện Đấu La 1 (tra bài tổng hợp của người đọc trên Baidu Zhidao; các nguồn lệch nhau ở vài chi tiết, xem docs):
//   1 leo 333 bậc dưới Hải Thần chi quang; 2 vượt vòng phong tỏa của Ma Hồn Đại Bạch Sa, không giết hồn thú nào; 3 thủy triều luyện thể
//   trên Trầm Ngân Trụ; 4 cùng Ma Hồn Đại Bạch Sa diệt bầy Tà Ma Hổ Kình; 5 trong 36 canh giờ đánh bại bảy Thánh Trụ Đấu La;
//   6 trụ trước Ba Tắc Tây một nén nhang; 7 rút Hải Thần Tam Xoa Kích; 8 trong năm năm: chín hồn hoàn, đủ hồn cốt, hạ Thâm Hải Ma Kình Vương,
//   người đồng hành hồi sinh; 9 thất tình khảo nghiệm, Ba Tắc Tây hiến tế mở cửa truyền thừa: thần vị Hải Thần, mọi hồn hoàn +5 vạn năm.
//   Thưởng mỗi khảo là thân hòa Hải Thần (tổng 115%); thân hòa đổi ra Hải Thần chi quang (khí huyết, công, thủ).
// - Thua một khảo: mất truyền thừa, không nhận lại được; Đường Tam còn theo truyện thì nhận lại.
// - Song Thần Chi Chiến: ở Gia Lăng Quan khi Võ Hồn Đế Quốc còn, sau khi qua trọn Cửu Khảo. Trận một với Thiên Sứ (Thiên Nhận Tuyết;
//   nàng đã theo người chơi thì Thiên Đạo Lưu), trận hai với Giáo Hoàng (Bỉ Bỉ Đông; bà đã theo người chơi thì người ngồi ghế thay).
//   Hai nàng cũng là người nhận truyền thừa thần (Thiên Sứ, La Sát): thần lực ngang Hải Thần chi quang trọn chín khảo. Thua là chết.
//   Thắng: Giáo Hoàng tử trận, Võ Hồn Đế Quốc tan.
import { honThuUnits, humanFoes, npcUnit, startBattle } from './battle.ts';
import type { BattleEnd, Unit } from './battle-types.ts';
import { passTime } from './cultivation.ts';
import { deQuoc } from './bien_co.ts';
import { chienDoi, doiUnits } from './hoc_vien.ts';
import { markNamed, namedGap } from './hon_cot.ts';
import { hsLevel } from '../data/realms.ts';
import { kill, meet } from './npc.ts';
import { addLog, PlayerError, type Ctx, type NpcState, type RunState } from './state.ts';
import { giuVai, nvId, taGiu, theoTruyen, vang } from './truyen.ts';
import { tvHoiSinhTa } from './hoa_hinh.ts';
import { HON_THU, HON_THU_CO_TEN } from '../data/hon_su/hon_thu.ts';

const HAI_THAN_DAO = 'tong39', GIA_LANG = 'quan26';
/** Hải Thần chi quang: mỗi 1% thân hòa thêm ngần này phần khí huyết, công, thủ (đủ 115% là +34,5%). */
export const QUANG = 0.003;
export const TAM_XOA = 'hai_than_tam_xoa_kich';
/** Khảo hồi sinh người đồng hành (Tiểu Vũ đã hiến tế cho người chơi), đếm từ 1. */
export const KHAO_TV = 8;
/** Khảo 8: hạn năm năm. */
export const HAN_8 = 5;
/** Khảo 5: số Thánh Trụ Đấu La phải đánh bại. */
export const THANH_TRU = 7;
/** Khảo 6: số hiệp phải trụ (một nén nhang). */
export const NEN_NHANG = 8;
/** Khảo 7: cấp hồn lực tối thiểu để Tam Xoa Kích chịu công nhận (đề xuất). */
export const CAP_TAM_XOA = 90;
/** Khảo 9: mọi hồn hoàn thêm ngần này năm. */
export const THEM_NAM = 50000;

type KhaoLoai = 'viec' | 'thoat' | 'tran' | 'chuoi' | 'tru' | 'han';
export interface KhaoDef {
  ten: string;
  ke: string;
  /** Thân hòa Hải Thần (%) khi qua. */
  hoa: number;
  /** Thời gian mỗi lần vào (năm). */
  time: number;
  loai: KhaoLoai;
  /** Chiến đội, đạo lữ được vào trận (khảo 5, 6: truyện cho cả đội cùng khảo). */
  doi?: boolean;
}
export const KHAO: readonly KhaoDef[] = [
  { ten: 'Hải Thần chi quang', ke: 'Leo ba trăm ba mươi ba bậc thang lên Hải Thần Điện dưới Hải Thần chi quang.', hoa: 5, time: 0.25, loai: 'viec' },
  { ten: 'Vòng phong tỏa', ke: 'Vượt vòng phong tỏa của Ma Hồn Đại Bạch Sa quanh đảo tới bờ bên kia, không được giết một con hồn thú biển nào: phải thoát ra, không phải đánh thắng.', hoa: 5, time: 1 / 12, loai: 'thoat' },
  { ten: 'Thủy triều luyện thể', ke: 'Mỗi ngày đứng mười hai canh giờ trên Trầm Ngân Trụ giữa biển, chịu sóng triều vỗ vào người.', hoa: 15, time: 0.5, loai: 'viec' },
  { ten: 'Cá mập đấu cá voi', ke: 'Cùng Ma Hồn Đại Bạch Sa diệt bầy Tà Ma Hổ Kình, hạ Tà Ma Hổ Kình Vương.', hoa: 10, time: 0.25, loai: 'tran' },
  { ten: 'Thánh Trụ thủ hộ', ke: `Trong ba mươi sáu canh giờ đánh bại ${THANH_TRU} vị Thánh Trụ Đấu La giữ bảy thánh trụ, từng người một, thương thế mang sang trận sau.`, hoa: 15, time: 0.1, loai: 'chuoi', doi: true },
  { ten: 'Một nén nhang', ke: 'Trụ vững trước đòn của Ba Tắc Tây tới khi một nén nhang cháy hết. Bà chỉ dùng sáu hồn kỹ đầu, không dùng sức biển.', hoa: 20, time: 1 / 24, loai: 'tru', doi: true },
  { ten: 'Hải Thần Tam Xoa Kích', ke: 'Rút Hải Thần Tam Xoa Kích nặng mười vạn tám nghìn cân. Được công nhận thì trong tay ngươi nó chỉ còn một phần nghìn sức nặng.', hoa: 15, time: 1 / 12, loai: 'viec' },
  { ten: 'Năm năm', ke: `Trong ${HAN_8} năm: võ hồn đủ chín hồn hoàn, đủ sáu khối hồn cốt thân thể, hạ Thâm Hải Ma Kình Vương. Người đồng hành đã hiến tế được hồi sinh.`, hoa: 30, time: 0, loai: 'han' },
  { ten: 'Truyền thừa', ke: 'Qua thất tình khảo nghiệm, bước qua cánh cửa truyền thừa. Ba Tắc Tây hiến tế sinh mệnh để mở cửa.', hoa: 0, time: 0.5, loai: 'viec' },
];

/** Thân hòa Hải Thần (%) đã có. */
export const thanHoa = (run: RunState): number => KHAO.slice(0, run.truyen?.khao ?? 0).reduce((a, k) => a + k.hoa, 0);
/** Hải Thần chi quang đang có (phần cộng khí huyết, công, thủ), khi còn giữ truyền thừa. */
export const quang = (run: RunState): number => (taGiu(run, 'hai_than') ? thanHoa(run) * QUANG : 0);
const TONG_HOA = KHAO.reduce((a, k) => a + k.hoa, 0);

// ---------- Địch từng khảo ----------

const thu = (ctx: Ctx, id: string, nam: number, n = 1): Unit[] => {
  const loai = HON_THU.find((t) => t.id === id)!;
  return honThuUnits(ctx, Array.from({ length: n }, () => ({ loai, nam, huong: ctx.rng.pick(loai.huong)! })), 1);
};
const ten = (ctx: Ctx, id: string): Unit[] => honThuUnits(ctx, [namedGap(ctx.rng, HON_THU_CO_TEN.find((t) => t.id === id)!)], 1);
/** Tiểu Bạch (Ma Hồn Đại Bạch Sa 10 vạn năm, canh đảo); đã chết thì một con Ma Hồn Đại Bạch Sa khác thay. */
const bachSa = (ctx: Ctx): Unit[] => (ctx.run.flags['thu_ten:tieu_bach'] === 'chet' ? thu(ctx, 'ma_hon_dai_bach_sa', 100000) : ten(ctx, 'tieu_bach'));
const keyed = (us: Unit[], k: string, side?: 'ta'): Unit[] => us.map((u, i) => ({ ...u, key: `${k}${i + 1}`, ...(side && { side }) }));

// ---------- Cửu Khảo ----------

export interface KhaoInfo {
  so: number;
  def: KhaoDef;
  /** Khảo 5: Thánh Trụ thứ mấy. */
  buoc?: number;
  /** Khảo 8: hạn chót, việc còn thiếu, đã hạ Ma Kình Vương chưa. */
  han?: number;
  thieu?: string[];
  nut: string;
  block?: string;
}
const DIEU_8 = (run: RunState): string[] => {
  const hs = run.player.hs!, out: string[] = [];
  if (hs.rings.length < 9) out.push(`chín hồn hoàn (đang có ${hs.rings.length})`);
  const cot = (hs.cot ?? []).slice(0, 6).filter(Boolean).length;
  if (cot < 6) out.push(`sáu khối hồn cốt thân thể (đang có ${cot})`);
  if (run.flags['thu_ten:tham_hai_ma_kinh_vuong'] !== 'chet') out.push('hạ Thâm Hải Ma Kình Vương');
  return out;
};
/** Khảo kế tiếp, khi đang ở Hải Thần Đảo và giữ truyền thừa. so đếm từ 1. */
export function khaoInfo(run: RunState): KhaoInfo | undefined {
  const t = run.truyen;
  if (!t || run.place !== HAI_THAN_DAO || !taGiu(run, 'hai_than') || (t.khao ?? 0) >= KHAO.length) return undefined;
  const so = (t.khao ?? 0) + 1, def = KHAO[so - 1];
  let block = run.dead ? 'Kiếp này đã hết.' : run.battle || run.active ? 'Đang có việc dở.' : undefined;
  let nut = `Vào khảo thứ ${so}`;
  const out: Omit<KhaoInfo, 'nut'> = { so, def };
  if (def.loai === 'chuoi' && t.khaoBuoc) {
    out.buoc = t.khaoBuoc + 1;
    nut = `Đánh Thánh Trụ Đấu La thứ ${out.buoc}`;
  }
  if (so === 7 && hsLevel(run.player.realm, run.player.stage) < CAP_TAM_XOA) block ??= `Hồn lực chưa tới cấp ${CAP_TAM_XOA}: Tam Xoa Kích không nhúc nhích.`;
  if (def.loai === 'han') {
    if (t.khao8 === undefined) nut = `Nhận khảo thứ 8 (hạn ${HAN_8} năm)`;
    else {
      out.han = t.khao8 + HAN_8;
      out.thieu = DIEU_8(run);
      const ma = out.thieu.includes('hạ Thâm Hải Ma Kình Vương');
      nut = !out.thieu.length ? 'Hoàn thành khảo thứ 8' : ma ? 'Ra biển sâu săn Thâm Hải Ma Kình Vương' : 'Hoàn thành khảo thứ 8';
      if (out.thieu.length && !ma) block ??= `Còn thiếu: ${out.thieu.join(', ')}.`;
    }
  }
  return { ...out, nut, ...(block && { block }) };
}
export function thuKhao(ctx: Ctx): void {
  const { run, world } = ctx, info = khaoInfo(run), t = run.truyen!;
  if (!info) throw new PlayerError('Không có khảo nào ở đây.');
  if (info.block) throw new PlayerError(info.block);
  const { so, def } = info;
  // Khảo 8: nhận khảo, săn Ma Kình Vương, hay hoàn thành.
  if (def.loai === 'han') {
    if (t.khao8 === undefined) {
      t.khao8 = run.year;
      ctx.outcome = { title: 'Khảo thứ 8', choice: 'Nhận khảo', result: 'success', changes: [], items: [], text: [def.ke, `Hạn chót: năm ${Math.floor(run.year + HAN_8)}.`] };
      addLog(ctx, `Nhận khảo thứ 8 của Hải Thần, hạn ${HAN_8} năm.`, 'mark');
      return;
    }
    if (!info.thieu!.length) {
      qua(ctx, so);
      return;
    }
    passTime(ctx, 0.25);
    if (run.dead) return;
    startBattle(ctx, { cause: { by: 'khao', so }, foes: ten(ctx, 'tham_hai_ma_kinh_vuong'), lethal: false, noFlee: true });
    return;
  }
  passTime(ctx, def.time);
  if (run.dead) return;
  if (def.loai === 'viec') {
    if (so === 3) run.player.injury = Math.min(99, run.player.injury + 30); // sóng triều đập vào người
    qua(ctx, so);
    return;
  }
  addLog(ctx, `Vào khảo thứ ${so} của Hải Thần: ${def.ten}${info.buoc ? `, Thánh Trụ thứ ${info.buoc}` : ''}.`, 'mark');
  const doi = def.doi && run.doi?.length ? doiUnits(ctx, chienDoi(run)) : [];
  if (def.loai === 'thoat') {
    startBattle(ctx, { cause: { by: 'khao', so }, foes: keyed([...bachSa(ctx), ...thu(ctx, 'ma_hon_dai_bach_sa', 50000, 2)], 'd'), lethal: false });
  } else if (def.loai === 'tran') {
    startBattle(ctx, { cause: { by: 'khao', so }, foes: keyed([...ten(ctx, 'ta_ho'), ...thu(ctx, 'ta_ma_ho_kinh', 50000, 2)], 'd'), allies: keyed(bachSa(ctx), 't', 'ta'), lethal: false, noFlee: true });
  } else if (def.loai === 'chuoi') {
    // Sáu Thánh Trụ Đấu La vô danh rồi Hải Long Đấu La.
    const buoc = info.buoc ?? 1, hl = run.npcs[nvId('hai_long')];
    const foes = buoc === THANH_TRU && hl?.alive ? [{ ...npcUnit(run, hl, world), key: 'd1' }]
      : humanFoes(ctx, { realm: 10, stage: () => 0, k: 1, n: 1, place: world.place(run.place), name: 'Thánh Trụ Đấu La' });
    if (buoc === THANH_TRU && hl) meet(ctx, hl.id);
    startBattle(ctx, { cause: { by: 'khao', so }, foes, allies: doi, lethal: false, noFlee: true });
  } else if (def.loai === 'tru') {
    const btt = run.npcs[nvId('ba_tac_tay')];
    const u = btt?.alive ? { ...npcUnit(run, btt, world), key: 'd1' } : humanFoes(ctx, { realm: 10, stage: () => 9, k: 1, n: 1, place: world.place(run.place), name: 'Hải Thần Đấu La' })[0];
    u.skills = u.skills.slice(0, 6); // chỉ sáu hồn kỹ đầu
    if (btt) meet(ctx, btt.id);
    startBattle(ctx, { cause: { by: 'khao', so }, foes: [u], allies: doi, lethal: false, noFlee: true, tru: NEN_NHANG });
  }
}
/** Đóng trận khảo (gọi từ settle trong battle.ts). */
export function khaoSettle(ctx: Ctx, end: BattleEnd, so: number): void {
  const { run } = ctx, t = run.truyen!, out = ctx.outcome!, def = KHAO[so - 1];
  if (def.loai === 'thoat') {
    if (end === 'thoat') qua(ctx, so);
    else truot(ctx, so, end === 'thang' ? 'Ngươi đã giết hồn thú biển. ' : '');
    return;
  }
  if (end !== 'thang') {
    truot(ctx, so, def.loai === 'tru' ? 'Nén nhang chưa cháy hết thì ngươi đã gục. ' : '');
    return;
  }
  if (def.loai === 'chuoi') {
    t.khaoBuoc = (t.khaoBuoc ?? 0) + 1;
    if (t.khaoBuoc < THANH_TRU) {
      out.text.push(`Thánh Trụ Đấu La thứ ${t.khaoBuoc} chịu thua. Còn ${THANH_TRU - t.khaoBuoc} vị.`);
      return;
    }
    delete t.khaoBuoc;
  }
  if (def.loai === 'han') {
    markNamed(run, 'tham_hai_ma_kinh_vuong', 'chet');
    out.text.push('Thâm Hải Ma Kình Vương chìm xuống biển sâu.');
    return;
  }
  qua(ctx, so);
}
/** Qua một khảo. */
function qua(ctx: Ctx, so: number): void {
  const { run } = ctx, t = run.truyen!, def = KHAO[so - 1];
  t.khao = so;
  ctx.outcome ??= { title: `Khảo thứ ${so} của Hải Thần`, choice: def.ten, result: 'success', changes: [], items: [], text: [] };
  const out = ctx.outcome;
  out.text.push(`Qua khảo thứ ${so}: ${def.ten}.`);
  if (def.hoa) out.changes.push(`Thân hòa Hải Thần +${def.hoa}% (đang ${thanHoa(run)}%)`);
  if (so === 7) {
    run.player.bag[TAM_XOA] = (run.player.bag[TAM_XOA] ?? 0) + 1;
    out.items.push([TAM_XOA, 1]);
    out.text.push('Hải Thần Tam Xoa Kích rời khỏi đá, nằm gọn trong tay ngươi.');
  }
  if (so === KHAO_TV) {
    delete t.khao8;
    tvHoiSinhTa(ctx);
  }
  if (so === KHAO.length) truyenThua(ctx);
  else addLog(ctx, `Qua khảo thứ ${so} của Hải Thần: ${def.ten}.`, 'mark');
}
/** Khảo 9: Ba Tắc Tây hiến tế mở cửa; thần vị Hải Thần, mọi hồn hoàn thêm 5 vạn năm. */
function truyenThua(ctx: Ctx): void {
  const { run } = ctx, btt = run.npcs[nvId('ba_tac_tay')], hs = run.player.hs!;
  if (btt?.alive) kill(ctx, btt, run.year, 'hiến tế sinh mệnh mở cửa truyền thừa Hải Thần');
  for (const r of [...hs.rings, ...(hs.rings2 ?? [])]) r.nam += THEM_NAM;
  // Hồn cốt thân thể hóa Hải Thần thần trang (ngoại phụ hồn cốt giữ nguyên).
  let trang = 0;
  for (const c of (hs.cot ?? []).slice(0, 6)) if (c) { c.than = 'Hải Thần'; trang++; }
  run.flags.than_vi = 'hai_than';
  hs.than = { ten: 'Hải Thần', cap: 1, ke: true, nam: run.year };
  ctx.outcome!.text.push(`Ba Tắc Tây mỉm cười, hiến tế sinh mệnh mở cánh cửa truyền thừa. Ngươi bước qua: thần vị Hải Thần, mọi hồn hoàn thêm ${THEM_NAM.toLocaleString('vi-VN')} năm${trang ? `, ${trang} khối hồn cốt hóa Hải Thần thần trang` : ''}.`);
  addLog(ctx, `Tin lớn: ${run.player.name} qua trọn Hải Thần Cửu Khảo, kế thừa thần vị Hải Thần. Đại cung phụng Ba Tắc Tây hiến tế sinh mệnh mở cửa truyền thừa.`, 'mark');
}
/** Trượt một khảo: mất truyền thừa; Đường Tam còn theo truyện thì nhận lại. */
function truot(ctx: Ctx, so: number, vi = ''): void {
  const { run } = ctx, t = run.truyen!, dt = theoTruyen(run, nvId('duong_tam'));
  t.vaiTa = (t.vaiTa ?? []).filter((v) => v !== 'hai_than');
  t.vai!.hai_than = dt ? [nvId('duong_tam')] : [];
  t.khaoTruot = run.year;
  delete t.khaoBuoc;
  delete t.khao8;
  ctx.outcome ??= { title: `Khảo thứ ${so} của Hải Thần`, choice: '', result: 'failure', changes: [], items: [], text: [] };
  ctx.outcome.text.push(`${vi}Ngươi trượt khảo thứ ${so}. Hải Thần chi quang rời khỏi người ngươi: truyền thừa Hải Thần không còn là của ngươi.`);
  addLog(ctx, `Tin lớn: ${run.player.name} trượt khảo thứ ${so} của Hải Thần, mất truyền thừa${dt ? '; Ba Tắc Tây chờ Đường Tam' : ''}.`, 'mark');
}
/** Gọi từ truyenSync: khảo 8 quá hạn năm năm thì trượt. */
export function khaoTick(ctx: Ctx): void {
  const t = ctx.run.truyen;
  if (t?.khao8 !== undefined && taGiu(ctx.run, 'hai_than') && ctx.run.year > t.khao8 + HAN_8 && !ctx.run.battle) truot(ctx, 8, `Quá hạn ${HAN_8} năm. `);
}

// ---------- Song Thần Chi Chiến ----------

const TNT = 'thien_nhan_tuyet', BBD = 'bi_bi_dong', TDL = 'thien_dao_luu';
const songDuoc = (run: RunState, n: NpcState | undefined, tru?: NpcState): n is NpcState => !!n?.alive && !vang(n) && n !== tru;
/** Đối thủ hai trận: Thiên Sứ (Thiên Nhận Tuyết; nàng theo người chơi thì Thiên Đạo Lưu), Giáo Hoàng (người ngồi ghế; trùng người trận một thì người kế). */
export function doiThuSong(run: RunState): [NpcState | undefined, NpcState | undefined] {
  const npc = (id: string) => run.npcs[nvId(id)];
  const su = [TNT, TDL].map(npc).find((n) => songDuoc(run, n));
  const hoang = [...giuVai(run, 'giao_hoang').map((id) => run.npcs[id]), ...[BBD, 'kim_ngac', 'nguyet_quan', 'quy_mi', TDL].map(npc)].find((n) => songDuoc(run, n, su));
  return [su, hoang];
}
/** Người có thần vị (Thiên Nhận Tuyết: Thiên Sứ Thần, Bỉ Bỉ Đông: La Sát Thần). */
export const THAN_VI = ['nv.thien_nhan_tuyet', 'nv.bi_bi_dong']; // chuỗi tĩnh: truyen.ts nạp vòng với tệp này
const thanVi = (u: Unit, n: NpcState): Unit => (THAN_VI.includes(n.id) ? thanLuc(u) : u);
/** Thần lực của người nhận truyền thừa thần (Thiên Sứ, La Sát, Hải Thần): ngang Hải Thần chi quang đủ thân hòa 115%. */
export function thanLuc(u: Unit): Unit {
  const k = 1 + TONG_HOA * QUANG;
  return { ...u, maxHp: Math.round(u.maxHp * k), hp: Math.round(u.hp * k), atk: u.atk * k, def: u.def * k };
}
export interface SongThanInfo { tran: 1 | 2; dich?: NpcState; block?: string }
export function songThanInfo(run: RunState): SongThanInfo | undefined {
  const t = run.truyen;
  if (!t || run.place !== GIA_LANG || !taGiu(run, 'hai_than') || t.songThan === 2 || !deQuoc(run)) return undefined;
  const tran = t.songThan === 1 ? 2 : 1, dich = doiThuSong(run)[tran - 1];
  let block: string | undefined;
  if (run.dead) block = 'Kiếp này đã hết.';
  else if (run.battle || run.active) block = 'Đang có việc dở.';
  else if ((t.khao ?? 0) < KHAO.length) block = 'Phải qua trọn Hải Thần Cửu Khảo mới mang được thần lực Hải Thần ra chiến trường.';
  return { tran, ...(dich && { dich }), ...(block && { block }) };
}
export function songThan(ctx: Ctx): void {
  const { run, world } = ctx, info = songThanInfo(run);
  if (!info) throw new PlayerError('Không có trận ấy ở đây.');
  if (info.block) throw new PlayerError(info.block);
  const foes: Unit[] = info.dich ? [thanVi({ ...npcUnit(run, info.dich, world), key: 'd1' }, info.dich)]
    : humanFoes(ctx, { realm: 10, stage: () => 9, k: 1, n: 1, place: world.place(run.place), name: info.tran === 1 ? 'Cung phụng Võ Hồn Điện' : 'Giáo Hoàng Võ Hồn Điện' });
  if (info.dich) meet(ctx, info.dich.id);
  const doi = run.doi?.length ? doiUnits(ctx, chienDoi(run)) : [];
  addLog(ctx, `Song Thần Chi Chiến, trận ${info.tran}: đối đầu ${info.dich?.name ?? foes[0].name} trên bầu trời Gia Lăng Quan.`, 'mark');
  startBattle(ctx, { cause: { by: 'song_than', tran: info.tran }, foes, allies: doi, noFlee: true, chet: true });
}
/** Đóng trận Song Thần (gọi từ settle trong battle.ts). Thua thì trận chết người đã lo (cờ chet). */
export function songThanSettle(ctx: Ctx, end: BattleEnd, tran: 1 | 2): void {
  const { run } = ctx, t = run.truyen!, out = ctx.outcome!;
  if (end !== 'thang' || run.dead) return;
  const [su, hoang] = doiThuSong(run);
  if (tran === 1) {
    t.songThan = 1;
    out.text.push(`${su?.name ?? 'Đối thủ'} rơi khỏi bầu trời. ${hoang ? `Giáo Hoàng ${hoang.name}` : 'Giáo Hoàng'} bước ra.`);
    return;
  }
  t.songThan = 2;
  if (hoang) kill(ctx, hoang, run.year, 'tử trận ở Gia Lăng Quan trong Song Thần Chi Chiến');
  run.flags.de_quoc_tan = run.year;
  out.text.push('Thần lực Hải Thần quét sạch bầu trời Gia Lăng Quan. Võ Hồn Đế Quốc tan rã.');
  addLog(ctx, `Tin lớn: Song Thần Chi Chiến ở Gia Lăng Quan: ${run.player.name} đánh bại ${su?.name ?? 'Thiên Sứ'} và ${hoang ? `Giáo Hoàng ${hoang.name}` : 'Giáo Hoàng'}. Giáo Hoàng tử trận, Võ Hồn Đế Quốc tan rã.`, 'mark');
}
