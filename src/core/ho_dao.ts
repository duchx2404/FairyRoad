// Hộ đạo giả (user 2026-12-07): đích hệ ra đường phải có hộ đạo giả, ít nhất một Phong Hào Đấu La.
// Đích hệ của tộc giữ tông (Thiên gia với Võ Hồn Điện; Đường, Ninh, Ngọc gia với thượng tam tông), còn trong tông ấy.
// Hộ đạo giả giữ mạng chứ không đánh thay: kẻ cướp phục kích dọc đường thấy là tản đi; trận nào người chơi thua thì
// hộ đạo giả ra tay cứu, chỉ mang thương. Săn hồn thú, đánh nhau vẫn tự làm để hồn hoàn, công lao là của mình.
// Người là ai (user chốt): Võ Hồn Điện thì một cung phụng (Kim Ngạc, Thiên Quân, Hàng Ma; vị ấy mất thì vị khác còn sống),
// tông khác thì tên đặt bừa, cố định theo kiếp (họ của tộc). Không lấy Xà Long, Thứ Huyết, Kiếm, Cốt Đấu La (đang hộ người khác trong truyện).
import { hsLevel } from '../data/realms.ts';
import { keyed } from './rng.ts';
import type { RunState } from './state.ts';
import { TOC } from './thuc_tinh.ts';
import type { World } from './world.ts';

/** Tự mình tới Phong Hào Đấu La (cấp 91) thì hộ đạo giả về. */
export const HO_DAO_TOI = 91;
/** Cung phụng Võ Hồn Điện có thể làm hộ đạo giả (Thiên Đạo Lưu là đại cung phụng, không đi hộ đạo). */
export const CUNG_PHUNG = ['nv.kim_ngac', 'nv.thien_quan', 'nv.hang_ma'];

/** Hộ đạo giả đang theo sát người chơi ("Kim Ngạc Đấu La, cung phụng Võ Hồn Điện"); không có thì undefined. */
export function hoDao(run: RunState, world: World): string | undefined {
  const p = run.player, toc = p.hs?.toc ? TOC[p.hs.toc] : undefined, t = run.tong;
  if (!toc || !t || run.dead || p.origin.replace(/^hs:/, '') !== 'dich_he' || hsLevel(p.realm, p.stage) >= HO_DAO_TOI) return undefined;
  const fac = (world.def.factions ?? []).find((f) => f.id === t.fac);
  if (!fac || fac.name !== toc.seat || world.diet.has(fac.id)) return undefined;
  const rng = keyed(run.seed, 'ho_dao');
  if (fac.name === 'Võ Hồn Điện') {
    // Vị được chọn từ đầu kiếp; vị ấy mất thì lần lượt các vị sau còn sống.
    const dau = rng.int(0, CUNG_PHUNG.length - 1);
    for (let i = 0; i < CUNG_PHUNG.length; i++) {
      const n = run.npcs[CUNG_PHUNG[(dau + i) % CUNG_PHUNG.length]];
      if (n?.alive) return `${n.name}, cung phụng Võ Hồn Điện`;
    }
  }
  const names = world.def.names, ho = toc.ten.split(' ')[0];
  const ten = rng.pick(rng.chance(0.75) ? names.nam : names.nu) ?? 'Vô Danh';
  return `${ho} ${ten}, Phong Hào Đấu La của ${fac.name}`;
}
