// Vật phẩm. Giá là giá TUYỆT ĐỐI, không theo cảnh giới người chơi. Vật thường có bốn phẩm; vật phẩm thấp dùng ở cảnh giới cao thì dược lực kém.
import type { ItemDef } from '../core/game.ts';
import { BOOK_LIST, bookLine } from './books.ts';
import { HS_ITEMS, HS_PHAM_TOP } from './hon_su/hang.ts';

/** Phẩm 1..4: giá nhân (cỡ linh thạch của cảnh giới đầu phẩm) và cảnh giới cao nhất còn đủ dược lực. */
export const GRADE_NAME = ['', 'hạ phẩm', 'trung phẩm', 'thượng phẩm', 'cực phẩm'];
export const GRADE_PRICE = [0, 1, 4, 15, 50];
const GRADE_TOP = [0, 1, 3, 5, 99];
export const gradeOf = (realm: number): number => GRADE_TOP.findIndex((top, g) => g > 0 && realm <= top);

type Base = Omit<ItemDef, 'base' | 'grade' | 'kind'> & { kind: 'duoc' | 'lieu' };
const BASES: readonly Base[] = [
  { id: 'thao', kind: 'lieu', name: 'Linh thảo', about: 'Nhai sống giảm 8 thương thế, trong trận hồi 10% khí huyết, hoặc đem bán.', price: 8, use: [{ do: 'injury', add: -8 }], fight: { heal: 0.1 } },
  { id: 'khoang', kind: 'lieu', name: 'Linh khoáng', about: 'Đem bán ở trấn, thành, phường thị.', price: 10 },
  { id: 'hoi', kind: 'duoc', name: 'Đan hồi thương', about: 'Giảm 40 thương thế và 15 vết tổn, trong trận hồi 40% khí huyết.', price: 15, use: [{ do: 'injury', add: -40 }, { do: 'scar', add: -15 }], fight: { heal: 0.4 } },
  { id: 'tinh', kind: 'duoc', name: 'Đan tĩnh tâm', about: 'Giảm 25 tâm ma, trong trận xoá hoảng sợ, mê hoặc, câm lặng.', price: 15, use: [{ do: 'demon', add: -25 }], fight: { clear: true } },
  { id: 'tu', kind: 'duoc', name: 'Đan tụ khí', about: 'Tăng 25% tu vi của tiểu cảnh giới đang tu.', price: 20, use: [{ do: 'exp', add: 0.25 }] },
  { id: 'pha', kind: 'duoc', name: 'Đan phá cảnh', about: 'Lần đột phá kế tiếp thêm 8% tỉ lệ.', price: 60, flag: 'phaCanh' },
  { id: 'tho', kind: 'duoc', name: 'Đan kéo dài thọ', about: 'Tăng 4% thọ nguyên của cảnh giới đang có.', price: 80, use: [{ do: 'life', add: 4 }] },
  { id: 'bua', kind: 'duoc', name: 'Bùa hộ thân', about: 'Tự dùng khi gặp nạn nặng ngoài trận: giảm nửa thương thế lần đó. Trong trận dựng khiên bằng 30% khí huyết.', price: 25, fight: { shield: 0.3 } },
];
/** Mã vật theo phẩm: hạ phẩm là mã gốc, còn lại thêm đuôi .2 .3 .4. */
export const gradeId = (base: string, grade: number): string => (grade > 1 ? `${base}.${grade}` : base);
export const BASE_IDS: readonly string[] = BASES.map((b) => b.id);

export const ITEMS: readonly ItemDef[] = [
  ...BASES.flatMap((b) => [1, 2, 3, 4].map((grade): ItemDef => ({
    ...b, id: gradeId(b.id, grade), base: b.id, grade, price: b.price * GRADE_PRICE[grade],
    name: grade > 1 ? `${b.name} ${GRADE_NAME[grade]}` : b.name,
    about: b.kind === 'duoc' && grade < 4 ? `${b.about} Đủ dược lực tới ${['', 'Luyện Khí', 'Kết Đan', 'Hóa Thần'][grade]}.` : b.about,
  }))),
  ...BOOK_LIST.map((b): ItemDef => ({ id: b.id, name: b.name, about: `${bookLine(b)}. ${b.about}`, kind: 'sach', book: b.id, price: Math.floor(b.price * 0.4) })),
  // Hàng thế giới hồn sư: chung một bảng để trận đánh, túi đồ tra được; chỉ có được ở thế giới hồn sư.
  ...HS_ITEMS,
];
export const ITEM: ReadonlyMap<string, ItemDef> = new Map(ITEMS.map((i) => [i.id, i]));

/** Dược lực còn lại khi dùng ở cảnh giới này: mỗi phẩm thiếu chỉ còn ba phần mười. Thuốc hồn sư theo bảng phẩm riêng. */
export const potency = (id: string, realm: number): number => {
  const it = ITEM.get(id), need = it?.hs ? HS_PHAM_TOP.findIndex((top, g) => g > 0 && realm <= top) : gradeOf(realm);
  return 0.3 ** Math.max(0, need - (it?.grade ?? 4));
};
/** Vật cùng gốc có dược lực tốt nhất ở cảnh giới này, phẩm thấp trước nếu ngang nhau. */
export function bestOf(bag: Record<string, number>, base: string, realm: number): string | undefined {
  const own = [1, 2, 3, 4].map((g) => gradeId(base, g)).filter((id) => bag[id] > 0);
  return own.sort((a, b) => potency(b, realm) - potency(a, realm))[0];
}
