// Thẻ "Trang bị · Túi đồ" của hộp Nhân vật (user 2026-12-07, bố cục theo mod Đấu La): hình nhân vật ở giữa, hồn hoàn vẽ thành
// vòng elip dưới chân (nửa xa bị thân che); cột Hồn cốt (7 ô) bên trái, cột Hồn hoàn (9 ô, có song sinh thì thêm một cột) bên phải;
// hàng ô trang bị bên dưới; lưới túi đồ bên phải, bấm ô nào thì xem ô ấy ở khung dưới lưới.
import type { Game } from '../core/game.ts';
import { boneName, fuseYears, laCanh, TACH_THUONG, TACH_YEARS, tachBlock, VI_TAC_DUNG, VI_TRI } from '../core/hon_cot.ts';
import { boneKy, describe, honKyAll } from '../core/hon_ky.ts';
import { ringColor } from '../core/hon_su.ts';
import type { RunState } from '../core/state.ts';
import { voHon } from '../core/thuc_tinh.ts';
import { COT_RIENG } from '../data/hon_su/cot_rieng.ts';
import { TEN_HUONG } from '../data/hon_su/kieu.ts';
import { SKILLS } from '../data/skills.ts';
import { boHinhTa, hinhTa } from '../core/truyen.ts';
import { animeHtml, matAnimeHtml, portraitHtml, spriteHtml } from './battle.ts';
import { btn, esc, years } from './html.ts';
import { itemSvg } from './vat.ts';

const ANH_MAU: Record<string, string> = { 'trắng': 'trang', 'vàng': 'vang', 'tím': 'tim', 'đen': 'den', 'đỏ': 'do' };
/** Ảnh hồn hoàn theo niên hạn (ảnh lấy từ mod Đấu La, public/hs/vong). */
const anhVong = (nam: number): string => `hs/vong/${ANH_MAU[ringColor(nam)]}.webp`;
const VI_NGAN = ['Đầu', 'Thân', 'Tả tý', 'Hữu tý', 'Tả thối', 'Hữu thối', 'Ngoại phụ'];
/** Ô trang bị: ba loại đồ đang có (vũ khí, giáp, hồn đạo khí) và các ô của mod chưa có loại đồ (để trống). */
const O_DO: readonly [string, string][] = [['vu_khi', 'Vũ khí'], ['giap', 'Giáp'], ['tru_vat', 'Trữ vật'], ['di_hoa', 'Dị hỏa'], ['dan_lo', 'Đan lô'], ['dinh', 'Đỉnh'], ['phuong_tien', 'Phương tiện'], ['hdk', 'Hồn đạo khí']];
const fmt = (n: number): string => n.toLocaleString('vi-VN');
/** Một ô bấm được: data-act="chon" để xem ở khung chi tiết. */
const o = (chon: string, dang: string, ruot: string, lop: string, nhan: string): string =>
  `<button type="button" class="tb-o ${lop}${chon === dang ? ' dang' : ''}" data-act="chon" data-arg="${esc(chon)}" aria-label="${esc(nhan)}" title="${esc(nhan)}">${ruot}</button>`;

/** vatChiTiet: dòng vật phẩm có nút (Dùng, Đeo / Tháo, Bán…) như ở Hành trang (main.ts). */
export function trangBiHtml(game: Game, run: RunState, chon: string, vatChiTiet: (id: string) => string): string {
  const p = run.player, hs = p.hs;
  // Hình nhân vật và hồn hoàn dưới chân: vòng 1 nhỏ nhất, mỗi vòng sau rộng hơn.
  const vong = hs?.rings ?? [];
  const elip = vong.map((r, i) => {
    const style = `width:${150 + i * 30}px`;
    return `<img class="tb-vong sau" src="${anhVong(r.nam)}" alt="" style="${style}"><img class="tb-vong truoc" src="${anhVong(r.nam)}" alt="" style="${style}">`;
  }).join('');
  // Hình anime (mẫu đã chọn, theo tuổi) nếu có, không thì hình pixel; dáng ngồi thiền (user 2026-12-07). Dáng ngồi chỉ cao
  // khoảng nửa ô hình nên vẽ ô lớn hơn. Hàng mặt nhỏ phía trên để đổi mẫu (chỉ đổi hình).
  const anime = hinhTa(p, run.year), mau = hs ? boHinhTa(p.gender) : [];
  const chonMau = mau.length ? `<div class="tb-mau" role="group" aria-label="Mẫu hình">${mau.map((b, i) => {
    const id = hinhTa({ hinhBo: b, born: p.born }, run.year);
    return `<button type="button" data-act="doihinh" data-arg="${b}" aria-pressed="${p.hinhBo === b}" title="Mẫu ${i + 1}">${matAnimeHtml(id)}</button>`;
  }).join('')}<button type="button" data-act="doihinh" data-arg="" aria-pressed="${!p.hinhBo}" title="Hình điểm ảnh">${portraitHtml(p.path, p.gender, p.realm)}</button></div>` : '';
  const hinh = `<div class="tb-hinh">${elip}<span class="tb-nguoi">${anime ? animeHtml(anime, 'thien', 330) : spriteHtml(p.path, p.gender, 'thien', 3)}</span>${chonMau}</div>`;
  let cotTrai = '', cotPhai = '', duoi = '';
  if (hs) {
    const cot = hs.cot ?? [];
    cotTrai = `<div class="tb-cot"><p class="tb-tieu">Hồn cốt ${cot.filter(Boolean).length}/7</p>${VI_NGAN.map((ten, i) => {
      const c = cot[i];
      return o(`c:${i}`, chon, c ? `<span class="tb-xuong" style="border-color:${mauVong(c.nam)}"></span><span class="tb-so">${esc(ten)}</span>` : esc(ten), c ? 'co' : '', `${VI_TRI[i]}${c ? `: ${boneName(c)}` : ': trống'}`);
    }).join('')}</div>`;
    const day = (list: readonly { nam: number }[], k: string, tieu: string) => `<div class="tb-cot"><p class="tb-tieu">${esc(tieu)}</p>${Array.from({ length: 9 }, (_, j) => 8 - j).map((i) => {
      const r = list[i];
      return o(`${k}:${i}`, chon, r ? `<img class="tb-o-vong" src="${anhVong(r.nam)}" alt=""><span class="tb-so">${fmt(r.nam)}</span>` : `Vòng ${i + 1}`, r ? 'co' : i === list.length ? 'ke' : '', r ? `Vòng ${i + 1}: ${fmt(r.nam)} năm` : `Vòng ${i + 1}: trống`);
    }).join('')}</div>`;
    const v1 = voHon(hs.vh), v2 = hs.vh2 ? voHon(hs.vh2) : undefined;
    cotPhai = `<div class="tb-cot-phai">${day(vong, 'h', v2 ? `${v1?.ten ?? 'Võ hồn'} ${vong.length}/9` : `Hồn hoàn ${vong.length}/9`)}${v2 ? day(hs.rings2 ?? [], 'h2', `${v2.ten} ${(hs.rings2 ?? []).length}/9`) : ''}</div>`;
    const t = hs.trang;
    duoi = `<div class="tb-do">${O_DO.map(([id, ten]) => {
      const co = id === 'vu_khi' ? t?.vu_khi : id === 'giap' ? t?.giap : id === 'hdk' ? t?.hdk?.[0] : undefined, them = id === 'hdk' && (t?.hdk?.length ?? 0) > 1 ? `<span class="tb-dem">${t!.hdk!.length}</span>` : '';
      return o(`o:${id}`, chon, co ? `${itemSvg(co, 30)}${them}` : esc(ten), co ? 'co' : ['vu_khi', 'giap', 'hdk'].includes(id) ? '' : 'khoa', `${ten}${co ? `: ${game.items.get(co)?.name ?? ''}` : ': trống'}`);
    }).join('')}</div>`;
  }
  // Túi đồ: hồn cốt đang cất và lưới ô vật, ít nhất 30 ô.
  const cotTui = (hs?.cotTui ?? []).map((c, i) =>
    o(`t:${i}`, chon, `<span class="tb-xuong" style="border-color:${mauVong(c.nam)}"></span><span class="tb-so">${esc(VI_NGAN[c.vi])}</span>`, 'co', boneName(c)));
  const tui = Object.entries(p.bag).filter(([id, n]) => n > 0 && game.items.get(id));
  const cells = [
    ...cotTui,
    ...tui.map(([id, n]) => o(`v:${id}`, chon, `${itemSvg(id, 34)}${n > 1 ? `<span class="tb-dem">${n > 999 ? `${Math.floor(n / 1000)}k` : n}</span>` : ''}`, 'co', `${game.items.get(id)!.name}${n > 1 ? ` ×${n}` : ''}`)),
  ];
  for (let i = cells.length; i < Math.max(30, Math.ceil(cells.length / 5) * 5); i++) cells.push('<span class="tb-o trong"></span>');
  return `<div class="tb">
    <div class="tb-san${hs ? '' : ' tu'}">${cotTrai}${hinh}${cotPhai}${duoi}</div>
    <div class="tb-phai"><div class="tb-tui">${cells.join('')}</div>
      <div class="tb-xem">${chiTiet(game, run, chon, vatChiTiet) || `<p class="sub">${hs ? 'Bấm một ô túi, một ô hồn cốt, hồn hoàn hay trang bị để xem.' : 'Bấm một ô túi để xem.'}</p>`}</div></div></div>`;
}

/** Màu viền cho khối hồn cốt theo niên hạn (cùng thang màu hồn hoàn). */
function mauVong(nam: number): string {
  return ({ 'trắng': '#9a958a', 'vàng': '#c9a227', 'tím': '#7a3fa0', 'đen': '#222', 'đỏ': '#b3261e' } as Record<string, string>)[ringColor(nam)];
}

function chiTiet(game: Game, run: RunState, chon: string, vatChiTiet: (id: string) => string): string {
  const [k, x] = chon.split(':'), hs = run.player.hs;
  if (k === 'v' && run.player.bag[x] > 0) return vatChiTiet(x);
  if (k === 't' && hs) {
    const i = Number(x), c = hs.cotTui?.[i];
    if (!c) return '';
    const old = hs.cot?.[c.vi];
    const why = run.dead ? 'Kiếp này đã hết.' : run.active || run.battle ? 'Đang có việc dở.' : old?.than ? `${VI_TRI[c.vi]} đã hóa thần trang, không thay được.` : '';
    const them = c.rieng && COT_RIENG[c.rieng] ? ` <span class="good">${esc(COT_RIENG[c.rieng].tac)}</span>` : laCanh(c) ? ' <span class="good">dạng cánh: bay được</span>' : '';
    return `<p><b>${esc(boneName(c))}</b>${them}</p>
      <p class="sub">${VI_TRI[c.vi]}: tăng ${VI_TAC_DUNG[c.vi]}. Dung hợp mất ${years(fuseYears(c.nam))}${old ? `, khối cũ (${esc(boneName(old))}) sẽ vỡ` : ''}.</p>
      <p>${btn('fuse', 'Dung hợp', !!why, !why, String(i), why)}</p>`;
  }
  if (k === 'c' && hs) {
    const i = Number(x), c = hs.cot?.[i];
    if (!c) return `<p><b>${VI_TRI[i]}</b>: trống.</p><p class="sub">Tăng ${VI_TAC_DUNG[i]}. Hồn cốt rơi từ hồn thú nghìn năm trở lên (10 vạn năm trở lên chắc chắn); bấm khối hồn cốt trong túi đồ bên phải hoặc thẻ Căn cơ để dung hợp.</p>`;
    const used = new Set([...honKyAll(hs).chinh, ...honKyAll(hs).song].map((h) => h.id));
    const mine = boneKy(hs.cot ?? [], used).filter((h) => h.ring === c);
    const them = c.rieng && COT_RIENG[c.rieng] ? ` <span class="good">${esc(COT_RIENG[c.rieng].tac)}</span>` : laCanh(c) ? ' <span class="good">dạng cánh: bay được</span>' : '';
    const why = run.active || run.battle ? 'Đang có việc dở.' : tachBlock(run, i) ?? '';
    return `<p><b>${esc(boneName(c))}</b>${them}</p>
      <p class="sub">${VI_TRI[i]}: tăng ${VI_TAC_DUNG[i]}.</p>
      ${mine.map((h) => `<p>Hồn kỹ <b>${esc(h.ten)}</b>: ${esc(describe(SKILLS[h.id]))}</p>`).join('')}
      <p><span class="sub">Tự tách: thương thế +${TACH_THUONG.tu[i]}, mất ${years(TACH_YEARS)}.</span> ${btn('tach', 'Tách', !!run.dead || !!why, false, String(i), why)}</p>`;
  }
  if ((k === 'h' || k === 'h2') && hs) {
    const i = Number(x), list = k === 'h' ? hs.rings : hs.rings2 ?? [], r = list[i];
    if (!r) return `<p><b>Vòng ${i + 1}</b>: chưa có hồn hoàn.</p>`;
    const { chinh, song } = honKyAll(hs), ky = (k === 'h' ? chinh : song).find((h) => h.vong === i + 1);
    return `<p><img class="tb-o-vong" src="${anhVong(r.nam)}" alt=""> <b>Vòng ${i + 1}</b>: hồn hoàn ${ringColor(r.nam)} ${fmt(r.nam)} năm <span class="sub">của ${esc(r.ten || 'hồn thú')}, hướng ${TEN_HUONG[r.huong]}</span></p>${ky ? `<p><span class="sub">${esc(ky.thu)}:</span> <b>${esc(ky.ten)}</b>. ${esc(describe(SKILLS[ky.id]))}</p>` : ''}`;
  }
  if (k === 'o' && hs) {
    const t = hs.trang, ids = x === 'vu_khi' ? [t?.vu_khi] : x === 'giap' ? [t?.giap] : x === 'hdk' ? t?.hdk ?? [] : [];
    const co = ids.filter((id): id is string => !!id && run.player.bag[id] > 0);
    const ten = O_DO.find(([id]) => id === x)?.[1] ?? '';
    if (co.length) return co.map(vatChiTiet).join('');
    return ['vu_khi', 'giap', 'hdk'].includes(x) ? `<p><b>${ten}</b>: chưa đeo. Bấm một món trong túi để đeo.</p>` : `<p><b>${ten}</b>: chưa có đồ loại này.</p>`;
  }
  return '';
}
