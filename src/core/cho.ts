// Thế giới hồn sư, đợt H5a: tiệm và trang bị (thiết kế docs/THE_GIOI_HON_SU.md mục 0.5).
// Luật theo game tham khảo (CO_CHE.md mục 10): bán cho tiệm 60% giá, giá mỗi nơi trôi ±20% theo năm, tiệm có tồn kho hồi mỗi năm.
// Số liệu là đề xuất, đo lại bằng bot.
import { giveItem } from './events.ts';
import { keyed, type Rng } from './rng.ts';
import type { Cot } from './hon_cot.ts';
import { HON_THU } from '../data/hon_su/hon_thu.ts';
import { addLog, PlayerError, type Ctx, type Player, type RunState } from './state.ts';
import { roundTien, tien } from './tien.ts';
import type { ItemDef } from './game.ts';
import type { World } from './world.ts';
import { ITEMS } from '../data/items.ts';

export type Tiem = 'thuoc' | 'binh' | 'hdk' | 'hac';
export const TEN_TIEM: Record<Tiem, string> = { thuoc: 'Tiệm thuốc', binh: 'Tiệm binh khí', hdk: 'Tiệm hồn đạo khí', hac: 'Hắc thị' };
const NHAT_NGUYET = 'Nhật Nguyệt Đế Quốc';

/** Tiệm có ở một nơi. Hồn đạo khí: Nhật Nguyệt và các thành trấn cảng (tên có chữ "Hải"). Hắc thị (H5d): Hồn Sư Thị và kinh đô. */
export function tiemAt(world: World, place: string): Tiem[] {
  const p = world.place(place), nn = world.def.regions?.find((r) => r.id === p.region)?.name === NHAT_NGUYET, out: Tiem[] = [];
  if (['tran', 'thanh', 'kinh', 'cho'].includes(p.kind)) out.push('thuoc');
  if (['thanh', 'kinh', 'quan', 'cho'].includes(p.kind)) out.push('binh');
  if (['tran', 'thanh', 'kinh', 'cho'].includes(p.kind) && (nn || p.name.includes('Hải'))) out.push('hdk');
  if (['cho', 'kinh'].includes(p.kind)) out.push('hac');
  return out;
}

// ---------- Hồn cốt: giá, mua bán (user chốt: chỉ ở đấu giá và hắc thị) ----------

/** Giá một khối hồn cốt (kim): theo niên hạn, vị trí (đầu ×1,5, khu cán ×1,2, ngoại phụ ×3). Nghìn năm 30, vạn năm ~380, 10 vạn ~4.800. */
const VI_GIA = [1.5, 1.2, 1, 1, 1, 1, 3];
export const giaCot = (c: Cot): number => Math.round(30 * (c.nam / 1000) ** 1.1 * VI_GIA[c.vi]);
/** Hắc thị bán đắt hơn giá gốc 3 phần 10, thu mua bằng nửa giá gốc, không hỏi nguồn. */
export const HAC_BAN = 1.3, HAC_MUA = 0.5;
/** Mã món hồn cốt (cho đấu giá): cot:loài:niên hạn:vị trí. */
export const cotId = (c: Cot): string => `cot:${c.loai}:${c.nam}:${c.vi}`;
export function cotFromId(id: string): Cot | undefined {
  const m = /^cot:([^:]+):(\d+):(\d)$/.exec(id), t = m && HON_THU.find((x) => x.id === m[1]);
  return m && t ? { loai: t.id, ten: t.ten, nam: Number(m[2]), huong: t.huong[0] ?? 'cuong_cong', vi: Number(m[3]) } : undefined;
}
/** Một khối hồn cốt ngẫu nhiên: niên hạn nghìn tới khoảng 3 vạn năm, hiếm khi từ 10 vạn; ngoại phụ hiếm. */
export function cotNgauNhien(rng: Rng, hi = 30000): Cot {
  const loai = rng.pick(HON_THU.filter((t) => t.chac && t.nam[1] >= 1000))!;
  const nam = rng.chance(0.05) ? Math.round(100000 * 2 ** rng.next()) : Math.round(Math.exp(Math.log(1000) + (Math.log(hi) - Math.log(1000)) * rng.next() ** 1.5));
  return { loai: loai.id, ten: loai.ten, nam, huong: rng.pick(loai.huong) ?? 'cuong_cong', vi: rng.chance(0.03) ? 6 : rng.int(0, 5) };
}
export interface CotBan { i: number; cot: Cot; gia: number; block?: string }
/** Hồn cốt hắc thị bày bán năm nay (1–3 khối). */
export function hacCot(run: RunState, world: World, place = run.place): CotBan[] {
  if (!tiemAt(world, place).includes('hac')) return [];
  const y = Math.floor(run.year), rng = keyed(run.seed, 'hac_cot', place, y), n = rng.int(1, 3), bought = run.cho?.[place]?.[0] === y ? run.cho[place][1] : {};
  return Array.from({ length: n }, (_, i) => {
    const cot = cotNgauNhien(rng), gia = Math.round(giaCot(cot) * HAC_BAN);
    const block = bought[`cot${i}`] ? 'Đã bán.' : run.dead ? 'Kiếp này đã hết.' : run.active || run.battle ? 'Đang có việc dở.' : run.player.stones < gia ? `Không đủ tiền (cần ${tien(gia)}).` : undefined;
    return { i, cot, gia, ...(block && { block }) };
  });
}
export function muaCot(ctx: Ctx, i: number): void {
  const { run, world } = ctx, h = hacCot(run, world).find((x) => x.i === i);
  if (!h) throw new PlayerError('Hắc thị không có khối này.');
  if (h.block) throw new PlayerError(h.block);
  if (!run.player.hs) throw new PlayerError('Chỉ hồn sư.');
  const y = Math.floor(run.year), cho = (run.cho ??= {});
  if (cho[run.place]?.[0] !== y) cho[run.place] = [y, {}];
  cho[run.place][1][`cot${i}`] = 1;
  run.player.stones = roundTien(run.player.stones - h.gia);
  (run.player.hs.cotTui ??= []).push(h.cot);
  addLog(ctx, `Mua ở hắc thị: hồn cốt ${h.cot.ten} ${h.cot.nam.toLocaleString('vi-VN')} năm, ${tien(h.gia)}.`);
}
/** Bán một khối hồn cốt đang cất (chưa dung hợp) cho hắc thị. */
export function banCotBlock(run: RunState, world: World, i: number): string | undefined {
  if (!tiemAt(world, run.place).includes('hac')) return 'Chỉ hắc thị thu mua hồn cốt.';
  if (!run.player.hs?.cotTui?.[i]) return 'Không có khối này.';
  return run.active || run.battle ? 'Đang có việc dở.' : undefined;
}
export function banCot(ctx: Ctx, i: number): void {
  const why = banCotBlock(ctx.run, ctx.world, i);
  if (why) throw new PlayerError(why);
  const tui = ctx.run.player.hs!.cotTui!, [c] = tui.splice(i, 1), gia = Math.round(giaCot(c) * HAC_MUA);
  ctx.run.player.stones = roundTien(ctx.run.player.stones + gia);
  addLog(ctx, `Bán cho hắc thị hồn cốt ${c.ten} ${c.nam.toLocaleString('vi-VN')} năm, được ${tien(gia)}.`);
}
const isNN = (world: World, place: string): boolean => world.def.regions?.find((r) => r.id === world.place(place).region)?.name === NHAT_NGUYET;

/** Phẩm thuốc cao nhất bày bán: trấn trung phẩm, thành và cửa ải thượng phẩm, kinh đô và Hồn Sư Thị cực phẩm. */
const PHAM_MAX: Record<string, number> = { tran: 2, thanh: 3, quan: 3, kinh: 4, cho: 4 };
/** Tồn mỗi năm: thuốc theo phẩm, binh khí, ám khí, hồn đạo khí. */
const TON_THUOC = [0, 10, 5, 2, 1];
const TON: Record<string, number> = { vu_khi: 3, giap: 3, am_khi: 20, hdk: 2, tinh_giao: 30 };

export interface Hang { item: ItemDef; gia: number; con: number; block?: string }
/** Hàng ở chỗ đang đứng, theo tiệm. Giá năm nay của nơi này trôi ±20% quanh giá gốc. */
export function hangAt(run: RunState, world: World, place = run.place): { tiem: Tiem; hang: Hang[] }[] {
  const p = world.place(place), y = Math.floor(run.year), bought = run.cho?.[place]?.[0] === y ? run.cho[place][1] : {};
  return tiemAt(world, place).map((tiem) => ({
    tiem,
    hang: ITEMS.filter((i) => i.hs && i.tiem === tiem && i.gia && (!i.nn || isNN(world, place)) && (i.kind !== 'thuoc' || (i.grade ?? 1) <= (PHAM_MAX[p.kind] ?? 1))).map((item) => {
      const gia = roundTien(item.gia! * (0.8 + 0.4 * keyed(run.seed, 'gia', place, item.id, y).next()));
      const ton = item.kind === 'thuoc' ? TON_THUOC[item.grade ?? 1] : TON[item.kind ?? ''] ?? 1, con = Math.max(0, ton - (bought[item.id] ?? 0));
      const block = run.dead ? 'Kiếp này đã hết.' : run.active || run.battle ? 'Đang có việc dở.' : !con ? 'Hết hàng, sang năm mới có.' : run.player.stones < gia ? `Không đủ tiền (cần ${tien(gia)}).` : undefined;
      return { item, gia, con, ...(block && { block }) };
    }),
  })).filter((t) => t.hang.length);
}

export function mua(ctx: Ctx, id: string): void {
  const { run, world } = ctx, h = hangAt(run, world).flatMap((t) => t.hang).find((x) => x.item.id === id);
  if (!h) throw new PlayerError('Nơi này không bán món đó.');
  if (h.block) throw new PlayerError(h.block);
  const y = Math.floor(run.year), cho = (run.cho ??= {});
  if (cho[run.place]?.[0] !== y) cho[run.place] = [y, {}];
  cho[run.place][1][id] = (cho[run.place][1][id] ?? 0) + 1;
  run.player.stones = roundTien(run.player.stones - h.gia);
  giveItem(ctx, id, 1);
  addLog(ctx, `Mua ${h.item.name}, ${tien(h.gia)}.`);
}

// ---------- Trang bị ----------

export const HDK_O = 2;
/** Vũ khí, giáp thường và ám khí nhạt dần theo cảnh giới: đủ sức tới Đại Hồn Sư, nửa ở Hồn Tôn, gần như vô dụng từ Hồn Vương. */
export const TRANG_FADE = [1, 1, 1, 1, 0.5, 0.25, 0.05];
export const fade = (realm: number): number => TRANG_FADE[Math.min(realm, TRANG_FADE.length - 1)];

const itemOf = (id: string): ItemDef | undefined => ITEMS.find((i) => i.id === id);
/** Các món đang mặc (còn trong túi). */
export function trangList(p: Player): ItemDef[] {
  const t = p.hs?.trang;
  if (!t) return [];
  return [t.vu_khi, t.giap, ...(t.hdk ?? [])].filter((id): id is string => !!id && p.bag[id] > 0).map(itemOf).filter((i): i is ItemDef => !!i?.trang);
}
export const dangMac = (p: Player, id: string): boolean => trangList(p).some((i) => i.id === id);

export function macBlock(run: RunState, id: string): string | undefined {
  const p = run.player, i = itemOf(id);
  if (!p.hs) return 'Chỉ hồn sư dùng được.';
  if (!i?.trang || !(p.bag[id] > 0)) return 'Không có món này.';
  if (run.battle || run.active) return 'Đang có việc dở.';
  if (dangMac(p, id)) return 'Đang đeo rồi.';
  if (i.trang.o === 'hdk' && (p.hs.trang?.hdk ?? []).filter((x) => p.bag[x] > 0).length >= HDK_O) return `Chỉ đeo được ${HDK_O} hồn đạo khí, tháo bớt một món trước.`;
  return undefined;
}
export function mac(ctx: Ctx, id: string): void {
  const why = macBlock(ctx.run, id);
  if (why) throw new PlayerError(why);
  const p = ctx.run.player, i = itemOf(id)!, t = (p.hs!.trang ??= {});
  if (i.trang!.o === 'hdk') t.hdk = [...(t.hdk ?? []).filter((x) => p.bag[x] > 0), id];
  else t[i.trang!.o] = id;
}
export function thao(ctx: Ctx, id: string): void {
  const p = ctx.run.player, t = p.hs?.trang;
  if (!t || !dangMac(p, id)) throw new PlayerError('Không đeo món này.');
  if (ctx.run.battle) throw new PlayerError('Đang giao chiến.');
  if (t.vu_khi === id) delete t.vu_khi;
  if (t.giap === id) delete t.giap;
  t.hdk = (t.hdk ?? []).filter((x) => x !== id);
}

/** Cộng chỉ số của trang bị (đã tính nhạt dần), để dựng người chơi trong trận. */
export function trangMods(p: Player): { atk: number; def: number; speed: number; shield: number } {
  const k = fade(p.realm), out = { atk: 0, def: 0, speed: 0, shield: 0 };
  for (const i of trangList(p)) {
    const t = i.trang!, f = t.o === 'hdk' || t.than ? 1 : k;
    out.atk += (t.atk ?? 0) * f;
    out.def += (t.def ?? 0) * f;
    out.speed += (t.speed ?? 0) * (t.speed! < 0 ? 1 : f);
    out.shield += t.shield ?? 0;
  }
  return out;
}
/** Hồn đạo khí bắn được trong trận (mỗi trận một phát mỗi món). */
export const sungList = (p: Player): ItemDef[] => trangList(p).filter((i) => i.trang!.dmg);
/** Đi đường nhanh hơn nhờ hồn đạo khí phi hành. */
export const diNhanh = (p: Player): number => Math.max(1, ...trangList(p).map((i) => i.trang!.di ?? 1));
