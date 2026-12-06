// Nhập hành động bằng chữ (user chốt 2026-12-07): người chơi gõ "Đi đến Nặc Đinh học viện", "Tìm Tiểu Vũ và làm quen"…
// Game tự hiểu: tách câu thành từng việc (và, rồi, sau đó, dấu phẩy), nhận động từ và tên nơi / người / vật, rồi gọi đúng lệnh của Game.
// Câu không hiểu thì main.ts hỏi Ollama trên máy (nếu đang bật) viết lại thành câu lệnh mẫu, rồi hiểu lại (lenh_ai.ts).
// Giữ nguyên các nút bấm; ô nhập chỉ là đường khác để ra cùng lệnh.
import type { Game } from './game.ts';
import type { NpcState, RunState } from './state.ts';
import type { World } from './world.ts';
import { travelPlan } from './travel.ts';
import { ITEMS } from '../data/items.ts';
import { isHonSu } from '../data/realms.ts';

/** Bỏ dấu, chữ thường, chỉ giữ chữ số và khoảng trắng: so khớp không phụ thuộc gõ dấu. */
export const bo = (s: string): string => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[đĐ]/g, 'd').toLowerCase()
  .replace(/[^a-z0-9.,\s]/g, ' ').replace(/\s+/g, ' ').trim();

export type LenhId = 'di' | 'tim' | 'lam_quen' | 'luan_ban' | 'tang_qua' | 'moi_doi' | 'ket_dao_lu' | 'giai_doc' | 'tu_luyen' | 'tinh_duong'
  | 'san' | 'do_xet' | 'nhap_hoc' | 'gia_nhap' | 'hap_thu' | 'bo_vong' | 'mua' | 'dung';
type Can = 'noi' | 'nguoi' | 'vat' | 'tuy';
/** Động từ (đã bỏ dấu), việc, loại đối tượng cần. Cụm dài xét trước. */
const DONG_TU: [string[], LenhId, Can][] = [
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
  [['su dung', 'dung', 'an', 'uong'], 'dung', 'vat'],
  [['hoi tham', 'den gap', 'di gap', 'tim gap', 'tim', 'gap', 'tham'], 'tim', 'nguoi'],
  [['di den', 'di toi', 'tro ve', 'quay ve', 'den', 'toi', 've', 'sang', 'qua', 'di'], 'di', 'noi'],
];
const TEN_LENH: Record<LenhId, string> = {
  di: 'Đi tới', tim: 'Tìm', lam_quen: 'Làm quen', luan_ban: 'Luận bàn với', tang_qua: 'Tặng quà', moi_doi: 'Mời vào chiến đội', ket_dao_lu: 'Kết đạo lữ với',
  giai_doc: 'Giải độc cho', tu_luyen: 'Tu luyện', tinh_duong: 'Tĩnh dưỡng', san: 'Săn hồn thú', do_xet: 'Dò xét quanh đây', nhap_hoc: 'Nhập học',
  gia_nhap: 'Gia nhập', hap_thu: 'Hấp thu hồn hoàn', bo_vong: 'Để hồn hoàn tan', mua: 'Mua', dung: 'Dùng',
};

export interface DoiTuong { loai: 'noi' | 'nguoi' | 'vat'; id: string; ten: string }
export interface Viec { lenh: LenhId; doi?: DoiTuong; so?: number; vua?: boolean; cong?: boolean; cau: string }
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
    out.push({ loai: 'nguoi', id: n.id, ten: n.name, khoa: [bo(n.name)], uu: (n.known ? 3000 : 0) + (n.place === run.place ? 500 : 0) - xa(n.place) / 10 });
  }
  const hs = isHonSu();
  for (const i of ITEMS) if (!!i.hs === hs) out.push({ loai: 'vat', id: i.id, ten: i.name, khoa: [bo(i.name)], uu: run.player.bag[i.id] > 0 ? 1000 : 0 });
  return out;
}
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
  for (const cau of doan) {
    const dt = dongTu(cau);
    let lenh = dt?.[1];
    const can = dt?.[2];
    // Tìm đối tượng: theo loại động từ cần; không có động từ thì nơi hay người đều được.
    let doi = can && can !== 'tuy' ? timDoi(cau, ba, can) : timDoi(cau, ba);
    // Nhập học mà chỉ khớp tên thành ("học viện ở Nặc Đinh"): đổi sang học viện mang tên thành ấy.
    if (lenh === 'nhap_hoc' && doi && !bo(doi.ten).includes('hoc vien')) {
      const goc = bo(doi.ten).split(' ').slice(0, 2).join(' ');
      const hv = ba.find((m) => m.loai === 'noi' && m.khoa[0].startsWith(goc) && m.khoa[0].endsWith('hoc vien'));
      if (hv) doi = { loai: 'noi', id: hv.id, ten: hv.ten };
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
    const v: Viec = { lenh, cau, ...(doi && { doi }) };
    const so = soNam(cau);
    if (so !== undefined && (lenh === 'tu_luyen' || lenh === 'tinh_duong')) v.so = so;
    if (lenh === 'san' && (co(cau, 'vua vong') || co(cau, 'vua voi') || co(cau, 'vua suc'))) v.vua = true;
    if (lenh === 'nhap_hoc' && co(cau, 'cong doc')) v.cong = true;
    viec.push(v);
    if (doi) truoc = doi;
  }
  return { viec, khong };
}
/** Một dòng tả việc đã hiểu. */
export const taViec = (v: Viec): string => `${TEN_LENH[v.lenh]}${v.doi ? ` ${v.doi.ten}` : ''}${v.so ? ` ${v.so < 1 ? `${Math.round(v.so * 12)} tháng` : `${v.so} năm`}` : ''}${v.vua ? ' (con vừa vòng kế)' : ''}`;

// ---------- Làm ----------

/** Làm lần lượt các việc; dừng khi một việc không làm được, hoặc có trận, có chuyện xảy ra cần người chơi chọn. Trả các dòng báo. */
export function lamViec(game: Game, list: Viec[]): string[] {
  const out: string[] = [];
  const dung = (): string | undefined => {
    const run = game.run;
    if (!run || run.dead) return 'Kiếp này đã hết.';
    if (run.battle) return 'Vào trận.';
    if (run.active) return 'Có chuyện xảy ra trên đường.';
    if (game.outcome) return '';
    return undefined;
  };
  /** Gọi một lệnh Game; false thì ghi lý do. */
  const goi = (ok: boolean, ta: string): boolean => {
    if (!ok) { out.push(`${ta}: không được. ${game.message ?? ''}`.trim()); return false; }
    out.push(`${ta}.`);
    return true;
  };
  /** Đi tới nơi. Chưa biết đường (luật khám phá: chỉ đi qua nơi đã tới) thì đi tới nơi đã biết gần đích nhất, báo dò xét tiếp. */
  const diToi = (to: string, ta: string): boolean => {
    const run = game.run!, w = game.world;
    if (!travelPlan(run, w, to).block) return goi(game.travel(to), ta);
    const dich = w.place(to), xa = (id: string) => Math.hypot(w.place(id).x - dich.x, w.place(id).y - dich.y);
    const gan = Object.keys(run.map).filter((id) => run.map[id] === 'den' && id !== run.place && !travelPlan(run, w, id).block && xa(id) < xa(run.place))
      .sort((a, b) => xa(a) - xa(b))[0];
    if (!gan) { out.push(`${ta}: chưa biết đường tới. Dò xét quanh đây để tìm đường.`); return false; }
    if (!goi(game.travel(gan), `Chưa biết đường tới ${dich.name}; đi tới ${w.place(gan).name}, nơi đã biết gần đó nhất`)) return false;
    out.push(`Dò xét quanh đây để tìm đường tiếp tới ${dich.name}.`);
    return false;
  };
  /** Tới chỗ người ấy đang ở (người đã rời đi thì báo). */
  const toiNguoi = (id: string): boolean => {
    const n: NpcState | undefined = game.run?.npcs[id];
    if (!n?.alive || n.an) { out.push(`${n?.name ?? 'Người này'} không rõ tung tích.`); return false; }
    if (n.place === game.run!.place) return true;
    const ten = game.world.place(n.place).name;
    if (!diToi(n.place, `Đi tới ${ten} tìm ${n.name}`)) return false;
    if (dung() !== undefined) return false;
    if (game.run!.npcs[id]?.place !== game.run!.place) { out.push(`Tới nơi thì ${n.name} đã rời đi.`); return false; }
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
      case 'tim': ok = toiNguoi(id); if (ok) out.push(`Gặp ${v.doi!.ten}.`); break;
      case 'lam_quen':
        ok = toiNguoi(id);
        if (ok && game.run!.npcs[id]?.known) out.push(`Đã quen ${v.doi!.ten} rồi.`);
        else if (ok) ok = goi(game.visit(id), ta);
        break;
      case 'luan_ban': ok = toiNguoi(id) && goi(game.spar(id), ta); break;
      case 'tang_qua': ok = toiNguoi(id) && goi(game.tangQua(id), ta); break;
      case 'moi_doi': ok = toiNguoi(id) && goi(game.moiVaoDoi(id), ta); break;
      case 'ket_dao_lu': ok = toiNguoi(id) && goi(game.ketDaoLu(id), ta); break;
      case 'giai_doc': ok = toiNguoi(id) && goi(game.giaiDoc(id), ta); break;
      case 'tu_luyen': ok = goi(game.cultivate(v.so ?? 1), taViec({ ...v, so: v.so ?? 1 })); break;
      case 'tinh_duong': ok = goi(game.rest(v.so ?? 1), taViec({ ...v, so: v.so ?? 1 })); break;
      case 'san': ok = goi(game.hunt(!!v.vua), ta); break;
      case 'do_xet': ok = goi(game.explore(), ta); break;
      case 'nhap_hoc':
        if (v.doi && game.run!.place !== id) ok = diToi(id, `Đi tới ${v.doi.ten}`) && dung() === undefined;
        if (ok) ok = goi(game.nhapHoc(!!v.cong), ta);
        break;
      case 'gia_nhap':
        if (v.doi && game.run!.place !== id) ok = diToi(id, `Đi tới ${v.doi.ten}`) && dung() === undefined;
        if (ok) ok = goi(game.giaNhap(), ta);
        break;
      case 'hap_thu': ok = goi(game.absorb(true), ta); break;
      case 'bo_vong': ok = goi(game.absorb(false), ta); break;
      case 'mua': ok = goi(game.mua(id), ta); break;
      case 'dung': ok = goi(game.useItem(id), ta); break;
    }
    if (!ok) { if (i < list.length - 1) out.push('Dừng, các việc sau chưa làm.'); break; }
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
export const MAU = ['Đi đến Nặc Đinh Thành', 'Tìm Tiểu Vũ và làm quen', 'Tu luyện 2 năm', 'Tĩnh dưỡng 3 tháng', 'Săn hồn thú', 'Dò xét quanh đây', 'Luận bàn với Đường Tam', 'Tặng quà Tiểu Vũ', 'Nhập học ở Nặc Đinh Học Viện', 'Hấp thu hồn hoàn'];
