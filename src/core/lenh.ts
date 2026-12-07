// Nhập hành động bằng chữ (user chốt 2026-12-07): người chơi gõ "Đi đến Nặc Đinh học viện", "Tìm Tiểu Vũ và làm quen"…
// Game tự hiểu: tách câu thành từng việc (và, rồi, sau đó, dấu phẩy), nhận động từ và tên nơi / người / vật, rồi gọi đúng lệnh của Game.
// Câu không hiểu thì main.ts hỏi Ollama trên máy (nếu đang bật) viết lại thành câu lệnh mẫu, rồi hiểu lại (lenh_ai.ts).
// Giữ nguyên các nút bấm; ô nhập chỉ là đường khác để ra cùng lệnh.
import type { Game } from './game.ts';
import type { NpcState, RunState } from './state.ts';
import type { World } from './world.ts';
import { travelPlan } from './travel.ts';
import { atPeak } from './cultivation.ts';
import { hangAt, tiemAt } from './cho.ts';
import { chienDoi } from './hoc_vien.ts';
import { CUNG_PHUNG_SAN } from './ky_tuc.ts';
import { fitCap, noiSan } from './hon_su.ts';
import { dangDiCung, loaiThu, noiNhoSan, TEN_DAN, type NguoiDan } from './san.ts';
import { ITEMS } from '../data/items.ts';
import { HON_THU } from '../data/hon_su/hon_thu.ts';
import { TEN_HUONG, type Huong } from '../data/hon_su/kieu.ts';
import { isHonSu } from '../data/realms.ts';
import { tien } from './tien.ts';

/** Bỏ dấu, chữ thường, chỉ giữ chữ số và khoảng trắng: so khớp không phụ thuộc gõ dấu. */
export const bo = (s: string): string => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[đĐ]/g, 'd').toLowerCase()
  .replace(/[^a-z0-9.,\s]/g, ' ').replace(/\s+/g, ' ').trim();

export type LenhId = 'di' | 'tim' | 'lam_quen' | 'luan_ban' | 'tang_qua' | 'moi_doi' | 'ket_dao_lu' | 'giai_doc' | 'tu_luyen' | 'tinh_duong'
  | 'san' | 'nho_san' | 'do_xet' | 'nhap_hoc' | 'gia_nhap' | 'hap_thu' | 'bo_vong' | 'mua' | 'bao_kho' | 'thuc_tinh' | 'dung' | 'ky_tuc' | 'cho';
type Can = 'noi' | 'nguoi' | 'vat' | 'tuy';
/** Động từ (đã bỏ dấu), việc, loại đối tượng cần. Cụm dài xét trước. */
const DONG_TU: [string[], LenhId, Can][] = [
  // "Nhờ thầy A giúp săn hồn thú B": chữ "nhờ" đứng đầu; câu không có chữ săn thì bỏ "nhờ" mà hiểu lại.
  [['nho'], 'nho_san', 'tuy'],
  [['thuc tinh vo hon', 'thuc tinh', 'lam le thuc tinh'], 'thuc_tinh', 'tuy'],
  // "Chờ / đợi Tiểu Vũ đi qua": đứng yên chờ người ấy tới chỗ mình (chữ "chờ" bỏ dấu trùng "cho" nên xét riêng ở hieuLenh).
  [['cho doi', 'doi', 'don duong', 'rinh'], 'cho', 'nguoi'],
  [['lam quen', 'ket ban', 'chao hoi', 'bat chuyen', 'tro chuyen', 'noi chuyen', 'chao'], 'lam_quen', 'nguoi'],
  [['luan ban', 'so tai', 'ty thi', 'so chieu'], 'luan_ban', 'nguoi'],
  [['tang qua', 'bieu qua', 'tang'], 'tang_qua', 'nguoi'],
  [['moi vao chien doi', 'moi vao doi', 'ru vao doi', 'moi'], 'moi_doi', 'nguoi'],
  [['ket dao lu', 'ket duyen', 'cau hon'], 'ket_dao_lu', 'nguoi'],
  [['giai doc', 'chua doc'], 'giai_doc', 'nguoi'],
  [['tu luyen', 'be quan', 'luyen cong', 'tinh tu', 'ngoi thien', 'thien dinh', 'tham thien', 'tu hanh'], 'tu_luyen', 'tuy'],
  [['tinh duong', 'nghi ngoi', 'duong thuong', 'chua thuong', 'nghi'], 'tinh_duong', 'tuy'],
  [['san hon thu', 'san thu', 'di san', 'san'], 'san', 'tuy'],
  [['do xet', 'tham do', 'kham pha', 'do tham', 'dao quanh', 'loanh quanh'], 'do_xet', 'tuy'],
  [['nhap hoc', 'xin vao hoc', 'vao hoc', 'xin hoc', 'theo hoc', 'ghi danh'], 'nhap_hoc', 'noi'],
  [['gia nhap', 'xin vao', 'vao tong', 'bai nhap'], 'gia_nhap', 'noi'],
  [['hap thu'], 'hap_thu', 'tuy'],
  [['de tan', 'bo hon hoan', 'bo vong'], 'bo_vong', 'tuy'],
  [['mua'], 'mua', 'vat'],
  [['luyen hoa', 'su dung', 'dung', 'an', 'uong'], 'dung', 'vat'],
  [['hoi tham', 'den gap', 'di gap', 'tim gap', 'tim', 'gap', 'tham'], 'tim', 'nguoi'],
  [['di den', 'di toi', 'tro ve', 'quay ve', 'ghe qua', 'ghe', 'den', 'toi', 've', 'sang', 'qua', 'di'], 'di', 'noi'],
];
const TEN_LENH: Record<LenhId, string> = {
  di: 'Đi tới', tim: 'Tìm', lam_quen: 'Làm quen', luan_ban: 'Luận bàn với', tang_qua: 'Tặng quà', moi_doi: 'Mời vào chiến đội', ket_dao_lu: 'Kết đạo lữ với',
  giai_doc: 'Giải độc cho', tu_luyen: 'Tu luyện', tinh_duong: 'Tĩnh dưỡng', san: 'Săn hồn thú', nho_san: 'Nhờ dẫn đi săn', bao_kho: 'Nhờ gia tộc điều động', thuc_tinh: 'Thức tỉnh võ hồn', do_xet: 'Dò xét quanh đây', nhap_hoc: 'Nhập học',
  gia_nhap: 'Gia nhập', hap_thu: 'Hấp thu hồn hoàn', bo_vong: 'Để hồn hoàn tan', mua: 'Mua', dung: 'Dùng', ky_tuc: 'Đưa về ký túc xá riêng', cho: 'Chờ',
};

export interface DoiTuong { loai: 'noi' | 'nguoi' | 'vat' | 'thu'; id: string; ten: string }
export interface Viec {
  lenh: LenhId; doi?: DoiTuong; so?: number; vua?: boolean; cong?: boolean; cau: string;
  /** Mua, điều động: chi tối đa ngần này kim ("dùng 500 kim…"); tatCa: lấy, dùng hết mức có thể ("tất cả", "hết"). */
  tien?: number; tatCa?: boolean;
  /** Săn: loài hồn thú; người đi cùng (cả = cả chiến đội); niên hạn, hướng nếu câu có nói. */
  thu?: DoiTuong; cung?: DoiTuong[]; caDoi?: boolean; nam?: number; huong?: Huong;
  /** Nhờ dẫn săn: người được nhờ (đích danh), hoặc loại người dẫn. */
  thay?: DoiTuong; dan?: NguoiDan;
  /** Việc với người chỉ làm ở chỗ đang đứng ("sang thôn bên cạnh tìm Tiểu Vũ"): không thấy thì thôi, không tự đi tới chỗ người ấy. */
  tai?: boolean;
}
export interface Hieu { viec: Viec[]; khong: string[] }

/** Một mục trong danh bạ tên: khóa đã bỏ dấu, ưu tiên (quen biết, gần). */
interface Muc extends DoiTuong { khoa: string[]; uu: number }
const CHUNG = new Set(['thanh', 'thon', 'tran', 'tong', 'cho']);
/** Tên gọi tắt: "Nặc Đinh Sơ Cấp Hồn Sư Học Viện" → "nac dinh hoc vien"; "Nặc Đinh Thành" → "nac dinh". */
function goiTat(ten: string): string[] {
  const k = bo(ten), w = k.split(' '), out = [k];
  if (k.endsWith('hoc vien') && w.length > 4) out.push(`${w.slice(0, 2).join(' ')} hoc vien`);
  if (w.length > 2 && CHUNG.has(w[w.length - 1])) out.push(w.slice(0, -1).join(' '));
  return out;
}
function danhBa(run: RunState, world: World): Muc[] {
  const here = world.place(run.place), xa = (id: string) => Math.hypot(world.place(id).x - here.x, world.place(id).y - here.y);
  const out: Muc[] = [];
  for (const d of world.def.places) {
    const p = world.place(d.id);
    out.push({ loai: 'noi', id: p.id, ten: p.name, khoa: goiTat(p.name), uu: (run.map[p.id] === 'den' ? 3000 : run.map[p.id] ? 2000 : 0) - xa(p.id) / 10 });
  }
  for (const f of world.def.factions ?? []) if (!world.diet.has(f.id)) out.push({ loai: 'noi', id: f.seat, ten: f.name, khoa: goiTat(f.name), uu: 2500 });
  for (const n of Object.values(run.npcs)) {
    if (!n.alive || n.an || (!n.known && !n.truyen)) continue;
    // Nhân vật truyện gọi được bằng biệt hiệu lấy từ mã ("nv.dai_su" → "dai su" = Đại Sư, tên thật Ngọc Tiểu Cương).
    const hieu = n.id.startsWith('nv.') ? n.id.slice(3).replace(/_/g, ' ') : '';
    out.push({ loai: 'nguoi', id: n.id, ten: n.name, khoa: [bo(n.name), ...(hieu.length >= 4 && hieu !== bo(n.name) ? [hieu] : [])], uu: (n.known ? 3000 : 0) + (n.place === run.place ? 500 : 0) - xa(n.place) / 10 });
  }
  const hs = isHonSu();
  // "Tinh giao" không nói bậc: hiểu là tinh giao vạn năm (loại hay dùng nhất); nói bậc thì tên đầy đủ dài hơn, khớp đúng bậc.
  const goi = (id: string): string[] => (id === 'hs_tinh_giao.3' ? ['tinh giao'] : []);
  for (const i of ITEMS) if (!!i.hs === hs) out.push({ loai: 'vat', id: i.id, ten: i.name, khoa: [bo(i.name), ...goi(i.id)], uu: run.player.bag[i.id] > 0 ? 1000 : 0 });
  if (hs) for (const t of HON_THU) if (t.chac) out.push({ loai: 'thu', id: t.id, ten: t.ten, khoa: [bo(t.ten)], uu: 0 });
  return out;
}
/** Mọi người nhắc trong câu (không chồng nhau, tên dài trước): "cùng Đường Tam, Tiểu Vũ và Đái Mộc Bạch". */
function timNhieu(cau: string, ba: Muc[]): DoiTuong[] {
  const hit: { m: Muc; at: number; len: number }[] = [];
  for (const m of ba) {
    if (m.loai !== 'nguoi') continue;
    for (const k of m.khoa) { const at = ` ${cau} `.indexOf(` ${k} `); if (k.length >= 2 && at >= 0) hit.push({ m, at, len: k.length }); }
  }
  hit.sort((a, b) => b.len - a.len || b.m.uu - a.m.uu);
  const out: { d: DoiTuong; at: number; len: number }[] = [];
  for (const h of hit) if (!out.some((o) => h.at < o.at + o.len && o.at < h.at + h.len) && !out.some((o) => o.d.id === h.m.id)) out.push({ d: { loai: 'nguoi', id: h.m.id, ten: h.m.ten }, at: h.at, len: h.len });
  return out.sort((a, b) => a.at - b.at).map((o) => o.d);
}
const CA_DOI = ['ca doi', 'chien doi', 'dong doi', 'ca chien doi'];
/** Niên hạn trong câu săn: "400 năm", "1000 năm". */
const namSan = (cau: string): number | undefined => { const m = cau.match(/(\d+)\s*nam\b/); return m ? Number(m[1]) : undefined; };
/** Hướng hồn hoàn: "hướng khống chế". */
const huongSan = (cau: string): Huong | undefined => (Object.keys(TEN_HUONG) as Huong[]).find((h) => co(cau, `huong ${bo(TEN_HUONG[h])}`));
const co = (cau: string, cum: string): boolean => ` ${cau} `.includes(` ${cum} `);
/** Đối tượng khớp dài nhất trong câu (ngang nhau thì ưu tiên quen biết, gần). */
function timDoi(cau: string, ba: Muc[], loai?: DoiTuong['loai']): DoiTuong | undefined {
  let best: { m: Muc; len: number } | undefined;
  for (const m of ba) {
    if (loai && m.loai !== loai) continue;
    for (const k of m.khoa) if (k.length >= 2 && co(cau, k) && (!best || k.length > best.len || (k.length === best.len && m.uu > best.m.uu))) best = { m, len: k.length };
  }
  return best && { loai: best.m.loai, id: best.m.id, ten: best.m.ten };
}
/** Loại nơi gọi theo vị trí: chữ (bỏ dấu) → loại nơi trên bản đồ. */
const LOAI_NOI: [string[], string][] = [
  [['ngoi lang', 'lang', 'thon'], 'thon'], [['thi tran', 'tran'], 'tran'], [['kinh thanh', 'kinh do'], 'kinh'], [['thanh tri', 'thanh'], 'thanh'],
  [['tong mon', 'tong'], 'tong'], [['khu rung', 'canh rung', 'rung'], 'rung'], [['ngon nui', 'day nui', 'nui'], 'nui'], [['thung lung', 'coc'], 'coc'],
  [['phien cho', 'cho'], 'cho'], [['hon dao', 'dao'], 'dao'], [['dam lay', 'dam'], 'dam'], [['hang dong', 'hang'], 'hang'],
];
const GAN = ['ben canh', 'gan nhat', 'gan day', 'ke ben', 'lan can', 'lang gieng', 'sat ben', 'ben', 'gan', 'ke'];
/** "Thôn bên cạnh", "trấn gần nhất", "khu rừng gần đây" (user 2026-12-07): nơi cùng loại gần nhất, ưu tiên nơi có đường đi thẳng
 *  từ chỗ đang đứng. "Ở đây", "quanh đây" là chỗ đang đứng. */
function noiGan(cau: string, run: RunState, world: World): DoiTuong | undefined {
  const here = world.place(run.place);
  if (['o day', 'quanh day', 'noi nay', 'tai day', 'cho nay'].some((k) => co(cau, k))) return { loai: 'noi', id: here.id, ten: here.name };
  for (const [chu, kind] of LOAI_NOI) {
    if (!chu.some((c) => GAN.some((g) => co(cau, `${c} ${g}`) || co(cau, `${c} nao ${g}`)))) continue;
    const ke = world.next(here.id).filter((x) => world.place(x.id).kind === kind).sort((a, b) => a.road.len - b.road.len)[0];
    const xa = (id: string) => Math.hypot(world.place(id).x - here.x, world.place(id).y - here.y);
    const id = ke?.id ?? world.def.places.filter((p) => p.kind === kind && p.id !== here.id).sort((a, b) => xa(a.id) - xa(b.id))[0]?.id;
    if (id) return { loai: 'noi', id, ten: world.place(id).name };
  }
  return undefined;
}
/** Câu nói tới một loại nơi rõ ràng (thôn, trấn, thành, tông môn, học viện) mà không khớp được nơi nào: không đoán. */
const NOI_RO = ['thon', 'lang', 'tran', 'thanh', 'tong mon', 'hoc vien', 'kinh thanh'];

/** Động từ đứng sớm nhất trong câu (người gõ thường mở đầu bằng việc); ngang chỗ thì cụm dài hơn. */
function dongTu(cau: string): [string[], LenhId, Can] | undefined {
  let best: { d: [string[], LenhId, Can]; at: number; len: number } | undefined;
  const s = ` ${cau} `;
  for (const d of DONG_TU) for (const c of d[0]) {
    const at = s.indexOf(` ${c} `);
    if (at >= 0 && (!best || at < best.at || (at === best.at && c.length > best.len))) best = { d, at, len: c.length };
  }
  return best?.d;
}
/** Động từ ngắn dễ trùng chữ trong tên riêng: không dùng làm chỗ tách vế. */
const KHONG_TACH = new Set(['an', 'uong', 'dung', 'nghi', 'tang', 'moi', 'san', 'chao', 'gap', 'tham', 'tim', 'xin vao', 'nho']);
/** Vế mở đầu bằng "đi / về / sang…" mà phía sau còn một việc không phải với người: cắt làm hai vế. */
function tachSauDi(cau: string): [string, string] | undefined {
  const s = ` ${cau} `, dau = dongTu(cau);
  if (dau?.[1] !== 'di') return undefined;
  let cat: number | undefined;
  for (const [cum, lenh, can] of DONG_TU) {
    // Nhập học, gia nhập nhận nơi làm đối tượng ("ghé học viện ở Nặc Đinh xin vào học"): để nguyên vế.
    if (lenh === 'di' || can === 'nguoi' || can === 'noi') continue;
    for (const c of cum) {
      if (KHONG_TACH.has(c)) continue;
      const at = s.indexOf(` ${c} `, 1);
      if (at > 0 && (cat === undefined || at < cat)) cat = at;
    }
  }
  if (cat === undefined) return undefined;
  const a = s.slice(0, cat).trim(), b = s.slice(cat).trim();
  return a && b && dongTu(a)?.[1] === 'di' ? [a, b] : undefined;
}
/** Niên hạn viết bằng số đổi ra chữ như tên vật: "10 vạn năm", "100.000 năm" → "mười vạn năm"; "1000 năm", "ngàn năm" → "nghìn
 *  năm"; "10000 năm" → "vạn năm"; "100 năm" → "trăm năm". Số ấy không còn bị hiểu là số lượng. */
const TEN_NAM: Record<number, string> = { 100: 'tram nam', 1000: 'nghin nam', 10000: 'van nam', 100000: 'muoi van nam' };
export function chuanNam(cau: string): string {
  return cau.replace(/\b(\d{1,3}(?:[.,]\d{3})+|\d+)\s*(van\s+)?nam\b/g, (s, so: string, van?: string) => TEN_NAM[Number(so.replace(/[.,]/g, '')) * (van ? 10000 : 1)] ?? s)
    .replace(/\bngan nam\b/g, 'nghin nam').replace(/\bmot (tram|nghin|van) nam\b/g, '$1 nam');
}
/** Số lượng của việc mua, điều động, dùng: tiền chi ("500 kim", "3 ngân") tách riêng, không phải số món; "tất cả", "hết". */
function soLuong(cau: string, ten?: string): { so?: number; tien?: number; tatCa?: boolean } {
  let chi = 0;
  // Bỏ tên vật trước: "3 Kim Sang Dược" là 3 món, không phải 3 kim.
  const con = (ten ? ` ${cau} `.replace(` ${bo(ten)} `, ' ') : cau).replace(/(\d+(?:[.,]\d+)?)\s*(kim|ngan|dong)\b(\s+hon te)?/g, (_s, x: string, don: string) => {
    chi += Number(x.replace(',', '.')) * (don === 'kim' ? 1 : don === 'ngan' ? 0.1 : 0.01);
    return ' ';
  });
  const m = con.match(/\b(\d+)\b/), tatCa = ['tat ca', 'toan bo', 'het'].some((k) => co(con, k));
  return { ...(m && { so: Number(m[1]) }), ...(chi > 0 && { tien: Math.round(chi * 100) / 100 }), ...(tatCa && { tatCa }) };
}
/** Số năm trong câu: "2 năm", "3 tháng", "1 mùa", "nửa năm". */
const SO_CHU: Record<string, number> = { mot: 1, hai: 2, ba: 3, bon: 4, tu: 4, nam: 5, sau: 6, bay: 7, tam: 8, chin: 9, muoi: 10, vai: 3 };
function soNam(cau: string): number | undefined {
  if (co(cau, 'nua nam')) return 0.5;
  const m = cau.match(/(\d+(?:[.,]\d+)?)\s*(nam|thang|mua)?/);
  // Số viết bằng chữ chỉ tính khi có đơn vị theo sau: "ba năm", "năm năm", "hai tháng".
  const c = m ? undefined : cau.match(/\b(mot|hai|ba|bon|tu|nam|sau|bay|tam|chin|muoi|vai) (nam|thang|mua)\b/);
  if (!m && !c) return undefined;
  const x = m ? Number(m[1].replace(',', '.')) : SO_CHU[c![1]], don = m ? m[2] : c![2];
  return don === 'thang' ? x / 12 : don === 'mua' ? x / 4 : x;
}

/** Hiểu một câu thành danh sách việc. Phần không hiểu trả lại trong `khong`. */
export function hieuLenh(text: string, run: RunState, world: World): Hieu {
  const ba = danhBa(run, world), viec: Viec[] = [], khong: string[] = [];
  const doan = bo(text).split(/\s*(?:,|;|\.(?!\d)| va | roi | sau do | xong | tiep theo | voi lai )\s*/).map((s) => s.trim()).filter(Boolean);
  let truoc: DoiTuong | undefined;
  for (let iDoan = 0; iDoan < doan.length; iDoan++) {
    let cau = doan[iDoan];
    // "Về thôn bên cạnh tu luyện 1 năm", "sang trấn gần nhất mua thuốc": đi rồi làm việc khác trong cùng một vế, không có chữ "rồi".
    // Tách ở động từ thứ hai (trừ việc với người: "đi X tìm Y" xử lý chung bên dưới để tìm tại chỗ).
    const tach = tachSauDi(cau);
    if (tach) { cau = tach[0]; doan.splice(iDoan + 1, 0, tach[1]); }
    let dt = dongTu(cau);
    // "Chờ Tiểu Vũ (đi qua)": mở đầu bằng "chờ" (bỏ dấu là "cho") và có tên người thì là chờ, không phải "cho".
    if (/^cho /.test(cau) && timDoi(cau, ba, 'nguoi')) dt = DONG_TU.find((d) => d[1] === 'cho');
    // "Ghé học viện ở Nặc Đinh xin vào học": đi để nhập học, gia nhập thì việc chính là nhập học, gia nhập (tự tới nơi).
    if (dt?.[1] === 'di') dt = DONG_TU.find((d) => d[2] === 'noi' && d[1] !== 'di' && d[0].some((c) => co(cau, c))) ?? dt;
    // "Nhờ" mà không có chữ săn: bỏ chữ "nhờ", hiểu theo động từ còn lại.
    if (dt?.[1] === 'nho_san' && !co(cau, 'san')) dt = dongTu(` ${cau} `.replace(' nho ', ' ').trim());
    // "Nhờ gia tộc mua 10 Tinh giao vạn năm", "Lấy 3 Kim Sang Dược trong bảo khố": điều động từ bảo khố gia tộc (the_chat.ts).
    // "Đưa Tiểu Vũ đến ký túc xá riêng cho Thánh Tử": đưa người về ở ký túc xá riêng (ky_tuc.ts); tên Võ Hồn Điện trong câu không
    // phải nơi đến. Người ở chỗ khác thì tới chỗ người ấy trước.
    if (co(cau, 'ky tuc') && ['dua', 'mang', 'chuyen', 'xep', 'don', 'cho o', 'dan'].some((k) => co(cau, k))) {
      const ai = timDoi(cau, ba, 'nguoi');
      if (ai) { viec.push({ lenh: 'ky_tuc', cau, doi: ai }); truoc = ai; } else khong.push(cau);
      continue;
    }
    // Vật: niên hạn viết bằng số đổi ra chữ trước ("Tinh giao 10 vạn năm" là mười vạn năm, số 10 không phải số lượng).
    const cv = chuanNam(cau);
    const vatKho = co(cau, 'gia toc') || co(cau, 'bao kho') || co(cau, 'dieu dong') ? timDoi(cv, ba, 'vat') : undefined;
    if (vatKho) {
      const sl = soLuong(cv, vatKho.ten);
      viec.push({ lenh: 'bao_kho', cau, doi: vatKho, ...(sl.so && { so: Math.max(1, Math.min(100000, sl.so)) }), ...(sl.tien && { tien: sl.tien }), ...(sl.tatCa && { tatCa: true }) });
      continue;
    }
    // "… cùng B, C và D": câu bị cắt ở dấu phẩy, chữ "và"; phần chỉ có tên người là người đi săn cùng của việc săn trước đó.
    const cuoi = viec[viec.length - 1];
    if (!dt && cuoi?.cung && (cuoi.lenh === 'san' || cuoi.lenh === 'nho_san')) {
      const ng = timNhieu(cau, ba), ca = CA_DOI.some((k) => co(cau, k));
      if (ng.length || ca) {
        cuoi.cung.push(...ng.filter((n) => !cuoi.cung!.some((c) => c.id === n.id)));
        if (ca) cuoi.caDoi = true;
        continue;
      }
    }
    let lenh = dt?.[1];
    // Săn, nhờ dẫn săn: loài hồn thú, người đi cùng, niên hạn, hướng, người được nhờ.
    if (lenh === 'san' || lenh === 'nho_san' || (!lenh && timDoi(cau, ba)?.loai === 'thu')) {
      lenh ??= 'san';
      const thu = timDoi(cau, ba, 'thu'), v: Viec = { lenh, cau, ...(thu && { thu }) };
      if (co(cau, 'cung')) {
        const sau = ` ${cau} `.split(' cung ').slice(1).join(' cung ').trim();
        v.cung = timNhieu(sau, ba);
        if (CA_DOI.some((k) => co(sau, k))) v.caDoi = true;
      }
      const nam = thu ? namSan(cau) : undefined, huong = huongSan(cau);
      if (nam) v.nam = nam;
      if (huong) v.huong = huong;
      if (lenh === 'san' && (co(cau, 'vua vong') || co(cau, 'vua voi') || co(cau, 'vua suc'))) v.vua = true;
      if (lenh === 'nho_san') {
        // Người được nhờ đứng trước chữ săn: "nhờ thầy Đại Sư giúp săn…".
        const thay = timDoi(` ${cau} `.split(' san ')[0].trim(), ba, 'nguoi');
        if (thay) v.thay = thay;
        // Cung phụng Võ Hồn Điện (Thánh Tử điều động, ky_tuc.ts): nói "cung phụng" hoặc gọi đích danh một vị.
        v.dan = co(cau, 'cung phung') || (v.thay && CUNG_PHUNG_SAN.includes(v.thay.id)) ? 'cung_phung' : co(cau, 'giao hoang') ? 'giao_hoang' : co(cau, 'truong lao') ? 'truong_lao' : 'thay';
        if (!thu) { khong.push(cau); continue; }
      }
      viec.push(v);
      continue;
    }
    const can = dt?.[2];
    // Tìm đối tượng: theo loại động từ cần; không có động từ thì nơi hay người đều được.
    let doi = can && can !== 'tuy' ? timDoi(can === 'vat' ? cv : cau, ba, can) : timDoi(cau, ba);
    // Nhập học mà chỉ khớp tên thành ("học viện ở Nặc Đinh"): đổi sang học viện mang tên thành ấy.
    if (lenh === 'nhap_hoc' && doi && !bo(doi.ten).includes('hoc vien')) {
      const goc = bo(doi.ten).split(' ').slice(0, 2).join(' ');
      const hv = ba.find((m) => m.loai === 'noi' && m.khoa[0].startsWith(goc) && m.khoa[0].endsWith('hoc vien'));
      if (hv) doi = { loai: 'noi', id: hv.id, ten: hv.ten };
    }
    // Có cả nơi và người trong một việc: "sang thôn bên cạnh tìm Tiểu Vũ", "đi Nặc Đinh Thành làm quen Đường Tam", "tìm Tiểu Vũ ở
    // Thánh Hồn Thôn" (user 2026-12-07): tới nơi ấy rồi chỉ tìm ở đó; không tự đi tới chỗ người ấy đang ở.
    if (!lenh || lenh === 'di' || lenh === 'tim' || can === 'nguoi') {
      const ng = timDoi(cau, ba, 'nguoi');
      // Bỏ tên người khỏi câu trước khi tìm nơi, để "Chu Trúc Thanh" không bị hiểu là một tòa thành.
      const khoa = ng ? ba.filter((m) => m.id === ng.id).flatMap((m) => m.khoa) : [];
      const conLai = khoa.reduce((s, k) => ` ${s} `.replace(` ${k} `, ' ').trim(), cau);
      const noi = noiGan(conLai, run, world) ?? timDoi(conLai, ba, 'noi');
      if (ng && noi) {
        if (noi.id !== run.place) viec.push({ lenh: 'di', cau, doi: noi });
        viec.push({ lenh: can === 'nguoi' && lenh ? lenh : 'tim', cau, doi: ng, tai: true });
        truoc = ng;
        continue;
      }
      if (noi && !ng && (!lenh || lenh === 'di' || lenh === 'tim') && noi.id !== doi?.id) { doi = noi; lenh = 'di'; }
      // Nói tới thôn, trấn, thành… mà không rõ là nơi nào: không đoán (để hỏi Ollama), không đổi sang tìm người.
      else if (!noi && (!lenh || lenh === 'di' || lenh === 'tim') && NOI_RO.some((k) => co(conLai, k))) { khong.push(cau); continue; }
    }
    // Mua, dò xét, tu luyện, tĩnh dưỡng kèm nơi: "ra thị trấn gần đây mua 2 Kim Sang Dược", "về thôn bên cạnh tu luyện 1 năm":
    // tới nơi ấy trước. Bỏ tên vật khỏi câu trước khi tìm nơi.
    if (lenh === 'mua' || lenh === 'dung' || lenh === 'do_xet' || lenh === 'tu_luyen' || lenh === 'tinh_duong') {
      const conLai = doi ? ` ${cv} `.replace(` ${bo(doi.ten)} `, ' ').trim() : cau;
      const noi = noiGan(conLai, run, world) ?? timDoi(conLai, ba, 'noi');
      if (noi && noi.id !== run.place) viec.push({ lenh: 'di', cau, doi: noi });
    }
    if (!lenh) {
      if (doi?.loai === 'noi') lenh = 'di';
      else if (doi?.loai === 'nguoi') lenh = 'tim';
      else { khong.push(cau); continue; }
    }
    // "Đi đến Tiểu Vũ" là tìm người; "Tìm Nặc Đinh Thành" là đi tới nơi.
    if (lenh === 'di' && !doi) { doi = timDoi(cau, ba, 'nguoi'); if (doi) lenh = 'tim'; }
    if (lenh === 'tim' && !doi) { doi = timDoi(cau, ba, 'noi'); if (doi) lenh = 'di'; }
    // Thiếu đối tượng người: dùng người vừa nhắc ở việc trước ("tìm Tiểu Vũ và làm quen").
    if (!doi && can === 'nguoi' && truoc?.loai === 'nguoi') doi = truoc;
    if (!doi && (can === 'nguoi' || can === 'vat' || lenh === 'di' || lenh === 'tim')) { khong.push(cau); continue; }
    // Sau khi chờ người ấy tới hay tìm tại chỗ, việc tiếp với chính người ấy cũng làm tại chỗ (không chạy đi tìm nơi khác).
    const cuoiCung = viec[viec.length - 1];
    const taiCho = can === 'nguoi' && doi && cuoiCung?.doi?.id === doi.id && (cuoiCung.lenh === 'cho' || cuoiCung.tai);
    const v: Viec = { lenh, cau, ...(doi && { doi }), ...(taiCho && { tai: true }) };
    const so = soNam(cau);
    if (so !== undefined && (lenh === 'tu_luyen' || lenh === 'tinh_duong')) v.so = so;
    // "Mua 3 Kim Sang Dược", "Luyện hóa 50 tinh giao", "luyện hóa hết tinh giao", "mua Kim Sang Dược hết 2 kim": số lượng.
    if (lenh === 'mua' || lenh === 'dung') {
      const sl = soLuong(cv, doi?.ten);
      if (sl.so) v.so = Math.max(1, Math.min(lenh === 'mua' ? 99 : 9999, sl.so));
      if (lenh === 'mua' && sl.tien) v.tien = sl.tien;
      if (sl.tatCa && !sl.so) v.tatCa = true;
    }
    if (lenh === 'nhap_hoc' && co(cau, 'cong doc')) v.cong = true;
    viec.push(v);
    if (doi) truoc = doi;
  }
  return { viec, khong };
}
/** Một dòng tả việc đã hiểu. */
export const taViec = (v: Viec): string => {
  if (v.lenh === 'san' || v.lenh === 'nho_san') {
    const cung = [...(v.caDoi ? ['cả chiến đội'] : []), ...(v.cung ?? []).map((c) => c.ten)];
    return `${v.lenh === 'nho_san' ? `Nhờ ${v.thay?.ten ?? TEN_DAN[v.dan ?? 'thay']} dẫn đi săn` : 'Săn hồn thú'}${v.thu ? ` ${v.thu.ten}` : ''}${v.nam ? ` ${v.nam.toLocaleString('vi-VN')} năm` : ''}`
      + `${v.huong ? ` hướng ${TEN_HUONG[v.huong]}` : ''}${cung.length ? ` cùng ${cung.join(', ')}` : ''}${v.vua ? ' (con vừa vòng kế)' : ''}`;
  }
  // Số món: "500 …", "hết …"/"tất cả …"; tiền chi tối đa ghi sau tên.
  const mon = v.so && v.so > 1 ? `${v.so} ` : !v.so && v.tatCa && !v.tien ? (v.lenh === 'bao_kho' ? 'tất cả ' : 'hết ') : '';
  const chi = v.tien ? `, chi tối đa ${tien(v.tien)}` : v.lenh === 'bao_kho' && !v.so && v.tatCa ? ' (hết phần gia tộc còn chi được)' : '';
  if (v.lenh === 'bao_kho') return `Nhờ gia tộc điều động ${mon}${v.doi?.ten ?? ''}${chi}`;
  if (v.lenh === 'ky_tuc') return `Đưa ${v.doi?.ten ?? ''} về ký túc xá riêng`;
  if (v.lenh === 'dung') return `Dùng ${mon}${v.doi?.ten ?? ''}`;
  if (v.lenh === 'mua') return `Mua ${mon}${v.doi?.ten ?? ''}${chi}`;
  return taViecChung(v);
};
const taViecChung = (v: Viec): string => `${TEN_LENH[v.lenh]}${v.doi ? ` ${v.doi.ten}` : ''}${v.tai ? ' ở đó' : ''}${v.so ? ` ${v.so < 1 ? `${Math.round(v.so * 12)} tháng` : `${v.so} năm`}` : ''}${v.vua ? ' (con vừa vòng kế)' : ''}`;

// ---------- Làm ----------

/** Làm lần lượt các việc; dừng khi một việc không làm được, hoặc có trận, có chuyện xảy ra cần người chơi chọn. Trả các dòng báo. */
export function lamViec(game: Game, list: Viec[]): string[] {
  const out: string[] = [];
  // Hộp kết quả còn lại từ việc trước khi gõ (vd trận vừa đóng) không phải lý do dừng; chỉ hộp do lần gõ này sinh ra.
  const cu = game.outcome;
  const dung = (): string | undefined => {
    const run = game.run;
    if (!run || run.dead) return 'Kiếp này đã hết.';
    if (run.battle) return 'Vào trận.';
    if (run.active) return 'Có chuyện xảy ra trên đường.';
    if (game.outcome && game.outcome !== cu) return '';
    return undefined;
  };
  /** Bị cắt ngang (trận, chuyện trên đường, hộp kết quả): ghi lý do, trả true. */
  const catNgang = (): boolean => {
    const d = dung();
    if (d === undefined) return false;
    if (d) out.push(d);
    return true;
  };
  /** Gọi một lệnh Game; false thì ghi lý do. */
  const goi = (ok: boolean, ta: string): boolean => {
    if (!ok) { out.push(`${ta}: không được. ${game.message ?? ''}`.trim()); return false; }
    out.push(`${ta}.`);
    return true;
  };
  /** Đi tới nơi bằng được (user 2026-12-07): chưa từng tới, chưa biết đường thì hỏi đường, theo biển chỉ dẫn mà đi.
   *  Chỉ chịu khi mọi đường đều quá hiểm so với cảnh giới. Nút đi trên bản đồ vẫn theo luật khám phá. */
  const diToi = (to: string, ta: string): boolean => {
    const run = game.run!, w = game.world, plan = travelPlan(run, w, to, true);
    if (plan.block || !plan.route) { out.push(`${ta}: không được. ${plan.block ?? ''}`.trim()); return false; }
    const la = plan.route.path.slice(1).filter((id) => run.map[id] !== 'den').length;
    if (la) out.push(`Chưa từng đi đường này: hỏi đường, theo biển chỉ dẫn mà đi (${la} nơi chưa tới).`);
    return goi(game.travel(to, true), ta);
  };
  /** Tới chỗ người ấy đang ở (người đã rời đi thì báo). */
  const toiNguoi = (id: string): boolean => {
    const n: NpcState | undefined = game.run?.npcs[id];
    if (!n?.alive || n.an) { out.push(`${n?.name ?? 'Người này'} không rõ tung tích.`); return false; }
    if (n.place === game.run!.place) return true;
    const ten = game.world.place(n.place).name;
    if (!diToi(n.place, `Đi tới ${ten} tìm ${n.name}`)) return false;
    if (catNgang()) return false;
    if (game.run!.npcs[id]?.place !== game.run!.place) { out.push(`Tới nơi thì ${n.name} đã rời đi.`); return false; }
    return true;
  };
  /** Việc "tại chỗ": người ấy có ở đây không; không thì báo không thấy, không đi tìm nơi khác. */
  const coMat = (v: Viec): boolean => {
    const run = game.run!, n = run.npcs[v.doi!.id];
    if (n?.alive && !n.an && n.place === run.place) { if (v.lenh === 'tim') out.push(`Gặp ${n.name} ở ${game.world.place(run.place).name}.`); return true; }
    out.push(`Không thấy ${v.doi!.ten} ở ${game.world.place(run.place).name}.`);
    return false;
  };
  /** Tới chỗ người ấy (hoặc chỉ xét ở đây nếu là việc tại chỗ). */
  const den = (v: Viec): boolean => (v.tai ? coMat(v) : toiNguoi(v.doi!.id));
  /** Tới nơi nếu chưa ở đó; false nếu không tới được hoặc bị cắt ngang dọc đường. */
  const toiNoi = (to: string, ta: string): boolean => game.run!.place === to || (diToi(to, ta) && !catNgang());
  /** Gom người đi săn cùng: bạn trong chiến đội luôn đi theo; người quen ở nơi khác thì tới tìm; chưa quen thì làm quen. */
  const gom = (v: Viec): string[] | undefined => {
    const doi = chienDoi(game.run!).filter((x) => !x.ta), ids = v.caDoi ? doi.map((x) => x.nv ?? x.id) : [];
    for (const c of v.cung ?? []) {
      if (ids.includes(c.id)) continue;
      // Bạn trong chiến đội, hoặc người đã rủ đi cùng từ lần gõ trước (bị chuyện dọc đường cắt ngang): đang đi theo, khỏi tìm lại.
      if (doi.some((x) => x.nv === c.id || x.id === c.id) || dangDiCung(game.run!).includes(c.id)) { ids.push(c.id); continue; }
      if (!toiNguoi(c.id)) return undefined;
      if (!game.run!.npcs[c.id]?.known && !goi(game.visit(c.id), `Làm quen ${c.ten}`)) return undefined;
      out.push(`${c.ten} đi cùng ngươi.`);
      game.ghiDiCung([...dangDiCung(game.run!), c.id]);
      ids.push(c.id);
    }
    return ids;
  };
  /** Săn (bằng được): gom người đi cùng, tới bãi săn gần nhất có loài ấy (ưu tiên con vừa vòng kế khi ở bình cảnh) rồi săn. */
  const sanViec = (v: Viec, ta: string): boolean => {
    const w = game.world, loai = v.thu ? loaiThu(v.thu.id) : undefined;
    const ids = v.cung?.length || v.caDoi ? gom(v) : [];
    if (!ids) return false;
    const run = game.run!, fit = loai && atPeak(run) ? fitCap(run) : undefined;
    const noi = (fit ? noiSan(run, w, loai, fit) : undefined) ?? noiSan(run, w, loai);
    if (!noi) { out.push(`${ta}: không được. Không tìm thấy bãi săn nào ${loai ? `có ${loai.ten} ` : ''}mà đường đi vừa sức ngươi.`); return false; }
    if (!toiNoi(noi, `Đi tới ${w.place(noi).name}, ${loai ? `nơi có ${loai.ten}` : 'nơi có hồn thú'}`)) return false;
    if (!loai && !ids.length) return goi(game.hunt(!!v.vua), ta);
    return goi(game.sanLenh(loai?.id, ids), ta);
  };
  /** Nhờ dẫn săn: Giáo Hoàng (là đệ tử), trưởng lão tông mình, hay thầy học viện đang học; tới chỗ người ấy rồi nhờ. */
  const nhoViec = (v: Viec, ta: string): boolean => {
    const run = game.run!, w = game.world, n = v.thay ? run.npcs[v.thay.id] : undefined;
    const ai: NguoiDan = n?.id === 'nv.bi_bi_dong' ? 'giao_hoang' : n && run.tong && n.faction === run.tong.fac ? 'truong_lao' : n ? 'thay' : v.dan ?? 'thay';
    const thayId = (ai === 'thay' || ai === 'truong_lao') && n ? n.id : undefined, noi = noiNhoSan(run, w, ai, thayId);
    if (noi.block || !noi.place) { out.push(`${ta}: không được. ${noi.block ?? ''}`.trim()); return false; }
    if (!toiNoi(noi.place, `Đi tới ${w.place(noi.place).name} gặp ${n?.name ?? TEN_DAN[ai]}`)) return false;
    return goi(game.nhoSan(ai, v.thu!.id, v.nam, v.huong, thayId), ta);
  };
  /** Mua (bằng được): chỗ này không bán hay hết hàng thì tới tiệm gần nhất còn hàng; mua đủ số lượng nếu còn hàng, còn tiền. */
  const muaViec = (v: Viec, ta: string): boolean => {
    const id = v.doi!.id, ten = v.doi!.ten, w = game.world;
    let so = v.so ?? 1;
    if (!isHonSu()) return goi(game.mua(id), ta);
    const hang = (place: string) => hangAt(game.run!, w, place).flatMap((t) => t.hang).find((h) => h.item.id === id && h.con > 0);
    if (!hang(game.run!.place)) {
      const run = game.run!, here = w.place(run.place), chim = (pid: string) => Math.hypot(w.place(pid).x - here.x, w.place(pid).y - here.y);
      const noi = w.def.places.filter((p) => tiemAt(w, p.id).length && hang(p.id)).sort((a, b) => chim(a.id) - chim(b.id)).slice(0, 12)
        .map((p) => ({ id: p.id, plan: travelPlan(run, w, p.id, true) })).filter((x) => !x.plan.block).sort((a, b) => a.plan.years - b.plan.years)[0];
      if (!noi) { out.push(`${ta}: không được. Không tìm thấy tiệm nào còn bán ${ten}.`); return false; }
      const h = hang(noi.id)!;
      if (run.player.stones < h.gia) { out.push(`${ta}: không được. ${ten} ở ${w.place(noi.id).name} giá ${h.gia.toLocaleString('vi-VN')} kim hồn tệ, ngươi không đủ tiền.`); return false; }
      if (!toiNoi(noi.id, `Đi tới ${w.place(noi.id).name}, nơi có bán ${ten}`)) return false;
    }
    // Không nói số món: "chi tối đa N kim" thì mua chừng ấy tiền; "hết" thì mua tới khi hết hàng hoặc hết tiền.
    const gia = hang(game.run!.place)?.gia;
    if (!v.so && v.tien && gia) so = Math.max(1, Math.floor(v.tien / gia + 1e-9));
    else if (!v.so && v.tatCa) so = 99;
    let da = 0;
    for (; da < so && game.mua(id); da++);
    if (!da) return goi(false, ta);
    out.push(!v.so && (v.tien || v.tatCa) ? `Mua được ${da} ${ten}.` : da < so ? `Mua được ${da}/${so} ${ten}. ${game.message ?? ''}`.trim() : `${ta}.`);
    return true;
  };
  for (let i = 0; i < list.length; i++) {
    const v = list[i], id = v.doi?.id ?? '', ta = taViec(v);
    let ok = true;
    switch (v.lenh) {
      case 'di':
        if (game.run!.place === id) out.push(`Đang ở ${v.doi!.ten} rồi.`);
        else ok = diToi(id, ta);
        break;
      case 'tim': ok = den(v); if (ok && !v.tai) out.push(`Gặp ${v.doi!.ten}.`); break;
      case 'cho': {
        const noi = game.world.place(game.run!.place).name, kq = game.choNguoi(id);
        if (kq === 'gap') out.push(`${v.doi!.ten} đi ngang qua ${noi}, ngươi gặp được.`);
        else { out.push(kq === 'khong' ? `Chờ ở ${noi} một tháng, không thấy ${v.doi!.ten} đi qua.` : `Chờ ${v.doi!.ten}: không được. ${game.message ?? ''}`.trim()); ok = false; }
        break;
      }
      case 'lam_quen':
        ok = den(v);
        if (ok && game.run!.npcs[id]?.known) out.push(`Đã quen ${v.doi!.ten} rồi.`);
        else if (ok) ok = goi(game.visit(id), ta);
        break;
      case 'luan_ban': ok = den(v) && goi(game.spar(id), ta); break;
      case 'tang_qua': ok = den(v) && goi(game.tangQua(id), ta); break;
      case 'moi_doi': ok = den(v) && goi(game.moiVaoDoi(id), ta); break;
      case 'ket_dao_lu': ok = den(v) && goi(game.ketDaoLu(id), ta); break;
      case 'giai_doc': ok = den(v) && goi(game.giaiDoc(id), ta); break;
      case 'ky_tuc': ok = den(v) && goi(game.duaKyTuc(id), ta); break;
      case 'tu_luyen': ok = goi(game.cultivate(v.so ?? 1), taViec({ ...v, so: v.so ?? 1 })); break;
      case 'tinh_duong': ok = goi(game.rest(v.so ?? 1), taViec({ ...v, so: v.so ?? 1 })); break;
      case 'san': ok = sanViec(v, ta); break;
      case 'nho_san': ok = nhoViec(v, ta); break;
      case 'do_xet': ok = goi(game.explore(), ta); break;
      case 'nhap_hoc':
        if (v.doi && game.run!.place !== id) ok = diToi(id, `Đi tới ${v.doi.ten}`) && !catNgang();
        if (ok) ok = goi(game.nhapHoc(!!v.cong), ta);
        break;
      case 'gia_nhap':
        if (v.doi && game.run!.place !== id) ok = diToi(id, `Đi tới ${v.doi.ten}`) && !catNgang();
        if (ok) ok = goi(game.giaNhap(), ta);
        break;
      case 'hap_thu': ok = goi(game.absorb(true), ta); break;
      case 'bo_vong': ok = goi(game.absorb(false), ta); break;
      case 'mua': ok = muaViec(v, ta); break;
      case 'bao_kho': {
        // "Dùng 500 kim điều động …": số món theo tiền chi; "tất cả": hết phần gia tộc còn chi được tháng này.
        const kho = game.baoKho(), h = kho?.hang.find((x) => x.item.id === id);
        const so = v.so ?? (h && v.tien ? Math.floor(v.tien / h.gia + 1e-9) : h && v.tatCa ? Math.floor(kho!.con / h.gia + 1e-9) : 1);
        ok = goi(game.layBaoKho(id, Math.max(1, so)), ta);
        break;
      }
      case 'thuc_tinh': ok = goi(game.thucTinhViec('xem'), ta); break;
      case 'dung': ok = goi(game.useItem(id, v.so ?? (v.tatCa ? Math.max(1, game.run!.player.bag[id] ?? 0) : 1)), ta); break;
    }
    if (!ok) {
      // Bị trận, chuyện dọc đường cắt ngang giữa việc: xong việc ấy thì gõ lại, đi tiếp từ chỗ đang đứng.
      if (game.run?.battle || game.run?.active) out.push('Xong việc này thì gõ lại lệnh để làm tiếp.');
      else if (i < list.length - 1) out.push('Dừng, các việc sau chưa làm.');
      break;
    }
    const d = dung();
    if (d !== undefined) {
      if (d) out.push(d);
      if (i < list.length - 1) out.push(`Còn ${list.length - 1 - i} việc chưa làm: ${list.slice(i + 1).map(taViec).join('; ')}.`);
      break;
    }
  }
  return out;
}

/** Câu mẫu gợi ý khi không hiểu. */
export const MAU = ['Đi đến Nặc Đinh Thành', 'Tìm Tiểu Vũ và làm quen', 'Sang thôn bên cạnh tìm Tiểu Vũ', 'Tu luyện 2 năm', 'Tĩnh dưỡng 3 tháng', 'Săn hồn thú', 'Lấy 10 Tinh giao vạn năm trong bảo khố gia tộc', 'Đi săn Mạn Đà La Xà cùng Đường Tam, Tiểu Vũ', 'Nhờ thầy Đại Sư giúp săn Mạn Đà La Xà', 'Mua 2 Kim Sang Dược', 'Dò xét quanh đây', 'Luận bàn với Đường Tam', 'Tặng quà Tiểu Vũ', 'Nhập học ở Nặc Đinh Học Viện', 'Hấp thu hồn hoàn'];
