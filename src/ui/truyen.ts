// Giao diện tuyến truyện Đấu La 1 (thế giới hồn sư, đợt H6a): chuyện lớn đang diễn ra ở nơi đang đứng.
import type { Game } from '../core/game.ts';
import type { NpcState, RunState } from '../core/state.ts';
import { voHon } from '../core/thuc_tinh.ts';
import { HAI_THAN_TIME, nvOf, TUOI_DOI, XEM_TIME } from '../core/truyen.ts';
import { btn, esc, num, years } from './html.ts';
import { realmName } from '../data/realms.ts';
import { HEO, TT } from '../core/tien_thao.ts';
import { A_NGAN_HOI, type ANganViec } from '../core/hoa_hinh.ts';
import { A_NGAN as A_NGAN_ID, honANgan } from '../core/tro_chuyen.ts';
import { KHAO, KHAO_TV, QUANG, thanHoa } from '../core/hai_than.ts';
import { CAM_HOA_THO, CAM_HOA_THUONG, CAM_HOA_TIME, LA_SAT_HAN, NGHE_TIME } from '../core/la_sat.ts';
import { CHI_DIEM, DI_TIME, MOI_HAN } from '../core/de_tu.ts';
import { hoSanForm } from './hoc_vien.ts';

export function truyenSection(game: Game, run: RunState): string {
  const list = game.mocTai();
  const busy = !!run.active || !!run.battle || !!run.auction;
  let s = list.length ? `<section><h2>Chuyện lớn đang diễn ra</h2><ul>${list.map((m) =>
    `<li><span>${esc(m.ten)}</span><span class="acts doc">${btn('xemmoc', `Đến xem (${years(XEM_TIME)})`, busy, true, m.id)}</span></li>`).join('')}</ul><p class="sub">Bỏ lỡ thì chỉ còn nghe tin đồn.</p></section>` : '';
  s += phucKichSection(game) + laSatSection(game, run) + thatQuaiSection(game, run) + haiThanSection(game) + bangHoaSection(game, run) + satLucSection(game) + aNganSection(game) + vongChoSection(game, run) + hienTeSection(game);
  return s;
}

/** Nhánh Võ Hồn Điện: lời mời làm đệ tử Bỉ Bỉ Đông, thầy dẫn đi săn; cứu bà khỏi La Sát Thần; Song Thần đứng về phía bà. */
function laSatSection(game: Game, run: RunState): string {
  const la = game.laSatInfo(), ho = game.hoGiaInfo(), moi = game.moiDeTuInfo(), san = game.deTuSanInfo();
  let s = '';
  if (moi) s += `<section><h2>Sứ giả Võ Hồn Điện</h2><p>Tin ngươi thức tỉnh ${run.player.hs!.tt >= 10 ? 'tiên thiên mãn hồn lực' : 'võ hồn Đỉnh cấp'} đã về tới Võ Hồn Thành. Sứ giả Võ Hồn Điện tới: Giáo Hoàng Bỉ Bỉ Đông muốn nhận ngươi làm đệ tử.</p>
    <p class="sub">Nhận: vào Võ Hồn Điện ngay, về Võ Hồn Thành; ở cạnh thầy tu nhanh ×${num(CHI_DIEM)}, thầy dẫn đi săn; đồng môn Hoàng Kim Nhất Đại (Hồ Liệt Na, Tà Nguyệt, Diễm) mời vào chiến đội được. Vẫn vào học viện được. Lời mời còn tới hết năm ${MOI_HAN - 1}.</p>
    ${btn('detu', `Nhận lời (${years(DI_TIME)})`, !!moi.block, !moi.block, '1', moi.block)} ${btn('detu', 'Từ chối', !!moi.block, false, '0', moi.block)}</section>`;
  if (san) s += hoSanForm(run, 'Thầy dẫn đi săn', san.thay, san.cap, san.loai, san.block, 'bbd', 'bbdsan', 'Giáo Hoàng đánh con thú trọng thương trước, ngươi ra đòn quyết định; thua thì thầy kéo ra, không mất mạng. Không mất cống hiến.');
  const nghe = la.find((x) => x.viec === 'nghe'), cam = la.find((x) => x.viec === 'cam_hoa'), vao = la.find((x) => x.viec === 'vao');
  if (nghe) s += `<section><h2>Giáo Hoàng</h2><p>Là người của Võ Hồn Điện, ngươi được vào Giáo Hoàng điện. Bỉ Bỉ Đông dạo này ánh mắt đỏ dần, sát khí khó giấu.</p>${btn('lasat', `Xin diện kiến Giáo Hoàng (${years(NGHE_TIME)})`, !!nghe.block, !nghe.block, 'nghe', nghe.block)}</section>`;
  if (cam && vao) s += `<section><h2>La Sát chi khí</h2><p>Hai đường kéo Bỉ Bỉ Đông khỏi La Sát Thần, phải xong trước năm ${LA_SAT_HAN}. Thành công thì bà tỉnh lại; tới Song Thần Chi Chiến ngươi có thể đứng về phía bà.</p>
    <p><b>Cảm hóa.</b> Ở bên bà ${years(CAM_HOA_TIME)}, hút dần La Sát chi khí sang người mình. Không đánh, nhưng thương thế ${CAM_HOA_THUONG}, mất ${CAM_HOA_THO} năm thọ. Cần hảo cảm của bà 100.</p>${btn('lasat', 'Cảm hóa Bỉ Bỉ Đông', !!cam.block, !cam.block, 'cam_hoa', cam.block)}${cam.block && !cam.block.startsWith('Đang') ? `<p class="sub">${esc(cam.block)}</p>` : ''}
    <p><b>Vào thức hải.</b> Đốt Hóa Sát Thảo trấn sát khí, một mình đánh La Sát thần niệm. Chỉ một lần; thua không chết nhưng thần niệm nuốt hẳn tâm trí bà.</p>${btn('lasat', 'Vào thức hải', !!vao.block, false, 'vao', vao.block)}${vao.block && !vao.block.startsWith('Đang') ? `<p class="sub">${esc(vao.block)}</p>` : ''}</section>`;
  const hs = game.hoaSatInfo();
  if (hs) s += `<section><h2>Hóa Sát Thảo</h2><p>Cỏ lá xám đen mọc sát vòng hoa độc quanh mắt suối, lá hút sát khí. Mỗi năm hái được một lần${hs.doc ? `, độc hoa vòng ngoài gây thương thế +${hs.doc}` : ''}.</p>${btn('hoasat', 'Hái Hóa Sát Thảo', !!hs.block, false, '', hs.block)}${hs.block && !hs.block.startsWith('Đang') ? `<p class="sub">${esc(hs.block)}</p>` : ''}</section>`;
  if (ho) s += `<section><h2>Song Thần Chi Chiến</h2><p>Đường Tam mang truyền thừa Hải Thần tới Gia Lăng Quan. Bỉ Bỉ Đông, người ngươi đã kéo khỏi La Sát Thần, đứng một mình trên bầu trời.</p><p class="sub">Đối thủ: ${esc(ho.dich.map((n) => n.name).join(', '))}. Bỉ Bỉ Đông, Thiên Nhận Tuyết (nếu có mặt), chiến đội và đạo lữ đánh cùng. Thua là chết.</p>${btn('hogia', 'Đứng về phía Giáo Hoàng', !!ho.block, !ho.block, '', ho.block)}</section>`;
  return s;
}

/** Năm 1014 ở Tinh Đấu (vòng giữa): Võ Hồn Điện vây Tiểu Vũ. */
function phucKichSection(game: Game): string {
  const info = game.phucKichInfo();
  if (!info) return '';
  const thua = info.than ? 'Thua thì nàng hiến tế hồn hoàn, hồn cốt cho ngươi.' : 'Thua thì ngươi gục, nàng vẫn không thoát.';
  return `<section><h2>Võ Hồn Điện vây Tiểu Vũ</h2><p>Trong rừng, Nguyệt Quan và Quỷ Mị dẫn người của Võ Hồn Điện vây kín Tiểu Vũ, hồn thú mười vạn năm hóa hình đã lộ thân phận.</p><p class="sub">Ra tay thì không lui được. Thắng thì Tiểu Vũ thoát nạn và kết giao với ngươi. ${thua} Đứng ngoài thì chuyện diễn ra như truyện.</p>${btn('phuckich', 'Ra tay cứu Tiểu Vũ', !!info.block, !info.block, '', info.block)}</section>`;
}

const A_NGAN: Record<ANganViec, [string, string]> = {
  tim: ['Sau thác nước', 'Tìm sau màn nước'],
  mang: ['Bản thể Lam Ngân Hoàng', 'Mang bản thể A Ngân theo'],
  cot: ['Sau thác nước', 'Lấy hồn cốt trong hốc đá'],
  gui: ['Bản thể Lam Ngân Hoàng', `Gửi ở mắt suối hồi phục (${A_NGAN_HOI} năm)`],
  vuong: ['Bản thể Lam Ngân Hoàng', 'Xin Lam Ngân Vương hiến tế'],
};
/** A Ngân: tìm sau thác nước, mang theo, gửi Băng Hỏa hoặc tới Lam Ngân Sâm Lâm. */
function aNganSection(game: Game): string {
  const list = game.aNganViec(), hon = game.run ? honANgan(game.run) : undefined;
  if (!list.length && !hon) return '';
  // Trò chuyện với hồn A Ngân bằng thần niệm (tro_chuyen.ts): đã tìm thấy nàng, đang mang theo, hay tới chỗ đã gửi.
  const chat = hon ? btn('chat', 'Trò chuyện với A Ngân', false, false, A_NGAN_ID) : '';
  return `<section><h2>${list.length ? A_NGAN[list[0].viec][0] : 'Bản thể Lam Ngân Hoàng'}</h2>${chat}${list.map((v) => btn('angan', A_NGAN[v.viec][1], !!v.block, false, v.viec, v.block)).join(' ')}</section>`;
}

/** Hồn hoàn hiến tế đang giữ (không tan), hấp thu khi tới bình cảnh. */
function vongChoSection(game: Game, run: RunState): string {
  const cho = run.player.hs?.vongCho;
  if (!cho?.length) return '';
  const why = game.vongChoBlock();
  return `<section><h2>Hồn hoàn hiến tế đang giữ</h2><p>${cho.map((r) => `${esc(r.ten)} ${r.nam.toLocaleString('vi-VN')} năm`).join(', ')}. Không tan, không oán niệm.</p>${btn('vongcho', 'Hấp thu', !!why, !why, '', why)}${why ? `<p class="sub">${esc(why)}</p>` : ''}</section>`;
}

/** Người chơi hóa hình sắp chết: hiến tế cho người thân đang ở cùng chỗ. */
function hienTeSection(game: Game): string {
  const ai = game.hienTeAi();
  if (!ai.length) return '';
  return `<section><h2>Hiến tế</h2><p>Thân thể hồn thú của ngươi sắp không trụ nổi. Hồn thú hóa hình có thể tự nguyện hiến tế hồn hoàn và hồn cốt cho người mình tin. Kiếp này kết thúc.</p><ul>${ai.map((n) =>
    `<li><span>${esc(n.name)} <span class="sub">${realmName(n.realm, n.stage)}</span></span><span class="acts doc">${btn('hiente', 'Hiến tế', false, false, n.id)}</span></li>`).join('')}</ul></section>`;
}

/** Băng Hỏa Lưỡng Nghi Nhãn: hái tiên thảo. */
function bangHoaSection(game: Game, run: RunState): string {
  const info = game.bangHoaInfo();
  if (!info) return '';
  let s = `<section><h2>Mắt suối Băng Hỏa</h2><p>Nửa mắt suối lạnh buốt, nửa sôi sục; quanh bờ là những cây tiên thảo mọc giữa vòng hoa độc.</p>`;
  if (info.block) return `${s}<p class="sub">${esc(info.block)}</p></section>`;
  s += `<p class="sub">Hái là xong ngay${info.doc ? `; mỗi lần vào hái, hoa độc vòng ngoài gây thương thế +${info.doc}` : ''}. ${run.flags.tru_vat ? 'Có Trữ Vật Hồn Đạo Khí: tiên thảo không héo.' : `Không có Trữ Vật Hồn Đạo Khí thì tiên thảo héo sau ${years(HEO)}.`} Bát Giác Huyền Băng Thảo và Liệt Hỏa Hạnh Kiều Sơ phải ăn cùng nhau, ngay tại đây.</p>`;
  s += `<ul>${info.cay.map((id) => {
    const t = TT.get(id)!;
    return `<li><span><b>${esc(t.ten)}</b><br><span class="sub">${esc(t.deXuat)}</span></span><span class="acts doc">${btn('haitt', 'Hái', false, false, id)}</span></li>`;
  }).join('')}</ul>`;
  return `${s}</section>`;
}

/** Sát Lục Chi Đô: ném Tuyết Sắc Thiên Nga Vẫn xuống huyết trì. */
function satLucSection(game: Game): string {
  const why = game.nemHuyetTriBlock();
  if (why === 'Không làm được ở đây.') return '';
  return `<section><h2>Huyết trì</h2><p>Huyết trì là gốc sát khí của Sát Lục Chi Đô. Tuyết Sắc Thiên Nga Vẫn ném xuống thì độc tố tăng gấp bội, cả thành sụp đổ.</p>${btn('huyettri', 'Ném Tuyết Sắc Thiên Nga Vẫn xuống', !!why, false, '', why)}</section>`;
}

/** Năm 1006 ở Sử Lai Khắc: gia nhập Thất Quái (chọn người lùi làm dự bị) hay tự lập đội. */
function thatQuaiSection(game: Game, run: RunState): string {
  const info = game.thatQuaiInfo();
  if (!info) return '';
  const du = info.giu.length >= 7, off = !!info.block, cu = (run.doi ?? []).length;
  let s = `<section><h2>Sử Lai Khắc Thất Quái</h2><p>Kỳ khảo hạch năm nay chọn ra Thất Quái: ${esc(info.giu.map((n) => n.name).join(', '))}. Ngươi đủ tư cách gia nhập.</p>`;
  s += `<p class="sub">Gia nhập thì Thất Quái thành chiến đội của ngươi và đi theo ngươi${cu ? `; chiến đội hiện tại (${cu} người) giải tán` : ''}.${du ? ' Đội đã đủ bảy người: chọn một người lùi xuống làm dự bị.' : ''}</p>`;
  if (du) s += `<ul>${info.giu.map((n) => `<li><span>${esc(n.name)} <span class="sub">${realmName(n.realm, n.stage)}</span></span><span class="acts doc">${btn('vaotq', 'Gia nhập, người này làm dự bị', off, false, n.id, info.block)}</span></li>`).join('')}</ul>`;
  else s += btn('vaotq', 'Gia nhập Thất Quái', off, true, '', info.block);
  return `${s}${btn('tulap', 'Không vào, tự lập chiến đội riêng', off, false, '', info.block)}</section>`;
}

/** Hải Thần Đảo: người chơi nhận truyền thừa Hải Thần khi Đường Tam chưa nhận; đã nhận thì Cửu Khảo. Gia Lăng Quan: Song Thần. */
function haiThanSection(game: Game): string {
  const khao = game.khaoInfo(), song = game.songThanInfo();
  if (khao) {
    const da = khao.so - 1, hoa = game.run ? thanHoa(game.run) : 0, d = khao.def;
    const ai = d.loai === 'viec' || d.loai === 'han' ? '' : d.doi ? ' Chiến đội và đạo lữ cùng vào khảo.' : ' Một mình ngươi.';
    const time = d.time ? ` Mỗi lần mất ${years(d.time)}.` : '';
    return `<section><h2>Hải Thần Cửu Khảo</h2><p>Đã qua ${da}/${KHAO.length} khảo; thân hòa Hải Thần ${hoa}%${hoa ? `, Hải Thần chi quang: khí huyết, công, thủ +${num(hoa * QUANG * 100)}%` : ''}.</p>
      <p><b>Khảo thứ ${khao.so}: ${esc(d.ten)}.</b> ${esc(d.ke)}${d.hoa ? ` Thưởng thân hòa +${d.hoa}%.` : ''}</p>
      ${khao.han !== undefined ? `<p>Hạn chót năm ${Math.floor(khao.han)}. ${khao.thieu?.length ? `Còn thiếu: ${esc(khao.thieu.join(', '))}.` : 'Đã đủ mọi điều kiện.'}</p>` : ''}
      <p class="sub">${time}${ai} Thua hoặc quá hạn là mất truyền thừa Hải Thần, không nhận lại được.${khao.so === KHAO_TV ? ' Qua khảo này thì người đồng hành đã hiến tế cho ngươi (Tiểu Vũ) hồi sinh.' : ''}</p>
      ${btn('khao', khao.nut, !!khao.block, !khao.block, '', khao.block)}${khao.block && !khao.block.startsWith('Đang') ? `<p class="sub">${esc(khao.block)}</p>` : ''}</section>`;
  }
  if (song) {
    const ai = song.dich?.name ?? (song.tran === 1 ? 'cung phụng Võ Hồn Điện' : 'Giáo Hoàng');
    return `<section><h2>Song Thần Chi Chiến</h2><p>Trên bầu trời Gia Lăng Quan, Võ Hồn Đế Quốc dồn hết thần lực ra trận. Trận ${song.tran}/2: ${esc(ai)}.</p>
      <p class="sub">Chiến đội và đạo lữ đi cùng được vào trận. Không lui được; thua là chết. Thắng cả hai trận: Giáo Hoàng tử trận, Võ Hồn Đế Quốc tan rã.</p>
      ${btn('songthan', `Đối đầu ${ai}`, !!song.block, !song.block, '', song.block)}${song.block ? `<p class="sub">${esc(song.block)}</p>` : ''}</section>`;
  }
  const info = game.haiThanInfo();
  if (!info) return '';
  return `<section><h2>Truyền thừa Hải Thần</h2><p>Đại cung phụng Ba Tắc Tây đang chờ người kế thừa Hải Thần. Chỉ một người được nhận.</p>${btn('haithan', `Xin nhận truyền thừa (${years(HAI_THAN_TIME)})`, !!info.block, !info.block, '', info.block)}${info.block ? `<p class="sub">${esc(info.block)}</p>` : ''}</section>`;
}

/** Bề ngoài và võ hồn của nhân vật truyện (võ hồn chỉ khi đã biết mặt và không giấu thân phận). */
export function vhNote(n: NpcState): string {
  const d = nvOf(n);
  if (n.giau) return `, ${esc(n.giau)}${n.theo ? ', trong chiến đội của ngươi' : ''}`;
  if (!d || !n.known || !n.vh) return '';
  const v = voHon(n.vh), v2 = d.vh2 ? voHon(d.vh2) : undefined;
  const lo = n.lo !== undefined && d.hoaHinh ? `, hồn thú ${d.hoaHinh.toLocaleString('vi-VN')} năm hóa hình (đã lộ)` : '';
  return `${v ? `, võ hồn ${v.ten}${v2 && n.known.year >= 1009 ? ` và ${v2.ten}` : ''}` : ''}${lo}${n.theo ? ', trong chiến đội của ngươi' : n.ket ? ', đã kết giao' : ''}`;
}

/** Nút riêng với nhân vật truyện đã quen: mời vào chiến đội (đã kết giao, cùng lứa), giải độc giúp. */
export function truyenBtns(game: Game, run: RunState, n: NpcState): string {
  if (!n.truyen || !n.known) return '';
  let s = '';
  if (n.ket && !n.theo && run.year - n.born <= TUOI_DOI) {
    const why = game.moiBlock(n.id);
    s += btn('moidoi', 'Mời vào chiến đội', !!why, false, n.id, why);
  }
  const doc = game.giaiDocInfo(n.id);
  if (doc) s += btn('giaidoc', 'Giải độc giúp', !!doc.block, !doc.block, n.id, doc.block);
  const tt = game.tuongTuInfo(n.id);
  if (tt) s += btn('tuongtu', 'Tặng Tương Tư Đoạn Trường Hồng', !!tt.block, !tt.block, n.id, tt.block);
  return s;
}
