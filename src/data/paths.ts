// Tám lối tu: năm chiêu mỗi lối, mốc chiêu của người khác, và lối của người khác suy từ seed.
import type { El, PathId } from '../core/battle-types.ts';
import { keyed } from '../core/rng.ts';
import type { World } from '../core/world.ts';
import { ELS } from './els.ts';

export interface PathDef {
  name: string;
  about: string;
  skills: { id: string; realm: number; stage: number }[];
}

/** Mốc người khác có chiêu:Luyện Khí sơ kỳ, Luyện Khí hậu kỳ, Trúc Cơ, Kết Đan (tuyệt kỹ), Nguyên Anh. */
const OPEN = [[1, 0], [1, 2], [2, 0], [3, 0], [4, 0]] as const;
const path = (name: string, about: string, ids: string): PathDef => ({ name, about, skills: ids.split(' ').map((id, i) => ({ id, realm: OPEN[i][0], stage: OPEN[i][1] })) });

export const PATHS: Record<PathId, PathDef> = {
  kiem: path('Kiếm Tu', 'Một thanh kiếm, đi thẳng. Sát thương cao, phá thủ, ít thủ đoạn giữ mình.', 'luu_thuy ngu_kiem canh_kim van_kiem pha_thien'),
  the: path('Thể Tu', 'Lấy thân làm giáp. Dựng khiên chịu đòn; còn khiên thì kẻ đánh cũng đau.', 'dia_chan kim_chung that_thuong ba_son kim_than'),
  phu: path('Phù Tu', 'Bùa chú khống chế: làm chậm, choáng, câm lặng, phá thủ.', 'han_bang loi_phu ngu_hanh van_van thai_cuc'),
  dan: path('Đan Tu', 'Lửa đan đánh người, sinh khí cứu mình. Bền bỉ, càng kéo dài càng lợi.', 'hoa_cau hoi_xuan dia_hoa phap_luan thuy_man'),
  huyet: path('Huyết Tu', 'Đổi máu lấy sát thương, rồi hút lại từ kẻ địch.', 'huyet_sat nhien_huyet huyet_vu huyet_nguyet tich_huyet'),
  quy: path('Quỷ Tu', 'Sai khiến u hồn: địch run tay, mỏng giáp, mất sinh lực.', 'phe_hon hac_vu cau_hon bach_quy van_ma'),
  doc: path('Độc Tu', 'Dồn độc từng lớp, để thời gian giết người.', 'doc_vu dang_la thuc_cot cuu_u van_moc'),
  anh: path('Ảnh Tu', 'Nhanh, khó trúng, đánh từ trong bóng.', 'u_anh phu_van phong_nhan kinh_hoa phong_loi'),
};
export const PATH_IDS = Object.keys(PATHS) as PathId[];

/** Hệ của người chơi: theo seed. */
export const playerEl = (seed: string): El => keyed(seed, 'el').pick(ELS)!;

/** Chính đạo chuộng bốn lối đầu, ma đạo chuộng bốn lối sau. */
export const CHINH: readonly PathId[] = ['kiem', 'the', 'phu', 'dan'];
export function npcPath(seed: string, npc: { id: string; faction?: string }, world: World): PathId {
  const side = (npc.faction && world.factions.get(npc.faction)?.side) || 'trung';
  return keyed(seed, 'path', npc.id).weighted(PATH_IDS, (p) => (side === 'trung' ? 2 : (side === 'chinh') === CHINH.includes(p) ? 8 : 1))!;
}
/** Hệ của người khác: theo thế lực, phần nhỏ khác hệ. */
export function npcEl(seed: string, npc: { id: string; faction?: string }, world: World): El {
  const rng = keyed(seed, 'el', npc.id), any = rng.pick(ELS)!, own = npc.faction && world.factions.get(npc.faction)?.el;
  return own && rng.chance(0.75) ? (own as El) : any;
}

/** Chiêu của người khác: coi như đã học từ trước theo cảnh giới. Người chơi thì phải có sách (xem core/study.ts). */
export const npcSkills = (p: PathId, realm: number, stage: number): string[] =>
  PATHS[p].skills.filter((s) => realm > s.realm || (realm === s.realm && stage >= s.stage)).map((s) => s.id);
