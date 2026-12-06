// Giao diện đấu hồn trường (thế giới hồn sư, đợt H5b): đăng ký, lên đài đơn / đôi / đội, bảng xếp hạng thành và đại lục.
import { AN_CUOC, BANG_DAI_LUC, bangDaiLuc, bangThanh, DOI_HINH_MIN, HC_THANG, HUY_CHUONG, THUONG_DAI_LUC, THUONG_THANH, TRAN_TIME } from '../core/dau_hon.ts';
import type { Game } from '../core/game.ts';
import { chienDoi } from '../core/hoc_vien.ts';
import type { RunState } from '../core/state.ts';
import { tien } from '../core/tien.ts';
import { btn, esc, years } from './html.ts';

export function dauHonSection(game: Game, run: RunState): string {
  const info = game.dauHonInfo();
  if (!info) return '';
  let s = '<section><h2>Đấu hồn trường</h2>';
  if (!info.dh) {
    s += `<p class="sub">Đấu một chọi một, đấu đôi hoặc đấu đội với hồn sư cùng tầm cấp, thua không mất mạng. Phải đăng ký biệt hiệu; thắng đủ trận thì lên huy chương: ${HUY_CHUONG.map((h, i) => `${h} (${HC_THANG[i]})`).join(', ')}.</p>`;
    if (info.dangKyBlock) return `${s}<p class="sub">${esc(info.dangKyBlock)}</p></section>${bangSection(game, run)}`;
    return `${s}<p><label>Biệt hiệu <input id="dh_ten" type="text" maxlength="20" value="${esc(run.player.name)}"></label></p>${btn('dhdangky', 'Đăng ký', false, true)}</section>${bangSection(game, run)}`;
  }
  const dh = info.dh, next = HC_THANG[info.bac + 1];
  s += `<p>"<b>${esc(dh.bietHieu)}</b>", huy chương <b>${HUY_CHUONG[info.bac]}</b> đấu hồn. Thắng ${dh.thang}, thua ${dh.thua}${dh.chuoi >= 2 ? `, đang thắng liền ${dh.chuoi} trận` : ''}.${next ? ` Còn ${next - dh.thang} trận thắng nữa lên ${HUY_CHUONG[info.bac + 1]}.` : ''} Điểm đấu hồn ${dh.diem ?? 0} (ở đây ${dh.thanh?.[run.place] ?? 0}).</p>`;
  s += `<p class="sub">Thắng một trận đơn được ${tien(info.thuong)}; đấu đôi gấp rưỡi; đấu đội nửa phần mỗi người trong đội. Tự cược vào mình tối đa ${tien(info.cuocMax)}: thắng ăn ${Math.round(AN_CUOC * 10)} phần 10 tiền cược, thua mất cả, hoà được trả lại.</p>`;
  if (info.block) return `${s}<p class="sub">${esc(info.block)}</p></section>${bangSection(game, run)}`;
  s += `<p><label>Tiền cược (kim) <input id="dh_cuoc" type="number" min="0" step="0.1" max="${info.cuocMax}" value="0"></label></p>`;
  const doi = chienDoi(run), ban = doi.filter((x) => !x.ta);
  if (ban.length) {
    s += `<p><label>Kiểu trận <select id="dh_ban"><option value="">Đấu đơn</option>${ban.map((x) => `<option value="${esc(x.id)}">Đấu đôi cùng ${esc(x.ten)}, cấp ${x.level}</option>`).join('')}${doi.length >= DOI_HINH_MIN ? `<option value="doi_hinh">Đấu đội: cả chiến đội ${doi.length} người</option>` : ''}</select></label></p>`;
  }
  return `${s}${btn('dhdai', `Lên đài (${years(TRAN_TIME)})`, false, true)}</section>${bangSection(game, run)}`;
}

function bangSection(game: Game, run: RunState): string {
  const world = game.world, thanh = bangThanh(run, world), dl = bangDaiLuc(run, world), mine = dl.findIndex((x) => x.ta);
  const name = world.place(run.place).name;
  let s = `<section><h2>Bảng đấu hồn ${esc(name)}</h2><p class="sub">Đổi theo năm. Điểm kiếm ở thành nào thì xếp ở bảng thành ấy. Khiêu chiến người xếp trên mình: thắng được gấp ba điểm. Đầu năm, ai đứng đầu một thành được ${tien(THUONG_THANH)}.</p><ol>`;
  s += thanh.map((x) => {
    const why = x.ta ? undefined : game.thachBlock(x.id);
    return `<li${x.ta ? ' class="tot"' : ''}><span>${esc(x.ten)} <span class="sub">cấp ${x.level}, ${x.diem} điểm</span></span>${x.ta || why?.includes('trên mình') ? '' : `<span class="acts doc">${btn('thach', 'Khiêu chiến', !!why, false, x.id, why)}</span>`}</li>`;
  }).join('');
  s += `</ol></section><section><details><summary><b>Bảng đấu hồn toàn đại lục</b>${mine >= 0 ? ` <span class="sub">ngươi hạng ${mine + 1}</span>` : ''}</summary><p class="sub">Ba người đứng đầu mỗi thành cùng ngươi (theo tổng điểm). Đầu năm, hạng 1, 2, 3 được ${THUONG_DAI_LUC.map((x) => tien(x)).join(', ')}.</p><ol>`;
  s += dl.slice(0, Math.max(BANG_DAI_LUC, mine + 1)).map((x) => `<li${x.ta ? ' class="tot"' : ''}>${esc(x.ten)} <span class="sub">${esc(world.place(x.place).name)}, cấp ${x.level}, ${x.diem} điểm</span></li>`).join('');
  return `${s}</ol></details></section>`;
}
