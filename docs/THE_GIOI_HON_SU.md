# FairyRoad: thế giới thứ hai, Hồn Sư (bản thiết kế 1, chờ duyệt)

Ngày 2026-12-04. User yêu cầu: dựa vào mod Đấu La (Vạn Kiếp Tu Tiên) và cơ chế game, làm game riêng. User chốt bốn điều:
- Làm tiếp trong FairyRoad.
- Có **hai thế giới cho người chơi chọn**: Tu Tiên (bản đồ Nội Hải đang có) và Hồn Sư (mới).
- Lõi giữ đủ bốn thứ: luân hồi nhiều kiếp, thế giới sống theo năm, săn hồn thú lấy hồn hoàn, chiến đấu theo lượt.
- Bản đầu: bản thiết kế này và bản đồ thế giới hồn sư (có Nhật Nguyệt Đại Lục và Hải Thần Đảo).

Quy ước: "đã làm" là đã có trong mã; "đề xuất" là chờ user duyệt. Tên ghi **CHỜ DUYỆT** chưa được dùng chính thức.

---

## 0. Đã làm trong đợt này

| Việc | Ở đâu |
|---|---|
| Bộ sinh bản đồ hồn sư, tất định theo seed | `tools/gen_world_hon_su.ts` → `src/data/world_hon_su.json` |
| Mở thế giới hồn sư bằng `?the_gioi=hon_su`; kiếp lưu ở khóa riêng (tiền tố `honsu.`), không đụng kiếp tu tiên | `src/main.ts` |
| Xem toàn bản đồ, mở hết sương, để duyệt: thêm `&xem=toan` (chỉ đổi hình vẽ, kiếp thật không đổi) | `src/main.ts` |
| Thẻ thế lực ở thế giới hồn sư không ghi "hệ" (hồn sư không phân ngũ hành) | `src/main.ts` |

Chạy thử: `npm run dev`, mở `http://localhost:5180/?the_gioi=hon_su&xem=toan`. Ảnh chụp toàn bản đồ: `docs/ban_do_hon_su.png`.

### 0.1 Đợt H1 (đã làm 2026-12-05)

User chốt trước khi làm: gộp phần săn tối thiểu vào H1; duyệt tỉ lệ phẩm; tiên thiên 0 thì sống như phàm nhân, có cơ duyên mới có hồn lực (vd Lam Ngân Thảo 0 cấp hấp thu hồn cốt A Ngân); có cả đích hệ gia tộc; viết lại sự kiện cho hồn sư giới (duyệt theo lô); chưa commit.

| Việc | Ở đâu |
|---|---|
| Bộ luật theo thế giới: `useRules('hon_su')` đổi bảng cảnh giới, tốc độ đi, trần NPC. Mỗi trang một thế giới | `src/data/realms.ts` |
| Hộp tạo nhân vật có ô chọn thế giới (Tu Tiên Nội Hải / Hồn Sư); đổi thì tải lại trang ở thế giới kia (`?tao=1` mở lại hộp) | `src/ui/create.ts`, `src/main.ts` |
| Thức tỉnh 6 tuổi năm 1000: xuất thân (nông, thợ trấn, nhà hồn sư, chi thứ, đích hệ), võ hồn, tiên thiên, song sinh | `src/core/thuc_tinh.ts` |
| Hồn lực cấp 1–100, bế quan từng cấp, dừng ở bình cảnh; phàm nhân không tu được | `src/core/cultivation.ts` |
| Hồn thú theo vùng và niên hạn (chỉ loài đã kiểm chứng), săn, hồn hoàn rơi ra, hấp thu ngay hoặc tan, rủi ro vượt niên hạn | `src/core/hon_su.ts`, `src/core/battle.ts` |
| Thẻ Võ hồn, thẻ Tu luyện kiểu hồn sư, hộp hồn hoàn; tắt sách, chợ sách, đấu giá, tông môn, xin truyền ở thế giới hồn sư | `src/ui/hon_su.ts`, `src/main.ts` |
| Test: `tests/hon_su.test.ts` (8 test); 105 test tu tiên vẫn đạt | |

Số liệu ta đặt (đề xuất, đo lại bằng bot):

- **Xuất thân:** nông 45%, thợ trấn 25%, nhà hồn sư 15%, chi thứ 12%, đích hệ 3%.
- **Gia tộc:**
  - Bảy gia tộc: Đường, Ninh, Ngọc, Độc Cô, Đới, Chu, Thiên.
  - Chi thứ: 80% kế thừa võ hồn tộc, 10% biến dị (võ hồn cùng loại, từ Ưu tú), 10% võ hồn khác.
  - Đích hệ: 90/5/5, tiên thiên lấy mức cao nhất của phẩm, sinh ngay nơi tộc đóng.
- **Tiên thiên theo phẩm:**
  - Phế: 0 (20%), 1 (40%), 2 (40%). Khoảng 6% kiếp ra phàm nhân.
  - Các phẩm khác: ba mức đều nhau.
  - Cô Trúc cố định 0,5. Cấp thần 20.
- **Song sinh:** tiên thiên từ 8, 10%.
- **Võ hồn không rút ngẫu nhiên:**
  - Võ hồn của bảy gia tộc.
  - Bích Lân Xà Hoàng, Cửu Bảo Lưu Ly Tháp, Lam Ngân Hoàng, Nhu Cốt Thố, Tử Vong Chu Hoàng, Phệ Hồn Chu Hoàng, Mặc Ngọc Thần Trúc.
- **Thọ:** Phàm 70, Hồn Sĩ 80, Hồn Sư 85, Đại Hồn Sư 90, Hồn Tôn 100, Hồn Tông 110, Hồn Vương 120, Hồn Đế 135, Hồn Thánh 150, Hồn Đấu La 170, Phong Hào 200.
- **Sức hồn thú theo niên hạn:** 10 năm ≈ Hồn Sĩ, 100 ≈ Hồn Sư, 1.000 ≈ Hồn Tôn, 1 vạn ≈ giữa Hồn Vương và Hồn Đế, 10 vạn ≈ Phong Hào.
- **Niên hạn an toàn mỗi vòng:** 423, 764, 1.760, 5.000, 1,2 vạn, 2 vạn, 5 vạn, 10 vạn.
  - Vượt thì xác suất hỏng = 80% × phần vượt.
  - Hỏng thì một nửa là bạo thể chết, một nửa trọng thương và hồn hoàn tan.
- **Niên hạn theo vùng:**
  - Liệp Hồn 10–1.000; Tinh Đấu ngoài 10–2.000, giữa 1.000–2 vạn, lõi 1 vạn–10 vạn.
  - Lạc Nhật 100–2 vạn; Cực Bắc 1.000–10 vạn; Băng Hải 1 vạn–10 vạn; biển Hải Thần 100–10 vạn; Tà Ma 1.000–5 vạn.
  - Rừng núi thường theo độ hiểm, từ 10–50 tới 1.000–5.000.
- **Liệp Hồn Sâm Lâm là bãi săn có quân canh:** thua không chết.
- **"Tìm con dưới mức an toàn":** chỉ gặp một con vừa vòng kế, mất gấp ba thời gian.

### 0.2 Đợt H3 hồn kỹ (đã làm 2026-12-05)

| Việc | Ở đâu |
|---|---|
| Mỗi hồn hoàn cho một hồn kỹ: loại chiêu theo hướng, bậc theo vòng thứ mấy, sức theo niên hạn, hợp võ hồn mạnh thêm 15%. Vòng 7 là Võ Hồn Chân Thân (chiêu mới) | `src/core/hon_ky.ts`, `src/data/skills.ts` |
| Hồn kỹ mượn bộ máy 40 chiêu sẵn có; tên gọi theo vòng ("Đệ nhất hồn kỹ"…), lời tả sinh từ tác dụng thật | `hon_ky.ts` (`describe`) |
| NPC và kẻ địch người ở thế giới hồn sư có võ hồn, số vòng theo cảnh giới (Hồn Sư 1 vòng…), đánh bằng hồn kỹ | `battle.ts` (`npcFoe`, `humanFoes`) |
| Thẻ Võ hồn hiện từng hồn kỹ; hộp hấp thu báo trước hồn kỹ sẽ có; trận gọi đúng tên hồn kỹ, "hồn lực" thay "linh lực" | `src/ui/hon_su.ts`, `src/ui/battle.ts` |

Số liệu:
- **Sức theo màu:** trắng 0,65, vàng 0,75, tím 0,85, đen 1, đỏ 1,25; trong một màu, niên hạn càng cao thêm tới 10%.
- **Hồn thú:** dày thêm 7% mỗi cảnh giới từ Đại Hồn Sư (`hsBeastK`), vì hồn sư cao có nhiều hồn kỹ. Đã bỏ hệ số tạm 15% của đợt trước.
- **Thắng trên 40 trận** (người chơi đủ vòng theo cảnh giới):

  | Trận | Cấp 15 | Cấp 35 | Cấp 65 | Cấp 85 |
  |---|---|---|---|---|
  | Một hồn thú ngang sức | 68% | 83% | 78% | 90% |
  | Giữ thành (hai con) | 68% | 80% | 70% | 98% |
  | Con đầu đàn (rất khó) | | 28% | 20% | |

Bổ sung cùng ngày (user yêu cầu):
- **Song sinh có dãy hồn hoàn thứ hai** (`hs.rings2`):
  - Hấp thu lúc nào cũng được, không cần bình cảnh, nhưng không vượt số vòng của dãy chính.
  - Không cho cấp, chỉ cho thêm hồn kỹ.
  - Hộp hồn hoàn có hai nút "Hấp thu vào <võ hồn>".
  - Chân thân của dãy hai là chiêu `vo_hon_chan_than_2`.
- **Tên hồn kỹ riêng theo võ hồn:**
  - Ghép hai chữ đầu tên võ hồn với tên tác dụng của chiêu, ví dụ "Bích Lân Triền Nhiễu", "Hạo Thiên Chấn Địa". Bảng tên tác dụng là `ACT` trong `hon_ky.ts`.
  - Vòng 7 là "<tên võ hồn> Chân Thân".
  - Vẫn ghi kèm thứ tự (Đệ nhất hồn kỹ…).
- **Bỏ hệ ngũ hành ở thế giới hồn sư:** người chơi, NPC, hồn thú không mang hệ, nên không có khắc chế. Thẻ chiêu, ô "Hệ đậm" của nơi chốn ẩn hệ.
- **Cân bằng lại sau khi bỏ hệ:** hồn thú từ Hồn Sư trở lên dày thêm 6%, rồi 7% mỗi cảnh giới. Thắng một hồn thú ngang sức khoảng 78–95%, giữ thành 60–90%.
  - Con đầu đàn ở cấp 65 chỉ thắng 1/40 (đã có lựa chọn an toàn đi kèm). User quyết giữ nguyên.

### 0.3 Đồng đội và định vị (2026-12-05)

User sửa: thú triều là mọi hồn sư trong thành cùng đánh hồn thú, không phải một người đánh cả đàn. Chỗ đứng phải theo định vị hồn sư, không bắt phụ trợ làm tanker.

- **Trận có đồng đội (`allies` trong `startBattle`):**
  - Đồng đội do máy điều khiển, ra tay ngay sau người chơi, đánh kẻ địch yếu máu nhất.
  - Viết trong sự kiện bằng `banN +Tên_gọi`.
- **Định vị (`dinhVi`, `rowOf` trong `hon_ky.ts`):**
  - Lấy theo hướng chiếm nhiều nhất trong các hồn hoàn; chưa có vòng thì theo hướng hợp của võ hồn.
  - Hàng trước: cường công, phòng ngự, tự cường. Hàng giữa: mẫn công, khống chế, độc. Hàng sau: phụ trợ, trị liệu.
  - Người chơi cũng đứng theo định vị của mình. Thẻ Võ hồn hiện định vị.
- **Địch chọn mục tiêu theo hàng:** hàng trước còn đứng bị nhắm gấp 6 lần (hàng kế 2, hàng sau nữa 1). Hàng sau chỉ lộ ra khi hàng trên đã gục.
- **Trận một người giữ đúng dãy ngẫu nhiên cũ.**
- **Sân trận:** phe ta chia ba cột theo hàng, trong cùng hàng xếp so le.
- **Đông địch:**
  - Một mình thì mỗi kẻ địch yếu đi theo số địch như cũ.
  - Có đồng đội thì mỗi đồng đội gánh nửa kẻ địch, phần dôi ra mới tính yếu đi.
- **Thú triều, trận giữ thành:**
  - Ngươi cùng 3 hồn sư giữ thành đánh 4 hồn thú, độ khó 11. Thắng 83% ở cấp 15, 90% ở cấp 35, 58% ở cấp 65, 45% ở cấp 85.
  - Con đầu đàn vẫn là trận đơn ở cổng (các hồn sư khác đang ghìm bầy trên tường).
- **Hình riêng cho hồn thú:** đang mượn hình yêu thú cùng dáng.
- **Sự kiện hồn sư (2026-12-05):** 166 sự kiện ở `src/data/events_hon_su/lo1..lo5.ts`; lô 5 là chuỗi thú triều 4 bước (điềm báo → tràn tới → con đầu đàn → sau thú triều), user duyệt tiền đề.
  - TẠM tới H3: hồn thú trong trận sự kiện, chặn đường yếu đi 15% (`HS_TAM` trong battle.ts) vì người chơi hồn sư chưa có hồn kỹ; bỏ khi làm hồn kỹ.
  - Lô 1, lô 2: user duyệt tiền đề trước. Lô 3, lô 4: user duyệt cả bộ trên trang xem (mục Sự kiện hồn sư).
  - Huy chương Võ Hồn Điện trả 1 kim hồn tệ mỗi tháng; nhận chiêu mộ Võ Hồn Điện thì có bổng lộc 5 kim hồn tệ mỗi tháng (`passTime`).
  - Điều kiện "có tông môn" bỏ qua học viện và Võ Hồn Điện.
  - Các cờ để dành cho đợt sau ghi ở đầu từng file lô (vd `tru_vat` giữ tiên thảo, `de_tu_ngoai`, `hoc_vien_trung`).
- **Song sinh:** đã tách hai dãy hồn hoàn (mục 0.2).
- **Tiền, chợ, học viện:** H5.

### 0.4 Đợt H4 hồn cốt (đã làm 2026-12-05)

Mã ở `src/core/hon_cot.ts`, giao diện ở `src/ui/hon_su.ts` (`honCotHtml`, `namedBox`). Số liệu là đề xuất, đo lại được bằng bot.

- **Rơi hồn cốt khi hạ hồn thú** (săn, sự kiện; Liệp Hồn cũng tính):
  - Nghìn năm 3%, vạn năm 8%, 5 vạn năm 20%, từ 10 vạn năm chắc chắn.
  - User chốt: rơi theo niên hạn, không theo tên. Con thường từ 10 vạn năm cũng chắc chắn rơi; con có tên dưới 10 vạn (Thiên Quân Nghĩ Hoàng 9 vạn) chỉ 20%.
  - Hồn thú không tên từ 10 vạn năm: săn ở vùng sâu (loài sống tới 10 vạn năm, không bấm "săn vừa sức") thì 3% gặp một con 10 đến 20 vạn năm (`VAN_10_CHANCE` trong `hon_su.ts`).
  - Vị trí bốc ngẫu nhiên: 6 vị trí thường mỗi cái trọng số 16, ngoại phụ hồn cốt 4.
  - Rơi ra thì cất vào túi (`hs.cotTui`), chưa dung hợp ngay.
- **Bảy vị trí và chỉ số** (bậc t: nghìn năm 1, vạn năm 2, 10 vạn 3, trăm vạn 4):

  | Vị trí | Tăng |
  |---|---|
  | Đầu cốt | tinh thần lực +3t, hồn lực tối đa +2t, hồi hồn lực +0,2t mỗi hiệp |
  | Khu cán cốt | khí huyết, thủ ×(1 + 0,06t) |
  | Tả tí, Hữu tí cốt | công ×(1 + 0,05t) |
  | Tả thối, Hữu thối cốt | tốc độ ×(1 + 0,05t) |
  | Ngoại phụ hồn cốt | mọi chỉ số ×(1 + 0,04t), hồn lực +2t, tinh thần lực +t |

- **Hồn kỹ từ hồn cốt:** mỗi khối ban một hồn kỹ theo hướng của hồn thú; từ 10 vạn năm ban hai. Tên theo hồn thú (vd "Thái Thản Phá Thiên").
- **Dung hợp:** nghìn năm mất 1 tháng, vạn năm 3 tháng, 10 vạn năm 6 tháng. Vị trí đã có khối thì khối cũ vỡ thành bột.
- **Cơ duyên phàm nhân:** tiên thiên 0 dung hợp hồn cốt từ vạn năm thì hồn lực sinh ra, lên cấp 5 (từ 10 vạn năm thì cấp 10). Đây là đường cho Lam Ngân Thảo 0 cấp nhận hồn cốt A Ngân ở H6.
- **Hồn thú có tên (18 con của truyện):**
  - Săn ở đúng vùng thì mỗi lần có 5% gặp một con. Hiện hộp: lặng lẽ rút hoặc đánh.
  - Mỗi kiếp mỗi con chỉ gặp một lần: rút lui hay thua đều không gặp lại; hạ được thì nó chết hẳn trong kiếp này.
  - Thua là chết. Thắng được hồn hoàn; hồn cốt rơi theo niên hạn như con thường.
  - Con trên 10 vạn năm mạnh thêm theo (niên hạn / 10 vạn)^0,35.
  - Đo 20 trận, người chơi đủ vòng nhưng chưa có hồn cốt:

    | Hồn thú | Cấp 75 | Cấp 95 |
    |---|---|---|
    | Đại Minh 10 vạn | 0/20 | 19/20 |
    | Thiên Quân Nghĩ Hoàng 9 vạn | 0/20 | 20/20 |
    | Xích Vương 30 vạn | | 5/20 |
    | Tuyết Đế 69 vạn | | 0/20 |
    | Đế Thiên 88 vạn | | 0/20 |

- **Hồn lực từ hồn hoàn, hồn cốt** (user chốt): hấp thu hồn hoàn (cả dãy song sinh) và dung hợp hồn cốt đều tăng hồn lực, niên hạn càng cao càng nhiều. Mười năm 0,1 cấp, trăm năm 0,3, nghìn năm 0,8, vạn năm 2, 10 vạn 5, trăm vạn 10 (giữa các mốc nội suy theo log). Không vượt bình cảnh của cảnh giới đang ở (`honLucThem`, `themHonLuc`).
- **Tinh thần lực** (user chốt; mã ở `hon_cot.ts`):
  - Là chỉ số `than` có sẵn (thế giới hồn sư đã gọi là tinh thần lực), cộng thêm cảnh giới (1,5 mỗi cảnh giới) và hồn cốt (đầu cốt chủ yếu). Thẻ Võ hồn hiện đủ ba phần.
  - Trong trận: chiêu mê hoặc, hoảng sợ, phong ấn đọ tinh thần lực hai bên, mỗi điểm chênh ±5% tỉ lệ trúng (×0,4 tới ×1,6). Hồn thú có tinh thần lực theo niên hạn; hồn sư khác theo cảnh giới và hồn cốt. Thế giới tu tiên không đổi.
  - Sự kiện thử "tinh thần lực" cũng tính phần hồn cốt.
  - **Oán niệm khi hấp thu:** hồn thú từ vạn năm chết rồi còn oán niệm (vạn năm 17, 10 vạn 26, trăm vạn 35), xông vào thức hải người hấp thu. Ngang tinh thần lực thì 10% bị phản phệ, mỗi điểm thiếu thêm 5%. Phản phệ: hồn hoàn tan, thương thế 40, tinh thần lực gốc −1; thiếu từ 6 điểm thì một nửa số lần phản phệ là chết. Hộp hồn hoàn báo trước tỉ lệ.
  - **Hiến tế:** hồn hoàn có cờ `hienTe` (hồn thú tự nguyện) thì không có oán niệm. Chưa có nguồn nào sinh hồn hoàn hiến tế; để cho H6 (sự kiện truyện).
- **Ngoại phụ hồn cốt dạng cánh** (user chốt): ngoại phụ lấy từ hồn thú có cánh (loài chim, hoặc tên có chữ "Dực") thì bay được, cấp thấp cũng vậy: đi đường nhanh như Phong Hào, bỏ chạy trong trận +25%.
- **Hồn cốt của hồn sư khác** (user chốt): hồn sư NPC có hồn cốt theo cảnh giới (mỗi vị trí: Hồn Tông 2%, Hồn Đế 5%, Hồn Đấu La 12%, Phong Hào 25%; ngoại phụ hiếm gấp bốn), hồn cốt tăng sức và cho hồn kỹ như người chơi. Người thật thì hồn cốt cố định theo người. Hạ chết trong trận sinh tử thì thu hết hồn cốt người ấy mang.
- **Tách hồn cốt** (user chốt): tự tách hay bị cướp đều bị thương theo vị trí; tự tách nhẹ hơn; đầu cốt, khu cán cốt nặng nhất.

  | Vị trí | Tự tách | Bị cướp |
  |---|---|---|
  | Đầu cốt | 50 | 90 |
  | Khu cán cốt | 45 | 80 |
  | Tay, chân | 20 | 40 |
  | Ngoại phụ | 30 | 55 |

  - Tự tách: nút Tách trong thẻ Võ hồn, mất 1 tháng, khối về túi; thương thế mà chạm 100 thì không cho tách.
  - Bị cướp: hiệu ứng sự kiện `cuopcot` (mất khối niên hạn cao nhất); thương thế chạm 100 là chết.
  - Lô 6 (`src/data/events_hon_su/lo6.ts`, user duyệt tiền đề 2026-12-05): Bọn săn cốt chặn đường (đánh / nộp khối kém nhất `nopcot` / chạy / bay đi nếu có cánh), Hương lạ trong quán trọ (tinh thần lực hoặc căn cốt để tỉnh, không thì bị cướp), Lời hỏi mua (bán khối quý nhất `bancot` hoặc từ chối, 2–4 năm sau gia tướng chặn đường). Điều kiện sự kiện mới: `cot` (có hồn cốt), `canh` (bay được).
- **Mất hồn cốt** (tách, bị cướp) thì hồn lực không giảm, chỉ bị thương (user chốt).
- **Cướp hồn cốt của người còn sống** (user chốt có):
  - Thắng trận không sinh tử (luận bàn, trận sự kiện "tha") mà kẻ thua mang hồn cốt thì hiện hộp: cướp từng khối, hoặc bỏ đi. Làm việc khác là bỏ qua.
  - Người thật bị cướp: hảo cảm −80, khối ấy mất hẳn (`matCot` trong NpcState), đánh lại không còn.
  - Trận sinh tử thì kẻ thua chết, hồn cốt về tay ngươi hết (không hỏi).
- **Hồn hoàn từ 10 vạn năm cải tạo thân thể** (cân lại theo user 2026-12-05):
  - User chốt mốc: cấp 95 có ít nhất 3 vòng trên 10 vạn năm thì đủ sức đánh hồn thú khoảng 79 vạn năm; 9 vòng đều trên 10 vạn năm thì đánh được hồn thú trăm vạn năm (chưa có hồn đan).
  - Mỗi vòng từ 10 vạn năm (cả dãy song sinh) nặng 1 + log10(niên hạn / 10 vạn). Khí huyết, công, thủ nhân 1 + 0,3 × (tổng)^0,55 (`ringBody`; một vòng ×1,3, ba vòng 12–20 vạn ×1,6, chín vòng 11–40 vạn ×2,1). Hồn sư khác cũng tính.
  - (Đã bỏ hệ số "bậc trăm vạn năm ×1,3": hồn đan của hồn thú thay chỗ nó. Mốc "9 vòng đánh được 100 vạn năm chưa có hồn đan" hiểu là hồn thú chưa có hồn đan.)
  - Sửa lỗi: hồn kỹ từ hồn hoàn trăm vạn năm trước đây bị tính yếu lại như 10 vạn năm.
  - Đo 30 trận, cấp 95, chưa có hồn cốt:

    | Hồn hoàn | Xích Vương 30 vạn | Tuyết Đế 69 vạn | Tà Đế 78 vạn | Đế Thiên 88 vạn | Thâm Hải Ma Kình Vương 98 vạn | Thiên Mộng Băng Tàm 99 vạn |
    |---|---|---|---|---|---|---|
    | Thường (vòng 9 đúng 10 vạn) | 28/30 | 0/30 | 0/30 | 0/30 | 0/30 | 8/30* |
    | 3 vòng 12–20 vạn | 30/30 | 4/30 | 0/30 | 0/30 | 0/30 | 8/30* |
    | 9 vòng 11–40 vạn | 30/30 | 30/30 | 26/30 | 10/30 | 23/30 | 8/30* |

    Đo lại sau khi hồn thú từ 40 vạn năm có hồn đan (Tuyết Đế, Tà Đế, Thâm Hải 1 viên; Đế Thiên 2). Thêm: Hùng Quân 46 vạn (1 viên) thường 0/30, 3 vòng 17/30, 9 vòng 30/30; Ngân Long Vương (3 viên) 0/30 với mọi cấu hình.
    \* Thiên Mộng Băng Tàm phần lớn lẩn mất trước khi đánh; trận mở được thì gần như thắng.
    User chốt mốc (2026-12-05): cấp 95 có 3 vòng trên 10 vạn năm thì đủ sức đánh hồn thú 79 vạn năm chưa có hồn đan, và 40 vạn năm có 1 hồn đan; không đánh được con có 2 hồn đan. Đo (hai loài, 60 trận): 79 vạn không hồn đan 35/60, 40 vạn 1 hồn đan 35/60, 40 vạn 2 hồn đan 0/60 (79 vạn 1 hồn đan 1/60). Khớp, không chỉnh số. Test "mốc user chốt" trong tests/hon_su.test.ts giữ mốc này.
- **Hồn thú có tên, đính chính của user (2026-12-05):**
  - Đế Thiên có 2 hồn đan (×1,69), mạnh hơn cả Thâm Hải Ma Kình Vương và Thiên Mộng Băng Tàm.
  - Thiên Mộng Băng Tàm: tu vi cao, tinh thần lực mạnh (+20) nhưng không giỏi đánh (sức đánh ×0,45). Giỏi lẩn trốn, mô phỏng khí tức: định đánh thì 50% ± 1,5% mỗi điểm chênh tinh thần lực (15–85%) nó lẩn mất, coi như đã gặp trong kiếp này.
  - Lẩn mất thì còn gặp lại (user, 2026-12-05); chỉ rút lui hoặc hạ được mới hết gặp trong kiếp.
  - Hồn đan của hồn thú (user, 2026-12-05): Ngân Long Vương 3; hồn thú từ 40 vạn năm có 1–2. Đế Thiên 2; Claude xếp các con còn lại từ 40 vạn năm 1 viên (Tuyết Đế, Thiên Mộng Băng Tàm, Tà Đế, Bích Cơ, Vạn Yêu Vương, Hùng Quân, Thâm Hải Ma Kình Vương), chờ user sửa nếu con nào có 2.
  - Trường dữ liệu của hồn thú có tên: `honDan`, `chien`, `ttl`, `tron`.
- **Cấp 99 là cực hạn của người** (sửa lỗi cũ: trước đây tu được tới "cấp 100" và đòi vòng thứ 10). Phong Hào dừng ở cấp 99 (`topStage`), tối đa 9 hồn hoàn (`MAX_RINGS`). NPC cũng dừng ở 99. Cấp 100 là Thần.
- **Hồn đan** (user chốt 2026-12-05; mã ở `src/core/hon_dan.ts`):
  - Ngưng tụ ở cấp 99 (đầy), có thể thất bại; tối đa 3 viên. Mỗi viên thân thể ×1,3 (user đồng ý).
  - Có hồn đan thì hồi phục nhanh thêm 50% (user, 2026-12-05), không cộng dồn theo số viên: thương thế tự lành và tĩnh dưỡng nhanh hơn, hồn lực hồi trong trận nhanh hơn (`hoiK` trong cultivation.ts). Hồn thú có hồn đan cũng hồi hồn lực trong trận nhanh thêm 50%.
  - User đồng ý (2026-12-05): mỗi lần bế quan 1 năm; tỉ lệ gốc 50% / 30% / 15% cho viên 1/2/3, cộng 1% mỗi điểm tinh thần lực trên 30 và mỗi điểm ngộ tính trên 10 (5–85%); hỏng thì thương thế +40, hồn lực tụt về đầu cấp 98; thương thế từ 50 không được thử.
  - Phi thăng: 1 hồn đan Thần vị cấp 3, 2 hồn đan cấp 2, 3 hồn đan cấp 1. Giao diện hiện sẵn Thần vị sẽ được.
- **Thần giới** (user nêu 2026-12-05, CHƯA LÀM): phi thăng lên Thần giới, còn phải tranh đoạt chức vị Thần Vương. Là phần riêng, không gộp vào luân hồi (H7). Xem đợt H8 ở mục 5.
- **Chưa làm:** hồn cốt A Ngân ở thác nước, hồn cốt của nhân vật truyện (H6); mua bán hồn cốt (H5); thương thế của NPC bị cướp hồn cốt (NPC chưa có chỉ số thương thế); hồn đan của NPC; phi thăng, Thần giới (H8).

---

## 1. Tiền đề: một game, hai thế giới

- Màn "Bắt đầu kiếp mới" có thêm ô chọn thế giới. Mỗi thế giới có bộ luật riêng nhưng chạy chung một bộ máy:
  - thời gian tính bằng năm;
  - bản đồ có đường đi từng chặng, sương mù;
  - NPC tự sống, tự tu, tự chết;
  - tông môn, việc ở nơi chốn, trận đánh theo lượt.
- Phần riêng của từng thế giới:

| | Tu Tiên (đang có) | Hồn Sư (mới) |
|---|---|---|
| Bản đồ | Nội Hải: 6 nước trên 2 lục địa | Đấu La Đại Lục + Nhật Nguyệt Đại Lục + Hải Thần Đảo |
| Bẩm sinh | Linh căn, thể chất | Võ hồn (phẩm, loại, hướng hợp), tiên thiên hồn lực, song sinh |
| Cảnh giới | 22 cảnh giới, nhiều giới | Hồn lực cấp 1–100: Hồn Sĩ … Phong Hào Đấu La, rồi Thần |
| Lên bậc | Tu vi + xung kích; sách đặt lên lưới kinh mạch | Tu hồn lực; mỗi 10 cấp là bình cảnh, phải hấp thu hồn hoàn |
| Chiêu | Từ sách công pháp | Hồn kỹ: mỗi hồn hoàn một kỹ, theo hướng của hồn hoàn |
| Đồ quý | Sách, pháp khí, đan | Hồn hoàn (không cất được), hồn cốt (7 vị trí), hồn đạo khí |
| Tiền | Linh thạch | Kim hồn tệ (đề xuất) |
| Truyện | Thế giới mở, không cốt truyện chính | Tuyến Đấu La 1 (năm 1000 = Đường Tam 6 tuổi), nhân vật sống |

- **Luân hồi:** chết thì về trạm giữa hai kiếp, đổi điểm lấy lợi thế, rồi chọn thế giới cho kiếp sau. Hai thế giới chung hay tách quỹ điểm là câu hỏi 6.3.

---

## 2. Bản đồ hồn sư (đã làm)

Lưới 360 × 200 ô, cùng thước với bản đồ tu tiên (1 ô = 50 dặm). Đất chiếm 56%.

### 2.1 Vùng

| # | Vùng | Diện tích (ô) | Ghi chú |
|---|---|---|---|
| 0 | Thiên Đấu Đế Quốc | 8.712 | Bắc Đấu La Đại Lục, kinh đô Thiên Đấu Thành |
| 1 | Tinh La Đế Quốc | 10.477 | Nam Đấu La Đại Lục, kinh đô Tinh La Thành |
| 2 | Võ Hồn Điện | 2.156 | Lãnh địa quanh Võ Hồn Thành, phía tây, giữa hai đế quốc |
| 3 | Nhật Nguyệt Đế Quốc | 5.562 | Giữa Nhật Nguyệt Đại Lục, kinh đô Minh Đô |
| 4 | Thiên Hồn Đế Quốc | 5.411 | Bắc Nhật Nguyệt Đại Lục |
| 5 | Đấu Linh Đế Quốc | 4.266 | Nam Nhật Nguyệt Đại Lục |
| 6 | Tinh Đấu Đại Sâm Lâm | 2.129 | Rừng lớn làm ranh giới Thiên Đấu và Tinh La; không người ở |
| 7 | Cực Bắc Chi Địa | 1.765 | Đất tuyết cực bắc Đấu La Đại Lục; không người ở |
| 8 | Hải Thần Đảo | 151 | Đảo giữa biển, có bến thuyền từ cả hai lục địa |
| 9 | Tà Ma Sâm Lâm | 325 | Rừng phía tây Nhật Nguyệt Đại Lục, nơi ở của Tà Đế (user chốt 2026-12-04); không người ở |

Băng Hải (user chốt 2026-12-04): biển phía bắc Cực Bắc, có một đảo băng tên Băng Hải (thuộc vùng Cực Bắc), nơi ở của Nhân Ngư.

### 2.2 Địa danh định sẵn

Tên lấy từ mod Đấu La (user đã duyệt ở mod), trừ dòng ghi CHỜ DUYỆT.

| Loại | Địa danh |
|---|---|
| Kinh đô | Thiên Đấu Thành, Tinh La Thành, Võ Hồn Thành, Minh Đô, Thiên Hồn Thành (**CHỜ DUYỆT**), Đấu Linh Thành (**CHỜ DUYỆT**) |
| Học viện | Thiên Đấu Hoàng Gia, Lam Bá, Thần Phong, Sí Hỏa, Thiên Thủy, Lôi Đình (quanh Thiên Đấu Thành); Sử Lai Khắc (Tác Thác Thành); Nặc Đinh Sơ Cấp Hồn Sư (Nặc Đinh Thành); Tinh La Hoàng Gia; Nhật Nguyệt Hoàng Gia Hồn Đạo Sư |
| Tông môn | Võ Hồn Điện, Hạo Thiên Tông (dãy núi tây bắc), Thất Bảo Lưu Ly Tông, Lam Điện Bá Vương Long Tông |
| Gia tộc | Hoàng tộc Tuyết thị, Độc Cô gia (Thiên Đấu Thành); Hoàng tộc Đới thị, Chu gia (Tinh La Thành); Lực / Phá / Ngự / Mẫn chi nhất tộc |
| Thành, thôn | Nặc Đinh Thành, Thánh Hồn Thôn (nơi khởi đầu mặc định), Tác Thác Thành, Canh Tân Thành |
| Ải | Gia Lăng Quan (giữa Thiên Đấu Thành và Võ Hồn Thành) |
| Rừng | Tinh Đấu Đại Sâm Lâm (vòng ngoài, vòng giữa, vùng lõi), Lạc Nhật Sâm Lâm, Lam Ngân Sâm Lâm (giữa Tinh Đấu và Lạc Nhật), Liệp Hồn Sâm Lâm (sát Nặc Đinh) |
| Nơi đặc biệt | Băng Hỏa Lưỡng Nghi Nhãn (trong Lạc Nhật), Sát Lục Chi Đô (núi tây bắc), Cực Bắc Chi Địa (vòng ngoài, vùng lõi) |
| Cần tên | Thác nước gần Thánh Hồn Thôn: tạm "Thác nước Thánh Hồn" (**CHỜ DUYỆT**); nơi trên Hải Thần Đảo: tạm "Hải Thần Điện" (**CHỜ DUYỆT**) |

### 2.3 Phần máy sinh

- Có 1.332 địa điểm, 121 thế lực (63 tông và học viện, 58 gia tộc), 2.441 đường (38 tuyến thuyền, 540 đoạn hiểm).
- Thành, trấn, thôn, núi, cốc, động, sào huyệt hồn thú… do máy ghép tên hai chữ. Đây là tên tạm, **CHỜ DUYỆT theo lô**. Chợ tạm gọi "… Hồn Sư Thị", hoang mạc tạm gọi "… Hoang Nguyên".
- Độ hiểm tăng dần vào lõi rừng lớn và vùng tuyết. Vùng lõi Tinh Đấu, lõi Cực Bắc, Sát Lục Chi Đô đặt mức cao nhất. Liệp Hồn Sâm Lâm để mức thấp, hợp cho hồn hoàn đầu tiên.
- Tuyến biển: 4 tuyến nối hai lục địa, mỗi lục địa có 1 bến tới Hải Thần Đảo.
- Nơi khởi đầu: Thánh Hồn Thôn mặc định, kèm 74 thôn yên ổn khác. Chọn nơi sinh cụ thể theo luật của mod (cần mở khóa).

---

## 3. Luật hồn sư (đề xuất, chưa làm)

Lấy từ mod Đấu La 1.8.2 (đã chạy được trong Vạn Kiếp Tu Tiên) và các quyết định user đã chốt (`mod/dau_la/TONG_HOP.md`). Viết lại bằng mã riêng của FairyRoad, không chép mã game kia.

### 3.1 Vòng chơi cốt lõi
Ra ngoài săn hồn thú và trải đời, rồi về tu luyện. Tới bình cảnh (cấp 10, 20, … 90) thì hồn lực không lên nữa, phải đi săn đúng niên hạn để lấy hồn hoàn, rồi lại tu tiếp. Vòng này khớp nhịp "ra ngoài → bế quan → chạm ải → lại ra ngoài" trong `KE_HOACH.md` của thế giới tu tiên, chỉ thay "sách" bằng "hồn hoàn".

### 3.2 Thức tỉnh (6 tuổi)
- Võ hồn có **phẩm**: Phế, Phổ thông, Ưu tú, Cực phẩm, Đỉnh cấp, Đỉnh cấp · Cấp thần.
- Võ hồn có **loại**: khí, thú, bản thể, thực vật.
- Mỗi võ hồn có **hướng hợp** (cường công, mẫn công, khống chế, độc, phòng ngự, tự cường, phụ trợ, trị liệu), cho +15%.
- **Tiên thiên hồn lực** theo phẩm: Phế 0–2, Phổ thông 2–4, Ưu tú 4–6, Cực phẩm 6–8, Đỉnh cấp 8–10. Cấp thần được 20 cấp, vào thẳng Hồn Sư cấp 20 nhưng phải hấp thu bù vòng 1, vòng 2. Hồn lực 0 là phàm nhân.
- **Song sinh võ hồn:** tiên thiên ít nhất 8, có hai dãy hồn hoàn.
- **Truyền thừa gia tộc** (Đường, Ninh, Ngọc, Độc Cô, Đới, Chu, Thiên): 80% kế thừa võ hồn tộc, 10% biến dị, 10% võ hồn khác.
- Danh sách võ hồn: theo `mod/dau_la/DANH_SACH_VO_HON.md`. Mod có 548 võ hồn, nhưng 454 là sinh từ yêu thú và linh dược của game kia. FairyRoad phải tự lập bảng võ hồn từ hồn thú của mình (câu 6.5).

### 3.3 Cảnh giới và nhịp
- Phàm Nhân, Hồn Sĩ, Hồn Sư, Đại Hồn Sư, Hồn Tôn, Hồn Tông, Hồn Vương, Hồn Đế, Hồn Thánh, Hồn Đấu La, Phong Hào Đấu La, rồi Thần, Thần Vương.
- Nhịp theo "Nhịp Đấu La" của mod. Tính bằng năm bế quan ở tốc độ 1: Hồn Sĩ 0,5 · Hồn Sư 0,8 · Đại Hồn Sư 1,2 · Hồn Tôn 1,6 · Hồn Tông 2 · Hồn Vương 2,4 · Hồn Đế 2,8 · Hồn Thánh 3,2 · Hồn Đấu La 4 · Phong Hào 4,8. Tổng khoảng 23 năm tới cấp 100.
- Tốc độ tu theo tiên thiên hồn lực: mỗi cấp trên 5 thêm 5%, 10 cấp thêm 25%, cấp thần thêm 50%. Song sinh thêm 10%.
- Thiên phú cao nhất phải thành thần nhanh hơn Đường Tam trong truyện (19 năm).
- Đi đường nhanh hơn thế giới tu tiên; số đo lại bằng bot.

### 3.4 Hồn thú, hồn hoàn, hồn cốt
- Hồn thú có **niên hạn**: 10, 100, 1.000, 1 vạn, 10 vạn năm; màu vòng trắng, vàng, tím, đen, đỏ. Niên hạn theo vùng: rìa rừng thấp, lõi cao.
- Thắng thì rơi **hồn hoàn**: hấp thu ngay sau trận, không thì tan; không cất, không mua bán. Niên hạn tối đa mỗi vòng có trần, vượt thì có rủi ro.
- **Hồn kỹ** theo hướng của hồn hoàn. Phối hồn hoàn để định đường phát triển. Vòng 7 là Võ Hồn Chân Thân.
- **Hồn cốt** rơi theo tỉ lệ (thú nghìn năm trở lên; từ 10 vạn năm thì chắc chắn). Dung hợp vào 7 vị trí (ngoại phụ hiếm), mỗi khối ban hồn kỹ. Từ 10 vạn năm thì ban hai kỹ.
- Hồn thú lớn của truyện gặp đúng nơi, mỗi kiếp một lần mỗi con:
  - Cực Bắc: Tuyết Đế, Băng Đế, Thái Thản Tuyết Ma Vương, Thiên Mộng Băng Tàm.
  - Tà Ma Sâm Lâm (Nhật Nguyệt Đại Lục): Tà Đế.
  - Tinh Đấu: Đế Thiên, Bích Cơ, Vạn Yêu Vương, Hùng Quân, Xích Vương, Tử Cơ, Ngân Long Vương, Đại Minh, Nhị Minh.
  - Biển Hải Thần: Thâm Hải Ma Kình Vương, Tiểu Bạch, Tà Hổ.
- **Hồn thú hóa hình:** như mục 2 của TONG_HOP.md (A Ngân, Tiểu Vũ), và người chơi được đầu thai làm hồn thú hóa hình.

### 3.5 Trận đánh
Giữ khung trận theo lượt của FairyRoad (`battle.ts`). Thay chiêu từ sách bằng hồn kỹ từ hồn hoàn và hồn cốt: tốn hồn lực, có hồi chiêu. Đòn thường là võ hồn. Uy áp chênh cảnh giới giữ như thế giới tu tiên.

### 3.6 Thế giới sống và tuyến truyện
- NPC tự sống như thế giới tu tiên.
- Thêm **nhân vật sống** của Đấu La 1 (83 người) và **bảng mốc** năm 994–1019.
- Biến cố chính trị đổi cả bản đồ: Lam Điện tông thành phế tích từ 1015, Võ Hồn Đế Quốc trong các năm 1016–1019.
- Nhân vật chính chết thì vai chuyển cho người thay. Người chơi đúng chỗ, đủ điều kiện thì nhận vai.
- Bảng mốc và bảng nhân vật vẫn **tạm để đó**, chờ user duyệt (TONG_HOP.md mục 3, 4).
- **Thiên Cơ Các** (tổ chức tình báo, có ở cả hai thế giới, hỏi được mọi thứ, tin luôn đúng): thiết kế ở `docs/THIEN_CO_CAC.md`.

---

## 4. Cách làm trong mã (đề xuất)

- `WorldDef` thêm trường `rules: 'tu_tien' | 'hon_su'`. Bộ máy chung đọc trường này để chọn bộ dữ liệu (cảnh giới, bẩm sinh, nguồn chiêu, sự kiện, hồn thú).
- Tách dữ liệu riêng sang `src/data/hon_su/` (võ hồn, cảnh giới, hồn thú, sự kiện), không trộn vào dữ liệu tu tiên.
- Bản lưu tách theo thế giới (đã làm bằng tiền tố khóa). Kiếp đang chơi ở thế giới nào thì mở thế giới đó.
- Màn tạo nhân vật: chọn thế giới trước, rồi tên và giới tính. Thế giới hồn sư có thêm lễ thức tỉnh lúc 6 tuổi.
- Kiểm thử: bot chơi từ 6 tuổi tới Phong Hào để đo nhịp, như bot của thế giới tu tiên.

## 5. Thứ tự làm (đề xuất, mỗi đợt chơi được ngay)

| Đợt | Nội dung |
|---|---|
| H1 (đã làm) | Chọn thế giới ở màn tạo nhân vật; thức tỉnh võ hồn, tiên thiên hồn lực; cảnh giới hồn sư, tu hồn lực, bình cảnh; săn hồn thú, hấp thu hồn hoàn (gộp phần tối thiểu của H2) |
| H2 | Hồn thú theo vùng và niên hạn; săn, hồn hoàn, hấp thu, rủi ro vượt niên hạn |
| H3 (đã làm) | Hồn kỹ trong trận theo hướng hồn hoàn; Võ Hồn Chân Thân |
| H4 (đã làm) | Hồn cốt, 7 vị trí; hồn thú lớn của truyện; tinh thần lực, oán niệm; hồn đan ở cấp 99 |
| H5 | Học viện, tông môn hồn sư; tiền, chợ, đấu hồn trường |
| H6 | Nhân vật sống, bảng mốc Đấu La 1, nhận vai, hóa hình (sau khi user duyệt bảng) |
| H7 | Luân hồi hai thế giới, trạm giữa hai kiếp chọn thế giới |
| H8 | Phi thăng lên Thần giới (Thần vị theo số hồn đan), tranh đoạt chức vị Thần Vương; không gộp vào luân hồi |
| TC1–TC4 | Thiên Cơ Các cho cả hai thế giới (`docs/THIEN_CO_CAC.md`) |

Kế hoạch dở của thế giới tu tiên (đợt 2–9 trong `E:\Tools\rea\work\tienlo2\KE_HOACH.md`) vẫn còn đó. Câu 6.1 hỏi làm cái nào trước.

## 6. Cần user quyết

**User trả lời 2026-12-04:**
1. Làm thế giới hồn sư trước (H1…), tạm dừng đợt 2 tu tiên.
2. Duyệt hết tên ở mục 2.2: Thiên Hồn Thành, Đấu Linh Thành, Thác nước Thánh Hồn, Hải Thần Điện, đuôi "Hồn Sư Thị", "Hoang Nguyên".
3. Luân hồi: **chung một quỹ điểm** cho hai thế giới.
4. Vị trí Võ Hồn Điện, Sát Lục Chi Đô, Hạo Thiên Tông: được.
5. Lập file võ hồn và hồn thú để duyệt: `docs/VO_HON_HON_THU.md` (dữ liệu ở `src/data/hon_su/`).
6. Công khai được (chỉ user chơi trên điện thoại).

Câu hỏi gốc giữ lại để tra:

1. **Thứ tự:** làm thế giới hồn sư (H1…) trước, hay làm tiếp đợt 2 của thế giới tu tiên trước, hay xen kẽ?
2. **Tên CHỜ DUYỆT ở mục 2.2:**
   - Thiên Hồn Thành, Đấu Linh Thành;
   - "Thác nước Thánh Hồn";
   - "Hải Thần Điện";
   - đuôi "Hồn Sư Thị" cho chợ, "Hoang Nguyên" cho hoang mạc.

   Tên máy sinh duyệt theo lô sau.
3. **Luân hồi:** hai thế giới chung một quỹ điểm luân hồi, hay mỗi thế giới một quỹ riêng?
4. **Vị trí:** Võ Hồn Điện làm lãnh địa riêng phía tây (mục 2.1), Sát Lục Chi Đô và Hạo Thiên Tông ở núi tây bắc: có đúng ý user không?
5. **Võ hồn:** FairyRoad chưa có bảng hồn thú và linh dược đủ lớn như game kia. Lập bảng võ hồn mới (khoảng 150–250 loài, tên chờ duyệt theo lô), hay chỉ dùng 94 võ hồn đặt sẵn của mod trước?
6. **Kho công khai:** FairyRoad đang công khai trên GitHub và có link chơi trên gh-pages. Tên người và đất của Đấu La là của tác giả truyện. Giữ thế giới hồn sư trong repo công khai, hay chỉ chơi local (không đăng lên gh-pages)?
