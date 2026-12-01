// Xuất thân trời gieo, và việc ở thôn khởi đầu. Quyển đầu tiên không bao giờ phải mua.
import type { PathId } from '../core/battle-types.ts';
import type { Stat } from '../core/state.ts';

export interface OriginDef {
  id: string;
  name: string;
  about: string;
  stat: Partial<Record<Stat, number>>;
  stones: number;
  bag?: Record<string, number>;
  /** Quà: 'tam' = tâm pháp nhập môn hợp linh căn; id chiêu = sách chép tay; 'duong' = biết sẵn đường tới phường thị gần nhất. */
  gift: string;
}

const list: OriginDef[] = [
  { id: 'tieu_phu', name: 'Con tiều phu', about: 'Lên núi đốn củi từ nhỏ, vai dày gân chắc. Trong bó củi cha để lại có một quyển võ kỹ ố vàng.', stat: { can: 1 }, stones: 10, gift: 'dia_chan' },
  { id: 'nha_chai', name: 'Con nhà chài', about: 'Sinh trên thuyền, lớn trên sóng. Có lần kéo lưới được một ống đồng, bên trong là sách.', stat: { khi: 1 }, stones: 15, gift: 'tam' },
  { id: 'hieu_thuoc', name: 'Học việc hiệu thuốc', about: 'Biết tên trăm loại cỏ thuốc trước khi biết chữ. Ông lang cho mang theo ít thuốc và một bản chép.', stat: { ngo: 1 }, stones: 20, bag: { thao: 3, hoi: 1 }, gift: 'hoa_cau' },
  { id: 'tieu_cuc', name: 'Con nhà tiêu cục', about: 'Cầm đao kiếm từ năm sáu tuổi. Tổng tiêu đầu dúi cho một bản kiếm chép dở.', stat: { can: 1 }, stones: 40, gift: 'ngu_kiem' },
  { id: 'thu_dong', name: 'Thư đồng nhà quan', about: 'Hầu sách cho nhà quan, đọc lén nhiều hơn chủ đọc. Lúc rời phủ mang theo một quyển không ai nhớ tới.', stat: { ngo: 1 }, stones: 15, gift: 'tam' },
  { id: 'muc_dong', name: 'Mục đồng thảo nguyên', about: 'Chăn ngựa trên đồng cỏ, quen gió tuyết và tiếng sói. Có đạo sĩ qua đường đổi sách lấy bầu sữa.', stat: { than: 1 }, stones: 8, gift: 'tam' },
  { id: 'thuong_doi', name: 'Con thương đội sa mạc', about: 'Sinh giữa đường buôn, đọc sao trời trước khi đọc chữ. Không có sách, nhưng biết nơi nào bán sách.', stat: { khi: 1 }, stones: 60, gift: 'duong' },
  { id: 'tho_ren', name: 'Con thợ rèn', about: 'Lò nhà đỏ lửa quanh năm, nghe tiếng sắt là biết thép tốt xấu. Khách trả tiền rèn bằng một bản võ kỹ.', stat: { can: 1 }, stones: 18, gift: 'kim_chung' },
];
export const ORIGINS: Record<string, OriginDef> = Object.fromEntries(list.map((o) => [o.id, o]));
export const ORIGIN_IDS = list.map((o) => o.id);
/** Kiếp cũ chuyển sang. */
export const originName = (id: string): string => ORIGINS[id]?.name ?? 'Người cũ';

/** Phẩm linh căn bằng chữ. */
export const rootName = (root: number): string => (root < 0.85 ? 'hạ phẩm' : root < 1.1 ? 'trung phẩm' : root < 1.4 ? 'thượng phẩm' : 'cực phẩm');

export interface HomeJob {
  id: string;
  name: string;
  about: string;
  years: number;
  gives: 'tam' | 'chieu';
  done: string;
}
export const HOME_JOBS: readonly HomeJob[] = [
  { id: 'thay_do', name: 'Giúp việc cho thầy đồ', about: 'Thầy đồ trong thôn có một quyển dẫn khí, cả đời chưa luyện nổi.', years: 0.4, gives: 'tam', done: 'Ngươi quét sân, mài mực mấy tháng liền. Thầy đồ mở rương, đưa ngươi quyển dẫn khí: "Ta già rồi. Ngươi thử xem."' },
  { id: 'lao_binh', name: 'Gánh nước cho lão binh', about: 'Lão binh cuối thôn từng theo tu sĩ ra trận, còn giữ một bản chép võ kỹ.', years: 0.4, gives: 'chieu', done: 'Ngày nào ngươi cũng gánh đầy hai chum nước. Lão binh không cảm ơn, chỉ ném cho ngươi bản chép: "Nhập đạo rồi hãy luyện, không thì gãy xương."' },
];
/** Chiêu lão binh có thể truyền: võ kỹ chính đạo dễ học. */
export const SOLDIER_SKILLS = ['luu_thuy', 'ngu_kiem', 'dia_chan', 'kim_chung', 'han_bang', 'loi_phu', 'hoa_cau'];
/** Dáng người lúc chưa theo lối nào, chỉ để vẽ. */
export const ORIGIN_LOOK: Record<string, PathId> = { tieu_phu: 'the', nha_chai: 'kiem', hieu_thuoc: 'dan', tieu_cuc: 'kiem', thu_dong: 'phu', muc_dong: 'kiem', thuong_doi: 'kiem', tho_ren: 'the' };
