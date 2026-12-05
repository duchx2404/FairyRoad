// Sự kiện hồn sư, lô 2 phần B (tiền đề 26–50, user duyệt 2026-12-05).
// Rừng hồn thú (26–28), nơi hiểm (29–36), giữa đường (37–42), bế quan (43–46), người quen (47–50).
// Hiệu ứng như lô 1: lt = kim hồn tệ, tv = phần của một cấp hồn lực; đánh hồn thú ('thu') thắng thì hồn hoàn tự rơi.
// Cờ mới đặt trong file này (để đợt sau dùng):
//   co.khan_than_bien  đã khấn ở đền đá thờ thần biển ngoài đảo (hs_den_than_bien).
//   co.luc_den_bien    đã lục lọi đồ cúng trong đền thần biển (hs_den_than_bien).
//   co.chon_hon_su_co  đã chôn cất bộ xương hồn sư cổ mặc giáp trong hang (hs_xac_hon_su_co).
//   co.di_vat_co       đã lấy di vật (túi tiền, cuốn sổ) của hồn sư cổ ấy (hs_xac_hon_su_co).
// Chuỗi: hs_thu_nho -> hs_thu_nho_toi (tới nơi nhận thư).
import { c, E, k } from '../events/dsl.ts';

const D = { on: 'duong' as const };
const TU = { on: 'tu' as const };

export const LO2B = [
  // ---------- Rừng hồn thú ----------
  E('hs_bay_tho_san', 'Bẫy của thợ săn', { k: 'rung', r: [1, 10] },
    'Chân ngươi vừa đặt xuống lớp lá mục thì nghe "tách" một tiếng. Ngươi giật chân về kịp, hàm thép răng cưa đập vào nhau ngay chỗ mắt cá vừa đứng. Cái bẫy còn mới, xích buộc vào gốc cây, cạnh đó có dấu dao khắc của chủ bẫy.',
    k('Gỡ bẫy cho người sau khỏi dính', 'khi 10', 'Ngươi chèn cành khô vào hàm bẫy, tháo lò xo ra. Thép tốt, mang ra trấn bán được ít tiền. | lt+2', 'Lò xo bật ngược, hàm bẫy kẹp vào cổ tay ngươi. Gỡ được ra thì tay đã bầm tím. | th+10'),
    k('Ngụy trang lại, chờ hồn thú sa bẫy', 'luc 10 thu', 'Nửa đêm, một con hồn thú sa bẫy, vùng vẫy tới đứt xích. Ngươi lao ra kết liễu nó trước khi nó kịp thoát.', 'Con hồn thú giật đứt xích, mang cả cái bẫy lao vào ngươi. | th+12'),
    c('Tìm chủ bẫy báo một tiếng', 'Lần theo dấu dao khắc, ngươi gặp ông thợ săn già đang dựng lều. Ông cảm ơn, dặn ngươi những khúc rừng nào có bẫy, khúc nào có hồn thú dữ. | nghe+2')),

  E('hs_thu_me_giu_o', 'Hồn thú mẹ giữ ổ', { k: 'rung nui coc dong', r: [1, 10], dg: [1, 5] },
    'Dưới gốc cây đổ có cái ổ lót cỏ khô, mấy con hồn thú non chen nhau ngủ. Con mẹ nằm chắn trước cửa ổ, mắt mở trừng trừng nhìn về phía ngươi. Lông trên lưng nó dựng đứng, không lùi một bước.',
    k('Đánh con mẹ', 'luc 13 thu', 'Con mẹ đánh tới hơi cuối cùng, ngã xuống ngay trước cửa ổ. Lũ con non kêu một lúc rồi bò vào sâu trong hang.', 'Con thú giữ con hung gấp mấy lần thường. Nó quật ngươi văng vào gốc cây, rồi đứng yên chắn cửa ổ, không đuổi theo. | th+20'),
    c('Rút đi', 'Ngươi lùi từng bước, mắt không rời con mẹ. Tới khi khuất sau bụi cây, nó mới nằm xuống.')),

  E('hs_dem_canh_lua', 'Đêm canh lửa', { k: 'rung nui coc dong' },
    'Nửa đêm, đống lửa trại đã tàn còn đỏ than. Quanh trại có tiếng lá khô gãy, lúc bên trái, lúc sau lưng, như có thứ gì đang đi vòng. Ngoài tầm lửa, tối đen như mực.',
    k('Cầm đuốc ra xem', 'luc 10 thu', 'Một con hồn thú đói lao ra khỏi bóng tối. Ngươi đánh gục nó ngay rìa trại.', 'Con hồn thú vồ trúng vai ngươi, cắp mất túi lương khô rồi biến vào rừng. | th+12'),
    c('Đốt lửa thật to', 'Ngươi chất hết củi vào, lửa bùng lên sáng cả một khoảng. Tiếng động lùi xa dần. Ngươi ngồi thức tới sáng.'),
    k('Lặng lẽ dời trại', 'khi 10', 'Ngươi gói đồ trong bóng tối, đi ngược gió một quãng xa. Sáng ra quay lại xem, chỗ trại cũ bị cào nát. | nghe+1', 'Đi trong đêm, ngươi trượt chân xuống một con dốc đá. | th+8')),

  // ---------- Nơi hiểm ----------
  E('hs_bao_tuyet', 'Bão tuyết', { k: 'samac nui hang', dg: [4, 5] },
    'Trời đang trong bỗng xám lại. Gió đổi hướng, quất tuyết ngang mặt như cát, ba bước đã không thấy đường. Hơi lạnh xuyên qua áo, ngón tay bắt đầu mất cảm giác.',
    k('Đào hang tuyết trú bão', 'can 11', 'Ngươi khoét vào sườn tuyết một cái hốc vừa người, bịt cửa lại, ngồi vận hồn lực giữ ấm. Hai ngày sau bão tan, ngươi chui ra, người còn nguyên. | nam+0.05', 'Hốc tuyết sụp nửa chừng. Ngươi bới ra được, nhưng hai bàn chân đã bị lạnh cắn. | nam+0.05 th+14'),
    k('Cắm đầu đi tiếp', 'than 12', 'Ngươi nhắm theo hướng gió mà đi, tới được một khe đá khuất gió. Bão qua, ngươi thấy mình đã vượt xa hơn dự tính. | nghe+2', 'Ngươi đi vòng tròn trong bão. Tới khi trời quang thì đã lả đi, tay chân tím tái. | th+20'),
    c('Quay về đường cũ', 'Ngươi lần theo dấu chân mình khi tuyết chưa lấp hết. Đi lại từ đầu, mất mấy ngày, nhưng còn sống. | nam+0.05')),

  E('hs_tieng_hat_hang_bang', 'Tiếng hát trong hang băng', { k: 'samac nui hang', dg: [4, 5], r: [1, 10] },
    'Ở {noi} có cái hang băng, cửa hang treo đầy nhũ băng như răng. Từ trong sâu vọng ra tiếng hát, giọng đàn bà, chậm và buồn, không có lời. Giữa chốn này không thể có người ở.',
    k('Vào xem', 'luc 12 thu', 'Cuối hang là một con hồn thú trắng như tuyết, cổ họng phập phồng nhái tiếng hát. Dưới chân nó la liệt xương người. Ngươi hạ được nó trước khi nó kịp ngậm miệng.', 'Tiếng hát tắt ngang. Thứ trong bóng tối lao ra nhanh hơn ngươi nghĩ. Ngươi chạy ra khỏi hang với lưng áo rách toạc và máu đông thành băng. | th+20'),
    k('Đứng ngoài nghe cho kỹ', 'ngo 11', 'Nghe mấy lượt, ngươi nhận ra bài hát lặp lại y hệt từng hơi thở, như ai chép lại. Không phải người. Ngươi nhớ kỹ chỗ này rồi bỏ đi. | nghe+1', 'Càng nghe càng mê, chân ngươi tự bước vào cửa hang. Nhũ băng rơi trúng vai mới làm ngươi giật mình tỉnh lại. | th+8'),
    c('Bịt tai đi qua', 'Ngươi xé vạt áo nhét vào tai, cúi đầu đi thẳng. Tới khi khuất sau đồi tuyết, tiếng hát mới thôi đuổi theo.')),

  E('hs_luoi_bi_keo', 'Lưới bị kéo', { k: 'dao' },
    'Ngoài bãi, một chiếc thuyền đánh cá đang bị kéo giật ra khơi. Lưới căng như dây đàn, dưới nước có cái lưng đầy gai trồi lên rồi lặn xuống. Mấy ngư dân trên thuyền vừa kéo vừa la, mạn thuyền nghiêng tới sát mặt nước.',
    k('Nhảy lên thuyền đánh nó', 'luc 11 thu', 'Con hồn thú biển bị ngươi kéo lên khỏi nước, quẫy mấy cái rồi nằm im trên sàn thuyền. Ngư dân mừng rỡ, chia cho ngươi một phần mẻ cá bán được. | lt+3', 'Con thú quật đuôi hất ngươi xuống biển. Ngư dân phải ném dây kéo ngươi lên. | th+15'),
    c('Cắt lưới cứu thuyền', 'Ngươi rút dao cắt phăng dây lưới. Thuyền chồm lên, lật lại thẳng. Ngư dân tiếc tấm lưới mới đan, nhưng vẫn mời ngươi bữa cá nướng, kể cho nghe mấy hòn đảo quanh đây. | nghe+1'),
    c('Đứng trên bờ xem', 'Lưới đứt phựt, thuyền lật úp. Mấy người bơi được vào bờ, ướt sũng, đi qua ngươi không nói câu nào.')),

  E('hs_den_than_bien', 'Đền đá ngoài đảo', { k: 'dao' },
    'Trên mỏm đá ngoài {noi} có ngôi đền nhỏ xây bằng đá san hô, mái sụp một góc. Tượng thần biển bên trong mòn hết mặt, chân tượng phủ rêu xanh và vỏ sò. Không có ai giữ đền, chỉ có gió biển thổi qua khung cửa.',
    c('Vào khấn một lần', 'Ngươi phủi rêu chân tượng, thắp một nhánh cỏ khô thay hương, khấn cho đường biển yên. Lúc ra khỏi đền, gió đổi chiều, sóng lặng hẳn. | co.khan_than_bien'),
    k('Lục tìm trong đền', 'than 11', 'Sau bệ tượng có hốc đá, trong đó là mấy đồng kim hồn tệ kiểu cũ người xưa cúng, đã xỉn màu. | lt+6 co.luc_den_bien', 'Ngươi cạy bệ tượng, một mảng mái đá sụp xuống đập trúng lưng. | th+10 co.luc_den_bien'),
    c('Đi qua', 'Đền của người khác thờ, ngươi không động vào. Ngươi đi tiếp dọc bờ đá.')),

  E('hs_oc_dao', 'Ốc đảo giữa sa mạc', { k: 'samac', dg: [0, 3] },
    'Đi tới ngày thứ ba, bình nước của ngươi đã cạn. Phía trước, giữa những đụn cát, hiện ra một mảng xanh: mấy cây cọ, mặt nước lấp loáng. Nhìn lâu thì nó như đang rung rinh trong hơi nóng.',
    k('Đi tới', 'than 11', 'Ốc đảo có thật. Ngươi uống no nước, nằm dưới bóng cọ nghỉ hai ngày. Một đoàn lạc đà ghé qua, kể cho ngươi đường đi trong vùng. | th-8 nghe+1', 'Đi mãi mà mảng xanh cứ lùi xa. Tới chiều thì nó tan biến, còn ngươi đã lạc khỏi đường cũ. | nam+0.05 th+14'),
    c('Nghi ngờ, theo đường khác', 'Ngươi đi theo những cọc đá người trước dựng làm dấu. Đường xa hơn, khát cháy cổ, nhưng tới được giếng của một trạm buôn. | nam+0.05')),

  E('hs_xac_hon_su_co', 'Xác hồn sư cổ', { k: 'hang dong ditich' },
    'Sâu trong {noi}, ngươi soi đuốc thấy một bộ xương ngồi tựa vách, mặc bộ giáp kiểu cũ đã gỉ. Tay xương còn nắm một túi da, bên cạnh có cuốn sổ bọc vải dầu. Không biết người này nằm đây từ bao giờ.',
    c('Lấy di vật', 'Túi da đựng kim hồn tệ đúc kiểu xưa. Cuốn sổ ghi những nơi người ấy từng săn hồn thú, nét chữ mờ nhưng còn đọc được. | lt+6 nghe+2 co.di_vat_co'),
    c('Chôn cất tử tế', 'Ngươi đào huyệt ngay trong hang, đặt bộ xương nằm xuống cùng bộ giáp, lấp đất, xếp đá lên trên. Đốt nốt ngọn đuốc, ngươi đứng một lúc rồi đi. | khi+1 co.chon_hon_su_co'),
    c('Để yên', 'Người nằm đây đã chọn chỗ nằm của mình. Ngươi lặng lẽ quay ra.')),

  E('hs_dam_lay_doc', 'Đầm lầy độc', { k: 'dam' },
    'Đường cái vòng qua {noi} mất mấy ngày. Đường tắt thì đi thẳng qua đầm: nước đen sủi bọt, mùi tanh nồng, xác cá nổi trắng. Có mấy cọc gỗ cắm lối, không rõ ai cắm.',
    k('Lội qua đầm', 'can 11', 'Ngươi nín thở bước theo cọc gỗ, bùn ngập tới đùi. Qua được bờ bên kia thì da đỏ rát, nhưng tiết kiệm được mấy ngày đường.', 'Nửa đầm, chân ngươi sụt vào hố. Ngươi bò lên được thì người đã sưng tấy, sốt mấy ngày liền. | th+14'),
    c('Đi vòng', 'Đường vòng dài, nhưng khô ráo. Ngươi đi mất mấy ngày. | nam+0.05')),

  E('hs_hoi_nong_chan_nui', 'Hơi nóng dưới chân núi', { k: 'nui coc', dg: [2, 5] },
    'Dưới chân {noi}, đất ấm lên dưới đế giày. Đá ở đây đỏ sẫm, có chỗ nứt ra, hơi nóng phả lên làm mờ cả không khí. Cỏ cây quanh đó héo vàng thành một vệt dài chạy vào núi.',
    k('Tìm nguồn nhiệt', 'than 11', 'Theo vệt cỏ héo, ngươi tìm thấy một suối nước nóng trong khe đá. Ngâm mình mấy ngày, kinh mạch thông hẳn, vết thương cũ cũng đỡ. | th-10 tv+0.3', 'Ngươi giẫm phải lớp đá mỏng, chân thụt xuống chỗ đất nóng bỏng. | th+12'),
    k('Lần theo hơi nóng vào tận hang', 'luc 12 thu', 'Cuối hang, một con hồn thú hệ hỏa đang nằm ngủ trên đá đỏ, hơi thở phả ra lửa. Ngươi đánh khi nó chưa tỉnh hẳn, hạ được nó.', 'Con hồn thú tỉnh dậy, phun một luồng lửa kín cửa hang. Ngươi chạy ra với cả mảng lưng bỏng rộp. | th+20'),
    c('Tránh xa', 'Đất nóng là có chuyện. Ngươi đi đường khác, vòng qua chân núi.')),

  // ---------- Giữa đường ----------
  E('hs_chan_duong', 'Hồn sư chặn đường', { ...D, r: [1, 8] },
    'Giữa con đường vắng, một gã đứng chắn, sau lưng lơ lửng một vòng hồn hoàn vàng. Gã hất hàm về phía túi tiền của ngươi: "Đường này của ta. Qua thì nộp lộ phí."',
    c('Nộp tiền', 'Gã đếm tiền, cười khẩy, tránh sang một bên cho ngươi đi.', 'lt-5'),
    k('Đánh', 'luc 11 tu =Hồn_sư_chặn_đường', 'Gã nằm sóng soài giữa đường. Túi tiền gã cướp của người khác giờ thuộc về ngươi. | lt+8', 'Vòng hồn hoàn vàng của gã sáng lên, ngươi đỡ không nổi. Gã lục túi ngươi rồi đi. | th+18 lt-5'),
    k('Bỏ chạy', 'khi 11', 'Ngươi quay đầu chạy vào rừng, len qua bụi rậm. Gã đuổi một quãng rồi chửi đổng, bỏ về.', 'Gã đuổi kịp, đạp ngươi ngã sấp rồi giật túi tiền. | th+10 lt-5')),

  E('hs_xe_gay_truc', 'Xe gãy trục', { ...D },
    'Một chiếc xe hàng nằm nghiêng bên đường, trục bánh gãy đôi, hàng hóa đổ ra một đống. Ông thương nhân ngồi bệt dưới đất, nhìn quãng đường vắng tanh hai đầu. Thấy ngươi, ông đứng bật dậy: "Giúp ta một tay, ta trả công."',
    k('Nâng xe, thay trục', 'can 10', 'Ngươi gồng vai nâng thùng xe, ông lão chêm cây gỗ làm trục tạm. Tới trấn, ông trả công sòng phẳng, còn kể về mấy mối hàng ông sắp đi. | lt+5 nghe+1', 'Thùng xe trượt khỏi vai, đè lên chân ngươi. Cuối cùng vẫn sửa xong, ông lão trả công nhưng ngươi đi cà nhắc mấy hôm. | lt+3 th+8'),
    c('Chạy tới trấn gần gọi thợ', 'Ngươi đi nửa ngày đường gọi được thợ mộc. Ông thương nhân dúi vào tay ngươi ít tiền công chạy việc. | lt+2'),
    c('Đi tiếp', 'Ngươi gật đầu chào rồi đi qua. Sau lưng, ông lão lại ngồi bệt xuống.')),

  E('hs_thu_nho', 'Thư nhờ gửi', { ...D, one: true },
    'Dưới gốc cây bên đường, một người đưa thư nằm co ro, mặt đỏ bừng vì sốt. Thấy ngươi, người ấy móc trong ngực áo ra một lá thư dán kín: "Tháng này phải tới tay người nhận. Ta không đi nổi nữa. Ngươi mang giúp ta, địa chỉ ghi ngoài phong bì."',
    c('Nhận mang hộ', 'Ngươi cất lá thư vào ngực áo, đỡ người ấy tới chỗ có bóng mát, để lại bầu nước rồi lên đường. | sau.hs_thu_nho_toi:0.1-0.5'),
    k('Cõng người ấy tới trạm gần nhất', 'can 10', 'Ngươi cõng người đưa thư đi nửa ngày tới trạm dịch. Uống thuốc xong, người ấy tỉnh hẳn, tự mang thư đi, còn trả ngươi tiền công. | lt+3', 'Đường dài, người kia nặng. Tới trạm thì ngươi cũng mỏi rã rời, vai trầy một mảng. | th+6'),
    c('Từ chối', 'Thư của người lạ, ngươi không muốn dính vào. Ngươi đi tiếp.')),
  E('hs_thu_nho_toi', 'Người nhận thư', { chain: true, k: 'thon tran thanh kinh' },
    'Theo địa chỉ trên phong bì, ngươi tìm tới một căn nhà nhỏ ở {noi}. Người ra mở cửa là một bà cụ tóc bạc. Nhìn thấy lá thư, tay bà run lên: "Thư của thằng con ta. Nó đi lính ngoài biên ải, ba năm rồi không tin tức."',
    c('Trao thư rồi đi', 'Bà cụ ôm lá thư vào ngực, nhất định dúi cho ngươi mấy đồng tiền đi đường. | lt+3'),
    c('Đọc thư giúp bà', 'Bà không biết chữ. Ngươi đọc chậm từng dòng: con bà vẫn khỏe, đã lên chức, sang năm xin phép về. Bà khóc rồi cười, giữ ngươi lại ăn cơm, kể không ngớt về những nơi con bà từng viết thư về. | nghe+2')),

  E('hs_quan_tro_den', 'Quán trọ đen', { ...D },
    'Trời tối, ngươi ghé một quán trọ lẻ loi bên đường. Chủ quán niềm nở mang ra bình rượu nóng, nói là rượu nhà nấu, khách đi đường uống cho ấm bụng. Mấy bàn quanh đó đều trống, chỉ có tên tiểu nhị cứ đứng mãi ở góc nhìn sang.',
    k('Nhấp thử một ngụm', 'than 11', 'Rượu có vị đắng lẫn sau vị cay. Ngươi đặt chén xuống, nhìn thẳng chủ quán. Hắn tái mặt, quỳ xuống xin tha, móc tiền trả lại cho ngươi và những khách trước. | lt+5', 'Uống được nửa chén, đầu ngươi nặng trĩu. Tỉnh dậy đã nằm ngoài bãi cỏ, túi tiền nhẹ bẫng, quán trọ đóng cửa im lìm. | lt-10 th+4'),
    k('Lén đổi chén với chủ quán', 'khi 12', 'Chủ quán nâng chén mời, uống cạn, rồi gục xuống bàn ngáy khò khò. Tên tiểu nhị chạy mất. Ngươi ngủ một đêm yên ổn, sáng ra để chủ quán cho quan sai xử. | lt+3', 'Tên tiểu nhị thấy tay ngươi động, kêu lên. Chủ quán lật bàn, ngươi phải đánh một trận mới ra được khỏi quán. | th+10'),
    c('Không uống rượu của quán lạ', 'Ngươi bảo mình không biết uống, xin một bát nước lã, ngủ ngồi cạnh cửa sổ tới sáng rồi đi sớm.')),

  E('hs_tram_gac', 'Trạm gác biên giới', { ...D },
    'Đường bị chặn bởi một trạm gác bằng gỗ, cờ đế quốc phần phật trên nóc. Lính gác đứng chặn, lật từng bọc hành lý của người qua lại. Tên đội trưởng gõ roi vào lòng bàn tay: "Giấy tờ. Không có thì nộp tiền qua trạm."',
    c('Đưa huy chương hồn sư', 'Tên đội trưởng nhìn huy chương của Võ Hồn Điện, đổi giọng ngay, vẫy tay cho ngươi qua trước hàng người. Còn chỉ cho ngươi lối tắt tới thành kế tiếp. | nghe+1', '', { flag: 'huy_chuong' }),
    c('Nộp tiền qua trạm', 'Tên đội trưởng đếm tiền, nhét vào túi riêng, phẩy tay cho qua.', 'lt-3'),
    c('Đi đường vòng', 'Ngươi quay lại, men theo đường mòn của dân buôn lậu băng qua núi. Mất mấy ngày, nhưng không tốn đồng nào. | nam+0.05')),

  E('hs_doan_hanh_huong', 'Đoàn hành hương', { ...D },
    'Một đoàn người dài dằng dặc đi trên đường, áo trắng, tay cầm gậy, đi bái Võ Hồn Thành. Có ông lão chống gậy, có đàn bà bế con, có cả mấy hồn sư trẻ đi theo hộ tống. Họ vừa đi vừa hát, gặp ai cũng mời đi cùng.',
    c('Đi cùng một đoạn', 'Mấy ngày đi chung, đêm nào cũng ngồi quanh lửa nghe người ta kể chuyện quê mình, chuyện những thành đã qua, những bãi săn hồn thú có tiếng. | nam+0.05 nghe+3'),
    k('Đi cùng, đỡ đần người già', 'can 10', 'Ngươi gánh hộ đồ cho mấy cụ già suốt chặng đường. Các cụ quý ngươi, kể hết những nơi mình biết, lúc chia tay còn góp tiền cảm ơn. | nam+0.05 nghe+3 lt+2', 'Gánh nặng, đường dài, ngươi trẹo lưng giữa chừng. Dù vậy, chuyện các cụ kể cũng nghe được kha khá. | nam+0.05 nghe+2 th+6'),
    c('Chào rồi đi trước', 'Ngươi rảo bước vượt qua đoàn người. Tiếng hát còn vọng theo một quãng xa.')),

  // ---------- Bế quan ----------
  E('hs_giac_mo_vo_hon', 'Giấc mơ võ hồn', { ...TU, r: [1, 10] },
    'Đang bế quan, ngươi thiếp đi lúc nào không biết. Trong mơ, võ hồn của ngươi hiện ra trước mặt, to lớn và rõ ràng hơn bất cứ lúc nào. Nó cất tiếng, giọng giống hệt giọng ngươi: "Ngươi dùng ta như dùng một món đồ. Ngươi có biết ta là gì không?"',
    k('Hỏi lại nó', 'ngo 12', 'Hai bên nói chuyện suốt giấc mơ. Tỉnh dậy, ngươi không nhớ hết lời, nhưng hồn lực chạy theo võ hồn trơn tru như nước xuôi dòng. | tv+0.6', 'Ngươi hỏi mà nó không đáp nữa, chỉ nhìn ngươi rồi tan đi. Tỉnh dậy, ngực ngươi nặng trĩu. | tv+0.1'),
    c('Tỉnh dậy, coi như một giấc mơ', 'Ngươi mở mắt, uống ngụm nước, ngồi tu tiếp. Giấc mơ nhạt dần.')),

  E('hs_ke_la_luc_do', 'Kẻ lạ lục đồ', { ...TU },
    'Đang lúc hồn lực vận hành tới khúc quan trọng, ngươi nghe tiếng sột soạt bên cạnh. Hé mắt nhìn, một bóng người gầy gò đang lục bọc hành lý của ngươi, tay đã nắm được túi tiền.',
    k('Dừng tu, đuổi theo', 'luc 10 tu tha =Kẻ_trộm', 'Kẻ trộm bị ngươi đè xuống đất, trả lại túi tiền, còn móc ra nộp thêm mấy đồng của mình để được tha. | lt+3', 'Kẻ trộm nhanh tay hơn ngươi tưởng, đạp ngươi ngã rồi chạy mất cùng túi tiền. Hồn lực đang chạy dở cũng tán loạn. | th+10 lt-5'),
    c('Mặc kệ, tu tiếp', 'Ngươi nhắm mắt lại, dẫn hồn lực đi hết vòng. Kẻ trộm mang túi tiền đi, nhưng buổi tu không đứt. | lt-5 tv+0.3')),

  E('hs_hon_hoan_cong_huong', 'Hồn hoàn cộng hưởng', { ...TU, r: [2, 10] },
    'Giữa buổi bế quan, các vòng hồn hoàn quanh người ngươi tự hiện ra, rung lên cùng một nhịp. Tiếng ù ù vang trong đầu, hồn lực bị kéo đi theo nhịp ấy, nhanh dần.',
    k('Thuận theo nhịp rung', 'ngo 12', 'Ngươi thả lỏng, để hồn lực chạy theo nhịp hồn hoàn. Khi tiếng rung lắng xuống, các vòng như khớp vào nhau chặt hơn. | tv+0.8', 'Nhịp rung lệch đi, các vòng kéo hồn lực về mấy phía. Ngươi nôn ra một ngụm máu. | th+15 tv+0.1', 'Được nửa chừng thì nhịp rung đứt. Ngươi giữ được một phần. | tv+0.4 th+6'),
    c('Ép dừng lại', 'Ngươi nghiến răng thu hồn lực về, các vòng hồn hoàn tắt dần. Đầu còn ù mấy ngày, nhưng không sao. | th+4')),

  E('hs_be_quan_qua_lau', 'Bế quan quá lâu', { ...TU },
    'Ngươi mở mắt, nhìn xuống tay mình: gầy rộc, da khô, móng dài. Mắt nhìn ra cửa thấy mờ mờ như qua làn sương. Không nhớ đã bao lâu rồi chưa ăn một bữa tử tế.',
    c('Nghỉ ngơi cho lại sức', 'Ngươi ăn uống, ngủ đủ, ra ngoài đi lại mấy tuần. Mắt sáng lại, người đầy đặn lên. | nam+0.1 th-10'),
    k('Ép tu tiếp', 'can 12', 'Ngươi cắn răng ngồi thêm một tháng. Người tàn tạ nhưng hồn lực tiến thêm một đoạn. | tv+0.6 th+10', 'Thân thể không chịu nổi. Ngươi ngất đi giữa buổi tu, tỉnh dậy thì hồn lực rối loạn. | th+20 tv+0.1')),

  // ---------- Người quen ----------
  E('hs_ru_di_san', 'Rủ đi săn', { who: { quen: true, here: true, hc: [0, 100] }, r: [1, 10], k: 'thon tran thanh kinh quan', cd: 20 },
    '{npc} tìm tới ngươi ở {noi}, vai đeo cung, lưng giắt dao: "Ngoài rừng mới phát hiện một con hồn thú hợp niên hạn. Một mình ta không dám, hai người thì vừa. Đi không?"',
    k('Đi cùng', 'luc 11 thu', 'Hai người chia nhau vây đánh, cuối cùng ngươi ra đòn kết liễu. {npc} cười, vỗ vai ngươi, nhường ngươi hồn hoàn. | nam+0.05 hc+10', 'Con hồn thú mạnh hơn lời đồn. {npc} kéo ngươi chạy ra khỏi rừng, hai người cùng thở dốc. | nam+0.05 th+12 hc+5'),
    c('Góp tiền lương khô, không đi', '{npc} cầm tiền, hơi tiếc, nhưng vẫn cảm ơn. | hc+2', 'lt-2'),
    c('Từ chối', '{npc} gãi đầu, đi tìm người khác. | hc-2')),

  E('hs_ty_thi_ban_cu', 'Tỷ thí bạn cũ', { who: { quen: true, here: true, hc: [0, 100] }, r: [1, 10], k: 'thon tran thanh kinh quan', cd: 20 },
    'Gặp lại ngươi ở {noi}, {npc} nhìn ngươi từ đầu tới chân, cười: "Lâu không gặp, để xem ngươi tiến tới đâu. Đánh một trận, điểm tới là dừng, không ai mất mạng."',
    k('Nhận lời', 'luc 11 tu tha', 'Trận đấu xong, {npc} ngồi bệt xuống đất, thở hổn hển mà cười rất vui. Tối đó hai người ngồi uống rượu, bàn mãi từng đòn. | hc+8', '{npc} thu tay, đỡ ngươi dậy: "Ngươi còn phải luyện nhiều." Rồi chỉ cho ngươi chỗ hở trong cách đánh. | hc+5'),
    k('Đề nghị đánh chậm, vừa đánh vừa chỉ', 'ngo 11', 'Hai người ra từng đòn chậm rãi, ai thấy chỗ hở của người kia thì nói ra. Cả hai đều học được. | tv+0.2 hc+6', '{npc} chê đánh vậy chán quá, đánh được mấy đòn thì bỏ. | hc+1'),
    c('Từ chối khéo', '"Lần sau." {npc} nhún vai, không ép. | hc-1')),

  E('hs_quen_hong_vong', '{npc} hấp thu hồn hoàn hỏng', { life: ['that_bai'], cd: 2 },
    'Tin tới tai ngươi: {npc} hấp thu hồn hoàn thất bại, hồn hoàn vỡ ngay trong người, kinh mạch tổn thương, đang nằm liệt giường.',
    k('Tới thăm', 'ngo 11', 'Ngươi ngồi bên giường nghe {npc} kể lại lúc hồn hoàn vỡ ra. Kể xong, {npc} nắm tay ngươi: "Đừng tham niên hạn như ta." | nam+0.05 hc+15', 'Ngươi tới, nhưng {npc} không muốn ai thấy mình lúc này, chỉ nói vài câu rồi quay mặt vào tường. | nam+0.05 hc+6'),
    c('Gửi tiền mua thuốc', 'Người nhà {npc} nhận tiền, nhắn lại lời cảm ơn. | hc+8', 'lt-5'),
    c('Thôi', 'Ngươi nghe rồi để đó. Chuyện của người ta, ngươi cũng không làm được gì. | hc-4')),

  E('hs_vieng_nguoi_quen', 'Viếng {npc}', { life: ['qua_doi'], cd: 1 },
    'Có người nhắn tin tới: {npc} đã mất. Đám tang làm ở quê nhà, người trong vùng kéo tới đông.',
    c('Tới viếng', 'Ngươi thắp hương trước linh cữu {npc}. Người nhà nhận ra ngươi, đưa cho ngươi tấm bản đồ {npc} vẽ tay những bãi săn từng tới: "Người dặn, bạn cũ tới thì đưa." | nam+0.05 nghe+2'),
    c('Gửi lời phúng viếng', 'Ngươi nhờ người mang lời viếng cùng chút tiền phúng tới nhà {npc}. Đêm ấy ngươi ngồi một mình rất lâu.', 'lt-3'),
    c('Gửi lời', 'Ngươi gửi vài dòng chia buồn. Đường xa, không về kịp.')),
];
