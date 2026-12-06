// Giao diện đạo lữ (thế giới hồn sư): kết đạo lữ, tặng quà, đi cùng, cầu tự, khung gia đình.
import { CAU_TU_TIME, daoLuOf, DL_HAO_CAM, giaQua } from '../core/dao_lu.ts';
import type { Game } from '../core/game.ts';
import type { NpcState, RunState } from '../core/state.ts';
import { realmName } from '../data/realms.ts';
import { btn, esc, years } from './html.ts';

/** Ghi chú quan hệ trong danh sách người. */
export const daoLuNote = (n: NpcState): string => (n.daoLu !== undefined ? ', đạo lữ của ngươi' : n.con ? ', con của ngươi' : '');

/** Nút với người đã quen: tặng quà; khác giới và đủ thân thì kết đạo lữ; đạo lữ thì đi cùng, cầu tự. */
export function daoLuBtns(game: Game, run: RunState, n: NpcState): string {
  if (!n.known || run.dead) return '';
  if (n.daoLu !== undefined) return dlBtns(game, run, n);
  let s = '';
  if (!n.con) {
    const qua = game.quaBlock(n.id);
    if (n.affinity < 100) s += btn('tangqua', `Tặng quà (${giaQua(n)} kim)`, !!qua, false, n.id, qua);
  }
  if (!n.con && n.gender !== run.player.gender && n.affinity >= DL_HAO_CAM - 30) {
    const why = game.ketBlock(n.id);
    s += btn('ketdl', 'Kết đạo lữ', !!why, !why, n.id, why);
  }
  return s;
}
function dlBtns(game: Game, run: RunState, n: NpcState): string {
  const here = n.place === run.place && !n.an, cau = game.cauTuBlock(n.id);
  return (n.diCung || here ? btn('dicung', n.diCung ? 'Để ở lại đây' : 'Rủ đi cùng', !!run.battle, false, n.id) : '')
    + btn('cautu', `Cầu tự (${years(CAU_TU_TIME)})`, !!cau, false, n.id, cau);
}

/** Khung gia đình: đạo lữ và con, ở đâu, cảnh giới, nút. Hiện ở mọi nơi khi đã có. */
export function giaDinhSection(game: Game, run: RunState): string {
  const dl = daoLuOf(run), con = Object.values(run.npcs).filter((n) => n.con && n.alive);
  if (!dl.length && !con.length) return '';
  const world = game.world, row = (n: NpcState, ghi: string, nut: string) =>
    `<li><span><b>${esc(n.name)}</b> <span class="sub">${ghi}${realmName(n.realm, n.stage)}, ${Math.floor(run.year - n.born)} tuổi, ${n.an ? esc(n.an) : n.diCung ? 'đi cùng ngươi' : esc(world.place(n.place).name)}</span></span><span class="acts doc">${nut}</span></li>`;
  return `<section><h2>Gia đình</h2><ul>${dl.map((n) => row(n, 'đạo lữ, ', dlBtns(game, run, n))).join('')}${con.map((n) => row(n, `con với ${esc(run.npcs[n.con!]?.name ?? '')}, `, '')).join('')}</ul><p class="sub">Đạo lữ đi cùng thì vào trận cùng ngươi (săn, đi đường, việc tông…) và mở Võ Hồn Dung Hợp Kỹ; ở cùng chỗ thì song tu, tu nhanh hơn.</p></section>`;
}
