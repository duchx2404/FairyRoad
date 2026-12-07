// Giao diện chợ hồn sư (đợt H5a): các tiệm ở chỗ đang đứng.
import type { Game } from '../core/game.ts';
import { giaCot, HAC_BAN, HAC_MUA, TEN_TIEM } from '../core/cho.ts';
import { boneName, VI_TAC_DUNG } from '../core/hon_cot.ts';
import type { RunState } from '../core/state.ts';
import { tien } from '../core/tien.ts';
import { btn, esc } from './html.ts';
import { itemSvg } from './vat.ts';

export function choSection(game: Game, run: RunState): string {
  // Hắc thị luôn có Độc Châm nên luôn nằm trong danh sách tiệm; phần hồn cốt vẽ kèm trong khung hắc thị.
  const tiems = game.hangAt();
  if (!tiems.length) return '';
  return tiems.map(({ tiem, hang }) => `<section><h2>${TEN_TIEM[tiem]}</h2><p class="sub">${tiem === 'hac' ? 'Không hỏi nguồn gốc. ' : ''}Ngươi có ${tien(run.player.stones)}. Giá đổi theo năm; bán lại cho tiệm được 6 phần 10 giá gốc.</p><ul>${hang.map((h) => `<li class="vat">${itemSvg(h.item.id, 42)}<span><b>${esc(h.item.name)}</b> <span class="sub">còn ${h.con}</span><br><span class="sub">${esc(h.item.about)}</span>${h.block && h.con ? `<span class="ly">${esc(h.block)}</span>` : ''}</span><span class="acts doc">${btn('mua', `Mua ${tien(h.gia)}`, !!h.block, false, h.item.id, h.block)}</span></li>`).join('')}</ul>${tiem === 'hac' ? hacHtml(game, run) : ''}</section>`).join('');
}
/** Hồn cốt ở hắc thị: khối đang bày bán, và thu mua khối ngươi đang cất. */
function hacHtml(game: Game, run: RunState): string {
  const ban = game.hacCot(), tui = run.player.hs?.cotTui ?? [];
  if (!ban.length) return '';
  let s = `<h3>Hồn cốt</h3><p class="sub">Bán đắt hơn giá gốc ${Math.round((HAC_BAN - 1) * 10)} phần 10; thu mua bằng nửa giá gốc.</p><ul>`;
  s += ban.map((h) => `<li><span>${esc(boneName(h.cot))} <span class="sub">${esc(VI_TAC_DUNG[h.cot.vi])}</span></span><span class="acts doc">${btn('muacot', `Mua ${tien(h.gia)}`, !!h.block, false, String(h.i), h.block)}</span></li>`).join('');
  s += '</ul>';
  if (tui.length) s += `<p class="sub">Bán hồn cốt đang cất:</p><ul>${tui.map((c, i) => `<li><span>${esc(boneName(c))}</span><span class="acts doc">${btn('bancot', `Bán ${tien(Math.round(giaCot(c) * HAC_MUA))}`, !!game.banCotBlock(i), false, String(i), game.banCotBlock(i))}</span></li>`).join('')}</ul>`;
  return s;
}
