// Sự kiện hồn sư, lô 5: chuỗi thú triều (user duyệt tiền đề 2026-12-05).
// Điềm báo → thú triều tràn tới → con đầu đàn → sau thú triều. Trận 'thu' thắng thì hồn hoàn tự rơi (con mạnh nhất đã hạ).
// Cờ mới (để đợt sau dùng cho danh tiếng, ghi công):
//   co.thu_trieu_bao        đã báo Võ Hồn Điện về điềm thú triều.
//   co.thu_trieu_cong       đã giữ thành trong thú triều, được ghi công.
//   co.thu_trieu_dan        đã hộ tống dân chạy khỏi thú triều.
//   co.thu_trieu_anh_hung   đã hạ con hồn thú đầu đàn của thú triều.
//   co.thu_trieu_dung_thanh đã ở lại dựng lại thành sau thú triều.
//   co.thu_trieu_nguyen_nhan đã lần ra dấu vết cho thấy có kẻ cố ý gây thú triều (để ngỏ cho đợt sau).
import { c, E, k } from '../events/dsl.ts';

export const LO5 = [
  E('hs_thu_trieu_diem', 'Điềm thú triều', { k: 'thanh tran quan', dg: [1, 3], r: [1, 9], one: true, w: 6 },
    'Mấy tuần nay {noi} lạ lắm. Thợ săn vào rừng về tay không, bảo cả khu rìa rừng vắng tanh, không còn nghe tiếng hồn thú. Chim bay ngược về phía thành từng đàn, đậu kín mái ngói. Đêm qua, chó trong thành tru suốt tới sáng.',
    c('Báo phân điện Võ Hồn Điện', 'Chấp sự nghe xong thì im lặng rất lâu, rồi viết thư gửi gấp về điện. Mấy hôm sau có thêm hồn sư tới, cổng thành đóng sớm hơn mọi khi. | co.thu_trieu_bao sau.hs_thu_trieu_toi:0.2-0.6'),
    k('Vào bìa rừng dò thêm', 'than 11', 'Sâu trong rừng, ngươi thấy cây đổ thành từng vệt dài như có cả đàn lớn kéo qua, dấu chân đủ loại chồng lên nhau, tất cả cùng hướng ra ngoài. Ngươi quay về, kể cho người giữ cổng. | nghe+1 sau.hs_thu_trieu_toi:0.2-0.6', 'Ngươi đi quá sâu, bị một con hồn thú đang chạy loạn húc trúng. Lết được về tới cổng thành thì trời đã tối. | th+12 sau.hs_thu_trieu_toi:0.2-0.6'),
    c('Thu xếp rời đi sớm', 'Ngươi không đợi xem điềm ấy nghĩa là gì. Ngươi gói đồ, ra khỏi {noi} ngay sáng hôm sau.')),

  E('hs_thu_trieu_toi', 'Thú triều tràn tới', { chain: true },
    'Tin dữ tới tai ngươi: thú triều đã tràn ra khỏi rừng, nhắm thẳng {cu}. Người chạy nạn kể đất rung cả ngày, bụi che kín trời, hồn thú đủ loại chen nhau như nước vỡ bờ. Tường thành {cu} đang đỏ lửa, mọi hồn sư trong thành, từ học viên tới lão hồn sư, đều đã lên mặt tường chia nhau giữ từng đoạn.',
    k('Về giữ thành', 'luc 11 thu x4 ban3 +Hồn_sư_giữ_thành', 'Mọi hồn sư trong thành đều lên tường, mỗi tốp giữ một đoạn. Tốp của ngươi đánh suốt một ngày một đêm, tới khi tay không nhấc nổi. Dưới chân đoạn tường ấy, xác hồn thú chất cao tới lỗ châu mai. Tướng giữ thành ghi tên ngươi vào sổ công. | nam+0.05 lt+8 co.thu_trieu_cong sau.hs_thu_trieu_vuong:0.02-0.05',
      'Một đợt hồn thú tràn qua đoạn tường của tốp ngươi, hất ngươi rơi xuống phía trong thành. Người ta khiêng ngươi vào chỗ chữa thương. | nam+0.05 th+20 sau.hs_thu_trieu_sau:0.1-0.3'),
    k('Hộ tống dân chạy', 'can 12', 'Ngươi dẫn một đoàn mấy trăm người già trẻ con theo đường núi, chặn đuôi khi có hồn thú đuổi theo. Tới được thành bên cạnh, không mất người nào. | nam+0.1 khi+1 co.thu_trieu_dan sau.hs_thu_trieu_sau:0.1-0.3', 'Đoàn người quá đông, đi quá chậm. Hồn thú đuổi kịp đuôi đoàn. Ngươi giữ được phần lớn, nhưng không phải tất cả. | nam+0.1 th+15 co.thu_trieu_dan sau.hs_thu_trieu_sau:0.1-0.3'),
    c('Không về', 'Ngươi nhìn về phía {cu} rất lâu rồi đi hướng khác. Mấy tháng sau mới nghe tin thành ấy còn hay mất.')),

  E('hs_thu_trieu_vuong', 'Con đầu đàn', { chain: true },
    'Đợt thú triều thứ hai chưa tới thì cổng thành {cu} rung lên. Một con hồn thú to gấp mấy lần những con khác, mình đầy vết sẹo, lao thẳng vào cổng như muốn phá tan. Đám hồn thú phía sau dạt ra nhường đường cho nó: đây là con dẫn đầu cả thú triều. Các hồn sư khác còn đang ghìm bầy hồn thú trên tường; trước cổng lúc này chỉ có ngươi.',
    k('Ra cổng đánh nó', 'luc 14 thu', 'Con đầu đàn ngã xuống trước cổng thành. Đám hồn thú phía sau như mất hồn, tản dần về rừng. Cả thành hò reo tên ngươi. | lt+15 co.thu_trieu_anh_hung sau.hs_thu_trieu_sau:0.1-0.3',
      'Nó quá mạnh. Ngươi bị quật văng vào cánh cổng, gãy mấy cái xương sườn. Các hồn sư cấp cao phải xông ra mới đẩy được nó lùi. | th+30 sau.hs_thu_trieu_sau:0.1-0.3'),
    c('Theo các hồn sư cấp cao chặn từ xa', 'Ngươi đứng sau các hồn sư cấp cao, đánh vào những chỗ họ chỉ, giữ cho nó không tới được cổng. Trận ấy dài cả buổi chiều. Ngươi học được nhiều điều hơn cả năm tu luyện. | th+8 tv+0.3 sau.hs_thu_trieu_sau:0.1-0.3')),

  E('hs_thu_trieu_sau', 'Sau thú triều', { chain: true },
    'Thú triều rút về rừng. {cu} đổ nát một nửa, tường thành loang máu, ngoài cổng xác hồn thú nằm la liệt. Người sống sót đi tìm người thân giữa đống gạch vụn. Bên ngoài, đã có người buôn kéo xe tới mua xác hồn thú.',
    c('Ở lại dựng lại thành', 'Ngươi khiêng đá, đắp tường, dựng lại mấy dãy nhà cùng dân trong thành suốt nửa năm. Lúc ngươi đi, cả phố ra tiễn. | nam+0.5 khi+1 co.thu_trieu_dung_thanh'),
    c('Đi nhặt xác hồn thú bán', 'Da, xương, nanh của hồn thú bán được giá. Ngươi kéo mấy xe ra bán cho người buôn, túi đầy lên trông thấy. | nam+0.1 lt+10'),
    k('Đi tìm vì sao rừng nổi loạn', 'than 12', 'Lần ngược đường thú triều vào rừng sâu, ngươi gặp những cây cổ thụ bị đốt cháy theo hình vòng tròn, giữa vòng có tro của thứ gì đó không phải gỗ. Có kẻ đã cố ý dồn hồn thú ra. Ngươi ghi nhớ chỗ ấy. | nam+0.1 nghe+2 co.thu_trieu_nguyen_nhan', 'Rừng sau thú triều vẫn còn những con hồn thú bị thương, hung dữ hơn thường. Ngươi phải quay ra trước khi tìm được gì. | nam+0.1 th+12')),
];
