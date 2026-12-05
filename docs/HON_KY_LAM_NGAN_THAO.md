# Hồn kỹ Lam Ngân Thảo (user chốt 2026-12-05)

## Luật chung

- Mỗi vòng có **hai bộ hồn kỹ**.
  - Hồn hoàn **dưới 10 vạn năm** chỉ cho hồn kỹ **bộ 1**.
  - Hồn hoàn **từ 10 vạn năm** cho thêm hồn kỹ **bộ 2** (hằng số `HAI_KY_NAM`).
- Ở cùng một vòng, bộ 2 **khác loại hiệu quả** với bộ 1 và **không giảm sức** so với bộ 1 (`HAI_KY_K = 1`).
- Vòng 7 là Võ Hồn Chân Thân. Tên hồn kỹ **không** có tiền tố "Lam Ngân" (trừ khi tên vốn có).
- Hướng phát triển = định vị của hồn sư (`dinhVi`). Hình võ hồn trong trận cũng theo hướng này.
- Cân bằng: user chấp nhận cấp 95 có 3 vòng đỏ thắng hồn thú 40 vạn năm 2 hồn đan khoảng 12/60 trận.
- ★ là cơ chế trận làm thêm cho bảng này (đã có từ 2026-12-05, `src/core/battle.ts`):
  - **Nhận chiêu phe mình** (`target`): `ally` = người yếu máu nhất phe mình (kể cả mình), `team` = cả phe còn đứng. Áp cho hồi, khiên, trạng thái tự thân, tịnh hóa, hồi hồn lực.
  - **Tịnh hóa** (`cleanse`): gỡ độc, chảy máu, choáng, hoảng sợ, câm lặng, chậm, mê hoặc, phá giáp, ký sinh.
  - **Hồi hồn lực** (`mp`): phần hồn lực tối đa.
  - **Hồi sinh** (`revive`): đồng đội đã gục đứng dậy với 30% máu; không ai gục thì người yếu nhất nhận **Tái sinh** 3 lượt (gục thì đứng dậy 30% máu, dùng một lần). Người chơi gục là thua ngay nên chỉ Tái sinh mới cứu được người chơi.
  - **Phản đòn**: trúng đòn thì dội lại v% sức đòn (cả phần khiên đỡ) cho kẻ đánh.
  - **Tăng tốc**: tốc tăng v%, né thêm tới 10%.
  - **Hộ thể**: thủ tăng v%.
  - **Thôn lực**: đỡ 30% sức mỗi đòn, mỗi đòn hứng vào thêm 10% công (tới 60%).
  - **Ký sinh**: cuối lượt kẻ bị gieo mất máu, người gieo hồi bằng ấy.
  - **Dồn hồn lực** (`allMp`): dùng hết hồn lực còn lại.
  - **Lĩnh vực** (`kind: linh_vuc`, `field`): mở ngay và giữ 3 hiệp, đầu mỗi hiệp gieo lại; mỗi người một lĩnh vực, người mở gục thì tan. Ba kiểu (user 2026-12-05): **tăng phúc đồng đội** (Bá Vương Cuồng Bạo, Sinh Mệnh Lĩnh Vực), **suy yếu kẻ địch** (Vạn Độc Lĩnh Vực), **khống chế kẻ địch** (Thiên La Lĩnh Vực).
- Bộ cường công lấy cảm hứng chiêu thức từ tư liệu Đường Vũ Lân (docs/TU_LIEU_DUONG_VU_LAN.md).
- Đo 2026-12-05 (cấp 95, 3 vòng đỏ, đánh một mình, 60 trận; 79 vạn 0 đan / 40 vạn 1 đan / 40 vạn 2 đan): cường công 55/55/13, khống chế 46/46/1, độc 52/52/10, trị liệu 0/0/0 (bộ 1 vòng 1–6 không có chiêu đánh; user chốt GIỮ NGUYÊN: hồn sư trị liệu không tự săn hồn thú lớn, mạnh khi có đồng đội); bộ chung 51/49/13. Giá hồn lực chiêu tăng phúc / lĩnh vực đã hạ về 6–8 vì trận chỉ khoảng 4 hiệp.
- Số liệu từng chiêu ở `src/data/hon_su/ky_lam_ngan_thao.ts` (bảng `BANG_LNT`); hướng khác của Lam Ngân Thảo (phòng ngự, phụ trợ...) vẫn dùng bộ chung.

## Cường công: Lam Ngân Bá Vương Thương (thương pháp + tăng phúc)

| Vòng | Bộ 1 | Tác dụng | Bộ 2 | Tác dụng |
|---|---|---|---|---|
| 1 | Lam Ngân Đột Thứ | đâm thẳng một mục tiêu | Định Bộ Thương | ghim chân, chậm |
| 2 | Bá Vương Thương Ý | tăng phúc công 3 lượt | Đột Thứ Trận | gai lam ngân từ đất, tê liệt (choáng) cả bọn |
| 3 | Kim Quang Phá Giáp Thương | xuyên giáp, bóc hộ thể | Hám Địa Thương | đập thương xuống đất, đánh cả bọn |
| 4 | Bá Vương Biến | dây lam ngân khổng lồ quật cả bọn, đòn nặng | Bá Thể Thôn Lực | ★ đỡ đòn, hút sức đòn địch thành công |
| 5 | Thương Hồn Hộ Thể | khiên kèm tăng công | Thôn Thiên Thực Địa | hút sinh cơ: hồi máu, tăng công |
| 6 | Thăng Thiên Liên Thứ | liên kích nhiều nhát | Thần Long Bái Vĩ | quét ngang như rồng quẫy đuôi, choáng |
| 7 | Lam Ngân Bá Vương Thương | chân thân: hóa thân, công tăng mạnh, khiên | Thương Minh Chấn Hồn | thương ngân chấn hồn, choáng cả bọn |
| 8 | Bá Vương Cuồng Bạo | ★ lĩnh vực: công, thủ, tốc tăng mạnh; đồng đội tăng một phần ba | Phá Diệt Thương | đòn đơn cực mạnh |
| 9 | Vương Giả Chi Lộ | đòn đơn tối thượng, xuyên giáp | Cô Chú Nhất Thương | dồn hết hồn lực đánh cả bọn, tự hao máu |

## Khống chế (dây trói, lưới mạng nhện, lồng giam)

| Vòng | Bộ 1 | Tác dụng | Bộ 2 | Tác dụng |
|---|---|---|---|---|
| 1 | Triền Nhiễu | quấn, chậm 2 lượt | Đằng Tiên | roi dây, phá giáp |
| 2 | Thúc Phược | trói, choáng 1 lượt (tỉ lệ cao) | Ký Sinh Đằng | hút máu dần 3 lượt |
| 3 | Thiên La Võng | lưới, chậm cả bọn | Đằng Giáp | khiên cho mình |
| 4 | Tù Lung | giam (choáng 2 lượt) | Kinh Hồn Đằng | hoảng sợ |
| 5 | Tỏa Hồn Liên | câm lặng 2 lượt | Giảo Sát Đằng | siết, chảy máu |
| 6 | Khốn Long Trận | cả bọn chậm, mỏng giáp | Đằng Lâm Hộ Trận | ★ khiên cả đội |
| 7 | Thiên La Địa Võng | chân thân: công tăng, khiên, cả bọn chậm | Thiên La Lĩnh Vực | cả bọn chậm, mỏng giáp 3 lượt |
| 8 | Vạn Trượng Lao Lung | giam cả bọn (choáng 1 lượt) | Vạn Đằng Xuyên Tâm | đánh cả bọn |
| 9 | Phong Thiên Tỏa Địa | cả bọn câm lặng và chậm | Thôn Thiên Phệ Địa | đánh cả bọn, hút máu |

## Độc (khống chế tiến hóa: dây, lưới, lồng có gai; độc xanh, tím, đen)

| Vòng | Bộ 1 | Tác dụng | Bộ 2 | Tác dụng |
|---|---|---|---|---|
| 1 | Bích Độc Triền | độc, chậm | Độc Châm Tán Xạ | nhiều nhát kim, độc |
| 2 | Độc Cức Thúc Phược | độc, choáng | Mê Hồn Độc Hương | mê hoặc |
| 3 | Tử Độc Thiên La | độc cả bọn | Độc Cức Hộ Thân | khiên, ★ phản đòn |
| 4 | Hắc Độc Tù Lung | giam kèm độc nặng | Tán Lực Độc | hoảng sợ, độc |
| 5 | Thực Cốt Cức | độc, phá giáp, xuyên giáp | Hủ Huyết Độc | chảy máu nặng |
| 6 | Vạn Độc Phệ Tâm | độc dồn, hút máu | Dĩ Độc Dưỡng Thân | hồi máu cho mình, hồi dần |
| 7 | Vạn Độc Thiên La | chân thân: công tăng, khiên, độc cả bọn | Vạn Độc Lĩnh Vực | cả bọn hoảng sợ, mỏng giáp, độc |
| 8 | Tam Sắc Độc Lao | giam cả bọn, độc | Độc Long Xuyên | đòn đơn cực mạnh, xuyên giáp, độc |
| 9 | Cửu U Độc Ngục | độc cực nặng cả bọn | Bách Độc Bất Xâm | khiên lớn, công tăng |

## Trị liệu

| Vòng | Bộ 1 | Tác dụng | Bộ 2 | Tác dụng |
|---|---|---|---|---|
| 1 | Hồi Xuân | hồi máu (★ đồng đội yếu nhất) | Đằng Thích | đâm, đòn nhẹ |
| 2 | Tư Dưỡng | hồi dần 3 lượt | Thanh Tâm Chú | ★ hồi hồn lực |
| 3 | Hộ Tâm Đằng | ★ khiên cho đồng đội | Triền Ti Phược | chậm |
| 4 | Tịnh Hóa | ★ gỡ trạng thái xấu | Hoa Hương Mê Mộng | mê hoặc |
| 5 | Sinh Cơ Phổ Chiếu | ★ hồi cả đội | Thứ Đằng Phản Chấn | khiên, ★ phản đòn |
| 6 | Hoa Vũ | ★ hồi cả đội, công tăng | Diệp Nhận Phong Bạo | đánh cả bọn |
| 7 | Sinh Mệnh Thánh Thụ | chân thân: ★ hồi cả đội mạnh, khiên | Sinh Mệnh Lĩnh Vực | ★ khiên cả đội 3 lượt |
| 8 | Khởi Tử Hồi Sinh | ★ ưu tiên hồi sinh đồng đội đã gục; không có ai thì gắn "gục trong 3 lượt tới thì đứng dậy 30% máu" | Khô Vinh Chuyển Hoán | đánh cả bọn, hút máu |
| 9 | Vạn Hoa Triều Sinh | ★ hồi toàn đội cực mạnh | Vạn Hoa Thánh Thuẫn | ★ khiên lớn cả đội |
