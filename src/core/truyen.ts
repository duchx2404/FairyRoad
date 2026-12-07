// Tuyến truyện Đấu La 1 ở thế giới hồn sư.
// H6a: nhân vật sống theo bảng, mốc lớn lan tin, có mặt thì tận mắt chứng kiến, giấu thân phận.
// H6b: vai (Thất Quái, Giáo Hoàng, truyền thừa Hải Thần) và người thay; nhân vật truyện vào chiến đội người chơi thì
//      đi theo người chơi, thoát truyện (user chốt 2026-12-06); kết giao ngoài học viện qua cơ duyên (cùng đánh hồn thú, giải độc).
// Dữ liệu: src/data/hon_su/dau_la_1.ts. Thiết kế: mod/dau_la/TONG_HOP.md mục 2–4, docs/THE_GIOI_HON_SU.md mục 0.6.
import { addAffinity, addNpc, kill, meet } from './npc.ts';
import { keyed } from './rng.ts';
import { addLog, age, hsPos, PlayerError, type Ctx, type NpcState, type Player, type RunState, type TruyenState } from './state.ts';
import { travelYears, type World } from './world.ts';
import { MOC, NHAN_VAT, VAI, type GiauDef, type MocDef, type NhanVatDef, type NoiTheoNam, type VaiDef } from '../data/hon_su/dau_la_1.ts';
import { HS_PHAM, HS_PHAM_TOP } from '../data/hon_su/hang.ts';
import { VO_HON_DU } from '../data/hon_su/tong_hop.ts';
import { HINH_HS } from '../data/art_hon_su.ts';
import { hsLevel, REALMS } from '../data/realms.ts';
import { capTruyen, tienThaoTick } from './tien_thao.ts';
import { songTuCap } from './dao_lu.ts';
import { hoaHinhTick, loTraoGiaiTa } from './hoa_hinh.ts';
import { bienCoTick, LAM_DIEN, SAT_LUC_DO } from './bien_co.ts';
import { khaoTick } from './hai_than.ts';

export const nvId = (id: string): string => `nv.${id}`;
/** Thánh Hồn Thôn: bản đồ có nơi này mới chạy tuyến truyện (bản đồ thử nghiệm thì không). */
export const TRUYEN_GOC = 'thon20';
export const NV = new Map(NHAN_VAT.map((d) => [d.id, d]));
/** Nhân vật truyện ứng với một NPC. */
export const nvOf = (n: NpcState): NhanVatDef | undefined => (n.truyen ? NV.get(n.truyen) : undefined);

/** Giá trị của mốc cuối cùng đã tới; trước mốc đầu thì lấy mốc đầu. */
function doan<T>(list: readonly [number, T][], year: number): T {
  let v = list[0][1];
  for (const [y, x] of list) if (y <= year) v = x;
  return v;
}

/** Cấp hồn lực theo năm: nội suy thẳng giữa hai mốc; chưa đủ 6 tuổi (chưa thức tỉnh) là 0. */
export function capAt(d: NhanVatDef, year: number): number {
  if (year - (1000 - d.tuoi) < 6) return 0;
  const c = d.cap;
  if (year <= c[0][0]) return c[0][1];
  for (let i = 1; i < c.length; i++) {
    if (year < c[i][0]) {
      const [y0, v0] = c[i - 1], [y1, v1] = c[i];
      return v0 + ((v1 - v0) * (year - y0)) / (y1 - y0);
    }
  }
  return c[c.length - 1][1];
}
const realmThat = (d: NhanVatDef, year: number): number => hsPos(Math.floor(capAt(d, year))).realm;

const noiTu = (o: string): { place?: string; an?: string } => (o.startsWith('~') ? { an: o.slice(1) } : { place: o });
/** Nơi ở theo lịch riêng: [mã nơi, lời kể khi ẩn]. */
/** Lịch nơi ở đã chèn các chặng đi bộ (diBo): dựng một lần từ bản đồ ở truyenSync. Chưa dựng thì dùng bảng gốc. */
const LICH = new Map<string, NoiTheoNam>();
let lichCua: World | undefined;
function dungLich(world: World): void {
  if (lichCua === world) return;
  lichCua = world;
  LICH.clear();
  for (const d of NHAN_VAT) {
    if (!d.diBo?.length) continue;
    const o: NoiTheoNam = [];
    for (let i = 0; i < d.o.length; i++) {
      const [y, toi] = d.o[i], tu = d.o[i - 1]?.[1];
      // Tới nơi đúng năm y; từng chặng giữa đường có mặt lúc y trừ thời gian đi bộ (cảnh giới 0) phần đường còn lại.
      const r = i && d.diBo.includes(y) && tu && !tu.startsWith('~') && !toi.startsWith('~') ? world.route(tu, toi, 0, () => true) : undefined;
      if (r) {
        let con = r.len;
        for (let k = 1; k < r.path.length - 1; k++) {
          con -= world.next(r.path[k - 1]).find((x) => x.id === r.path[k])!.road.len;
          o.push([y - travelYears(con, 0), r.path[k]]);
        }
      }
      o.push(d.o[i]);
    }
    LICH.set(d.id, o);
  }
}
const lichOf = (d: NhanVatDef): NoiTheoNam => LICH.get(d.id) ?? d.o;
export const noiAt = (d: NhanVatDef, year: number): { place?: string; an?: string } => noiTu(doan(lichOf(d), year));
/** Người truyện ấy có tới / đi ngang chỗ đang đứng trong `han` năm tới không (theo lịch truyện): năm có mặt ở đây. Đang ở đây thì năm nay. */
export function seQua(run: RunState, id: string, han: number): number | undefined {
  const n = run.npcs[id], d = n && nvOf(n);
  if (!n?.alive || !d || !theoTruyen(run, id)) return undefined;
  if (n.place === run.place && !n.an) return run.year;
  return lichOf(d).find(([y, p]) => y > run.year && y <= run.year + han && p === run.place)?.[0];
}

export const tenAt = (d: NhanVatDef, year: number): string => (d.ten2 && year >= d.ten2[0] ? d.ten2[1] : d.ten);
/** Thân phận còn giấu ở năm ấy. */
export const giauAt = (d: NhanVatDef, year: number): GiauDef | undefined => (d.giau && year < d.giau.den ? d.giau : undefined);

/** Bảng ghi "?" võ hồn: gieo một võ hồn vô danh, phẩm hợp cấp cao nhất của người ấy; không lấy võ hồn đã có chủ trong truyện. */
const CO_CHU = new Set(NHAN_VAT.flatMap((d) => [d.vh, d.vh2]).filter(Boolean));
export function vhOf(seed: string, d: NhanVatDef): string {
  if (d.vh) return d.vh;
  // Phẩm theo cấp cao nhất: phàm nhân, hồn sư thấp mang võ hồn thường; Phong Hào mang võ hồn cực phẩm, đỉnh cấp.
  const top = Math.max(...d.cap.map(([, v]) => v)), pham = top >= 90 ? 3 : top >= 50 ? 2 : top >= 20 ? 1 : 0;
  const pool = VO_HON_DU.filter((v) => v.pham >= pham && v.pham <= pham + 1 && !v.tt20 && !v.ai && v.nguon !== 'nhan_vat' && !CO_CHU.has(v.id));
  return keyed(seed, 'truyen_vh', d.id).pick(pool)!.id;
}

/** Hình anime của nhân vật truyện theo tuổi (tuổi từ → mã hình trong art_hon_su.ts); chỉ dùng hình đã cắt vào game. */
const HINH_NV: Record<string, [number, string][]> = {
  duong_tam: [[0, 'duong_tam_g1'], [10, 'duong_tam_g2'], [17, 'duong_tam_g3']],
  tieu_vu: [[0, 'tieu_vu_g1'], [10, 'tieu_vu_g2']],
};
/** Tuổi bắt đầu mỗi giai đoạn hình (g1 nhỏ, g2 thiếu niên, g3 trưởng thành), như Đường Tam. */
const GIAI_DOAN: [number, string][] = [[0, 'g1'], [10, 'g2'], [17, 'g3']];
/** Các mẫu hình anime người chơi chọn được theo giới (đã cắt vào game): pc_nam1, pc_nam2… */
export const boHinhTa = (gender: string): string[] =>
  [...new Set(Object.keys(HINH_HS).filter((k) => k.startsWith(`pc_${gender}`)).map((k) => k.replace(/_g\d$/, '')))].sort();
/** Hình anime của người chơi lúc này: bộ riêng (p.hinh) hoặc mẫu đã chọn (p.hinhBo) theo tuổi; không có thì vẽ pixel. */
export function hinhTa(p: Pick<Player, 'hinh' | 'hinhBo' | 'born'>, year: number): string | undefined {
  if (p.hinh) return HINH_HS[p.hinh] ? p.hinh : undefined;
  if (!p.hinhBo) return undefined;
  const ds = GIAI_DOAN.map(([t, g]): [number, string] => [t, `${p.hinhBo}_${g}`]).filter(([, id]) => HINH_HS[id]);
  return ds.length ? doan(ds, year - p.born) : undefined;
}
/** Đổi mẫu hình người chơi (chỉ là hình, không đổi gì khác); rỗng = về hình pixel. */
export function doiHinh(ctx: Ctx, bo: string): void {
  const p = ctx.run.player;
  if (bo && !boHinhTa(p.gender).includes(bo)) throw new PlayerError('Không có mẫu hình này.');
  if (bo) p.hinhBo = bo; else delete p.hinhBo;
}
export function hinhNv(n: NpcState, year: number): string | undefined {
  const list = n.truyen ? HINH_NV[n.truyen] : undefined;
  if (!list) return undefined;
  const id = doan(list, year - n.born);
  return HINH_HS[id] ? id : undefined;
}

// ---------- Vai ----------

const dangCo = (v: VaiDef, year: number): boolean => year >= v.tu && (v.den === undefined || year < v.den);
/** Người giữ vai còn sống (vai chưa bắt đầu thì rỗng). */
export const giuVai = (run: RunState, vai: string): string[] => (run.truyen?.vai?.[vai] ?? []).filter((id) => id && run.npcs[id]?.alive);
/** Còn theo tuyến truyện: sống, không ở trong chiến đội người chơi. */
/** Đang đi với người chơi (trong chiến đội, hoặc đạo lữ đi cùng): thoát truyện. */
export const vang = (n: NpcState): boolean => !!(n.theo || n.diCung || n.kyTuc);
export const theoTruyen = (run: RunState, id: string): boolean => !!run.npcs[id]?.alive && !vang(run.npcs[id]);

/** Người chơi đang giữ vai này. */
export const taGiu = (run: RunState, vai: string): boolean => !!run.truyen?.vaiTa?.includes(vai);

function chonThay(run: RunState, v: VaiDef, giu: string[], cu: string): string | undefined {
  const lv = (id: string): number => capAt(NV.get(run.npcs[id].truyen!)!, run.year);
  const ok = (id: string): boolean => theoTruyen(run, id) && !giu.includes(id) && !run.npcs[id].an;
  // Danh sách định sẵn: theo thứ tự ưu tiên, hoặc (gan) người cấp gần người cũ nhất, hòa thì theo thứ tự.
  const goc = v.gan && cu && run.npcs[cu]?.truyen ? lv(cu) : undefined;
  const list = v.thay.map(nvId).filter(ok);
  if (goc === undefined) return list[0];
  return list.map((id, i) => ({ id, i, d: Math.abs(lv(id) - goc) })).sort((a, b) => a.d - b.d || a.i - b.i)[0]?.id;
}

/** Ghế trống (người giữ đã mất hoặc vào chiến đội người chơi) thì người thay lấp; tin mang tên người thay. */
function xetVai(ctx: Ctx, t: TruyenState): void {
  const { run } = ctx;
  t.vai ??= {};
  for (const v of VAI) {
    // Vai người chơi giữ thì đi theo người chơi, không xếp người thay.
    // Vai đã hết khung năm thì giữ nguyên người cuối; nhưng thời gian nhảy một lèo qua trọn khung thì vẫn xếp người một lần (để tin mang đúng tên).
    if (taGiu(run, v.id) || run.year < v.tu || (!dangCo(v, run.year) && t.vai[v.id])) continue;
    const giu = (t.vai[v.id] ??= v.giu.map(nvId));
    for (let i = 0; i < giu.length; i++) {
      if (giu[i] && theoTruyen(run, giu[i])) continue;
      const cu = giu[i], moi = chonThay(run, v, giu, cu);
      giu[i] = moi ?? '';
      if (moi) addLog(ctx, `Tin: ${run.npcs[moi].name} vào ${v.ten}${cu && run.npcs[cu] ? `, thế chỗ ${run.npcs[cu].name}` : ''}.`, 'mark');
    }
  }
}

/** Nơi ở: trong chiến đội thì theo người chơi; đang giữ vai trong khung năm của vai thì theo đường của vai; còn lại theo lịch riêng. */
function noiCua(run: RunState, n: NpcState, d: NhanVatDef, year: number): { place?: string; an?: string } {
  // Trong chiến đội, đi cùng: theo người chơi; ở ký túc xá riêng của Thánh Tử (ky_tuc.ts): ở yên đó.
  if (vang(n)) return { place: n.theo || n.diCung ? run.place : n.kyTuc! };
  // Hồn thú hóa hình đã hiến tế (hoa_hinh.ts): ẩn tới khi hồi sinh; hồi sinh nhờ Đường Tam thì đi theo Đường Tam.
  if (n.hienTe && n.hoiSinh === undefined) return { an: `đã hiến tế cho ${n.hienTe === 'ta' ? run.player.name : run.npcs[nvId(n.hienTe)]?.name ?? 'người khác'}` };
  if (n.hienTe === 'duong_tam') {
    const dt = run.npcs[nvId('duong_tam')];
    return dt?.an ? { an: dt.an } : { place: dt?.place ?? n.place };
  }
  if (n.hienTe) return { place: n.place };
  for (const v of VAI) if (dangCo(v, year) && run.truyen?.vai?.[v.id]?.includes(n.id)) return noiTu(doan(v.o, year));
  const noi = noiAt(d, year);
  // Nơi đã thành phế tích (bien_co.ts) thì không ai tới ở theo lịch truyện nữa.
  if (noi.place && phe(run, noi.place)) return { an: 'nơi định tới đã thành phế tích, không rõ tung tích' };
  return noi;
}
const phe = (run: RunState, place: string): boolean => (place === SAT_LUC_DO && run.flags.sat_luc_huy !== undefined) || (place === LAM_DIEN && run.flags.lam_dien_huy !== undefined);

/** Đặt nơi ở, tên, cấp theo năm. Còn giấu thân phận thì tên, cấp, thế lực là cái người ngoài thấy. */
function dat(run: RunState, n: NpcState, d: NhanVatDef, year: number): void {
  // Cấp theo bảng, trừ phần tiên thảo người ấy mất vì người chơi lấy trước (tien_thao.ts).
  // Đạo lữ song tu với người chơi: cộng thêm cấp theo năm (dao_lu.ts).
  const g = giauAt(d, year), noi = noiCua(run, n, d, year), pos = hsPos(Math.floor(g?.cap ?? Math.min(99, capTruyen(run, d.id, year, capAt(d, year)) + songTuCap(n, year) + (n.capThem ?? 0))));
  n.name = g?.ten ?? tenAt(d, year);
  const fac = g ? g.fac : d.fac;
  if (fac) n.faction = fac;
  else delete n.faction;
  if (g) n.giau = g.la;
  else delete n.giau;
  if (noi.place) {
    n.place = noi.place;
    delete n.an;
  } else n.an = noi.an;
  n.realm = pos.realm;
  n.stage = pos.stage;
}

function tao(run: RunState, d: NhanVatDef): void {
  const noi = noiAt(d, run.began);
  const n = addNpc(run, { id: nvId(d.id), name: d.ten, gender: d.gt, age: d.tuoi, talent: 1, place: noi.place ?? TRUYEN_GOC, at: 1000 });
  n.truyen = d.id;
  n.vh = vhOf(run.seed, d);
  n.home = n.place;
  dat(run, n, d, run.year);
}

/** Năm mất theo vai (Giáo Hoàng tử trận ở Song Thần Chi Chiến nếu Đường Tam mang truyền thừa Hải Thần tới; người chơi giữ vai ấy thì phải tự đánh). */
function matVai(run: RunState, n: NpcState): [number, string] | undefined {
  for (const v of VAI) {
    if (!v.mat || run.year < v.mat[0] || !run.truyen?.vai?.[v.id]?.includes(n.id)) continue;
    if (v.neu && (taGiu(run, v.neu) || !giuVai(run, v.neu).length)) continue;
    return v.mat;
  }
  return undefined;
}

// ---------- Mốc ----------

/** Hết lúc xem được một mốc. */
export const denAt = (m: MocDef): number => m.den ?? m.nam + 0.5;
/** Tin lan ra khi chuyện đã xong (hết lúc xem), trừ khi mốc ghi năm khác. */
export const tinAt = (m: MocDef): number => m.tinNam ?? denAt(m);

/** Còn sống vào năm `at` (thời gian có thể vừa nhảy qua năm người ấy mất). */
const songLuc = (n: NpcState | undefined, at: number): n is NpcState => !!n && (n.alive || (n.died ?? -Infinity) >= at);
/** Người giữ vai còn sống vào năm `at`. */
const giuLuc = (run: RunState, vai: string, at: number): NpcState[] => (run.truyen?.vai?.[vai] ?? []).map((id) => run.npcs[id]).filter((n) => songLuc(n, at));
/** Tên người ngoài biết vào năm `at`. */
const tenLuc = (n: NpcState, at: number): string => {
  const d = nvOf(n);
  return d ? (giauAt(d, at)?.ten ?? tenAt(d, at)) : n.name;
};
/** Tên những người giữ vai vào năm `at`. Người chơi giữ Thất Quái thì Thất Quái là người chơi và chiến đội của người chơi. */
function tenGiu(run: RunState, vai: string, at: number): string[] {
  if (taGiu(run, vai)) return [run.player.name, ...(vai === 'that_quai' ? (run.doi ?? []).map((x) => (x.nv ? tenLuc(run.npcs[x.nv], at) : x.ten)) : [])];
  return giuLuc(run, vai, at).map((n) => tenLuc(n, at));
}
/** Chuyện có xảy ra không (xét vào năm `at`): người cần còn theo truyện, vai có người giữ, Đại tái đúng như truyện nếu mốc đòi. */
function xayRa(run: RunState, m: MocDef, at: number): boolean {
  if (!(m.can ?? []).every((id) => { const n = run.npcs[nvId(id)]; return songLuc(n, at) && !vang(n); })) return false;
  if (!(m.vai ?? []).every((v) => tenGiu(run, v, at).length)) return false;
  if (m.cua && m.vai && (taGiu(run, m.vai[0]) || !run.truyen?.vai?.[m.vai[0]]?.includes(nvId(m.cua)))) return false;
  if (m.thatQuaiGoc && taGiu(run, 'that_quai')) return false;
  if (m.lo && run.npcs[nvId(m.lo)]?.lo === undefined) return false;
  const huy = m.huy ? run.flags[m.huy] : undefined;
  if (typeof huy === 'number' && huy <= at) return false;
  return !(m.slk && run.truyen?.daiTai);
}
const noi = (list: string[]): string => (list.length > 1 ? `${list.slice(0, -1).join(', ')} và ${list[list.length - 1]}` : list.join(''));
/** Điền tên người giữ vai vào năm `at` ({vai}) và tên người chơi ({ta}). */
function dien(run: RunState, s: string, at: number): string {
  return s.replace(/\{(\w+)\}/g, (_, k: string) => (k === 'ta' ? run.player.name : noi(tenGiu(run, k, at))));
}
/** Lời tin của một mốc theo diễn biến thật (Đại tái 1008 có thể khác truyện). */
export function tinOf(run: RunState, m: MocDef, at = tinAt(m)): string | undefined {
  const khac = run.truyen?.daiTai ? m.tinKhac?.[run.truyen.daiTai] : undefined;
  const s = khac ?? m.tin;
  return s && dien(run, s, at);
}

/** Chuyện trong tuyến truyện đã xảy ra tới năm hiện tại mà nhân vật này có dự (để nhân vật biết đời mình khi trò chuyện). */
export function chuyenDaQua(run: RunState, id: string, toiDa = 8): string[] {
  const t = run.truyen;
  if (!t) return [];
  return MOC.filter((m) => m.ai.includes(id) && t.tin.includes(m.id) && xayRa(run, m, tinAt(m)))
    .slice(-toiDa).map((m) => { const s = tinOf(run, m); return s ? `Năm ${Math.floor(tinAt(m))}: ${s}` : ''; }).filter(Boolean);
}

/** Mốc truyện có nhân vật này mà người chơi đã tận mắt xem: tên chuyện. */
export function chuyenDaXem(run: RunState, id: string): string[] {
  const t = run.truyen;
  return t ? MOC.filter((m) => m.ai.includes(id) && t.xem.includes(m.id)).map((m) => `${m.ten} (năm ${Math.floor(m.nam)}).`) : [];
}

/** Lúc tải bản lưu: đặt lại cấp, tên, nơi ở của nhân vật truyện còn sống theo năm hiện tại, để sửa bảng truyện (như cấp Tiểu Vũ)
 *  hiện ngay, không phải chờ thời gian trôi (user 2026-12-07). Chỉ dat(): cùng năm thì không đổi gì khác (không chết, không tin). */
export function datLaiTruyen(run: RunState): void {
  if (!run.truyen) return;
  for (const d of NHAN_VAT) {
    const n = run.npcs[nvId(d.id)];
    if (n?.alive) dat(run, n, d, run.year);
  }
}

/** Cả tuyến truyện bắt kịp năm hiện tại. Gọi từ syncWorld của thế giới hồn sư. */
export function truyenSync(ctx: Ctx): void {
  const { run } = ctx;
  dungLich(ctx.world);
  if (!run.truyen) {
    run.truyen = { tin: [], xem: [] };
    for (const d of NHAN_VAT) if (!run.npcs[nvId(d.id)]) tao(run, d);
  }
  const t = run.truyen;
  tienThaoTick(ctx);
  // Đồng đội đã mất thì rời chiến đội; người không còn trong chiến đội thì về tuyến truyện.
  if (run.doi) run.doi = run.doi.filter((x) => !x.nv || run.npcs[x.nv]?.alive);
  const trongDoi = new Set((run.doi ?? []).map((x) => x.nv));
  for (const n of Object.values(run.npcs)) if (n.theo && !trongDoi.has(n.id)) delete n.theo;
  xetVai(ctx, t);
  for (const d of NHAN_VAT) {
    const n = run.npcs[nvId(d.id)];
    if (!n?.alive) continue;
    // Trong chiến đội người chơi thì thoát truyện: không chết theo truyện, không theo vai.
    const mat = vang(n) ? undefined : (matVai(run, n) ?? (d.mat && run.year >= d.mat[0] ? d.mat : undefined));
    if (mat) {
      kill(ctx, n, mat[0], mat[1]);
      continue;
    }
    dat(run, n, d, run.year);
    // Thọ theo cấp thật, không theo cấp giả khi giấu thân phận.
    const tho = n.born + REALMS[realmThat(d, run.year)].life;
    if (run.year >= tho) kill(ctx, n, tho, 'thọ tận');
  }
  xetLo(ctx);
  // Hồn thú hóa hình (sau xetLo: phục kích cần biết đã lộ chưa); Tiểu Vũ có thể vừa hiến tế, hồi sinh thì đặt lại chỗ.
  hoaHinhTick(ctx);
  const tv = run.npcs[nvId('tieu_vu')];
  if (tv?.alive) dat(run, tv, NV.get('tieu_vu')!, run.year);
  // Người chơi trong Thất Quái mà không vô địch Đại tái 1008 thì Hoàng Kim Nhất Đại vô địch.
  if (run.year >= 1009 && taGiu(run, 'that_quai') && !t.slkThang && !t.daiTai) t.daiTai = 'hoang_kim';
  for (const m of MOC) {
    const at = tinAt(m);
    if (run.year < at || t.tin.includes(m.id)) continue;
    t.tin.push(m.id);
    // Người cần cho mốc đã mất hoặc đã theo người chơi, vai không còn ai giữ: chuyện không xảy ra.
    const co = xayRa(run, m, at);
    if (co && m.co) run.flags[m.co] ??= at;
    const s = co ? tinOf(run, m, at) : undefined;
    if (s) addLog(ctx, `Tin lớn: ${s}`, 'mark', at);
  }
  khaoTick(ctx);
  bienCoTick(ctx);
}

/** Chuyện lớn đang diễn ra ở nơi này, ngươi chưa xem. */
export function mocTai(run: RunState, place: string): MocDef[] {
  return MOC.filter((m) => m.xem && m.noi.includes(place) && run.year >= m.nam && run.year < denAt(m) && !run.truyen?.xem.includes(m.id) && xayRa(run, m, run.year));
}

/** Thời gian đứng xem một chuyện lớn: một ngày (user 2026-12-07; năm 360 ngày như the_chat.ts NGAY_NAM). */
export const XEM_TIME = 1 / 360;
/** Thời gian xin nhận truyền thừa Hải Thần (trước dùng chung XEM_TIME, giữ một tháng). */
export const HAI_THAN_TIME = 1 / 12;

/** Kiểm tra trước khi để thời gian trôi; trả mốc. */
export function mocXem(run: RunState, id: string): MocDef {
  const m = mocTai(run, run.place).find((x) => x.id === id);
  if (!m) throw new PlayerError('Chuyện ấy không còn diễn ra ở đây.');
  return m;
}

/** Tận mắt chứng kiến: ghi nhật ký, biết mặt những người dự chuyện đang có mặt. */
export function chungKien(ctx: Ctx, m: MocDef): void {
  const { run } = ctx;
  run.truyen ??= { tin: [], xem: [] };
  run.truyen.xem.push(m.id);
  const ids = m.ai.flatMap((a) => (a.startsWith('@') ? giuVai(run, a.slice(1)) : [nvId(a)]));
  const quen = [...new Set(ids)].map((id) => run.npcs[id]).filter((n): n is NpcState => !!n?.alive && !n.an && !vang(n) && n.place === run.place);
  for (const n of quen) meet(ctx, n.id);
  addLog(ctx, `Tận mắt chứng kiến: ${m.xem}`, 'mark');
  ctx.outcome = { title: 'Tận mắt chứng kiến', choice: '', text: [m.xem], changes: quen.length ? [`Biết mặt: ${quen.map((n) => n.name).join(', ')}`] : [], items: [] };
}

// ---------- Chiến đội, kết giao ----------

/** Đội trong truyện ở Đại tái 1008: Thất Quái (người đang giữ ghế) và Hoàng Kim Nhất Đại của Võ Hồn Điện. */
export function doiTruyen(run: RunState, doi: 'slk' | 'hoang_kim'): NpcState[] {
  // Người chơi gia nhập Thất Quái thì Thất Quái chính là đội người chơi, không gặp nhau ở Đại tái.
  if (doi === 'slk' && taGiu(run, 'that_quai')) return [];
  const ids = doi === 'slk' ? giuVai(run, 'that_quai') : ['ho_liet_na', 'ta_nguyet', 'diem'].map(nvId);
  return ids.filter((id) => theoTruyen(run, id)).map((id) => run.npcs[id]);
}

/** Đang giấu cả sức thật (cấp giả), không chỉ danh tính. */
const giauSuc = (n: NpcState): boolean => !!n.giau && nvOf(n)?.giau?.cap !== undefined;
/** Tuổi tối đa của nhân vật truyện mời vào chiến đội (bằng tuổi dự Đại tái). */
export const TUOI_DOI = 25;
/** Nhân vật truyện đang học ở học viện này (bạn học, mời tùy ý như luật H5). */
export function lopTruyen(run: RunState, place: string): NpcState[] {
  return Object.values(run.npcs).filter((n) => n.truyen && n.alive && !vang(n) && !n.an && !n.giau && n.place === place && n.realm >= 1
    && run.year - n.born >= 6 && run.year - n.born <= TUOI_DOI);
}

/** Lý do chưa mời được một nhân vật truyện; undefined = mời được (còn phải xét chỗ trống trong đội). */
export function moiTruyenBlock(run: RunState, id: string, banHoc: boolean): string | undefined {
  const n = run.npcs[id];
  if (!n?.truyen || !n.alive || n.an || n.place !== run.place) return 'Người này không ở đây.';
  if (n.theo) return 'Đã ở trong chiến đội.';
  if (giauSuc(n)) return 'Người này không để ý tới ngươi.';
  if (run.year - n.born > TUOI_DOI) return `Chiến đội chỉ nhận người từ ${TUOI_DOI} tuổi trở xuống.`;
  if (n.realm < 1) return 'Người này chưa có hồn lực.';
  if (!banHoc && !n.ket) return 'Chưa đủ thân: phải học cùng trường, hoặc có cơ duyên kết giao (cùng đánh hồn thú, giúp giải độc…).';
  return undefined;
}

/** Cơ duyên khi đi săn: nhân vật truyện cùng lứa ở gần đang bị hồn thú vây; cùng đánh thắng thì kết giao. */
export const KET_SAN = 0.2;
/** Khoảng cách tối đa (ô bản đồ, 1 ô = 50 dặm) từ chỗ người ấy đang ở tới bãi săn. */
export const KET_XA = 30;
export function ketSanAi(run: RunState, world: World): NpcState[] {
  const here = world.place(run.place);
  return Object.values(run.npcs).filter((n) => {
    // Người giấu cả sức thật (Đường Hạo làm thợ rèn) không đi săn cùng ai; Tuyết Thanh Hà chỉ giấu danh tính thì vẫn gặp được.
    if (!n.truyen || !n.alive || vang(n) || n.ket || n.an || giauSuc(n) || n.realm < 1) return false;
    const tuoi = run.year - n.born, p = world.place(n.place);
    return tuoi >= 8 && tuoi <= TUOI_DOI && Math.hypot(p.x - here.x, p.y - here.y) <= KET_XA;
  }).sort((a, b) => (a.id < b.id ? -1 : 1));
}
/** Thắng trận cùng đánh: kết giao. */
export function ketSau(ctx: Ctx, id: string, thang: boolean): void {
  const n = ctx.run.npcs[id];
  if (!n?.alive) return;
  meet(ctx, id);
  const out = ctx.outcome;
  if (!thang) {
    out?.text.push(`${n.name} kéo ngươi chạy khỏi vòng vây. Hai người thở dốc nhìn nhau, chưa kịp nói gì đã chia tay.`);
    return;
  }
  n.ket = true;
  const got = addAffinity(ctx.run, n, 15, 'ket', 30, 10);
  out?.text.push(`${n.name} chắp tay cảm ơn. Sau trận này hai người coi nhau là bạn; ngươi mời ${n.gender === 'nu' ? 'nàng' : 'hắn'} vào chiến đội được.`);
  if (got) out?.changes.push(`${n.name}: hảo cảm +${got}`);
  addLog(ctx, `Kết giao với ${n.name}.`, 'good');
}

/** Thời gian giải độc giúp. */
export const GIAI_DOC_TIME = 1 / 12;
const thuocDoc = (g: number): string => (g > 1 ? `hs_giai_doc.${g}` : 'hs_giai_doc');
/** Giải độc giúp người mang độc (Độc Cô Nhạn, Độc Cô Bác): cần Giải Độc Tán đủ dược lực cho cảnh giới thật của người ấy. */
export function giaiDocInfo(run: RunState, id: string): { thuoc?: string; block?: string } | undefined {
  const n = run.npcs[id], d = n && nvOf(n);
  if (!d?.doc || run.flags[`giai_doc:${d.id}`] || !n.alive) return undefined;
  const can = HS_PHAM_TOP.findIndex((top, g) => g > 0 && top >= realmThat(d, run.year));
  const thuoc = [1, 2, 3, 4].filter((g) => g >= can).map(thuocDoc).find((x) => (run.player.bag[x] ?? 0) > 0);
  let block: string | undefined;
  if (run.dead) block = 'Kiếp này đã hết.';
  else if (run.battle || run.active) block = 'Đang có việc dở.';
  else if (n.an || n.place !== run.place) block = 'Người này không ở đây.';
  else if (!n.known) block = 'Chưa quen người này.';
  else if (!thuoc) block = `Cần Giải Độc Tán ${HS_PHAM[can]} trở lên (độc của ${REALMS[realmThat(d, run.year)].n}).`;
  return { ...(thuoc && { thuoc }), ...(block && { block }) };
}
export function giaiDoc(ctx: Ctx, id: string): void {
  const { run } = ctx, info = giaiDocInfo(run, id), n = run.npcs[id], d = n && nvOf(n);
  if (!info || !d) throw new PlayerError('Người này không cần giải độc.');
  if (info.block) throw new PlayerError(info.block);
  run.player.bag[info.thuoc!]--;
  run.flags[`giai_doc:${d.id}`] = run.year;
  n.ket = true;
  meet(ctx, id);
  const got = addAffinity(run, n, 25, 'giai_doc', 25, 10);
  const tre = age(run) < 18 && run.year - n.born > 40;
  ctx.outcome = {
    title: 'Giải độc', choice: n.name, result: 'success',
    text: [d.doc!, `Ngươi bón thuốc, dùng hồn lực dẫn dược lực đi khắp kinh mạch. Một lúc lâu sau, ${n.name} nôn ra một ngụm máu xanh thẫm, sắc mặt hồng hào trở lại.`,
      tre ? `${n.name} nhìn ngươi hồi lâu: "Một đứa nhóc như ngươi mà giải được độc của lão phu. Ân này lão phu ghi nhớ."` : `${n.name} nắm chặt tay ngươi: "Ơn này ta không quên."`],
    changes: got ? [`${n.name}: hảo cảm +${got}`] : [], items: [[info.thuoc!, -1]],
  };
  addLog(ctx, `Giải độc cho ${n.name}.`, 'good');
}

// ---------- Hóa hình lộ thân phận (user chốt 2026-12-06) ----------

const F_VHD = 'f.tong15';
/** Năm Tiểu Vũ lộ theo truyện (lễ trao giải Đại tái), khi nàng còn theo truyện. */
const LO_TRUYEN = 1009;
/** Bị nhận ra là hồn thú hóa hình: tin lan khắp đại lục. */
function biLo(ctx: Ctx, n: NpcState, ke: string, year = ctx.run.year): void {
  n.lo = year;
  addLog(ctx, `Tin lớn: ${ke} nhận ra ${n.name}${n.theo ? ` trong chiến đội của ${ctx.run.player.name}` : n.diCung ? `, đạo lữ của ${ctx.run.player.name},` : ''} là hồn thú mười vạn năm hóa hình.`, 'mark', year);
}
/** Hồn thú hóa hình chưa ăn Tương Tư Đoạn Trường Hồng thì lộ khi đứng cùng chỗ với một Phong Hào Đấu La của Võ Hồn Điện;
 *  còn theo truyện thì lộ đúng năm 1009 như truyện. */
function xetLo(ctx: Ctx): void {
  const { run } = ctx;
  for (const d of NHAN_VAT) {
    const n = d.hoaHinh ? run.npcs[nvId(d.id)] : undefined;
    if (!n?.alive || n.lo !== undefined || n.tuongTu || n.an) continue;
    const ke = Object.values(run.npcs).find((k) => k.alive && !k.an && !k.giau && !vang(k) && k.place === n.place && k.realm >= 10 && k.truyen && NV.get(k.truyen)?.fac === F_VHD);
    if (ke) biLo(ctx, n, `Ở ${ctx.world.place(n.place).name}, ${ke.name} của Võ Hồn Điện`);
    else if (!vang(n) && run.year >= LO_TRUYEN) biLo(ctx, n, 'Ở Võ Hồn Thành, Giáo Hoàng', LO_TRUYEN);
  }
}
/** Chiến đội người chơi vô địch Đại tái: lễ trao giải ở Giáo Hoàng điện, Giáo Hoàng nhận ra người hóa hình trong đội. */
export function loTraoGiai(ctx: Ctx): void {
  for (const x of ctx.run.doi ?? []) {
    const n = x.nv ? ctx.run.npcs[x.nv] : undefined;
    if (n?.alive && nvOf(n)?.hoaHinh && n.lo === undefined && !n.tuongTu) biLo(ctx, n, 'Ở lễ trao giải tại Giáo Hoàng điện, Giáo Hoàng');
  }
  loTraoGiaiTa(ctx);
}

/** Tặng Tương Tư Đoạn Trường Hồng cho người hóa hình đã thân (trong chiến đội hoặc đã kết giao, đang cùng chỗ). */
export const TUONG_TU = 'tt_tuong_tu_doan_truong_hong';
/** Tưới Tương Tư Đoạn Trường Hồng bằng máu tim của người tặng: thương thế cộng thêm. */
export const MAU_TIM = 30;
export function tuongTuInfo(run: RunState, id: string): { block?: string } | undefined {
  const n = run.npcs[id];
  if (!n?.alive || !nvOf(n)?.hoaHinh || n.tuongTu || !n.known || !(run.player.bag[TUONG_TU] > 0)) return undefined;
  if (run.dead) return { block: 'Kiếp này đã hết.' };
  if (run.battle || run.active) return { block: 'Đang có việc dở.' };
  if (n.an || n.place !== run.place) return { block: 'Người này không ở đây.' };
  if (!vang(n) && !n.ket && n.daoLu === undefined) return { block: 'Chưa đủ thân để tặng.' };
  return {};
}
export function tangTuongTu(ctx: Ctx, id: string): void {
  const { run } = ctx, info = tuongTuInfo(run, id), n = run.npcs[id];
  if (!info) throw new PlayerError('Không tặng được.');
  if (info.block) throw new PlayerError(info.block);
  run.player.bag[TUONG_TU]--;
  n.tuongTu = true;
  // Đề xuất đã duyệt: tưới bằng máu tim người chơi, tình cảm người nhận lên tối đa.
  run.player.injury = Math.min(99, run.player.injury + MAU_TIM);
  const got = 100 - n.affinity;
  n.affinity = 100;
  ctx.outcome = {
    title: 'Tương Tư Đoạn Trường Hồng', choice: n.name, result: 'success',
    text: [`Ngươi rạch ngực lấy máu tim tưới cho đóa hoa đỏ (thương thế +${MAU_TIM}); hoa nhận chủ. ${n.name} ăn vào, khí tức hồn thú trên người lặng hẳn xuống.`,
      n.lo !== undefined ? 'Thân phận đã lộ thì không giấu lại được, nhưng từ nay người ngoài không cảm được khí tức nữa.' : 'Từ nay Phong Hào Đấu La của Võ Hồn Điện có đứng ngay cạnh cũng không nhận ra.'],
    changes: got ? [`${n.name}: hảo cảm +${got}`] : [], items: [[TUONG_TU, -1]],
  };
  addLog(ctx, `Tặng ${n.name} Tương Tư Đoạn Trường Hồng.`, 'good');
}

// ---------- Người chơi nhận vai (user chốt 2026-12-06) ----------

const SLK = 'tong24', HAI_THAN_DAO = 'tong39';
/** Kỳ khảo hạch Sử Lai Khắc năm 1006: người chơi đang học ở đó chọn gia nhập Thất Quái hay tự lập đội. */
export const KHAO_TQ: [number, number] = [1006, 1006.75];
export function thatQuaiInfo(run: RunState): { giu: NpcState[]; block?: string } | undefined {
  const t = run.truyen;
  if (!t || t.chonTQ || run.hv?.place !== SLK || run.place !== SLK || run.year < KHAO_TQ[0] || run.year >= KHAO_TQ[1]) return undefined;
  const giu = giuVai(run, 'that_quai').map((id) => run.npcs[id]);
  if (!giu.length) return undefined;
  const block = run.dead ? 'Kiếp này đã hết.' : run.battle || run.active ? 'Đang có việc dở.' : undefined;
  return { giu, ...(block && { block }) };
}
/** Gia nhập Thất Quái: chiến đội cũ giải tán, Thất Quái thành chiến đội của người chơi; đủ bảy người thì một người (người chơi chọn) lùi làm dự bị. */
export function vaoThatQuai(ctx: Ctx, duBi?: string): void {
  const { run } = ctx, info = thatQuaiInfo(run), t = run.truyen!;
  if (!info) throw new PlayerError('Chỉ chọn được trong kỳ khảo hạch Sử Lai Khắc năm 1006, khi đang học ở đó.');
  if (info.block) throw new PlayerError(info.block);
  const du = info.giu.length >= 7;
  if (du && !info.giu.some((n) => n.id === duBi)) throw new PlayerError('Thất Quái đã đủ bảy người: chọn một người lùi xuống làm dự bị.');
  for (const x of run.doi ?? []) if (x.nv && run.npcs[x.nv]) delete run.npcs[x.nv].theo;
  const vao = info.giu.filter((n) => !du || n.id !== duBi);
  run.doi = vao.map((n) => ({ id: n.id, nv: n.id, ten: n.name, gender: n.gender, born: n.born, tt: 0, t: 0, tu: SLK }));
  for (const n of vao) {
    n.theo = true;
    n.ket = true;
    meet(ctx, n.id);
  }
  t.vai!.that_quai = vao.map((n) => n.id);
  (t.vaiTa ??= []).push('that_quai');
  t.chonTQ = 'vao';
  const db = du ? run.npcs[duBi!] : undefined;
  addLog(ctx, `Ngươi gia nhập Sử Lai Khắc Thất Quái${db ? `; ${db.name} lùi xuống làm dự bị` : ''}.`, 'mark');
  ctx.outcome = { title: 'Sử Lai Khắc Thất Quái', choice: 'Gia nhập', result: 'success', text: [`Phất Lan Đức gật đầu: từ nay ngươi là một trong Sử Lai Khắc Thất Quái, cùng ${noi(vao.map((n) => n.name))}.${db ? ` ${db.name} lùi xuống làm dự bị.` : ''}`], changes: [], items: [] };
}
export function tuLapDoi(ctx: Ctx): void {
  const info = thatQuaiInfo(ctx.run);
  if (!info) throw new PlayerError('Chỉ chọn được trong kỳ khảo hạch Sử Lai Khắc năm 1006, khi đang học ở đó.');
  ctx.run.truyen!.chonTQ = 'rieng';
  addLog(ctx, 'Ngươi không vào Thất Quái, tự lập chiến đội riêng.');
}

/** Truyền thừa Hải Thần: chỉ Đường Tam hoặc người chơi. Người chơi tới Hải Thần Đảo trước Đường Tam (hoặc khi Đường Tam không còn theo truyện), đủ cấp thì Ba Tắc Tây chọn. */
export const HAI_THAN_CAP = 70;
export function haiThanInfo(run: RunState): { block?: string } | undefined {
  // Đã trượt một khảo (hai_than.ts) thì Hải Thần không nhận lại.
  if (run.place !== HAI_THAN_DAO || taGiu(run, 'hai_than') || giuVai(run, 'hai_than').length || run.truyen?.khaoTruot !== undefined || !run.npcs[nvId('ba_tac_tay')]?.alive) return undefined;
  if (run.dead) return { block: 'Kiếp này đã hết.' };
  if (run.battle || run.active) return { block: 'Đang có việc dở.' };
  if (hsLevel(run.player.realm, run.player.stage) < HAI_THAN_CAP) return { block: `Ba Tắc Tây lắc đầu: phải tới cấp ${HAI_THAN_CAP} mới chịu nổi khảo hạch của Hải Thần.` };
  return {};
}
export function nhanHaiThan(ctx: Ctx): void {
  const { run } = ctx, info = haiThanInfo(run);
  if (!info) throw new PlayerError('Không nhận được truyền thừa Hải Thần ở đây.');
  if (info.block) throw new PlayerError(info.block);
  run.truyen ??= { tin: [], xem: [] };
  (run.truyen.vaiTa ??= []).push('hai_than');
  run.truyen.haiThanNam = run.year;
  (run.truyen.vai ??= {}).hai_than = [];
  meet(ctx, nvId('ba_tac_tay'));
  addLog(ctx, `Tin lớn: Đại cung phụng Ba Tắc Tây của Hải Thần Đảo chọn ${run.player.name} làm người kế thừa Hải Thần.`, 'mark');
  ctx.outcome = { title: 'Truyền thừa Hải Thần', choice: 'Nhận', result: 'success', text: ['Ba Tắc Tây nhìn ngươi rất lâu rồi gật đầu: chín khảo hạch của Hải Thần đang chờ ngươi. Trượt một khảo là truyền thừa rời bỏ ngươi.'], changes: [], items: [] };
}
