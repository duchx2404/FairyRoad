// Yêu thú thường gặp (loài của TienLo bản 1, bỏ loài thần thoại và hệ am, quang).
import type { El } from '../core/battle-types.ts';

export interface BeastDef {
  id: string;
  name: string;
  el: El;
  realm: [number, number];
  icon: string; // nhóm hình trong giao diện
  kinds: string[]; // loại địa điểm hay gặp
  skills: string[];
  speed?: number; // nhanh chậm so với thường
}
/** Nhóm hình bám rễ, không rời chỗ; và nhóm thú chạy thành đàn trên cạn. */
export const ROOTED = ['cay'];
export const RUNNERS = ['lang', 'tru', 'ho', 'te', 'su', 'hung', 'thu'];
/** Bóng ma xếp nhóm thú để vẽ, nhưng không chạy thành đàn. */
export const isRunner = (b: BeastDef): boolean => RUNNERS.includes(b.icon) && b.id !== 'ma_anh';

const B = (id: string, name: string, el: El, lo: number, hi: number, icon: string, kinds: string, skills: string, speed = 1): BeastDef =>
  ({ id, name, el, realm: [lo, hi], icon, kinds: kinds.split(' '), skills: skills.split(' '), speed });

const list = [
  B('hac_lang', 'Hắc Phong Lang', 'phong', 0, 2, 'lang', 'rung nui coc hang dong samac ditich', 'y_vo y_phong', 1.15),
  B('thiet_tru', 'Thiết Bối Trư', 'tho', 0, 2, 'tru', 'rung nui coc dam hang khoang dao', 'y_vo y_bon', 0.85),
  B('xich_ho', 'Xích Diễm Hồ', 'hoa', 0, 3, 'ho', 'rung coc nui samac hang linhmach bicanh', 'y_hoa y_vo', 1.1),
  B('thanh_mang', 'Thanh Lân Mãng', 'moc', 1, 3, 'xa', 'rung dam coc dong hang dao', 'y_vo y_man y_sinh'),
  B('ngo_cong', 'Kim Giáp Ngô Công', 'kim', 0, 3, 'trung', 'khoang dong hang ditich linhmach dam', 'y_trao y_giap', 0.9),
  B('tuyet_ho', 'Tuyết Ảnh Hồ', 'bang', 1, 4, 'ho', 'nui coc hang bicanh rung', 'y_bang y_anh', 1.25),
  B('lang_vuong', 'Ngân Nguyệt Lang Vương', 'kim', 2, 4, 'lang', 'nui rung hang coc', 'y_trao y_hong y_vo', 1.15),
  B('thuy_te', 'Độc Giác Thủy Tê', 'thuy', 1, 4, 'te', 'dam dao coc linhmach', 'y_thuy y_giap y_dia', 0.8),
  B('sa_hat', 'Sa Hạt Vương', 'tho', 1, 4, 'hat', 'samac khoang ditich dong', 'y_trao y_doc y_giap'),
  B('liet_su', 'Liệt Diễm Sư', 'hoa', 3, 5, 'su', 'samac nui rung hang', 'y_hoa y_diem y_hong'),
  B('bang_hung', 'Băng Phách Hùng', 'bang', 2, 5, 'hung', 'nui hang coc bicanh', 'y_bang y_huyen_bang y_giap', 0.8),
  B('tu_dieu', 'Tử Điện Điêu', 'loi', 2, 5, 'dieu', 'nui coc dao samac linhmach', 'y_loi y_anh y_phong', 1.35),
  B('phe_kim', 'Phệ Kim Thú', 'kim', 3, 6, 'thu', 'khoang linhmach ditich dong hang', 'y_trao y_kim_quang y_giap', 0.9),
  B('hai_giao', 'Hải Giao', 'thuy', 3, 7, 'giao', 'dao dam bicanh', 'y_thuy y_trieu y_vi', 1.1),
  B('loi_thu', 'Lôi Linh Thú', 'loi', 4, 8, 'thu', 'nui linhmach bicanh dao samac', 'y_loi y_kinh_loi y_hong', 1.15),
  B('thu_yeu', 'Cổ Mộc Thụ Yêu', 'moc', 2, 8, 'cay', 'rung coc dam ditich bicanh', 'y_moc y_doc y_sinh', 0.6),
  B('ma_anh', 'Phệ Hồn Ma Ảnh', 'phong', 4, 9, 'thu', 'ditich dong hang dam bicanh khoang', 'y_phach y_anh y_phong', 1.25),
  B('khong_trung', 'Hư Không Trùng', 'loi', 5, 9, 'trung', 'bicanh ditich dong linhmach khoang', 'y_loi y_kinh_loi y_giap', 1.1),
  B('vien', 'Thông Tí Viên', 'tho', 1, 5, 'thu', 'rung nui coc hang', 'y_bon y_vo y_hong', 1.05),
];
export const BEASTS: Record<string, BeastDef> = Object.fromEntries(list.map((b) => [b.id, b]));
