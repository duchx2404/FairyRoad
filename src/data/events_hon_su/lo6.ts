// Sự kiện hồn sư, lô 6: bị nhòm ngó hồn cốt (user duyệt tiền đề 2026-12-05). Chỉ xảy ra khi trên người có hồn cốt.
// Hiệu ứng: cuopcot = bị cướp khối quý nhất (thương theo vị trí, nặng hơn tự tách); nopcot = tự tách khối kém nhất giao đi;
// bancot = tự tách khối quý nhất giao đi (bán). Lựa chọn "Bay đi" cần ngoại phụ hồn cốt dạng cánh.
// Cờ mới để lại cho đợt sau:
//   co.san_cot_thu        đã hạ bọn săn cốt chặn đường.
//   co.quan_tro_san_cot   biết có quán trọ chuốc thuốc người mang hồn cốt.
//   co.tu_choi_ban_cot    đã từ chối bán hồn cốt cho một nhà quyền thế.
import { c, E, k } from '../events/dsl.ts';

const D = { on: 'duong' as const };
const CANH = { canh: true };

export const LO6 = [
  E('hs_san_cot_chan_duong', 'Bọn săn cốt', { ...D, dg: [2, 6], cot: 1, w: 6 },
    'Con đường qua {noi} hẹp lại giữa hai vách đá. Ba kẻ đeo mặt nạ da bước ra chặn trước, hai kẻ nữa chặn sau. Kẻ đứng giữa hít một hơi dài như chó săn đánh hơi, rồi cười: "Trên người ngươi có hồn cốt. Bọn ta ngửi thấy từ ba dặm." Giới hồn sư gọi chúng là bọn săn cốt: chuyên rình người mang hồn cốt đi một mình.',
    k('Đánh', 'luc 12 tu x3 =Kẻ_săn_cốt', 'Kẻ đeo mặt nạ cuối cùng gục xuống giữa đường đá. Ngươi lật mặt nạ của chúng ra: toàn những gương mặt không ai biết tên. | co.san_cot_thu',
      'Chúng đánh có bài bản, kẻ giữ người kẻ moi cốt. Ngươi gục xuống giữa hai vách đá.'),
    c('Tự tách khối kém nhất nộp cho chúng', 'Ngươi bảo chúng đứng yên, tự tay bóc khối hồn cốt ít giá trị nhất khỏi người mình rồi ném qua. Kẻ đứng giữa bắt lấy, ngắm nghía, rồi nghiêng đầu ra hiệu cho đồng bọn dạt sang. | nopcot'),
    k('Bỏ chạy', 'khi 12', 'Ngươi lao vào một khe đá bên đường, len lỏi tới khi tiếng bước chân sau lưng tắt hẳn.',
      'Chúng đã chặn sẵn cả lối khe đá. Kẻ đeo mặt nạ đè ngươi xuống, tay đã cầm sẵn con dao mỏng như lá lúa. | cuopcot'),
    c('Bay đi', 'Ngươi giương cánh vút lên khỏi hai vách đá. Bọn săn cốt chỉ còn biết đứng dưới chửi theo.', '', CANH)),

  E('hs_quan_tro_thuoc_me', 'Hương lạ trong quán trọ', { k: 'tran thanh quan', cot: 1, w: 5 },
    'Đêm ấy ngươi nghỉ ở một quán trọ ở {noi}. Gần nửa đêm, ngươi mơ hồ ngửi thấy một mùi hương ngọt lịm lùa qua khe cửa. Tay chân nặng như đổ chì. Ngoài hành lang có tiếng bước chân rất nhẹ dừng lại trước cửa phòng ngươi, rồi tiếng then cửa bị lách từ bên ngoài.',
    k('Gắng gọi tinh thần cho tỉnh', 'than 13', 'Tinh thần lực của ngươi xé được lớp sương mê trong đầu. Ngươi bật dậy đúng lúc cửa mở: hai bóng người cầm dao mỏng như lá lúa khựng lại, rồi lao qua cửa sổ chạy mất. Sáng ra, chủ quán cũng đã biến khỏi {noi}. | co.quan_tro_san_cot',
      'Ngươi tỉnh dậy lúc trời sáng, nằm sấp trên sàn, người đầy máu. Phòng trống trơn. Chủ quán cũng đã biến mất. | cuopcot',
      'Ngươi chỉ tỉnh được một nửa. Đủ để hất văng kẻ đang cúi xuống người mình, nhưng mũi dao của hắn đã kịp rạch một đường dài. Hai kẻ ấy bỏ chạy. | th+18 co.quan_tro_san_cot'),
    k('Cắn mạnh vào lưỡi cho tỉnh', 'can 13', 'Vị máu tanh làm đầu óc ngươi sáng ra. Ngươi lăn khỏi giường, chộp lấy kẻ vừa bước vào. Hắn vùng ra được, bỏ lại con dao mỏng như lá lúa, chạy mất. | th+3 co.quan_tro_san_cot',
      'Ngươi cắn tới bật máu mà mí mắt vẫn sụp xuống. Lúc tỉnh lại thì trời đã sáng, người đầy máu, phòng trống trơn. | cuopcot')),

  E('hs_hoi_mua_cot', 'Lời hỏi mua', { k: 'thanh kinh', r: [4, 10], cot: 1, one: true, w: 4 },
    'Tin ngươi mang hồn cốt quý không biết lọt ra từ đâu. Ở {noi}, quản gia của một nhà quyền thế tìm tới chỗ ngươi trọ, đặt lên bàn một hộp gỗ đầy kim hồn tệ. "Chủ nhân ta muốn khối hồn cốt quý nhất trên người ngươi. Giá này, cả {noi} không ai trả nổi."',
    c('Bán', 'Ngươi ở lại {noi} thêm một tháng, tự bóc khối ấy ra khỏi người. Quản gia nhận hồn cốt bằng hai tay, cúi chào, để lại hộp tiền. | nam+0.08 bancot lt+40'),
    c('Từ chối', 'Quản gia không ép. Ông ta đóng hộp lại, mỉm cười: "Chủ nhân ta ít khi nghe chữ không. Ngươi nghĩ thêm đi." | co.tu_choi_ban_cot sau.hs_hoi_mua_cot_chan:2-4')),

  E('hs_hoi_mua_cot_chan', 'Người của nhà quyền thế', { chain: true },
    'Trên đường ra khỏi {noi}, ba hồn sư mặc áo gia tướng chặn ngươi lại. Kẻ cầm đầu giơ lên tấm lệnh bài có huy hiệu ngươi từng thấy trên hộp tiền năm nào. "Chủ nhân ta vẫn muốn khối hồn cốt ấy. Hôm nay không còn hộp tiền nữa."',
    k('Đánh', 'luc 13 tu x3 tha =Gia_tướng', 'Ba gia tướng nằm lại bên đường. Ngươi ném tấm lệnh bài xuống cạnh chúng rồi đi tiếp. Nhà ấy sẽ còn nhớ tên ngươi.',
      'Ba gia tướng đè ngươi xuống. Kẻ cầm đầu làm rất gọn, như đã làm nhiều lần. | cuopcot'),
    c('Đưa cho xong', 'Ngươi tự bóc khối ấy ra khỏi người, ném cho kẻ cầm đầu. Hắn bắt lấy, gật đầu, dẫn hai tên kia đi. Không có hộp tiền nào cả. | bancot'),
    c('Bay đi', 'Ngươi giương cánh vút lên trước khi ba gia tướng kịp vây lại. Từ trên cao, ngươi thấy chúng đứng nhìn theo rất lâu.', '', CANH)),
];
