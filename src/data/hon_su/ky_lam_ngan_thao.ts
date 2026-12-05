// Hồn kỹ riêng của Lam Ngân Thảo theo 4 hướng phát triển (user chốt tên 2026-12-05, bảng ở docs/HON_KY_LAM_NGAN_THAO.md).
// Mỗi vòng hai bộ: bộ 1 cho mọi hồn hoàn, bộ 2 chỉ khi hồn hoàn từ 10 vạn năm; bộ 2 khác loại hiệu quả, không yếu hơn.
// Vòng 7 bộ 1 là Võ Hồn Chân Thân của hướng ấy. Số của chiêu cùng thang với chiêu hồn sư chung (data/skills.ts, đã nhân hệ số sách).
// Trạng thái của lĩnh vực để 2 lượt: mỗi hiệp gieo lại nên phủ kín cả hiệp; lĩnh vực tan thì còn vương một hiệp.
import type { Huong } from './kieu.ts';
import type { SkillDef } from '../../core/battle-types.ts';

export const KY_LNT: SkillDef[] = [
  // ---------- Cường công: Lam Ngân Bá Vương Thương (thương pháp + tăng phúc) ----------
  { id: 'lnt_dot_thu', name: 'Lam Ngân Đột Thứ', about: 'Thương lam ngân đâm thẳng một mục tiêu.', kind: 'danh', mult: 2.1, cost: 6, fx: 'chem' },
  { id: 'lnt_dinh_bo', name: 'Định Bộ Thương', about: 'Mũi thương ghim xuống chân địch, bước chân nặng như chì.', kind: 'danh', mult: 2, cost: 6, cooldown: 1, state: { id: 'cham', turns: 2, v: 0, chance: 0.8 }, fx: 'chem' },
  { id: 'lnt_thuong_y', name: 'Bá Vương Thương Ý', about: 'Thương ý bá vương dâng lên, công tăng ba lượt.', kind: 'trang_thai', mult: 0, cost: 4, cooldown: 4, state: { id: 'cuong', turns: 3, v: 30, chance: 1, self: true }, fx: 'no' },
  { id: 'lnt_dot_thu_tran', name: 'Đột Thứ Trận', about: 'Gai lam ngân đâm vọt lên từ mặt đất, cả bọn tê liệt.', kind: 'danh', mult: 1.3, cost: 8, aoe: true, cooldown: 3, state: { id: 'choang', turns: 1, v: 0, chance: 0.35 }, fx: 'moc' },
  { id: 'lnt_kim_quang', name: 'Kim Quang Phá Giáp Thương', about: 'Mũi thương bọc kim quang, xuyên thủ, bóc hộ thể.', kind: 'danh', mult: 1.95, pierce: 0.6, cost: 6, cooldown: 1, state: { id: 'pha_giap', turns: 2, v: 25, chance: 0.7 }, fx: 'kim' },
  { id: 'lnt_ham_dia', name: 'Hám Địa Thương', about: 'Đập thương xuống đất, sóng chấn quét cả bọn.', kind: 'danh', mult: 1.6, cost: 7, aoe: true, cooldown: 2, fx: 'no' },
  { id: 'lnt_ba_vuong_bien', name: 'Bá Vương Biến', about: 'Thân thương hóa dây lam ngân khổng lồ, quật cả bọn một đòn nặng.', kind: 'danh', mult: 2, cost: 7, aoe: true, cooldown: 2, fx: 'moc' },
  { id: 'lnt_thon_luc', name: 'Bá Thể Thôn Lực', about: 'Dựng thương đỡ đòn, nuốt sức đòn địch thành công của mình.', kind: 'khien', mult: 1.2, cost: 7, cooldown: 3, state: { id: 'thon_luc', turns: 3, v: 30, chance: 1, self: true }, fx: 'khien' },
  { id: 'lnt_thuong_hon', name: 'Thương Hồn Hộ Thể', about: 'Thương hồn quấn quanh thân thành giáp, công cũng thêm nặng.', kind: 'khien', mult: 1.8, cost: 6, cooldown: 3, state: { id: 'cuong', turns: 3, v: 20, chance: 1, self: true }, fx: 'khien' },
  { id: 'lnt_thon_thien', name: 'Thôn Thiên Thực Địa', about: 'Thương cắm vào địch hút sinh cơ: hồi máu, công tăng.', kind: 'danh', mult: 1.6, leech: 0.5, cost: 8, cooldown: 2, state: { id: 'cuong', turns: 2, v: 20, chance: 1, self: true }, fx: 'moc' },
  { id: 'lnt_thang_thien', name: 'Thăng Thiên Liên Thứ', about: 'Liên tiếp đâm lên như rồng thăng thiên.', kind: 'lien', mult: 0.75, hits: 4, cost: 7, cooldown: 1, fx: 'chem' },
  { id: 'lnt_bai_vi', name: 'Thần Long Bái Vĩ', about: 'Thương quét ngang như rồng quẫy đuôi, cả bọn choáng váng.', kind: 'danh', mult: 1.7, cost: 9, aoe: true, cooldown: 3, state: { id: 'choang', turns: 1, v: 0, chance: 0.35 }, fx: 'phong' },
  { id: 'lnt_cc_chan_than', name: 'Lam Ngân Bá Vương Thương', about: 'Hóa thân thành Lam Ngân Bá Vương Thương: công tăng mạnh bốn lượt, hồn lực dựng thành khiên.', kind: 'trang_thai', mult: 0, cost: 10, cooldown: 5, self: { shield: 0.3 }, state: { id: 'cuong', turns: 4, v: 50, chance: 1, self: true }, ult: true, fx: 'tk_the' },
  { id: 'lnt_thuong_minh', name: 'Thương Minh Chấn Hồn', about: 'Thương ngân vang như sấm, chấn động hồn phách cả bọn.', kind: 'danh', mult: 1.9, cost: 8, aoe: true, cooldown: 3, state: { id: 'choang', turns: 1, v: 0, chance: 0.45 }, fx: 'loi' },
  { id: 'lnt_cuong_bao', name: 'Bá Vương Cuồng Bạo', about: 'Lĩnh vực bá vương: công, thủ, tốc của mình tăng mạnh; đồng đội được một phần ba.', kind: 'linh_vuc', mult: 0, cost: 8, cooldown: 6, field: { turns: 3, own: [{ id: 'cuong', turns: 2, v: 45, chance: 1 }, { id: 'giap', turns: 2, v: 40, chance: 1 }, { id: 'toc', turns: 2, v: 50, chance: 1 }], ally: [{ id: 'cuong', turns: 2, v: 15, chance: 1 }, { id: 'giap', turns: 2, v: 13, chance: 1 }, { id: 'toc', turns: 2, v: 17, chance: 1 }] }, ult: true, fx: 'tk_the' },
  { id: 'lnt_pha_diet', name: 'Phá Diệt Thương', about: 'Dồn sức vào một mũi thương, phá diệt mọi thứ phía trước.', kind: 'danh', mult: 3.4, pierce: 0.3, cost: 8, cooldown: 3, ult: true, fx: 'tk_kiem' },
  { id: 'lnt_vuong_gia', name: 'Vương Giả Chi Lộ', about: 'Một thương mở đường vương giả, xuyên thấu mọi phòng ngự.', kind: 'danh', mult: 4, pierce: 0.6, cost: 10, cooldown: 4, ult: true, fx: 'tk_kiem' },
  { id: 'lnt_co_chu', name: 'Cô Chú Nhất Thương', about: 'Dồn hết hồn lực vào một thương, đánh cả bọn, tự hao máu.', kind: 'danh', mult: 2.8, cost: 12, aoe: true, allMp: true, cooldown: 5, self: { pay: 0.15 }, ult: true, fx: 'tk_kiem' },

  // ---------- Khống chế: dây trói, lưới mạng nhện, lồng giam ----------
  { id: 'lnt_trien_nhieu', name: 'Triền Nhiễu', about: 'Dây lam ngân quấn chân, địch chậm lại.', kind: 'danh', mult: 1.9, cost: 6, state: { id: 'cham', turns: 2, v: 0, chance: 0.8 }, fx: 'moc' },
  { id: 'lnt_dang_tien', name: 'Đằng Tiên', about: 'Dây quất như roi, rách hộ thể.', kind: 'danh', mult: 2, cost: 6, cooldown: 1, state: { id: 'pha_giap', turns: 2, v: 25, chance: 0.8 }, fx: 'moc' },
  { id: 'lnt_thuc_phuoc', name: 'Thúc Phược', about: 'Trói chặt một kẻ, không cựa được.', kind: 'danh', mult: 1.8, cost: 6, cooldown: 2, state: { id: 'choang', turns: 1, v: 0, chance: 0.55 }, fx: 'moc' },
  { id: 'lnt_ky_sinh', name: 'Ký Sinh Đằng', about: 'Dây bám vào người địch, hút máu dần về cho mình.', kind: 'danh', mult: 1.5, cost: 6, cooldown: 2, state: { id: 'ky_sinh', turns: 3, v: 0.3, chance: 1 }, fx: 'moc' },
  { id: 'lnt_thien_la_vong', name: 'Thiên La Võng', about: 'Lưới lam ngân xòe tròn chụp xuống, cả bọn chậm lại.', kind: 'danh', mult: 1.5, cost: 7, aoe: true, cooldown: 1, state: { id: 'cham', turns: 2, v: 0, chance: 0.75 }, fx: 'moc' },
  { id: 'lnt_dang_giap', name: 'Đằng Giáp', about: 'Dây đan thành giáp che thân.', kind: 'khien', mult: 1.5, cost: 6, cooldown: 2, fx: 'khien' },
  { id: 'lnt_tu_lung', name: 'Tù Lung', about: 'Lồng dây giam một kẻ hai lượt.', kind: 'danh', mult: 1.8, cost: 7, cooldown: 3, state: { id: 'choang', turns: 2, v: 0, chance: 0.5 }, fx: 'moc' },
  { id: 'lnt_kinh_hon', name: 'Kinh Hồn Đằng', about: 'Dây rít quanh đầu như rắn, địch hoảng sợ.', kind: 'danh', mult: 2, cost: 7, cooldown: 1, state: { id: 'so', turns: 2, v: 25, chance: 0.8 }, fx: 'phong' },
  { id: 'lnt_toa_hon', name: 'Tỏa Hồn Liên', about: 'Xích dây khóa hồn, không vận được hồn kỹ.', kind: 'danh', mult: 2, cost: 7, cooldown: 1, state: { id: 'cam', turns: 2, v: 0, chance: 0.75 }, fx: 'moc' },
  { id: 'lnt_giao_sat', name: 'Giảo Sát Đằng', about: 'Dây siết chặt tới rỉ máu.', kind: 'danh', mult: 2.1, cost: 7, cooldown: 1, state: { id: 'chay_mau', turns: 3, v: 0.3, chance: 0.9 }, fx: 'moc' },
  { id: 'lnt_khon_long', name: 'Khốn Long Trận', about: 'Dây giăng kín trận, cả bọn chậm và mỏng hộ thể.', kind: 'trang_thai', mult: 0, cost: 5, aoe: true, cooldown: 3, state: { id: 'cham', turns: 2, v: 0, chance: 0.85 }, state2: { id: 'pha_giap', turns: 2, v: 30, chance: 0.85 }, fx: 'moc' },
  { id: 'lnt_dang_lam', name: 'Đằng Lâm Hộ Trận', about: 'Rừng dây mọc quanh cả đội làm khiên.', kind: 'khien', mult: 1.2, cost: 9, cooldown: 3, target: 'team', fx: 'khien' },
  { id: 'lnt_kc_chan_than', name: 'Thiên La Địa Võng', about: 'Hóa thân thành lưới trời: công tăng, hồn lực dựng khiên, cả bọn chậm lại.', kind: 'trang_thai', mult: 0, cost: 10, aoe: true, cooldown: 5, self: { shield: 0.3 }, state: { id: 'cuong', turns: 4, v: 40, chance: 1, self: true }, state2: { id: 'cham', turns: 2, v: 0, chance: 0.9 }, ult: true, fx: 'tk_phu' },
  { id: 'lnt_thien_la_lv', name: 'Thiên La Lĩnh Vực', about: 'Lĩnh vực lưới trời: kẻ địch trong đó chậm lại, hộ thể mỏng đi.', kind: 'linh_vuc', mult: 0, cost: 8, cooldown: 5, field: { turns: 3, foe: [{ id: 'cham', turns: 2, v: 0, chance: 0.8 }, { id: 'pha_giap', turns: 2, v: 30, chance: 0.9 }] }, ult: true, fx: 'tk_phu' },
  { id: 'lnt_van_truong', name: 'Vạn Trượng Lao Lung', about: 'Lồng dây vạn trượng sập xuống giam cả bọn.', kind: 'danh', mult: 1.9, cost: 9, aoe: true, cooldown: 4, state: { id: 'choang', turns: 1, v: 0, chance: 0.45 }, ult: true, fx: 'tk_phu' },
  { id: 'lnt_van_dang', name: 'Vạn Đằng Xuyên Tâm', about: 'Vạn sợi dây đâm xuyên cả bọn.', kind: 'lien', mult: 0.7, hits: 4, pierce: 0.3, cost: 8, aoe: true, cooldown: 2, fx: 'moc' },
  { id: 'lnt_phong_thien', name: 'Phong Thiên Tỏa Địa', about: 'Phong trời khóa đất: cả bọn câm lặng và chậm lại.', kind: 'danh', mult: 2.2, cost: 10, aoe: true, cooldown: 4, state: { id: 'cam', turns: 2, v: 0, chance: 0.9 }, state2: { id: 'cham', turns: 2, v: 0, chance: 0.9 }, ult: true, fx: 'tk_phu' },
  { id: 'lnt_thon_phe', name: 'Thôn Thiên Phệ Địa', about: 'Dây nuốt trời ăn đất, hút máu cả bọn.', kind: 'danh', mult: 2.4, leech: 0.3, cost: 10, aoe: true, cooldown: 3, fx: 'moc' },

  // ---------- Độc: dây, lưới, lồng có gai; độc xanh, tím, đen ----------
  { id: 'lnt_bich_doc', name: 'Bích Độc Triền', about: 'Dây gai độc xanh quấn chân.', kind: 'doc', mult: 1, cost: 6, cooldown: 1, state: { id: 'doc', turns: 3, v: 0.25, chance: 1 }, state2: { id: 'cham', turns: 2, v: 0, chance: 0.6 }, fx: 'moc' },
  { id: 'lnt_doc_cham', name: 'Độc Châm Tán Xạ', about: 'Gai độc bắn ra như mưa kim.', kind: 'lien', mult: 0.55, hits: 4, cost: 7, cooldown: 1, state: { id: 'doc', turns: 3, v: 0.2, chance: 1 }, fx: 'doc' },
  { id: 'lnt_doc_cuc', name: 'Độc Cức Thúc Phược', about: 'Dây gai độc trói chặt, độc ngấm vào thịt.', kind: 'doc', mult: 1.2, cost: 7, cooldown: 2, state: { id: 'doc', turns: 3, v: 0.25, chance: 1 }, state2: { id: 'choang', turns: 1, v: 0, chance: 0.45 }, fx: 'moc' },
  { id: 'lnt_me_hon', name: 'Mê Hồn Độc Hương', about: 'Hoa độc tỏa hương, địch rơi vào mê cảnh.', kind: 'danh', mult: 1.6, cost: 7, cooldown: 2, state: { id: 'me', turns: 2, v: 0, chance: 0.55 }, fx: 'doc' },
  { id: 'lnt_tu_doc', name: 'Tử Độc Thiên La', about: 'Lưới độc tím chụp xuống cả bọn.', kind: 'doc', mult: 1, cost: 7, aoe: true, cooldown: 1, state: { id: 'doc', turns: 3, v: 0.28, chance: 1 }, fx: 'doc' },
  { id: 'lnt_doc_cuc_ho', name: 'Độc Cức Hộ Thân', about: 'Dây gai độc bọc thân: dựng khiên, ai đánh vào thì gai dội lại.', kind: 'khien', mult: 1.4, cost: 7, cooldown: 3, state: { id: 'phan_don', turns: 3, v: 30, chance: 1, self: true }, fx: 'khien' },
  { id: 'lnt_hac_doc', name: 'Hắc Độc Tù Lung', about: 'Lồng gai độc đen giam một kẻ, độc ngấm nặng.', kind: 'doc', mult: 1.3, cost: 7, cooldown: 3, state: { id: 'doc', turns: 3, v: 0.4, chance: 1 }, state2: { id: 'choang', turns: 2, v: 0, chance: 0.4 }, fx: 'doc' },
  { id: 'lnt_tan_luc', name: 'Tán Lực Độc', about: 'Độc làm tán lực, địch hoảng sợ, đòn yếu đi.', kind: 'doc', mult: 1.4, cost: 7, cooldown: 2, state: { id: 'so', turns: 3, v: 30, chance: 0.85 }, state2: { id: 'doc', turns: 3, v: 0.2, chance: 1 }, fx: 'doc' },
  { id: 'lnt_thuc_cot', name: 'Thực Cốt Cức', about: 'Gai độc ăn vào xương, xuyên thủ, rã hộ thể.', kind: 'doc', mult: 1.45, pierce: 0.4, cost: 7, cooldown: 1, state: { id: 'doc', turns: 3, v: 0.28, chance: 1 }, state2: { id: 'pha_giap', turns: 2, v: 25, chance: 0.75 }, fx: 'doc' },
  { id: 'lnt_hu_huyet', name: 'Hủ Huyết Độc', about: 'Độc làm máu thối rữa, chảy không ngừng.', kind: 'danh', mult: 1.6, cost: 8, cooldown: 2, state: { id: 'chay_mau', turns: 3, v: 0.4, chance: 1 }, fx: 'doc' },
  { id: 'lnt_van_doc', name: 'Vạn Độc Phệ Tâm', about: 'Độc dồn vào tim, hút máu địch về mình.', kind: 'doc', mult: 1.4, leech: 0.35, cost: 9, cooldown: 2, state: { id: 'doc', turns: 3, v: 0.32, chance: 1 }, fx: 'doc' },
  { id: 'lnt_di_doc', name: 'Dĩ Độc Dưỡng Thân', about: 'Lấy độc nuôi thân: hồi máu, rồi hồi dần ba lượt.', kind: 'hoi', mult: 0.8, cost: 7, cooldown: 3, state: { id: 'hoi', turns: 3, v: 0.05, chance: 1, self: true }, fx: 'hoi' },
  { id: 'lnt_doc_chan_than', name: 'Vạn Độc Thiên La', about: 'Hóa thân thành lưới vạn độc: công tăng, hồn lực dựng khiên, cả bọn trúng độc.', kind: 'trang_thai', mult: 0, cost: 10, aoe: true, cooldown: 5, self: { shield: 0.3 }, state: { id: 'cuong', turns: 4, v: 40, chance: 1, self: true }, state2: { id: 'doc', turns: 3, v: 0.35, chance: 1 }, ult: true, fx: 'tk_doc' },
  { id: 'lnt_van_doc_lv', name: 'Vạn Độc Lĩnh Vực', about: 'Lĩnh vực vạn độc: kẻ địch trong đó hoảng sợ, mỏng hộ thể, trúng độc.', kind: 'linh_vuc', mult: 0, cost: 8, cooldown: 5, field: { turns: 3, foe: [{ id: 'so', turns: 2, v: 25, chance: 0.85 }, { id: 'pha_giap', turns: 2, v: 25, chance: 0.9 }, { id: 'doc', turns: 2, v: 0.2, chance: 1 }] }, ult: true, fx: 'tk_doc' },
  { id: 'lnt_tam_sac', name: 'Tam Sắc Độc Lao', about: 'Lồng độc ba màu giam cả bọn.', kind: 'doc', mult: 1.3, cost: 9, aoe: true, cooldown: 4, state: { id: 'doc', turns: 3, v: 0.35, chance: 1 }, state2: { id: 'choang', turns: 1, v: 0, chance: 0.4 }, ult: true, fx: 'tk_doc' },
  { id: 'lnt_doc_long', name: 'Độc Long Xuyên', about: 'Dây độc xoắn thành rồng, xuyên thấu một kẻ.', kind: 'doc', mult: 3, pierce: 0.5, cost: 8, cooldown: 3, state: { id: 'doc', turns: 3, v: 0.4, chance: 1 }, fx: 'doc' },
  { id: 'lnt_cuu_u', name: 'Cửu U Độc Ngục', about: 'Ngục độc chín tầng u minh, cả bọn trúng độc cực nặng.', kind: 'doc', mult: 1.3, cost: 10, aoe: true, cooldown: 4, state: { id: 'doc', turns: 4, v: 0.55, chance: 1 }, ult: true, fx: 'tk_doc' },
  { id: 'lnt_bach_doc', name: 'Bách Độc Bất Xâm', about: 'Thân trăm độc không xâm: gỡ trạng thái xấu, khiên lớn, công tăng.', kind: 'khien', mult: 2.6, cost: 10, cooldown: 4, cleanse: true, state: { id: 'cuong', turns: 3, v: 35, chance: 1, self: true }, fx: 'khien' },

  // ---------- Trị liệu ----------
  { id: 'lnt_hoi_xuan', name: 'Hồi Xuân', about: 'Sinh khí lam ngân hồi máu cho người yếu nhất phe mình.', kind: 'hoi', mult: 1, cost: 6, cooldown: 1, target: 'ally', fx: 'hoi' },
  { id: 'lnt_dang_thich', name: 'Đằng Thích', about: 'Dây nhọn đâm một kẻ.', kind: 'danh', mult: 1.8, cost: 5, fx: 'moc' },
  { id: 'lnt_tu_duong', name: 'Tư Dưỡng', about: 'Nuôi dưỡng người yếu nhất: hồi máu, rồi hồi dần ba lượt.', kind: 'hoi', mult: 0.5, cost: 6, cooldown: 2, target: 'ally', state: { id: 'hoi', turns: 3, v: 0.06, chance: 1, self: true }, fx: 'hoi' },
  { id: 'lnt_thanh_tam', name: 'Thanh Tâm Chú', about: 'Tâm thanh khí lặng, cả đội hồi hồn lực.', kind: 'ho_tro', mult: 0, cost: 3, cooldown: 4, target: 'team', mp: 0.25, fx: 'hoi' },
  { id: 'lnt_ho_tam', name: 'Hộ Tâm Đằng', about: 'Dây quấn quanh tim người yếu nhất làm khiên.', kind: 'khien', mult: 1.3, cost: 6, cooldown: 2, target: 'ally', fx: 'khien' },
  { id: 'lnt_trien_ti', name: 'Triền Ti Phược', about: 'Sợi tơ lam ngân quấn chân, địch chậm lại.', kind: 'danh', mult: 1.7, cost: 6, cooldown: 1, state: { id: 'cham', turns: 2, v: 0, chance: 0.85 }, fx: 'moc' },
  { id: 'lnt_tinh_hoa', name: 'Tịnh Hóa', about: 'Gỡ hết trạng thái xấu trên cả đội.', kind: 'ho_tro', mult: 0, cost: 6, cooldown: 3, target: 'team', cleanse: true, fx: 'hoi' },
  { id: 'lnt_hoa_huong', name: 'Hoa Hương Mê Mộng', about: 'Hương hoa đưa địch vào mộng.', kind: 'danh', mult: 1.5, cost: 7, cooldown: 2, state: { id: 'me', turns: 2, v: 0, chance: 0.6 }, fx: 'phong' },
  { id: 'lnt_sinh_co', name: 'Sinh Cơ Phổ Chiếu', about: 'Sinh cơ tỏa khắp, cả đội hồi máu.', kind: 'hoi', mult: 0.75, cost: 8, cooldown: 2, target: 'team', fx: 'hoi' },
  { id: 'lnt_phan_chan', name: 'Thứ Đằng Phản Chấn', about: 'Dây gai bọc thân: dựng khiên, đòn đánh vào bị dội lại.', kind: 'khien', mult: 1.4, cost: 7, cooldown: 3, state: { id: 'phan_don', turns: 3, v: 35, chance: 1, self: true }, fx: 'khien' },
  { id: 'lnt_hoa_vu', name: 'Hoa Vũ', about: 'Mưa hoa rơi: cả đội hồi máu, công tăng.', kind: 'hoi', mult: 0.7, cost: 9, cooldown: 3, target: 'team', state: { id: 'cuong', turns: 2, v: 20, chance: 1, self: true }, fx: 'hoi' },
  { id: 'lnt_diep_nhan', name: 'Diệp Nhận Phong Bạo', about: 'Bão lá sắc như dao quét cả bọn.', kind: 'lien', mult: 0.55, hits: 3, cost: 8, aoe: true, cooldown: 2, fx: 'phong' },
  { id: 'lnt_tl_chan_than', name: 'Sinh Mệnh Thánh Thụ', about: 'Hóa thân thành thánh thụ sinh mệnh: cả đội hồi máu mạnh, bản thân dựng khiên.', kind: 'hoi', mult: 1.1, cost: 10, cooldown: 5, target: 'team', self: { shield: 0.3 }, ult: true, fx: 'tk_dan' },
  { id: 'lnt_sinh_menh_lv', name: 'Sinh Mệnh Lĩnh Vực', about: 'Lĩnh vực sinh mệnh: ba hiệp liền cả đội được dựng khiên.', kind: 'linh_vuc', mult: 0, cost: 10, cooldown: 5, field: { turns: 3, shield: 0.6 }, ult: true, fx: 'tk_dan' },
  { id: 'lnt_khoi_tu', name: 'Khởi Tử Hồi Sinh', about: 'Cứu một đồng đội đã gục; không ai gục thì che chở người yếu nhất, gục trong ba lượt tới sẽ đứng dậy.', kind: 'ho_tro', mult: 0, cost: 10, cooldown: 5, revive: 0.3, ult: true, fx: 'tk_dan' },
  { id: 'lnt_kho_vinh', name: 'Khô Vinh Chuyển Hoán', about: 'Rút sinh cơ của cả bọn địch về mình.', kind: 'danh', mult: 1.6, leech: 0.35, cost: 10, aoe: true, cooldown: 3, fx: 'moc' },
  { id: 'lnt_van_hoa', name: 'Vạn Hoa Triều Sinh', about: 'Vạn hoa cùng nở: cả đội hồi máu cực mạnh, trạng thái xấu tan hết.', kind: 'hoi', mult: 1.6, cost: 12, cooldown: 4, target: 'team', cleanse: true, ult: true, fx: 'tk_dan' },
  { id: 'lnt_van_hoa_thuan', name: 'Vạn Hoa Thánh Thuẫn', about: 'Vạn cánh hoa kết thành thuẫn lớn che cả đội.', kind: 'khien', mult: 2, cost: 12, cooldown: 4, target: 'team', fx: 'khien' },
];

/** Từng vòng 1..9: [bộ 1, bộ 2]. Vòng 7 bộ 1 là chân thân của hướng. */
export const BANG_LNT: Partial<Record<Huong, [string, string][]>> = {
  cuong_cong: [
    ['lnt_dot_thu', 'lnt_dinh_bo'], ['lnt_thuong_y', 'lnt_dot_thu_tran'], ['lnt_kim_quang', 'lnt_ham_dia'],
    ['lnt_ba_vuong_bien', 'lnt_thon_luc'], ['lnt_thuong_hon', 'lnt_thon_thien'], ['lnt_thang_thien', 'lnt_bai_vi'],
    ['lnt_cc_chan_than', 'lnt_thuong_minh'], ['lnt_cuong_bao', 'lnt_pha_diet'], ['lnt_vuong_gia', 'lnt_co_chu'],
  ],
  khong_che: [
    ['lnt_trien_nhieu', 'lnt_dang_tien'], ['lnt_thuc_phuoc', 'lnt_ky_sinh'], ['lnt_thien_la_vong', 'lnt_dang_giap'],
    ['lnt_tu_lung', 'lnt_kinh_hon'], ['lnt_toa_hon', 'lnt_giao_sat'], ['lnt_khon_long', 'lnt_dang_lam'],
    ['lnt_kc_chan_than', 'lnt_thien_la_lv'], ['lnt_van_truong', 'lnt_van_dang'], ['lnt_phong_thien', 'lnt_thon_phe'],
  ],
  doc: [
    ['lnt_bich_doc', 'lnt_doc_cham'], ['lnt_doc_cuc', 'lnt_me_hon'], ['lnt_tu_doc', 'lnt_doc_cuc_ho'],
    ['lnt_hac_doc', 'lnt_tan_luc'], ['lnt_thuc_cot', 'lnt_hu_huyet'], ['lnt_van_doc', 'lnt_di_doc'],
    ['lnt_doc_chan_than', 'lnt_van_doc_lv'], ['lnt_tam_sac', 'lnt_doc_long'], ['lnt_cuu_u', 'lnt_bach_doc'],
  ],
  tri_lieu: [
    ['lnt_hoi_xuan', 'lnt_dang_thich'], ['lnt_tu_duong', 'lnt_thanh_tam'], ['lnt_ho_tam', 'lnt_trien_ti'],
    ['lnt_tinh_hoa', 'lnt_hoa_huong'], ['lnt_sinh_co', 'lnt_phan_chan'], ['lnt_hoa_vu', 'lnt_diep_nhan'],
    ['lnt_tl_chan_than', 'lnt_sinh_menh_lv'], ['lnt_khoi_tu', 'lnt_kho_vinh'], ['lnt_van_hoa', 'lnt_van_hoa_thuan'],
  ],
};
