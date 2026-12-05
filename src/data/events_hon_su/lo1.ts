// Sự kiện thế giới hồn sư, lô 1 (user duyệt tên và tiền đề 2026-12-05).
// Hiệu ứng như bên tu tiên (src/data/events/dsl.ts): lt = kim hồn tệ, tv = phần của một cấp hồn lực.
// Không dùng tm (tâm ma), vat., sach. vì hồn sư không có. Đánh hồn thú ('thu') thắng thì hồn hoàn tự rơi ra.
import { c, E, k } from '../events/dsl.ts';

export const LO1 = [
  E('hs_huy_chuong', 'Huy chương hồn sư', { k: 'thanh kinh', r: [2, 11], one: true },
    'Trước phân điện Võ Hồn Điện ở {noi} có tấm bảng gỗ sơn son: "Hồn sư từ cấp 11 trở lên tới đăng ký, cấp huy chương, mỗi tháng lĩnh một đồng kim hồn tệ." Hàng người xếp ra tận cổng, phần lớn là thiếu niên vừa có hồn hoàn đầu tiên, tay nắm tờ giấy khai đã nhàu.',
    c('Vào xếp hàng đăng ký', 'Chấp sự đặt tay ngươi lên quả cầu thủy tinh đo hồn lực, chép tên, tuổi, võ hồn vào sổ, rồi đưa ngươi tấm huy chương đồng khắc một vòng hồn hoàn. Từ nay tháng nào cũng có tiền trợ cấp, và trong sổ Võ Hồn Điện có tên ngươi. | co.huy_chuong'),
    k('Đứng ngoài nghe người ta bàn chuyện', 'than 10', 'Đám hồn sư trẻ khoe nhau chỗ săn được hồn hoàn đầu tiên. Ngươi ghi nhớ mấy nơi họ nhắc tới. | nghe+3', 'Người ta nói toàn chuyện đâu đâu. Ngươi đứng mỏi chân mà chẳng được gì.'),
    c('Không đăng ký', 'Một đồng mỗi tháng không ít, nhưng ngươi không muốn tên mình nằm trong sổ của ai. Ngươi quay đi.')),

  E('hs_giay_phep_lh', 'Giấy phép Liệp Hồn', { k: 'thanh tran', r: [1, 3] },
    'Ở {noi} có quầy bán giấy phép vào Liệp Hồn Sâm Lâm, bãi săn đế quốc nuôi hồn thú cho hồn sư trẻ lấy vòng đầu. Người bán gõ ngón tay lên bảng giá: một tờ phép cho một người, vào ba ngày. Sau lưng ngươi, mấy đội săn đang gọi người góp tiền chung một tờ.',
    c('Mua một tờ phép', 'Người bán đóng dấu, dặn: khu ngoài toàn hồn thú dưới trăm năm, khu trong mới có con vài trăm năm, đừng tham. Ngươi nhớ kỹ đường vào. | nghe+2 co.phep_lh', 'lt-3'),
    c('Góp tiền theo một đội săn', 'Đội trưởng là hồn sư cấp hai mươi mấy, cho ngươi đi sau cùng. Ba ngày trong rừng, ngươi được nhìn người ta vây một con hồn thú trăm năm, biết hồn thú đánh ra sao. | nam+0.05 tv+0.2 nghe+1', 'lt-1'),
    k('Lẻn vào bằng lối mòn của thợ săn', 'khi 11', 'Không ai thấy ngươi. Ngươi đi một vòng khu ngoài, biết được đường lối mà không mất đồng nào. | nghe+2', 'Lính tuần bắt được ngươi ở hàng rào, phạt tiền rồi đuổi ra, còn cho ăn mấy roi. | lt-2 th+8')),

  E('hs_lao_hon_su', 'Lão hồn sư trong thôn', { k: 'thon', age: [6, 14], one: true },
    'Cuối {noi} có ông lão cụt một tay, mới dọn về ở. Người lớn bảo ông từng là hồn sư, mất tay vì một con hồn thú nghìn năm. Chiều nào ông cũng ngồi trước hiên, trẻ con xúm lại nghe ông kể chuyện hồn hoàn, chuyện niên hạn, chuyện người tham vòng già mà nổ tung.',
    c('Ngày nào cũng tới nghe', 'Ông lão giảng chậm mà kỹ: vòng đầu đừng quá bốn trăm năm, hồn thú hợp võ hồn mới đáng lấy, thấy hồn thú biết bỏ chạy mới là hồn sư sống lâu. Ngươi nghe suốt nửa năm. | nam+0.5 ngo+1'),
    c('Giúp ông bổ củi, gánh nước', 'Ông lão không cảm ơn, nhưng trước khi ngươi về, ông chỉ cho ngươi cách thở để hồn lực chạy đều. | nam+0.25 can+1'),
    c('Chuyện người già, nghe làm gì', 'Ngươi chạy đi chơi với lũ trẻ khác. Tiếng ông lão kể chuyện vọng theo sau lưng.')),

  E('hs_hoc_vien', 'Học viện sơ cấp tuyển sinh', { k: 'thanh kinh', age: [6, 12], r: [1, 11], one: true },
    'Học viện hồn sư sơ cấp ở {noi} mở cửa tuyển sinh. Con nhà khá đóng học phí rồi vào thẳng. Trẻ nhà nghèo có hồn lực thì được làm công độc sinh: học không mất tiền, đổi lại phải làm việc vặt cho học viện, ở chung một dãy nhà gỗ sau bếp.',
    c('Đóng học phí vào học', 'Thầy giảng lý thuyết hồn hoàn, hồn kỹ, cách đánh đội. Một năm trôi qua giữa sách vở và sân tập. | nam+1 ngo+1 tv+0.5 co.hoc_vien', 'lt-10'),
    c('Làm công độc sinh', 'Ban ngày quét sân, chẻ củi, tối mới được ngồi học. Một năm vất vả, người rắn lại, đầu óc cũng mở ra. | nam+1 can+1 ngo+1 co.hoc_vien co.cong_doc'),
    c('Không học, tự mình tu', 'Học viện dạy người thường, ngươi nghĩ mình không cần. Ngươi đi tiếp đường mình.')),

  E('hs_doi_san', 'Đội săn thuê người', { k: 'thanh tran thon', age: [6, 16], r: [1, 3] },
    'Một đội hồn sư săn thuê ghé {noi}, cần đứa nhỏ nhanh chân làm chân sai vặt: xách đồ, nhóm lửa, canh đêm. Trả công theo ngày, chuyến đi chừng một tháng trong rừng.',
    k('Đi theo đội săn', 'luc 10', 'Một tháng trong rừng, ngươi thấy họ bày trận, nhử hồn thú, chia nhau hồn hoàn. Lúc về, đội trưởng trả đủ công còn thưởng thêm. | nam+0.1 lt+4 nghe+2 tv+0.1', 'Một con hồn thú lao vào chỗ ngươi đang canh lửa. Người trong đội kéo ngươi ra kịp, nhưng ngươi về với cái chân què mấy tháng. | nam+0.1 lt+1 th+14'),
    c('Từ chối', 'Rừng sâu không phải chỗ cho đứa trẻ đi theo người lạ. Ngươi ở lại.')),

  E('hs_ban_phe', 'Bạn cùng lứa võ hồn phế', { k: 'thon tran', age: [6, 9], one: true },
    'Đứa bạn hàng xóm cùng làm lễ thức tỉnh với ngươi ở {noi}. Võ hồn của nó là cái cuốc gỗ, hồn lực không có lấy một cấp. Mấy hôm nay đi đâu cũng có người chỉ trỏ, gọi nó là "thằng cuốc". Chiều nay nó ngồi một mình ngoài bờ ruộng.',
    c('Ra ngồi cạnh nó', 'Ngươi không nói gì nhiều, chỉ ngồi đó tới khi trời tối. Lúc về, nó bảo: "Không làm hồn sư thì tao làm ruộng giỏi nhất thôn." | sau.hs_ban_phe_on:6-10'),
    c('Mặc kệ', 'Chuyện của nó, ngươi không xen vào.'),
    c('Theo mọi người trêu nó', 'Cả đám cười ầm. Nó đứng dậy, nhìn ngươi một cái rồi đi thẳng, không quay đầu. | sau.hs_ban_phe_han:6-10')),
  E('hs_ban_phe_on', 'Người làm ruộng giỏi nhất thôn', { chain: true },
    'Có người gọi tên ngươi giữa chợ. Ngươi phải nhìn lâu mới nhận ra đứa bạn năm nào ở {cu}, giờ là người buôn lúa có tiếng, xe hàng dài cả dãy.',
    c('Ngồi uống với nhau một chén', 'Nó kể chuyện mấy năm làm ruộng, đi buôn, cười to như hồi nhỏ. Lúc chia tay, nó nhét vào tay ngươi một túi tiền: "Hồn sư đi đường xa, cầm lấy." | lt+8 nghe+2')),
  E('hs_ban_phe_han', 'Người buôn lúa', { chain: true },
    'Ở chợ có người buôn lúa nhìn ngươi rất lâu. Đó là đứa bạn võ hồn phế năm nào ở {cu}. Nó không chào, chỉ dặn người làm: "Hàng nhà ta không bán cho người này."',
    c('Tới xin lỗi', 'Nó nghe hết, gật đầu, rồi vẫn không bán. "Tao không giận nữa. Chỉ là không quên." Ngươi đi về, thấy nhẹ người hơn.'),
    c('Bỏ đi', 'Ngươi đi chợ khác. Từ đó không ghé chỗ ấy nữa.')),

  E('hs_hon_luc_dao_dong', 'Hồn lực dao động', { on: 'tu', r: [1, 10] },
    'Đang bế quan, hồn lực trong người ngươi bỗng trào lên như nước lũ, chạy loạn khắp kinh mạch. Chỗ này căng, chỗ kia trống. Nếu dẫn được nó, có thể tiến một bước dài; nếu không, nó sẽ quay lại xé chính ngươi.',
    k('Thu tâm, ổn định lại', 'ngo 11', 'Ngươi thở chậm lại, dẫn từng dòng hồn lực về chỗ cũ. Khi nó lắng xuống, gốc rễ vững hơn trước. | tv+0.5', 'Hồn lực không nghe lời. Ngươi phải cắt ngang buổi tu, toàn thân đau nhức mấy ngày. | th+8'),
    k('Thuận đà ép lên', 'khi 12', 'Ngươi mở toang kinh mạch đón dòng lũ. Nó cuốn ngươi đi một quãng xa, xong một cấp như chớp mắt. | tv+1', 'Dòng lũ xé rách kinh mạch. Ngươi nôn ra máu, hồn lực tụt xuống. | th+20 tv-0.3', 'Ngươi ép lên được nửa đường thì kinh mạch rách. Được một ít, mất một ít. | tv+0.5 th+10')),

  E('hs_lo_ren', 'Lò rèn cần người', { k: 'tran thanh' },
    'Lò rèn đầu {noi} treo tấm bảng: cần người kéo bễ, trả công theo ngày. Ông thợ rèn râu cháy xém nhìn ngươi từ đầu tới chân: "Kéo được một ngày không ngất thì ở lại."',
    c('Làm công một mùa', 'Lửa nóng, bễ nặng, tối về tay không nhấc nổi bát cơm. Hết mùa, ông thợ trả đủ công, còn khen ngươi có sức. | nam+0.25 lt+4'),
    k('Để ý xem ông chọn thép', 'than 10', 'Ngươi thấy ông gõ từng thỏi thép nghe tiếng rồi mới nhặt. Thấy ngươi chú ý, ông dạy luôn mẹo nghe thép đoán tạp chất. | nam+0.25 lt+3 than+1', 'Ngươi nhìn mãi mà không hiểu ông làm gì, lại còn kéo bễ chậm bị trừ công. | nam+0.25 lt+2'),
    c('Không làm', 'Ngươi đi qua lò rèn, hơi nóng phả theo sau lưng.')),

  E('hs_ta_hon_su', 'Tà hồn sư', { k: 'thon tran', r: [2, 11] },
    'Mấy tháng nay {noi} mất ba đứa trẻ. Người ta thì thầm về tà hồn sư, loại hồn sư giết người để luyện võ hồn. Có người thấy bóng áo đen lảng vảng ở rìa rừng lúc chạng vạng.',
    c('Báo phân điện Võ Hồn Điện', 'Võ Hồn Điện cử người tới, lùng sục nửa tháng thì bắt được kẻ ấy trong một cái hang. Chấp sự ghi công ngươi, trả tiền thưởng. | lt+6'),
    k('Tự đi dò', 'luc 12 tu ma =Tà_hồn_sư', 'Kẻ áo đen ngã xuống. Trong hang của hắn, hai đứa trẻ còn sống. Dân trong vùng góp tiền tạ ơn ngươi. | lt+12 nghe+1', 'Tà hồn sư mạnh hơn ngươi tưởng. Ngươi thoát được về với vết thương sâu tới xương. | th+20'),
    c('Tránh xa', 'Chuyện này không phải sức ngươi lo nổi. Ngươi đi khỏi {noi} trước khi trời tối.')),

  E('hs_thu_non', 'Hồn thú non bị thương', { k: 'rung nui coc dong hang dam', r: [1, 10] },
    'Bên một gốc cây đổ, một con hồn thú non nằm thở dốc, chân sau kẹp trong bẫy thép của ai đó. Thấy ngươi, nó nhe răng gầm gừ mà không đứng dậy nổi.',
    k('Kết liễu nó', 'luc 9 thu tha', 'Nó gục xuống sau vài đòn.', 'Con thú non vùng ra được, cào ngươi mấy vết rồi tập tễnh chạy mất. | th+6'),
    c('Gỡ bẫy, băng chân cho nó', 'Nó cắn ngươi một phát lúc gỡ bẫy, rồi nằm yên cho ngươi băng. Lúc ngươi quay đi, nó vẫn nhìn theo. | khi+1 th+3'),
    c('Bỏ đi', 'Rừng có luật của rừng. Ngươi đi tiếp.')),
];
