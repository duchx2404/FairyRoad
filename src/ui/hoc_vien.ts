// Giao diện học viện (thế giới hồn sư, đợt H5c): nhập học, thầy dẫn săn, bảng xếp hạng, chiến đội, Đại tái.
import type { Game } from '../core/game.ts';
import { chienDoi, DAI_TAI_TUOI, DOI, HOC_BONG, HOC_PHI, hocVienAt, THAY_SAN_TIME, TEN_BAC, thoiGian, TUOI_RA, VONG, xepHang } from '../core/hoc_vien.ts';
import { gioiHan } from '../core/hon_su.ts';
import { age, type RunState } from '../core/state.ts';
import { TEN_HUONG, type HonThuCoTen, type HonThuDef } from '../data/hon_su/kieu.ts';
import { REALMS } from '../data/realms.ts';
import { btn, esc, ngayThang, years } from './html.ts';

const fmt = (n: number): string => Math.round(n).toLocaleString('vi-VN');

/** Phần học viện ở bảng Nơi chốn: chỗ đang đứng là học viện, hoặc đang học ở nơi khác. */
export function hocVienSection(game: Game, run: RunState): string {
  const world = game.world, hv = run.hv, d = hocVienAt(world, run.place);
  if (hv && hv.place !== run.place) {
    return `<section><h2>Học viện</h2><p>Ngươi đang học ${TEN_BAC[hv.bac]} ở <b>${esc(world.place(hv.place).name)}</b>.</p><p class="sub">Rời trường từ ${ngayThang(hv.seen)}. Vắng bao lâu cũng giữ tên; về trường thì tu nhanh hơn và nhờ thầy được.</p></section>`;
  }
  if (!d) return hv ? '' : diHocSection(game);
  if (!hv) {
    const info = game.nhapHocInfo();
    if (!info) return '';
    const bac = info.bac, day = d.tu === d.den ? TEN_BAC[d.tu] : `${TEN_BAC[d.tu]} và ${TEN_BAC[d.den]}`;
    let s = `<section><h2>${esc(d.fac.name)}</h2><p class="sub">Dạy ${day}. Ra trường: sơ cấp ${TUOI_RA[1]} tuổi, trung cấp ${TUOI_RA[2]}, cao cấp ${TUOI_RA[3]}.</p>`;
    if (bac) s += `<p>Ngươi vào được ${TEN_BAC[bac]}. ${HOC_PHI[bac] ? `Học phí ${HOC_PHI[bac]} kim hồn tệ một năm.` : `Không học phí, học bổng ${HOC_BONG[bac]} kim hồn tệ một năm.`}</p>`;
    s += btn('hvvao', `Nhập học${bac && HOC_PHI[bac] ? ` (${HOC_PHI[bac]} kim hồn tệ)` : ''}`, !!info.block, !info.block, '', info.block);
    if (d.tu === 1) s += btn('hvvao', 'Làm công độc sinh', !!info.congBlock, false, 'cong', info.congBlock);
    if (info.block) s += `<p class="sub">${esc(info.block)}</p>`;
    return `${s}</section>`;
  }
  // Đang học ở đây.
  let s = `<section><h2>${esc(d.fac.name)}</h2><p>Ngươi đang học ${TEN_BAC[hv.bac]}${hv.cong ? ' (công độc sinh)' : ''} từ ${ngayThang(hv.vao)}, ra trường năm ${TUOI_RA[hv.bac]} tuổi (còn ${years(Math.max(0, TUOI_RA[hv.bac] - age(run)))}).</p>`;
  s += `<p class="sub">Tu luyện ở trường nhanh hơn. Đi xa bao lâu cũng vẫn giữ tên.</p>${btn('hvthoi', 'Xin thôi học', !!run.active || !!run.battle)}</section>`;
  s += thaySection(game, run);
  s += xepHangSection(game, run);
  return s;
}

/** Thư tiến cử ở thôn quê nhà sau lễ thức tỉnh: đi học sơ cấp gần nhất (công độc sinh hoặc đóng học phí), hoặc ở nhà. */
function diHocSection(game: Game): string {
  const t = game.diHocInfo();
  if (!t) return '';
  const world = game.world, noi = world.place(t.d.place), ai = t.chapSu ? `Chấp sự Võ Hồn Điện ${esc(t.chapSu)}` : 'Chấp sự Võ Hồn Điện';
  const nuoc = world.regionName(noi.region);
  let s = `<section><h2>Thư tiến cử đi học</h2><p>${ai} làm lễ thức tỉnh xong, để lại cho ngươi một lá thư tiến cử vào <b>${esc(t.d.fac.name)}</b>${nuoc ? ` (${esc(nuoc)})` : ''}, cách ${fmt(t.route.len)} dặm, đi chừng ${esc(thoiGian(t.years))}.</p>`;
  s += `<p class="sub">Trẻ nhà nghèo có hồn lực được làm công độc sinh: không mất học phí, đổi lại làm việc vặt trong trường, tu chậm hơn người đóng học phí một chút. Ở trường tu nhanh hơn ở nhà, có thầy dẫn đi săn hồn hoàn.</p>`;
  s += btn('dihoc', 'Đi làm công độc sinh', !!t.congBlock, !t.congBlock, 'cong', t.congBlock);
  s += btn('dihoc', `Đóng học phí vào học (${HOC_PHI[1]} kim hồn tệ một năm)`, !!t.block, false, 'phi', t.block);
  s += btn('dihoc', 'Ở nhà tự tu', false, false, 'khong');
  // Lý do chung (tuổi, cấp...) nằm ở congBlock; còn lại chỉ là thiếu học phí.
  if (t.congBlock) s += `<p class="sub">${esc(t.congBlock)}</p>`;
  else if (t.block) s += `<p class="sub">Đóng học phí: ${esc(t.block)}</p>`;
  return `${s}</section>`;
}

function thaySection(game: Game, run: RunState): string {
  const t = game.thaySanInfo();
  if (!t?.thay) return '';
  return hoSanForm(run, 'Nhờ thầy dẫn đi săn', t.thay, t.cap, t.loai, t.block, 'thay', 'thaysan', 'Thầy đánh con thú trọng thương trước, ngươi ra đòn quyết định; thua thì thầy kéo ra, không mất mạng.');
}
/** Khung chọn loài, hướng hồn hoàn, niên hạn khi có người lớn dẫn đi săn (thầy học viện, trưởng lão tông môn). Ô chọn có mã `${id}_loai`, `${id}_nam`. */
export function hoSanForm(run: RunState, title: string, thay: { ten: string; realm: number }, cap: number, loai: readonly HonThuDef[], block: string | undefined, id: string, act: string, note: string, ten: readonly HonThuCoTen[] = []): string {
  let s = `<section><h2>${esc(title)}</h2><p><b>${esc(thay.ten)}</b>${thay.ten.includes('(') ? '' : ` (${REALMS[Math.floor(thay.realm)]?.n ?? ''})`} đưa được tới hồn thú ${fmt(cap)} năm. ${esc(note)}</p>`;
  if (block) return `${s}<p class="sub">${esc(block)}</p></section>`;
  // Mỗi lựa chọn mang khoảng niên hạn của nó (data-min, data-max): ô niên hạn không vượt khoảng của loài đang chọn (main.ts chinhNam).
  const opts = loai.flatMap((l) => l.huong.map((h) => {
    const hi = Math.min(l.nam[1], cap);
    return `<option value="${l.id}|${h}" data-min="${l.nam[0]}" data-max="${hi}">${esc(l.ten)}, ${TEN_HUONG[h]} (${fmt(l.nam[0])} tới ${fmt(hi)} năm)</option>`;
  })).join('')
    // Hồn thú có tên người dẫn tìm tới được (core/hoc_vien.ts conTenDuoc): niên hạn cố định, hướng theo loài.
    + (ten.length ? `<optgroup label="Hồn thú có tên (niên hạn cố định)">${ten.map((t) => `<option value="ten:${t.id}" data-min="${t.nam}" data-max="${t.nam}">${esc(t.ten)}, ${fmt(t.nam)} năm (${esc(t.vung)})</option>`).join('')}</optgroup>` : '');
  const k = (run.player.hs?.rings.length ?? 0) + 1, an = gioiHan(run.player, k), dau = loai[0];
  // Mặc định: mức an toàn của vòng kế, nhưng trong khoảng niên hạn của lựa chọn đầu.
  const mac = dau ? Math.max(dau.nam[0], Math.min(an, dau.nam[1], cap)) : Math.min(an, cap);
  s += `<p class="sub">Vòng ${k} an toàn tới ${fmt(an)} năm; chọn cao hơn thì hấp thu có thể hỏng.</p>`;
  s += `<p><label>Loài và hướng hồn hoàn <select id="${id}_loai" class="ho-san-loai">${opts}</select></label></p><p><label>Niên hạn <input id="${id}_nam" type="number" step="1" min="${dau?.nam[0] ?? 10}" max="${dau ? Math.min(dau.nam[1], cap) : cap}" data-an="${an}" value="${mac}"></label></p>`;
  s += btn(act, `Đi săn (${years(THAY_SAN_TIME)})`, false, true);
  return `${s}</section>`;
}

/** Chiến đội tự chọn: hiện ở mọi nơi khi đã có đồng đội. */
export function chienDoiSection(run: RunState): string {
  const doi = chienDoi(run);
  if (doi.length < 2) return '';
  return `<section><h2>Chiến đội (${doi.length}/${DOI})</h2><ul>${doi.map((x) => `<li><span><b>${esc(x.ten)}</b> <span class="sub">${x.ta ? 'ngươi, ' : ''}cấp ${x.level}, ${Math.floor(run.year - x.born)} tuổi</span></span>${x.ta ? '' : `<span class="acts doc">${btn('roidoi', 'Cho rời đội', !!run.dead || !!run.battle, false, x.id)}</span>`}</li>`).join('')}</ul></section>`;
}

function xepHangSection(game: Game, run: RunState): string {
  const list = xepHang(run, game.world), rank = list.findIndex((x) => x.ta) + 1, info = game.daiTaiInfo(), inDoi = new Set((run.doi ?? []).map((x) => x.id));
  let s = `<section><h2>Học viên trong trường</h2><p>Ngươi đứng thứ <b>${rank}</b> trên ${list.length} học viên. Mời bạn học vào chiến đội (tối đa ${DOI} người kể cả ngươi); đồng đội đi theo ngươi kể cả khi ra trường.</p><ul>`;
  s += list.slice(0, Math.max(12, rank)).map((x) => {
    const why = x.ta || inDoi.has(x.id) ? undefined : game.moiBlock(x.id);
    const act = x.ta ? '' : inDoi.has(x.id) ? '<span class="an">trong chiến đội</span>' : btn('moidoi', 'Mời vào đội', !!why, false, x.id, why);
    return `<li${x.ta ? ' class="tot"' : ''}><span>${esc(x.ten)} <span class="sub">cấp ${x.level}, ${Math.floor(run.year - x.born)} tuổi</span></span><span class="acts doc">${act}</span></li>`;
  }).join('');
  s += '</ul>';
  if (info) {
    s += `<h3>Đại tái tinh anh hồn sư toàn đại lục</h3><p class="sub">Năm năm một kỳ; chiến đội tự chọn đủ ${DOI} người, ai cũng từ ${DAI_TAI_TUOI} tuổi trở xuống. Ba vòng loại, bán kết, chung kết; vô địch được hồn cốt.</p>`;
    if (info.block) s += `<p class="sub">${esc(info.block)}</p>`;
    else s += btn('daitai', `Lên đài: ${VONG[info.vong]}`, false, true);
  }
  return `${s}</section>`;
}
