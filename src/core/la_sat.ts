// Thế giới hồn sư: nhánh Võ Hồn Điện, người chơi giúp Bỉ Bỉ Đông thoát La Sát Thần khống chế (user chốt 2026-12-06).
// - Điều kiện: người chơi là người của Võ Hồn Điện. Chuỗi việc ở Võ Hồn Thành, trước năm 1016:
//   1. Diện kiến Giáo Hoàng: bà kể sát khí La Sát Thần đang ăn dần tâm trí.
//   2. Một trong hai cách (user chốt giữ cả hai):
//      - Cảm hóa: hảo cảm của bà tới 100 thì ở bên bà, hút dần La Sát chi khí vào người mình; không đánh, không cần cây.
//        Cái giá (đề xuất): một năm, thương thế nặng, mất vài năm thọ.
//      - Đánh: đốt Hóa Sát Thảo (cỏ mới, không có trong nguyên tác, user đặt: mọc quanh Băng Hỏa Lưỡng Nghi Nhãn ở Lạc Nhật Sâm Lâm)
//        trấn sát khí, vào thức hải của bà đánh La Sát thần niệm. Một mình, không chết; thua thì thần niệm nuốt hẳn tâm trí bà. Chỉ một lần.
// - Thành công: bà tỉnh, hảo cảm 100. Võ Hồn Đế Quốc vẫn lập, Lam Điện vẫn bị diệt (user chốt).
//   Song Thần Chi Chiến (1019 tới 1019,5): Đường Tam mang Hải Thần tới thì người chơi đứng về phía bà ở Gia Lăng Quan, đánh Đường Tam
//   (cùng Đường Hạo, Tiểu Vũ nếu ở đó). Thua là chết. Thắng: Đường Tam tử trận, Bỉ Bỉ Đông sống, Võ Hồn Đế Quốc còn.
//   Người chơi không có mặt thì Song Thần như truyện.
import { humanFoes, npcUnit, startBattle } from './battle.ts';
import type { BattleEnd } from './battle-types.ts';
import { passTime } from './cultivation.ts';
import { deQuoc } from './bien_co.ts';
import { chienDoi, doiUnits } from './hoc_vien.ts';
import { kill, meet } from './npc.ts';
import { addLog, PlayerError, type Ctx, type NpcState, type RunState } from './state.ts';
import { giuVai, theoTruyen, vang } from './truyen.ts';
import { thanLuc } from './hai_than.ts';
import { bangHoaInfo, HAI_TIME } from './tien_thao.ts';

// Chuỗi tĩnh: truyen.ts nạp vòng với tệp này.
const BBD = 'nv.bi_bi_dong', TNT = 'nv.thien_nhan_tuyet', DT = 'nv.duong_tam', DH = 'nv.duong_hao', TV = 'nv.tieu_vu';
const VHT = 'kinh2', GIA_LANG = 'quan26', F_VHD = 'f.tong15';
/** Vật trấn sát khí La Sát: Hóa Sát Thảo (không có trong nguyên tác). */
export const TRAN_SAT = 'hs_hoa_sat_thao';
/** Cảm hóa: thời gian, thương thế, thọ mất (đề xuất). */
export const CAM_HOA_TIME = 1, CAM_HOA_THUONG = 50, CAM_HOA_THO = 5;
/** Phải giúp xong trước năm này. */
export const LA_SAT_HAN = 1016;
/** Khung Song Thần Chi Chiến (truyện: 1019 tới 1019,5). */
export const SONG_THAN_KHUNG: [number, number] = [1019, 1019.5];
export const NGHE_TIME = 1 / 12;
/** Cấp của La Sát thần niệm trong thức hải (đề xuất; đo: xem docs). */
export const THAN_NIEM = 70;

const coMat = (run: RunState, id: string, place: string): NpcState | undefined => {
  const n = run.npcs[id];
  return n?.alive && !vang(n) && !n.an && n.place === place ? n : undefined;
};

// ---------- Cứu Bỉ Bỉ Đông ----------

export type LaSatViec = 'nghe' | 'cam_hoa' | 'vao';
export interface LaSatViecInfo { viec: LaSatViec; block?: string }
/** Việc làm được với Giáo Hoàng ở Võ Hồn Thành: diện kiến; sau đó cảm hóa hoặc vào thức hải. */
export function laSatInfo(run: RunState): LaSatViecInfo[] {
  const t = run.truyen;
  if (!t || run.place !== VHT || run.tong?.fac !== F_VHD || run.year >= LA_SAT_HAN || (t.laSat && t.laSat !== 'nghe')) return [];
  const bbd = coMat(run, BBD, VHT);
  if (!bbd) return [];
  const busy = run.dead ? 'Kiếp này đã hết.' : run.battle || run.active ? 'Đang có việc dở.' : undefined;
  if (!t.laSat) return [{ viec: 'nghe', ...(busy && { block: busy }) }];
  const cam = busy ?? (bbd.affinity >= 100 ? undefined : `Hảo cảm của bà mới ${Math.floor(bbd.affinity)}; phải tới 100 bà mới mở lòng cho ngươi hút La Sát chi khí.`);
  const vao = busy ?? (run.player.bag[TRAN_SAT] > 0 ? undefined : 'Cần Hóa Sát Thảo (mọc quanh Băng Hỏa Lưỡng Nghi Nhãn) để trấn sát khí.');
  return [{ viec: 'cam_hoa', ...(cam && { block: cam }) }, { viec: 'vao', ...(vao && { block: vao }) }];
}
export function laSat(ctx: Ctx, viec: LaSatViec): void {
  const { run, world } = ctx, info = laSatInfo(run).find((x) => x.viec === viec), t = run.truyen!;
  if (!info) throw new PlayerError('Không có chuyện ấy ở đây.');
  if (info.block) throw new PlayerError(info.block);
  const bbd = run.npcs[BBD];
  if (viec === 'cam_hoa') {
    passTime(ctx, CAM_HOA_TIME);
    if (run.dead) return;
    const p = run.player;
    p.injury = Math.min(99, Math.max(p.injury, CAM_HOA_THUONG));
    p.lifeBonus -= CAM_HOA_THO;
    t.laSat = 'cuu';
    bbd.ket = true;
    ctx.outcome = { title: 'Giáo Hoàng', choice: 'Cảm hóa', result: 'success', items: [], changes: [`Thương thế ${CAM_HOA_THUONG}`, `Thọ −${CAM_HOA_THO} năm`], text: [
      'Suốt một năm ngươi ở bên bà. Mỗi lần sát khí trong mắt bà dâng lên, ngươi nắm tay bà, dẫn La Sát chi khí chảy sang người mình rồi chịu đựng nó.',
      'Tới một đêm, Bỉ Bỉ Đông tựa vào vai ngươi mà ngủ yên. Khi tỉnh dậy, ánh đỏ trong mắt bà đã nhạt hẳn.',
    ] };
    addLog(ctx, 'Cảm hóa Bỉ Bỉ Đông, hút La Sát chi khí khỏi tâm trí bà.', 'mark');
    return;
  }
  if (viec === 'nghe') {
    passTime(ctx, NGHE_TIME);
    if (run.dead) return;
    t.laSat = 'nghe';
    meet(ctx, BBD);
    ctx.outcome = { title: 'Giáo Hoàng', choice: 'Diện kiến', result: 'success', changes: [], items: [], text: [
      'Trong Giáo Hoàng điện chỉ còn hai người. Bỉ Bỉ Đông im rất lâu rồi kể: từ ngày nhận khảo hạch của La Sát Thần, sát khí cứ ăn dần tâm trí bà; có lúc bà không biết ý nghĩ nào là của mình.',
      'Có hai đường. Một là có người bà tin trọn vẹn ở bên, hút dần La Sát chi khí sang người mình. Hai là đốt Hóa Sát Thảo, thứ cỏ mọc quanh Băng Hỏa Lưỡng Nghi Nhãn, trấn sát khí rồi vào thức hải của bà đánh La Sát thần niệm, chỉ được một lần.',
      `Phải xong trước năm ${LA_SAT_HAN}.`,
    ] };
    addLog(ctx, 'Giáo Hoàng Bỉ Bỉ Đông kể chuyện La Sát Thần.', 'mark');
    return;
  }
  run.player.bag[TRAN_SAT]--;
  // La Sát thần niệm: phần ý chí La Sát đang bám vào thức hải, không phải toàn bộ sức của bà (đề xuất: ngang cấp THAN_NIEM).
  const [realm, stage] = [Math.floor((THAN_NIEM - 1) / 10) + 1, (THAN_NIEM - 1) % 10];
  const foes = humanFoes(ctx, { realm, stage: () => stage, k: 1, n: 1, place: world.place(run.place), name: 'La Sát thần niệm' });
  meet(ctx, bbd.id);
  addLog(ctx, 'Đốt Hóa Sát Thảo, vào thức hải của Giáo Hoàng đánh La Sát thần niệm.', 'mark');
  startBattle(ctx, { cause: { by: 'la_sat' }, foes, lethal: false, noFlee: true });
}

// ---------- Hóa Sát Thảo ----------

/** Hái Hóa Sát Thảo quanh Băng Hỏa Lưỡng Nghi Nhãn: vào được mắt suối (như hái tiên thảo), mỗi năm một lần, chịu độc hoa vòng ngoài. */
export function hoaSatInfo(run: RunState): { doc: number; block?: string } | undefined {
  const bh = bangHoaInfo(run);
  if (!bh) return undefined;
  const block = bh.block && !bh.block.startsWith('Mắt suối không còn') ? bh.block
    : run.flags.hoa_sat === Math.floor(run.year) ? 'Năm nay đã hái, cỏ chưa mọc lại.' : undefined;
  return { doc: bh.doc, ...(block && { block }) };
}
export function haiHoaSat(ctx: Ctx): void {
  const { run } = ctx, info = hoaSatInfo(run);
  if (!info) throw new PlayerError('Hóa Sát Thảo chỉ mọc quanh Băng Hỏa Lưỡng Nghi Nhãn.');
  if (info.block) throw new PlayerError(info.block);
  passTime(ctx, HAI_TIME);
  if (run.dead) return;
  run.flags.hoa_sat = Math.floor(run.year);
  run.player.injury = Math.min(99, run.player.injury + info.doc);
  run.player.bag[TRAN_SAT] = (run.player.bag[TRAN_SAT] ?? 0) + 1;
  ctx.outcome = { title: 'Hóa Sát Thảo', choice: 'Hái', result: 'success', items: [[TRAN_SAT, 1]], changes: info.doc ? [`Thương thế +${info.doc}`] : [],
    text: ['Ngươi cắt một nắm Hóa Sát Thảo mọc sát vòng hoa độc. Lá xám đen, cầm lâu thấy lòng lặng đi.'] };
}
/** Đóng trận trong thức hải (gọi từ settle trong battle.ts). */
export function laSatSettle(ctx: Ctx, end: BattleEnd): void {
  const { run } = ctx, t = run.truyen!, bbd = run.npcs[BBD], out = ctx.outcome!;
  if (end === 'thang') {
    t.laSat = 'cuu';
    if (bbd) Object.assign(bbd, { affinity: 100, ket: true });
    out.text.push('La Sát thần niệm vỡ tan. Bỉ Bỉ Đông mở mắt, ánh đỏ trong mắt đã nhạt; lần đầu sau nhiều năm bà nhìn ngươi như nhìn một người.');
    addLog(ctx, 'Giúp Bỉ Bỉ Đông đẩy La Sát thần niệm ra khỏi thức hải.', 'mark');
    return;
  }
  t.laSat = 'nuot';
  out.text.push('Ngươi bị đẩy văng khỏi thức hải. Khi Bỉ Bỉ Đông mở mắt, trong đó chỉ còn sát khí.');
  addLog(ctx, 'Thất bại trong thức hải: La Sát thần niệm nuốt hẳn tâm trí Bỉ Bỉ Đông.', 'bad');
}

// ---------- Song Thần: đứng về phía Giáo Hoàng ----------

export interface HoGiaInfo { dich: NpcState[]; block?: string }
/** Đã cứu Bỉ Bỉ Đông, Đường Tam mang Hải Thần tới Gia Lăng Quan trong khung Song Thần. */
export function hoGiaInfo(run: RunState): HoGiaInfo | undefined {
  const t = run.truyen;
  if (!t || t.laSat !== 'cuu' || t.hoGia || run.place !== GIA_LANG || run.year < SONG_THAN_KHUNG[0] || run.year >= SONG_THAN_KHUNG[1] || !deQuoc(run)) return undefined;
  const bbd = run.npcs[BBD], dt = run.npcs[DT];
  if (!bbd?.alive || !giuVai(run, 'giao_hoang').includes(BBD) || !giuVai(run, 'hai_than').includes(DT) || !theoTruyen(run, DT)) return undefined;
  const dich = [dt, ...[DH, TV].map((id) => coMat(run, id, GIA_LANG)).filter((n): n is NpcState => !!n)];
  const block = run.dead ? 'Kiếp này đã hết.' : run.battle || run.active ? 'Đang có việc dở.' : undefined;
  return { dich, ...(block && { block }) };
}
export function hoGia(ctx: Ctx): void {
  const { run, world } = ctx, info = hoGiaInfo(run);
  if (!info) throw new PlayerError('Không có trận ấy ở đây.');
  if (info.block) throw new PlayerError(info.block);
  const foes = info.dich.map((n, i) => {
    const u = { ...npcUnit(run, n, world), key: `d${i + 1}` };
    return n.id === DT ? thanLuc(u) : u; // Đường Tam mang thần lực Hải Thần
  });
  const ban = [BBD, TNT].map((id) => coMat(run, id, GIA_LANG) ?? (id === BBD ? run.npcs[BBD] : undefined)).filter((n): n is NpcState => !!n)
    .map((n, i) => thanLuc({ ...npcUnit(run, n, world), key: `t${i + 1}`, side: 'ta' as const })); // La Sát Thần, Thiên Sứ Thần
  const doi = run.doi?.length ? doiUnits(ctx, chienDoi(run)) : [];
  for (const n of info.dich) meet(ctx, n.id);
  addLog(ctx, 'Song Thần Chi Chiến: đứng về phía Giáo Hoàng Bỉ Bỉ Đông, đối đầu Đường Tam trên bầu trời Gia Lăng Quan.', 'mark');
  startBattle(ctx, { cause: { by: 'ho_gia' }, foes, allies: [...ban, ...doi], noFlee: true, chet: true });
}
/** Đóng trận (gọi từ settle trong battle.ts). Thua thì trận chết người đã lo (lethal); Song Thần sau đó như truyện. */
export function hoGiaSettle(ctx: Ctx, end: BattleEnd): void {
  const { run } = ctx, t = run.truyen!, out = ctx.outcome!;
  t.hoGia = end === 'thang' ? 'thang' : 'thua';
  if (end !== 'thang' || run.dead) return;
  const dt = run.npcs[DT];
  if (dt?.alive) kill(ctx, dt, run.year, 'tử trận ở Gia Lăng Quan trong Song Thần Chi Chiến');
  out.text.push('Hải Thần chi quang tắt trên bầu trời Gia Lăng Quan. Bỉ Bỉ Đông đứng cạnh ngươi, sát khí đã không còn trong mắt.');
  addLog(ctx, `Tin lớn: Song Thần Chi Chiến ở Gia Lăng Quan: ${run.player.name} đứng về phía Giáo Hoàng Bỉ Bỉ Đông; Đường Tam tử trận, Võ Hồn Đế Quốc đứng vững.`, 'mark');
}
