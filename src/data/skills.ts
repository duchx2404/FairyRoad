// Bảng chiêu. Số của trạng thái (state.v): doc, chay_mau = phần công của người ra chiêu; hoi = phần khí huyết tối đa;
// so, pha_giap, cuong = phần trăm; phan_than lấy turns làm số lần né. hoi, khien: mult nhân mức gốc (xem battle.ts).
import type { SkillDef } from '../core/battle-types.ts';
import { PATH_IDS, PATHS } from './paths.ts';
import { KY_LNT } from './hon_su/ky_lam_ngan_thao.ts';

const list: SkillDef[] = [
  { id: 'thuong', name: 'Đòn thường', about: 'Không tốn linh lực, mỗi hiệp một lần.', kind: 'danh', mult: 1, cost: 0, fx: 'chem' },

  { id: 'chuong_phong', name: 'Chưởng Phong', about: 'Gom linh khí vào lòng bàn tay mà đánh. Nhập Luyện Khí là biết, không cần sách.', kind: 'danh', mult: 0.75, cost: 4, fx: 'phong' },

  // Kiếm Tu: sát thương thẳng, phá thủ
  { id: 'luu_thuy', name: 'Lưu Thủy Kiếm', about: 'Ba kiếm liên tiếp như nước chảy.', kind: 'lien', el: 'thuy', mult: 0.6, hits: 3, cost: 6, fx: 'thuy' },
  { id: 'ngu_kiem', name: 'Ngự Kiếm Thuật', about: 'Điều khiển phi kiếm, đâm từ xa.', kind: 'danh', mult: 1.5, cost: 6, fx: 'chem' },
  { id: 'canh_kim', name: 'Canh Kim Phá Pháp Kiếm', about: 'Một kiếm xuyên hộ thể, bỏ qua sáu phần thủ.', kind: 'danh', el: 'kim', mult: 1.55, pierce: 0.6, cost: 7, cooldown: 1, fx: 'kim' },
  { id: 'van_kiem', name: 'Vạn Kiếm Phân Quang', about: 'Một kiếm hóa vạn, rơi xuống mọi kẻ địch, xuyên một phần thủ.', kind: 'lien', mult: 0.62, hits: 4, pierce: 0.4, cost: 9, aoe: true, cooldown: 3, ult: true, fx: 'tk_kiem' },
  { id: 'pha_thien', name: 'Cửu Chuyển Phá Thiên Kiếm', about: 'Chín lần chuyển kiếm dồn vào một nhát, khí thế còn lại ba lượt.', kind: 'danh', mult: 2.1, cost: 9, cooldown: 2, state: { id: 'cuong', turns: 3, v: 15, chance: 1, self: true }, fx: 'chem' },

  // Thể Tu: khiên, phản đòn
  { id: 'dia_chan', name: 'Địa Chấn Kích', about: 'Giậm chân một cái, đất nứt dưới chân địch, dễ bị chậm.', kind: 'danh', el: 'tho', mult: 1.4, cost: 6, state: { id: 'cham', turns: 2, v: 0, chance: 0.4 }, fx: 'tho' },
  { id: 'kim_chung', name: 'Kim Chung Tráo', about: 'Chuông vàng úp xuống che thân.', kind: 'khien', el: 'kim', mult: 0.85, cost: 5, cooldown: 1, fx: 'khien' },
  { id: 'that_thuong', name: 'Thất Thương Quyền', about: 'Bảy luồng kình lực thương địch, cũng thương chính mình.', kind: 'danh', mult: 1.95, cost: 6, cooldown: 1, self: { pay: 0.03 }, fx: 'no' },
  { id: 'ba_son', name: 'Bá Sơn Quyền', about: 'Quyền ép như núi, choáng một lượt, khí huyết dựng thành khiên.', kind: 'danh', mult: 2, cost: 10, cooldown: 4, state: { id: 'choang', turns: 1, v: 0, chance: 0.9 }, self: { shield: 0.25 }, ult: true, fx: 'tk_the' },
  { id: 'kim_than', name: 'Kim Thân Bất Hoại', about: 'Thân hóa vàng ròng, đao kiếm khó vào, công cũng thêm nặng.', kind: 'khien', el: 'kim', mult: 1.5, cost: 8, cooldown: 3, state: { id: 'cuong', turns: 3, v: 20, chance: 1, self: true }, fx: 'khien' },

  // Phù Tu: khống chế
  { id: 'han_bang', name: 'Hàn Băng Tiễn', about: 'Tên băng đóng cứng kinh mạch, dễ làm chậm.', kind: 'danh', el: 'bang', mult: 1.4, cost: 6, state: { id: 'cham', turns: 2, v: 0, chance: 0.6 }, fx: 'bang' },
  { id: 'loi_phu', name: 'Chưởng Tâm Lôi', about: 'Phù sét nổ trong lòng bàn tay, có thể choáng.', kind: 'danh', el: 'loi', mult: 1.4, cost: 6, cooldown: 1, state: { id: 'choang', turns: 1, v: 0, chance: 0.22 }, fx: 'loi' },
  { id: 'ngu_hanh', name: 'Ngũ Hành Ấn', about: 'Ấn pháp năm hành, đè lên thì hộ thể mỏng đi.', kind: 'danh', mult: 1.5, cost: 6, cooldown: 1, state: { id: 'pha_giap', turns: 2, v: 30, chance: 0.8 }, fx: 'no' },
  { id: 'van_van', name: 'Vạn Văn Phong Ấn', about: 'Vạn đạo phù văn vây kín, câm lặng hai lượt.', kind: 'danh', mult: 1.95, cost: 10, aoe: true, cooldown: 4, state: { id: 'cam', turns: 2, v: 0, chance: 0.9 }, ult: true, fx: 'tk_phu' },
  { id: 'thai_cuc', name: 'Thái Cực Lưỡng Nghi Ấn', about: 'Âm dương xoay chuyển, đánh tan thế công rồi che lấy mình.', kind: 'danh', mult: 1.7, cost: 9, cooldown: 2, state: { id: 'so', turns: 2, v: 25, chance: 0.8 }, self: { shield: 0.12 }, fx: 'no' },

  // Đan Tu: hồi phục, lửa
  { id: 'hoa_cau', name: 'Hỏa Cầu Thuật', about: 'Pháp thuật lửa quen tay nhất của người luyện đan.', kind: 'danh', el: 'hoa', mult: 1.5, cost: 6, fx: 'hoa' },
  { id: 'hoi_xuan', name: 'Hồi Xuân Thuật', about: 'Vận sinh khí khép vết thương.', kind: 'hoi', el: 'moc', mult: 0.85, cost: 6, cooldown: 1, fx: 'hoi' },
  { id: 'dia_hoa', name: 'Địa Hỏa Phần Thiên', about: 'Lửa đất trào lên, cháy thủng hộ thể.', kind: 'danh', el: 'hoa', mult: 1.65, cost: 6, cooldown: 1, state: { id: 'pha_giap', turns: 2, v: 30, chance: 0.8 }, fx: 'hoa' },
  { id: 'phap_luan', name: 'Pháp Luân Chuyển Thế', about: 'Pháp luân quay ngược, làm chậm địch, hồi lại khí huyết mình.', kind: 'danh', mult: 2.3, cost: 10, cooldown: 3, state: { id: 'cham', turns: 3, v: 0, chance: 1 }, self: { heal: 0.12 }, ult: true, fx: 'tk_dan' },
  { id: 'thuy_man', name: 'Thủy Mạn Thiên', about: 'Thủy khí bao bọc, hồi ngay rồi còn hồi thêm ba lượt.', kind: 'hoi', el: 'thuy', mult: 0.55, cost: 7, cooldown: 3, state: { id: 'hoi', turns: 3, v: 0.05, chance: 1, self: true }, fx: 'hoi' },

  // Huyết Tu: đổi máu lấy sát thương
  { id: 'huyet_sat', name: 'Huyết Sát Thủ', about: 'Tay máu xé thịt, trả một ít máu, hút lại một phần.', kind: 'danh', mult: 1.6, leech: 0.15, cost: 6, self: { pay: 0.04 }, fx: 'chem' },
  { id: 'nhien_huyet', name: 'Nhiên Huyết Quyết', about: 'Đốt máu trong người, công tăng ba lượt.', kind: 'trang_thai', mult: 0, cost: 4, cooldown: 3, self: { pay: 0.06 }, state: { id: 'cuong', turns: 3, v: 30, chance: 1, self: true }, fx: 'no' },
  { id: 'huyet_vu', name: 'Huyết Vũ Thích', about: 'Mưa kim máu, vết thương không chịu khép.', kind: 'lien', mult: 0.5, hits: 3, cost: 6, cooldown: 1, state: { id: 'chay_mau', turns: 3, v: 0.2, chance: 0.8 }, fx: 'chem' },
  { id: 'huyet_nguyet', name: 'Huyết Nguyệt Thôn Thiên', about: 'Trăng máu nuốt trời: hút máu, chảy máu, hoảng sợ; phải trả một phần mười khí huyết.', kind: 'danh', mult: 2.3, leech: 0.3, cost: 10, cooldown: 3, self: { pay: 0.1 }, state: { id: 'chay_mau', turns: 3, v: 0.25, chance: 1 }, state2: { id: 'so', turns: 2, v: 25, chance: 0.8 }, ult: true, fx: 'tk_huyet' },
  { id: 'tich_huyet', name: 'Tích Huyết Trùng Sinh', about: 'Còn một giọt máu là còn dựng lại được thân.', kind: 'hoi', mult: 0.6, cost: 7, cooldown: 4, state: { id: 'hoi', turns: 3, v: 0.04, chance: 1, self: true }, fx: 'hoi' },

  // Quỷ Tu: làm yếu, hút sinh lực
  { id: 'phe_hon', name: 'Phệ Hồn Thuật', about: 'Gặm nhấm thần hồn, địch dễ hoảng sợ.', kind: 'danh', mult: 1.35, cost: 6, state: { id: 'so', turns: 2, v: 20, chance: 0.5 }, fx: 'phong' },
  { id: 'hac_vu', name: 'Thực Hồn Hắc Vụ', about: 'Sương đen phủ kín, mọi kẻ địch hoảng sợ và mỏng hộ thể.', kind: 'trang_thai', mult: 0, cost: 4, aoe: true, cooldown: 3, state: { id: 'so', turns: 3, v: 25, chance: 0.9 }, state2: { id: 'pha_giap', turns: 3, v: 30, chance: 0.9 }, fx: 'doc' },
  { id: 'cau_hon', name: 'Hoàng Tuyền Câu Hồn Thích', about: 'Móc câu hồn kéo sinh lực về phía ngươi.', kind: 'danh', mult: 1.6, leech: 0.3, cost: 6, cooldown: 1, fx: 'phong' },
  { id: 'bach_quy', name: 'Bách Quỷ Dạ Hành', about: 'Trăm quỷ ra đường: đánh mọi kẻ địch, hút máu, gây hoảng sợ.', kind: 'danh', mult: 2.15, leech: 0.2, cost: 10, aoe: true, cooldown: 3, state: { id: 'so', turns: 2, v: 30, chance: 0.85 }, ult: true, fx: 'tk_quy' },
  { id: 'van_ma', name: 'Vạn Ma Phệ Thiên', about: 'Vạn bóng ma từ dưới đất trồi lên cắn xé.', kind: 'lien', mult: 0.75, hits: 3, leech: 0.15, cost: 8, cooldown: 2, fx: 'no' },

  // Độc Tu: dồn độc
  { id: 'doc_vu', name: 'Độc Vụ Thuật', about: 'Sương độc trùm mọi kẻ địch, độc cộng dồn.', kind: 'doc', el: 'moc', mult: 0.7, cost: 6, aoe: true, state: { id: 'doc', turns: 3, v: 0.28, chance: 1 }, fx: 'doc' },
  { id: 'dang_la', name: 'Đằng La Triền', about: 'Dây leo quấn chặt: chậm lại, nhựa độc ngấm vào.', kind: 'doc', el: 'moc', mult: 0.7, cost: 6, cooldown: 1, state: { id: 'doc', turns: 3, v: 0.25, chance: 1 }, state2: { id: 'cham', turns: 2, v: 0, chance: 0.6 }, fx: 'moc' },
  { id: 'thuc_cot', name: 'Thực Cốt Châm', about: 'Kim độc xuyên xương, phá thủ.', kind: 'doc', mult: 1.15, pierce: 0.4, cost: 6, cooldown: 1, state: { id: 'doc', turns: 3, v: 0.25, chance: 1 }, state2: { id: 'pha_giap', turns: 2, v: 25, chance: 0.7 }, fx: 'doc' },
  { id: 'cuu_u', name: 'Cửu U Độc Trận', about: 'Trận độc chín tầng trùm mọi kẻ địch, độc cộng dồn.', kind: 'doc', mult: 1.1, cost: 10, aoe: true, cooldown: 3, state: { id: 'doc', turns: 4, v: 0.45, chance: 1 }, ult: true, fx: 'tk_doc' },
  { id: 'van_moc', name: 'Vạn Mộc Triều Tông', about: 'Vạn cây quấn lấy, rút sinh cơ địch nuôi mình.', kind: 'doc', el: 'moc', mult: 1.2, leech: 0.3, cost: 8, cooldown: 2, state: { id: 'doc', turns: 3, v: 0.3, chance: 1 }, fx: 'moc' },

  // Ảnh Tu: né, đánh nhanh
  { id: 'u_anh', name: 'U Ảnh Thích', about: 'Đâm ra từ trong bóng của đối thủ, bỏ qua một phần thủ.', kind: 'danh', mult: 1.3, pierce: 0.35, cost: 6, fx: 'chem' },
  { id: 'phu_van', name: 'Phù Vân Thân Pháp', about: 'Thân hóa mây, né một đòn kế tiếp.', kind: 'trang_thai', mult: 0, cost: 6, cooldown: 4, state: { id: 'phan_than', turns: 1, v: 0, chance: 1, self: true }, fx: 'phong' },
  { id: 'phong_nhan', name: 'Phong Nhận', about: 'Lưỡi gió vô hình chém liên tiếp.', kind: 'lien', el: 'phong', mult: 0.6, hits: 3, cost: 6, cooldown: 1, fx: 'phong' },
  { id: 'kinh_hoa', name: 'Kính Hoa Thủy Nguyệt', about: 'Hoa trong gương, trăng đáy nước: mê hoặc một lượt, hai bóng phân thân đỡ đòn.', kind: 'danh', mult: 1.4, cost: 12, cooldown: 6, state: { id: 'me', turns: 1, v: 0, chance: 0.5 }, state2: { id: 'phan_than', turns: 2, v: 0, chance: 1, self: true }, ult: true, fx: 'tk_anh' },
  { id: 'phong_loi', name: 'Phong Lôi Song Kích', about: 'Gió dẫn đường cho sét, hai đòn nối nhau.', kind: 'lien', el: 'loi', mult: 0.95, hits: 2, cost: 8, cooldown: 2, fx: 'loi' },

  // Hồn sư: hồn kỹ thứ bảy. Các hồn kỹ khác mượn chiêu ở trên (xem core/hon_ky.ts).
  { id: 'vo_hon_chan_than', name: 'Võ Hồn Chân Thân', about: 'Hóa thân thành võ hồn: công tăng mạnh bốn lượt, khí huyết dựng thành khiên.', kind: 'trang_thai', mult: 0, cost: 10, cooldown: 5, self: { shield: 0.3 }, state: { id: 'cuong', turns: 4, v: 45, chance: 1, self: true }, ult: true, fx: 'tk_the' },
  { id: 'vo_hon_chan_than_2', name: 'Song Sinh Chân Thân', about: 'Hóa thân thành võ hồn thứ hai: công tăng mạnh bốn lượt, khí huyết dựng thành khiên.', kind: 'trang_thai', mult: 0, cost: 10, cooldown: 5, self: { shield: 0.3 }, state: { id: 'cuong', turns: 4, v: 45, chance: 1, self: true }, ult: true, fx: 'tk_the' },

  // Yêu thú
  { id: 'y_vo', name: 'Vồ Cắn', about: 'Chồm tới cắn xé.', kind: 'danh', mult: 1.5, cost: 3, fx: 'chem' },
  { id: 'y_hong', name: 'Yêu Thú Cuồng Hống', about: 'Gầm vang, máu trong người sôi lên.', kind: 'trang_thai', mult: 0, cost: 4, cooldown: 4, state: { id: 'cuong', turns: 3, v: 30, chance: 1, self: true }, fx: 'no' },
  { id: 'y_trao', name: 'Liệt Thạch Yêu Trảo', about: 'Vuốt sắc chém đá.', kind: 'danh', el: 'kim', mult: 1.75, cost: 5, fx: 'kim' },
  { id: 'y_kim_quang', name: 'Phá Giáp Kim Quang', about: 'Kim mang xuyên hộ thể.', kind: 'danh', el: 'kim', mult: 1.6, pierce: 0.5, cost: 6, cooldown: 1, state: { id: 'pha_giap', turns: 2, v: 25, chance: 0.5 }, fx: 'kim' },
  { id: 'y_bon', name: 'Cuồng Thú Bôn Tập', about: 'Lao thẳng, húc văng mọi thứ.', kind: 'danh', el: 'tho', mult: 1.8, cost: 5, cooldown: 1, state: { id: 'choang', turns: 1, v: 0, chance: 0.12 }, fx: 'tho' },
  { id: 'y_giap', name: 'Cương Giáp Hộ Thể', about: 'Gồng cứng da giáp.', kind: 'khien', el: 'tho', mult: 1.1, cost: 5, cooldown: 3, fx: 'khien' },
  { id: 'y_dia', name: 'Đại Địa Ba Chấn', about: 'Dộng đất thành sóng.', kind: 'danh', el: 'tho', mult: 2, cost: 7, cooldown: 2, state: { id: 'cham', turns: 2, v: 0, chance: 0.5 }, fx: 'tho' },
  { id: 'y_man', name: 'Mãng Độc Triền Nhiễu', about: 'Quấn chặt, nọc độc ngấm dần.', kind: 'doc', el: 'moc', mult: 1.1, cost: 5, cooldown: 1, state: { id: 'doc', turns: 3, v: 0.25, chance: 1 }, fx: 'doc' },
  { id: 'y_doc', name: 'Chúc Cốt Yêu Độc', about: 'Nọc ngấm tận tuỷ.', kind: 'doc', el: 'moc', mult: 1.3, cost: 6, cooldown: 2, state: { id: 'doc', turns: 3, v: 0.35, chance: 1 }, fx: 'doc' },
  { id: 'y_sinh', name: 'Yêu Huyết Hồi Sinh', about: 'Yêu huyết chảy ngược, khép vết thương.', kind: 'hoi', el: 'moc', mult: 0.9, cost: 6, cooldown: 4, fx: 'hoi' },
  { id: 'y_moc', name: 'Vạn Mộc Tác Hồn', about: 'Rễ cây trói chân, hút sinh lực.', kind: 'danh', el: 'moc', mult: 1.5, leech: 0.3, cost: 6, cooldown: 1, fx: 'moc' },
  { id: 'y_hoa', name: 'Xích Viêm Thổ Tức', about: 'Phun luồng lửa yêu.', kind: 'danh', el: 'hoa', mult: 1.8, cost: 5, fx: 'hoa' },
  { id: 'y_diem', name: 'Liệt Diễm Thôn Thiên', about: 'Lửa ngập trời.', kind: 'danh', el: 'hoa', mult: 2.2, cost: 8, cooldown: 2, fx: 'hoa' },
  { id: 'y_thuy', name: 'Bích Ba Thủy Kích', about: 'Cuộn sóng đập tới.', kind: 'danh', el: 'thuy', mult: 1.7, cost: 5, fx: 'thuy' },
  { id: 'y_trieu', name: 'U Hải Nộ Triều', about: 'Triều dâng nuốt lấy địch.', kind: 'danh', el: 'thuy', mult: 2.1, cost: 7, cooldown: 2, fx: 'thuy' },
  { id: 'y_vi', name: 'Giao Long Bãi Vĩ', about: 'Đuôi quất ba nhịp.', kind: 'lien', el: 'thuy', mult: 0.75, hits: 3, cost: 7, cooldown: 2, fx: 'thuy' },
  { id: 'y_loi', name: 'Lôi Thiểm Bôn Lôi', about: 'Thân hóa chớp, đánh rồi mới nghe sấm.', kind: 'danh', el: 'loi', mult: 1.8, cost: 5, fx: 'loi' },
  { id: 'y_kinh_loi', name: 'Kinh Lôi Yêu Hống', about: 'Tiếng gầm kèm sét, có thể choáng.', kind: 'danh', el: 'loi', mult: 1.8, cost: 7, cooldown: 2, state: { id: 'choang', turns: 1, v: 0, chance: 0.25 }, fx: 'loi' },
  { id: 'y_bang', name: 'Băng Nha Toái Cốt', about: 'Răng nanh mang hàn khí.', kind: 'danh', el: 'bang', mult: 1.7, cost: 5, state: { id: 'cham', turns: 2, v: 0, chance: 0.3 }, fx: 'bang' },
  { id: 'y_huyen_bang', name: 'Huyền Băng Thổ Tức', about: 'Hơi lạnh đóng cứng kinh mạch.', kind: 'danh', el: 'bang', mult: 2, cost: 7, cooldown: 2, state: { id: 'cham', turns: 2, v: 0, chance: 0.6 }, fx: 'bang' },
  { id: 'y_phong', name: 'Liệt Phong Yêu Trảo', about: 'Vuốt gió ba liên hoàn.', kind: 'lien', el: 'phong', mult: 0.7, hits: 3, cost: 5, fx: 'phong' },
  { id: 'y_anh', name: 'Phong Dực Hóa Ảnh', about: 'Đôi cánh hóa tàn ảnh, né đòn kế.', kind: 'trang_thai', el: 'phong', mult: 0, cost: 4, cooldown: 4, state: { id: 'phan_than', turns: 1, v: 0, chance: 1, self: true }, fx: 'phong' },
  { id: 'y_phach', name: 'Thôn Hồn Đoạt Phách', about: 'Hút một phần hồn phách.', kind: 'danh', mult: 1.6, leech: 0.25, cost: 6, cooldown: 1, state: { id: 'so', turns: 2, v: 20, chance: 0.5 }, fx: 'phong' },

  // Hồn sư: đạo lữ cùng trận (src/core/dao_lu.ts). Tên hiện theo hai võ hồn.
  { id: 'dung_hop', name: 'Võ Hồn Dung Hợp Kỹ', about: 'Hai võ hồn của đạo lữ hòa làm một, đánh mọi kẻ địch; chỉ dùng được khi đạo lữ còn đứng trong trận.', kind: 'danh', mult: 2.6, cost: 10, aoe: true, cooldown: 4, ult: true, fx: 'tk_kiem' },
];

/** Chiêu học từ sách: mới học chỉ phát huy một nửa mà vẫn phải hơn đòn thường, nên mức trọn cao hơn hẳn. */
const ATTACK_K = [1.4, 1.4, 1.25, 1, 1.1], CARE_K = 1.2; // theo thứ tự chiêu trong lối
for (const path of PATH_IDS) PATHS[path].skills.forEach(({ id }, i) => {
  const s = list.find((x) => x.id === id)!;
  s.mult = Math.round(s.mult * (s.kind === 'hoi' || s.kind === 'khien' ? CARE_K : ATTACK_K[i]) * 1000) / 1000;
});

/** Hồn kỹ riêng theo võ hồn (không qua sách nên không nhân hệ số trên). */
export const HON_KY_RIENG: readonly SkillDef[] = KY_LNT;
export const SKILLS: Record<string, SkillDef> = Object.fromEntries([...list, ...HON_KY_RIENG].map((s) => [s.id, s]));
