// Đạo lữ (thế giới hồn sư). User chốt 2026-12-06: hảo cảm từ 80, khác giới; được nhiều đạo lữ; lợi ích: song tu,
// đi theo và đánh cùng, võ hồn dung hợp kỹ, cầu tự (có con là NPC). Người đã có đạo lữ trong truyện thì hảo cảm với
// người chơi phải hơn tình với người kia (tính là 90). Số liệu là đề xuất.
import { addAffinity, addNpc, meet } from './npc.ts';
import { keyed } from './rng.ts';
import { addLog, age, PlayerError, type Ctx, type NpcState, type RunState } from './state.ts';
import { npcHonSuOf } from './hon_ky.ts';
import { UNIT } from '../data/realms.ts';

export const DL_HAO_CAM = 80;
/** Tình của hai người là đạo lữ trong truyện: người chơi phải được hảo cảm hơn mức này. */
export const TINH_TRUYEN = 90;
/** Đạo lữ trong truyện Đấu La 1 (hai chiều). */
const DOI_TRUYEN: [string, string][] = [
  ['duong_tam', 'tieu_vu'], ['dai_moc_bach', 'chu_truc_thanh'], ['ma_hong_tuan', 'bach_tram_huong'], ['ao_tu_tap', 'ninh_vinh_vinh'],
  ['ngoc_thien_hang', 'doc_co_nhan'], ['phong_tieu_thien', 'hoa_vu'], ['dai_su', 'lieu_nhi_long'],
];
const banTruyen = (ma: string): string | undefined => DOI_TRUYEN.find((d) => d.includes(ma))?.find((x) => x !== ma);
export const TUOI_KET = 16, TUOI_CAU_TU = 18, TUOI_SINH_MAX = 50;
/** Song tu: bế quan cùng chỗ với đạo lữ thì tu nhanh hơn; đạo lữ là NPC thường thì thiên phú nhân lên một lần lúc kết. */
export const SONG_TU = 1.2;
/** Đạo lữ là nhân vật truyện: cấp theo bảng cộng thêm nửa cấp mỗi năm song tu, tối đa 10. */
export const SONG_TU_CAP = 0.5, SONG_TU_CAP_MAX = 10;
export const CAU_TU_TIME = 1, CAU_TU_CHANCE = 0.5;
/** Đi cùng người chơi (đạo lữ, người trong chiến đội): hảo cảm tăng mỗi năm. */
export const DONG_HANH = 6;
/** Tặng quà: hảo cảm mỗi lần, trần mỗi năm. */
export const QUA_HAO_CAM = 6, QUA_TRAN = 18;

export const daoLuOf = (run: RunState): NpcState[] => Object.values(run.npcs).filter((n) => n.alive && n.daoLu !== undefined);
const tuoi = (run: RunState, n: NpcState): number => run.year - n.born;

/** Lý do chưa kết đạo lữ được; undefined = kết được. Không hiện nút với người không hợp (cùng giới, con, đã là đạo lữ). */
export function ketBlock(run: RunState, id: string): string | undefined {
  const n = run.npcs[id], p = run.player;
  if (!n?.alive || n.an || n.place !== run.place) return 'Người này không ở đây.';
  if (n.daoLu !== undefined) return 'Đã là đạo lữ.';
  if (n.gender === p.gender) return 'Chỉ kết đạo lữ khác giới.';
  if (n.con) return 'Là con của ngươi.';
  if (run.dead) return 'Kiếp này đã hết.';
  if (run.battle || run.active) return 'Đang có việc dở.';
  if (!n.known) return 'Chưa quen người này.';
  if (age(run) < TUOI_KET || tuoi(run, n) < TUOI_KET) return `Cả hai phải từ ${TUOI_KET} tuổi.`;
  const ban = n.truyen ? banTruyen(n.truyen) : undefined, bn = ban ? run.npcs[`nv.${ban}`] : undefined;
  if (bn?.alive && bn.daoLu === undefined && n.affinity <= TINH_TRUYEN) return `${n.name} đã có ý trung nhân là ${bn.name}: hảo cảm với ngươi phải trên ${TINH_TRUYEN}.`;
  if (n.affinity < DL_HAO_CAM) return `Hảo cảm phải từ ${DL_HAO_CAM} (đang ${Math.round(n.affinity)}).`;
  return undefined;
}
export function ketDaoLu(ctx: Ctx, id: string): void {
  const { run } = ctx, why = ketBlock(run, id), n = run.npcs[id];
  if (why) throw new PlayerError(why);
  n.daoLu = run.year;
  n.diCung = true;
  // NPC thường: song tu làm thiên phú tốt lên; nhân vật truyện thì cộng cấp theo năm (truyen.ts).
  if (!n.truyen) n.talent = Math.round(n.talent * SONG_TU * 100) / 100;
  addLog(ctx, `Kết đạo lữ với ${n.name}.`, 'good');
  ctx.outcome = { title: 'Đạo lữ', choice: n.name, result: 'success', text: [`Ngươi và ${n.name} kết làm đạo lữ. Từ nay ${n.gender === 'nu' ? 'nàng' : 'chàng'} đi cùng ngươi, song tu, cùng ra trận.`], changes: [], items: [] };
}

/** Đạo lữ đi cùng hay ở lại. */
export function doiDiCung(ctx: Ctx, id: string): void {
  const { run } = ctx, n = run.npcs[id];
  if (!n?.alive || n.daoLu === undefined) throw new PlayerError('Không phải đạo lữ.');
  if (run.battle) throw new PlayerError('Đang giao chiến.');
  if (!n.diCung && n.place !== run.place) throw new PlayerError('Phải tới chỗ người ấy mới rủ đi cùng được.');
  n.diCung = !n.diCung;
  addLog(ctx, n.diCung ? `${n.name} đi cùng ngươi.` : `${n.name} ở lại ${ctx.world.place(n.place).name}.`);
}

/** Song tu: có đạo lữ ở cùng chỗ thì tốc tu luyện nhân lên (không cộng dồn nhiều người). */
export const songTu = (run: RunState): NpcState | undefined => daoLuOf(run).find((n) => !n.an && n.place === run.place);
/** Cấp cộng thêm cho đạo lữ là nhân vật truyện. */
export const songTuCap = (n: NpcState, year: number): number => (n.daoLu === undefined ? 0 : Math.min(SONG_TU_CAP_MAX, (year - n.daoLu) * SONG_TU_CAP));

/** Đi cùng người chơi lâu ngày thì thân hơn: hảo cảm mỗi năm. */
export function dongHanhTick(run: RunState): void {
  const y = Math.floor(run.year);
  for (const n of Object.values(run.npcs)) {
    if (!n.alive || !(n.theo || n.diCung)) {
      delete n.caps.dong_hanh;
      continue;
    }
    const tu = n.caps.dong_hanh?.[0] ?? y;
    if (y > tu) n.affinity = Math.min(100, n.affinity + DONG_HANH * (y - tu));
    n.caps.dong_hanh = [y, 0];
  }
}

// ---------- Tặng quà ----------

/** Giá một món quà hợp thân phận người nhận (kim hồn tệ). */
export const giaQua = (n: NpcState): number => UNIT[Math.min(n.realm, UNIT.length - 1)];
export function quaBlock(run: RunState, id: string): string | undefined {
  const n = run.npcs[id];
  if (!n?.alive || n.an || n.place !== run.place) return 'Người này không ở đây.';
  if (!n.known) return 'Chưa quen người này.';
  if (run.dead) return 'Kiếp này đã hết.';
  if (run.battle || run.active) return 'Đang có việc dở.';
  if (n.affinity >= 100) return 'Hảo cảm đã tối đa.';
  if (run.player.stones < giaQua(n)) return `Không đủ ${giaQua(n)} kim.`;
  const term = Math.floor(run.year), used = n.caps.qua?.[0] === term ? n.caps.qua[1] : 0;
  if (used >= QUA_TRAN) return 'Năm nay đã tặng đủ, để năm sau.';
  return undefined;
}
export function tangQua(ctx: Ctx, id: string): void {
  const { run } = ctx, why = quaBlock(run, id), n = run.npcs[id];
  if (why) throw new PlayerError(why);
  const gia = giaQua(n);
  run.player.stones -= gia;
  const got = addAffinity(run, n, QUA_HAO_CAM, 'qua', QUA_TRAN, 1);
  addLog(ctx, `Tặng quà cho ${n.name}: hảo cảm +${got}.`);
}

// ---------- Cầu tự ----------

export function cauTuBlock(run: RunState, id: string): string | undefined {
  const n = run.npcs[id], p = run.player;
  if (!n?.alive || n.daoLu === undefined) return 'Không phải đạo lữ.';
  if (n.an || n.place !== run.place) return 'Đạo lữ không ở đây.';
  if (run.dead) return 'Kiếp này đã hết.';
  if (run.battle || run.active) return 'Đang có việc dở.';
  if (age(run) < TUOI_CAU_TU || tuoi(run, n) < TUOI_CAU_TU) return `Cả hai phải từ ${TUOI_CAU_TU} tuổi.`;
  const nu = p.gender === 'nu' ? age(run) : tuoi(run, n);
  if (nu > TUOI_SINH_MAX) return `Người mẹ đã quá ${TUOI_SINH_MAX} tuổi.`;
  // Vừa có con thì chờ một năm.
  const lan = run.flags[`con_moi:${id}`];
  if (typeof lan === 'number' && run.year - lan < CAU_TU_TIME) return 'Vừa có con, chờ thêm ít lâu.';
  return undefined;
}
/** Sau một năm ở cùng đạo lữ: một nửa khả năng có con. Con là NPC, mang họ cha, võ hồn theo cha hoặc mẹ. */
export function cauTu(ctx: Ctx, id: string): void {
  const { run, world } = ctx, n = run.npcs[id], p = run.player, rng = ctx.rng;
  if (!rng.chance(CAU_TU_CHANCE)) {
    ctx.outcome = { title: 'Cầu tự', choice: n.name, result: 'failure', text: ['Một năm trôi qua, chưa có tin vui.'], changes: [], items: [] };
    return;
  }
  const gender = rng.chance(0.5) ? 'nam' : 'nu', cha = p.gender === 'nam' ? p.name : n.name;
  const ho = cha.split(' ')[0], ten = rng.pick(gender === 'nam' ? world.def.names.nam : world.def.names.nu) ?? 'Nhi';
  const so = Object.values(run.npcs).filter((x) => x.con).length + 1, cid = `con.${so}`;
  // Thiên phú: trung bình cha mẹ (người chơi tính theo tiên thiên hồn lực), dao động nhẹ.
  const ta = Math.min(2, 0.5 + (p.hs?.tt ?? 5) / 10), talent = Math.round(((ta + n.talent) / 2) * rng.range(0.9, 1.15) * 100) / 100;
  const home = run.home ?? run.place;
  const c = addNpc(run, { id: cid, name: `${ho} ${ten}`, gender, age: 0, talent, place: home, affinity: 100 });
  c.con = n.id;
  run.flags[`con_moi:${id}`] = run.year;
  // Võ hồn: theo cha hoặc mẹ; một phần nhỏ thức tỉnh võ hồn khác.
  const vhMe = n.vh ?? npcHonSuOf(run.seed, n.id, Math.max(1, n.realm)).vh, roll = keyed(run.seed, 'con_vh', cid).next();
  c.vh = roll < 0.45 ? (p.hs?.vh ?? vhMe) : roll < 0.9 ? vhMe : npcHonSuOf(run.seed, cid, 1).vh;
  // Trẻ con: chưa tu, chưa đi đâu cho tới tuổi thức tỉnh.
  c.nextAt = c.born + 6;
  meet(ctx, cid);
  addLog(ctx, `${n.name} và ngươi có con: ${c.name} (${gender === 'nam' ? 'con trai' : 'con gái'}).`, 'good');
  ctx.outcome = { title: 'Cầu tự', choice: n.name, result: 'success', text: [`Tin vui: ngươi và ${n.name} có ${gender === 'nam' ? 'một bé trai' : 'một bé gái'}, đặt tên ${c.name}. Đứa bé ở ${world.place(home).name}, sáu tuổi sẽ thức tỉnh võ hồn.`], changes: [], items: [] };
}
