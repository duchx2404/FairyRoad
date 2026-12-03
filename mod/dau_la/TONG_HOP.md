# Mod Đấu La: tổng hợp (2026-12-04)

Mod cho Vạn Kiếp Tu Tiên. Bản hiện tại **1.8.1**, gói cài ở `mod/dau_la.zip` (đóng gói lại sau mỗi lần sửa `main.js` / `mod.yaml`).
Danh sách đủ 548 võ hồn dạng bảng: `DANH_SACH_VO_HON.md`.

Phần **tuyến thời gian Đấu La 1 và nhân vật sống** mới ở bước thu thập dữ liệu, chưa viết vào mod: chờ duyệt bảng ở mục 3, 4 và các câu hỏi ở mục 5.

---

## 1. Đã làm (bản 1.3.0 → 1.8.1)

### Bản đồ
- Bản đồ theo Đấu La 1, thế lực chính luôn hiện tên. Hải Thần Đảo, Sát Lục Chi Đô (vào được).
- Thánh Hồn Thôn chữ to, luôn hiện. Tứ nguyên tố học viện ở Thiên Đấu: Thần Phong, Sí Hỏa (炽火), Thiên Thủy, Lôi Đình, mỗi viện một màu.

### Bến Vong Xuyên, kiếp tới
- Khối "Đấu La: nơi sinh và võ hồn kiếp sau" đặt ngay dưới mục Thiên mệnh (ô chọn nước của game nằm trên cùng).
- **Chọn nơi sinh**: đích danh thôn / trấn / thành (nơi Đấu La có dấu ★), cần đã khắc "Thiên mệnh: Chọn nước"; giữ cho mọi kiếp tới khi bỏ.
- **Định sẵn võ hồn**: điểm luân hồi chỉ trừ lúc thức tỉnh, không trừ lúc chọn. Thiếu điểm: báo đỏ ở Bến, võ hồn rút ngẫu nhiên, không trừ điểm, hộp thức tỉnh ghi lý do.
- Định sẵn võ hồn thì tự bỏ chọn ô "Phẩm võ hồn" của game (ô đó trừ thêm điểm mỗi kiếp); chọn lại thì có cảnh báo và nút bỏ.
- Linh căn ẩn hiện tên theo phẩm võ hồn: Phế võ hồn, Phổ thông, Ưu tú, Cực phẩm, Đỉnh cấp. Không còn chữ "linh căn".
- Chỉ một hộp "Lễ thức tỉnh võ hồn" tại một lúc (hộp kiếp trước còn treo thì đóng).

### Hồn thú lớn (gặp đúng nơi, mỗi kiếp một lần mỗi con)
Số năm theo mốc Đấu La 2. Thời Đấu La 1 (năm game 1000 = Đường Tam 6 tuổi) con của Đấu La 2–4 trừ 1 vạn năm; mọi con già thêm theo năm trong game.

| Nơi | Hồn thú (niên hạn mốc Đấu La 2) |
|---|---|
| Cực Bắc Chi Địa | Tuyết Đế 70 vạn, Băng Đế (Băng Bích Đế Hoàng Hạt) 39 vạn, Thái Thản Tuyết Ma Vương 20 vạn, Thiên Mộng Băng Tàm 100 vạn; săn lại được: Băng Bích Hạt, Thái Thản Tuyết Ma |
| Tinh Đấu Đại Sâm Lâm | Đế Thiên 89 vạn, Bích Cơ 59 vạn, Vạn Yêu Vương 53 vạn, Hùng Quân 47 vạn, Xích Vương 31 vạn, Tử Cơ 30 vạn, Ngân Long Vương 100 vạn, Đại Minh, Nhị Minh, Nhu Cốt Thố, Lam Ngân Hoàng (10 vạn, con Đấu La 1) |
| Biển quanh Hải Thần Đảo | Thâm Hải Ma Kình Vương gần 100 vạn, Tiểu Bạch, Tà Hổ (10 vạn, con Đấu La 1) |

- Hồn thú từ 10 vạn năm: hồn cốt rơi 100%.
- Chưa lên bản đồ: Tà Đế (chưa rõ nơi ở), Yêu Linh (truyện không nói bản thể), Kim Long Vương (cấp thần, không niên hạn), Ma Hoàng, Sư Tông Thủy Mẫu Vương (một nguồn), Tử Vong Chu Hoàng (chưa rõ nơi ở).

### Võ hồn
- 94 võ hồn đặt sẵn + 380 tự sinh từ yêu thú + 74 tự sinh từ linh dược (xem `DANH_SACH_VO_HON.md`).
- **Tiên thiên hồn lực theo phẩm**: Phế 0–2, Phổ thông 2–4, Ưu tú 4–6, Cực phẩm 6–8, Đỉnh cấp 8–10.
- **Đỉnh cấp · Cấp thần** (tiên thiên 20, lên thẳng Hồn Sư cấp 20, hấp thu bù vòng 1 rồi vòng 2 mới lên bậc): Lục Dực Thiên Sứ, Kim Long Vương, Ngân Long Vương, Quang Minh Thánh Long, Hắc Ám Thánh Long, Kim Nhãn Hắc Long Vương. Ngoài Lục Dực Thiên Sứ, năm võ hồn kia do mod suy theo "ngang Lục Dực Thiên Sứ".
- Giữ hai luật: song sinh võ hồn tiên thiên ít nhất 8; mua "Hồn lực tiên thiên" ở Bến +1 (tối đa 10).
- Hồn thú có tên (Đế Thiên, Bích Cơ…) không thành võ hồn riêng; võ hồn là loài bản thể.

### Nhịp Đấu La (tùy chọn "Nhịp Đấu La", mặc định bật)
- Tu vi mỗi cảnh giới tính theo số năm bế quan ở tốc độ 1: Hồn Sĩ 0,5 · Hồn Sư 0,8 · Đại Hồn Sư 1,2 · Hồn Tôn 1,6 · Hồn Tông 2 · Hồn Vương 2,4 · Hồn Đế 2,8 · Hồn Thánh 3,2 · Hồn Đấu La 4 · Phong Hào 4,8 (tổng ≈ 23 năm tới cấp 100).
- Tốc độ tu thêm: tiên thiên hồn lực (mỗi cấp trên 5 +5%, 10 cấp +25%, dưới 5 −5%/cấp tới −20%; 20 cấp +50%), song sinh +10% (cộng vào Tuệ túc của game).
- Ước tính (chưa chạy trọn một kiếp): Cấp thần ~9 năm, Đỉnh cấp + hồn lực 10 + song sinh + đột phá hoàn mỹ ~11 năm, người thường ~27 năm; Đường Tam trong truyện 19 năm.
- Bế quan theo tháng (1 tháng, 3 tháng, nửa năm, 1 năm, 2 năm); xung kích rút ngắn.
- Đi đường nhanh 125 lần (móc `travelDistance`): qua đại lục ~5–6 tuần ở Hồn Sĩ; lịch luyện khi đi đường giữ như game gốc.
- NPC thường tu chậm hơn người chơi tốc độ 1 chừng 4,5 lần (NPC thiên kiêu ≈ người chơi thiên phú cao). Trần NPC của mod nâng lên 80.

### Sửa lỗi kèm theo
- Móc chạy trước pha ready không còn ghi lỗi "tuTien.state chỉ có từ pha ready".
- Khí huyết trong nhật ký đột phá làm tròn.

---

## 2. Thiết kế đã chốt cho tuyến thời gian (chưa làm)

- Năm game = 994 + tuổi Đường Tam. Kiếp bắt đầu năm 1000, người chơi 6 tuổi, cùng lứa Đường Tam.
- **Nhân vật sống**: tạo NPC thật (trần 80), ban đầu "chưa gặp", tới đúng nơi đúng năm mới gặp. Mỗi năm mod chỉnh nơi ở, cảnh giới theo truyện; tới năm mất thì mất.
- **Nhân vật chính chết được**: mỗi người giữ một **vai** (Giáo Hoàng, truyền thừa Hải Thần, thành viên Thất Quái…). Mốc lớn gắn với vai. Ai chết sớm thì vai chuyển cho người thay (cùng phe, tuổi và cảnh giới gần; không có thì sinh người mới); mốc vẫn xảy ra đúng năm, tin báo mang tên người thay.
- **Người chơi nhận vai**: ở đúng chỗ, đủ điều kiện thì chính người chơi nhận vai (vd đang học Sử Lai Khắc năm 1006 thì vào Thất Quái). Khi đó một thành viên gốc bị đẩy ra, vào học viện khác (Thiên Đấu Hoàng Gia hoặc tứ nguyên tố học viện), tuyến của người đó đi theo học viện mới. Người bị đẩy: người có vai gần võ hồn người chơi nhất (trị liệu, phụ trợ thay Áo Tư Tạp; mẫn công, khống chế thay Chu Trúc Thanh…).
- **Mốc lớn**: tới năm thì hiện tin trong nhật ký; ghé đúng nơi đúng năm thì gặp sự kiện liên quan.

---

## 3. Bảng mốc thời gian Đấu La 1 (truyện chữ) — CHỜ DUYỆT

Truyện chữ khác hoạt hình: Tiểu Vũ **không** hiến tế ở đại tái; ở lễ trao giải chỉ lộ thân phận, khoảng 5 năm sau mới hiến tế khi Võ Hồn Điện phục kích ở Tinh Đấu. "(?)" là ước tính.

| Năm game | Nơi | Mốc |
|---|---|---|
| 994 | Hạo Thiên Tông | Đường Tam ra đời. A Ngân hiến tế; Đường Hạo trọng thương Giáo Hoàng Thiên Tầm Tật (sau bị Bỉ Bỉ Đông giết) rồi về Thánh Hồn Thôn ở ẩn làm thợ rèn. (Chỉ kể lúc mở kiếp.) |
| 1000 | Thánh Hồn Thôn | Tố Vân Đào thức tỉnh võ hồn cho Đường Tam: Lam Ngân Thảo, tiên thiên hồn lực 10 |
| 1000 | Nặc Đinh Thành | Vào Nặc Đinh Học Viện (công đọc sinh), gặp Tiểu Vũ, bái Đại Sư. Hồn hoàn 1 ở Liệp Hồn Sâm Lâm (Mạn Đà La Xà) |
| ~1006 (?) | Thánh Hồn Thôn | Đường Hạo bỏ làng ra đi |
| 1006 | Tác Thác Thành | Thi vào Sử Lai Khắc, Sử Lai Khắc Thất Quái. Hồn hoàn 3 ở Tinh Đấu (Nhân Diện Ma Chu) |
| 1007–1008 | Thiên Đấu Thành | Thất Quái vào Thiên Đấu Hoàng Gia Học Viện, gặp Độc Cô Bác, Băng Hỏa Lưỡng Nghi Nhãn |
| 1008–1009 | Thiên Đấu → Võ Hồn Thành | Đại tái tinh anh toàn đại lục; Sử Lai Khắc thắng Hoàng Kim Nhất Đại |
| 1009 | Võ Hồn Thành | Lễ trao giải: Tiểu Vũ lộ là hồn thú 10 vạn năm; Đường Hạo hiện thân đánh Bỉ Bỉ Đông, mang Đường Tam đi; Tiểu Vũ về Tinh Đấu |
| 1009–1011 | ẩn | Đường Tam theo cha luyện Loạn Phi Phong Chùy Pháp |
| 1010/1011–1013 | Sát Lục Chi Đô | Đường Tam (cùng Hồ Liệt Na) qua Địa Ngục Lộ; Sát Lục Chi Vương là Đường Thần |
| 1013–1014 | Thiên Đấu (Nguyệt Hiên) | Đường Nguyệt Hoa dạy lễ nghi, thu sát khí |
| 1014 | Tinh Đấu Đại Sâm Lâm | Võ Hồn Điện phục kích, **Tiểu Vũ hiến tế** |
| 1014–1015 | Hạo Thiên Tông, Thiên Đấu | Tứ tộc đơn thuộc tính về Đường Môn; Võ Hồn Điện diệt Lam Điện Bá Vương Long Tông; Thiên Đấu cung biến, Thiên Nhận Tuyết lộ |
| 1015–1018 | Hải Thần Đảo | Hải Thần Cửu Khảo. Trên đại lục: Võ Hồn Đế Quốc lập, đánh Thiên Đấu, Tinh La |
| 1018 | Gia Lăng Quan | Đường Tam trở về; Đại Minh, Nhị Minh hiến tế (từ năm này không gặp hai con này nữa) |
| 1019 | Gia Lăng Quan | Song Thần Chi Chiến; Bỉ Bỉ Đông chết; Võ Hồn Đế Quốc diệt |
| sau 1019 | Thần giới | Đường Tam, Tiểu Vũ rời nhân gian; Thất Quái thành thần sau đó |

---

## 4. Bảng nhân vật — CHỜ DUYỆT

Tổng 83 người. Ba người mất trước năm 1000 (A Ngân, Thiên Tầm Tật, Tuyết Thanh Hà thật) chỉ nhắc trong tin, không tạo NPC, nên vừa trần 80.
Δ = chênh tuổi với Đường Tam. "?" = chưa kiểm chứng. Nguồn chủ yếu là tóm tắt Baidu Baike, 360百科, 萌娘百科, zhihu (bản gốc nhiều trang chặn truy cập tự động).

### 4a. Nhân vật chính (28)

| Nhân vật | Tuổi năm 1000 | Võ hồn | Ở đâu theo năm | Kết cục |
|---|---|---|---|---|
| Đường Tam | 6 | Lam Ngân Thảo, Hạo Thiên Chùy | theo bảng mốc | lên thần giới ~1020 |
| Tiểu Vũ | 6 (bề ngoài) | Nhu Cốt Thố | cùng Đường Tam tới 1009; Tinh Đấu tới 1014 | hiến tế 1014; hồi sinh ~1016–1018 (?); lên thần giới |
| Đường Hạo | ~34 (?) | Hạo Thiên Chùy | Thánh Hồn Thôn tới ~1006; 1009 Võ Hồn Thành; sau ẩn | sống |
| Đại Sư (Ngọc Tiểu Cương) | ~36 (?) | La Tam Pháo | Nặc Đinh → Sử Lai Khắc → Thiên Đấu | sống |
| Phất Lan Đức | ~36 (?) | Miêu Ưng | Sử Lai Khắc (Tác Thác) → Thiên Đấu | sống |
| Triệu Vô Cực | ~36 (?) | Đại Lực Kim Cương Hùng | Sử Lai Khắc | sống (?) |
| Đái Mộc Bạch | 8–9 | Tà Mâu Bạch Hổ | Sử Lai Khắc từ 1006, theo Thất Quái | thành thần |
| Chu Trúc Thanh | 6 | U Minh Linh Miêu | như Đái Mộc Bạch | thành thần |
| Mã Hồng Tuấn | 6 | Tà Hỏa Phượng Hoàng | như trên | thành thần |
| Áo Tư Tạp | 7–8 | Hương Tràng | như trên | thành thần |
| Ninh Vinh Vinh | 6 | Thất Bảo Lưu Ly Tháp | Thất Bảo Lưu Ly Tông → Thất Quái | thành thần |
| Ninh Phong Trí | ~36 (?) | Thất Bảo Lưu Ly Tháp | tông chủ Thất Bảo Lưu Ly Tông | sống |
| Trần Tâm (Kiếm Đấu La) | ~56 (?) | Thất Sát Kiếm | Thất Bảo Lưu Ly Tông | sống |
| Cổ Dung (Cốt Đấu La) | ~56 (?) | Cốt Long | Thất Bảo Lưu Ly Tông | sống |
| Độc Cô Bác (Độc Đấu La) | ~66 (?) | Bích Lân Xà Hoàng | Thiên Đấu (Băng Hỏa Lưỡng Nghi Nhãn) | sống |
| Độc Cô Nhạn | ~11 | Bích Lân Xà | Thiên Đấu Hoàng Gia Học Viện | sống |
| Ngọc Thiên Hằng | ~12 | Lam Điện Bá Vương Long | Thiên Đấu Hoàng Gia Học Viện, Lam Điện tông | sống |
| Bỉ Bỉ Đông | ~36 (?) | Tử Vong Chu Hoàng, Phệ Hồn Chu Hoàng | Võ Hồn Điện (Giáo Hoàng), sau Nữ hoàng | chết 1019 |
| Thiên Nhận Tuyết | ~16 | Lục Dực Thiên Sứ | Thiên Đấu dưới tên Tuyết Thanh Hà tới 1015; sau Võ Hồn Thành | sống, mất thần vị |
| Thiên Đạo Lưu | rất già | Lục Dực Thiên Sứ | Võ Hồn Thành (Đại cung phụng) | sống (?) |
| Hồ Liệt Na | ~11 | Yêu Hồ | Võ Hồn Điện (Hoàng Kim Nhất Đại) | sống |
| Tà Nguyệt | ~11 | Nguyệt Nhận | Võ Hồn Điện | sống (?) |
| Diễm | ~11 | Hỏa Diễm Lĩnh Chủ | Võ Hồn Điện | sống (?) |
| Liễu Nhị Long | ~36 (?) | Hỏa Long | Lam Bá Học Viện (Thiên Đấu) | sống |
| Tần Minh | ~16 (?) | ? | thầy đội Hoàng Đấu, Thiên Đấu | sống (truyện chữ không cho chết) |
| Đường Khiếu | ~38 (?) | Hạo Thiên Chùy | Hạo Thiên Tông (đóng núi) | sống (?) |
| Ba Tắc Tây | rất già | ? | Hải Thần Đảo | sống |
| Tuyết Băng | ~11 (?) | — | Thiên Đấu, lên ngôi năm 31 tuổi (sau cung biến) | sống |

### 4b. Nhân vật bổ sung (55)

| Nhân vật | Δ tuổi | Võ hồn | Phe / vai | Nơi (tuổi Đường Tam) | Cấp / danh hiệu | Kết cục |
|---|---|---|---|---|---|---|
| Lão Kiệt Khắc | già | ? | trưởng Thánh Hồn Thôn | Thánh Hồn Thôn 0–6 | ? | sống (?) |
| Tố Vân Đào | người lớn | Độc Lang | chấp sự Võ Hồn phân điện Nặc Đinh, thức tỉnh võ hồn cho Đường Tam | Thánh Hồn Thôn lúc 6 tuổi | 26 | ? |
| Tiêu Trần Vũ | ≈+5 | Lang | học viên Nặc Đinh, con thành chủ | Nặc Đinh 6–12 | 11 | ? |
| Vương Thánh | +? | Chiến Hổ | đầu nhóm công độc sinh | Nặc Đinh 6–12 | ? | ? |
| Thiệu Hâm | già (?) | Đường Đậu | thầy Sử Lai Khắc | Tác Thác 12–15 | 71 | ? |
| Lý Úc Tùng | ? | Long Văn Côn | thầy Sử Lai Khắc | Tác Thác 12–15 | 63 | ? |
| Lư Kỳ Bân | ? | Tinh La Kỳ | thầy Sử Lai Khắc | Tác Thác 12–15 | 66 | ? |
| Thái Long | ≈0 (?) | Đại Lực Tinh Tinh | cháu Thái Thản; Lam Bá, dự bị Sử Lai Khắc | 13–15 | 37–38 | sống (?) |
| Hoàng Viễn | ≈0 (?) | Độc Lang | Sử Lai Khắc tứ bổ | 13–15 | 3 hoàn | ? |
| Kinh Linh | ≈0 (?) | Khô Lâu | Sử Lai Khắc tứ bổ | 13–15 | ? | ? |
| Giáng Châu | ≈0 (?) | Trị Liệu Quyền Trượng | Sử Lai Khắc tứ bổ | 13–15 | ? | ? |
| Thái Thản | già | Đại Lực Tinh Tinh | tộc trưởng Lực chi nhất tộc → Đường Môn | 13–15; ~20+ | Hồn Đấu La | sống |
| Thái Nặc | thế hệ cha | Đại Lực Tinh Tinh | con Thái Thản | ~13 | 58 | sống (?) |
| Dương Vô Địch | già | Phá Hồn Thương | tộc trưởng Phá chi nhất tộc → Đường Môn | ~20; Gia Lăng Quan 24–25 | 81–82 | sống |
| Ngưu Cao | già | Bản Giáp Cự Tê | tộc trưởng Ngự chi nhất tộc → Đường Môn | ~20 → Gia Lăng Quan | 84–87 | sống |
| Bạch Hạc | già | Tiêm Vĩ Vũ Yến | tộc trưởng Mẫn chi nhất tộc → Đường Môn | ~20 → Gia Lăng Quan | 81–85 | sống |
| Bạch Trầm Hương | ≈−2 | Tiêm Vĩ Vũ Yến | em họ Đường Tam, vợ Mã Hồng Tuấn | ~20; Hải Thần Đảo 21–24 | 50 | sống |
| Lâu Cao | già (?) | Kim Cương Tạc | hội trưởng thợ rèn Canh Tân thành → Đường Môn | ~20+ | Hồn Thánh (?) | sống |
| Đường Nguyệt Hoa | thế hệ cha | ? | chủ Nguyệt Hiên, dạy Đường Tam thu sát khí | Thiên Đấu ~20 | cấp 9 | sống |
| Đường Thần | rất già | Hạo Thiên Chùy | Sát Lục Chi Vương | Sát Lục Chi Đô 16–19 | 99 | chết trong lòng Ba Tắc Tây (~21–24, ?) |
| Nguyệt Quan (Cúc Đấu La) | già | Kỳ Nhung Thông Thiên Cúc | trưởng lão Võ Hồn Điện | ~15–20; Gia Lăng Quan | 95 | bị Đường Tam giết ở Gia Lăng Quan |
| Quỷ Mị (Quỷ Đấu La) | già | ? | trưởng lão Võ Hồn Điện | như Nguyệt Quan | 9x | bị Đường Tam giết (~24–25, ?) |
| Kim Ngạc Đấu La | rất già | Kim Ngạc (?) | nhị cung phụng | Gia Lăng Quan | 97–98 | tự bạo đỡ Thiên Nhận Tuyết |
| Thiên Quân Đấu La | rất già | Bàn Long Côn | cung phụng | Gia Lăng Quan | phong hào | bị Đái Mộc Bạch + Mã Hồng Tuấn giết |
| Hàng Ma Đấu La | rất già | Bàn Long Côn | cung phụng, em sinh đôi Thiên Quân | Gia Lăng Quan | phong hào | như Thiên Quân |
| Xà Long (Xà Mâu Đấu La) | già | Thanh Tử Xà Mâu | hộ vệ Thiên Nhận Tuyết | cung biến ~21; Gia Lăng Quan | 92–94 | trọng thương (?) |
| Thứ Huyết (Thứ Đồn Đấu La) | già | Thứ Huyết Hà Đồn | trưởng lão Võ Hồn Điện | cung biến; Gia Lăng Quan | 92–93 | trọng thương (?) |
| Tát Lạp Tư | ? | ? | bạch kim chủ giáo trấn Thiên Đấu | ~14–15 | 87 | ? |
| Hô Diên Chấn | ? | ? | tông chủ Tượng Giáp Tông, phe Võ Hồn Điện | ~14–15; Gia Lăng Quan | ? | bị Đường Tam giết ở Gia Lăng Quan |
| Tuyết Dạ Đại Đế | già | ? | hoàng đế Thiên Đấu | ~14–21 | ? | trúng độc, mất 2–5 năm sau cung biến |
| Tuyết Tinh thân vương | thế hệ cha | ? | em Tuyết Dạ | ~14–21 | ? | ? |
| Tuyết Kha | ? | ? | tiểu công chúa Thiên Đấu | Thiên Đấu | ? | sống (?) |
| Mộng Thần Cơ | già | Hắc Yêu | thủ tịch giáo ủy Thiên Đấu Hoàng Gia HV | ~14–15 | 86 | ? |
| Bạch Bảo Sơn | già | Thiên Tinh Lô | thứ tịch giáo ủy | ~14–15 | 85 | ? |
| Trí Lâm | già | Thiên Thanh Đằng | tam tịch giáo ủy | ~14–15 | 83 | ? |
| Diệp Linh Linh | +? | Cửu Tâm Hải Đường | đội Hoàng Đấu | ~14–15 | 35 | ? |
| Thạch Mặc | +? | Huyền Vũ Quy | đội Hoàng Đấu | ~14–15 | 38 | ? |
| Thạch Ma | +? | Huyền Vũ Quy | đội Hoàng Đấu | ~14–15 | ? | ? |
| Ngự Phong | +? | Phong Linh Điểu | đội Hoàng Đấu | ~14–15 | 36 | ? |
| Áo Tư La | +? | Quỷ Báo | đội Hoàng Đấu | ~14–15 | 36 | ? |
| Hỏa Vô Song | +? | Độc Giác Hỏa Bạo Long | đội trưởng Sí Hỏa | ~14–15; ~20 | 42 → 53 | sống (?) |
| Hỏa Vũ | +? | Hỏa Ảnh | phó đội trưởng Sí Hỏa | ~14–15; ~20 | 43 → 54 | sống, vợ Phong Tiếu Thiên |
| Phong Tiếu Thiên | +? | Tật Phong Song Đầu Lang | đội trưởng Thần Phong | ~14–15; ~20 | 44 → 61 | sống |
| Thủy Băng Nhi | +? | Băng Phượng Hoàng | đội trưởng Thiên Thủy | ~14–15; ~20 | 43 | ? |
| Thủy Nguyệt Nhi | +? | ? | Thiên Thủy, em Thủy Băng Nhi | ~14–15 | ? | ? |
| Ngọc Thiên Tâm | +? | Lam Điện Bá Vương Long | đội trưởng Lôi Đình | ~14–15; sau tình báo ở Võ Hồn Thành | 43 | sống |
| Ngọc Nguyên Chấn | già | Lam Điện Bá Vương Long | tông chủ Lam Điện, cha Đại Sư | — | 95 | chết khi tông bị diệt (?) |
| Ngọc La Miện | già | Lam Điện Bá Vương Long | nhị đương gia Lam Điện, cha Liễu Nhị Long | — | 83/89 | ? |
| Đái Duy Tư | +? | Tà Mâu Bạch Hổ | đại hoàng tử Tinh La | ~14–15 | ? | thua tranh ngôi |
| Chu Trúc Vân | +? | U Minh Linh Miêu | chị Chu Trúc Thanh | ~14–15 | ? | ? |
| Qua Long | già (?) | Nhai Tí | nguyên soái Thiên Đấu | Gia Lăng Quan 24–25 | 80+ | sống (?) |
| Hải Long Đấu La | già | Hải Long | đứng đầu Thất Thánh Trụ Hải Thần Đảo | Hải Thần Đảo 21–24 | 95 | sống (?) |
| A Ngân | — | Lam Ngân Hoàng | mẹ Đường Tam | — | — | mất trước truyện (không tạo NPC) |
| Thiên Tầm Tật | — | Lục Dực Thiên Sứ | Giáo Hoàng tiền nhiệm | — | 95 | mất trước truyện (không tạo NPC) |
| Tuyết Thanh Hà (thật) | ? | ? | thái tử thật | — | — | bị thay thế trước truyện (không tạo NPC) |

Ghi chú nguồn: Thanh Loan, Hùng Sư, Quang Linh Đấu La chỉ có trong hoạt hình, không đưa vào. Thất Thánh Trụ còn Hải Mâu, Hải Vọng, Hải Mã (Âu Á), Hải Quỷ, Hải Tinh, Hải Nữ nhưng thiếu số liệu. Vài kết cục (Quỷ Mị, Thứ Huyết, Ngọc Nguyên Chấn) có thể lẫn nội dung hoạt hình / truyện tranh.

---

## 5. Chờ user chốt

1. Duyệt bảng mốc (mục 3) và bảng nhân vật (mục 4).
2. Địa danh mới: đổi **Chiến Đạo Quan** (giữa Thiên Đấu Thành và Võ Hồn Thành) thành **Gia Lăng Quan**; một khu rừng sát Nặc Đinh thành **Liệp Hồn Sâm Lâm**; mở cho thấy **Thiên Đấu Hoàng Gia Học Viện** (game đang ẩn).
3. Biến cố chính trị: chỉ hiện tin + nhân vật dời chỗ (đề xuất), hay đổi cả bản đồ (Lam Điện tông thành phế tích từ 1015; đất Võ Hồn Điện mang tên Võ Hồn Đế Quốc 1016–1019).
4. Danh sách võ hồn Cấp thần: giữ 6 hay thêm / bớt (Hạo Thiên Chùy, Lam Ngân Hoàng, Cửu Bảo Lưu Ly Tháp, Tà Nhãn Bạo Quân…); món ăn Đỉnh cấp (Kem Ốc Quế) có giữ không.
5. Nơi ở của Tà Đế (để đưa lên bản đồ).
6. Tên cho hai nước phía đông còn giữ tên gốc: Bắc Minh, Thịnh Quốc.
7. Thử trọn một kiếp thiên phú cao nhất từ 6 tuổi tới thần để kiểm chứng nhịp (mới là số tính toán).

## 6. Nguồn tra cứu chính
- Thập Đại Hung Thú: https://baike.baidu.com/item/%E5%8D%81%E5%A4%A7%E5%87%B6%E5%85%BD/8483732 · https://www.sohu.com/a/815722895_122038113 · https://k.sina.cn/article_5497681922_147aff80200100cxrj.html
- Cực Bắc, Tuyết Đế: https://news.qq.com/rain/a/20231014A02K3H00 · https://m.qidian.com/ask/qurbprhdydy
- Đường Tam, Bỉ Bỉ Đông, Thiên Nhận Tuyết, Đường Hạo (360百科): https://baike.so.com/doc/5383589-32300412.html · https://baike.so.com/doc/6783959-7000561.html · https://baike.so.com/doc/5941424-32377280.html · https://m.baike.so.com/doc/2428559-32402608.html
- Dòng thời gian: https://m.fbs.qq.com/read/1054770741/30 · https://zhuanlan.zhihu.com/p/1937496469155342216
- Nhân vật bổ sung: https://zh.moegirl.org.cn/Template:斗罗大陆 và các mục Baidu Baike của từng nhân vật (月关, 鬼魅, 金鳄斗罗, 千钧斗罗, 佘龙, 刺血, 萨拉斯, 呼延震, 火舞, 火无双, 水冰儿, 玉天心, 玉元震, 唐晨, 唐月华, 千寻疾, 雪星, 戴维斯, 朱竹云, 杨无敌, 白鹤, 泰诺, 楼高, 素云涛, 萧尘宇, 王圣, 李郁松, 卢奇斌, 梦神机, 智林, 海龙斗罗, 戈龙)
