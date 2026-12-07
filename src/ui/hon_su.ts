// Giao diện riêng của thế giới hồn sư: thẻ Võ hồn, thẻ Tu luyện, hộp hồn hoàn, phần thức tỉnh trong hộp tạo nhân vật.
import { atPeak, healYears, noHonLuc, speed, speedSources, TU_NGOAI } from '../core/cultivation.ts';
import { HO_DAO_TOI, hoDao } from '../core/ho_dao.ts';
import { moTa, TUOI_THUC } from '../core/le_thuc_tinh.ts';
import { cungPhungSan, kyTucOf, oKyTuc, thanhTu } from '../core/ky_tuc.ts';
import { hoSanForm } from './hoc_vien.ts';
import { conTenDuoc } from '../core/hoc_vien.ts';
import type { Game } from '../core/game.ts';
import { gioiHan, MAX_RINGS, namToRealm, ringColor, vungOf, type Day } from '../core/hon_su.ts';
import type { NpcState, RunState } from '../core/state.ts';
import { tien } from '../core/tien.ts';
import { voHon, XUAT_THAN, xuatThanName, type HonSu } from '../core/thuc_tinh.ts';
import type { World } from '../core/world.ts';
import { TEN_HUONG, TEN_NHOM, TEN_PHAM, type VoHonDef } from '../data/hon_su/kieu.ts';
import { hsLevel, realmName, REALMS } from '../data/realms.ts';
import { SKILLS } from '../data/skills.ts';
import { HON_THU, HON_THU_CO_TEN } from '../data/hon_su/hon_thu.ts';
import { boneKy, describe, dinhVi, honKyAll, ringBody, ROW_NAME, rowOf, type HonKy } from '../core/hon_ky.ts';
import { tronChance } from '../core/battle.ts';
import { cucHan, HON_DAN_K, HON_DAN_MAX, HON_DAN_YEARS, honDanK, honDanOf, honDanPlan, HONG_THUONG, thanVi } from '../core/hon_dan.ts';
import { COT_RIENG } from '../data/hon_su/cot_rieng.ts';
import { boneName, fuseYears, laCanh, OAN_CHET, TACH_THUONG, TACH_YEARS, tachBlock, tinhThan, VI_TAC_DUNG, VI_TRI } from '../core/hon_cot.ts';
import { btn, esc, num, pct, years } from './html.ts';
import { goiYTen, THAN_CACH_THAO, THAN_CACH_YEARS, THAN_LUC, thanCachPlan } from '../core/than_cach.ts';
import { ITEM } from '../data/items.ts';

const RING_CSS: Record<string, string> = { trắng: '#a9a294', vàng: '#e0b43c', tím: '#8a4fc0', đen: '#26222b', đỏ: '#c8322d' };
const dot = (nam: number): string => `<i class="hh" style="display:inline-block;width:.8em;height:.8em;border-radius:50%;border:2px solid ${RING_CSS[ringColor(nam)]};vertical-align:-.1em"></i>`;
const fmt = (n: number): string => n.toLocaleString('vi-VN');
export const ttText = (tt: number): string => String(tt).replace('.', ',');

/** Một dòng võ hồn: tên, phẩm, loại, hướng hợp. */
export function voHonLine(v: VoHonDef): string {
  const pham = v.tt20 ? 'Đỉnh cấp · Cấp thần' : TEN_PHAM[v.pham];
  return `<b>${esc(v.ten)}</b> <span class="sub">${pham}, ${TEN_NHOM[v.nhom].toLowerCase()}; hợp ${v.hop.map((h) => TEN_HUONG[h]).join(', ')}</span>`;
}
/** Phần thức tỉnh trong hộp tạo nhân vật. */
export function awakenHtml(run: RunState, world: World): string {
  const p = run.player, hs = p.hs!, xt = p.origin.replace(/^hs:/, ''), v = voHon(hs.vh)!, v2 = hs.vh2 ? voHon(hs.vh2) : undefined;
  // Kiếp bắt đầu 5 tuổi: đầu kiếp không thấy võ hồn; sáu tuổi làm lễ thức tỉnh trong game (đổi, mua được lúc ấy).
  if (hs.chuaThuc) return `<p><b class="cr-ten">${esc(xuatThanName(xt, hs.toc))}</b><br>${esc(XUAT_THAN[xt]?.about ?? '')}</p>
    <p>Sinh ở <b>${esc(world.place(run.place).name)}</b>, năm nay 5 tuổi. Trong túi có ${tien(p.stones)} hồn tệ.</p>
    <p class="sub">Sang năm (năm ${Math.ceil(p.born + TUOI_THUC)}), sáu tuổi, làm lễ thức tỉnh: lúc ấy mới biết võ hồn, tiên thiên hồn lực; chưa ưng thì đổi hoặc mua võ hồn khác.</p>`;
  return `<p><b class="cr-ten">${esc(xuatThanName(xt, hs.toc))}</b><br>${esc(XUAT_THAN[xt]?.about ?? '')}</p>
    <p>Sinh ở <b>${esc(world.place(run.place).name)}</b>, năm nay 6 tuổi. Trong túi có ${tien(p.stones)} hồn tệ.</p>
    <p>Lễ thức tỉnh: võ hồn ${voHonLine(v)}${v2 ? `<br>Song sinh võ hồn: ${voHonLine(v2)}` : ''}</p>
    <p>Tiên thiên hồn lực <b>${ttText(hs.tt)}</b> cấp.${hs.tt === 0 ? ' <span class="mark">Không có hồn lực: sống như phàm nhân, phải có cơ duyên mới tu luyện được.</span>' : ''}</p>`;
}

/** Thẻ Võ hồn: võ hồn, tiên thiên, các vòng hồn hoàn. */
export function voHonTab(run: RunState): string {
  // Chưa thức tỉnh (kiếp bắt đầu 5 tuổi): chưa có võ hồn, không lộ kết quả gieo sẵn.
  if (run.player.hs?.chuaThuc) return `<section><h2>Võ hồn</h2><p>Chưa thức tỉnh võ hồn.</p><p class="sub">Sáu tuổi (năm ${Math.ceil(run.player.born + TUOI_THUC)}) làm lễ thức tỉnh ở mục Lễ thức tỉnh, màn Nơi chốn.</p></section>`;
  const p = run.player, hs: HonSu = p.hs!, v = voHon(hs.vh)!, v2 = hs.vh2 ? voHon(hs.vh2) : undefined, k = hs.rings.length + 1;
  const { chinh, song } = honKyAll(hs), k2 = (hs.rings2?.length ?? 0) + 1, ttl = tinhThan(p), body = ringBody(hs.rings, hs.rings2);
  const list = (ky: HonKy[], vh: VoHonDef, none: string) => ky.length
    ? ky.map(({ ring: r, id, thu, ten, power, vong }) => `<div style="margin:.5em 0"><p>${dot(r.nam)} <b>Vòng ${vong}:</b> hồn hoàn ${ringColor(r.nam)} ${fmt(r.nam)} năm <span class="sub">của ${esc(r.ten || 'hồn thú')}, hướng ${TEN_HUONG[r.huong]}</span></p>
        <p style="margin-left:1.2em"><span class="sub">${esc(thu)}:</span> <b>${esc(ten)}</b>. ${esc(describe(SKILLS[id]))} <span class="sub">${SKILLS[id].cost} hồn lực${SKILLS[id].cooldown ? `, nghỉ ${SKILLS[id].cooldown} hiệp` : ''}, uy ×${num(power, 2)}${vh.hop.includes(r.huong) ? ', hợp võ hồn' : ''}</span></p></div>`).join('')
    : `<p class="sub">${none}</p>`;
  return `<section><h2>Võ hồn</h2><p>${voHonLine(v)}</p>${v2 ? `<p>Song sinh: ${voHonLine(v2)}</p>` : ''}
    <p class="sub">Tiên thiên hồn lực ${ttText(hs.tt)} cấp. Hồn lực hiện tại: cấp ${hsLevel(p.realm, p.stage)}.</p>
    <p>Tinh thần lực <b>${ttl.tong}</b> <span class="sub">(thiên phú ${ttl.goc}, cảnh giới +${ttl.canh}${ttl.cot ? `, hồn cốt +${ttl.cot}` : ''}). Đọ với địch khi trúng hoặc ra chiêu mê hoặc, hoảng sợ, phong ấn; giữ thức hải trước oán niệm khi hấp thu hồn hoàn từ vạn năm. Đầu cốt tăng nhiều nhất.</span></p>
    ${honDanOf(p) ? `<p>Hồn đan <b>${honDanOf(p)}/${HON_DAN_MAX}</b>: chuẩn Thần, thân thể ×${num(honDanK(p), 2)}, hồi phục nhanh thêm 50%; phi thăng được Thần vị cấp ${thanVi(honDanOf(p))}.</p>` : ''}
    ${body > 1 ? `<p>Thân thể được hồn hoàn 10 vạn năm cải tạo: khí huyết, công, thủ <b>×${num(body, 2)}</b>. <span class="sub">Mỗi vòng từ 10 vạn năm (cả dãy song sinh) đều cải tạo; vòng càng già càng nhiều, càng nhiều vòng thì mỗi vòng thêm vào càng ít.</span></p>` : ''}
    <p>Định vị: <b>${TEN_HUONG[dinhVi(hs.vh, hs.rings)]}</b>, đứng ${ROW_NAME[rowOf(hs.vh, hs.rings)]} khi đánh cùng người khác. <span class="sub">Theo hướng chiếm nhiều nhất trong các hồn hoàn; chưa có vòng thì theo hướng hợp của võ hồn. Hàng trước hứng phần lớn đòn của địch.</span></p></section>
    <section><h2>${v2 ? `${esc(v.ten)}: hồn hoàn và hồn kỹ` : 'Hồn hoàn và hồn kỹ'} (${hs.rings.length})</h2>${list(chinh, v, 'Chưa có hồn hoàn nào, chỉ có đòn võ hồn.')}<p class="sub">Vòng ${k} hấp thu an toàn tới ${fmt(gioiHan(p, k))} năm; vượt thì có thể hỏng, hỏng thì một nửa là bạo thể.</p></section>
    ${v2 ? `<section><h2>${esc(v2.ten)} (song sinh): hồn hoàn và hồn kỹ (${hs.rings2?.length ?? 0})</h2>${list(song, v2, 'Chưa có hồn hoàn nào.')}
      <p class="sub">Dãy song sinh không dùng để qua bình cảnh, chỉ cho thêm hồn kỹ; hấp thu lúc nào cũng được nhưng không vượt số vòng của ${esc(v.ten)}. Vòng ${k2} an toàn tới ${fmt(gioiHan(p, k2))} năm.</p></section>` : ''}
    <section><p class="sub">Mỗi hồn hoàn cho một hồn kỹ: loại theo hướng của hồn hoàn, bậc theo vòng thứ mấy, sức theo niên hạn (trắng yếu nhất, đỏ mạnh nhất), hợp võ hồn thì mạnh thêm 15%. Tên hồn kỹ theo võ hồn. Vòng thứ bảy là Võ Hồn Chân Thân.</p></section>`;
}

/** Thẻ Tu luyện của hồn sư. */
export function hsCultTab(run: RunState, world: World, xacNhanChoiLai = false): string {
  const p = run.player, hs = p.hs!, dead = !!run.dead, peak = atPeak(run), none = noHonLuc(p), off = dead || peak || none;
  const k = hs.rings.length + 1, here = world.place(run.place);
  const near = peak ? world.def.places.filter((x) => vungOf(x, world)).map((x) => ({ x, d: Math.hypot(x.x - here.x, x.y - here.y) })).sort((a, b) => a.d - b.d).slice(0, 3).map((o) => o.x.name) : [];
  // Chưa thức tỉnh: không lộ tiên thiên gieo sẵn qua tốc độ tu luyện.
  const chua = !!hs.chuaThuc;
  return `<section><h2>${chua ? 'Tu luyện' : `Tốc độ tu luyện ×${num(speed(run, world), 2)}`}</h2>
    ${chua ? '' : `<p class="sub">${speedSources(run, world).map((s) => `${esc(s.label)} ×${num(s.mult, 2)}`).join(', ')}</p>`}
    <p>Căn cốt <b>${p.stats.can}</b>${gioiHanDong(run)}<br>Ngộ tính <b>${p.stats.ngo}</b><br>Tinh thần lực <b>${tinhThan(p).tong}</b><br>Khí vận <b>${p.stats.khi}</b></p>
    <p class="sub">Căn cốt là thể chất: mỗi điểm hơn kém 10 thì niên hạn hồn hoàn chịu được thêm bớt 5%; hồn hoàn từ vạn năm xét thêm tinh thần lực. Luyện hóa tinh giao thì căn cốt tăng.</p>
    ${none ? '' : `<p class="sub">Làm việc khác (đi đường, dò xét, săn, học, tĩnh dưỡng…) hồn lực vẫn tăng, bằng ${Math.round(TU_NGOAI * 100)}% tốc độ bế quan.</p>`}
    ${chua ? `<p class="msg">Chưa thức tỉnh võ hồn: sáu tuổi (năm ${Math.ceil(p.born + TUOI_THUC)}) làm lễ thức tỉnh ở mục Lễ thức tỉnh, màn Nơi chốn, rồi mới tu luyện được.</p>` : none ? '<p class="msg">Tiên thiên hồn lực bằng không: chưa tu luyện được. Phải có cơ duyên (hồn cốt, tiên thảo…) mới có hồn lực.</p>' : ''}
    ${btn('cult', 'Bế quan 1 tháng', off, !off, String(1 / 12))}${btn('cult', 'Bế quan 1 năm', off, false, '1')}${btn('cult', 'Bế quan tới bình cảnh', off, false, '100')}
    ${btn('rest', 'Tĩnh dưỡng 1 tháng', dead, false, String(1 / 12))}${btn('rest', 'Tĩnh dưỡng 1 năm', dead, false, '1')}
    ${p.injury >= 0.5 ? `<p class="sub">Thương thế ${Math.round(p.injury)}: tĩnh dưỡng ${years(healYears(p))} thì lành.</p>` : ''}</section>
  ${honDanHtml(run)}${thanCachHtml(run)}
  <section><h2>Bình cảnh</h2>${cucHan(run)
    ? `<p class="mark">Đầy cấp ${hsLevel(p.realm, p.stage)}: cực hạn của người. Không còn hồn hoàn nào nâng lên được nữa; chỉ còn ngưng tụ hồn đan.</p>`
    : peak
    ? `<p class="mark">Đã tới bình cảnh cấp ${hsLevel(p.realm, p.stage)}: cần hồn hoàn thứ ${k}. Niên hạn an toàn tới ${fmt(gioiHan(p, k))} năm.</p>
       <p class="sub">Săn hồn thú ở rừng núi có hồn thú. Gần đây: ${near.map(esc).join(', ')}.</p>`
    : `<p class="sub">Hồn lực cấp ${hsLevel(p.realm, p.stage)}, ${pct(p.progress)} tới cấp kế. Mỗi khi đầy cấp ${Math.max(10, Math.ceil(hsLevel(p.realm, p.stage) / 10) * 10)} phải hấp thu hồn hoàn mới lên tiếp.</p>`}</section>
  <section><h2>Thân thế</h2><p>${esc(xuatThanName(p.origin.replace(/^hs:/, ''), hs.toc))}.${thanhTu(run) ? ` <b>${thanhTu(run)} Võ Hồn Điện</b>.` : ''}</p>${hoDao(run, world) ? `<p class="sub">Hộ đạo giả: <b>${esc(hoDao(run, world)!)}</b>. Theo sát ngươi: kẻ phục kích dọc đường thấy là tản đi; thua trận thì được cứu, chỉ mang thương. Săn, đánh nhau vẫn tự làm. Tự tới Phong Hào Đấu La (cấp ${HO_DAO_TOI}) thì hộ đạo giả về.</p>` : ''}${btn('tab', 'Xem võ hồn', false, false, 'phap')}</section>
  <section>${btn('new', 'Bắt đầu kiếp mới')}${xacNhanChoiLai
    ? `<p class="msg">Chơi lại từ đầu kiếp này: bỏ hết những gì đã làm, bắt đầu lại ${p.origin === 'hs:hoa_hinh' ? 'lúc mới hóa hình' : 'từ năm tuổi, chưa thức tỉnh'}, giữ tên, giới tính, thân phận.</p>${btn('choilaiok', 'Chơi lại', false, true)}${btn('choilaithoi', 'Thôi')}`
    : btn('choilai', 'Chơi lại từ đầu kiếp này')}</section>`;
}

/** Sau căn cốt (thẻ Tu luyện, user 2026-12-07): vòng hồn hoàn kế tiếp hấp thu an toàn tới bao nhiêu năm với căn cốt hiện tại;
 *  từ vạn năm mà tinh thần lực giữ kém hơn thân thì nói rõ. Đủ chín vòng thì thôi. */
function gioiHanDong(run: RunState): string {
  const p = run.player, k = (p.hs?.rings.length ?? 0) + 1;
  if (k > MAX_RINGS) return '';
  // Một số đã xét cả căn cốt và tinh thần lực (gioiHan); tinh thần lực là bên chặn thì nói một câu ngắn.
  const an = gioiHan(p, k), chan = an < gioiHan(p, k, 0);
  return `<span class="sub">: vòng ${k} hấp thu an toàn tới <b>${fmt(an)}</b> năm${chan ? ' (tinh thần lực chặn lại)' : ''}</span>`;
}

/** Mục hồn đan (thẻ Tu luyện): chỉ hiện từ cấp 95, hoặc khi đã có hồn đan. */
function honDanHtml(run: RunState): string {
  const p = run.player, n = honDanOf(p), lv = hsLevel(p.realm, p.stage);
  if (!n && lv < 95) return '';
  const plan = honDanPlan(run), tv = thanVi(n);
  return `<section><h2>Hồn đan (${n}/${HON_DAN_MAX})</h2>
    <p>${n ? `Đã có ${n} hồn đan: chuẩn Thần, thân thể ×${num(honDanK(p), 2)}, hồi phục nhanh thêm 50%. Phi thăng thì được Thần vị cấp ${tv}.` : 'Chưa có hồn đan.'}</p>
    ${n < HON_DAN_MAX ? `<p class="sub">Đầy cấp 99 thì bế quan ${years(HON_DAN_YEARS)} ngưng tụ hồn lực thành hồn đan thứ ${plan.n}: ${pct(plan.chance)} thành (tinh thần lực và ngộ tính càng cao càng dễ). Hỏng thì thương thế +${HONG_THUONG}, hồn lực tụt về cấp 98.</p>
      ${btn('dan', `Ngưng tụ hồn đan thứ ${plan.n}`, !!plan.block, !plan.block, '', plan.block ?? '')}${plan.block ? `<p class="sub">${esc(plan.block)}</p>` : ''}` : ''}
    <p class="sub">Mỗi hồn đan làm thân thể mạnh thêm ×${num(HON_DAN_K, 1)}. Có hồn đan thì hồi phục nhanh thêm 50%: thương thế lành nhanh hơn, hồn lực trong trận hồi nhanh hơn. Một hồn đan phi thăng được Thần vị cấp 3, hai hồn đan cấp 2, ba hồn đan cấp 1. Thần giới chưa mở.</p></section>`;
}

/** Thần: đã thành thần thì tóm tắt; có hồn đan mà chưa thành thần thì mục ngưng tụ thần cách (than_cach.ts). */
function thanCachHtml(run: RunState): string {
  const p = run.player, than = p.hs?.than;
  if (than) {
    return `<section><h2>Thần vị: ${esc(than.ten)}</h2><p>${than.ke ? 'Kế thừa thần vị' : 'Tự ngưng tụ thần cách, không nhờ truyền thừa'} năm ${Math.floor(than.nam)}. Thần vị cấp ${than.cap}. Thọ không giới hạn.${than.ke ? '' : ` Thần lực: khí huyết, công, thủ +${num(THAN_LUC[than.cap] * 100)}%.`}</p><p class="sub">Phi thăng Thần giới chưa mở (đợt H8).</p></section>`;
  }
  if (!honDanOf(p)) return '';
  const plan = thanCachPlan(run), thao = plan.thao;
  return `<section><h2>Ngưng tụ thần cách</h2>
    <p>Không cần kế thừa thần vị: đầy cấp 99, lấy hồn đan làm nền, bế quan ${years(THAN_CACH_YEARS)} ngưng tụ thần cách để bước qua cấp 100. Thành thì thần vị cấp ${plan.cap} (theo số hồn đan), thần lực +${num(THAN_LUC[plan.cap ?? 3] * 100)}%, thọ không giới hạn.</p>
    <p class="sub">Tỉ lệ thành ${pct(plan.chance)} (càng nhiều hồn đan, tinh thần lực, ngộ tính càng dễ); đốt một cây tiên thảo trợ giúp thì thêm ${pct(THAN_CACH_THAO)}. Hỏng thì thương thế +${HONG_THUONG}, hồn lực tụt về cấp 98, hồn đan còn nguyên.</p>
    <p><label>Tên thần vị <input id="than_ten" type="text" maxlength="24" placeholder="Ngươi tự đặt"></label></p>
    <p class="sub">Gợi ý (bấm để điền, sửa tùy ý): ${goiYTen(run).map((t) => btn('thangoi', t, false, false, t)).join(' ')}</p>
    ${thao.length ? `<p><label>Tiên thảo trợ giúp <select id="than_thao"><option value="">Không dùng</option>${thao.map((id) => `<option value="${id}">${esc(ITEM.get(id)?.name ?? id)}</option>`).join('')}</select></label></p>` : ''}
    ${btn('thancach', 'Ngưng tụ thần cách', !!plan.block, !plan.block, '', plan.block)}${plan.block ? `<p class="sub">${esc(plan.block)}</p>` : ''}</section>`;
}

/** Mục hồn cốt trong thẻ Võ hồn: 7 vị trí đã dung hợp, và các khối đang cất. */
export function honCotHtml(run: RunState): string {
  const hs = run.player.hs!, cot = hs.cot ?? [], tui = hs.cotTui ?? [], dead = !!run.dead;
  const used = new Set([...honKyAll(hs).chinh, ...honKyAll(hs).song].map((k) => k.id)), ky = boneKy(cot, used);
  const slot = (vi: number) => {
    const c = cot[vi];
    const mine = c ? ky.filter((k) => k.ring === c) : [];
    const why = c && tachBlock(run, vi);
    return `<p>${c ? dot(c.nam) : '<i class="hh" style="display:inline-block;width:.8em;height:.8em;border-radius:50%;border:2px dashed #b9b09c;vertical-align:-.1em"></i>'} <b>${VI_TRI[vi]}</b>: ${c ? `${c.than ? `<b class="good">${esc(c.than)} thần trang</b> <span class="sub">(từ ${esc(c.ten)})</span>` : `${esc(c.ten)} ${fmt(c.nam)} năm`} <span class="sub">(${VI_TAC_DUNG[vi]})</span>${c.rieng && COT_RIENG[c.rieng] ? ` <span class="good">${esc(COT_RIENG[c.rieng].tac)}</span>` : laCanh(c) ? ' <span class="good">dạng cánh: bay được</span>' : ''}${mine.map((k) => `<br><span style="margin-left:1.2em">Hồn kỹ <b>${esc(k.ten)}</b>: ${esc(describe(SKILLS[k.id]))}</span>`).join('')}
      <br><span class="sub">Tự tách: thương thế +${TACH_THUONG.tu[vi]} (bị cướp thì +${TACH_THUONG.cuop[vi]}), mất ${years(TACH_YEARS)}.</span> ${btn('tach', 'Tách', dead || !!why, false, String(vi), why || '')}` : `<span class="sub">trống (${VI_TAC_DUNG[vi]})</span>`}</p>`;
  };
  const bag = tui.length ? `<h3>Đang cất (${tui.length})</h3>${tui.map((c, i) => `<p>${dot(c.nam)} ${esc(boneName(c))} <span class="sub">dung hợp mất ${years(fuseYears(c.nam))}${cot[c.vi] ? ', khối cũ ở vị trí này sẽ vỡ' : ''}</span> ${btn('fuse', 'Dung hợp', dead, false, String(i))}</p>`).join('')}` : '';
  return `<section><h2>Hồn cốt</h2>${VI_TRI.map((_, vi) => slot(vi)).join('')}${bag}
    <p class="sub">Hạ hồn thú có thể rơi hồn cốt (nghìn năm hiếm, 10 vạn năm trở lên chắc chắn). Hạ chết hồn sư thì thu được hồn cốt người ấy mang. Mỗi khối tăng chỉ số theo vị trí và ban một hồn kỹ; từ 10 vạn năm ban hai. Ngoại phụ hồn cốt từ hồn thú có cánh (hoặc hồn cốt có phi hành) thì bay được: đi đường nhanh như Phong Hào, bỏ chạy dễ hơn. Phàm nhân dung hợp hồn cốt từ vạn năm thì hồn lực sinh ra.</p>
    <p class="sub">Tách hồn cốt (tự tách hay bị cướp) đều bị thương theo vị trí; đầu cốt và khu cán cốt nặng nhất, bị cướp nặng gần gấp đôi tự tách.</p></section>`;
}

/** Hộp gặp hồn thú lớn của truyện: đánh hay lặng lẽ rút. */
export function namedBox(run: RunState): string {
  const t = HON_THU_CO_TEN.find((x) => x.id === run.thuTen)!, { realm } = namToRealm(t.nam);
  return `<h2 id="evt">${esc(t.ten)}</h2>
    <p>Rừng bỗng im bặt. Trước mặt ngươi là ${esc(t.ten)}, ${fmt(t.nam)} năm tu vi. ${esc(t.ghi)}.</p>
    <p class="mark">${(t.chien ?? 1) < 1 ? `Tu vi của nó vượt xa ${esc(REALMS[Math.min(realm, REALMS.length - 1)].n)}, nhưng nó không giỏi đánh.` : `Sức của nó vượt xa ${esc(REALMS[Math.min(realm, REALMS.length - 1)].n)}.`} Thua là chết. Thắng thì có hồn hoàn và ${t.nam >= 100000 ? 'chắc chắn có hồn cốt' : 'có thể rơi hồn cốt'}.</p>
    ${t.honDan ? `<p class="mark">Nó có ${t.honDan} hồn đan: mạnh hơn hẳn hồn thú cùng niên hạn.</p>` : ''}
    ${t.tron ? `<p>Nó giỏi lẩn trốn và mô phỏng khí tức: ngươi vừa động thủ thì ${pct(tronChance(run, t))} nó lẩn mất (tinh thần lực của ngươi càng cao càng khó lừa). Nó lẩn mất thì sau này còn gặp lại.</p>` : ''}
    <p class="sub">Mỗi kiếp chỉ gặp nó một lần: rút lui là không gặp lại.</p>
    <div class="choices">${btn('tenthu', 'Lặng lẽ rút', false, true, '')}${btn('tenthu', 'Đánh', false, false, '1')}</div>`;
}

/** Hộp sau trận không sinh tử: kẻ thua còn sống mà mang hồn cốt; cướp từng khối hay thôi. */
export function cuopBox(game: Game, run: RunState): string {
  const o = game.outcome, list = run.cuopCot!;
  return `<h2 id="evt">Hồn cốt của kẻ thua</h2>${o ? o.text.map((t) => `<p>${esc(t)}</p>`).join('') + (o.changes.length ? `<p class="sub">${esc(o.changes.join(', '))}</p>` : '') : ''}
    <p>Kẻ thua còn sống, trên người còn ${list.length} khối hồn cốt:</p>
    ${list.map((x, i) => `<p>${dot(x.cot.nam)} ${esc(x.ten)}: ${esc(boneName(x.cot))} <span class="sub">(${VI_TAC_DUNG[x.cot.vi]})</span> ${btn('cuop', 'Cướp', false, false, String(i))}</p>`).join('')}
    <p class="sub">Moi hồn cốt khỏi người còn sống thì kẻ ấy trọng thương; người quen biết thì hận ngươi (hảo cảm −80) và mất hẳn khối ấy. Làm việc khác là bỏ qua.</p>
    <div class="choices">${btn('cuop', 'Thôi, bỏ đi', false, true, '')}</div>`;
}

/** Hộp hồn hoàn vừa rơi: hấp thu hay để tan. */
export function ringBox(game: Game, run: RunState): string {
  const r = run.vong!, o = game.outcome, hs = run.player.hs!;
  // Mỗi dãy một lựa chọn: võ hồn chính (qua bình cảnh), và võ hồn song sinh nếu có.
  const days: Day[] = hs.vh2 ? [1, 2] : [1];
  const opt = (day: Day) => {
    const plan = game.absorbPlan(day)!, vh = voHon(day === 2 ? hs.vh2! : hs.vh)!;
    const ky = !plan.block && (day === 2 ? honKyAll({ ...hs, rings2: [...(hs.rings2 ?? []), r] }).song : honKyAll({ ...hs, rings: [...hs.rings, r] }).chinh).at(-1);
    const risk = plan.block ? `<span class="msg">${esc(plan.block)}</span>`
      : plan.fail > 0 ? `<span class="mark">Vòng ${plan.k} an toàn tới ${fmt(plan.limit)} năm; hồn hoàn này vượt mức: ${pct(plan.fail)} hỏng, hỏng thì một nửa là bạo thể mà chết.</span>`
      : `<span class="good">Vòng ${plan.k} an toàn tới ${fmt(plan.limit)} năm: thân thể chịu được.</span>`;
    return { plan, html: `<p>${days.length > 1 ? `<b>${esc(vh.ten)}${day === 2 ? ' (song sinh)' : ''}:</b> ` : ''}${risk}${ky ? `<br>Sẽ thành ${esc(ky.thu).toLowerCase()} <b>${esc(ky.ten)}</b>: ${esc(describe(SKILLS[ky.id]))} <span class="sub">uy ×${num(ky.power, 2)}</span>` : ''}</p>`, ten: vh.ten, day };
  };
  const opts = days.map(opt), any = opts.some((x) => !x.plan.block), { oan, ttl, mind } = opts[0].plan;
  // Oán niệm như nhau với cả hai dãy: cùng một hồn hoàn, cùng một thức hải.
  const oanLine = r.hienTe ? `<p class="good">${esc(r.ten)} tự nguyện hiến tế: hồn hoàn không có oán niệm.</p>`
    : !oan ? ''
    : mind > 0 ? `<p class="mark">Oán niệm ${oan}, tinh thần lực của ngươi ${ttl}: ${pct(mind)} bị phản phệ, hồn hoàn tan và thức hải tổn thương${oan - ttl >= OAN_CHET ? ', một nửa số lần đó là mất mạng' : ''}.</p>`
    : `<p class="good">Oán niệm ${oan}, tinh thần lực của ngươi ${ttl}: áp được oán niệm.</p>`;
  return `<h2 id="evt">Hồn hoàn</h2>${o ? o.text.map((t) => `<p>${esc(t)}</p>`).join('') + (o.changes.length ? `<p class="sub">${esc(o.changes.join(', '))}</p>` : '') : ''}
    <p>${dot(r.nam)} Hồn hoàn ${ringColor(r.nam)} ${fmt(r.nam)} năm của ${esc(r.ten)}, hướng ${TEN_HUONG[r.huong]}.</p>${oanLine}${opts.map((x) => x.html).join('')}
    <p class="sub">Phải hấp thu ngay; làm việc khác thì hồn hoàn tan.</p>
    <div class="choices">${opts.map((x) => btn('absorb', days.length > 1 ? `Hấp thu vào ${x.ten}` : 'Hấp thu', !!x.plan.block, !x.plan.block && x.plan.fail === 0 && x.plan.mind < 0.3, String(x.day))).join('')}${btn('absorb', 'Để tan', false, !any, '')}</div>`;
}

/** Ký túc xá riêng của Thánh Tử (core/ky_tuc.ts), màn Nơi chốn: ở đâu, ai đang ở, nút cho rời đi. Không phải Thánh Tử thì không hiện. */
/** nut: các nút làm việc với một người (luận bàn, tặng quà…; main.ts), hiện khi người chơi đang ở cùng chỗ với người ấy,
 *  vì người ở ký túc xá không còn hiện ở mục Người ở đây (user 2026-12-07). */
export function kyTucSection(game: Game, run: RunState, nut: (n: NpcState) => string = () => ''): string {
  const tt = thanhTu(run);
  if (!tt) return '';
  const noi = kyTucOf(run), ds = oKyTuc(run), w = game.world;
  if (!noi && !ds.length) return `<section><h2>Ký túc xá riêng</h2><p class="sub">${tt} Võ Hồn Điện theo học ở học viện nào thì có ký túc xá riêng ở đó.</p></section>`;
  const rows = ds.map((n) => `<li><span><b>${esc(n.name)}</b> <span class="sub">${realmName(n.realm, n.stage)}, ${Math.floor(run.year - n.born)} tuổi${n.kyTuc !== noi ? `, ở ${esc(w.place(n.kyTuc!).name)}` : ''}${n.known ? `, hảo cảm ${Math.round(n.affinity)}` : ''}</span></span><span class="acts doc">${n.place === run.place ? nut(n) : ''}${btn('roikytuc', 'Cho rời đi', !!run.dead, false, n.id)}</span></li>`).join('');
  return `<section><h2>Ký túc xá riêng của ${tt}</h2>${noi ? `<p class="sub">Ở ${esc(w.place(noi).name)}. Gặp ai thì bấm "Đưa về ký túc xá" ở mục Người ở đây (hoặc gõ: Đưa Tiểu Vũ về ký túc xá): người của Võ Hồn Điện đưa về ở hẳn, không cần người ấy đồng ý.</p>` : ''}
    ${ds.length ? `<ul>${rows}</ul>` : '<p class="sub">Chưa có ai ở.</p>'}</section>`;
}

/** Cung phụng hộ săn (core/ky_tuc.ts cungPhungSan): Thánh Tử chọn một vị cung phụng, rồi chọn loài, niên hạn như nhờ thầy.
 *  chon: id vị đang chọn (main.ts), chưa chọn thì vị mạnh nhất. */
export function cungPhungSection(run: RunState, chon: string): string {
  const info = cungPhungSan(run);
  if (!info) return '';
  if (!info.ds.length) return `<section><h2>Cung phụng hộ săn</h2><p class="sub">Không còn cung phụng nào điều động được.</p></section>`;
  const c = info.ds.find((x) => x.id === chon) ?? [...info.ds].sort((a, b) => b.realm - a.realm)[0];
  const nut = info.ds.map((x) => `<button data-act="cpchon" data-arg="${x.id}" aria-pressed="${x.id === c.id}">${esc(x.ten)} <span class="sub">cấp ${hsLevel(Math.floor(x.realm), Math.round((x.realm % 1) * 10))}</span></button>`).join('');
  const form = hoSanForm(run, `Cung phụng hộ săn`, { ten: c.ten, realm: c.realm }, c.cap, HON_THU.filter((t) => t.chac && t.nam[0] <= c.cap), info.block, 'cp', 'cpsan',
    `Thánh Tử điều động được mọi cung phụng Võ Hồn Điện, ở đâu cũng được. Cung phụng đánh con thú trọng thương trước, ngươi ra đòn quyết định; thua thì được kéo ra, không mất mạng. Muốn hồn hoàn quá 10 vạn năm thì chọn một hồn thú có tên đủ niên hạn (mỗi kiếp gặp mỗi con một lần).`, conTenDuoc(run, c.cap));
  // Chèn hàng chọn cung phụng ngay dưới tiêu đề của khung.
  return form.replace('</h2>', `</h2><div class="cp-chon">${nut}</div>`);
}

/** Chữ để tìm: bỏ dấu, chữ thường ("Lục Dực" và "luc duc" đều khớp). */
export const boDau = (s: string): string => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[đĐ]/g, 'd').toLowerCase();
/** Ô chọn võ hồn hiện nhiều nhất ngần này gợi ý. */
const GOI_Y_TOI_DA = 8;
const taVoHon = (x: VoHonDef): string => `${x.tt20 ? 'Cấp thần' : TEN_PHAM[x.pham]}, ${TEN_NHOM[x.nhom].toLowerCase()}; hợp ${x.hop.map((h) => TEN_HUONG[h]).join(', ')}`;

/** Gợi ý cho ô chọn võ hồn ở lễ thức tỉnh (o: 'chon' võ hồn chính, 'song' song sinh): võ hồn khớp mọi từ đã gõ (bỏ dấu),
 *  khớp đầu tên xếp trước; bấm một gợi ý là chọn (data-act thuctinh). Gõ trống thì gợi ý từ phẩm cao xuống. */
export function goiYVoHon(game: Game, o: 'chon' | 'song', go: string): string {
  const t = game.thucTinhInfo();
  if (!t?.daXem) return '';
  const tu = boDau(go).split(/\s+/).filter(Boolean), dau = tu.join(' ');
  const khop = t.chon.filter((id) => id !== t.vh && !(o === 'song' && id === t.vh2)).map((id) => voHon(id)!)
    .filter((x) => { const s = boDau(`${x.ten} ${taVoHon(x)}`); return tu.every((w) => s.includes(w)); });
  const ds = [...khop.filter((x) => boDau(x.ten).startsWith(dau)), ...khop.filter((x) => !boDau(x.ten).startsWith(dau))];
  if (!ds.length) return '<li class="sub">Không có võ hồn nào khớp.</li>';
  return ds.slice(0, GOI_Y_TOI_DA).map((x, i) => `<li><button type="button" data-act="thuctinh" data-arg="${o}:${esc(x.id)}"${i === 0 ? ' class="on"' : ''}><b>${esc(x.ten)}</b> <span class="sub">${esc(taVoHon(x))}</span></button></li>`).join('')
    + (ds.length > GOI_Y_TOI_DA ? `<li class="sub">Còn ${ds.length - GOI_Y_TOI_DA} võ hồn khớp nữa, gõ thêm để thu hẹp.</li>` : '');
}

/** Lễ thức tỉnh (kiếp bắt đầu 5 tuổi; core/le_thuc_tinh.ts): 6 tuổi có nút Thức tỉnh; xem kết quả rồi đổi, mua, hay nhận. Màn Nơi chốn. */
export function thucTinhSection(game: Game, run: RunState): string {
  const t = game.thucTinhInfo();
  if (!t) return '';
  if (!t.mo) return `<section><h2>Lễ thức tỉnh</h2><p class="sub">Năm tuổi: sang năm (năm ${Math.ceil(run.player.born + TUOI_THUC)}), sáu tuổi, mới làm lễ thức tỉnh võ hồn. Năm nay chuẩn bị: đi lại, dò xét, học hỏi.</p></section>`;
  if (!t.daXem) return `<section><h2>Lễ thức tỉnh</h2><p>Sáu tuổi: chấp sự Võ Hồn Điện làm lễ thức tỉnh võ hồn cho ngươi.</p>${btn('thuctinh', 'Thức tỉnh', !!t.block, !t.block, 'xem', t.block)}${t.block ? `<p class="sub">${esc(t.block)}</p>` : ''}</section>`;
  const v = voHon(t.vh), v2 = t.vh2 ? voHon(t.vh2) : undefined;
  // Loại và hướng hợp; có song sinh thì mỗi võ hồn một dòng, kèm tên (user 2026-12-07).
  const loai = (x: VoHonDef): string => `${TEN_NHOM[x.nhom]}; hợp ${x.hop.map((h) => TEN_HUONG[h]).join(', ')}.`;
  const loaiHtml = v ? `<p class="sub">${v2 ? `${esc(v.ten)}: ${loai(v).toLowerCase()}<br>Song sinh ${esc(v2.ten)}: ${loai(v2).toLowerCase()}` : loai(v)}</p>` : '';
  // Chọn võ hồn (user 2026-12-07): hai ô ghi tên võ hồn chính và song sinh; gõ thì hiện gợi ý (main.ts moGoiY), bấm là chọn.
  const off = !!t.block;
  const o = (id: 'chon' | 'song', nhan: string, ten: string, cho: string, them = ''): string => `<div class="chon-vh-o"><label for="vh_${id}">${nhan}</label>
    <div class="lenh goi-y"><input id="vh_${id}" class="goi-y-o" data-o="${id}" data-ten="${esc(ten)}" type="text" value="${esc(ten)}" autocomplete="off" spellcheck="false" placeholder="${esc(cho)}"${off ? ' disabled' : ''}>${them}<ul class="goi-y-ds" hidden></ul></div></div>`;
  return `<section><h2>Lễ thức tỉnh</h2><p>${esc(moTa(t.vh, t.tt, t.vh2))}</p>${loaiHtml}
    ${o('chon', 'Võ hồn chính', v?.ten ?? '', 'Gõ tên võ hồn để tìm')}
    ${o('song', 'Song sinh', v2?.ten ?? '', 'Không có; gõ tên để chọn', t.vh2 ? btn('thuctinh', 'Bỏ', off, false, 'bo_song') : '')}
    <p class="sub">Gõ vào ô để tìm (không dấu cũng được), bấm một gợi ý là chọn. Miễn phí; tiên thiên hồn lực theo phẩm võ hồn chính. Hoặc đổi ngẫu nhiên (lần nào cũng ra võ hồn khác). Ưng thì nhận; nhận rồi mới có hồn lực.</p>
    ${btn('thuctinh', 'Nhận võ hồn này', off, !off, 'nhan')}${btn('thuctinh', 'Đổi võ hồn', off, false, 'doi')}</section>`;
}
