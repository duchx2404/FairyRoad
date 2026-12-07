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

### 0.5 Đợt H5: tiền, chợ, đấu hồn trường, học viện, tông môn (thiết kế 2026-12-06)

Khung luật theo game tham khảo (`E:\Tools\rea\work\tienlo2\CO_CHE.md` mục 7 tông môn, mục 10 kinh tế), nội dung theo Đấu La. Chia bốn đợt con, mỗi đợt chơi được ngay: **H5a** tiền và chợ, **H5b** đấu hồn trường, **H5c** học viện và Đại tái, **H5d** tông môn hồn sư, chức Võ Hồn Điện, đấu giá và hắc thị.

User chốt (2026-12-06):
- **Tiền ba đơn vị:** kim, ngân, đồng hồn tệ.
- **Chợ có thêm ám khí và vũ khí thường** (loại dùng trong quân đội), ngoài thuốc, vật liệu hồn thú, hồn đạo khí.
- **Hồn cốt chỉ bán ở đấu giá và hắc thị**, tiệm thường không thu. Hồn hoàn vẫn không mua bán được.
- **Thượng tam tông** (Hạo Thiên, Thất Bảo Lưu Ly, Lam Điện) chỉ nhận người trong tộc, cộng đường khách khanh cho người ngoài đủ mạnh hoặc đủ thiên tài.
- **Học viện cao cấp:** người vào top 7 của học viện thì 7 người tự động thành chiến đội dự Đại tái tinh anh hồn sư toàn đại lục.
- **Thầy dẫn săn:** đang học ở học viện thì nhờ thầy đưa đi săn đúng hồn hoàn mình muốn, không vượt quá sức thầy.

Đề xuất của ta đã trình, user không phản đối:
- Bán cho tiệm 60% giá, giá trôi ±20% theo năm, tiệm có tồn kho.
- Đấu hồn trường 1–1 cùng tầm cấp, thua không chết, bậc huy chương theo số trận thắng, được tự cược trận mình; 2–2 để khi có đồng đội lâu dài.
- Học viện ba bậc (sơ, trung, cao), học thì tu nhanh hơn, có học bổng. (Hạn vắng đã bỏ: user chốt 2026-12-06 không trục xuất khi vắng, cả học viện lẫn tông môn.)
- Tông thường dùng lại khung tông tu tiên (bậc, cống hiến tách công tích, việc, bổng lộc, đại bỉ, rời tông), cống hiến đổi tiên thảo, hồn đạo khí, tin bãi săn, trưởng lão hộ săn.
- H5a đã duyệt (2026-12-06): 1 kim = 10 ngân = 100 đồng; hàng như bảng đã trình (Kim Sang Dược, Hồi Lực Tán, Giải Độc Tán, Thanh Tâm Lộ; vật liệu hồn thú theo niên hạn; Phi Đao, Tụ Tiễn, Độc Châm; Đao, Thương, Kiếm, Cung, Giáp Da, Giáp Sắt; Trữ Vật, Hộ Thân, Hồn Đạo Xạ Tuyến, Phi Hành hồn đạo khí) **thêm Hồn Đạo Pháo** (user): mỗi trận một phát trúng cả đội địch, chỉ bán ở Nhật Nguyệt, 300 kim. Trang bị: 1 vũ khí, 1 giáp, 2 hồn đạo khí; vũ khí, giáp thường nhạt dần từ Hồn Tôn.

**H5a chợ (đã làm 2026-12-06):** tiền `src/core/tien.ts` (lưu bằng kim, lẻ tới đồng; hiện "3 kim 2 ngân 5 đồng"); hàng `src/data/hon_su/hang.ts` (chung bảng ITEMS, cờ `hs`); tiệm và trang bị `src/core/cho.ts`, giao diện `src/ui/cho.ts` và tab Hành trang; test `tests/cho.test.ts`.

| Việc | Luật (đề xuất, đo lại bằng bot) |
|---|---|
| Tiệm | Thuốc: trấn, thành, kinh đô, Hồn Sư Thị. Binh khí: thành, kinh đô, cửa ải, Hồn Sư Thị. Hồn đạo khí: Nhật Nguyệt và thành trấn cảng (tên có chữ "Hải"). Hắc thị để H5d (Độc Châm chỉ bán ở đó) |
| Giá, tồn | Giá năm nay của mỗi nơi trôi ±20% quanh giá gốc; tồn mỗi năm: thuốc hạ 10 / trung 5 / thượng 2 / cực 1, vũ khí và giáp 3, ám khí 20, hồn đạo khí 2. Trấn bán thuốc tới trung phẩm, thành và ải tới thượng phẩm, kinh đô và Hồn Sư Thị tới cực phẩm. Bán lại 60% giá gốc |
| Thuốc | Bốn phẩm; dược lực đủ tới Đại Hồn Sư / Hồn Tông / Hồn Đế / mọi cảnh giới, thiếu mỗi phẩm còn 3 phần 10 |
| Trang bị | Đeo ở tab Hành trang; món đang đeo không bán được. Vũ khí, giáp, ám khí nhạt dần: đủ tới Đại Hồn Sư, Hồn Tôn ×0,5, Hồn Tông ×0,25, từ Hồn Vương ×0,05. Hồn đạo khí không nhạt |
| Trong trận | Hộ Thân tự dựng khiên đầu trận; Xạ Tuyến, Pháo bắn một phát mỗi trận (nằm trong ô vật dùng, không mất vật); Phi Đao, Độc Châm ném mất một chiếc; Tụ Tiễn tự bắn vào kẻ mạnh nhất đầu mỗi trận sinh tử. Hồi Lực Tán hồi hồn lực, Giải Độc Tán gỡ độc |
| Vật liệu | Hạ hồn thú nào cũng rơi một món (da, nanh vuốt, xương) theo bậc niên hạn |
| Phi Hành | Đi đường nhanh hơn 30% |

Còn thiếu: hình icon riêng cho hàng hồn sư (đang mượn icon đan dược); máy tự đánh chưa biết dùng thuốc, ám khí hồn sư.

**H5b đấu hồn trường (đã làm 2026-12-06, `src/core/dau_hon.ts`, giao diện `src/ui/dau_hon.ts`, test `tests/dau_hon.test.ts`):**

| Việc | Luật (đề xuất, đo lại bằng bot) |
|---|---|
| Nơi | Mọi thành và kinh đô (như các sự kiện đã viết) |
| Đăng ký | Hồn sư có hồn lực; biệt hiệu 2–20 chữ; nhận huy chương Thiết. Sự kiện cũ về đấu hồn trường vẫn chạy riêng |
| Lên đài | Một trận mất 1 tháng; một đối thủ hồn sư cấp ±3; không mất mạng, không bỏ chạy; thương thế từ 60 thì không cho lên |
| Huy chương | Theo số trận thắng: Thiết 0, Đồng 10, Ngân 30, Kim 70, Tử Kim 150, Kim Cương 300 |
| Sức đối thủ | User chốt 2026-12-06: hồn kỹ của mọi hồn sư do máy tạo phát huy 100% (trước 75%); hồn hoàn của họ vẫn ngẫu nhiên hướng (70% hợp võ hồn) và niên hạn (0,5–1,2 lần mức chuẩn mỗi vòng); KHÔNG nhân chỉ số đối thủ nữa (bỏ ×0,95–1,2 theo huy chương, +5% mỗi đại cảnh giới). Đối thủ là hồn sư thường (×1) cùng tầm cấp ±3 |
| Tỉ lệ thắng đo được | (40 trận mỗi ô, sau thay đổi trên) đấu đơn: cấp 15 khoảng 68–75%, cấp 35 khoảng 83–88%, cấp 65 khoảng 93–100%; bậc huy chương không đổi độ khó. Đối thủ cùng cấp 65 có khí huyết, công, thủ cao hơn người chơi khoảng 30%, số chiêu và sức chiêu ngang nhau; người chơi vẫn thắng vì máy tự đánh của người chơi chọn chiêu tốt nhất và thấy trước đòn địch, còn địch chọn chiêu ngẫu nhiên có trọng số (`pickSkill`) |
| Thưởng | Mỗi trận thắng 0,5 / 1 / 2 / 4 / 8 / 15 kim theo bậc, nhân (1 + 0,25 × số đại cảnh giới trên Hồn Sĩ) |
| Tự cược | Tối đa 5 / 10 / 25 / 60 / 150 / 400 kim theo bậc; thắng ăn 9 phần 10 tiền cược, thua mất cả, hoà trả lại |

| Đấu đôi | Chọn một người trong chiến đội đánh cùng; hai đối thủ (một ngang tầm người chơi, một ngang tầm đồng đội); thắng thưởng gấp rưỡi; tính chung số trận thắng và huy chương với đấu đơn |

| Đấu đội | User thêm 2026-12-06. Cả chiến đội lên đài, từ 3 người kể cả người chơi; đối thủ đông bằng đội ta, mỗi người ngang tầm (±3 cấp) một thành viên, sức thường ×1; đồng đội cũng ×1. Thắng thưởng nửa phần mỗi người trong đội (5 người ×2,5, 7 người ×3,5). Đo 40 trận (5 người): khoảng 85% |
| Điểm đấu hồn | Thắng 10 × (bậc + 1) × hệ số (đơn 1, đôi 1,5, đội 2, khiêu chiến 3); thua trừ 5, không dưới 0. Điểm cộng vào tổng (bảng đại lục) và vào thành đang đứng (bảng thành ấy) |
| Bảng xếp hạng | User thêm 2026-12-06. Mỗi thành 8 đấu hồn sư hàng đầu (cấp 10–60), kinh đô 12 người (cấp 20–85), sinh theo seed, đổi mỗi năm; người chơi chen vào bảng thành theo điểm kiếm ở thành đó. Bảng toàn đại lục gộp ba người đầu mỗi thành và người chơi theo tổng điểm |
| Khiêu chiến | Chỉ người xếp trên mình ở bảng thành đang đứng; đối thủ đúng tên, đúng cấp người ấy; được tự cược; thắng điểm gấp ba |
| Thưởng bảng | Đầu mỗi năm: hạng 1 / 2 / 3 toàn đại lục được 100 / 50 / 25 kim; đứng đầu thành nào được 10 kim mỗi thành |

Chưa làm: huy chương riêng cho đấu đôi, đấu đội (giờ tính chung với đấu đơn).

**H5d tông môn, Võ Hồn Điện, đấu giá, hắc thị (đã làm 2026-12-06; `src/core/tong_hs.ts`, `src/ui/tong_hs.ts`, phần hồn cốt và hắc thị trong `src/core/cho.ts`, đấu giá hồn sư trong `src/core/market.ts`; test `tests/tong_hs.test.ts`):**

| Việc | Luật (đề xuất, đo lại bằng bot) |
|---|---|
| Tông nào | Tông thường (tông nhỏ, tông vừa trên bản đồ); thượng tam tông (Hạo Thiên, Thất Bảo Lưu Ly, Lam Điện); Võ Hồn Điện (phân điện ở mọi thành và kinh đô). Học viện tính riêng; Hải Thần Điện để H6. Mỗi người ở một tông |
| Vào tông thường | Từ cấp 11; thi khảo hạch 1 tháng: đấu một đệ tử ngang cấp, không mất mạng; trượt thì sang năm thi lại |
| Thượng tam tông | User chốt: người trong tộc (gia tộc truyền thừa đúng tông) vào thẳng ngoại môn, đích hệ vào nội môn; người ngoài làm khách khanh nếu từ cấp 60 (đủ mạnh) hoặc tiên thiên từ 9 (đủ thiên tài). Khách khanh không xét bậc, không nhận việc, bổng lộc 5 kim/tháng, hộ săn không mất cống hiến |
| Bậc tông | Ngoại môn → Nội môn (40 công tích, cấp 30) → Chân truyền (150, cấp 50) → Trưởng lão (400, cấp 70). Bổng lộc 0,3 / 1 / 3 / 8 kim mỗi tháng, tông nhỏ ×0,5, tông vừa ×0,75 |
| Võ Hồn Điện | Từ cấp 21. Chức theo truyện: Hồn sư phục vụ → Chấp sự (40 công tích, cấp 40) → Chủ giáo (150, cấp 60) → Hồng y chủ giáo (400, cấp 80) → Trưởng lão (1.000, cấp 95). Bổng lộc 5 / 8 / 15 / 30 / 60 kim mỗi tháng (thay khoản 5 kim theo cờ `vo_hon_dien` trước đây; người có cờ từ sự kiện được ghi tên Hồn sư phục vụ). Vào thì đặt cờ `vo_hon_dien` cho sự kiện |
| Việc | Mỗi 2 năm 3 việc, phải ở tông của mình (Võ Hồn Điện: phân điện nào cũng được). Tông: săn hồn thú quanh sơn môn (sinh tử), trực gác 3 tháng (25% gặp kẻ lẻn vào), nộp 3 vật liệu hồn thú hợp cảnh giới. Võ Hồn Điện: truy bắt tà hồn sư (sinh tử), trấn giữ phân điện, nộp vật liệu. Mỗi việc cộng như nhau vào cống hiến và công tích |
| Kho | Đổi bằng cống hiến (1 kim giá tiệm = 2 cống hiến): thuốc tới phẩm theo cỡ tông; hồn đạo khí chỉ ở tông lớn và Võ Hồn Điện |
| Trưởng lão hộ săn | Như thầy học viện: chỉ khi ở bình cảnh; 30 cống hiến; trưởng lão tông nhỏ Hồn Tông, tông vừa Hồn Đế, tông lớn và Võ Hồn Điện Hồn Đấu La |
| Rời tông | Mất hết cống hiến |
| Giá hồn cốt | 30 kim × (niên hạn/1.000)^1,1 × vị trí (đầu ×1,5, khu cán ×1,2, ngoại phụ ×3): nghìn năm 30, vạn năm khoảng 380, 10 vạn khoảng 4.800 |
| Hắc thị | User chốt hồn cốt chỉ bán ở đấu giá và hắc thị. Hắc thị ở Hồn Sư Thị và kinh đô: bán Độc Châm, 1–3 khối hồn cốt mỗi năm (giá ×1,3), thu mua hồn cốt đang cất bằng nửa giá, không hỏi nguồn |
| Đấu giá | Nhà đấu giá như bên tu tiên (kinh đô, Hồn Sư Thị, một phần năm số thành), tính tròn kim. Mỗi phiên một nửa là hồn cốt (thành tới khoảng 1 vạn năm, kinh đô và Hồn Sư Thị tới 5 vạn, hiếm khi 10 vạn), một nửa là hồn đạo khí và thuốc thượng, cực phẩm. Thắng hồn cốt thì cất vào túi hồn cốt |

User chốt (2026-12-06): **vắng bao lâu cũng không bị trục xuất** khỏi tông môn lẫn học viện (khác game tham khảo); không làm hạn vắng.

Chưa làm: đại bỉ tông, nghĩa vụ của tông; tiên thảo trong kho tông (tiên thảo hiện chỉ ở Băng Hỏa Lưỡng Nghi Nhãn); việc của trưởng lão; Giáo Hoàng và tranh chức (H6).

**H5c học viện (đã làm 2026-12-06, `src/core/hoc_vien.ts`, giao diện `src/ui/hoc_vien.ts`, test `tests/hoc_vien.test.ts`):**

| Việc | Luật (số là đề xuất, đo lại bằng bot) |
|---|---|
| Học viện trên bản đồ | Cao cấp: Sử Lai Khắc, Thiên Đấu / Tinh La Hoàng Gia, Nhật Nguyệt Hoàng Gia, Lam Bá, Thần Phong, Sí Hỏa, Thiên Thủy, Lôi Đình. Nặc Đinh chỉ sơ cấp. Sáu học viện nhỏ (Cổ Tân, Dạ Ba, Quế Hồ, Ngọc Trạch, Phong Hưng, Hàn Quan) dạy sơ và trung cấp |
| Nhập học | Sơ cấp 6–11 tuổi, có hồn lực; trung cấp 12–15 tuổi từ cấp 20; cao cấp 10–16 tuổi từ cấp 25. Sử Lai Khắc dưới 13 tuổi. Hoàng gia: con nhà gia tộc (chi thứ, đích hệ), người ngoài phải từ cấp 30. Mất 1 tháng |
| Tiền | Học phí đầu mỗi năm: sơ 10, trung 20 kim hồn tệ; cao cấp không học phí, học bổng 12 kim mỗi năm. Sơ cấp nhận công độc sinh (không học phí, tu thêm chỉ nửa phần). Hết tiền giữa chừng thì phải thôi học |
| Lợi ích | Tu ở trường: sơ ×1,1, trung ×1,15, cao ×1,25, Sử Lai Khắc ×1,3. Cờ `hoc_vien` / `hoc_vien_trung` / `hoc_vien_cao` / `cong_doc` cho các sự kiện đã viết |
| Vắng, ra trường | Vắng trường bao lâu cũng KHÔNG bị xoá tên (user chốt 2026-12-06; bản đầu xoá tên khi vắng quá 1 năm); xa trường thì không được tu nhanh, không nhờ thầy được. Vẫn phải đóng học phí mỗi năm, hết tiền thì phải thôi học. Ra trường ở 12 / 16 / 20 tuổi, đặt cờ `tot_nghiep_<bậc>` |
| Thầy dẫn săn | Chỉ khi đang ở trường và tới bình cảnh. Chọn loài, hướng hồn hoàn, niên hạn; trần theo sức thầy (thầy giỏi nhất của học viện; tối thiểu sơ cấp Hồn Tôn ≈ 560 năm, trung cấp Hồn Tông ≈ 1.600, cao cấp Hồn Thánh ≈ 1,9 vạn). Thầy đánh con thú trọng thương: sức còn ngang con hợp cảnh giới trò, nửa máu, không uy áp; thua thì thầy kéo ra. Mất 3 tháng. Rủi ro hấp thu vượt mức an toàn vẫn giữ |
| Học viên | Mọi học viện đều có học viên sinh theo seed (không lưu): sơ cấp 6–11 tuổi, trung cấp 12–15, cao cấp 12–20; cấp = tiên thiên + 3 cấp mỗi năm × thiên phú (trong trường tới cấp 70). Sử Lai Khắc ít người mà giỏi, hoàng gia đông. Bảng xếp hạng để xem ai mạnh |
| Chiến đội tự chọn | User đổi 2026-12-06 (thay luật top 7): đang học ở học viện nào thì tùy ý mời bạn học ở đó vào chiến đội, tối đa 7 người kể cả người chơi; cho rời đội lúc nào cũng được. Đồng đội đi theo người chơi kể cả khi ra trường hay thôi học, lớn lên theo năm (tới cấp 95). Dùng cho Đại tái và đấu đôi |
| Đại tái | Mỗi 5 năm từ 1003 (truyện 1008); phải đang học cao cấp, chiến đội đủ 7 người, ai cũng từ 25 tuổi trở xuống. Năm vòng: ba vòng loại, bán kết, chung kết; trận 7 đấu 7 cùng chiến đội, không mất mạng, không bỏ chạy, mỗi trận 1 tháng; đối thủ mạnh dần bằng cấp (−4, −2, 0, +2, +4 cấp so với trung bình đội ta, sức ×1). Thưởng theo vòng 5/10/20/50/100 kim; vô địch thêm một khối hồn cốt vạn năm và cờ `dai_tai_vo_dich` |

Chưa làm: thầy và học viên có tên của truyện (Đại Sư, Triệu Vô Cực, Thất Quái… ở H6); trung cấp ở thành lớn; Đại tái đi qua Thiên Đấu Thành và Võ Hồn Thành thật.

### 0.6 Đợt H6: tuyến truyện Đấu La 1

User bảo "làm tiếp H6" (2026-12-06). Bảng mốc và bảng nhân vật ở `mod/dau_la/TONG_HOP.md` mục 3, 4 dùng nguyên như đang ghi; chỗ "?" là ước tính, sửa ở một file dữ liệu. H6 chia bốn phần:

| Phần | Nội dung | Trạng thái |
|---|---|---|
| H6a | 80 nhân vật sống, bảng mốc, tin lớn, tận mắt chứng kiến, giấu thân phận | đã làm 2026-12-06 |
| H6b | Vai (Thất Quái, Giáo Hoàng, truyền thừa Hải Thần) và người thay; nhân vật truyện vào bảng học viên và chiến đội người chơi; kết giao ngoài học viện; Đại tái 1008 gặp đội trong truyện | đã làm 2026-12-06 |
| H6c | Hóa hình: Tiểu Vũ (lộ 1009, phục kích 1014, hiến tế cho người chơi nếu đủ điều kiện), A Ngân ở thác nước, phục sinh ở Băng Hỏa hoặc Lam Ngân Sâm Lâm; người chơi đầu thai làm hồn thú hóa hình | đã làm 2026-12-06 |
| H6d | Bản đồ đổi theo biến cố: Lam Điện tông thành phế tích từ 1015, Võ Hồn Đế Quốc 1016–1019 | đã làm 2026-12-06 |

**H6a (đã làm 2026-12-06, dữ liệu `src/data/hon_su/dau_la_1.ts`, mã `src/core/truyen.ts`, giao diện `src/ui/truyen.ts`, test `tests/truyen.test.ts`):**

| Việc | Luật |
|---|---|
| Nhân vật | 80 người (28 chính + 52 bổ sung; A Ngân, Thiên Tầm Tật, Tuyết Thanh Hà thật không tạo). Tạo hết lúc mở kiếp (bản lưu cũ thì lúc tải), mã NPC `nv.<mã>`, ban đầu chưa quen ai. Không tự tu, không tử nạn ngẫu nhiên, không bị sự kiện ngẫu nhiên kéo vào |
| Nơi ở | Theo bảng năm → nơi; Thất Quái đi chung một tuyến từ 1006. Có lúc "ẩn" (Đường Hạo bỏ làng 1006, Đường Tam theo cha 1009–1011, Tiểu Vũ sau khi hiến tế, lên Thần giới 1020): không gặp, không luận bàn được |
| Cấp | Nội suy thẳng giữa các mốc năm → cấp; chưa đủ 6 tuổi là 0. Số là ước tính theo mốc truyện (Đại Sư kẹt 29 tới 1013, Đường Tam 99 năm 1018…) |
| Mất | Đúng năm truyện (Bỉ Bỉ Đông, Nguyệt Quan, Quỷ Mị, Kim Ngạc, Thiên Quân, Hàng Ma, Hô Diên Chấn ở Song Thần Chi Chiến 1019,5; Đường Thần, Tuyết Dạ 1017; Ngọc Nguyên Chấn 1015); ngoài ra thọ tận theo cấp thật |
| Võ hồn | Theo bảng; bảng ghi "?" thì gieo một võ hồn vô danh hợp cấp (phàm nhân, hồn sư thấp phẩm thường; Phong Hào cực phẩm, đỉnh cấp), không lấy võ hồn đã có chủ. Hồn hoàn vẫn ngẫu nhiên hướng và niên hạn. Danh sách người hiện võ hồn khi đã quen; võ hồn song sinh (Đường Tam, Bỉ Bỉ Đông) chỉ hiện khi tin quen từ năm 1009 |
| Giấu thân phận | Đường Hạo là "thợ rèn trong thôn" (Phàm Nhân, không tông) tới 1009; Thiên Nhận Tuyết là thái tử Tuyết Thanh Hà (Hoàng tộc Tuyết thị) tới 1015; Đường Thần là Sát Lục Chi Vương tới 1013. Đang giấu thì không nhận luận bàn, không thấy võ hồn |
| Mốc lớn | 20 mốc từ bảng mục 3, có tên ngắn không lộ chuyện. Có mặt đúng nơi trong khung năm thì hiện ô "Chuyện lớn đang diễn ra", "Đến xem" mất 1 tháng: kể chuyện, quen mặt người dự chuyện đang ở đó; mỗi mốc xem một lần. Chuyện xong thì tin lan vào nhật ký ("Tin lớn: …"); chuyện kín (Đường Hạo bỏ làng, thác nước, Nguyệt Hiên) không lan |
| Người chết sớm | Người cần cho mốc (vd Tiểu Vũ cho lễ trao giải và phục kích) đã mất thì mốc không xảy ra, không lan tin. Người thay vai để H6b |
| Hình | Đường Tam vào trận mang hình anime theo tuổi: dưới 10 tuổi bộ G1, 10–16 G2, từ 17 G3 (`HINH_NV` trong truyen.ts). Người khác chưa có hình trong game (Tiểu Vũ đã vẽ, chưa cắt vào) |

**H6b (đã làm 2026-12-06, cùng các file trên; thêm `VAI` trong dau_la_1.ts, chiến đội ở `src/core/hoc_vien.ts`):**

User chốt 2026-12-06, ví dụ: người chơi lập chiến đội gồm Tiểu Vũ, Chu Trúc Thanh, Ninh Vinh Vinh, Diệp Linh Linh, Độc Cô Nhạn, Thiên Nhận Tuyết. Ba câu đã trả lời: mời người ngoài trường qua cơ duyên ("đi săn hồn hoàn gặp và làm quen, giải độc giúp,…"); nhân vật trong chiến đội đi theo người chơi, thoát truyện; Thất Quái gốc có người thay lấp ghế.

| Việc | Luật |
|---|---|
| Bạn học | Nhân vật truyện 6–25 tuổi đang học ở học viện người chơi theo học hiện trong bảng học viên, mời tùy ý như luật H5 |
| Kết giao | Đi săn: 20% gặp một nhân vật truyện 8–25 tuổi đang ở trong vòng 30 ô (1.500 dặm) bị hồn thú vây, người ấy đánh cùng phe; thắng thì kết giao (+15 hảo cảm). Giải độc: Độc Cô Nhạn, Độc Cô Bác mang độc võ hồn; tốn một Giải Độc Tán đủ dược lực cho cảnh giới thật (Độc Cô Bác cần cực phẩm), 1 tháng; xong thì kết giao (+25 hảo cảm), cờ `giai_doc:<mã>` (để dành cho lối vào Băng Hỏa Lưỡng Nghi Nhãn) |
| Mời ngoài trường | Đã kết giao, cùng chỗ, từ 25 tuổi trở xuống, không giấu sức thật (Đường Hạo không mời được). Tuyết Thanh Hà chỉ giấu danh tính nên mời được |
| Trong chiến đội | Đi theo người chơi khắp nơi, cấp vẫn lên theo bảng, đánh bằng đúng võ hồn của mình (cả Đại tái, đấu hồn trường). Thoát truyện: không theo vai, không chết theo truyện, chuyện riêng không xảy ra (Đường Tam không theo cha, không nhận Hải Thần…). Cho rời đội thì về lịch riêng, ghế cũ đã có người thay thì không lấy lại |
| Hóa hình lộ thân phận | User chốt 2026-12-06: Tiểu Vũ chỉ không lộ khi đã ăn Tương Tư Đoạn Trường Hồng. Chưa ăn thì lộ khi đứng cùng chỗ với một Phong Hào Đấu La của Võ Hồn Điện (không tính người đang giấu thân phận), khi chiến đội có nàng vô địch Đại tái (lễ trao giải ở Giáo Hoàng điện), hoặc còn theo truyện thì năm 1009. Lộ thì tin lớn lan khắp đại lục, thẻ người ghi "hồn thú 100.000 năm hóa hình (đã lộ)". Hậu quả (truy sát, phục kích 1014) để H6c. Tương Tư Đoạn Trường Hồng hái ở Băng Hỏa Lưỡng Nghi Nhãn (bên dưới); tặng được cho người hóa hình trong đội hoặc đã kết giao: tưới bằng máu tim người chơi (thương thế +30), người nhận hảo cảm lên 100 |
| Vai | Thất Quái: 7 ghế, khung 1006–1009,25, đường đi Sử Lai Khắc → Thiên Đấu Hoàng Gia → Thiên Đấu Thành → Võ Hồn Thành; người thay là Hoàng Viễn, Kinh Linh, Giáng Châu, Thái Long (người cấp gần người cũ nhất). Giáo Hoàng: Bỉ Bỉ Đông; người thay theo thứ tự Thiên Nhận Tuyết, Kim Ngạc, Nguyệt Quan, Quỷ Mị; đi Gia Lăng Quan năm 1019 và tử trận ở Song Thần Chi Chiến nếu Đường Tam mang truyền thừa Hải Thần tới (người chơi giữ truyền thừa thì Giáo Hoàng không tự chết). Truyền thừa Hải Thần (user chốt 2026-12-06): CHỈ Đường Tam hoặc người chơi. Đường Tam từ 1015 (Hải Thần Đảo → Gia Lăng Quan → Thần giới); người chơi tới Hải Thần Đảo, cấp 70 trở lên, Ba Tắc Tây còn sống, trước khi Đường Tam nhận (hoặc khi Đường Tam đã rời truyện) thì xin nhận được, mất 1 tháng; khi ấy Đường Tam không tới đảo, các mốc Hải Thần, Đại Minh Nhị Minh, Song Thần, Thần giới của Đường Tam không xảy ra. Đường Tam rời truyện mà người chơi chưa nhận thì không ai nhận. Ghế trống thì tin "X vào …, thế chỗ Y"; hết người thay thì ghế trống, mốc cần vai ấy không xảy ra |
| Tin theo vai | Tin Thất Quái, Hoàng Đấu, chung kết Đại tái, Hải Thần, Võ Hồn Đế Quốc, Song Thần, Thần giới mang tên người đang giữ vai vào năm tin lan. Tách khỏi lời cũ: hồn hoàn thứ ba của Đường Tam, Đại Minh Nhị Minh hiến tế (chỉ khi Đường Tam còn theo truyện) |
| Đại tái 1008 | Bán kết gặp Sử Lai Khắc Thất Quái (người đang giữ ghế, thiếu thì bù người vô danh cùng tầm), chung kết gặp Hoàng Kim Nhất Đại (Hồ Liệt Na, Tà Nguyệt, Diễm + 4 người vô danh). Đội ta thắng chung kết thì tin "Chiến đội của <tên> vô địch"; thắng bán kết, thua chung kết thì Hoàng Kim Nhất Đại vô địch; hai trường hợp này không có lễ trao giải của Sử Lai Khắc (Đường Hạo không hiện thân). Người chơi trong Thất Quái: không gặp đội gốc; vô địch thì tin như truyện mang tên người chơi và đồng đội, không vô địch thì Hoàng Kim Nhất Đại vô địch |
| Gia nhập Thất Quái | User chốt 2026-12-06: đang học Sử Lai Khắc, trong kỳ khảo hạch 1006–1006,75, ở trường thì chọn: gia nhập Thất Quái hoặc tự lập đội (chọn một lần). Gia nhập: chiến đội cũ giải tán, sáu người còn lại của Thất Quái thành chiến đội người chơi (đi theo người chơi, thoát truyện); đủ bảy người thì người chơi chọn một người lùi làm dự bị (người ấy ở lại trường theo lịch riêng, mời lại được khi đội có chỗ). Thất Quái từ đó là người chơi và chiến đội; tin dùng tên người chơi; chuyện đội gốc ở Thiên Đấu Hoàng Gia không xảy ra |
| Giấu thân phận thêm | Xà Long, Thứ Huyết là "lão hộ vệ theo sát thái tử" (Hoàng tộc Tuyết thị) tới 1015 |

Khác TONG_HOP: thành viên bị đẩy ra làm dự bị ở lại Sử Lai Khắc (không sang học viện khác), người chơi tự chọn ai.

**Tiên thảo Băng Hỏa Lưỡng Nghi Nhãn (đã làm 2026-12-06, user bảo "làm phần hái tiên thảo ở Băng Hỏa luôn"; luật `src/core/tien_thao.ts`, giao diện trong `src/ui/truyen.ts`, test `tests/tien_thao.test.ts`):**

Công dụng theo cột đề xuất đã duyệt trong `src/data/hon_su/tien_thao.ts` (2026-12-04). Chỗ quy đổi do mình đặt: "phẩm +1" = tiên thiên hồn lực +2 (phẩm chỉ quyết định tiên thiên, tiên thiên quyết định tốc tu); "hồn kỹ … mạnh thêm" = sức hồn kỹ của hồn hoàn hướng ấy; "băng hỏa bất xâm" = miễn làm chậm (game chưa có trạng thái thiêu đốt); "thân pháp, né tránh" = tốc +30%.

| Việc | Luật |
|---|---|
| Vào mắt suối | Độc Cô Bác đang ở đó thì phải từng giải độc cho ông (cờ `giai_doc:doc_co_bac`); ông vắng hoặc đã mất thì vào tự do. Mỗi lần hái mất 1 tháng; hoa độc vòng ngoài gây thương thế +20 (U Hương Khỉ La Tiên Phẩm đã bị hái thì +6; đã ăn thì miễn) |
| Cây | 13 cây, mỗi cây một lần trong một kiếp; Cửu Phẩm Tử Chi cho thêm một Lá (thương thế về 0). Không có Trữ Vật Hồn Đạo Khí (cờ `tru_vat`) thì tiên thảo trong túi héo sau 6 tháng (Tuyết Sắc Thiên Nga Vẫn không héo) |
| Người trong truyện | Năm 1007,5, nếu Đường Tam còn theo truyện, nhóm Đường Tam hái mọi cây có chủ trong truyện mà người chơi chưa lấy (mắt suối chỉ còn Mặc Ngọc Thần Trúc). Cây người chơi lấy trước (hoặc Đường Tam không đi hái) thì chủ cây mất phần cấp: Đường Tam −10 (cặp băng hỏa), −3, −6; Mã Hồng Tuấn −6; Ninh Vinh Vinh −6; Áo Tư Tạp −5; Chu Trúc Thanh −5; Đái Mộc Bạch −6; Đại Sư kẹt cấp 29 mãi |
| Cấp cộng | Gặp bình cảnh thì dừng; phần dư (`hs.du`) cộng tiếp khi qua bình cảnh |
| Bát Giác + Liệt Hỏa | Ăn cùng nhau tại mắt suối: +10 cấp, khí huyết +30%, miễn làm chậm, giới hạn an toàn hồn hoàn tính như vòng sau một bậc. Ăn lẻ (hoặc ngoài mắt suối): thương thế 70, mất cây |
| U Hương Khỉ La | +3 cấp, miễn trúng độc |
| Vọng Xuyên Thu Thủy Lộ | +6 cấp, tinh thần lực +50% (cả khi hấp thu hồn hoàn), hồn kỹ khống chế +20% |
| Kê Quan Phượng Hoàng Quỳ | Võ hồn lửa (tên có Hỏa, Phượng, Viêm, Diễm): tiên thiên +2, +6 cấp, mọi hồn kỹ +30%. Khác: +4 cấp |
| Khỉ La Uất Kim Hương | Võ hồn khí hợp phụ trợ: tiên thiên +2, +6 cấp, phụ trợ +50%; Thất Bảo Lưu Ly Tháp đổi thành Cửu Bảo Lưu Ly Tháp. Khác: +4 cấp |
| Bát Biện Tiên Lan | +5 cấp, trị liệu và phụ trợ +50%, hồi hồn lực gấp đôi |
| Thủy Tiên Ngọc Cơ Cốt | +5 cấp, tốc +30%, khí huyết +20%, mẫn công +20% |
| Kỳ Nhung Thông Thiên Cúc | +6 cấp, cường công +30%, sát thương nhận vào −20% |
| Cửu Phẩm Tử Chi | Võ hồn Phế, Phổ thông: tiên thiên +4 (tối đa 8), +8 cấp, một bình cảnh được qua không cần hồn hoàn (`hs.boBinh`; đang ở bình cảnh thì qua luôn, bế quan chạm bình cảnh thì tự qua). Khác: +5 cấp |
| Mặc Ngọc Thần Trúc | Võ hồn hệ trúc: hóa thành Mặc Ngọc Thần Trúc (cấp thần, tiên thiên 20), +5 cấp. Cây cỏ khác: phòng ngự +40%, khống chế +40%, +5 cấp. Khác: +4 cấp |
| Tương Tư Đoạn Trường Hồng | Tự ăn: giữ hồn một lần (lần chết đầu, trừ thọ tận, thì sống lại với thương thế 95). Tặng: như mục hóa hình ở trên |
| Tuyết Sắc Thiên Nga Vẫn | Không ăn được. Dùng trong trận như ám khí: 500% công, không nhạt theo cảnh giới, độc 150% công mỗi lượt. Ném xuống huyết trì Sát Lục Chi Đô: Sát Lục Chi Đô sụp (cờ `sat_luc_huy`), mốc Địa Ngục Lộ không xảy ra nếu sụp trước lúc tin lan |

**Thiêu đốt (đã làm 2026-12-06, user: "Thêm thiêu đốt"; `src/core/battle.ts`):** trạng thái mới `thieu`: cuối lượt mất 15% công của người gieo, 2 lượt; khí huyết hồi chỉ được một nửa; chiêu tịnh hóa gỡ được, Giải Độc Tán không gỡ. Võ hồn, hồn thú mang lửa (tên có Hỏa, Phượng, Viêm, Diễm, Lửa) đòn trúng có 25% gây thiêu đốt và bản thân miễn thiêu đốt. Cặp băng hỏa miễn cả làm chậm và thiêu đốt; Kê Quan Phượng Hoàng Quỳ với võ hồn không lửa thì miễn thiêu đốt.

**Đạo lữ (đã làm 2026-12-06; luật `src/core/dao_lu.ts`, giao diện `src/ui/dao_lu.ts`, test `tests/dao_lu.test.ts`):**

User chốt: hảo cảm từ 80, khác giới; một kiếp nhiều đạo lữ; lợi ích song tu, đi theo và đánh cùng, võ hồn dung hợp kỹ, cầu tự (có con là NPC). Số liệu là đề xuất.

| Việc | Luật |
|---|---|
| Kết | Đã quen, cùng chỗ, khác giới, cả hai từ 16 tuổi, hảo cảm từ 80. Người có ý trung nhân trong truyện (Đường Tam–Tiểu Vũ, Đái Mộc Bạch–Chu Trúc Thanh, Mã Hồng Tuấn–Bạch Trầm Hương, Áo Tư Tạp–Ninh Vinh Vinh, Ngọc Thiên Hằng–Độc Cô Nhạn, Phong Tiếu Thiên–Hỏa Vũ, Đại Sư–Liễu Nhị Long) mà người kia còn sống, chưa là đạo lữ của người chơi: hảo cảm phải trên 90. Không kết với con mình. Nút "Kết đạo lữ" hiện khi hảo cảm từ 50 |
| Hảo cảm | Thêm hai nguồn (mình thêm để 80 đạt được): tặng quà tốn kim theo cảnh giới người nhận (1, 2, 4, 8, 15… kim), +6 mỗi lần, tối đa 18 mỗi năm; người đi cùng người chơi (chiến đội, đạo lữ) +6 mỗi năm |
| Đi cùng | Kết xong thì đi cùng; "Để ở lại đây" / "Rủ đi cùng" đổi được. Đi cùng thì ở đâu cũng theo người chơi; nhân vật truyện đi cùng thì thoát truyện như người trong chiến đội |
| Đánh cùng | Đạo lữ đi cùng vào trận bên người chơi ở săn hồn thú, bị chặn đường, chuyện có giao chiến, việc tông, thầy dẫn săn; không vào luận bàn, Đại tái, đấu hồn trường. Không chiếm chỗ trong chiến đội 7 người |
| Võ Hồn Dung Hợp Kỹ | Đạo lữ cùng trận thì người chơi có chiêu "Dung Hợp: <võ hồn ngươi> – <võ hồn đạo lữ>": đánh mọi kẻ địch, 260% công, tốn 10, nghỉ 4 hiệp; uy ×1 tới ×1,75 theo cảnh giới đạo lữ so với người chơi; đạo lữ gục thì không dùng được |
| Song tu | Có đạo lữ ở cùng chỗ (không cộng dồn nhiều người): tốc tu ×1,2. Đạo lữ là NPC thường: thiên phú ×1,2 một lần lúc kết; là nhân vật truyện: cấp theo bảng +0,5 mỗi năm từ lúc kết, tối đa +10 |
| Cầu tự | Đạo lữ ở cùng chỗ, cả hai từ 18 tuổi, người mẹ không quá 50: mất 1 năm, 50% có con. Vừa có con thì chờ 1 năm. Con là NPC: họ của cha, hảo cảm 100, ở nhà người chơi, võ hồn theo cha (45%) hoặc mẹ (45%) hoặc võ hồn khác (10%), thiên phú trung bình cha mẹ; 6 tuổi bắt đầu tu, 16 tuổi mới đi lại |
| Giao diện | Khung "Gia đình" ở thẻ Nơi chốn (mọi nơi): đạo lữ, con, ở đâu, nút đi cùng, cầu tự. Danh sách người: "đạo lữ của ngươi", "con của ngươi", nút tặng quà, kết đạo lữ |

Chưa làm ở H6a–b: đạo lữ ở thế giới tu tiên; hồn cốt riêng của nhân vật truyện (đang gieo như NPC thường); thầy có tên dẫn săn (thầy học viện vẫn là người giỏi nhất cùng thế lực, Đại Sư thuộc Nặc Đinh).

**H6c hồn thú hóa hình (đã làm 2026-12-06; luật `src/core/hoa_hinh.ts`, giao diện `src/ui/truyen.ts` + `src/ui/create.ts`, test `tests/hoa_hinh.test.ts`):**

Thiết kế đã chốt ở `mod/dau_la/TONG_HOP.md` mục 2. Số liệu có chữ "(đề xuất)" là mình tự đặt, chờ duyệt.

| Phần | Luật |
|---|---|
| Phục kích Tiểu Vũ | Năm 1014 (tới 1014,25) Tiểu Vũ ở Tinh Đấu vòng giữa; nếu đã lộ và chưa ăn Tương Tư Đoạn Trường Hồng, Võ Hồn Điện (Nguyệt Quan, Quỷ Mị) vây nàng. Người chơi có mặt thì có nút "Ra tay cứu Tiểu Vũ": trận không thoát được, không mất mạng; Tiểu Vũ và Đường Tam (nếu ở đó), chiến đội người chơi đánh cùng. Mốc "chỉ để xem" cũ đã bỏ, tin lan theo kết cục |
| Kết cục | Thắng: Tiểu Vũ thoát nạn, kết giao, hảo cảm 100, sau đó ở lõi Tinh Đấu. Thua hoặc đứng ngoài: đủ thân thì nàng hiến tế cho người chơi; không thì hiến tế cho Đường Tam (Đường Tam còn theo truyện), hoặc bị giết |
| Đủ thân | Học Nặc Đinh từ năm 1000 và tới năm 1009 hảo cảm của Tiểu Vũ với người chơi trên 90 (hơn tình của nàng với Đường Tam) |
| Hiến tế cho người chơi | Hồn hoàn Nhu Cốt Thố 10 vạn năm vào mục "Hồn hoàn hiến tế đang giữ": không tan, không oán niệm, tới bình cảnh thì hấp thu; bỏ qua cũng không mất. Một khối hồn cốt Nhu Cốt Thố gieo như hồn thú thường |
| Hồi sinh | Hiến tế cho Đường Tam: năm 1018 khi Đường Tam qua khảo hạch Hải Thần, rồi đi theo Đường Tam. Hiến tế cho người chơi: khi người chơi qua Hồn khảo (khảo 6) của Hải Thần Cửu Khảo (user chốt, thay số 3 năm cũ), hiện ở Hải Thần Đảo, đã kết giao |
| A Ngân | Thác nước gần Thánh Hồn Thôn: "Tìm sau màn nước" thì gặp bản thể Lam Ngân Hoàng, "Mang theo". Mang theo rồi: gửi ở mắt suối Băng Hỏa (cần vào được Băng Hỏa), hồi phục sau 5 năm (đề xuất); hoặc tới Lam Ngân Sâm Lâm để Lam Ngân Vương hiến tế, hồi sinh ngay. A Ngân hồi sinh nhờ người chơi: NPC cảnh giới 3, hảo cảm 90, kết giao. Không ai lấy trước thì như truyện: Đường Hạo mang đi 1009, Đường Tam gửi Băng Hỏa 1013,75, hồi sinh 1018,75 ở Hạo Thiên Tông |
| Người chơi hóa hình | Hộp tạo kiếp (thế giới hồn sư) có ô "Đầu thai": làm người, hoặc hồn thú mười vạn năm hóa hình chọn trong thú / cây cỏ võ hồn của mod trừ loài riêng của nhân vật truyện (38 loài). Chưa tốn điểm: giá 300 điểm + phẩm võ hồn để H7 (Bến Vong Xuyên). Bề ngoài 6 tuổi, sinh ở rìa Tinh Đấu, không cha mẹ, 0 hồn tệ |
| Chọn xuất thân, tư chất | (user 2026-12-07, cả hai thế giới) Hộp tạo kiếp có ô "Xuất thân": "Trời gieo" hoặc chọn hẳn. Hồn sư: con nhà nông, thợ, nhà hồn sư, rồi chi thứ / đích hệ của từng tộc (Đường gia, Ninh gia, Ngọc gia, Độc Cô, …) — nơi sinh, hồn tệ, võ hồn gia truyền theo xuất thân đã chọn; hóa hình thì không có ô này. Tu tiên: 8 xuất thân (tiều phu, nhà chài, hiệu thuốc…), kèm vật mang theo của xuất thân ấy. Bốn tư chất là ô số chỉnh tự do 1–20 (`TU_CHAT`), nút "Theo trời gieo" trả về số gieo. Lựa chọn nhớ cho lần tạo sau. Mã truyền vào `NewRun.xuatThan` ("dich_he:duong"), `NewRun.tuChat` |
| Hình anime | (2026-12-07) Bộ hình vẽ ở D:\AI\fairyroad_hon_su cắt bằng tools/hinh_hon_su.py vào public/hs: Đường Tam G1–G3, Tiểu Vũ G1 (dưới 10 tuổi), G2 (10 tuổi trở lên); 4 mẫu người chơi nam pc_nam1–4 (G1, G2). Người chơi chọn mẫu ở hộp tạo kiếp (mặc định mẫu 1) hoặc đổi trong thẻ Trang bị (`Player.hinhBo`, đổi giai đoạn theo tuổi, `hinhTa`). Mẫu nữ mới có chân dung, chưa đủ 7 dáng nên chưa vào game. Công cụ cắt: lỗ trắng kẹp giữa tay chân chỉ xoá khi vành quanh tối (nét mực), để áo trắng không bị khoét |
| Trò chuyện với NPC | (user 2026-12-07, làm theo TextGame) Nút "Trò chuyện" với người quen ở cùng chỗ, hoặc gõ lệnh "Trò chuyện với <tên>: <lời>". Ollama trên máy đóng vai NPC theo hồ sơ trong game: tuổi, cấp, võ hồn, thế lực, quan hệ (đạo lữ, chiến đội, kết giao…), hảo cảm, tính cách nguyên tác (data/hon_su/tinh_cach.ts) và điều đang giấu (Tiểu Vũ là hồn thú, Đường Hạo là Hạo Thiên Đấu La…). Mỗi câu NPC chấm hảo cảm; lõi kẹp -10..+3 mỗi câu, cộng không quá +6 mỗi năm mỗi người (để không cày đạo lữ 80, cảm hóa 100 bằng chat). Không tốn thời gian, không làm tan hồn hoàn; giữ 24 câu gần nhất mỗi người trong bản lưu (`run.troChuyen`). Không có Ollama thì báo, game vẫn chơi được. Nhân vật biết đời mình: tiểu sử theo nguyên tác (`TIEU_SU` trong tinh_cach.ts, câu có năm chỉ biết từ năm ấy) và mốc truyện đã xảy ra có mình dự (`chuyenDaQua`). Hồn A Ngân trong bản thể nói được bằng thần niệm khi đứng ở hang sau thác, khi mang theo, khi tới Băng Hỏa đã gửi |
| Đi đường, chờ người | (user 2026-12-07) Tiểu Vũ theo truyện: đầu game ở Tinh Đấu Đại Sâm Lâm vòng ngoài, đi bộ theo đường ngắn nhất tới Nặc Đinh học viện, tới đúng 1000,25 (khoảng 117 ngày, ngang Nam Sơn Thôn 4 ngày trước khi tới). Nhân vật có `diBo` trong dau_la_1.ts thì truyen.ts dựng lịch các chặng từ bản đồ. Lệnh "Chờ / đợi <người> (đi qua)": người truyện có lịch tới hay đi ngang chỗ đang đứng trong 1,5 năm thì thời gian trôi tới lúc ấy và gặp (việc tiếp với người ấy làm tại chỗ), không thì chờ một tháng rồi thôi |
| Thân hồn thú | Khí huyết ×1,3 (đề xuất). Đi săn gặp đồng loại thì nó bỏ đi, không đánh (chỉ có tác dụng với loài có trong bảng hồn thú, vd Đại Lực Kim Cương Hùng, Kim Ngạc, Băng Bích Hạt) |
| Lộ | Đứng cùng chỗ Phong Hào Đấu La của Võ Hồn Điện, hoặc lên nhận giải ở Giáo Hoàng điện, thì lộ (ăn Tương Tư Đoạn Trường Hồng thì không). Đã lộ: mỗi lần tới thành, kinh đô có 30% (đề xuất) bị chấp pháp Võ Hồn Điện chặn đánh, hai người cao hơn người chơi một cảnh giới |
| Hiến tế của người chơi | Thương thế từ 80 hoặc thọ còn dưới 3 năm: khung "Hiến tế" liệt kê người quen hảo cảm từ 80 ở cùng chỗ. Hiến tế thì kiếp kết thúc; người nhận là nhân vật truyện thì +10 cấp (đề xuất), người thường lên một cảnh giới; ghi cờ `hien_te_kiep_sau` để H7 thưởng điểm luân hồi |

**H6d bản đồ đổi theo biến cố (đã làm 2026-12-06; luật `src/core/bien_co.ts`, test `tests/bien_co.test.ts`):**

Dữ liệu bản đồ vẫn tĩnh. Phần đổi tính lại từ cờ trong bản lưu (`doiBanDo`) và World giữ bản đang dùng (`World.setDoi`); Game đặt lại mỗi lần nạp, tạo kiếp, chạy hành động (hỏng thì về như bản lưu), nên hai kiếp dùng chung một World không lẫn nhau. Mốc truyện có trường `co`: chuyện thật sự xảy ra thì đặt cờ ấy bằng năm tin lan.

| Biến cố | Khi nào | Đổi gì |
|---|---|---|
| Lam Điện bị diệt | Mốc `lam_dien_diet` (1015,25), cờ `lam_dien_huy` | Nơi thành "Phế tích Lam Điện Tông", loại di tích, không sinh người mới; tông bị diệt: không vào được, không còn là đại tông trên bản đồ, sự kiện {tong} không chọn nó. Người trong tông (không phải nhân vật truyện) 70% chết (đề xuất), còn lại chạy về Hạo Thiên Tông. Người chơi đang trong tông thì mất tông, mất cống hiến. Thẻ Nơi chốn kể lại biến cố |
| Sát Lục Chi Đô sụp | Người chơi ném Tuyết Sắc Thiên Nga Vẫn (cờ `sat_luc_huy`) | "Phế tích Sát Lục Chi Đô", loại di tích, độ hiểm 5 xuống 2 (đề xuất). Nhân vật truyện theo lịch định tới đó (Đường Tam, Hồ Liệt Na 1011–1013) thì ẩn "không rõ tung tích"; mốc Địa Ngục Lộ không xảy ra |
| Võ Hồn Đế Quốc | Mốc `vo_hon_de_quoc` (1016,5) tới mốc `song_than` (cờ `de_quoc`, `de_quoc_tan`) | Nước Võ Hồn Điện mang tên Võ Hồn Đế Quốc (bản đồ, thẻ Nơi chốn, sự kiện {nuoc}); Gia Lăng Quan thành chiến tuyến, độ hiểm 1 lên 3 (đề xuất). Song Thần Chi Chiến không xảy ra (Đường Tam rời truyện, hoặc người chơi giữ Hải Thần mà chưa có Song Thần của người chơi) thì đế quốc còn mãi |

**Hải Thần Cửu Khảo và Song Thần của người chơi (đã làm 2026-12-06; luật `src/core/hai_than.ts`, test `tests/hai_than.test.ts`):**

User chốt: 9 khảo nối tiếp, nội dung theo cốt truyện; thua một khảo là mất truyền thừa, Đường Tam (còn theo truyện) nhận lại; Song Thần đánh Thiên Nhận Tuyết rồi Giáo Hoàng, thua là chết; Tiểu Vũ hiến tế cho người chơi thì hồi sinh nhờ một khảo (truyện: khảo 8). Thiên Nhận Tuyết, Bỉ Bỉ Đông đã theo người chơi (chiến đội hoặc đạo lữ) thì có người khác đánh thay (user: "tìm người phù hợp khác"). Thần lực hai nàng giữ (user: bên kia cũng là người nhận truyền thừa thần).

Nguồn nội dung khảo: bài tổng hợp của người đọc (Baidu Zhidao `zhidao.baidu.com/question/528040165`, kết quả tìm kiếm các bài Sohu, Toutiao cùng chủ đề); không có chương gốc để đối chiếu. Chỗ các nguồn lệch: thưởng khảo 3 (15% hay 25%; chọn 15% để tổng đúng 115% như truyện nói), khảo 4 (diệt cả bầy hay giết vua; làm cả hai: vua và hai con), khảo 8 (một bản không nhắc Tiểu Vũ và Ma Kình Vương; làm theo bản có nhắc).

| Khảo | Nội dung trong game (thân hòa Hải Thần) |
|---|---|
| 1 Hải Thần chi quang | Leo 333 bậc thang, 3 tháng, không đánh (+5%) |
| 2 Vòng phong tỏa | Vượt vòng vây Tiểu Bạch (Ma Hồn Đại Bạch Sa 10 vạn) và hai con 5 vạn, không giết con nào: trận không mất mạng, phải thoát được (nút Thoát thân); đánh thắng là đã giết hồn thú, trượt (+5%) |
| 3 Thủy triều luyện thể | Đứng trên Trầm Ngân Trụ, nửa năm, thương thế +30, không đánh (+15%) |
| 4 Cá mập đấu cá voi | Tiểu Bạch đánh cùng; địch Tà Hổ (Tà Ma Hổ Kình Vương 10 vạn) và hai Tà Ma Hổ Kình 5 vạn (+10%) |
| 5 Thánh Trụ thủ hộ | 7 trận liên tiếp: sáu Thánh Trụ Đấu La (cấp 91) rồi Hải Long Đấu La; thương thế mang sang; chiến đội, đạo lữ cùng vào (+15%) |
| 6 Một nén nhang | Trụ 8 hiệp trước Ba Tắc Tây (chỉ sáu hồn kỹ đầu); chiến đội cùng vào; người chơi còn đứng là qua (+20%) |
| 7 Tam Xoa Kích | Cần cấp 90 (đề xuất), không đánh; được Hải Thần Tam Xoa Kích (công +40%, thủ +10%, không nhạt, không bán) (+15%) |
| 8 Năm năm | Nhận khảo thì có hạn 5 năm: đủ 9 hồn hoàn, đủ 6 hồn cốt thân thể, hạ Thâm Hải Ma Kình Vương (trận ở Hải Thần Đảo; đã hạ khi đi săn cũng tính); quá hạn là trượt. Qua thì Tiểu Vũ (đã hiến tế cho người chơi) hồi sinh (+30%) |
| 9 Truyền thừa | Thất tình khảo nghiệm, nửa năm, không đánh. Ba Tắc Tây hiến tế sinh mệnh mở cửa (mất). Thần vị Hải Thần (cờ `than_vi`), mọi hồn hoàn +5 vạn năm, tin lớn |
| Hải Thần chi quang | Mỗi 1% thân hòa: +0,3% khí huyết, công, thủ (đủ 115%: +34,5%), chỉ khi còn giữ truyền thừa |
| Trượt | Mất truyền thừa, không nhận lại; Đường Tam còn theo truyện thì giữ vai Hải Thần như truyện. Thưởng các khảo trước giữ nguyên. Tiểu Vũ chưa hồi sinh thì không hồi sinh nữa |
| Đo (10 trận, 9 vòng mức khá, một mình) | Cấp 80: khảo 2 3/10, khảo 4, 5, 6, 8 không qua. Cấp 85: khảo 4 4/10, khảo 6 3/10. Cấp 90: khảo 2 7/10, khảo 4 9/10, khảo 5 2/10, khảo 6 4/10, khảo 8 0/10. Cấp 95: khảo 4, 5, 6, 8 10/10; khảo 2 7/10 (tùy may thoát). Khảo 5, 6 có chiến đội thì dễ hơn |
| Hải Thần thần trang | Khảo 9: các khối hồn cốt thân thể (đầu, khu cán, hai tay, hai chân) hóa "Hải Thần thần trang"; ngoại phụ giữ nguyên. Mỗi món tính bậc 6 (hồn cốt thường tối đa bậc 4 ở trăm vạn năm); đủ sáu món cùng thần vị thì khí huyết, công, thủ, tốc +10% (đề xuất). Không thay, không tách, không bị moi được |
| Chưa làm | Khảo 6 trong truyện chỉ cần một người trong đội còn đứng (game: người chơi phải còn đứng) |

**Thành thần không kế thừa: ngưng tụ thần cách (đã làm 2026-12-06; `src/core/than_cach.ts`, test `tests/than_cach.test.ts`):**

User chốt: đầy cấp 99 và ít nhất một hồn đan; ngưng tụ thần cách, tiên thảo trợ giúp; thành thần rồi ở lại nhân gian; tên thần vị người chơi tự gõ.

| Phần | Luật |
|---|---|
| Ngưng tụ | Thẻ Tu luyện, dưới mục hồn đan. Bế quan 1 năm. Tỉ lệ 25% + 10% mỗi hồn đan + 1% mỗi điểm tinh thần lực trên 30 và ngộ tính trên 10; đốt một cây tiên thảo trong túi (trừ Tuyết Sắc Thiên Nga Vẫn) +20%; trong khoảng 5–90% (đề xuất). Thương thế từ 50 không thử được |
| Hỏng | Thương thế +40, hồn lực tụt về đầu cấp 98 (như ngưng hồn đan hỏng), hồn đan còn nguyên, thử lại được |
| Thành | Thần cấp 100 với tên tự đặt; thần vị cấp theo hồn đan (1 viên cấp 3, 2 viên cấp 2, 3 viên cấp 1, như luật phi thăng đã chốt). Thần lực khí huyết, công, thủ +11,5% / +23% / +34,5% theo cấp 3 / 2 / 1 (cấp 1 ngang người kế thừa Hải Thần đủ thân hòa). Thọ không giới hạn. Không ngưng thêm hồn đan. Cờ `than_vi = tu_sang`, tin lớn |
| Kế thừa | Qua khảo 9 Hải Thần cũng thành Thần (thần vị Hải Thần cấp 1, thọ không giới hạn); sức mạnh thần lực đã nằm ở Hải Thần chi quang |
| Chưa làm | Phi thăng Thần giới, tranh chức Thần Vương (H8) |
| Tên thần vị | Người chơi tự gõ; có 5 gợi ý bấm để điền (theo võ hồn chính, võ hồn song sinh, định vị, hồn thú của hồn hoàn mạnh nhất, nhóm võ hồn; không trùng thần vị trong truyện) |

**Nhập hành động bằng chữ (đã làm 2026-12-07; `src/core/lenh.ts`, `src/core/lenh_ai.ts`, test `tests/lenh.test.ts`; dùng cho cả hai thế giới):**

User chốt: giữ các nút, thêm ô nhập; game tự hiểu lệnh, câu không hiểu thì hỏi Ollama trên máy nếu đang bật.

| Phần | Luật |
|---|---|
| Ô nhập | Dưới thanh tu vi / hồn lực ở bảng bên phải, Enter hoặc nút Làm. Chữ đang gõ giữ qua mỗi lần trang vẽ lại. Dưới ô hiện "Hiểu: …" và kết quả từng việc |
| Hiểu câu | Bỏ dấu khi so (gõ không dấu vẫn hiểu). Tách việc theo "và", "rồi", "sau đó", "xong", dấu phẩy. Động từ đứng sớm nhất trong câu quyết định việc: đi đến, tìm/gặp, làm quen, luận bàn, tặng quà, mời vào đội, kết đạo lữ, giải độc, tu luyện/bế quan/ngồi thiền, tĩnh dưỡng, săn (vừa vòng), dò xét, nhập học, gia nhập, hấp thu / để tan hồn hoàn, mua, dùng. Tên nơi (kể cả tên học viện, tông môn và tên gọi tắt như "Nặc Đinh học viện"), tên người (đã quen, hoặc nhân vật truyện đang lộ diện), tên vật. Số năm: "2 năm", "3 tháng", "nửa năm", "ba năm". Việc thiếu người thì dùng người vừa nhắc ("tìm Tiểu Vũ và làm quen"). Chỉ gõ tên nơi là đi tới, tên người là đi tìm |
| Làm | Gọi đúng lệnh của nút tương ứng (cùng luật, cùng thời gian). Việc với người ở nơi khác thì tự đi tới chỗ người ấy trước. Dừng khi một việc không làm được (báo lý do), khi vào trận, hoặc khi có chuyện cần chọn; báo các việc còn lại chưa làm |
| Chưa biết đường | Luật khám phá giữ nguyên (chỉ đi qua nơi đã tới): đi tới nơi đã biết gần đích nhất rồi báo dò xét tìm đường tiếp |
| Ollama | Còn phần chưa hiểu thì hỏi Ollama ở localhost:11434 (ưu tiên model Qwen, không có thì model đầu tiên; chờ tối đa 90 giây): viết lại thành câu lệnh mẫu với tên nơi, tên người lấy đúng trong danh sách, rồi hiểu lại. Không có Ollama thì gợi ý câu mẫu. Chơi từ link GitHub Pages thì Ollama phải cho phép nguồn ấy: biến môi trường `OLLAMA_ORIGINS=https://duchx2404.github.io` rồi khởi động lại Ollama |
| Song Thần | Ở Gia Lăng Quan khi Võ Hồn Đế Quốc còn, đã qua trọn Cửu Khảo. Trận 1: Thiên Nhận Tuyết (nàng theo người chơi thì Thiên Đạo Lưu). Trận 2: người ngồi ghế Giáo Hoàng (Bỉ Bỉ Đông; bà theo người chơi thì người kế ghế; trùng người trận 1 thì người kế tiếp: Kim Ngạc, Nguyệt Quan, Quỷ Mị, Thiên Đạo Lưu). Chiến đội và đạo lữ vào trận được. Thua là chết |
| Thần vị | Thiên Nhận Tuyết (Thiên Sứ Thần) và Bỉ Bỉ Đông (La Sát Thần) mang thần lực ngang Hải Thần chi quang đủ thân hòa 115% (+34,5%); người đánh thay không có thần vị thì không. Đo (một mình, có Tam Xoa Kích, chưa tính hồn hoàn +5 vạn năm): cấp 85 thắng trận 1 10/10, trận 2 3/10; cấp 90 trận 2 8/10; cấp 95 10/10 |
| Thắng | Giáo Hoàng tử trận, Võ Hồn Đế Quốc tan (cờ `de_quoc_tan`, bản đồ đổi lại), cờ `than_vi = hai_than` để H8 dùng, tin lớn |

Song Thần và hộ giá đều "thua là chết chắc" (cờ `chet` của trận: không có may giữ một hơi thở như trận sinh tử thường).

**Nhánh Võ Hồn Điện (đã làm 2026-12-06; `src/core/de_tu.ts`, `src/core/la_sat.ts`, test `tests/vo_hon_dien.test.ts`):**

User chốt: thức tỉnh mãn hồn lực hoặc võ hồn Đỉnh cấp thì luôn được mời làm đệ tử Bỉ Bỉ Đông (tự chọn), được đủ bốn quyền lợi, vẫn đi học viện được; cứu bà chỉ cần là người Võ Hồn Điện, bằng chuỗi việc và một trận; cứu được thì đế quốc vẫn lập, người chơi đứng về phía bà; Lam Điện vẫn bị diệt.

| Phần | Luật |
|---|---|
| Lời mời | Tiên thiên từ 10 hoặc võ hồn (chính hay song sinh) Đỉnh cấp, không phải hồn thú hóa hình, Bỉ Bỉ Đông còn theo truyện: trong năm 1000 có khung "Sứ giả Võ Hồn Điện" ở mọi nơi. Nhận (1 tháng) hoặc từ chối; đang ở tông khác thì phải rời trước |
| Đệ tử | Vào Võ Hồn Điện ngay (Hồn sư phục vụ, bỏ yêu cầu cấp 21), về Võ Hồn Thành. Bỉ Bỉ Đông hảo cảm ít nhất 60. Ở cùng chỗ với thầy: tốc tu ×1,2 (đề xuất). Đồng môn Hồ Liệt Na, Tà Nguyệt, Diễm quen sẵn, đã kết giao, mời vào chiến đội được. "Thầy dẫn đi săn" như thầy học viện, thầy là Giáo Hoàng, không tốn cống hiến. Rời Võ Hồn Điện thì thôi làm đệ tử |
| Cứu Bỉ Bỉ Đông | Người Võ Hồn Điện, ở Võ Hồn Thành, trước năm 1016. Bước 1 "Xin diện kiến Giáo Hoàng" (1 tháng): bà kể La Sát Thần đang ăn dần tâm trí. Bước 2, một trong hai cách (user chốt giữ cả hai) |
| Cảm hóa | Hảo cảm của bà 100, không cần cỏ, không đánh. Ở bên bà 1 năm, hút La Sát chi khí sang người mình; thương thế 50, mất 5 năm thọ (cái giá là đề xuất). Bà tỉnh |
| Vào thức hải | Đốt một Hóa Sát Thảo, một mình đánh La Sát thần niệm cấp 70 (đề xuất), không chết, chỉ một lần. Đo: cấp 65 thắng 7/10, cấp 70 trở lên 10/10. Thắng: bà tỉnh, hảo cảm 100. Thua: thần niệm nuốt hẳn tâm trí bà, truyện như cũ, không còn cách nào |
| Hóa Sát Thảo | Cỏ mới, không có trong nguyên tác (user chọn tên và nơi): mọc quanh Băng Hỏa Lưỡng Nghi Nhãn ở Lạc Nhật Sâm Lâm. Hái như tiên thảo Băng Hỏa (phải có ơn với Độc Cô Bác), mỗi năm một nắm, 1 tháng, chịu độc hoa vòng ngoài; không héo, bán được 20 kim |
| Hộ giá ở Song Thần | Đã cứu bà, Đường Tam mang Hải Thần tới Gia Lăng Quan (1019 tới 1019,5): nút "Đứng về phía Giáo Hoàng". Địch: Đường Tam (thần lực Hải Thần +36%), Đường Hạo và Tiểu Vũ nếu có mặt. Phe ta: Bỉ Bỉ Đông (La Sát Thần +36%), Thiên Nhận Tuyết (Thiên Sứ Thần +36%) nếu có mặt, chiến đội, đạo lữ. Thua là chết. Đo (một mình cùng hai nàng): cấp 75 0/10, cấp 85 3/10, cấp 95 10/10 |
| Thắng | Đường Tam tử trận, Bỉ Bỉ Đông sống, Võ Hồn Đế Quốc đứng vững (không tan), tin lớn. Không có mặt thì Song Thần như truyện (bà tử trận dù đã tỉnh) |

Chưa làm: sau khi đế quốc thắng (Thiên Đấu, Tinh La thế nào; Thần giới của Đường Tam); thần vị của người chơi phe Võ Hồn Điện ở H8.

Chưa làm ở H6d: phân điện Võ Hồn Điện trong đất Thiên Đấu, Tinh La vẫn mở trong thời chiến; người chơi chưa giữ được Lam Điện Tông (chưa có trận giữ tông); Thiên Đấu cung biến chưa đổi gì trên bản đồ.

Chưa làm ở H6c: giá hóa hình và thưởng hiến tế (H7 luân hồi); kẻ giết người chơi hóa hình lấy hồn hoàn, hồn cốt (người chơi chết là hết kiếp, chưa có ai "nhận"); NPC hóa hình khác ngoài Tiểu Vũ.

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
- Bảng mốc và bảng nhân vật (TONG_HOP.md mục 3, 4) dùng nguyên từ 2026-12-06 khi user bảo làm H6; đã vào game ở H6a (mục 0.6).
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
| H6 | Nhân vật sống, bảng mốc Đấu La 1 (H6a đã làm), nhận vai (H6b), hóa hình (H6c), bản đồ đổi theo biến cố (H6d); xem mục 0.6 |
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
