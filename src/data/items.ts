// Vật phẩm nhận được từ sự kiện. Tên đặt theo công dụng; giá tính theo cỡ cảnh giới.
import type { ItemDef } from '../core/game.ts';

export const ITEMS: readonly ItemDef[] = [
  { id: 'thao', name: 'Linh thảo', about: 'Nhai sống giảm 8 thương thế, trong trận hồi 10% khí huyết, hoặc đem bán.', price: 8, use: [{ do: 'injury', add: -8 }], fight: { heal: 0.1 } },
  { id: 'khoang', name: 'Linh khoáng', about: 'Đem bán ở trấn, thành, phường thị.', price: 10 },
  { id: 'hoi', name: 'Đan hồi thương', about: 'Giảm 40 thương thế, trong trận hồi 40% khí huyết.', price: 15, use: [{ do: 'injury', add: -40 }], fight: { heal: 0.4 } },
  { id: 'tinh', name: 'Đan tĩnh tâm', about: 'Giảm 25 tâm ma, trong trận xoá hoảng sợ, mê hoặc, câm lặng.', price: 15, use: [{ do: 'demon', add: -25 }], fight: { clear: true } },
  { id: 'tu', name: 'Đan tụ khí', about: 'Tăng 25% tu vi của tiểu cảnh giới đang tu.', price: 20, use: [{ do: 'exp', add: 0.25 }] },
  { id: 'pha', name: 'Đan phá cảnh', about: 'Lần đột phá kế tiếp thêm 8% tỉ lệ.', price: 60, flag: 'phaCanh' },
  { id: 'tho', name: 'Đan kéo dài thọ', about: 'Tăng 4% thọ nguyên của cảnh giới đang có.', price: 80, use: [{ do: 'life', add: 4 }] },
  { id: 'bua', name: 'Bùa hộ thân', about: 'Tự dùng khi gặp nạn nặng ngoài trận: giảm nửa thương thế lần đó. Trong trận dựng khiên bằng 30% khí huyết.', price: 25, fight: { shield: 0.3 } },
];
