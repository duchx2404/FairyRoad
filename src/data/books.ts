// Sách công pháp. Chiêu nằm trong sách: 40 chiêu × ba ấn bản sinh từ bảng lối tu; tâm pháp viết tay.
import type { El, PathId } from '../core/battle-types.ts';
import { ORIGINS, SOLDIER_SKILLS } from './origins.ts';
import { PATH_IDS, PATHS } from './paths.ts';
import { UNIT } from './realms.ts';
import { SKILLS } from './skills.ts';

export type BookKind = 'tam' | 'chieu' | 'than'; // tâm pháp, chiêu pháp, thân pháp (chưa có quyển nào)
export type Edition = 1 | 2 | 3;
export type BookSource = 'xuat_than' | 'que' | 'ke' | 'dau_gia' | 'thu_cac' | 'roi' | 'su_kien' | 'truyen';

export interface BookDef {
  id: string;
  name: string;
  about: string;
  kind: BookKind;
  school: PathId | 'chung';
  el?: El;
  ngu?: boolean; // ngũ hành: cả năm hành đều vận được
  need: number; // cảnh giới thấp nhất để học
  cap: number; // cảnh giới cao nhất sách còn theo kịp
  edition: Edition;
  price: number; // linh thạch, giá tuyệt đối
  skill?: string;
  pas?: { mp?: number; regen?: number };
  src: BookSource[];
}

export const EDITION_NAME = ['', 'chép tay', 'toàn bản', 'chân bản'];
const TOP = 9; // trần một giới
const EDS: readonly Edition[] = [1, 2, 3];
/** Giá theo ấn bản, nhân cỡ linh thạch của cảnh giới cần; chân bản nhân cỡ của ba cảnh giới sau, vì theo được lâu. */
const SKILL_PRICE = [0, 35, 100, 100];
const TAM_PRICE = [0, 60, 160, 200];
const priceOf = (table: readonly number[], need: number, edition: Edition): number => table[edition] * UNIT[need + (edition === 3 ? 3 : 0)];

const list: BookDef[] = [];

// ---------- Tâm pháp ----------
const basic = (id: string, name: string, about: string, el: El | undefined, price: number, src: BookSource[], pas?: BookDef['pas']): void =>
  void list.push({ id, name, about, kind: 'tam', school: 'chung', ...(el && { el }), need: 0, cap: 2, edition: 1, price, ...(pas && { pas }), src });
basic('t_vo', 'Thanh Tâm Dẫn Khí Thuật', 'Pháp môn dẫn khí phổ biến nhất. Ai cũng tu được, nhưng chẳng ai tu nhanh.', undefined, 15, ['que', 'ke', 'su_kien']);
const BASIC: Record<El, [string, string]> = {
  kim: ['Kim Cương Luyện Khí Quyết', 'Luyện kim khí vào xương.'],
  moc: ['Thanh Mộc Trường Sinh Quyết', 'Hấp thụ sinh cơ cỏ cây.'],
  thuy: ['Nhược Thủy Quyết', 'Chân nguyên mềm như nước, liên miên không dứt.'],
  hoa: ['Liệt Hỏa Luyện Thân Quyết', 'Lấy lửa rèn thân, nóng nảy mà mạnh.'],
  tho: ['Hậu Thổ Quyết', 'Chậm chạp nhưng vững như đất.'],
  loi: ['Kinh Lôi Dẫn Điện Quyết', 'Dẫn sét vào kinh mạch. Đau, nhưng nhanh.'],
  phong: ['Cang Phong Quyết', 'Thở theo gió, gió sắc như dao.'],
  bang: ['Hàn Băng Tĩnh Tâm Quyết', 'Lấy tĩnh chế động, chân nguyên lạnh thấu xương.'],
};
const MID: Record<El, [string, string]> = {
  kim: ['Canh Kim Kiếm Điển', 'Kim khí chí cương, dồn cả vào một đường.'],
  moc: ['Thái Ất Thanh Mộc Kinh', 'Chân kinh mộc hệ cổ xưa, sinh sinh bất tức.'],
  thuy: ['Huyền Thủy Chân Quyết', 'Nước nuôi vạn vật, cũng nuôi chân nguyên.'],
  hoa: ['Liệt Dương Chân Công', 'Hỏa công chí dương, càng vận càng nóng.'],
  tho: ['Ngũ Hành Luân Chuyển Công', 'Cho năm hành luân chuyển trong kinh mạch, quy về thổ.'],
  loi: ['Tử Tiêu Thần Lôi Kinh', 'Dẫn tử lôi chín tầng trời.'],
  phong: ['Phù Vân Bộ Hư Quyết', 'Thân nhẹ như mây, khí đi như gió.'],
  bang: ['Tinh Hải Thâm Uyên Quyết', 'Chân nguyên sâu và lạnh như biển đêm đầy sao.'],
};
export const TAM_ELS = Object.keys(BASIC) as El[];
for (const el of TAM_ELS) basic(`t_${el}`, BASIC[el][0], BASIC[el][1], el, 45, ['xuat_than', 'ke', 'thu_cac', 'su_kien'], { mp: 1, regen: 0.1 });
for (const el of TAM_ELS) for (const edition of EDS) list.push({
  id: `t2_${el}_${edition}`, name: `${MID[el][0]} (${EDITION_NAME[edition]})`, about: MID[el][1], kind: 'tam', school: 'chung', el, ...(el === 'tho' && { ngu: true }),
  need: 2, cap: [0, 4, 6, TOP][edition], edition, price: priceOf(TAM_PRICE, 2, edition), pas: { mp: 4, regen: 0.4 },
  // Không tông vừa, tông lớn nào hệ phong hay băng: bản tốt của hai hệ ấy chỉ có ở kệ, đấu giá, sự kiện.
  src: ([[], ['ke', 'thu_cac', 'su_kien'], ['ke', 'dau_gia', 'thu_cac', 'su_kien'], ['dau_gia', 'thu_cac']] as BookSource[][])[edition].filter((s) => s !== 'thu_cac' || edition === 1 || (el !== 'phong' && el !== 'bang')),
});

// ---------- Chiêu ----------
/** Cảnh giới cần để học chiêu thứ mấy của một lối. */
const SKILL_NEED = [1, 1, 2, 3, 4];
/** Chân bản hệ phong, lôi của Ảnh Tu: sáu đại tông không tông nào giữ. */
const NO_SECT = ['phong_nhan', 'phong_loi'];
const GIFTS = new Set(Object.values(ORIGINS).map((o) => o.gift));
for (const path of PATH_IDS) PATHS[path].skills.forEach(({ id }, i) => {
  const s = SKILLS[id], need = SKILL_NEED[i];
  for (const edition of EDS) list.push({
    id: `s_${id}_${edition}`, name: `${s.name} (${EDITION_NAME[edition]})`, about: s.about, kind: 'chieu', school: path, ...(s.el && { el: s.el }),
    need, cap: [0, need + 1, need + 2, Math.min(TOP, need + 6)][edition], edition, price: Math.round(priceOf(SKILL_PRICE, need, edition) * (s.ult ? 1.5 : 1)), skill: id,
    src: [...([[], ['ke', 'thu_cac', 'roi', 'su_kien', 'truyen'], ['ke', 'dau_gia', 'thu_cac', 'su_kien', 'truyen'], ['ke', 'dau_gia', 'thu_cac']] as BookSource[][])[edition].filter((x) => x !== 'thu_cac' || edition < 3 || !NO_SECT.includes(id)), ...(edition === 1 && GIFTS.has(id) ? ['xuat_than'] as const : []), ...(edition === 1 && SOLDIER_SKILLS.includes(id) ? ['que'] as const : [])],
  });
});

export const BOOKS: Record<string, BookDef> = Object.fromEntries(list.map((b) => [b.id, b]));
export const BOOK_LIST: readonly BookDef[] = list;
export const skillBook = (skill: string, edition: Edition = 1): BookDef | undefined => BOOKS[`s_${skill}_${edition}`];

/** Lời giới thiệu trong hành trang. */
export const bookLine = (b: BookDef): string => (b.kind === 'tam' ? 'Tâm pháp' : `Chiêu của ${PATHS[b.school as PathId].name}${SKILLS[b.skill!].ult ? ', tuyệt kỹ' : ''}`);
