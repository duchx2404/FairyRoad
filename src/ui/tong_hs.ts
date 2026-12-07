// Giao diện tông môn hồn sư và Võ Hồn Điện (đợt H5d).
import type { Game } from '../core/game.ts';
import { BAC_TONG, BAC_VHD, CAN_TONG, CAN_VHD, HO_SAN_CONG, KHACH_CAP, KHACH_TT, luongThang, tenBac, tongTen, VIEC_KY, VIEC_MOI_KY } from '../core/tong_hs.ts';
import type { RunState } from '../core/state.ts';
import { tien } from '../core/tien.ts';
import { hoSanForm } from './hoc_vien.ts';
import { btn, esc, years } from './html.ts';

export function tongSection(game: Game, run: RunState): string {
  const world = game.world, info = game.tongInfo(), mine = tongTen(run, world);
  if (!info) return mine ? `<section><h2>Tông môn</h2><p>${esc(mine)}.</p></section>` : '';
  const d = info.d, vhd = d.loai === 'vhd', ten = vhd && world.place(run.place).name !== d.fac.name ? `Phân điện Võ Hồn Điện ở ${world.place(run.place).name}` : d.fac.name;
  let s = `<section><h2>${esc(ten)}</h2>`;
  const bac = vhd ? BAC_VHD : BAC_TONG, can = vhd ? CAN_VHD : CAN_TONG;
  if (!info.member) {
    s += `<p class="sub">Bậc: ${bac.map((b, i) => `${b}${i ? ` (${can[i][0]} công tích, cấp ${can[i][1]})` : ''}`).join(' → ')}. Cống hiến để đổi đồ, công tích để lên bậc; nhận việc tùy ý, tối đa ${VIEC_MOI_KY} việc mỗi ${VIEC_KY} năm; bổng lộc hằng tháng.</p>`;
    if (mine) s += `<p class="sub">Ngươi đang ở: ${esc(mine)}.</p>`;
    const label = info.cach === 'khao' ? 'Thi khảo hạch (1 tháng)' : info.cach === 'khach' ? 'Xin làm khách khanh' : info.cach === 'toc' ? 'Về tộc, ghi tên' : 'Gia nhập Võ Hồn Điện';
    if (info.cach === 'khach') s += `<p class="sub">Thượng tam tông chỉ nhận người trong tộc; người ngoài đủ mạnh (từ cấp ${KHACH_CAP}) hoặc đủ thiên tài (tiên thiên từ ${KHACH_TT}) thì làm khách khanh.</p>`;
    if (info.cach === 'khao') s += '<p class="sub">Khảo hạch: đấu một trận với đệ tử ngang cấp, không mất mạng; thua thì sang năm thi lại.</p>';
    s += btn('tongvao', label, !!info.block, !info.block, '', info.block);
    if (info.block) s += `<p class="sub">${esc(info.block)}</p>`;
    return `${s}</section>`;
  }
  const t = run.tong!, up = game.thangBlock();
  s += `<p>Ngươi là <b>${esc(tenBac(t, world))}</b>. Cống hiến <b>${t.congHien}</b>, công tích <b>${t.congTich}</b>. Bổng lộc ${tien(luongThang(t, d))} mỗi tháng.</p>`;
  if (!t.khach) s += `${btn('tongthang', 'Xin lên bậc', !!up, !up, '', up)}${up ? `<p class="sub">${esc(up)}</p>` : ''}`;
  s += `${btn('tongroi', 'Rời tông', !!run.active || !!run.battle, false)} <span class="sub">Rời tông thì mất hết cống hiến.</span></section>`;
  const viec = game.viecList();
  if (viec.length) s += `<section><h2>Việc</h2><p class="sub">Tùy ý: muốn thì nhận, không làm cũng không bị phạt, bổng lộc vẫn đủ. Mỗi ${VIEC_KY} năm nhận tối đa ${VIEC_MOI_KY} việc.</p><ul>${viec.map((v) => `<li><span><b>${esc(v.ten)}</b> <span class="sub">+${v.cong} cống hiến và công tích${v.years ? `, ${years(v.years)}` : ''}</span><br><span class="sub">${esc(v.about)}</span>${v.block ? `<span class="ly">${esc(v.block)}</span>` : ''}</span><span class="acts doc">${btn('tongviec', 'Nhận việc', !!v.block, !v.block, v.id, v.block)}</span></li>`).join('')}</ul></section>`;
  const kho = game.khoTong();
  if (kho.length) s += `<section><details><summary><b>Kho ${vhd ? 'Võ Hồn Điện' : 'tông'}</b> <span class="sub">đổi bằng cống hiến</span></summary><ul>${kho.map((h) => `<li><span>${esc(h.ten)} <span class="sub">${h.cong} cống hiến</span></span><span class="acts doc">${btn('tongdoi', 'Đổi', !!h.block, false, h.id, h.block)}</span></li>`).join('')}</ul></details></section>`;
  const hs = game.hoSanInfo();
  if (hs) s += hoSanForm(run, 'Nhờ trưởng lão hộ săn', hs.thay, hs.cap, hs.loai, hs.block, 'tl', 'tonghosan', `Trưởng lão đánh con thú trọng thương trước, ngươi ra đòn quyết định; thua thì được kéo ra. ${t.khach ? 'Khách khanh không mất cống hiến.' : `Mất ${HO_SAN_CONG} cống hiến.`}`);
  return s;
}
