// Săn hồn thú theo lệnh gõ chữ (user 2026-12-07): "Đi săn hồn thú B cùng C, D", "Nhờ thầy A giúp săn hồn thú B".
// Lần theo đúng một loài, đem người đi cùng vào trận; nhờ người lớn dẫn săn (thầy học viện, trưởng lão tông, Giáo Hoàng)
// với niên hạn, hướng tự chọn khi lệnh không nói. Lệnh lo việc đi tới nơi (lenh.ts); ở đây chỉ làm tại chỗ.
import { huntBlock, npcUnit, startHunt } from './battle.ts';
import type { Unit } from './battle-types.ts';
import { atPeak, passTime } from './cultivation.ts';
import { deTuSan, deTuSanInfo } from './de_tu.ts';
import { huntYears } from './game.ts';
import { chienDoi, doiUnits, hocVienAt, hoSan, hoSanTen, thayCap, thaySanInfo } from './hoc_vien.ts';
import { fitCap, gioiHan, namLoai, vungOf } from './hon_su.ts';
import { addLog, PlayerError, type Ctx, type RunState } from './state.ts';
import { addAffinity } from './npc.ts';
import { voHon } from './thuc_tinh.ts';
import { hoSanInfo, nhoHoSan } from './tong_hs.ts';
import { cungPhungSan } from './ky_tuc.ts';
import type { World } from './world.ts';
import { HON_THU } from '../data/hon_su/hon_thu.ts';
import type { HonThuDef, Huong } from '../data/hon_su/kieu.ts';

/** Lần theo một loài đã chọn mất gấp ngần này thời gian săn thường. */
export const SAN_LOAI_K = 2;

export const loaiThu = (id: string): HonThuDef | undefined => HON_THU.find((t) => t.id === id);

/** Hảo cảm (user 2026-12-07: nhờ dẫn săn hay đi săn cùng đều tăng hảo cảm, không có trần mỗi năm). Đề xuất, đo lại bằng bot. */
export const CUNG_HAO_CAM = 5, DAN_HAO_CAM = 4;
/** Cộng hảo cảm cho những NPC này (bạn học máy tạo không có hảo cảm thì bỏ qua), ghi nhật ký. */
function thanThem(ctx: Ctx, ids: readonly (string | undefined)[], amount: number, source: string): void {
  const { run } = ctx, doi = run.doi ?? [];
  for (const id of new Set(ids)) {
    if (!id) continue;
    const n = run.npcs[id] ?? run.npcs[doi.find((x) => x.id === id)?.nv ?? ''];
    if (!n?.alive) continue;
    // Không trần mỗi năm (user chốt); hảo cảm vẫn tối đa 100, nên ghi đúng phần thật sự tăng.
    const truoc = n.affinity;
    addAffinity(run, n, amount, source, Infinity, 1);
    const got = n.affinity - truoc;
    if (got) addLog(ctx, `${n.name}: hảo cảm +${got} (${source === 'san_cung' ? 'đi săn cùng' : 'dẫn ngươi đi săn'}).`);
  }
}

/** Người đi săn cùng: bạn trong chiến đội (luôn đi theo), hoặc người quen còn sống. Lệnh lo việc tìm tới họ trước. */
export function dongHanh(ctx: Ctx, ids: readonly string[]): Unit[] {
  const { run, world } = ctx, doi = chienDoi(run).filter((x) => !x.ta), out: Unit[] = [];
  for (const id of new Set(ids)) {
    const ban = doi.find((x) => x.id === id || x.nv === id);
    if (ban) { out.push(...doiUnits(ctx, [ban])); continue; }
    const n = run.npcs[id];
    if (!n?.alive || n.an) throw new PlayerError(`${n?.name ?? 'Người này'} không rõ tung tích.`);
    if (!n.known) throw new PlayerError(`Chưa quen ${n.name}, người ta không đi săn cùng.`);
    out.push(npcUnit(run, n, world));
  }
  return out;
}

/** Săn ở chỗ đang đứng: lần theo loài (nếu có), có người đi cùng. Tới bình cảnh thì tìm con vừa vòng kế (nếu loài ấy có con vừa). */
export function sanLenh(ctx: Ctx, loaiId: string | undefined, cung: readonly string[]): void {
  const { run, world } = ctx, why = huntBlock(run, world);
  if (why) throw new PlayerError(why);
  const loai = loaiId ? loaiThu(loaiId) : undefined;
  if (loaiId && !loai) throw new PlayerError('Không biết loài hồn thú này.');
  const here = world.place(run.place), v = vungOf(here, world)!;
  const fit = atPeak(run) ? fitCap(run) : undefined;
  const cap = fit && (!loai || namLoai(v, here.danger, loai, fit)) ? fit : undefined;
  if (loai && !namLoai(v, here.danger, loai, cap)) throw new PlayerError(`Ở ${here.name} không có ${loai.ten}.`);
  const allies = dongHanh(ctx, cung);
  passTime(ctx, huntYears(run.player.realm) * (loai ? SAN_LOAI_K : 1));
  if (run.dead) return;
  startHunt(ctx, cap, { ...(loai && { loai }), allies });
  thanThem(ctx, cung, CUNG_HAO_CAM, 'san_cung');
  // Vào trận rồi: người quen rủ đi cùng ai về nhà nấy.
  delete run.diCung;
}

/** Người quen rủ đi cùng còn đang đi theo (rủ chưa quá nửa năm). */
export const DI_CUNG_HAN = 0.5;
export const dangDiCung = (run: RunState): string[] => (run.diCung && run.year - run.diCung.nam < DI_CUNG_HAN ? run.diCung.ids : []);
export function ghiDiCung(ctx: Ctx, ids: readonly string[]): void {
  ctx.run.diCung = { ids: [...new Set(ids)], nam: ctx.run.year };
}

// ---------- Nhờ người lớn dẫn săn ----------

/** cung_phung: Thánh Tử Võ Hồn Điện điều động cung phụng (ky_tuc.ts), ở đâu cũng được. */
export type NguoiDan = 'thay' | 'truong_lao' | 'giao_hoang' | 'cung_phung';
export const TEN_DAN: Record<NguoiDan, string> = { thay: 'thầy học viện', truong_lao: 'trưởng lão tông môn', giao_hoang: 'Giáo Hoàng', cung_phung: 'cung phụng Võ Hồn Điện' };

/** Chỗ phải tới để nhờ được người này; không nhờ được thì lý do. thayId: thầy cụ thể (người của học viện đang học). */
export function noiNhoSan(run: RunState, world: World, ai: NguoiDan, thayId?: string): { place?: string; block?: string } {
  if (ai === 'thay') {
    if (!run.hv) return { block: 'Ngươi không theo học ở học viện nào, không có thầy dẫn săn.' };
    const d = hocVienAt(world, run.hv.place), n = thayId ? run.npcs[thayId] : undefined;
    if (n && (n.faction !== d?.fac.id || !n.alive)) return { block: `${n.name} không phải thầy ở ${d?.fac.name ?? 'học viện của ngươi'}.` };
    return { place: run.hv.place };
  }
  if (ai === 'cung_phung') return cungPhungSan(run) ? { place: run.place } : { block: 'Chỉ Thánh Tử Võ Hồn Điện mới điều động được cung phụng.' };
  if (ai === 'truong_lao') {
    const fac = run.tong && (world.def.factions ?? []).find((f) => f.id === run.tong!.fac);
    if (!fac) return { block: 'Ngươi chưa gia nhập tông môn nào, không có trưởng lão hộ săn.' };
    if (hoSanInfo(run, world)) return { place: run.place };
    return { place: fac.seat };
  }
  const info = deTuSanInfo({ ...run, place: run.npcs['nv.bi_bi_dong']?.place ?? run.place });
  if (!info) return { block: 'Ngươi không phải đệ tử Giáo Hoàng.' };
  return { place: run.npcs['nv.bi_bi_dong']!.place };
}

/** Niên hạn, hướng tự chọn: cao nhất mà vẫn an toàn cho vòng kế (trong sức người dẫn); hướng hợp võ hồn trước. */
export function macDinhSan(run: RunState, loai: HonThuDef, cap: number, nam?: number, huong?: Huong): { nam: number; huong: Huong } {
  const k = (run.player.hs?.rings.length ?? 0) + 1, hi = Math.min(loai.nam[1], cap);
  const n = nam ?? Math.max(loai.nam[0], Math.min(hi, gioiHan(run.player, k)));
  const hop = voHon(run.player.hs?.vh ?? '')?.hop ?? [];
  const h = huong && loai.huong.includes(huong) ? huong : loai.huong.find((x) => hop.includes(x)) ?? loai.huong[0];
  return { nam: n, huong: h };
}

/** Nhờ người lớn dẫn đi săn đúng loài ở chỗ đang đứng (lệnh đã đưa tới nơi). */
export function nhoSan(ctx: Ctx, ai: NguoiDan, loaiId: string, nam?: number, huong?: Huong, thayId?: string): void {
  const { run, world } = ctx;
  // Thánh Tử điều động cung phụng: vị được gọi đích danh, không thì vị mạnh nhất còn đi được.
  const cungPhung = () => {
    const info = cungPhungSan(run);
    if (!info) throw new PlayerError('Chỉ Thánh Tử Võ Hồn Điện mới điều động được cung phụng.');
    if (info.block) throw new PlayerError(info.block);
    const c = thayId ? info.ds.find((x) => x.id === thayId) : [...info.ds].sort((a, b) => b.realm - a.realm)[0];
    if (!c) throw new PlayerError(thayId ? `${run.npcs[thayId]?.name ?? 'Người này'} không phải cung phụng Võ Hồn Điện.` : 'Không còn cung phụng nào điều động được.');
    return c;
  };
  // Hồn thú có tên ('ten:<mã>', như Thái Thản Tuyết Ma Vương 19 vạn năm): chỉ cung phụng tìm tới được đúng con ấy.
  if (loaiId.startsWith('ten:')) {
    if (ai !== 'cung_phung') throw new PlayerError('Chỉ cung phụng Võ Hồn Điện mới tìm tới được hồn thú có tên.');
    const c = cungPhung();
    hoSanTen(ctx, { ten: c.ten, realm: c.realm }, c.cap, loaiId.slice(4));
    thanThem(ctx, [c.id], DAN_HAO_CAM, 'dan_san');
    return;
  }
  const loai = loaiThu(loaiId);
  if (!loai) throw new PlayerError('Không biết loài hồn thú này.');
  if (ai === 'cung_phung') {
    const c = cungPhung();
    const list = HON_THU.filter((t) => t.chac && t.nam[0] <= c.cap);
    if (!list.some((t) => t.id === loai.id)) throw new PlayerError(`${c.ten} không đưa đi săn ${loai.ten} được (quá sức).`);
    const m = macDinhSan(run, loai, c.cap, nam, huong);
    hoSan(ctx, { ten: c.ten, realm: c.realm }, c.cap, list, loai.id, m.nam, m.huong);
    thanThem(ctx, [c.id], DAN_HAO_CAM, 'dan_san');
    return;
  }
  if (ai === 'thay') {
    const info = thaySanInfo(run, world);
    if (!info) throw new PlayerError('Phải ở học viện mới nhờ thầy được.');
    if (info.block) throw new PlayerError(info.block);
    // Nhờ đích danh một thầy của trường: sức dẫn săn theo cảnh giới người ấy.
    const n = thayId ? run.npcs[thayId] : undefined;
    const thay = n ? { ten: n.name, realm: n.realm + n.stage / 10 } : info.thay!, cap = n ? thayCap(thay.realm) : info.cap;
    const list = n ? HON_THU.filter((t) => t.chac && t.nam[0] <= cap) : info.loai;
    if (!list.some((t) => t.id === loai.id)) throw new PlayerError(`${thay.ten} không đưa đi săn ${loai.ten} được (quá sức).`);
    const m = macDinhSan(run, loai, cap, nam, huong);
    hoSan(ctx, thay, cap, list, loai.id, m.nam, m.huong);
    // Thầy được nhờ đích danh, hoặc thầy giỏi nhất trường (như thayOf); thầy mời ngoài thì không có người cụ thể.
    const d = hocVienAt(world, run.hv!.place);
    const gioi = Object.values(run.npcs).filter((x) => x.alive && x.faction === d?.fac.id && x.realm >= 2).sort((a, b) => b.realm - a.realm || b.stage - a.stage)[0];
    thanThem(ctx, [n?.id ?? (gioi?.name === thay.ten ? gioi.id : undefined)], DAN_HAO_CAM, 'dan_san');
    return;
  }
  const info = ai === 'truong_lao' ? hoSanInfo(run, world) : deTuSanInfo(run);
  if (!info) throw new PlayerError(ai === 'truong_lao' ? 'Phải ở tông của mình mới nhờ được.' : 'Phải ở cùng chỗ với Giáo Hoàng mới nhờ được.');
  if (info.block) throw new PlayerError(info.block);
  if (!info.loai.some((t) => t.id === loai.id)) throw new PlayerError(`${info.thay.ten} không đưa đi săn ${loai.ten} được (quá sức).`);
  const m = macDinhSan(run, loai, info.cap, nam, huong);
  if (ai === 'truong_lao') {
    nhoHoSan(ctx, loai.id, m.nam, m.huong);
    // Trưởng lão nhờ đích danh (người cùng tông) thì người ấy thân thêm; gọi chung "trưởng lão" thì không có ai cụ thể.
    if (thayId) thanThem(ctx, [thayId], DAN_HAO_CAM, 'dan_san');
  } else {
    deTuSan(ctx, loai.id, m.nam, m.huong);
    thanThem(ctx, ['nv.bi_bi_dong'], DAN_HAO_CAM, 'dan_san');
  }
}
