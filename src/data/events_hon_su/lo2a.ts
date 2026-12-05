// Sự kiện hồn sư, lô 2 phần A (tiền đề 1–25, user duyệt 2026-12-05).
// Hiệu ứng như bên tu tiên (src/data/events/dsl.ts): lt = kim hồn tệ, tv = phần của một cấp hồn lực.
// Không dùng tm, vat., sach. Đánh hồn thú ('thu') thắng thì hồn hoàn tự rơi ra.
// Cờ mới:
//   co.vo_hon_dien  đã nhận làm hồn sư phục vụ Võ Hồn Điện (hs_vhd_chieu_mo). Bổng lộc 5 kim hồn tệ mỗi tháng (passTime trong cultivation.ts).
//   co.tru_vat      có hồn đạo khí trữ vật mua của thương nhân Nhật Nguyệt (hs_hon_dao_khi). Về sau dùng để giữ tiên thảo lâu không héo.
// Cờ đã có dùng lại: hoc_vien (điều kiện của hs_ty_thi_hoc_vien).
import { c, E, k } from '../events/dsl.ts';

export const LO2A = [
  // ---------- Thôn, trấn ----------
  E('hs_le_thuc_tinh_phu', 'Lễ thức tỉnh năm sau', { k: 'thon tran', r: [1, 11], age: [8, 80] },
    'Chấp sự Võ Hồn Điện về {noi} làm lễ thức tỉnh cho lứa trẻ sáu tuổi năm nay. Biết trong thôn có hồn sư, ông nhờ ngươi giữ trật tự, dắt từng đứa vào vòng sáu viên đá. Tới đứa con út nhà thợ mộc, ánh sáng bùng lên trong tay nó thành một con hạc băng trắng muốt, hơi lạnh phả ra tận cửa. Cha mẹ nó tái mặt, kéo tay áo ngươi: "Người ta có bắt nó đi không?"',
    c('Báo cho chấp sự', 'Chấp sự đo đi đo lại, mắt sáng rỡ, ghi tên đứa nhỏ vào trang riêng. Ông hứa Võ Hồn Điện sẽ trợ cấp cho nhà nó, rồi dúi cho ngươi mấy đồng tiền công. Lúc ngươi đi, mẹ nó vẫn ôm chặt nó không buông. | lt+3'),
    k('Khuyên gia đình giữ kín', 'than 11', 'Ngươi đứng chắn trước vòng đá, nói to rằng võ hồn đứa nhỏ chỉ là con chim trắng thường. Chấp sự đang bận ghi sổ, gật đầu cho qua. Tối đó cha nó mang sang biếu ngươi một cái ghế gỗ mới đóng. | khi+1', 'Chấp sự không dễ lừa. Ông nhìn con hạc băng rồi nhìn ngươi, lạnh giọng: "Hồn sư mà che giấu võ hồn với Võ Hồn Điện à?" Ông vẫn ghi tên đứa nhỏ, còn ngươi bị phạt tiền. | lt-3'),
    c('Đứng ngoài', 'Chuyện nhà người ta, ngươi không xen vào. Ngươi tiếp tục dắt đứa kế tiếp vào vòng đá.')),

  E('hs_thu_xuong_nui', 'Hồn thú xuống núi', { k: 'thon tran', r: [1, 7] },
    'Mùa đông năm nay tuyết dày, trong núi hết mồi. Ba đêm liền, một con hồn thú trăm năm mò xuống {noi}, phá chuồng lợn, tha gà, để lại dấu móng sâu hoắm trên nền tuyết. Trưởng thôn tới gõ cửa nhà ngươi, mắt thâm quầng.',
    k('Rình đánh nó', 'luc 11 thu', 'Nửa đêm nó lại tới. Ngươi lao ra, quần nhau với nó giữa sân phơi tới khi nó gục. Sáng ra cả thôn kéo tới xem, góp mỗi nhà một ít tiền tạ ơn. | lt+3', 'Nó khỏe hơn ngươi tưởng. Ngươi bị hất văng vào bờ rào, nó tha thêm một con lợn rồi biến vào núi. | th+15'),
    k('Bày bẫy', 'than 11', 'Ngươi rắc máu gà dẫn đường, chôn hố chông ngay lối nó hay đi. Đêm sau nó sập bẫy, vùng vẫy tới sáng rồi chết. Dân thôn lột da bán, chia cho ngươi một phần. | lt+2 nam+0.05', 'Nó đánh hơi được bẫy, đi vòng qua, phá luôn chuồng nhà bên cạnh. Ngươi mất mấy đêm thức trắng mà không được gì. | nam+0.05'),
    c('Báo quan', 'Ngươi lên trấn báo quan. Nửa tháng sau mới có hai lính tới, đi một vòng rồi về. Hết đông, con thú tự lên núi, thôn mất bảy con lợn.')),

  E('hs_nho_vo_hon', 'Nhờ võ hồn làm việc', { k: 'thon tran', r: [1, 6] },
    'Ở {noi}, ai cũng biết nhà ngươi có hồn sư. Sáng nay trước cửa đã có ba người đứng đợi: bà cụ đau lưng mấy tháng không đứng thẳng nổi, ông chủ ruộng cần người kéo cày khi trâu ốm, và chị nấu cỗ cho đám giỗ ngày mai cần thêm tay. Họ nhìn ngươi, ngại ngùng mà mong.',
    c('Giúp không công', 'Ngươi dùng võ hồn làm việc cả ngày, từ bờ ruộng tới gian bếp. Tối về mệt rã người, nhưng từ đó đi đâu trong thôn cũng có người chào, có chuyện gì lạ cũng có người kể cho ngươi. | nam+0.1 nghe+1 khi+1'),
    c('Giúp nhưng lấy tiền', 'Ngươi nói giá rõ ràng, người ta trả không mặc cả. Việc xong, túi rủng rỉnh, chỉ là lúc chào nhau đã không còn thân như trước. | nam+0.1 lt+4'),
    c('Từ chối', 'Võ hồn để tu luyện, không phải để kéo cày. Ngươi đóng cửa lại. Ba người đứng thêm một lúc rồi về.')),

  E('hs_dam_cuoi', 'Đám cưới trong thôn', { k: 'thon tran', r: [1, 11], age: [12, 80] },
    'Nhà trưởng thôn {noi} gả con gái, rạp dựng kín cả sân đình. Người ta mời ngươi ngồi mâm trên, cạnh các cụ già và ông lý trưởng, vì trong thôn hiếm khi có hồn sư dự cỗ. Rượu nếp rót tràn chén, ai cũng muốn tới mời ngươi một ly.',
    c('Mừng một phong quà hậu', 'Ngươi đặt phong bao lên khay, nhà trai nhà gái đều đứng dậy cúi chào. Các cụ già kể cho ngươi nghe chuyện khắp vùng tới tận khuya. | nghe+2 khi+1', 'lt-2'),
    k('Uống tới say', 'can 11', 'Ngươi nhận hết các chén mời mà vẫn đứng vững, cả rạp vỗ tay. Mấy tay buôn bàn bên kéo ngươi sang, kể chuyện đường xá các nơi. | nghe+2', 'Tới chén thứ hai mươi thì ngươi gục xuống mâm. Sáng ra mới biết mình đã ngã vào nồi canh, cả thôn còn kể mãi. | th+3'),
    c('Chúc rồi về sớm', 'Ngươi nâng một chén chúc cô dâu chú rể, ngồi một lúc cho phải phép rồi xin về. Đường làng tối, tiếng trống đám cưới vẳng theo sau lưng.')),

  E('hs_lu_quet', 'Lũ quét', { k: 'thon tran', r: [1, 11] },
    'Mưa trút ba ngày không ngớt. Giữa đêm, một tiếng ầm từ phía núi, rồi nước đỏ ngầu đổ ập vào {noi}, cuốn theo cả cây lẫn đá. Tiếng người kêu cứu từ những mái nhà thấp, còn kho lúa chung của cả thôn nằm ngay chỗ trũng.',
    k('Lội ra cứu người', 'can 12', 'Ngươi bám dây, bơi từ mái nhà này sang mái nhà khác, lôi được sáu người lên chỗ cao. Sáng ra, ai trong thôn nhìn ngươi cũng rưng rưng. | khi+1 th+5', 'Nước xiết hơn ngươi tưởng. Ngươi cứu được một đứa nhỏ thì bị gỗ trôi đập vào ngực, trôi xa cả dặm mới bám được bờ. | th+20', 'Ngươi cứu được hai người rồi kiệt sức, bị nước quăng vào gốc cây. | th+12'),
    k('Giữ kho lúa', 'can 11', 'Ngươi chất bao đất chắn cửa kho, chống vai giữ tấm vách suốt đêm. Lúa của cả thôn còn nguyên, mùa đói năm ấy không ai chết. Trưởng thôn trả công ngươi. | lt+4 th+5', 'Tấm vách đổ sập đè lên người ngươi. Lúa trôi mất một nửa. | th+15'),
    c('Lo thân trước', 'Ngươi chạy lên đồi, ngồi co ro dưới mưa tới sáng. Nước rút, thôn tan hoang. Người ta không nói gì với ngươi, chỉ là không nhìn ngươi nữa.')),

  E('hs_bua_nang_pham', 'Bùa nâng phẩm võ hồn', { k: 'thon tran cho', r: [1, 11] },
    'Một gã đàn ông áo gấm bày sạp giữa {noi}, trên sạp toàn những miếng gỗ khắc hoa văn, buộc chỉ đỏ. Hắn rao: "Bùa nâng phẩm võ hồn! Đeo đủ trăm ngày, võ hồn cuốc xẻng cũng hóa đao kiếm!" Mấy nhà nghèo có con võ hồn phế bán cả gà, cả thóc để mua một miếng.',
    k('Vạch mặt hắn', 'than 11', 'Ngươi bẻ đôi một miếng bùa ngay trước mặt mọi người: trong ruột chỉ là gỗ mục bôi bột vàng. Ngươi nói rõ võ hồn đã thức tỉnh thì không bùa nào đổi được. Dân xúm lại đòi tiền, gã kia vứt cả túi bạc rồi bỏ chạy. | khi+1', 'Gã kia mồm mép hơn ngươi. Hắn bảo ngươi là hồn sư nhà giàu không muốn người nghèo đổi đời, dân nghe hắn mà xì xào nhìn ngươi.'),
    c('Đòi chia phần', 'Ngươi kéo hắn ra sau sạp, nói nhỏ vài câu. Hắn nhìn hồn lực của ngươi, chép miệng rồi đưa ra một túi bạc. Chiều đó hắn còn bán đắt hơn, vì có hồn sư đứng cạnh. | lt+5'),
    c('Mặc kệ', 'Người ta tự bỏ tiền ra mua, chuyện không phải của ngươi. Ngươi đi qua sạp, không ngoảnh lại.')),

  E('hs_tre_xin_theo', 'Đứa trẻ xin theo', { k: 'thon tran', r: [3, 11], age: [18, 90] },
    'Một đứa bé chừng tám tuổi, áo vá vai, đứng chặn ngươi ở đầu {noi}. Nó kể năm ngoái làm lễ thức tỉnh, có hồn lực hai cấp, nhưng nhà không có tiền cho đi học viện. "Cho cháu theo học. Cháu gánh nước, nấu cơm, việc gì cũng làm."',
    c('Nhận nó', 'Ngươi ở lại {noi} nửa năm, dạy nó cách ngồi thở cho hồn lực chạy đều, cách nhìn dấu chân hồn thú. Dạy người khác, chính ngươi cũng thấy rõ hơn những chỗ trước nay mình làm theo thói quen. Lúc ngươi đi, nó đứng ở đầu thôn rất lâu. | nam+0.5 ngo+1 sau.hs_tre_xin_theo_gap:6-12'),
    c('Chỉ dạy vài điều', 'Ngươi ngồi với nó một buổi chiều, dặn nó mấy điều cốt lõi: tu luyện đều mỗi ngày, vòng hồn hoàn đầu đừng tham niên hạn. Nó gật đầu, nhắc lại từng chữ. | nam+0.05'),
    c('Từ chối', 'Ngươi còn chưa lo xong đường của mình. Ngươi bảo nó về đi. Nó không khóc, chỉ cúi đầu rồi quay lưng.')),
  E('hs_tre_xin_theo_gap', 'Người học trò năm ấy', { chain: true },
    'Một hồn sư trẻ trên áo đeo ba vòng hồn hoàn bước tới chắp tay trước mặt ngươi. Phải nghe nó nhắc tới {cu} ngươi mới nhận ra đứa bé áo vá vai năm nào. Giờ nó đã là hồn sư có tiếng trong vùng, nhận việc săn thuê cho cả thành.',
    c('Ngồi uống với nhau một chén', 'Nó kể những năm tự mò mẫm, kể vòng hồn hoàn đầu lấy đúng như lời ngươi dặn. Lúc chia tay, nó đưa ngươi túi tiền và chỉ cho mấy nơi săn tốt nó mới dò ra. | lt+8 nghe+3'),
    k('Cùng nó đi săn một chuyến', 'luc 11 thu', 'Thầy trò phối hợp như chưa từng xa nhau. Con hồn thú ngã xuống, nó cười: "Vẫn là thầy ra tay đẹp nhất." | tv+0.2', 'Con hồn thú khỏe hơn hai người tưởng. Nó cõng ngươi ra khỏi rừng, cũng như ngày trước ngươi dắt nó. | th+12')),

  E('hs_gieng_hon_thu', 'Giếng có hồn thú', { k: 'thon tran', r: [2, 9] },
    'Giếng chung của {noi} mấy hôm nay nước đục ngầu, tanh mùi bùn. Có người thả gàu xuống thì dây bị giật đứt phựt. Đêm qua có đứa trẻ thấy một đôi mắt xanh lè dưới đáy giếng. Cả thôn phải đi gánh nước ngoài sông cách nửa canh giờ.',
    k('Xuống giếng đánh nó', 'luc 12 thu', 'Dưới nước tối và chật, ngươi phải nín thở mà đánh. Cuối cùng xác nó nổi lên, nước giếng mấy ngày sau trong lại. Dân thôn biếu ngươi tiền. | lt+3', 'Nó quấn lấy ngươi dưới đáy giếng. Ngươi vùng được lên miệng giếng, phổi đầy nước, người bầm dập. | th+16'),
    k('Dụ nó ra', 'than 11', 'Ngươi treo một con gà sống trên miệng giếng, rải vệt máu dẫn ra tận bờ sông. Nửa đêm nó trườn lên theo vệt máu, thấy sông rộng thì bỏ đi luôn, không quay lại nữa. | nam+0.05', 'Nó không mắc mưu. Ngươi canh mấy đêm liền mà nó vẫn nằm lì dưới đáy. | nam+0.05'),
    c('Bảo dân đào giếng khác', 'Cả thôn mất một tháng đào giếng mới ở đầu làng. Giếng cũ bị lấp đá. Thỉnh thoảng đêm khuya vẫn có tiếng gì đó cào dưới lớp đá.')),

  // ---------- Thành, chợ, Võ Hồn Điện, học viện ----------
  E('hs_dau_hon_truong', 'Đấu hồn trường', { k: 'thanh kinh', r: [1, 10] },
    'Đấu hồn trường ở {noi} là một cái hố đá lớn, khán đài vòng quanh chật kín người. Trên bảng gỗ ghi các trận trong ngày, ai thắng được thưởng tiền, đấu tới khi một bên nhận thua. Ở góc khán đài có người ngồi ghi cược, tay cầm xâu thẻ tre.',
    k('Ghi danh đấu một trận', 'luc 11 tu tha', 'Ngươi đánh gục đối thủ giữa tiếng hò reo của cả khán đài. Người giữ trường đếm tiền thưởng vào tay ngươi. | lt+6', 'Đối thủ già dặn hơn ngươi. Ngươi giơ tay nhận thua khi miệng đã đầy máu. | th+10'),
    k('Ngồi xem và đặt cược', 'than 11', 'Ngươi nhìn cách hai bên bước vào sân, chọn đúng người thắng. Tiền cược về gấp đôi. | lt+6', 'Người ngươi đặt cược ngã xuống ngay hiệp đầu. Tiền mất trắng.', '', 'lt-3'),
    c('Chỉ xem rồi về', 'Ngươi xem vài trận, nhớ mấy cách đánh hay, rồi ra về trước khi đám đông tràn ra cổng.')),

  E('hs_hon_cot_gia', 'Hồn cốt giá rẻ', { k: 'cho thanh kinh', r: [1, 11] },
    'Trong một góc chợ {noi}, một lão già trải tấm vải bày một khúc xương trắng bóng, quanh xương có vầng sáng nhàn nhạt. Lão nói nhỏ: "Hồn cốt chân trái của hồn thú nghìn năm. Nhà ta gặp nạn, cần tiền gấp, bán bằng một phần mười giá." Mấy người đi qua dừng lại, mắt sáng lên.',
    k('Xem cho kỹ', 'than 11', 'Ngươi dò hồn lực vào khúc xương. Không có gì đáp lại: chỉ là xương trâu mài nhẵn, quét một lớp phấn lân tinh. Ngươi nói to lên, lão già vội cuốn vải chạy mất, mấy người suýt mua cảm ơn ngươi rối rít. | than+1', 'Ngươi nhìn mãi mà không biết thật hay giả, đành bỏ đi. Hôm sau nghe nói có kẻ mua phải xương trâu.'),
    c('Mua liều', 'Về tới chỗ trọ, ngươi chạm vào khúc xương mới thấy lớp sáng bong ra dính đầy tay. Ra chợ tìm thì lão già đã biến mất.', 'lt-5'),
    c('Đi qua', 'Hồn cốt mà bày bán ở góc chợ thì chẳng phải đồ thật. Ngươi đi tiếp.')),

  E('hs_vhd_chieu_mo', 'Võ Hồn Điện chiêu mộ', { k: 'thanh kinh', r: [3, 9], notFlag: 'vo_hon_dien' },
    'Một chấp sự áo trắng viền vàng của Võ Hồn Điện tìm tới chỗ ngươi trọ ở {noi}. Ông đặt lên bàn một tờ giấy có dấu đỏ: "Điện đang cần hồn sư phục vụ. Có bổng lộc hằng tháng, có chỗ ở, có người chỉ điểm khi săn hồn hoàn. Đổi lại, khi điện gọi thì phải tới."',
    c('Nhận lời', 'Ngươi điểm chỉ vào tờ giấy. Chấp sự đưa ngươi tấm lệnh bài khắc sáu cánh, dặn ngày nào phải trình diện. Từ nay ngươi là người của Võ Hồn Điện. | co.vo_hon_dien lt+5 nghe+2'),
    c('Hẹn để sau', 'Chấp sự gật đầu, không nói gì thêm, nhưng ngươi thấy ông ghi gì đó vào sổ trước khi đi.'),
    c('Từ chối', 'Chấp sự cuộn tờ giấy lại, cười nhạt: "Đường hồn sư dài lắm. Rồi ngươi sẽ nhớ hôm nay." Ông đi, áo trắng khuất sau góc phố.')),

  E('hs_ty_thi_hoc_vien', 'Tỷ thí trong học viện', { k: 'thanh kinh', flag: 'hoc_vien', age: [7, 20], r: [1, 6] },
    'Học viện mở ngày tỷ thí, sân đá kẻ vòng tròn trắng, học viên các lớp xếp hàng xem. Ai muốn lên đài cứ ghi tên, thầy đứng bên cạnh, thấy nguy là dừng ngay. Có đứa lớp trên đã thắng liền ba trận, đang đứng giữa vòng chờ người lên.',
    k('Lên đài', 'luc 11 tu tha', 'Ngươi đánh bật nó ra khỏi vòng tròn. Thầy gật đầu, ghi tên ngươi vào bảng, cả sân ồ lên. | tv+0.2 khi+1', 'Nó nhanh hơn ngươi một nhịp. Ngươi nằm ngửa giữa vòng tròn, thầy phải bước vào đỡ dậy. Nhưng ngươi đã thấy mình thua ở đâu. | th+6 tv+0.1'),
    k('Đứng xem học hỏi', 'ngo 11', 'Ngươi xem hết các trận, để ý cách người thắng giữ khoảng cách và lúc nào tung đòn. Tối về nghĩ lại, ngươi hiểu ra mấy điều thầy giảng mãi chưa hiểu. | ngo+1', 'Ngươi xem cho vui, xem xong thì quên.')),

  E('hs_tang_thu_hon_thu', 'Tàng thư hồn thú', { k: 'thanh kinh', r: [1, 11] },
    'Thư viện thành {noi} có một gian riêng chép về hồn thú: từng loài sống ở đâu, ăn gì, mấy trăm năm thì lớn tới đâu, hồn hoàn của nó hợp với võ hồn nào. Người giữ sách là ông già lưng còng, ai trả tiền giấy mực thì cho ngồi đọc hết ngày.',
    k('Ngồi đọc cả mùa', 'ngo 11', 'Ngươi đọc tới mờ mắt, chép lại những trang cần. Nhiều điều xưa nay ngươi làm theo cảm giác, giờ mới hiểu tại sao. Cuối sách có ghi mấy vùng săn ít người biết. | nam+0.25 ngo+1 nghe+3', 'Chữ nhiều quá, ngươi đọc trước quên sau. Chỉ nhớ được vài nơi có hồn thú lạ. | nam+0.25 nghe+1', '', 'lt-2'),
    c('Đọc lướt một buổi', 'Ngươi lật qua mấy quyển, ghi nhớ vài nơi hồn thú hay ra. | nghe+1'),
    c('Không đọc', 'Sách vở để cho người ngồi một chỗ. Ngươi đi tiếp.')),

  E('hs_moc_tui', 'Kẻ móc túi', { k: 'cho thanh kinh tran', r: [0, 11] },
    'Chợ {noi} đông nghịt người. Một thằng nhóc va vào ngươi, xin lỗi rối rít rồi lách đi. Vài bước sau, ngươi sờ hông thì túi tiền đã không còn. Thằng nhóc đang len qua đám đông, sắp tới đầu ngõ.',
    k('Đuổi theo', 'can 11', 'Ngươi rẽ đám đông, túm được cổ áo nó ngay đầu ngõ. Nó trả lại túi tiền, run như cầy sấy. Ngươi thả nó đi. | khi+1', 'Nó chui qua gầm xe hàng, biến vào ngõ hẻm như con chuột. Ngươi đứng thở dốc, tay trắng. | lt-3'),
    k('Nhờ lính tuần', 'khi 11', 'Lính tuần biết mặt bọn móc túi khu này. Tới chiều, họ mang túi tiền về cho ngươi, chỉ lấy một ít tiền trà nước. | lt-1', 'Lính tuần ghi tên ngươi vào sổ, bảo về chờ. Chờ mãi chẳng thấy gì. | lt-3'),
    c('Chịu mất', 'Ngươi thở dài, coi như mua một bài học. Lần sau ngươi giấu tiền kỹ hơn. | lt-3')),

  E('hs_ho_tong_tieu_thu', 'Hộ tống tiểu thư', { k: 'thanh kinh', r: [2, 8] },
    'Quản gia một nhà quý tộc ở {noi} dán bảng thuê hồn sư: hộ tống tiểu thư nhà ông về quê ngoại cách ba ngày đường, trả công hậu. Cỗ xe ngựa sơn đen đã đợi sẵn ngoài cổng, rèm che kín, bên trong có tiếng con gái hỏi sao chưa đi.',
    k('Nhận việc', 'luc 11 cuop x2', 'Ngày thứ hai, cướp chặn ở khúc đèo hẹp. Ngươi đánh tan bọn chúng trước khi chúng chạm được vào xe. Tới nơi, nhà ngoại tiểu thư trả công gấp đôi. | lt+10 nam+0.05 nghe+2', 'Bọn cướp đông và lì. Ngươi giữ được tiểu thư nhưng xe ngựa bị cướp sạch, chính ngươi cũng bị chém mấy nhát. Công trả chỉ đủ tiền thuốc. | th+18 lt+2 nam+0.05'),
    c('Không nhận', 'Ba ngày đường với một cỗ xe của nhà giàu, cướp nào chẳng thèm. Ngươi đi qua.')),

  E('hs_hon_dao_khi', 'Hồn đạo khí phương đông', { k: 'cho thanh kinh', r: [1, 11] },
    'Một thương nhân mặc áo cổ đứng, nói giọng phương đông, bày hàng giữa {noi}. Hắn nói mình theo thuyền từ Nhật Nguyệt Đế Quốc sang, hàng là hồn đạo khí: những món đồ kim loại khắc đường vân, rót hồn lực vào thì sáng lên. Hắn giơ một chiếc nhẫn đồng: "Trữ vật hồn đạo khí. Đồ cất vào trong không mục, không héo."',
    c('Mua chiếc nhẫn trữ vật', 'Hắn dạy ngươi rót hồn lực mở nhẫn. Ngươi thử bỏ vào một nắm lá tươi, hôm sau lấy ra vẫn còn đọng sương. | co.tru_vat', 'lt-10', { notFlag: 'tru_vat' }),
    c('Xem rồi thôi', 'Ngươi cầm lên mấy món, rót thử hồn lực, nghe hắn giảng một hồi về đường vân pháp trận. Lạ thật, nhưng ngươi không mua.'),
    k('Hỏi đường sang Nhật Nguyệt', 'than 10', 'Hắn vẽ cho ngươi đường đi: qua mấy trấn ven biển, chờ thuyền buôn tháng gió mùa, cảng nào hỏi người nào. | nghe+3', 'Hắn chỉ cười, bảo đường ấy không dành cho người không mua hàng. | nghe+1')),

  E('hs_chuyen_phong_hao', 'Chuyện Phong Hào Đấu La', { k: 'thanh kinh tran', r: [0, 9] },
    'Trong tửu quán ở {noi}, một ông già râu bạc gõ đũa vào chén, kể chuyện các Phong Hào Đấu La: người một mình chặn cả đàn hồn thú vạn năm ở biên giới, người nhấc tay là cả ngọn núi sập. Cả quán im phăng phắc nghe, rượu nguội cả trong chén.',
    c('Nghe hết', 'Ông già kể tới nửa đêm. Ngươi nhớ được mấy nơi trong chuyện, nghe như có thật. | nghe+2'),
    k('Hỏi thêm', 'than 11', 'Ngươi mời ông một vò rượu. Ông kể thêm những chuyện không kể trước đám đông: Phong Hào Đấu La cũng từng là đứa trẻ ở thôn quê, cũng từng sợ hồn thú như ai. Ngươi về, lòng thấy rộng ra. | nghe+2 ngo+1', 'Ông già lắc đầu, bảo chuyện đã kể hết rồi, nốt chén rồi đi.', '', 'lt-1'),
    k('Cãi lại', 'than 12', 'Ngươi chỉ ra mấy chỗ vô lý trong chuyện. Ông già cười khà khà, nhận mình thêm mắm thêm muối, rồi kể cho ngươi chuyện thật. Cả quán phục ngươi. | nghe+3', 'Cả quán quay sang nhìn ngươi khó chịu. Có gã say ném chén vào đầu ngươi, chủ quán mời ngươi ra cửa. | th+4')),

  E('hs_lenh_truy_na', 'Lệnh truy nã', { k: 'thanh kinh', r: [3, 9] },
    'Trước cửa phân điện Võ Hồn Điện ở {noi} treo tờ lệnh truy nã mới: một tà hồn sư áo xám đã giết ba hồn sư đi săn trong vùng, lấy hồn cốt của họ. Bên dưới ghi số tiền thưởng to tướng, ai nhận lệnh thì vào trong lĩnh thẻ.',
    c('Nhận lệnh', 'Chấp sự đưa ngươi tấm thẻ gỗ khắc chữ "truy", kể dấu vết cuối cùng của kẻ ấy. Từ nay ngươi đi đâu cũng để ý những kẻ áo xám. | nghe+1 sau.hs_lenh_truy_na_gap:0.5-3'),
    c('Bỏ qua', 'Tiền thưởng to thì kẻ ấy cũng không dễ giết. Ngươi đi tiếp.')),
  E('hs_lenh_truy_na_gap', 'Kẻ áo xám', { chain: true },
    'Ngươi đang nghỉ chân thì thấy một gã áo xám ngồi một mình góc quán, tay áo lộ ra vết xăm giống hệt lời chấp sự tả. Hắn ngẩng lên, bắt gặp ánh mắt ngươi, chậm rãi đặt chén xuống.',
    k('Ra tay bắt hắn', 'luc 12 tu ma nam =Tà_hồn_sư_áo_xám', 'Hắn gục xuống. Ngươi mang thẻ truy nã và đầu mối của hắn về phân điện gần nhất lĩnh thưởng. | lt+15 khi+1', 'Hắn mạnh hơn tờ lệnh nói. Ngươi thoát ra được ngoài phố, máu loang một vệt dài. | th+22'),
    c('Bám theo rồi báo Võ Hồn Điện', 'Ngươi bám theo tới chỗ hắn trú, rồi chạy về báo. Võ Hồn Điện cử người tới vây bắt, chia cho ngươi một phần thưởng. | lt+5'),
    c('Lặng lẽ rút', 'Ngươi quay mặt đi, trả tiền rồi rời quán. Có những món tiền không đáng đổi mạng.')),

  // ---------- Rừng hồn thú ----------
  E('hs_hai_thu_tranh', 'Hai con tranh địa bàn', { k: 'rung nui coc', r: [1, 10] },
    'Tiếng gầm rung cả cánh rừng. Dưới khe suối, hai con hồn thú đang xé nhau tranh địa bàn, lông máu bay khắp nơi. Đánh mãi tới khi một con nằm im, con kia đứng cũng không vững, thở phì phò, máu chảy ròng ròng.',
    k('Đợi rồi hạ con thắng', 'luc 9 thu', 'Con thú đã kiệt sức, chống trả không được bao lâu. Ngươi kết liễu nó bên bờ suối.', 'Kiệt sức mà nó vẫn liều mạng. Ngươi bị cắn một nhát rồi phải lùi, nó lết vào bụi rậm biến mất. | th+10'),
    c('Lặng lẽ rút', 'Thú bị thương là thú điên. Ngươi lùi từng bước, đi vòng xa khỏi khe suối.')),

  E('hs_doi_san_doi_moi', 'Đội săn khác đòi con mồi', { k: 'rung nui coc', r: [2, 9] },
    'Ngươi vừa hạ một con hồn thú, niên hạn không hợp để hấp thu, nhưng da và nanh của nó bán được tiền. Năm hồn sư từ bụi cây bước ra, kẻ cầm đầu chỉ vào vết thương cũ trên lưng con thú: "Bọn ta đuổi nó từ sáng. Con mồi này của bọn ta."',
    c('Nhường cho họ', 'Ngươi lùi lại. Kẻ cầm đầu hơi bất ngờ, gật đầu cảm ơn, còn chỉ cho ngươi một khe có hồn thú hay ra uống nước. | nghe+2'),
    k('Thương lượng', 'than 11', 'Ngươi chỉ ra vết thương chí mạng là của mình. Hai bên chia đôi, ai cũng có phần. | lt+4', 'Họ đông người, không chịu nghe. Ngươi đành bỏ đi tay trắng.'),
    k('Đánh', 'luc 11 tu x2 tha', 'Hai kẻ xông lên đều nằm đất. Những người còn lại kéo nhau rút đi. Ngươi lột da, nhổ nanh mang ra chợ bán. | lt+8', 'Họ đánh ngươi một trận rồi khiêng con mồi đi, để ngươi nằm lại giữa rừng. | th+15')),

  E('hs_dau_chan_nghin_nam', 'Dấu chân nghìn năm', { k: 'rung nui coc', r: [3, 10], dg: [2, 5] },
    'Trên nền đất ẩm có một dấu chân to bằng cái nong, móng cắm sâu xuống cả gang tay. Cây hai bên lối mòn gãy ngang thân ở tầm cao gấp đôi người. Rừng im bặt, không một tiếng chim.',
    k('Lần theo', 'luc 13 thu', 'Đó là một con hồn thú già đã sống tới gần nghìn năm. Trận đánh kéo dài tới tối, cuối cùng nó đổ xuống như một bức tường sập. | th+5', 'Nó chỉ quạt một cái mà ngươi đã bay vào thân cây. Ngươi bò được ra khỏi rừng, xương sườn gãy mấy cái. | th+25'),
    k('Nhìn dấu từ xa rồi đi', 'than 11', 'Ngươi đọc được hướng nó đi và chỗ nó hay nằm, ghi nhớ để tránh, cũng để có ngày quay lại. | nghe+2', 'Ngươi chẳng đọc ra được gì, chỉ thấy lạnh gáy.'),
    c('Tránh xa', 'Ngươi quay lưng, đi ngược hướng dấu chân cho tới khi lại nghe tiếng chim.')),

  E('hs_cay_thuoc_thu_canh', 'Cây thuốc có hồn thú canh', { k: 'rung nui coc dam', r: [1, 10] },
    'Giữa một khoảng trống, một gốc cây thuốc lá đỏ tía trổ hoa, mùi thơm ngọt lan cả khoảng rừng. Dân buôn dược liệu ở chợ trả giá cao cho thứ này. Nhưng ngay dưới gốc cây, một con hồn thú đang cuộn mình ngủ, bụng phập phồng.',
    k('Rón rén hái', 'khi 11', 'Ngươi nín thở, cắt cả gốc cây mà con thú chỉ trở mình. Mang ra chợ, ngươi bán được giá hời. | lt+8', 'Một cành khô gãy dưới chân. Con thú mở mắt, vồ tới. Ngươi bỏ chạy, lưng bị cào rách. | th+12', 'Ngươi hái được nửa cây thì con thú cựa mình. Ngươi chạy, tay vẫn nắm mấy cành. | lt+4 th+5'),
    k('Đánh thức nó mà đánh', 'luc 11 thu', 'Con thú gục xuống cạnh gốc cây nó canh. Ngươi hái thuốc, mang ra chợ bán. | lt+6', 'Nó canh cây này bao năm, không để ai tới gần. Ngươi bị đuổi ra khỏi khoảng trống. | th+14'),
    c('Bỏ đi', 'Cây thuốc quý thì có chủ. Ngươi lặng lẽ lui ra.')),

  E('hs_hon_su_bi_thuong', 'Hồn sư nằm trong rừng', { k: 'rung nui coc', r: [1, 10] },
    'Dưới một gốc cây cổ thụ có người nằm sấp, áo rách tơi tả, lưng có ba vết cào sâu hoắm. Bên cạnh là túi đồ và mảnh huy chương hồn sư. Người ấy còn thở, mấp máy môi mà không nói thành lời.',
    c('Cứu người ấy', 'Ngươi băng bó, cõng người ấy ra tới trấn gần nhất, trả tiền thầy thuốc. Người ấy tỉnh lại, hỏi tên ngươi, nói chậm từng chữ: "Ân này, ta nhớ." | nam+0.05 sau.hs_hon_su_bi_thuong_on:2-6', 'lt-3'),
    c('Lục túi', 'Ngươi lấy hết tiền trong túi rồi đi. Sau lưng có tiếng thở khò khè dõi theo. | lt+6'),
    c('Bỏ đi', 'Rừng có luật của rừng. Kẻ làm người ấy bị thương có thể còn quanh đây. Ngươi đi tiếp.')),
  E('hs_hon_su_bi_thuong_on', 'Người trả ơn', { chain: true },
    'Có người tìm tới tận chỗ ngươi ở. Phải một lúc ngươi mới nhận ra: người hồn sư nằm dưới gốc cây ở {cu} năm ấy. Giờ người ấy khỏe mạnh, áo quần tươm tất, trên ngực đeo huy chương bậc cao hơn trước.',
    c('Mời người ấy vào', 'Người ấy đặt lên bàn một túi tiền nặng, rồi trải tấm bản đồ chép tay những nơi săn mình đã đi. "Mạng ta đổi được bằng mấy thứ này thì rẻ quá. Nhưng giữ lấy." | lt+10 nghe+3'),
    c('Nhận một lời cảm ơn là đủ', 'Ngươi xua tay không nhận tiền. Người ấy nhìn ngươi rất lâu, rồi chỉ cho ngươi cách vận hồn lực mà thầy họ truyền lại. | tv+0.3')),

  E('hs_suong_me_lo', 'Sương mù mê lộ', { k: 'rung nui coc dam', r: [1, 10] },
    'Sương trắng đặc từ dưới khe bốc lên, chỉ một lát đã nuốt mất lối mòn. Mười bước ngoài kia không thấy gì nữa. Đâu đó trong sương có tiếng cành cây gãy, rồi im.',
    k('Dò đường', 'than 11', 'Ngươi lần theo tiếng nước chảy và hướng rêu mọc trên thân cây, ra khỏi sương ở một thung lũng lạ. | nghe+2', 'Ngươi đi mãi rồi lại thấy gốc cây vừa đánh dấu. Mất trọn một ngày mới ra được. | nam+0.05'),
    c('Ngồi chờ sương tan', 'Ngươi ngồi tựa gốc cây, nhóm lửa nhỏ, chờ. Hai ngày sau sương mới tan. | nam+0.05'),
    k('Đi bừa', 'khi 12', 'Không hiểu sao chân ngươi đưa thẳng ra khỏi sương, tới trước một hang đá chưa ai đánh dấu. | nghe+2', 'Ngươi hụt chân rơi xuống khe đá, sương vẫn trắng xóa trên đầu. Bò lên được thì người đã trầy trật khắp nơi. | th+12')),

  E('hs_bay_di_cu', 'Bầy hồn thú di cư', { k: 'rung nui coc', r: [1, 10] },
    'Mặt đất rung lên từng nhịp. Trên sườn đồi, cả một bầy hồn thú đang kéo qua, hàng trăm con nối đuôi nhau như dòng nước, bụi mù cả một góc trời. Ở cuối bầy có một con nhỏ hơn, chân tập tễnh, tụt lại xa dần.',
    k('Nấp sau tảng đá', 'khi 11', 'Bầy thú ầm ầm đi qua cách ngươi chỉ mấy bước mà không con nào ngoảnh lại. Ngươi nhìn theo hướng chúng đi, biết thêm đường di cư của chúng. | nghe+1', 'Một con đánh hơi thấy ngươi, húc văng tảng đá. Ngươi lăn xuống dốc mới thoát. | th+10'),
    k('Chặn đánh con lạc bầy', 'luc 10 thu', 'Đợi bầy đi xa, ngươi lao ra chặn con lạc bầy. Nó chống trả yếu ớt rồi gục xuống.', 'Con thú kêu lên một tiếng thảm thiết. Mấy con cuối bầy quay lại, ngươi phải chạy thục mạng. | th+14'),
    c('Leo cây đợi', 'Ngươi trèo lên ngọn cây cao nhất, ngồi chờ suốt nửa ngày tới khi bầy đi hết. | nam+0.05')),
];
