// Sự kiện hồn sư, lô 4 (viết 2026-12-05, user duyệt cả bộ sau khi viết).
// 5 chuỗi nhiều bước (12), giữa đường (8), bế quan (6), người quen (10), tuổi thơ (5), núi hang đầm Cực Bắc (4).
// Cờ mới để lại cho đợt sau:
//   co.no_cu_quyt        đánh đuổi người đòi nợ cũ của cha, món nợ vẫn chưa trả.
//   co.chim_xam          đã cứu con chim hồn thú lông xám (nuôi từ nhỏ) khỏi đội săn.
//   co.vhd_de_y          bị lính áp giải Võ Hồn Điện ghi tên vì xen vào xe tù.
//   co.thu_bang_cuc_bac  biết chỗ một hồn thú lớn ngủ trong băng ở Cực Bắc.
import { c, E, k } from '../events/dsl.ts';

const D = { on: 'duong' as const };
const T = { on: 'tu' as const };

export const LO4 = [
  // ===== Chuỗi 1: món nợ cũ của cha =====
  E('hs_no_cu', 'Giấy nợ của cha', { k: 'thon tran', age: [10, 30], one: true },
    'Một người đàn ông đội nón rộng vành hỏi thăm tới tận chỗ ngươi ở {noi}, chìa ra tờ giấy ố vàng có dấu điểm chỉ của cha ngươi. Năm mất mùa nào đó, cha ngươi vay ông ta một món tiền, hẹn hai năm trả, rồi không trả. "Nghe nói nhà ấy giờ có hồn sư. Hồn sư thì trả được."',
    c('Trả đủ', 'Ông ta đếm tiền hai lượt rồi xé tờ giấy ngay trước mặt ngươi. Lúc quay đi, ông ta ngập ngừng: "Cha ngươi là người tử tế, năm ấy chỉ là xui." | sau.hs_no_cu_on:3-8', 'lt-6'),
    k('Đọc kỹ tờ giấy', 'than 11', 'Dấu điểm chỉ thì thật, nhưng con số trên giấy có một nét thêm vào, mực đen hơn hẳn, nét còn sắc. Ngươi chỉ vào đó. Ông ta đỏ mặt, nhận đúng số cũ rồi đi không ngoảnh lại. | lt-1', 'Ngươi soi mãi không ra chỗ nào sai, đành trả đủ dưới ánh mắt khó chịu của ông ta. | lt-6 sau.hs_no_cu_on:3-8'),
    c('Xin khất, hẹn trả sau', 'Ông ta nhìn ngươi rất lâu rồi gấp tờ giấy cất vào ngực áo: "Được. Ta biết đường tìm." | sau.hs_no_cu_doi:1-3')),
  E('hs_no_cu_on', 'Người cầm giấy nợ năm xưa', { chain: true, k: 'thon tran thanh' },
    'Ở {noi}, một ông già chống gậy chặn ngươi lại. Phải nhìn kỹ ngươi mới nhận ra người đội nón rộng vành từng tới đòi nợ ở {cu}. Sau lưng ông là đứa cháu chừng bảy tuổi, tay nắm chặt vạt áo ông, trong lòng bàn tay nó lập lòe một đốm võ hồn nhỏ như đom đóm.',
    c('Hỏi ông cần gì', '"Nó vừa thức tỉnh, cả nhà ta không ai là hồn sư. Ta chỉ quen mỗi ngươi." Ngươi ngồi nửa ngày kể cho hai ông cháu những gì mình biết. Lúc chia tay, ông dúi vào tay ngươi mấy đồng: "Trả lại một ít. Năm ấy ta lấy của nhà ngươi đủ cả." | lt+3 tv+0.1'),
    c('Dẫn đứa nhỏ tới phân điện Võ Hồn Điện', 'Chấp sự đo hồn lực, ghi tên đứa nhỏ vào sổ, chỉ cho hai ông cháu chỗ học viện nhận trẻ nhà nghèo. Ông già cúi đầu cảm ơn ngươi tới ba lần. | nam+0.05 nghe+1'),
    c('Bảo mình đang vội', 'Ông già gật đầu, dắt cháu đi. Đứa nhỏ ngoái lại nhìn ngươi, đốm sáng trong tay nó đã tắt.')),
  E('hs_no_cu_doi', 'Người đòi nợ quay lại', { chain: true },
    'Người đội nón rộng vành lại tìm tới, lần này ở {noi}. Sau lưng ông ta là hai gã hồn sư thuê vai u thịt bắp, võ hồn đã hiện lờ mờ trên nắm đấm. "Khất mãi rồi. Gốc với lãi, hôm nay phải xong."',
    c('Trả cả gốc lẫn lãi', 'Ông ta đếm tiền, xé giấy. Hai gã kia thất vọng ra mặt vì không được ra tay.', 'lt-10'),
    k('Nói phải trái', 'than 12', 'Ngươi hỏi ông ta thuê hai gã kia hết bao nhiêu, rồi nhẩm cho ông ta nghe: đánh nhau xong, tiền thuê còn hơn tiền đòi. Ông ta im một lúc, rồi chịu lấy gốc, bỏ lãi. | lt-6', 'Ông ta không nghe. Hai gã kia túm áo ngươi, lục túi lấy đủ số rồi mới đi, để lại mấy vết bầm. | lt-10 th+8'),
    k('Đánh đuổi', 'luc 11 tu x2 tha =Hồn_sư_thuê', 'Hai gã hồn sư thuê nằm rên dưới đất. Ông già run run nhặt nón, đi thẳng, từ đó không quay lại. Nhưng tờ giấy có dấu điểm chỉ của cha ngươi vẫn nằm trong ngực áo ông ta. | co.no_cu_quyt', 'Hai gã kia đánh ngươi gục xuống, lục túi lấy đủ số tiền rồi mới đi. | lt-10 th+15')),

  // ===== Chuỗi 2: chim hồn thú non lớn lên =====
  E('hs_chim_non', 'Chim non rơi khỏi tổ', { k: 'thon rung', r: [0, 4], one: true },
    'Sau trận gió đêm qua, dưới gốc cây lớn ở {noi} có một con chim non lông xám, cánh còn trụi, há cái mỏ vàng kêu chiêm chiếp. Nó không phải chim thường: giữa trán có một mảng vảy nhỏ sáng mờ, chạm vào thấy ấm. Tổ trên cao đã gãy, không thấy chim mẹ đâu.',
    c('Mang về nuôi', 'Ngươi bắt sâu, ngâm gạo mớm cho nó suốt một mùa. Tới khi đủ lông, một sáng nó đậu lên vai ngươi kêu một tiếng dài, rồi bay thẳng về phía rừng. | nam+0.25 khi+1 sau.hs_chim_non_ve:4-8'),
    c('Đặt lên cành cao cho chim mẹ tìm', 'Chiều hôm ấy ngươi quay lại, cành cây trống trơn. Không biết chim mẹ đã tới, hay thứ gì khác tới trước.'),
    c('Đem bán cho người buôn thú', 'Người buôn lật cánh nó xem, trả ngươi mấy đồng rồi nhét nó vào lồng tre chung với mấy con khác. Tiếng chiêm chiếp lẫn vào tiếng bánh xe. | lt+2')),
  E('hs_chim_non_ve', 'Cánh xám trên ngọn cây', { chain: true, k: 'rung nui coc' },
    'Đang đi trong {noi}, ngươi nghe trên cao một tiếng kêu dài, quen như tiếng ai gọi cửa. Một con chim lông xám sải cánh rộng hơn hai sải tay lượn vòng trên đầu ngươi, mảng vảy giữa trán sáng rõ. Là con chim non ngươi nuôi ở {cu} năm nào; nhìn khí thế, nó đã là hồn thú ngoài trăm năm.',
    c('Huýt gọi nó', 'Nó lượn xuống đậu trên cành thấp, nghiêng đầu nhìn ngươi. Rồi nó bay trước, dẫn ngươi theo một lối mòn tránh được mấy ổ hồn thú dữ. | nghe+2 sau.hs_chim_non_san:5-10'),
    k('Lấy hồn hoàn của nó', 'luc 11 thu', 'Nó không tránh đòn đầu tiên. Lúc gục xuống, mắt nó vẫn nhìn ngươi.', 'Nó vút lên cao, kêu một tiếng chói tai rồi bay mất về phía núi. Từ đó ngươi không gặp lại nó nữa. | th+8'),
    c('Giơ tay chào rồi đi tiếp', 'Nó kêu theo ngươi một quãng, rồi quay về ngọn cây của nó. | sau.hs_chim_non_san:5-10')),
  E('hs_chim_non_san', 'Lưới giăng trên ba ngọn cây', { chain: true, k: 'rung nui coc', r: [3, 10] },
    'Ở {noi}, một đội hồn sư đang giăng lưới thép giữa ba ngọn cây cao, bôi mỡ thú lên mồi. Họ bàn nhau về con chim hồn thú lông xám, trán có vảy sáng, chiều nào cũng bay qua khe này. Đội trưởng xoa tay: "Gần nghìn năm rồi. Vòng ấy đổi được cả gia tài."',
    k('Huýt báo cho nó từ xa', 'khi 12', 'Tiếng huýt vừa dứt, cánh xám trên trời liệng ngoặt một vòng, bay vút qua đầu lưới. Đội săn chửi đổng mà không biết ai làm. | co.chim_xam', 'Con chim thoát, nhưng đội trưởng thấy ngươi huýt. Cả đội xúm lại cho ngươi một trận nhớ đời. | th+15 co.chim_xam'),
    k('Đứng ra cắt lưới', 'luc 13 tu x3 tha =Thợ_săn_chim', 'Ngươi giữ chân cả đội tới khi tiếng cánh xa hẳn. Đội trưởng nhổ nước bọt, gom lưới rút đi. | co.chim_xam', 'Họ quật ngươi xuống, giăng lại lưới. Ngươi nằm đó nghe tiếng cánh mỗi lúc một gần. | th+20'),
    c('Không xen vào', 'Rừng có luật của rừng, hồn sư có luật của hồn sư. Tới chiều, từ phía khe núi vọng lại tiếng reo hò. Ngươi không ngoảnh lại.')),

  // ===== Chuỗi 3: nửa tấm bản đồ =====
  E('hs_ban_do_rach', 'Nửa tấm bản đồ', { k: 'cho tran thanh', r: [2, 8], one: true },
    'Ở góc chợ {noi}, ông lão bán đồ cũ trải trên chiếu: lưỡi dao mẻ, đôi ủng da, và nửa tấm bản đồ vẽ trên da dê, rách xéo một đường. Trên đó có một khe núi, một dòng suối uốn hình chữ chi, và dấu chữ thập đỏ nằm sát mép rách. Ông lão bảo lấy được trong tay nải của một hồn sư săn thuê chết ở quán trọ, không ai tới nhận.',
    c('Mua', 'Ông lão cuộn tấm da lại, buộc dây gai đưa cho ngươi: "Tìm được gì thì cũng đừng quay lại đòi tiền ta." | sau.hs_ban_do_cho:1-4', 'lt-2'),
    k('Xem kỹ rồi mặc cả', 'than 11', 'Ngươi chỉ vào chỗ da dê bị ai đó lấy dao cạo mất tên đất. Ông lão chột dạ, bán rẻ một nửa. | lt-1 sau.hs_ban_do_cho:1-4', 'Ông lão thấy ngươi nhìn lâu, liền hét giá gấp ba. Ngươi bỏ đi, lúc ngoảnh lại thì tấm da đã nằm trong tay người khác.'),
    c('Không mua', 'Bản đồ kho báu bán ngoài chợ thì mười tấm có chín tấm giả. Ngươi đi qua.')),
  E('hs_ban_do_cho', 'Chỗ dấu chữ thập', { chain: true, k: 'nui coc hang' },
    'Tới {noi}, ngươi khựng lại: khe núi, dòng suối uốn chữ chi, y hệt nửa tấm bản đồ mua ở {cu}. Lần theo mép rách, dấu chữ thập rơi vào một hốc đá dưới gốc thông chết. Quanh miệng hốc in đầy dấu móng to bằng miệng bát, còn mới.',
    k('Đánh con thú giữ hốc', 'luc 12 thu', 'Con hồn thú làm ổ trong hốc lao ra, ngươi hạ được nó. Dưới lớp lá mục là một hòm sắt gỉ: tiền của đội săn thuê giấu lại, còn nguyên. | lt+14', 'Con hồn thú làm ổ trong hốc đuổi ngươi chạy xuống tận chân núi. | th+16'),
    k('Đợi nó đi uống nước', 'khi 12', 'Gần tối nó ra suối. Ngươi lẻn vào hốc, lôi ra hòm sắt gỉ: tiền, và cuốn sổ ghi mấy bãi săn đội ấy hay đi. | lt+10 nghe+3', 'Nó quay về sớm, đánh hơi thấy ngươi ngay cửa hốc. Ngươi thoát được, vạt áo rách tươm. | th+10'),
    c('Đốt bản đồ, đi', 'Chỗ có dấu móng còn mới thì không đáng liều. Ngươi đốt tấm da dê, nhìn tro bay xuống khe suối.')),

  // ===== Chuỗi 4: lời hứa với người sắp chết =====
  E('hs_loi_hua', 'Chiếc vòng bạc', { k: 'tran thanh', r: [1, 9], one: true },
    'Trong quán trọ ở {noi}, bà cụ phòng bên ho suốt đêm. Gần sáng bà gõ vách gọi ngươi sang, dúi vào tay một chiếc vòng bạc mòn vẹt: "Con trai ta đi lính ở kinh thành mười năm, không về. Cháu là hồn sư, đi được xa. Đưa nó cái này, bảo mẹ không giận nó nữa." Tới trưa thì bà mất.',
    c('Hứa, cất kỹ chiếc vòng', 'Ngươi góp tiền với chủ quán chôn cất bà ở bãi đất cuối {noi}. Chiếc vòng nằm trong ngực áo ngươi, nhẹ tênh mà nặng. | sau.hs_loi_hua_con:0.5-5', 'lt-2'),
    c('Gửi chủ quán, nhờ ai lên kinh mang hộ', 'Chủ quán gật đầu, bỏ chiếc vòng vào ngăn kéo cùng mấy thứ khách bỏ quên. Ngươi không biết nó có tới tay ai không.'),
    c('Bán vòng, lấy tiền lo hậu sự cho bà', 'Thợ bạc trả đủ tiền một cỗ quan tài mộc. Bà cụ được chôn tử tế; lời nhắn của bà thì chôn theo.')),
  E('hs_loi_hua_con', 'Người lính gác cổng tây', { chain: true, k: 'kinh' },
    'Ở {noi}, hỏi mãi ngươi mới tìm ra con trai bà cụ mất ở {cu}: một người lính gác cổng tây, râu ria lởm chởm, mắt trũng sâu. Nghe nhắc tên mẹ, gã cứng người, bàn tay siết chặt cán giáo.',
    c('Đưa vòng, nhắc đúng lời bà dặn', 'Gã cầm chiếc vòng, đứng im rất lâu rồi quay mặt vào tường thành. Hôm sau gã tìm tới chỗ ngươi trọ, gửi lại tiền lo hậu sự, kể thêm mấy lối đi trong kinh thành mà người ngoài không biết. | lt+3 nghe+2'),
    k('Hỏi vì sao mười năm không về', 'than 11', 'Gã kể năm ấy bỏ nhà đi sau một trận cãi nhau, càng lâu càng ngượng, không dám về. Ngươi bảo gã về thắp cho mẹ nén hương. Gã gật đầu, xin nghỉ phép ngay chiều ấy. | than+1', 'Gã gắt: "Việc nhà ta, người ngoài hỏi làm gì." Rồi giật lấy chiếc vòng, quay đi.'),
    c('Đưa vòng rồi đi', 'Ngươi đặt chiếc vòng vào tay gã, không nói thêm. Lời hứa với người đã khuất coi như xong.')),

  // ===== Chuỗi 5: thầy dạy giả mạo =====
  E('hs_thay_gia', 'Lớp luyện hồn lực cấp tốc', { k: 'tran thanh', age: [6, 14], one: true },
    'Trên phố {noi} mới mở một lớp học, biển treo chữ to: "Luyện hồn lực cấp tốc, nửa năm lên ba cấp". Thầy dạy mặc áo lụa, ngực đeo tấm huy chương vàng chóe, tự xưng từng giảng ở học viện trung cấp. Học phí mỗi mùa không rẻ, vậy mà phụ huynh vẫn xếp hàng nộp.',
    c('Nằn nì cha mẹ cho đi học', 'Ba tháng, thầy bắt cả lớp ngồi thở theo nhịp trống, đọc thuộc mấy bài văn hoa về hồn hoàn. Rồi một sáng, cửa lớp khóa trái, thầy và tiền học cùng biến mất. Ngươi nhớ mãi gương mặt ấy. | nam+0.25 sau.hs_thay_gia_gap:5-10'),
    k('Đứng ngoài cửa sổ xem', 'than 10', 'Lúc thầy cúi xuống, tấm huy chương lật ngược: mặt sau bong sơn, lộ ra đồng thau xỉn. Ngươi chạy về kể với người lớn; mấy nhà kịp rút tiền. | than+1 sau.hs_thay_gia_gap:5-10', 'Thầy giảng hay quá, ngươi đứng nghe say sưa, về nhà đòi đi học bằng được. Cha mẹ ngươi không có tiền.'),
    c('Không để ý', 'Chuyện học hành của nhà giàu. Ngươi chạy đi chơi.')),
  E('hs_thay_gia_gap', 'Tấm huy chương đồng thau', { chain: true, k: 'tran thanh' },
    'Ở {noi} lại có tấm biển "Luyện hồn lực cấp tốc". Người đứng lớp đã đổi tên, để râu, nhưng cái giọng ngân nga và tấm huy chương sơn vàng thì ngươi nhận ra ngay: kẻ năm nào ôm tiền học trốn khỏi {cu}. Trước cửa, mấy bà mẹ đang đếm tiền.',
    k('Vạch mặt giữa phố', 'ngo 11', 'Ngươi hỏi hắn ba câu về hồn hoàn mà hồn sư nào cũng phải biết. Hắn trả lời sai cả ba. Các nhà đòi lại tiền, lính tuần lôi hắn đi, thưởng ngươi mấy đồng. | lt+3', 'Hắn ăn nói trơn tru, lại vu ngươi ghen ăn tức ở. Đám đông xô ngươi ra khỏi cửa. | th+4'),
    k('Đợi hắn ôm tiền chuồn', 'luc 10 tu tha =Thầy_dạy_giả', 'Đúng đêm thứ ba hắn ôm tay nải lẻn ra cổng sau. Ngươi quật hắn ngã sấp, trả túi tiền cho các nhà; họ biếu lại ngươi một phần. | lt+4', 'Hắn có chút hồn lực thật, đánh lén ngươi một đòn rồi trèo tường chạy mất. | th+10'),
    c('Mặc kệ', 'Bài học năm ấy đắt, nhưng là của ngươi. Người khác phải tự học bài của họ.')),

  // ===== Giữa đường =====
  E('hs_do_nuoc_lon', 'Đò ngang mùa nước lớn', { ...D },
    'Con sông chắn đường đang mùa lũ, nước đục ngầu cuốn cả cành cây. Ông lái đò ngồi hút thuốc trên bến: "Nước này qua là chìm. Đợi ba ngày." Bên kia bờ có người vẫy gọi, khản cả giọng.',
    k('Trả gấp ba, giúp chèo', 'can 11', 'Hai người chèo xiên dòng một khắc mới tới bờ bên kia. Người vẫy gọi là thầy thuốc đang vội sang thôn có người đẻ khó; ông theo đò quay về ngay, rối rít cảm ơn. | nghe+1', 'Đò chao, ngươi rơi xuống nước, bám mạn đò mới lên được, sườn bị khúc gỗ trôi đập bầm. | th+12', '', 'lt-3'),
    c('Ngồi đợi nước rút', 'Ba ngày ngồi bến nghe ông lái đò kể chuyện sông. Nước rút, ngươi qua sông, đi tiếp. | nam+0.02 nghe+1'),
    c('Ngược lên thượng nguồn tìm chỗ cạn', 'Mất bốn ngày vòng qua mấy quả đồi. Chân mỏi nhừ, nhưng không tốn đồng nào. | nam+0.03')),

  E('hs_xe_tu', 'Xe tù trên đường quan', { ...D, r: [4, 10] },
    'Một cỗ xe tù song sắt lăn qua, bốn lính áp giải mặc giáp có huy hiệu Võ Hồn Điện. Trong lồng, một thiếu niên gầy gò bị xích cổ tay, võ hồn cứ tự hiện ra không kìm được: một làn khói đen quấn quanh vai. Nó nhìn ngươi, mấp máy môi: "Ta không giết ai cả."',
    k('Hỏi chuyện lính áp giải', 'than 12', 'Gã lính già kể: thằng nhỏ bị tố là tà hồn sư chỉ vì võ hồn màu đen, chứng cứ chẳng có gì. Ngươi viết mấy dòng làm chứng trên người nó không có mùi máu, nhờ gã đưa lên chấp sự. Gã nhận, gật đầu. | than+1', 'Lính áp giải quát ngươi tránh xa xe tù, rồi ghi tên ngươi vào sổ. | co.vhd_de_y'),
    c('Đưa nó bầu nước', 'Lính áp giải liếc ngươi một cái nhưng để yên. Thằng nhỏ uống một hơi cạn, nói khẽ: "Cảm ơn." Xe lăn đi.'),
    c('Tránh sang lề', 'Chuyện của Võ Hồn Điện, người ngoài xen vào chỉ thêm rắc rối. Ngươi đứng nép bên đường cho xe qua.')),

  E('hs_bia_thu_trieu', 'Bia đá bên đường', { ...D },
    'Bên đường có tấm bia đá đã mòn, rêu phủ nửa mặt. Cạo rêu ra, ngươi đọc được tên mười bảy hồn sư chết trong trận thú triều năm nào, khi cả bầy hồn thú tràn khỏi rừng, đánh tới tận cổng thôn gần đây. Dưới chân bia có mấy nén hương tàn: vẫn còn người nhớ.',
    c('Thắp một nén hương', 'Khói hương bay thẳng. Ngươi đứng một lúc, đọc lại từng cái tên, rồi đi.'),
    k('Đọc kỹ dòng chữ nhỏ dưới chân bia', 'ngo 10', 'Dòng chữ ghi hướng bầy hồn thú tràn ra, chỗ chúng bị chặn lại, và lời dặn của người sống sót: đừng săn thú non mùa sinh nở. Ngươi nhớ kỹ mấy địa danh. | nghe+2', 'Chữ mòn quá, ngươi chỉ đọc được vài mẩu rời rạc.'),
    c('Đi tiếp', 'Đường còn xa. Ngươi liếc tấm bia một cái rồi bước qua.')),

  E('hs_thay_lang_lua', 'Thầy lang trên lưng lừa', { ...D, inj: 10 },
    'Một ông thầy lang ngồi vắt vẻo trên lưng con lừa, hai bên treo lủng lẳng mấy túi thảo dược. Nhìn dáng đi của ngươi, ông ghìm cương: "Vết thương chưa lành mà còn đi đường xa. Ngồi xuống, ta xem cho."',
    c('Nhờ ông chữa', 'Ông nắn chỗ đau, đắp lá thuốc giã nhuyễn, buộc chặt, dặn ba ngày đừng vận hồn lực mạnh. Tiền công không đắt. | th-15', 'lt-2'),
    k('Nhờ chữa, hỏi luôn cách băng bó', 'ngo 11', 'Ông vừa làm vừa giảng, thấy ngươi nhớ nhanh thì chỉ thêm một bài thuốc đắp vết cào của hồn thú. | th-18', 'Ngươi hỏi nhiều quá, ông gắt, băng qua loa rồi đòi tiền. | th-6', '', 'lt-2'),
    c('Cảm ơn, đi tiếp', 'Ông thầy lang nhún vai, thúc lừa đi. Vết thương vẫn nhức theo từng bước chân.')),

  E('hs_ganh_hat', 'Gánh hát võ hồn', { ...D, r: [1, 5] },
    'Ở ngã ba, một gánh hát rong dựng sân khấu tạm bằng mấy tấm ván. Người phun lửa có võ hồn là ngọn đuốc, cô gái múa có võ hồn là dải lụa tự bay; toàn võ hồn yếu, hồn lực chẳng được mấy cấp, nhưng diễn khéo. Ông bầu thấy ngươi đứng xem, mời lên góp một tiết mục.',
    k('Lên diễn một tiết mục', 'khi 11', 'Ngươi gọi võ hồn ra, làm mấy động tác cho đẹp mắt. Đám đông vỗ tay rào rào, ông bầu chia cho ngươi một phần tiền thưởng. | lt+3', 'Ngươi luống cuống, võ hồn hiện ra rồi tắt phụt. Đám đông cười ồ; ông bầu vỗ vai ngươi, bảo lần đầu ai cũng thế.'),
    c('Ngồi xem, thưởng ít tiền', 'Gánh hát diễn tới tối. Lúc thu dọn, cô gái múa kể gánh đi khắp các trấn, chuyện đâu cũng nghe qua. | nghe+2', 'lt-1'),
    c('Đi tiếp', 'Tiếng trống gánh hát đuổi theo ngươi một quãng dài.')),

  E('hs_dao_ngu', 'Lính đào ngũ', { ...D, r: [2, 6] },
    'Trong bụi cây ven đường có tiếng sột soạt. Một người lính trẻ chui ra, áo trận rách, giày mất một chiếc, hai tay giơ cao: "Đừng báo quan. Đơn vị ta bị lùa đi chặn hồn thú ở bìa rừng, chết quá nửa. Ta chỉ muốn về nhà."',
    c('Chia cho ít lương khô', 'Gã ăn ngấu nghiến, vái ngươi mấy vái rồi lẩn vào rừng theo đường tắt về quê.'),
    k('Dẫn gã tới trạm gác gần nhất', 'than 11', 'Quan coi trạm nghe ngươi kể, thấy gã chỉ là lính mới bị bỏ rơi, cho gã về đơn vị khác thay vì xử tội. Ngươi được trả công dẫn người. | lt+3', 'Quan coi trạm trói gã lại, bảo tội đào ngũ là chém. Gã nhìn ngươi lúc bị lôi đi. | lt+3'),
    c('Làm như không thấy', 'Ngươi nhìn thẳng con đường trước mặt mà đi. Tiếng sột soạt sau lưng xa dần.')),

  E('hs_chay_rung', 'Cháy rừng ven đường', { ...D, r: [5, 10] },
    'Khói đen bốc lên sau rặng đồi, gió đẩy đám cháy rừng về phía một thôn nhỏ dưới thung. Hồn thú lớn nhỏ chạy tràn qua đường, chẳng con nào để ý tới người. Dân thôn xách thùng nước chạy ngược lên đồi, nhỏ bé như kiến.',
    k('Phá một dải ngăn lửa', 'can 12', 'Ngươi dồn hồn lực quật đổ cả một dãy cây, dân thôn cào sạch lá khô. Lửa tới dải đất trống thì lụi dần. Trưởng thôn mổ lợn đãi ngươi, gửi thêm ít tiền đi đường. | lt+5 nghe+1', 'Ngươi phá được một đoạn thì khói ngạt ập tới. Dân thôn lôi ngươi ra, người đầy vết bỏng. | th+18'),
    k('Chặn con hồn thú hoảng loạn lao về phía thôn', 'luc 12 thu', 'Con hồn thú bị lửa đuổi, mắt đỏ ngầu, ngã xuống ngay đầu thôn.', 'Nó hất ngươi văng vào bờ rào, phá tan nửa dãy chuồng rồi chạy mất vào khói. | th+16'),
    c('Đi vòng tránh khói', 'Ngươi vòng qua phía trên gió. Chiều hôm ấy, nhìn lại, cả sườn đồi đã đen.')),

  E('hs_cau_thu_tien', 'Cầu của nhà bá tước', { ...D, r: [1, 6] },
    'Cây cầu đá duy nhất qua khe núi có chòi gác, cờ hiệu một nhà bá tước bay phần phật. Hai gia đinh cầm gậy đứng chắn: "Qua cầu nộp tiền. Hồn sư gấp đôi." Dưới chân cầu, một bà già gánh rau đang đếm từng đồng xu lẻ.',
    c('Nộp, trả luôn phần cho bà già', 'Gia đinh nhận tiền, giơ gậy cho qua. Bà già cảm ơn rối rít, nhét vào tay ngươi một bó rau. | than+1', 'lt-3'),
    k('Không nộp, đi thẳng', 'luc 10 tu x2 tha =Gia_đinh', 'Hai gã gia đinh nằm sóng soài trên mặt cầu. Ngươi đi qua, bà già gánh rau lật đật theo sau.', 'Hai gã gia đinh có hồn lực, đánh ngươi bầm dập rồi thu gấp ba. | th+10 lt-4'),
    c('Leo xuống lội qua khe', 'Mất nửa ngày, nước lạnh ngập tới ngực, nhưng không mất đồng nào. | nam+0.01')),

  // ===== Bế quan =====
  E('hs_tu_dem_dong', 'Đêm đông lạnh cóng', { ...T, r: [1, 4] },
    'Nửa đêm, gió lùa qua khe vách, đống lửa trong góc đã tàn thành tro. Hơi lạnh bò từ đầu ngón chân lên, hồn lực trong người chạy chậm lại như nước sắp đóng băng.',
    k('Vận hồn lực sưởi người', 'can 11', 'Ngươi ép hồn lực chạy nhanh hơn, từng vòng từng vòng, tới khi mồ hôi rịn ra giữa đêm đông. Sáng ra, kinh mạch thông hơn hẳn. | tv+0.3', 'Hồn lực chạy được nửa vòng thì đông cứng. Ngươi cảm lạnh, sốt mê man ba ngày. | th+10'),
    c('Dừng tu, nhóm lại lửa', 'Lửa bén, gian phòng ấm dần. Ngươi ngồi hơ tay tới sáng; chậm một đêm cũng chẳng sao.')),

  E('hs_tu_vo_hon_hien', 'Võ hồn tự hiện', { ...T, r: [6, 10] },
    'Đang nhập định, võ hồn của ngươi tự hiện ra, không gọi mà tới. Các vòng hồn hoàn quanh người sáng rực, ánh sáng hắt qua khe cửa ra tận ngoài sân. Bên ngoài có tiếng người xì xào, rồi tiếng bước chân lại gần.',
    k('Mặc người ngoài, theo nó mà tu', 'ngo 12', 'Ngươi để võ hồn tự vận, chỉ lặng lẽ nhìn theo. Nó đi một vòng hồn lực mà ngươi chưa từng nghĩ tới. Lúc nó thu lại, tiếng bước chân ngoài sân đã đi xa. | tv+0.6', 'Ngươi phân tâm nghe tiếng bước chân, võ hồn chao đi rồi tắt phụt. Ngực ngươi tức nghẹn mấy ngày. | th+12'),
    k('Thu võ hồn lại', 'khi 11', 'Ngươi kéo võ hồn về từng chút một. Ánh sáng tắt, ngoài sân lại yên. | tv+0.2', 'Thu lại quá gấp, hồn lực dội ngược vào ngực. | th+8'),
    c('Dừng tu, ra mở cửa', 'Ngoài sân là mấy người hàng xóm tò mò. Ngươi giải thích qua loa, đóng cửa ngồi lại từ đầu.')),

  E('hs_tu_tieng_tre', 'Tiếng trẻ con ngoài vách', { ...T },
    'Ngoài vách, lũ trẻ hàng xóm chơi trò hồn sư đánh hồn thú, đứa nào cũng hét thật to tên hồn kỹ tự bịa ra. Tiếng cười, tiếng que gỗ đập nhau cứ vang lên đúng lúc ngươi sắp nhập định.',
    k('Ngồi yên, coi tiếng ồn như tiếng gió', 'than 11', 'Tới chiều thứ ba, tiếng hét của lũ trẻ vẫn còn đó, mà lòng ngươi đã yên như mặt ao. | tv+0.3', 'Ngươi càng cố không nghe lại càng nghe rõ. Ba ngày ngồi uổng. | nam+0.01'),
    c('Ra chơi với chúng một lúc', 'Ngươi gọi võ hồn ra cho lũ trẻ xem thật. Chúng há hốc mồm, rồi kéo nhau đi chỗ khác chơi cho ngươi yên. Từ đó cả xóm gọi ngươi là "thầy".'),
    c('Dời chỗ tu', 'Ngươi ôm chăn sang gian nhà kho phía sau. Ẩm, nhưng yên. | nam+0.01')),

  E('hs_tu_giong_set', 'Giông sét giữa kỳ bế quan', { ...T, r: [3, 8] },
    'Giông kéo tới giữa lúc ngươi đang ngồi tu. Sét đánh trúng cây thông già ngay trước cửa, chẻ nó làm đôi, mùi nhựa cháy xộc vào. Hồn lực trong người ngươi rung lên theo từng tiếng sấm, như muốn bật ra ngoài.',
    k('Ra ngồi giữa trời giông', 'khi 12', 'Ngươi ngồi xếp bằng giữa mưa, để hồn lực rung theo sấm rồi lắng theo mưa. Tới khi giông tan, kinh mạch như được gột rửa. | tv+0.6', 'Một tia sét đánh xuống tảng đá cạnh ngươi. Ngươi bị hất văng, tóc cháy xém, tai ù cả tuần. | th+18'),
    k('Ngồi yên trong nhà, giữ nhịp', 'than 10', 'Sấm cứ việc sấm, ngươi cứ việc thở. Giông tan, nhịp tu không lệch chút nào. | tv+0.2', 'Mỗi tiếng sấm giật ngươi khỏi định một lần. Đêm ấy coi như bỏ.'),
    c('Dừng tu, dập lửa cây thông', 'Ngươi lấy áo đập tắt mấy đốm lửa bén vào cỏ khô trước cửa. Mất một đêm tu, giữ được chỗ ở.')),

  E('hs_tu_bong_thu_cu', 'Bóng con hồn thú cũ', { ...T, r: [2, 5] },
    'Nhập định sâu, ngươi thấy mình đứng giữa khu rừng hôm lấy hồn hoàn đầu tiên. Con hồn thú năm ấy đứng đối diện, không gầm, không lao tới, chỉ nhìn. Vòng hồn hoàn đầu tiên trên người ngươi nóng ran.',
    k('Cúi đầu trước nó', 'than 11', 'Con thú nhìn ngươi một lúc lâu rồi quay lưng đi vào rừng. Tỉnh lại, vòng hồn hoàn đầu tiên dịu xuống, hồn lực chảy qua nó trơn tru hơn trước. | tv+0.4', 'Ngươi cúi đầu mà lòng không cúi. Con thú gầm lên, giấc định vỡ tan. | th+8'),
    k('Đè nó xuống', 'khi 12', 'Ngươi dồn hồn lực ép bóng con thú tan thành sương. Vòng hồn hoàn nguội đi, nghe lời ngươi hơn. | tv+0.3', 'Bóng con thú vồ lấy ngươi. Ngươi bật tỉnh, mồ hôi ướt đẫm, ngực nhói từng cơn. | th+14'),
    c('Mở mắt', 'Ngươi dừng buổi tu, ra sân rửa mặt. Lòng vẫn còn gợn.')),

  E('hs_tu_thu_nha', 'Thư nhà', { ...T, age: [8, 25] },
    'Đang bế quan, có người gõ cửa đưa thư. Thư nhà, nét chữ của ông viết thuê đầu thôn: mẹ ngươi ốm đã nửa tháng, nằm liệt không dậy được. Ở nhà không ai dám gọi ngươi về, sợ lỡ việc tu.',
    c('Bỏ dở, về ngay', 'Ngươi đi suốt đêm về tới nhà. Có người trông, mẹ ngươi dần khỏe lại. Ngươi ở nhà một mùa, gánh nước, sắc thuốc. | nam+0.25 lt-1 than+1'),
    c('Gửi tiền về mua thuốc', 'Ngươi gói tiền dành dụm gửi theo người đưa thư, rồi ngồi lại. Mấy hôm sau mới tập trung nổi.', 'lt-3'),
    k('Tu nốt quãng này rồi về', 'than 12', 'Ngươi ép lòng ngồi thêm mười ngày, tu trọn rồi mới về. Mẹ đã đỡ, chỉ hỏi sao gầy thế. | tv+0.4 nam+0.1', 'Mười ngày ấy ngươi chẳng tu được gì, đêm nào cũng mơ thấy bếp lửa nhà mình tắt. Về tới nơi, mẹ đã đỡ, còn lòng ngươi thì chưa. | nam+0.1')),

  // ===== Người quen =====
  E('hs_quen_vay_san', '{npc} hỏi vay tiền', { who: { quen: true, here: true, hc: [0, 100], realm: [1, 6] }, cd: 30 },
    '{npc} ngồi xuống cạnh ngươi ở {noi}, xoay chén nước mãi không uống. Mãi mới nói: đã chạm bình cảnh nửa năm, muốn thuê một đội săn dẫn vào rừng lấy hồn hoàn, mà tiền thuê thì còn thiếu.',
    k('Cho vay', 'khi 10', 'Ba tháng sau {npc} quay lại, vòng hồn hoàn mới sáng trên người, trả đủ cả tiền lẫn một bữa rượu. | lt+8 hc+12', 'Đội săn lấy tiền mà làm ăn ẩu, {npc} về tay không, mặt xám ngoét, hứa sẽ trả dần. | hc+6', '', 'lt-6'),
    c('Cho hẳn một ít, không cần trả', '{npc} nhìn túi tiền một lúc rồi nhận, không nói được câu nào. | hc+15', 'lt-3'),
    c('Nói thật mình cũng đang túng', '{npc} gật đầu, cười gượng: "Ta hỏi thử thôi." | hc-3')),

  E('hs_quen_tien_cu', 'Thư nhờ tiến cử', { who: { quen: true, hc: [10, 100], thu: true }, r: [3, 10], cd: 40 },
    'Người đưa thư mang tới một gói quà quê và lá thư của {npc}: một đội săn có tiếng đang tuyển người, cần thư tiến cử của một hồn sư cảnh giới cao. {npc} không quen ai khác ở cảnh giới như ngươi.',
    k('Viết thư, bảo đảm bằng tên mình', 'than 11', 'Nửa năm sau đội trưởng đội săn gửi thư cảm ơn: {npc} làm việc chăm, đáng tin. Kèm theo ít tiền mừng người tiến cử. | hc+15 lt+3', '{npc} vào đội được ba tháng thì bỏ đi giữa chuyến săn, để cả đội kẹt trong rừng. Đội trưởng viết thư trách ngươi nặng lời. | hc+5'),
    c('Viết thư, chỉ nói những gì mình biết', 'Ngươi chỉ viết những gì đã thấy tận mắt, không thêm không bớt. {npc} đọc bản sao, hơi tiu nghỉu nhưng vẫn cảm ơn. | hc+6'),
    c('Từ chối', 'Ngươi không muốn đặt tên mình vào việc của người khác. Gói quà quê ngươi gửi trả lại. | hc-6')),

  E('hs_quen_khan_theu', 'Chiếc khăn thêu', { who: { quen: true, here: true, hc: [35, 100], age: [14, 40] }, age: [14, 40], one: true, w: 6 },
    'Lúc chia tay ở {noi}, {npc} dúi vào tay ngươi một chiếc khăn gấp vuông rồi quay đi rất nhanh, tai đỏ ửng. Mở ra, góc khăn thêu một vòng hồn hoàn màu vàng, đường kim còn vụng, có chỗ sợi chỉ bị tháo ra thêu lại mấy lần.',
    c('Đuổi theo, nói thật lòng mình', 'Hai người đứng dưới gốc cây đầu {noi} nói chuyện tới khi trời tối. Chuyện sau này ra sao chưa ai biết, nhưng tối ấy cả hai đều cười nhiều. | hc+25'),
    c('Cất khăn, giữ lòng mình cho riêng', 'Ngươi gấp khăn cất vào ngực áo. Lần sau gặp lại, không ai nhắc tới, nhưng {npc} thấy góc khăn thò ra khỏi túi ngươi thì mỉm cười. | hc+10'),
    c('Trả lại khăn, nói nhẹ nhàng', '"Ta chỉ coi ngươi là bạn." {npc} cầm lại khăn, gật đầu, bảo không sao. Mấy tháng sau mới lại cười với ngươi như cũ. | hc-10')),

  E('hs_quen_len_cap', '{npc} lên cấp, đổi giọng', { life: ['dot_pha'], cd: 2 },
    'Tin {npc} vừa đột phá truyền tới, kèm một lá thư. Thư không hỏi han gì, chỉ viết: "Ta sắp vào rừng săn vòng mới, thiếu người xách đồ. Ngươi tới thì ta trả công hậu." Nét chữ to, phóng, khác hẳn những lá thư trước.',
    c('Cười cho qua, gửi lời mừng', 'Ngươi viết mấy chữ chúc mừng, không nhắc tới chuyện xách đồ. Người mới lên cấp hay quên mình từng đứng ở đâu; rồi sẽ nhớ lại. | hc+3'),
    k('Viết thư đáp lại cho xứng', 'than 11', 'Ngươi đáp: xách đồ thì không, săn chung thì được, chia đôi như xưa. {npc} đọc xong gửi thư xin lỗi, hẹn ngày uống rượu. | hc+10', 'Lời đáp của ngươi gay gắt hơn ngươi định. {npc} không hồi âm nữa. | hc-12'),
    c('Nuốt cục tức, ngồi tu gấp đôi', 'Đêm ấy ngươi ngồi tới sáng, hồn lực chạy dồn dập mà lòng không yên. Lên được một chút, nhưng không vui. | tv+0.2 hc-3')),

  E('hs_quen_bat_hoa', 'Hai người góp vốn', { who: { quen: true, hc: [0, 100], two: true }, cd: 40, w: 7 },
    '{npc} và {npc2} từng chung tiền mở một quầy bán thịt hồn thú ở chợ, giờ thì cãi nhau tới mức chia đôi cả cái bàn. Hai người cùng tìm tới ngươi, mỗi người ôm một cuốn sổ, ai cũng bảo người kia ăn bớt.',
    k('Ngồi soát cả hai cuốn sổ', 'ngo 12', 'Soát tới khuya thì ra: tiền không ai ăn bớt, mà thất thoát vì quả cân của người cung hàng bị non. Hai người nhìn nhau, gãi đầu, rủ nhau đi tìm kẻ bán hàng. | hc+12 hc2+12', 'Hai cuốn sổ chép hai kiểu, ngươi soát rối cả mắt mà không ra. Cả hai cùng trách ngươi không giúp được gì. | hc-4 hc2-4'),
    c('Đứng về phía {npc}', '{npc} vỗ vai ngươi, {npc2} quay đi không nói một lời. Quầy hàng từ đó chỉ còn một chủ. | hc+10 hc2-15'),
    c('Bảo hai người tự lo', 'Việc tiền nong giữa hai người, ngươi không muốn chen vào. Cả hai đều hơi thất vọng. | hc-2 hc2-2')),

  E('hs_quen_bo_nghe', '{npc} muốn bỏ nghề', { life: ['that_bai'], cd: 2 },
    '{npc} đột phá không thành, nằm liệt mấy tháng mới dậy được. Lá thư gửi ngươi viết run run: "Ta tính về quê làm ruộng. Hồn sư mà sợ hồn hoàn thì làm hồn sư làm gì. Ngươi nghĩ sao?"',
    k('Viết thư khuyên ở lại', 'ngo 11', 'Ngươi kể lại những lần chính mình suýt bỏ. {npc} đọc xong, ở lại. Mấy tháng sau thư mới tới: đã đứng dậy, đang tập lại từ đầu. | hc+15', 'Lời khuyên của ngươi nghe như lời của người chưa từng ngã. {npc} không hồi âm. | hc-3'),
    c('Bảo cứ về, làm ruộng cũng là sống', '{npc} hồi âm, chữ đã vững hơn: "Ngươi là người đầu tiên không bảo ta hèn." | hc+10'),
    c('Chưa biết nói gì, để thư đó', 'Lá thư nằm trên bàn ngươi cả tháng. Lúc ngươi viết được thư trả lời, {npc} đã về quê. | hc-4')),

  E('hs_quen_do_cu', 'Đồ cũ của {npc}', { life: ['qua_doi'], cd: 2 },
    'Ngươi ghé qua nhà {npc} thì thấy người nhà bày đồ cũ của người đã khuất ra trước cửa bán dần: đôi ủng da mòn gót, con dao săn, cái túi da, và một xấp giấy ghi chép mép quăn. Bà mẹ già nhận ra ngươi ngay: "Nó hay nhắc tới cháu."',
    c('Mua xấp giấy ghi chép', 'Đó là ghi chép mấy năm đi săn của {npc}: bãi nào có hồn thú gì, mùa nào chúng xuống suối uống nước. Nét chữ cẩu thả, mà chính xác. | nghe+3', 'lt-2'),
    c('Mua hết, trả hơn giá', 'Bà mẹ không chịu nhận dư, ngươi phải nói dối là đồ tốt, đáng giá ấy. Xấp giấy ghi chép nằm dưới đáy túi da. | nghe+3 than+1', 'lt-5'),
    c('Thắp nén hương rồi đi', 'Ngươi không nỡ mặc cả đồ của người đã khuất. Bà mẹ tiễn ngươi ra tận ngõ.')),

  E('hs_quen_gui_nha', 'Nhờ trông nhà', { who: { quen: true, here: true, hc: [20, 100], cao: true }, cd: 40 },
    '{npc} sắp đi Cực Bắc săn hồn hoàn, chuyến này không biết bao giờ về. Ở {noi}, {npc} gửi ngươi chìa khóa căn nhà nhỏ và nhờ một việc: ở nhà còn cha mẹ già, thỉnh thoảng ghé xem giúp.',
    c('Nhận lời, ghé thăm đều', 'Một năm, ngươi ghé đều, gánh nước, sửa mái. Lúc {npc} về, tóc rối, người gầy rộc, việc đầu tiên là ôm lấy ngươi, rồi dúi vào tay ngươi một túi tiền. | nam+0.1 hc+20 lt+5'),
    k('Nhận lời, thuê người làm thay', 'khi 10', 'Người làm thuê chăm chỉ, hai ông bà khen ngươi biết lo. {npc} về, cảm ơn ngươi rối rít. | hc+10', 'Người làm thuê ăn bớt tiền, để hai ông bà đói mấy bữa. {npc} về biết chuyện, không trách ngươi câu nào, và cũng không cười với ngươi nữa. | hc-12', '', 'lt-3'),
    c('Từ chối', '{npc} gật đầu, cất chìa khóa: "Ừ, phiền ngươi quá." | hc-4')),

  E('hs_quen_hoi_vong', '{npc} hỏi chuyện chọn vòng', { who: { quen: true, here: true, hc: [0, 100], realm: [1, 3] }, r: [4, 10], cd: 30 },
    '{npc} sắp lấy hồn hoàn mới, ngồi trước mặt ngươi ở {noi} với tờ giấy chép tên ba con hồn thú: một con niên hạn vừa sức, hai con già hơn mức an toàn. "Ngươi đi trước ta xa rồi. Chọn giúp ta."',
    c('Khuyên chọn con vừa sức', '{npc} hơi tiếc, nhưng nghe. Mấy tháng sau báo tin: hấp thu êm, không đau ngày nào. | hc+8'),
    k('Giảng kỹ cách nhìn hồn thú', 'ngo 11', '{npc} chép lại từng lời. Giảng xong, chính ngươi cũng thấy rõ hơn những gì mình từng làm theo bản năng. | hc+10 tv+0.1', 'Ngươi giảng rối, càng nói {npc} càng hoang mang. | hc+2'),
    c('Bảo đó là việc {npc} phải tự chọn', '{npc} gấp tờ giấy lại, im lặng một lúc. "Ừ. Phải rồi." | hc-3')),

  E('hs_quen_tin_don', 'Lời đồn về {npc}', { who: { quen: true, hc: [5, 100] }, k: 'thon tran thanh kinh cho', cd: 40 },
    'Trong quán rượu ở {noi}, mấy hồn sư săn thuê to tiếng: chuyến săn trước, {npc} ôm trọn tiền thưởng của cả đội rồi bỏ trốn. Có người quay sang hỏi ngươi: "Nghe nói ngươi quen nó?"',
    c('Bênh {npc}', 'Ngươi nói thẳng: người ngươi biết không phải loại ấy. Quán im đi một lúc. Chuyện tới tai {npc}, mấy tháng sau có thư cảm ơn. | hc+12'),
    k('Đi hỏi cho ra lẽ', 'than 12', 'Ngươi lần ra người cùng đội: tiền thưởng do đội trưởng giữ, {npc} chỉ là kẻ bị đổ tội. Ngươi kể lại giữa quán, gã đội trưởng phải lủi đi. | hc+18 nghe+1', 'Hỏi tới đâu cũng chỉ nghe thêm một lời đồn khác. Ngươi bỏ cuộc, lòng vẫn còn ngờ. | hc-2'),
    c('Lặng thinh', 'Ngươi uống cạn chén rượu, không nói gì. Đám hồn sư nhún vai, quay sang chuyện khác.')),

  // ===== Đời thường, tuổi thơ =====
  E('hs_tho_mua_gat', 'Mùa gặt', { k: 'thon', age: [6, 12], r: [1, 3] },
    'Lúa chín vàng cả cánh đồng {noi}, nhà nào cũng thiếu người. Cha mẹ ngươi cắt từ lúc sương chưa tan tới khi tối mịt, lưng không thẳng lên được. Đứa trẻ nào trong thôn cũng phải ra đồng, kể cả đứa vừa thức tỉnh võ hồn.',
    c('Ra đồng gặt cùng', 'Một mùa gặt, tay ngươi phồng rộp rồi chai lại. Hồn lực không giúp được nhiều, nhưng sức thì lên. | nam+0.25 can+1'),
    k('Gọi võ hồn ra giúp gánh lúa', 'khi 10', 'Có hồn lực, ngươi gánh nặng hơn cả người lớn. Cả thôn xúm lại xem, cha ngươi cười tít mắt. | nam+0.25 tv+0.2', 'Gánh nặng quá, ngươi trượt chân ngã xuống bờ mương, cả gánh lúa đổ xuống nước. | nam+0.25 th+6'),
    c('Trốn ra bìa rừng ngồi tu', 'Ngươi ngồi tu suốt mùa gặt. Tối về, mẹ không mắng, chỉ múc cơm cho ngươi trước rồi đi nằm, không nói gì. | tv+0.3')),

  E('hs_tho_cho_phien', 'Chợ phiên đầu tháng', { k: 'tran thon cho', age: [6, 14] },
    'Mẹ dúi vào tay ngươi mấy đồng xu, dặn mua muối ở chợ phiên {noi}. Chợ đông nghịt: người bán kẹo đường nặn hình hồn thú, ông đồ bày tranh vẽ các loài hồn thú có ghi niên hạn, một gánh bánh rán thơm lừng. Mấy đồng xu trong tay bỗng nóng ran.',
    c('Mua muối, về thẳng', 'Mẹ đếm lại tiền thừa, xoa đầu ngươi. Tối ấy cơm có thêm đĩa trứng.'),
    c('Mua tờ tranh hồn thú, nói dối là rơi mất tiền', 'Đêm nào ngươi cũng mở tờ tranh ra xem, thuộc lòng tên, hình dạng, niên hạn từng loài. Muối thì nhà phải đi vay. | ngo+1'),
    k('Mặc cả để mua được cả hai', 'khi 11', 'Ngươi mặc cả tới mức ông đồ bật cười, bán rẻ tờ tranh cũ rách góc. Muối vẫn đủ cân. | nghe+1', 'Ngươi mải mặc cả, lúc quay lại thì gánh muối đã dọn. Về nhà tay không, bị mắng một trận.')),

  E('hs_tho_le_den', 'Lễ hội đèn', { k: 'tran thanh', age: [6, 14] },
    'Đêm rằm, phố {noi} treo đèn lồng kín hai bên: đèn cá chép, đèn hình hồn thú, đèn hình vòng hồn hoàn đủ màu. Cuối phố có quầy đố đèn, đoán đúng câu đố treo dưới đèn thì được mang đèn về. Trẻ con chen nhau đỏ mặt.',
    k('Chen vào đố đèn', 'ngo 11', 'Ngươi đoán trúng ba câu liền, ôm về chiếc đèn lồng hình vòng hồn hoàn màu tím. Lũ trẻ cả xóm nhìn theo. | khi+1', 'Ngươi đoán sai cả ba, lại bị đứa bên cạnh giành mất lượt.'),
    c('Đi xem rước đèn tới khuya', 'Đoàn rước đi qua, có cả hồn sư cưỡi ngựa, võ hồn sáng rực dẫn đầu. Ngươi đứng nhìn tới lúc đèn tắt hết.'),
    c('Giúp ông bán đèn trông quầy', 'Ông trả công bằng một chiếc đèn cá chép và mấy đồng xu. | lt+1')),

  E('hs_tho_bi_che', 'Bị chê võ hồn', { k: 'thon tran', age: [6, 12], r: [1, 3], one: true },
    'Ở bãi đất trống {noi}, mấy đứa lớn hơn chặn ngươi lại. Thằng cầm đầu vừa có hồn hoàn đầu tiên, gọi võ hồn ra cho cả bọn xem, rồi chỉ vào ngươi: "Võ hồn của mày thì làm được gì? Gãi lưng à?" Cả bọn cười ầm.',
    k('Lao vào đánh', 'luc 9 tu x3 tha =Đứa_lớn', 'Ngươi đánh ngã thằng cầm đầu, hai đứa kia bỏ chạy. Từ hôm ấy không đứa nào chặn đường ngươi nữa. | than+1', 'Ba đứa đè ngươi xuống đất. Về nhà mặt mũi bầm tím, mẹ ngươi khóc. | th+10'),
    c('Lờ đi, về tập chăm hơn', 'Ngươi không nói gì, đi thẳng. Mấy tháng sau đó, ngày nào ngươi cũng tập tới tối mịt. | nam+0.25 tv+0.3'),
    c('Mách người lớn', 'Cha thằng cầm đầu bị gọi ra, xin lỗi cha mẹ ngươi. Bọn nó không trêu trước mặt nữa, sau lưng thì vẫn gọi ngươi là "đồ gãi lưng".')),

  E('hs_tho_mat_mua', 'Năm mất mùa', { k: 'thon', age: [6, 14], one: true },
    'Năm ấy hạn hán, ruộng nứt nẻ như mai rùa. Trong nhà chỉ còn nửa hũ gạo, cha ngươi bàn với mẹ chuyện bán con bò cày. Đêm đêm ngươi nghe tiếng mẹ thở dài sau vách.',
    c('Đi làm thuê cho nhà giàu trên trấn', 'Ngươi chăn ngựa, quét sân cho nhà giàu một mùa, đem tiền công về đưa mẹ. Con bò ở lại. | nam+0.25 can+1'),
    k('Vào rừng hái nấm, đào củ', 'khi 11', 'Ngươi thuộc từng gốc cây có nấm, từng sườn đồi có củ mài. Cả nhà sống qua mùa đói. | nam+0.25 nghe+1', 'Ngươi đi sâu quá, gặp một con hồn thú nhỏ, bị nó cào rách vai mới chạy thoát. | nam+0.25 th+12'),
    c('Nhịn bớt phần ăn của mình', 'Cả mùa ngươi ăn cháo loãng, người gầy rộc, mà không kêu một câu. | nam+0.25 th+5 than+1')),

  // ===== Núi, hang, đầm, Cực Bắc =====
  E('hs_mat_ong_vach', 'Tổ ong trên vách đá', { k: 'nui coc', r: [1, 5] },
    'Trên vách đá dựng đứng ở {noi} treo một tổ ong to bằng cái nong, mật vàng óng rỉ xuống thành vệt dài. Ong ở đây to bằng ngón tay cái, bụng có vân đỏ: cả một bầy hồn thú mười năm. Người buôn dưới trấn trả mật ong hồn thú gấp mười mật thường.',
    k('Hun khói rồi leo lên', 'can 11', 'Khói làm bầy ong lờ đờ. Ngươi cắt được nửa tổ, xuống tới chân vách mới bị đốt vài phát. | lt+6 th+4', 'Gió đổi chiều, khói tạt vào mặt ngươi. Cả bầy ong ùa ra, ngươi buông tay rơi xuống bụi cây. | th+16'),
    k('Đánh con ong chúa', 'luc 10 thu', 'Ngươi hạ được con ong chúa to bằng nắm tay. Bầy ong tan tác, mật về tay ngươi. | lt+4', 'Bầy ong bâu kín người ngươi. Ngươi lao xuống suối, mặt sưng vù mấy ngày. | th+14'),
    c('Ngắm rồi đi', 'Mật ngon thì ong cũng dữ. Ngươi nuốt nước bọt, đi tiếp.')),

  E('hs_song_ngam', 'Sông ngầm trong động', { k: 'dong hang', r: [3, 8] },
    'Sâu trong {noi} có tiếng nước chảy. Lần theo, ngươi gặp một dòng sông ngầm đen kịt, mặt nước lấp lánh những đốm sáng xanh: lũ cá không mắt, vảy phát quang, bơi thành vòng tròn quanh một tảng đá giữa dòng. Trên tảng đá, có thứ gì đó đang thở.',
    k('Lội ra tảng đá', 'luc 12 thu', 'Thứ trên tảng đá là một con hồn thú dạng kỳ nhông, da trắng bệch. Ngươi hạ được nó giữa dòng nước lạnh buốt.', 'Nó quẫy đuôi hất ngươi xuống nước. Dòng ngầm cuốn ngươi đi một đoạn dài mới bám được vách. | th+18'),
    k('Theo dòng nước tìm lối ra', 'ngo 11', 'Ngươi thả một mẩu gỗ, theo nó tới một khe sáng. Bên kia là một thung lũng chưa từng thấy trên tấm bản đồ nào. | nghe+3', 'Dòng nước chui vào khe đá hẹp. Ngươi quay lại, mất cả ngày trong bóng tối. | nam+0.01'),
    c('Lặng lẽ quay ra', 'Có những chỗ không cần biết cuối cùng có gì. Ngươi quay ra, ánh xanh tắt dần sau lưng.')),

  E('hs_dam_sen_dem', 'Đầm sen lúc trăng lên', { k: 'dam', r: [2, 7] },
    'Trăng lên, mặt {noi} phủ kín lá sen. Giữa đầm, mấy chục con ếch hồn thú da xanh ngọc ngồi trên lá, cùng kêu một nhịp, tiếng vang ra xa như tiếng trống. Ông lão chèo thuyền nan bảo: dân quanh đây tin ai ngồi nghe đủ một đêm trăng thì đầu óc sáng ra.',
    k('Ngồi trên bờ nghe tới sáng', 'ngo 11', 'Nhịp kêu dần hòa vào nhịp thở của ngươi. Gần sáng, hồn lực chạy theo nhịp ấy, đều và êm lạ thường. | tv+0.4', 'Muỗi đầm đốt ngươi sưng cả người, đầu óc chẳng sáng thêm chút nào. | th+3'),
    k('Bắt con ếch to nhất', 'luc 11 thu', 'Con ếch chúa to bằng cái nồi đồng ngã xuống, cả đầm im bặt.', 'Nó phun một luồng nước đục vào mắt ngươi rồi lặn mất. Ngươi lội bì bõm, ngã sấp xuống bùn. | th+10'),
    c('Thuê thuyền ông lão qua đầm', 'Ông lão chèo chậm rãi, kể chuyện những người từng chết đuối vì đuổi ếch đêm trăng. | nghe+1', 'lt-1')),

  E('hs_cuc_bac_thu_bang', 'Hồn thú ngủ trong băng', { k: 'samac', dg: [4, 5], r: [6, 10] },
    'Gió Cực Bắc mài mặt băng nhẵn như gương. Dưới lớp băng trong vắt, ngươi thấy một con hồn thú lông trắng cuộn tròn ngủ, to bằng cả gian nhà, ngực phập phồng rất chậm. Băng quanh chỗ nó nằm đã nứt chân chim, như có hơi ấm từ bên trong tỏa ra.',
    k('Phá băng, đánh khi nó còn mê', 'luc 13 thu', 'Nó tỉnh dậy giữa chừng, nhưng đã muộn. Con hồn thú khổng lồ gục xuống giữa những mảnh băng vỡ.', 'Nó tỉnh hẳn. Một cú vả quật ngươi văng xa mấy chục trượng trên mặt băng. | th+22'),
    k('Đánh dấu chỗ này rồi đi', 'than 11', 'Ngươi khắc dấu lên mấy tảng đá quanh đó, ghi nhớ đường tới. Biết đâu sau này cần. | nghe+2 co.thu_bang_cuc_bac', 'Gió tuyết xóa sạch đường về. Ngươi lạc hai ngày, ngón chân tê cóng. | th+10 nam+0.01'),
    c('Lặng lẽ đi vòng', 'Ngươi đi vòng thật xa, bước nhẹ như sợ đánh thức cả vùng băng.')),
];
