// Đấu La: thế giới hồn sư trên nền Vạn Kiếp Tu Tiên.
//
// Cách làm (đọc từ mã game):
// - Cảnh giới: mod.addRealm đổi tên 6 cảnh giới gốc (cùng id) và thêm 9 bậc mới. Game tự kéo dài mọi bảng cân bằng
//   theo cảnh giới (chép số bậc cuối), mod đặt thêm chỉ số nền địch / thần thức NPC tăng dần cho bậc 6–14.
// - Cấp: mỗi cảnh giới có 4 tiểu cảnh cố định. Cấp tính theo tiến độ tu vi trong cảnh giới: chưa viên mãn là cấp 1–9,
//   Đại viên mãn đầy tu vi là cấp 10 (bình cảnh). Phong Hào Đấu La 91–99.
// - Đột phá thường bị khóa (bọc game.chuanBiDotPha / game.dotPha, khóa việc ev.dot_pha ở nơi chốn). Lên bậc chỉ bằng
//   hấp thu hồn hoàn: hành động mod gọi resolveBreakthrough của game với tỉ lệ ép 100% (móc breakthroughChance),
//   nên thọ nguyên, khí huyết, kinh mạch, nhật ký, sự kiện breakthrough chạy đúng đường gốc.
// - Võ hồn thay linh căn: dữ liệu linh căn vẫn giữ trong máy (lưới kinh mạch, tốc độ tu luyện cần nó), phẩm linh căn
//   theo phẩm võ hồn, hệ chính theo thuộc tính võ hồn.
// - Hồn thú: đơn vị địch loai yeu_thu. Đầu trận gắn niên hạn (đổi tên "… · 1.250 năm"), thắng trận thì mỗi con rơi một
//   hồn hoàn vào túi hồn hoàn của mod (modData theo kiếp).
const MOD_ID = 'dau_la';
const NAM_HE = ['kim', 'moc', 'thuy', 'hoa', 'tho'];

// Bậc 0–5 đổi tên cảnh giới gốc (giữ id), bậc 6–14 thêm mới
const TEN_BAC = [
  'Phàm Nhân', 'Hồn Sĩ', 'Hồn Sư', 'Đại Hồn Sư', 'Hồn Tôn', 'Hồn Tông',
  'Hồn Vương', 'Hồn Đế', 'Hồn Thánh', 'Hồn Đấu La', 'Phong Hào Đấu La',
  'Thần bậc 1', 'Thần bậc 2', 'Thần bậc 3', 'Thần Vương',
];
const ID_MOI = ['hon_vuong', 'hon_de', 'hon_thanh', 'hon_dau_la', 'phong_hao', 'than_1', 'than_2', 'than_3', 'than_vuong'];
const THO_MOI = [3500, 5000, 7000, 10000, 15000, 1000000, 1000000, 1000000, 10000000];
// Nhịp Đấu La (bậc 0–14): số năm bế quan ở tốc độ tu luyện 1 cho cả một cảnh giới (10 cấp hồn lực). Tổng Hồn Sĩ → cấp 100
// khoảng 23 năm; thiên phú cao nhất (Thiên linh căn + đột phá hoàn mỹ, tốc độ ≈ 1,7) khoảng 13–14 năm, nhanh hơn Đường Tam (19 năm).
const NAM_TU = [1, 0.5, 0.8, 1.2, 1.6, 2, 2.4, 2.8, 3.2, 4, 4.8, 10, 15, 20, 30];
const TU_VI_NAM_DL = 100; // tu vi một năm bế quan ở tốc độ 1 (game gốc 5)
const MOC_BQ_DL = [1 / 12, 0.25, 0.5, 1, 2]; // mốc bế quan: 1 tháng, 3 tháng, nửa năm, 1 năm, 2 năm
const XUNG_KICH_DL = [0, 0.05, 0.1, 0.1, 0.2, 0.25, 0.3, 0.35, 0.4, 0.5, 0.6, 1, 1, 1, 1];
const HE_TOC_DI = 125; // đi đường: Hồn Sĩ qua cả đại lục mất chừng 1–2 tháng
const NPC_HE_SO_DL = 0.22; // NPC thường tu chậm hơn người chơi tốc độ 1 chừng 4,5 lần
// Võ hồn cấp thần (tt20 trong VO_HON: Lục Dực Thiên Sứ, Kim Long, Ngân Long, Thánh Long, Kim Nhãn Hắc Long): tiên thiên 20 cấp
const TIEN_THIEN_THAN = 20;
/** Tốc độ tu luyện thêm (cộng vào Tuệ túc) theo tiên thiên hồn lực: mỗi cấp trên 5 +5% (10 cấp +25%), dưới 5 −5% (trần −20%);
 * hai mươi cấp +50%; song sinh võ hồn thêm +10%. */
const tueTucDL = (hl, songSinh) => (hl >= TIEN_THIEN_THAN ? 0.5 : Math.max(-0.2, Math.min(0.25, (hl - 5) * 0.05))) + (songSinh ? 0.1 : 0);

// Giới hạn chịu đựng của vòng 1–9 (năm). Hồn hoàn vượt giới hạn: tỉ lệ thành giảm, thất bại có thể bạo thể.
const GIOI_HAN = [400, 800, 2000, 5000, 12000, 20000, 50000, 80000, 100000];
// Niên hạn hồn thú theo cảnh giới của nó [thấp, cao]; vị trí trong khoảng theo tiểu cảnh
const NIEN_HAN = [
  [10, 99], [50, 450], [300, 900], [700, 2200], [1500, 6000], [4000, 14000],
  [10000, 25000], [18000, 55000], [40000, 90000], [70000, 120000], [100000, 300000], [300000, 1000000],
];
const MUC_NHAN = { lau_la: 0.85, thuong: 1, tinh_anh: 1.2, boss: 1.5 };
// Tuyến thời gian: năm 1000 của game = năm Đường Tam 6 tuổi thức tỉnh võ hồn (Đấu La 1). Đấu La 2 cách khoảng một vạn năm.
const NAM_DL1 = 1000;
const NAM_DL2_CACH_DL1 = 10000;
// ---- Hồn thú lớn của truyện (Đấu La 1–4; Đấu La 5 không có hồn thú) ----
// Mỗi mục sinh một khuôn địch `enemy.dau_la_<k>` và một sự kiện `ev.dau_la_<k>` (boot). Niên hạn cố định theo truyện
// (nam; không ghi = theo cảnh giới như hồn thú thường), hướng hồn hoàn / hồn cốt theo võ hồn cùng loài (vh).
// vung: cuc_bac (đất yêu tộc hồ = Cực Bắc Chi Địa), tinh_dau (lãnh địa yeu:28 = Tinh Đấu Đại Sâm Lâm),
// bien (bờ biển quanh Hải Thần Đảo). lap: gặp lại được (săn hồn hoàn); không lap: mỗi kiếp một lần.
// Số năm theo bản Đấu La 2 (Thập Đại Hung Thú, Cực Bắc Tam Đại Thiên Vương); nguồn lệch nhau 1–2 vạn. dl1: con của Đấu La 1,
// số là của thời Đấu La 1. Lúc chơi: namThuDL (trừ một vạn năm cho con thời sau, cộng năm đã trôi trong game).
const THU_LON = [
  // Cực Bắc Chi Địa
  { k: 'tuyet_de', ten: 'Tuyết Đế', vh: 'tuyet_de', nam: 700000, gioi: 'nu', he: ['bang'], vung: 'cuc_bac',
    mo_ta: 'Đứng đầu Cực Bắc Tam Đại Thiên Vương, bản thể Băng Thiên Tuyết Nữ: băng nguyên lực thuần khiết nhất của trời đất ngưng lại mà thành.',
    text: 'Gió tuyết Cực Bắc chợt ngừng. Giữa khoảng trắng mênh mông, một nữ tử áo băng lam đứng lặng nhìn ngươi, mắt lạnh như hồ đóng băng: Tuyết Đế, gần bảy mươi vạn năm.',
    thang: 'Tuyết Đế ngã xuống giữa băng nguyên, gió tuyết Cực Bắc lại nổi lên.' },
  { k: 'bang_de', ten: 'Băng Đế', vh: 'bang_bich_de_hoang_hat', nam: 390000, gioi: 'nu', he: ['bang'], vung: 'cuc_bac',
    mo_ta: 'Băng Bích Đế Hoàng Hạt, vua của tộc Băng Bích Hạt, thiên vương thứ hai của Cực Bắc. Đuôi bọ cạp xanh biếc, hàn khí đông cứng cả hồn lực.',
    text: 'Mặt băng dưới chân nứt ra từng đường xanh biếc. Từ khe băng trồi lên một con bọ cạp khổng lồ, giáp xanh như ngọc bích: Băng Bích Đế Hoàng Hạt, Băng Đế của Cực Bắc.',
    thang: 'Băng Đế đổ xuống, giáp ngọc bích vỡ vụn trên mặt băng.' },
  { k: 'thai_than_tuyet_ma_vuong', ten: 'Thái Thản Tuyết Ma Vương', vh: 'thai_than_tuyet_ma', nam: 200000, he: ['bang'], vung: 'cuc_bac', suc: { khi_huyet: 1.3 },
    mo_ta: 'Vua của tộc Thái Thản Tuyết Ma, thiên vương thứ ba của Cực Bắc. Thân cao như núi tuyết, một quyền đánh sập cả vách băng.',
    text: 'Mặt đất băng rung lên từng nhịp như tiếng trống. Sau dãy núi tuyết, một bóng trắng khổng lồ đứng thẳng dậy, hai mắt đỏ rực nhìn xuống: Thái Thản Tuyết Ma Vương.',
    thang: 'Thái Thản Tuyết Ma Vương ngã xuống, tuyết lở ầm ầm cả một sườn núi.' },
  { k: 'thien_mong_bang_tam', ten: 'Thiên Mộng Băng Tàm', vh: 'thien_mong_bang_tam', nam: 1000000, cg: 6, muc: 'tinh_anh', he: ['bang'], vung: 'cuc_bac',
    suc: { khi_huyet: 0.6, sat_thuong: 0.5 }, bo_chay: 0.3, danh: 'Ra tay bắt lấy', lui: 'Để nó yên',
    mo_ta: 'Con tằm băng trăm vạn năm, trắng trong như ngọc. Tinh thần lực mênh mông nhưng gần như không biết đánh nhau.',
    text: 'Dưới lớp băng vạn năm có thứ gì trắng trong khẽ cựa mình. Một con tằm băng thân trong suốt như ngọc ngóc đầu nhìn ngươi: Thiên Mộng Băng Tàm, gần trăm vạn năm.',
    thang: 'Thiên Mộng Băng Tàm nằm im trên băng, ánh ngọc trên thân tắt dần.' },
  { k: 'bang_bich_hat', ten: 'Băng Bích Hạt', vh: 'bang_bich_hat', cg: 4, he: ['bang'], vung: 'cuc_bac', lap: 3, cgMin: 2,
    mo_ta: 'Bọ cạp băng giáp xanh biếc, sống thành đàn dưới băng nguyên Cực Bắc. Đuôi chích ra hàn độc làm tê cứng tay chân.',
    text: 'Tiếng lách cách vang lên dưới tuyết. Một con Băng Bích Hạt giáp xanh biếc bò ra khỏi hang băng, đuôi giương cao nhắm thẳng vào ngươi.' },
  { k: 'thai_than_tuyet_ma', ten: 'Thái Thản Tuyết Ma', vh: 'thai_than_tuyet_ma', cg: 5, he: ['bang'], vung: 'cuc_bac', lap: 2, cgMin: 3, suc: { khi_huyet: 1.2 },
    mo_ta: 'Cự thú lông trắng của băng nguyên Cực Bắc, thân như người khổng lồ, sức mạnh thuần túy, da dày chịu đòn.',
    text: 'Một đống tuyết bên đường bỗng đứng dậy: một con Thái Thản Tuyết Ma lông trắng cao gấp ba người, gầm lên rồi nện hai nắm đấm xuống mặt băng.' },
  // Tinh Đấu Đại Sâm Lâm: Thập Đại Hung Thú và hồn thú mười vạn năm của Đấu La 1
  { k: 'de_thien', ten: 'Đế Thiên', vh: 'kim_nhan_hac_long_vuong', nam: 890000, he: ['am'], vung: 'tinh_dau', suc: { khi_huyet: 1.3, sat_thuong: 1.2 },
    mo_ta: 'Kim Nhãn Hắc Long Vương, đứng đầu Thập Đại Hung Thú, thú thần của Tinh Đấu Đại Sâm Lâm, gần chín mươi vạn năm.',
    text: 'Cả khu rừng bỗng im bặt, chim thú nằm rạp xuống đất. Một nam tử áo đen bước ra từ bóng cây, đôi mắt vàng kim như hai vầng mặt trời: Đế Thiên, Kim Nhãn Hắc Long Vương.',
    thang: 'Đế Thiên gục xuống, uy áp đè trên Tinh Đấu Đại Sâm Lâm tan biến.' },
  // Tà Đế: truyện không nói nơi ở, đặt theo đồng nhân (lõi Tinh Đấu cùng các hung thú khác); bản thể theo tả của Sina.
  { k: 'ta_de', ten: 'Tà Đế', vh: 'ta_nhan_bao_quan', nam: 790000, he: ['am'], vung: 'tinh_dau', suc: { khi_huyet: 1.3, sat_thuong: 1.2 },
    mo_ta: 'Tà Nhãn Bạo Quân, hạng hai Thập Đại Hung Thú, chỉ dưới Đế Thiên, gần tám mươi vạn năm.',
    text: 'Đầm lầy sâu trong rừng sủi bọt. Từ dưới bùn đen trồi lên một khối thịt khổng lồ, xúc tu vươn ra tứ phía, trên thân chi chít những con mắt cùng mở ra nhìn ngươi: Tà Đế, Tà Nhãn Bạo Quân.',
    thang: 'Những con mắt trên thân Tà Đế lần lượt khép lại, khối thịt chìm dần xuống bùn.' },
  { k: 'bich_co', ten: 'Bích Cơ', vh: 'phi_thuy_thien_nga', nam: 590000, gioi: 'nu', he: ['moc'], vung: 'tinh_dau',
    mo_ta: 'Phỉ Thúy Thiên Nga, hung thú thứ tư, người chữa thương của Tinh Đấu Đại Sâm Lâm.',
    text: 'Một luồng sinh mệnh khí xanh biếc lan qua rừng, cỏ cây héo úa bỗng xanh lại. Trên mặt hồ, một nữ tử áo lục cùng đôi cánh thiên nga phỉ thúy nhìn ngươi: Bích Cơ.',
    thang: 'Bích Cơ ngã xuống mặt hồ, ánh lục trên đôi cánh tắt dần.' },
  { k: 'van_yeu_vuong', ten: 'Vạn Yêu Vương', vh: 'yeu_nhan_ma_thu', nam: 530000, he: ['moc'], vung: 'tinh_dau',
    mo_ta: 'Yêu Nhãn Ma Thụ, hồn thú hệ thực vật mạnh nhất, hung thú thứ năm.',
    text: 'Cây cối quanh ngươi chầm chậm xoay về một phía. Thân một cổ thụ đen sẫm nứt ra, để lộ một con mắt yêu dị khổng lồ: Vạn Yêu Vương, Yêu Nhãn Ma Thụ.',
    thang: 'Yêu Nhãn Ma Thụ khép mắt lại, rễ cây khắp rừng khô héo.' },
  { k: 'hung_quan', ten: 'Hùng Quân', vh: 'am_kim_khung_trao_hung', nam: 470000, he: ['tho'], vung: 'tinh_dau', suc: { khi_huyet: 1.2 },
    mo_ta: 'Ám Kim Khủng Trảo Hùng, hung thú thứ sáu, móng vuốt xé trời.',
    text: 'Một tiếng gầm làm lá rụng như mưa. Con gấu khổng lồ lông ám kim bước ra, móng vuốt dài như đao, cào một đường là đất đá nứt toác: Hùng Quân.',
    thang: 'Hùng Quân đổ sập như núi lở, móng vuốt ám kim cắm sâu vào đất.' },
  { k: 'xich_vuong', ten: 'Xích Vương', vh: 'tam_dau_xich_ma_ngao', nam: 310000, he: ['hoa'], vung: 'tinh_dau',
    mo_ta: 'Tam Đầu Xích Ma Ngao, hung thú thứ tám, ba cái đầu phun lửa đỏ.',
    text: 'Mùi lưu huỳnh xộc lên. Một con ngao đỏ rực ba đầu bước ra, sáu con mắt cùng khóa chặt lấy ngươi: Xích Vương, Tam Đầu Xích Ma Ngao.',
    thang: 'Ba cái đầu của Xích Vương lần lượt gục xuống, lửa đỏ tắt dần.' },
  { k: 'tu_co', ten: 'Tử Cơ', vh: 'dia_nguc_ma_long_vuong', nam: 300000, gioi: 'nu', he: ['am'], vung: 'tinh_dau',
    mo_ta: 'Địa Ngục Ma Long Vương, tộc trưởng Thâm Uyên Ma Long, hung thú thứ chín.',
    text: 'Bóng tối trong rừng đặc lại như mực. Một nữ tử áo tím bước ra, sau lưng thấp thoáng bóng một con ma long: Tử Cơ, Địa Ngục Ma Long Vương.',
    thang: 'Tử Cơ ngã xuống, bóng ma long sau lưng tan vào bóng tối.' },
  { k: 'ngan_long_vuong', ten: 'Ngân Long Vương', vh: 'ngan_long_vuong', nam: 1000000, gioi: 'nu', he: ['kim'], vung: 'tinh_dau', suc: { khi_huyet: 1.5, sat_thuong: 1.3 },
    mo_ta: 'Cổ Nguyệt Na, Ngân Long Vương: nửa sáng sinh của Long Thần, chúa tể nguyên tố, gần trăm vạn năm.',
    text: 'Ánh bạc trải khắp rừng như trăng rơi xuống đất, nguyên tố quanh ngươi run lên rồi lặng hẳn. Một nữ tử tóc bạc mắt tím đứng giữa vầng sáng, sau lưng là bóng một con ngân long: Ngân Long Vương, gần trăm vạn năm.',
    thang: 'Ngân Long Vương khuỵu xuống, ánh bạc khắp rừng tắt dần.' },
  { k: 'dai_minh', dl1: true, ten: 'Đại Minh', vh: 'thien_thanh_nguu_mang', nam: 100000, he: ['thuy'], vung: 'tinh_dau', suc: { khi_huyet: 1.3 },
    mo_ta: 'Thiên Thanh Ngưu Mãng mười vạn năm, canh giữ Sinh Mệnh Chi Hồ.',
    text: 'Mặt hồ giữa rừng cuộn sóng. Một con mãng xà xanh thẳm đầu trâu ngóc lên khỏi nước, sừng như hai ngọn giáo: Đại Minh, Thiên Thanh Ngưu Mãng.',
    thang: 'Đại Minh chìm xuống đáy hồ, mặt nước dần lặng.' },
  { k: 'nhi_minh', dl1: true, ten: 'Nhị Minh', vh: 'thai_than_cu_vien', nam: 100000, he: ['tho'], vung: 'tinh_dau', suc: { khi_huyet: 1.3 },
    mo_ta: 'Thái Thản Cự Viên mười vạn năm, cùng Đại Minh canh giữ Sinh Mệnh Chi Hồ.',
    text: 'Cây cổ thụ hai người ôm gãy răng rắc. Một con vượn khổng lồ lông đen đấm ngực gầm vang: Nhị Minh, Thái Thản Cự Viên.',
    thang: 'Nhị Minh quỳ sụp xuống, tiếng gầm tắt trong cổ họng.' },
  // Nhu Cốt Thố, Lam Ngân Hoàng mười vạn năm không có con hoang: đó là Tiểu Vũ và A Ngân (nhân vật hóa hình, xem TONG_HOP.md).
  // Biển quanh Hải Thần Đảo
  { k: 'tham_hai_ma_kinh_vuong', dl1: true, ten: 'Thâm Hải Ma Kình Vương', vh: 'tham_hai_ma_kinh_vuong', nam: 980000, he: ['thuy'], vung: 'bien', suc: { khi_huyet: 1.5 },
    mo_ta: 'Vua cá voi biển sâu, gần trăm vạn năm, đã qua chín lần thiên kiếp.',
    text: 'Biển bỗng phồng lên như có núi mọc dưới nước. Một tấm lưng đen khổng lồ trồi lên, dài hơn cả bãi bờ: Thâm Hải Ma Kình Vương.',
    thang: 'Thâm Hải Ma Kình Vương chìm dần xuống đáy biển, sóng lớn vỗ bờ cả ngày chưa yên.' },
  { k: 'tieu_bach', dl1: true, ten: 'Tiểu Bạch', vh: 'ma_hon_dai_bach_sa_vuong', nam: 100000, he: ['thuy'], vung: 'bien',
    mo_ta: 'Ma Hồn Đại Bạch Sa Vương mười vạn năm, vua cá mập vùng biển Hải Thần Đảo.',
    text: 'Một vây lưng trắng toát rẽ sóng lao về phía bờ. Con cá mập trắng khổng lồ há miệng đầy răng như đao: Tiểu Bạch, Ma Hồn Đại Bạch Sa Vương.',
    thang: 'Tiểu Bạch nổi ngửa trên mặt biển.' },
  { k: 'ta_ho', dl1: true, ten: 'Tà Hổ', vh: 'ta_ma_ho_kinh_vuong', nam: 100000, he: ['thuy'], vung: 'bien',
    mo_ta: 'Tà Ma Hổ Kình Vương mười vạn năm, cá voi sát thủ của biển sâu.',
    text: 'Sóng dội lên trắng xóa, một con cá voi đen trắng vằn như hổ phóng khỏi mặt nước: Tà Hổ, Tà Ma Hổ Kình Vương.',
    thang: 'Tà Hổ chìm xuống, mặt biển đỏ một vùng.' },
];
/** Khuôn địch có tên → { vh, nam }: niên hạn cố định, hướng theo võ hồn cùng loài. */
const THU_DL = Object.fromEntries(THU_LON.map((t) => [`enemy.dau_la_${t.k}`, { vh: t.vh, nam: t.nam, bot: t.dl1 ? 0 : NAM_DL2_CACH_DL1 }]));
/** Niên hạn hồn thú có tên ở năm game `namGame`: số trong bảng là mốc Đấu La 2 (trừ một vạn năm về thời Đấu La 1,
 * trừ con của Đấu La 1), năm 1000 = Đường Tam 6 tuổi, mỗi năm trong game già thêm một năm. Không có tên: undefined. */
const namThuDL = (id, namGame) => {
  const t = THU_DL[id];
  if (!t?.nam) return undefined;
  return t.nam - t.bot + Math.max(0, Math.round((namGame ?? NAM_DL1) - NAM_DL1));
};
// Sự kiện có vùng hẹp hơn tag của game (móc encounterWeight lọc theo ô): id sự kiện → vùng
const VUNG_SU_KIEN = Object.fromEntries(THU_LON.filter((t) => t.vung !== 'cuc_bac').map((t) => [`ev.dau_la_${t.k}`, t.vung]));
const TAG_VUNG = { cuc_bac: { toc_yeu: ['ho'] }, tinh_dau: { toc_yeu: ['lang'] }, bien: { dia_hinh: ['hai_dao'] } };
const LANH_TINH_DAU = 'yeu:28';
const DAO_HAI_THAN = 'azgaar:island:28';
const BAN_KINH_BIEN = 160;
/** Cảnh giới khuôn địch theo niên hạn (bảng NIEN_HAN): mười vạn → 10, ba mươi vạn trở lên → 11; tiểu cảnh theo vị trí trong khoảng. */
const cgTheoNam = (nam) => {
  const cg = nam >= 300000 ? 11 : 10;
  const [lo, hi] = NIEN_HAN[cg];
  const p = Math.log(Math.max(lo, Math.min(hi, nam)) / lo) / Math.log(hi / lo);
  return [cg, Math.max(0, Math.min(3, Math.floor(p * 4)))];
};

const PHAM = ['Phế võ hồn', 'Phổ thông', 'Ưu tú', 'Cực phẩm', 'Đỉnh cấp'];
// Linh căn của game ↔ phẩm võ hồn (luân hồi của game quyết định phẩm võ hồn kiếp sau)
const PHAM_THEO_LC = { vo: 0, tap: 1, song: 2, bien_di: 3, ngu_hanh: 3, thien: 4 };
const LC_THEO_PHAM = ['tap', 'tap', 'song', 'bien_di', 'thien'];
const PHAM_TRONG_SO = [30, 40, 20, 8, 2];
// Tiên thiên hồn lực theo phẩm võ hồn: [giá trị, trọng số]
// Phế 0–2, Phổ thông 2–4, Ưu tú 4–6, Cực phẩm 6–8, Đỉnh cấp 8–10 (cấp thần cố định 20, xem TIEN_THIEN_THAN)
const HON_LUC = [
  [[0, 40], [1, 35], [2, 25]],
  [[2, 30], [3, 40], [4, 30]],
  [[4, 30], [5, 40], [6, 30]],
  [[6, 30], [7, 40], [8, 30]],
  [[8, 20], [9, 35], [10, 45]],
];
const NHOM = { khi: 'khí võ hồn', thu: 'thú võ hồn', thuc: 'thực vật võ hồn · cây cỏ', thuc_an: 'thực vật võ hồn · thức ăn', ban_the: 'bản thể võ hồn' };
const VO_HON = [
  { id: 'liem_sat', ten: 'Liềm Sắt', nhom: 'khi', hop: ['cuong_cong', 'man_cong'], pham: 0 },
  { id: 'cuoc_go', ten: 'Cuốc Gỗ', nhom: 'khi', hop: ['phong_ngu', 'cuong_cong'], pham: 0 },
  { id: 'co_dai', ten: 'Cỏ Dại', nhom: 'thuc', hop: ['khong_che', 'tri_lieu'], pham: 0 },
  { id: 'ca_ao', ten: 'Cá Ao', nhom: 'thu', hop: ['man_cong', 'tri_lieu'], pham: 0 },
  { id: 'ga_rung', ten: 'Gà Rừng', nhom: 'thu', hop: ['man_cong', 'phu_tro'], pham: 0 },
  { id: 'thiet_kiem', ten: 'Thiết Kiếm', nhom: 'khi', hop: ['cuong_cong', 'man_cong'], pham: 1 },
  { id: 'truong_thuong', ten: 'Trường Thương', nhom: 'khi', hop: ['cuong_cong', 'man_cong'], pham: 1 },
  { id: 'moc_thuan', ten: 'Mộc Thuẫn', nhom: 'khi', hop: ['phong_ngu', 'phu_tro'], pham: 1 },
  { id: 'da_lang', ten: 'Dã Lang', nhom: 'thu', hop: ['man_cong', 'cuong_cong'], pham: 1 },
  { id: 'thanh_dang', ten: 'Thanh Đằng', nhom: 'thuc', hop: ['khong_che', 'doc'], pham: 1 },
  { id: 'thuy_xa', ten: 'Thủy Xà', nhom: 'thu', hop: ['doc', 'khong_che'], pham: 1 },
  { id: 'liet_hoa_dao', ten: 'Liệt Hỏa Đao', nhom: 'khi', hop: ['cuong_cong', 'tu_cuong'], pham: 2 },
  { id: 'phong_ung', ten: 'Phong Ưng', nhom: 'thu', hop: ['man_cong', 'phu_tro'], pham: 2 },
  { id: 'han_bang_thuong', ten: 'Hàn Băng Thương', nhom: 'khi', hop: ['man_cong', 'khong_che'], pham: 2 },
  { id: 'thiet_giap_bao', ten: 'Thiết Giáp Báo', nhom: 'thu', hop: ['man_cong', 'cuong_cong'], pham: 2 },
  { id: 'kim_lien', ten: 'Kim Liên', nhom: 'thuc', hop: ['tri_lieu', 'phong_ngu'], pham: 2 },
  { id: 'son_hung', ten: 'Sơn Hùng', nhom: 'thu', hop: ['tu_cuong', 'phong_ngu'], pham: 2 },
  { id: 'loi_quang_kiem', ten: 'Lôi Quang Kiếm', nhom: 'khi', hop: ['man_cong', 'cuong_cong'], pham: 3 },
  { id: 'xich_hoa_su', ten: 'Xích Hỏa Sư', nhom: 'thu', hop: ['cuong_cong', 'tu_cuong'], pham: 3 },
  { id: 'huyen_thuy_quy', ten: 'Huyền Thủy Quy', nhom: 'thu', hop: ['phong_ngu', 'tri_lieu'], pham: 3 },
  { id: 'bach_thao_vuong', ten: 'Bách Thảo', nhom: 'thuc', hop: ['tri_lieu', 'doc', 'phu_tro'], pham: 3 },
  { id: 'dia_mach_chuy', ten: 'Địa Mạch Chùy', nhom: 'khi', hop: ['cuong_cong', 'phong_ngu'], pham: 3 },
  { id: 'cuu_tieu_long', ten: 'Cửu Tiêu Long', nhom: 'thu', hop: ['cuong_cong', 'khong_che', 'tu_cuong'], pham: 4 },
  { id: 'xich_vu_phuong', ten: 'Xích Vũ Phượng', nhom: 'thu', hop: ['tri_lieu', 'cuong_cong', 'phu_tro'], pham: 4 },
  { id: 'thien_quan_kiem', ten: 'Thiên Quân Kiếm', nhom: 'khi', hop: ['cuong_cong', 'man_cong', 'tu_cuong'], pham: 4 },
  { id: 'van_moc_than_thu', ten: 'Vạn Mộc Thần Thụ', nhom: 'thuc', hop: ['tri_lieu', 'phong_ngu', 'khong_che'], pham: 4 },
  { id: 'meo_rung', ten: 'Mèo Rừng', nhom: 'thu', hop: ['man_cong', 'khong_che'], pham: 1 },
  { id: 'ho_van', ten: 'Hổ Vằn', nhom: 'thu', hop: ['cuong_cong', 'tu_cuong'], pham: 2 },
  { id: 'bach_loc', ten: 'Bạch Lộc', nhom: 'thu', hop: ['tri_lieu', 'phu_tro'], pham: 2 },
  { id: 'hac_chu', ten: 'Hắc Chu', nhom: 'thu', hop: ['doc', 'khong_che'], pham: 3 },
  // Võ hồn mang tên trong truyện (chỉ lấy tên; loại, phẩm, hướng hợp do mod xếp)
  { id: 'lam_ngan_thao', ten: 'Lam Ngân Thảo', nhom: 'thuc', hop: ['khong_che', 'doc', 'tri_lieu', 'cuong_cong'], pham: 0 },
  { id: 'lam_ngan_hoang', ten: 'Lam Ngân Hoàng', nhom: 'thuc', hop: ['khong_che', 'tri_lieu', 'phong_ngu'], pham: 4 },
  { id: 'cuu_tam_hai_duong', ten: 'Cửu Tâm Hải Đường', nhom: 'thuc', hop: ['tri_lieu', 'phu_tro'], pham: 4 },
  { id: 'hao_thien_chuy', ten: 'Hạo Thiên Chùy', nhom: 'khi', hop: ['cuong_cong', 'tu_cuong'], pham: 4 },
  { id: 'that_bao_luu_ly_thap', ten: 'Thất Bảo Lưu Ly Tháp', nhom: 'khi', hop: ['phu_tro', 'tri_lieu'], pham: 4 },
  { id: 'cuu_bao_luu_ly_thap', ten: 'Cửu Bảo Lưu Ly Tháp', nhom: 'khi', hop: ['phu_tro', 'tri_lieu', 'phong_ngu'], pham: 4 },
  { id: 'that_sat_kiem', ten: 'Thất Sát Kiếm', nhom: 'khi', hop: ['cuong_cong', 'man_cong'], pham: 4 },
  { id: 'nhu_cot_tho', ten: 'Nhu Cốt Thố', nhom: 'thu', hop: ['man_cong', 'khong_che'], pham: 3 },
  { id: 'u_minh_linh_mieu', ten: 'U Minh Linh Miêu', nhom: 'thu', hop: ['man_cong', 'cuong_cong'], pham: 3 },
  { id: 'bich_lan_xa', ten: 'Bích Lân Xà', nhom: 'thu', hop: ['doc', 'khong_che'], pham: 3 },
  { id: 'ta_mau_bach_ho', ten: 'Tà Mâu Bạch Hổ', nhom: 'thu', hop: ['cuong_cong', 'tu_cuong'], pham: 4 },
  { id: 'ta_hoa_phuong_hoang', ten: 'Tà Hỏa Phượng Hoàng', nhom: 'thu', hop: ['cuong_cong', 'tu_cuong'], pham: 4 },
  { id: 'lam_dien_ba_vuong_long', ten: 'Lam Điện Bá Vương Long', nhom: 'thu', hop: ['cuong_cong', 'khong_che'], pham: 4 },
  { id: 'bich_lan_xa_hoang', ten: 'Bích Lân Xà Hoàng', nhom: 'thu', hop: ['doc', 'khong_che'], pham: 4 },
  { id: 'cot_long', ten: 'Cốt Long', nhom: 'thu', hop: ['cuong_cong', 'khong_che'], pham: 4 },
  { id: 'luc_duc_thien_su', tt20: true, ten: 'Lục Dực Thiên Sứ', nhom: 'thu', hop: ['cuong_cong', 'phu_tro'], pham: 4 },
  { id: 'tu_vong_chu_hoang', ten: 'Tử Vong Chu Hoàng', nhom: 'thu', hop: ['doc', 'khong_che'], pham: 4 },
  { id: 'phe_hon_chu_hoang', ten: 'Phệ Hồn Chu Hoàng', nhom: 'thu', hop: ['khong_che', 'doc'], pham: 4 },
  { id: 'bang_phuong_hoang', ten: 'Băng Phượng Hoàng', nhom: 'thu', hop: ['khong_che', 'cuong_cong'], pham: 4 },
  // Băng Bích Đế Hoàng Hạt là Băng Đế (vua của tộc); Băng Bích Hạt là bọ cạp băng thường của tộc đó, hai loài khác nhau
  { id: 'bang_bich_de_hoang_hat', ten: 'Băng Bích Đế Hoàng Hạt', nhom: 'thu', hop: ['khong_che', 'cuong_cong'], pham: 4 },
  { id: 'bang_bich_hat', ten: 'Băng Bích Hạt', nhom: 'thu', hop: ['khong_che', 'cuong_cong'], pham: 3 },
  // "Vương" là danh hiệu (user chốt 2026-12-04): võ hồn mang tên bản thể. Thái Thản Tuyết Ma Vương là vua của tộc
  // Thái Thản Tuyết Ma nên võ hồn là Thái Thản Tuyết Ma (id cũ thai_than_tuyet_ma_vuong trỏ về đây qua BI_DANH_VH).
  { id: 'thai_than_tuyet_ma', ten: 'Thái Thản Tuyết Ma', nhom: 'thu', hop: ['cuong_cong', 'phong_ngu'], pham: 3 },
  // Thập Đại Hung Thú (bản thể) và hồn thú mười vạn năm của biển
  { id: 'kim_nhan_hac_long_vuong', tt20: true, ten: 'Kim Nhãn Hắc Long', nhom: 'thu', hop: ['cuong_cong', 'khong_che', 'tu_cuong'], pham: 4 },
  { id: 'ta_nhan_bao_quan', ten: 'Tà Nhãn Bạo Quân', nhom: 'thu', hop: ['khong_che', 'doc', 'cuong_cong'], pham: 4 },
  { id: 'phi_thuy_thien_nga', ten: 'Phỉ Thúy Thiên Nga', nhom: 'thu', hop: ['tri_lieu', 'phu_tro'], pham: 4 },
  { id: 'yeu_nhan_ma_thu', ten: 'Yêu Nhãn Ma Thụ', nhom: 'thuc', hop: ['khong_che', 'doc', 'tri_lieu'], pham: 4 },
  { id: 'am_kim_khung_trao_hung', ten: 'Ám Kim Khủng Trảo Hùng', nhom: 'thu', hop: ['cuong_cong', 'tu_cuong'], pham: 4 },
  { id: 'tam_dau_xich_ma_ngao', ten: 'Tam Đầu Xích Ma Ngao', nhom: 'thu', hop: ['cuong_cong', 'man_cong'], pham: 4 },
  { id: 'dia_nguc_ma_long_vuong', ten: 'Địa Ngục Ma Long', nhom: 'thu', hop: ['cuong_cong', 'doc', 'khong_che'], pham: 4 },
  { id: 'thien_thanh_nguu_mang', ten: 'Thiên Thanh Ngưu Mãng', nhom: 'thu', hop: ['phong_ngu', 'cuong_cong', 'khong_che'], pham: 4 },
  { id: 'tham_hai_ma_kinh_vuong', ten: 'Thâm Hải Ma Kình', nhom: 'thu', hop: ['phong_ngu', 'cuong_cong', 'tu_cuong'], pham: 4 },
  { id: 'ma_hon_dai_bach_sa_vuong', ten: 'Ma Hồn Đại Bạch Sa', nhom: 'thu', hop: ['man_cong', 'cuong_cong'], pham: 4 },
  { id: 'ta_ma_ho_kinh_vuong', ten: 'Tà Ma Hổ Kình', nhom: 'thu', hop: ['cuong_cong', 'man_cong'], pham: 4 },
  { id: 'quang_minh_nu_than_diep', ten: 'Quang Minh Nữ Thần Điệp', nhom: 'thu', hop: ['phu_tro', 'tri_lieu'], pham: 4 },
  // Kim Long Vương, Ngân Long Vương là danh hiệu; võ hồn mang tên loài Kim Long, Ngân Long (id giữ cho bản lưu cũ).
  { id: 'kim_long_vuong', tt20: true, ten: 'Kim Long', nhom: 'thu', hop: ['cuong_cong', 'tu_cuong'], pham: 4 },
  { id: 'ngan_long_vuong', tt20: true, ten: 'Ngân Long', nhom: 'thu', hop: ['khong_che', 'cuong_cong', 'phu_tro'], pham: 4 },
  { id: 'hac_am_long_vuong', ten: 'Hắc Ám Long', nhom: 'thu', hop: ['cuong_cong', 'khong_che', 'doc'], pham: 4 },
  { id: 'quang_minh_thanh_long', tt20: true, ten: 'Quang Minh Thánh Long', nhom: 'thu', hop: ['cuong_cong', 'tri_lieu', 'phu_tro'], pham: 4 },
  { id: 'hac_am_thanh_long', tt20: true, ten: 'Hắc Ám Thánh Long', nhom: 'thu', hop: ['cuong_cong', 'doc', 'khong_che'], pham: 4 },
  { id: 'bang_long_vuong', ten: 'Băng Long', nhom: 'thu', hop: ['khong_che', 'cuong_cong', 'phong_ngu'], pham: 4 },
  // Hỏa Long Vương bỏ "Vương" thì trùng Hỏa Long (võ hồn Liễu Nhị Long): gộp, id cũ hoa_long_vuong trỏ về hoa_long.
  // Cực Bắc Chi Địa: Tuyết Đế (bản thể Băng Thiên Tuyết Nữ, băng nguyên lực ngưng thành, không phải thực vật),
  // Thiên Mộng Băng Tàm (trăm vạn năm, hồn thú tinh thần)
  // Tuyết Đế là danh hiệu, võ hồn mang tên bản thể; id giữ 'tuyet_de' cho bản lưu cũ (võ hồn định sẵn).
  { id: 'tuyet_de', ten: 'Băng Thiên Tuyết Nữ', nhom: 'thu', hop: ['khong_che', 'cuong_cong', 'phu_tro'], pham: 4 },
  { id: 'thien_mong_bang_tam', ten: 'Thiên Mộng Băng Tàm', nhom: 'thu', hop: ['khong_che', 'phu_tro', 'phong_ngu'], pham: 4 },
  { id: 'thao_thiet', ten: 'Thao Thiết', nhom: 'thu', hop: ['cuong_cong', 'tu_cuong'], pham: 4 },
  { id: 'thai_than_cu_vien', ten: 'Thái Thản Cự Viên', nhom: 'thu', hop: ['cuong_cong', 'phong_ngu'], pham: 4 },
  { id: 'quang_long_chuy', ten: 'Quang Long Chủy', nhom: 'khi', hop: ['man_cong', 'cuong_cong'], pham: 3 },
  { id: 'hoa_long', ten: 'Hỏa Long', nhom: 'thu', hop: ['cuong_cong', 'tu_cuong'], pham: 3 },
  { id: 'dai_luc_kim_cuong_hung', ten: 'Đại Lực Kim Cương Hùng', nhom: 'thu', hop: ['cuong_cong', 'phong_ngu', 'tu_cuong'], pham: 3 },
  { id: 'kim_ngac', ten: 'Kim Ngạc', nhom: 'thu', hop: ['phong_ngu', 'cuong_cong'], pham: 3 },
  { id: 'mi_ho', ten: 'Mị Hồ', nhom: 'thu', hop: ['khong_che', 'phu_tro'], pham: 3 },
  { id: 'huyen_minh_quy', ten: 'Huyền Minh Quy', nhom: 'thu', hop: ['phong_ngu', 'tri_lieu'], pham: 3 },
  { id: 'la_tam_phao', ten: 'La Tam Pháo', nhom: 'thu', hop: ['phu_tro'], pham: 0 },
  { id: 'nguyet_nhan', ten: 'Nguyệt Nhận', nhom: 'khi', hop: ['man_cong', 'cuong_cong'], pham: 3 },
  { id: 'linh_mau', ten: 'Linh Mâu', nhom: 'ban_the', hop: ['khong_che', 'phu_tro'], pham: 4 },
  // Thực vật loại thức ăn: món cầm tay, vừa đánh vừa ăn được
  { id: 'banh_mi_kho', ten: 'Bánh Mì Khô', nhom: 'thuc_an', hop: ['tri_lieu'], pham: 0 },
  { id: 'xuc_xich', ten: 'Xúc Xích', nhom: 'thuc_an', hop: ['tu_cuong', 'tri_lieu'], pham: 1 },
  { id: 'keo_mut', ten: 'Kẹo Mút', nhom: 'thuc_an', hop: ['phu_tro', 'tri_lieu'], pham: 1 },
  { id: 'burger', ten: 'Bánh Burger', nhom: 'thuc_an', hop: ['tu_cuong', 'phong_ngu'], pham: 2 },
  { id: 'banh_bao', ten: 'Bánh Bao', nhom: 'thuc_an', hop: ['tri_lieu', 'phu_tro'], pham: 2 },
  { id: 'ga_ran', ten: 'Gà Rán', nhom: 'thuc_an', hop: ['tu_cuong', 'phu_tro'], pham: 3 },
  { id: 'xien_thit_nuong', ten: 'Xiên Thịt Nướng', nhom: 'thuc_an', hop: ['tu_cuong', 'cuong_cong'], pham: 3 },
  { id: 'kem_oc_que', ten: 'Kem Ốc Quế', nhom: 'thuc_an', hop: ['phu_tro', 'khong_che'], pham: 4 },
  { id: 'thai_son_an', ten: 'Thái Sơn Ấn', nhom: 'khi', hop: ['phong_ngu', 'khong_che', 'cuong_cong'], pham: 4 },
];
// Id võ hồn đã gộp: bản lưu cũ (võ hồn định sẵn, đã thức tỉnh) vẫn tìm ra võ hồn mới.
const BI_DANH_VH = { hoa_long_vuong: 'hoa_long', thai_than_tuyet_ma_vuong: 'thai_than_tuyet_ma' };
const voHonCua = (id) => VO_HON.find((v) => v.id === (BI_DANH_VH[id] ?? id));
/** Tên phẩm để hiện: võ hồn cấp thần (tt20) ghi "Đỉnh cấp · Cấp thần". Nhận võ hồn hoặc mục có id võ hồn. */
const tenPham = (v) => `${PHAM[v?.pham] ?? '?'}${v?.tt20 || (v?.id && voHonCua(v.id)?.tt20) ? ' · Cấp thần' : ''}`;
// Truyền thừa võ hồn theo gia thế: con cháu thường kế thừa võ hồn của tộc, có khi biến dị, có khi nhận võ hồn
// của người cha / mẹ bên ngoài. Gia thế lấy từ xuất thân của game:
//   Hậu bối tông môn → tông đã vào; Con cháu thế gia → gia tộc / tông ở nơi xuất phát; Hoàng tộc → hoàng tộc nước đó.
// Ninh / Đường / Ngọc gia chính là ba tông (id địa danh bản đồ gốc, tên đổi ở TEN_BAN_DO).
const TRUYEN_THUA_NOI = {
  'tong_mon:luong:dai_tong_mon:1': { ho: 'Ninh gia', noi: 'Thất Bảo Lưu Ly Tông', voHon: 'that_bao_luu_ly_thap' },
  'tong_mon:luong:tong_mon:3': { ho: 'Đường gia', noi: 'Hạo Thiên Tông', voHon: 'hao_thien_chuy' },
  'tong_mon:luong:tong_mon:4': { ho: 'Ngọc gia', noi: 'Lam Điện Bá Vương Long Tông', voHon: 'lam_dien_ba_vuong_long' },
  'tong_mon:luong:tong_mon:2': { ho: 'Thiên gia', noi: 'Võ Hồn Điện', voHon: 'luc_duc_thien_su' },
  'tong_mon:luong:gia_toc:3': { ho: 'Độc Cô gia', noi: 'Độc Cô gia', voHon: 'bich_lan_xa' },
};
// Hoàng tộc theo nước (id quốc gia gốc): [gia tộc, trọng số]
const HOANG_TOC = {
  ung: [[{ ho: 'Đới gia', noi: 'hoàng tộc Tinh La', voHon: 'ta_mau_bach_ho' }, 7], [{ ho: 'Chu gia', noi: 'hoàng tộc Tinh La', voHon: 'u_minh_linh_mieu' }, 3]],
};
// Thế lực Đấu La chính: tên luôn hiện trên bản đồ ở mọi mức thu phóng (game chỉ hiện tông nhỏ khi phóng to)
const LUON_HIEN = new Set([
  'tong_mon:luong:dai_tong_mon:1', 'tong_mon:luong:tong_mon:1', 'tong_mon:luong:tong_mon:2', 'tong_mon:luong:tong_mon:3',
  'tong_mon:luong:tong_mon:4', 'tong_mon:luong:tong_mon:5', 'azgaar:burg:277', 'azgaar:burg:167', 'azgaar:burg:357',
  'azgaar:burg:127', 'tong_mon:ung:dai_tong_mon:1', 'tong_mon:ung:tong_mon:2', 'tong_mon:viem:dai_tong_mon:1',
  'tong_mon:viem:tong_mon:1', 'azgaar:island:28', 'tong_mon:luong:mon_phai:1',
  // Tứ nguyên tố học viện của Thiên Đấu: Thần Phong, Sí Hỏa, Thiên Thủy, Lôi Đình
  'tong_mon:luong:mon_phai:13', 'tong_mon:luong:mon_phai:5', 'tong_mon:luong:mon_phai:9', 'tong_mon:luong:mon_phai:2',
]);
// Sát Lục Chi Đô: tông ma đạo bí mật của vùng tà khí khu_ta:7 (game ẩn, chưa phát hiện thì không vào được).
// Mỗi kiếp mod ghi sẵn là đã biết (run.daKhamPha, như khi người chơi tự phát hiện): tới gần thì hiện thành nơi vào được.
const SAT_LUC = 'tong_mon:luong:mon_phai:1';
// Nơi game vẽ quá nhỏ (tên đảo cỡ 10, mờ) hoặc không vẽ (Sát Lục Chi Đô là vùng tà khí bí mật, game không tạo nhãn):
// mod tự đặt kiểu chữ to, đậm; thiếu nhãn thì thêm nhãn.
const NHAN_NOI_BAT = {
  'azgaar:island:28': { minZoom: 0, size: 15, color: '#2f4a5e', bold: true, spacing: 2, priority: -1 },
  'tong_mon:luong:mon_phai:1': { minZoom: 0, size: 14, color: '#5b2a6e', bold: true, italic: true, spacing: 2, priority: -1 },
  // Thánh Hồn Thôn (quê Đường Tam): game vẽ thôn cỡ 9, mờ, khó thấy
  'azgaar:burg:127': { minZoom: 0, size: 13, color: '#7a3b12', bold: true, spacing: 1, priority: -1 },
  // Tứ nguyên tố học viện: mỗi viện một màu theo nguyên tố
  'tong_mon:luong:mon_phai:13': { minZoom: 0, size: 12, color: '#2e6b4f', bold: true, priority: -1 },
  'tong_mon:luong:mon_phai:5': { minZoom: 0, size: 12, color: '#9a2a12', bold: true, priority: -1 },
  'tong_mon:luong:mon_phai:9': { minZoom: 0, size: 12, color: '#1f4f8a', bold: true, priority: -1 },
  'tong_mon:luong:mon_phai:2': { minZoom: 0, size: 12, color: '#5a3c8c', bold: true, priority: -1 },
};
const TL_KE_THUA = 0.8;
const TL_BIEN_DI = 0.1; // còn lại: võ hồn của cha / mẹ bên ngoài (rút như người thường)
const CACH_TRUYEN = { ke_thua: 'kế thừa võ hồn của tộc', bien_di: 'võ hồn của tộc biến dị', khac: 'nhận võ hồn của cha / mẹ bên ngoài' };

// Chọn đích danh võ hồn kiếp sau bằng điểm luân hồi (trừ lúc thức tỉnh): giá theo phẩm; song sinh thêm giá phụ
const GIA_DAT = [0, 10, 40, 120, 250]; // Phế, Phổ thông, Ưu tú, Cực phẩm, Đỉnh cấp
const GIA_SONG_SINH = 200;
const TL_SONG_SINH = 0.01; // song sinh võ hồn tự nhiên
const HON_LUC_SONG_SINH = 8; // song sinh thường tiên thiên hồn lực cao: ít nhất 8
const giaDat = (v1, v2) => (v1 ? GIA_DAT[v1.pham] ?? 0 : 0) + (v2 ? (GIA_DAT[v2.pham] ?? 0) + GIA_SONG_SINH : 0);
/** Số vòng của dãy dẫn đầu (song sinh: dãy nhiều vòng hơn) — quyết định bậc. */
const soVong = (d) => Math.max(d?.vong?.length ?? 0, d?.vong2?.length ?? 0);
/** Võ hồn của kiếp: võ hồn tự thêm ghi cả định nghĩa trong save (voHonDef), võ hồn có sẵn tra theo id. */
const vhCua = (d) => d?.voHonDef ?? voHonCua(d?.voHon);
/** Võ hồn thứ hai (song sinh), không có thì undefined. */
const vhCua2 = (d) => (d?.voHon2 ? d.voHonDef2 ?? voHonCua(d.voHon2) : undefined);
/** Làm sạch một võ hồn tự thêm (từ localStorage / tham số hành động); hỏng thì trả null. */
const lamSachThem = (v) => {
  const ten = String(v?.ten ?? '').trim().slice(0, 40);
  if (!ten || !/^tu_[a-z0-9]+$/.test(String(v?.id)) || !NHOM[v.nhom]) return null;
  const pham = Math.max(0, Math.min(4, Math.round(Number(v.pham) || 0)));
  const hop = Array.isArray(v.hop) ? [...new Set(v.hop.filter((x) => typeof x === 'string'))] : [];
  return { id: v.id, ten, nhom: v.nhom, hop, pham, tuThem: true };
};

const so = (n) => Math.round(n).toLocaleString('vi-VN');
/** Tên hồn thú gốc, bỏ đuôi " · 1.250 năm · Hướng" mod gắn trong trận. */
const goc = (ten) => String(ten ?? '').replace(/ · [\d.]+ năm( · [^·]+)?$/, '');
const mauVong = (nam) =>
  nam < 100 ? { ten: 'trắng', mau: '#e9e6dc' }
  : nam < 1000 ? { ten: 'vàng', mau: '#e0b31a' }
  : nam < 10000 ? { ten: 'tím', mau: '#8a3fb0' }
  : nam < 100000 ? { ten: 'đen', mau: '#1d1d1d' }
  : { ten: 'đỏ', mau: '#c0302a' };

const bocTrongSo = (cap, r) => {
  const tong = cap.reduce((a, [, w]) => a + w, 0);
  let x = r * tong;
  for (const [v, w] of cap) if ((x -= w) < 0) return v;
  return cap[cap.length - 1][0];
};

/** Niên hạn hồn thú: thang log trong khoảng của cảnh giới, vị trí theo tiểu cảnh + may rủi, nhân hạng địch. */
function nienHan(cg, tieu, muc, r) {
  const [lo, hi] = NIEN_HAN[Math.max(0, Math.min(NIEN_HAN.length - 1, cg | 0))];
  const p = Math.max(0, Math.min(1, ((tieu | 0) + r) / 4));
  const nam = lo * (hi / lo) ** p * (MUC_NHAN[muc] ?? 1);
  const buoc = nam < 100 ? 1 : nam < 10000 ? 10 : 100;
  return Math.max(10, Math.round(nam / buoc) * buoc);
}

/** Tỉ lệ hấp thu hồn hoàn `nam` năm làm vòng thứ k (1–9), tỉ lệ bạo thể khi thất bại, phẩm đột phá. */
function tiLeHapThu(nam, k) {
  const r = nam / GIOI_HAN[k - 1];
  const thanh = r <= 0.5 ? 1 : r <= 1 ? 1 - 0.5 * (r - 0.5) : r <= 2 ? 0.75 * (2 - r) : 0;
  const chet = r <= 1 ? 0 : Math.min(1, (r - 1) * 0.8);
  const pham = r >= 0.85 ? 'hoan_my' : r >= 0.6 ? 'thuong' : r >= 0.35 ? 'trung' : 'ha';
  return { r, thanh, chet, pham };
}
const TEN_PHAM_DP = { ha: 'Hạ', trung: 'Trung', thuong: 'Thượng', hoan_my: 'Hoàn mỹ' };
const BAC_PHAM_DP = ['ha', 'trung', 'thuong', 'hoan_my'];
let DL = null; // hàm dựng ở boot, dùng lại ở ready

/**
 * Bản đồ Đấu La không cần đổi ngôn ngữ: đổi tên thẳng trong dữ liệu bản đồ đang chạy (world.data dùng chung với lớp vẽ
 * bản đồ), sửa chữ các nhãn đã vẽ (map.labels.items: nhãn địa danh trỏ tới chính đối tượng địa danh; nhãn nước chỉ có chữ)
 * rồi vẽ lại. Đã là tên Đấu La (ngôn ngữ "Tiếng Việt · Đấu La") thì không đổi gì. Trả số tên đã đổi.
 */
function apBanDoDauLa(tt) {
  const w = tt.game?.env?.world;
  if (!w?.diaDanhById) return 0;
  let doi = 0;
  for (const [id, ten] of Object.entries(TEN_BAN_DO.dia_danh)) {
    const d = w.diaDanhById.get(id);
    if (d && d.ten !== ten) {
      d.ten = ten;
      doi++;
    }
  }
  // Tên nước: đối tượng nước của dữ liệu bản đồ; nhớ tên cũ để sửa nhãn chữ lớn trên bản đồ
  const cuSangMoi = new Map();
  for (const q of [...(w.data?.quocGia ?? []), ...(w.quocGia ?? [])]) {
    const moi = q && TEN_BAN_DO.quoc_gia[q.id];
    if (!moi || q.ten === moi) continue;
    if (typeof q.ten === 'string') cuSangMoi.set(q.ten, moi);
    q.ten = moi;
    doi++;
  }
  w.infoCache?.clear?.();
  const nhan = tt.map?.labels?.items ?? [];
  // Nhãn nổi bật: nơi game không tạo nhãn thì thêm một nhãn (lớp chữ tự dựng chữ Pixi khi vẽ)
  if (tt.map?.labels?.items) {
    for (const [id, style] of Object.entries(NHAN_NOI_BAT)) {
      const it = nhan.find((x) => x.diaDanh?.id === id);
      if (it) {
        if (it.style?.size !== style.size) {
          it.style = { ...it.style, ...style };
          if (it.label) {
            it.label.destroy?.();
            tt.map.labels.made?.delete?.(it);
            it.label = undefined; // dựng lại chữ theo kiểu mới
          }
        }
        continue;
      }
      const d = w.diaDanhById.get(id) ?? w.khuTa?.find?.((k) => k.id === id);
      if (d && Number.isFinite(d.x) && Number.isFinite(d.y)) nhan.push({ x: d.x, y: d.y, text: TEN_BAN_DO.dia_danh[id] ?? d.ten, style: { ...style }, angle: 0, diaDanh: d });
    }
  }
  for (const it of nhan) {
    // Thế lực chính: hiện ở mọi mức thu phóng, ưu tiên như kinh đô (style có thể dùng chung giữa nhãn: chép ra trước khi sửa)
    if (it.diaDanh && LUON_HIEN.has(it.diaDanh.id) && (it.style?.minZoom ?? 0) > 0) it.style = { ...it.style, minZoom: 0, priority: -1 };
    const moi = it.diaDanh ? (TEN_BAN_DO.dia_danh[it.diaDanh.id] ?? null) : cuSangMoi.get(it.text) ?? null;
    if (!moi || it.text === moi) continue;
    it.text = moi;
    if (it.label) it.label.text = moi;
  }
  tt.map?.requestRender?.();
  return doi;
}

// Đồ hồn sư không dùng: công pháp, dụng cụ nghề chế phù / trận pháp. Giữ đan lô (luyện đan), đỉnh (luyện khí),
// dị hỏa (luyện đan, luyện khí cần), pháp khí (là hồn đạo khí), trữ vật, phương tiện.
const NGHE_BO = ['che_phu', 'tran_phap'];
const laDoKhongDung = (it) => it.loai === 'cong_phap' || (it.loai === 'dung_cu' && NGHE_BO.includes(it.dung_cu));
// Hồn đạo khí: pháp khí và túi trữ vật. Luyện khí (luyện bảo) của hồn sư chỉ ra hai loại này.
const LOAI_HON_DAO_KHI = ['phap_khi', 'tru_vat'];
/** Lý do chặn một mẻ luyện chế của hồn sư (rỗng = được): luyện khí chỉ ra hồn đạo khí, không chế phù / trận. */
const lyDoLuyen = (content, dpId) => {
  const dp = content?.donPhuong?.get(dpId);
  if (!dp) return '';
  if (NGHE_BO.includes(dp.nghe)) return 'Hồn sư không chế phù, không khắc trận.';
  if (dp.nghe !== 'luyen_bao') return '';
  const ra = content.items.get(dp.ra);
  return LOAI_HON_DAO_KHI.includes(ra?.loai) ? '' : `Luyện khí của hồn sư chỉ chế hồn đạo khí (pháp khí, túi trữ vật); ${ra?.ten ?? 'món này'} không luyện.`;
};

// Hồn cốt: rơi theo tỉ lệ (khác hồn hoàn chắc chắn rơi), cất được, dung hợp vào đúng vị trí, mỗi vị trí một khối.
const VI_TRI_COT = [
  { id: 'dau', ten: 'Đầu cốt', cong: 'Thần thức, linh lực tối đa' },
  { id: 'than', ten: 'Thân cốt', cong: 'Khí huyết' },
  { id: 'tay_trai', ten: 'Tả tý cốt', cong: 'Pháp lực' },
  { id: 'tay_phai', ten: 'Hữu tý cốt', cong: 'Pháp lực' },
  { id: 'chan_trai', ten: 'Tả thối cốt', cong: 'Tốc độ' },
  { id: 'chan_phai', ten: 'Hữu thối cốt', cong: 'Tốc độ' },
  { id: 'ngoai_phu', ten: 'Ngoại phụ hồn cốt', cong: 'Pháp lực, tốc độ' }, // hiếm: 3% số hồn cốt rơi ra
];
const TL_NGOAI_PHU = 0.03;
const NIEN_HAN_HAI_KY = 100000; // hồn hoàn / hồn cốt từ mười vạn năm ban hai hồn kỹ
const VAT_QUA = { hoan: 'item.dau_la_hon_hoan_than_tu', cot: 'item.dau_la_hon_cot_than_tu' }; // vật phẩm quà thần tứ
// Hướng hồn cốt kỹ theo vị trí: [kỹ thứ nhất, kỹ thứ hai (≥ mười vạn năm)]
const HUONG_COT = {
  dau: ['khong_che', 'phu_tro'],
  than: ['phong_ngu', 'tri_lieu'],
  tay_trai: ['cuong_cong', 'man_cong'],
  tay_phai: ['cuong_cong', 'tu_cuong'],
  chan_trai: ['man_cong', 'khong_che'],
  chan_phai: ['man_cong', 'phu_tro'],
  ngoai_phu: ['tu_cuong', 'cuong_cong'],
};
const viTriCot = (id) => VI_TRI_COT.find((v) => v.id === id);
const KHO_COT_TOI_DA = 20;
/** Tỉ lệ một hồn thú rơi hồn cốt: dưới nghìn năm không có, càng già càng dễ, thú đầu đàn gấp đôi; từ mười vạn năm chắc chắn rơi. */
const tiLeCot = (nam, muc) => {
  if (nam >= 100000) return 1;
  const goc = nam < 1000 ? 0 : nam < 10000 ? 0.01 : nam < 100000 ? 0.05 : 0.25;
  return Math.min(0.6, goc * (muc === 'boss' ? 2 : muc === 'tinh_anh' ? 1.5 : 1));
};
/// Hồn kỹ: mỗi vòng hồn hoàn một kỹ. Hướng của hồn kỹ do hồn hoàn quyết định (mỗi loài hồn thú mang một hướng),
// nên cùng một võ hồn có thể đi đường cường công, khống chế, độc, trị liệu… tùy cách phối hồn hoàn.
// Hướng hợp với loại võ hồn thì mạnh thêm 15%. Vòng thứ 7 là Võ Hồn Chân Thân: cùng hướng của vòng đó, mạnh ×1,5.
// Dùng trong trận qua nút "Hồn kỹ" ở đáy màn trận: tốn hồn lực (linh lực trận), có hồi chiêu, mỗi hiệp một hồn kỹ,
// không mất lượt đánh của ngươi.
const HUONG = {
  cuong_cong: { ten: 'Cường công', ky: ['Liệt Phong Trảm', 'Phá Nhạc Kích', 'Khai Thiên Nhất Kích'] },
  man_cong: { ten: 'Mẫn công', ky: ['Ảnh Tập', 'Liên Hoàn Thích', 'Thiểm Quang Lưu Ảnh'] },
  khong_che: { ten: 'Khống chế', ky: ['Triền Phược', 'Định Thân Ấn', 'Thiên La Võng'] },
  doc: { ten: 'Độc', ky: ['Độc Vụ', 'Thực Cốt Độc', 'Vạn Độc Phệ Tâm'] },
  phong_ngu: { ten: 'Phòng ngự', ky: ['Hộ Thể Cương Khí', 'Thiết Bích', 'Bất Động Như Sơn'] },
  tu_cuong: { ten: 'Tự cường', ky: ['Cuồng Hóa', 'Huyết Nộ', 'Bạo Khí Quán Thể'] },
  phu_tro: { ten: 'Phụ trợ', ky: ['Hồn Lực Tăng Phúc', 'Đồng Tâm Quyết', 'Chiến Ý Lan Tỏa'] },
  tri_lieu: { ten: 'Trị liệu', ky: ['Sinh Mệnh Chi Quang', 'Hồi Xuân Lộ', 'Vạn Vật Hồi Sinh'] },
};
const DS_HUONG = Object.keys(HUONG);
// Hướng hợp (+15%), không hợp vẫn dùng được. Mỗi võ hồn tự khai `hop` (hổ, rùa, mèo… khác nhau);
// bảng này chỉ dùng khi võ hồn không khai.
const HOP_HUONG = {
  khi: ['cuong_cong', 'man_cong', 'phong_ngu'],
  thu: ['cuong_cong', 'man_cong', 'tu_cuong'],
  thuc: ['khong_che', 'doc', 'tri_lieu'],
  thuc_an: ['phu_tro', 'tri_lieu', 'tu_cuong'],
  ban_the: ['tu_cuong', 'phong_ngu', 'khong_che'], // võ hồn là một phần thân thể (mắt, xương, huyết…)
};
// Thuộc tính của hồn thú gợi hướng hồn hoàn; loài nào cũng cố định một hướng (băm theo id loài)
const HE_HUONG = {
  kim: ['cuong_cong', 'man_cong'], hoa: ['cuong_cong', 'tu_cuong'], moc: ['tri_lieu', 'doc', 'khong_che'],
  thuy: ['khong_che', 'tri_lieu'], tho: ['phong_ngu', 'phu_tro'], loi: ['man_cong', 'cuong_cong'],
  phong: ['man_cong', 'phu_tro'], bang: ['khong_che', 'phong_ngu'], doc: ['doc'], am: ['doc', 'khong_che'],
};
const bam = (s) => {
  let x = 2166136261;
  for (const c of String(s)) x = Math.imul(x ^ c.codePointAt(0), 16777619) >>> 0;
  return x;
};
/** Hướng hồn hoàn của một loài hồn thú (id khuôn + thuộc tính). */
function huongCuaThu(id, he) {
  const dl = THU_DL[id] && VO_HON.find((v) => v.id === THU_DL[id].vh);
  if (dl?.hop?.length) return dl.hop[0];
  const ung = [...new Set((he ?? []).flatMap((h) => HE_HUONG[h] ?? []))];
  const ds = ung.length ? ung : DS_HUONG;
  return ds[bam(id) % ds.length];
}
/** Hướng phụ của loài (kỹ thứ hai của hồn hoàn / hồn cốt từ mười vạn năm): khác hướng chính, cũng cố định theo loài. */
function huongThu2(id, he) {
  const dl = THU_DL[id] && VO_HON.find((v) => v.id === THU_DL[id].vh);
  if (dl?.hop?.length > 1) return dl.hop[1];
  const chinh = huongCuaThu(id, he);
  const ung = [...new Set((he ?? []).flatMap((h) => HE_HUONG[h] ?? []))].filter((x) => x !== chinh);
  const ds = ung.length ? ung : DS_HUONG.filter((x) => x !== chinh);
  return ds[bam(`${id}|2`) % ds.length];
}
// ---- Mọi hồn thú, mọi cây cối đều làm được hồn hoàn, hồn cốt, võ hồn ----
// Yêu thú (loai yeu_thu) và linh dược (loai linh_duoc) của game được thêm vào VO_HON lúc có nội dung (sinh: ...),
// trùng tên võ hồn có sẵn thì giữ võ hồn có sẵn. Hướng hồn kỹ của yêu thú giữ đúng như hồn hoàn rơi trong trận
// (huongCuaThu theo id khuôn). Hồn thú / cây cho quà thần tứ = mọi võ hồn loại thú hoặc cây cỏ.
const PHAM_THEO_CG = [1, 1, 2, 3, 4, 4]; // cảnh giới yêu thú 0–5 → phẩm võ hồn
const PHAM_THEO_PC = [0, 1, 1, 2, 2, 3, 4, 4]; // phẩm linh dược 1–8 → phẩm võ hồn
const TL_RUT_SINH = 0.25; // lúc thức tỉnh: phần trăm rơi vào võ hồn sinh từ yêu thú / linh dược (giỏ lớn, không lấn võ hồn có sẵn)
const kep = (x, lo, hi) => Math.max(lo, Math.min(hi, Number.isFinite(x) ? x : lo));
/** Hướng hồn kỹ của cây: thuộc tính gợi hướng, không có thì theo hướng hợp của thực vật; cố định theo id. */
function huongCay(id, he, thu) {
  const ung = [...new Set((he ?? []).flatMap((h) => HE_HUONG[h] ?? []))];
  const ds = ung.length ? ung : HOP_HUONG.thuc;
  const h1 = ds[bam(id) % ds.length];
  const con = (ds.length > 1 ? ds : HOP_HUONG.thuc).filter((x) => x !== h1);
  return thu === 1 ? h1 : con[bam(`${id}|2`) % con.length];
}
function themTuNoiDung(content) {
  if (!content || VO_HON.some((v) => v.sinh)) return;
  const daCo = new Set(VO_HON.map((v) => v.ten));
  for (const e of content.enemies?.values?.() ?? []) {
    // Hồn thú có tên của mod (Đế Thiên, Bích Cơ…) không thành võ hồn riêng: võ hồn là loài bản thể của nó (THU_LON.vh)
    // "Vương" là danh hiệu: võ hồn mang tên loài (Thôn Giang Kình Vương → Thôn Giang Kình)
    const ten = String(e.ten ?? '').replace(/ Vương$/, '');
    if (e.loai !== 'yeu_thu' || !ten || daCo.has(ten) || String(e.id).startsWith('enemy.dau_la_')) continue;
    daCo.add(ten);
    VO_HON.push({ id: `yt_${String(e.id).replace(/^enemy\./, '')}`, ten, nhom: 'thu', hop: [huongCuaThu(e.id, e.he), huongThu2(e.id, e.he)], pham: PHAM_THEO_CG[kep(e.canh_gioi | 0, 0, 5)], sinh: 'yeu_thu' });
  }
  for (const it of content.items?.values?.() ?? []) {
    if (it.loai !== 'linh_duoc' || !it.ten || daCo.has(it.ten)) continue;
    daCo.add(it.ten);
    VO_HON.push({ id: `ld_${String(it.id).replace(/^item\./, '')}`, ten: it.ten, nhom: 'thuc', hop: [huongCay(it.id, it.he, 1), huongCay(it.id, it.he, 2)], pham: PHAM_THEO_PC[kep((it.pham_cap ?? 2) - 1, 0, 7)], sinh: 'linh_duoc' });
  }
}
/** Hồn thú / cây cho quà thần tứ: { id, ten, h1, h2 } từ võ hồn loại thú, cây cỏ; id khuôn địch cũ vẫn nhận. */
function loaiThanTu(content, id) {
  themTuNoiDung(content);
  const v = voHonCua(id);
  if (v && (v.nhom === 'thu' || v.nhom === 'thuc')) {
    const h1 = v.hop?.[0] ?? huongCuaThu(v.id, []);
    const h2 = v.hop?.find((x) => x !== h1) ?? huongThu2(v.id, []);
    return { id: v.id, ten: v.ten, h1, h2, nhom: v.nhom };
  }
  const e = content?.enemies?.get(id);
  return e && e.loai === 'yeu_thu' ? { id: e.id, ten: e.ten, h1: huongCuaThu(e.id, e.he), h2: huongThu2(e.id, e.he) } : undefined;
}
// Hồn hoàn từ bản cũ chưa có hướng: suy theo kiểu hồn kỹ cũ của nhóm võ hồn
const HUONG_CU = {
  khi: ['cuong_cong', 'man_cong', 'phong_ngu', 'cuong_cong', 'man_cong', 'cuong_cong', 'cuong_cong', 'man_cong', 'cuong_cong'],
  thu: ['cuong_cong', 'phong_ngu', 'man_cong', 'cuong_cong', 'phong_ngu', 'man_cong', 'cuong_cong', 'cuong_cong', 'man_cong'],
  thuc: ['tri_lieu', 'phong_ngu', 'khong_che', 'tri_lieu', 'phong_ngu', 'doc', 'tri_lieu', 'tri_lieu', 'khong_che'],
  thuc_an: ['tri_lieu', 'phu_tro', 'phong_ngu', 'tri_lieu', 'phu_tro', 'phong_ngu', 'phu_tro', 'phu_tro', 'tri_lieu'],
  ban_the: ['tu_cuong', 'phong_ngu', 'khong_che', 'tu_cuong', 'phong_ngu', 'khong_che', 'tu_cuong', 'tu_cuong', 'khong_che'],
};
const HIEP_TANG = 3; // số hiệp của tăng lực / độc / hộ thuẫn
/** Hệ số niên hạn: 10 năm ×0,75 · 100 năm ×1 · 1.000 ×1,25 · 10.000 ×1,5 · 100.000 ×1,75 · 1 triệu ×2 (trần 2,25). */
const heNienHan = (nam) => Math.max(0.75, Math.min(2.25, 1 + 0.25 * Math.log10(Math.max(10, nam) / 100)));
const tenHop = (vh) => (vh?.hop?.length ? vh.hop : HOP_HUONG[vh?.nhom] ?? []).filter((h) => HUONG[h]).map((h) => HUONG[h].ten).join(', ') || '—';
const huongVong = (vh, vong, k) => vong[k]?.huong ?? HUONG_CU[vh?.nhom ?? 'khi']?.[k] ?? 'cuong_cong';
/** Hồn kỹ của vòng thứ k (0–8) trong dãy vòng `vong` của võ hồn vh. */
function kyCua(vh, vong, k) {
  const huong = huongVong(vh, vong, k);
  const chanThan = k === 6;
  const hop = (vh?.hop?.length ? vh.hop : HOP_HUONG[vh?.nhom] ?? []).includes(huong); // không khai thì theo loại
  const truoc = vong.slice(0, k).filter((_, i) => i !== 6 && huongVong(vh, vong, i) === huong).length;
  const ds = HUONG[huong].ky;
  return {
    huong,
    hop,
    chanThan,
    ten: chanThan ? 'Võ Hồn Chân Thân' : ds[truoc % ds.length],
    hoi: Math.max(1, 2 + Math.floor(k / 3) - (huong === 'man_cong' ? 1 : 0)), // hiệp hồi chiêu
    phiTi: 0.12 + 0.02 * k, // phần linh lực tối đa
    he: heNienHan(vong[k]?.nam ?? 100) * (hop ? 1.15 : 1) * (chanThan ? 1.5 : 1),
  };
}
// Hệ số của từng hướng (nhân với ky.he)
const SO_KY = {
  cuong_cong: { dmg: 2.2 },
  man_cong: { dmg: 0.75, don: 3 },
  khong_che: { dmg: 0.6, troi: 0.65 },
  doc: { dmg: 0.3 },
  phong_ngu: { thuan: 0.35, thuanDoi: 0.1 },
  tu_cuong: { tang: 0.3, hoi: 0.1 },
  phu_tro: { tang: 0.2, hl: 0.08 },
  tri_lieu: { hoi: 0.22 },
};
const moTaKy = (ky) => {
  const x = (n) => `${Math.round(n * ky.he * 100)}%`;
  const s = SO_KY[ky.huong];
  const them = ky.chanThan ? ' Chân thân: ngươi thêm hộ thuẫn 15% khí huyết.' : '';
  switch (ky.huong) {
    case 'cuong_cong': return `Một mục tiêu chịu ${x(s.dmg)} uy lực chiêu mạnh nhất của ngươi.${them}`;
    case 'man_cong': return `${s.don} nhát, mỗi nhát ${x(s.dmg)} uy lực vào địch bất kỳ, xuyên hộ thuẫn; hồi chiêu ngắn.${them}`;
    case 'khong_che': return `Một mục tiêu chịu ${x(s.dmg)} uy lực, ${Math.min(95, Math.round(s.troi * ky.he * 100))}% bị trói mất ${ky.he >= 1.75 ? 2 : 1} lượt (địch cảnh giới cao, thú đầu đàn khó trói hơn).${them}`;
    case 'doc': return `Mọi địch trúng độc: mất ${x(s.dmg)} uy lực ngay và mỗi hiệp trong ${HIEP_TANG} hiệp.${them}`;
    case 'phong_ngu': return `Ngươi nhận hộ thuẫn ${x(s.thuan)} khí huyết tối đa, đồng đội ${x(s.thuanDoi)}, giữ ${HIEP_TANG} hiệp.${them}`;
    case 'tu_cuong': return `Sát thương của ngươi +${x(s.tang)} trong ${HIEP_TANG} hiệp, hồi ${x(s.hoi)} khí huyết.${them}`;
    case 'phu_tro': return `Sát thương cả phe ta +${x(s.tang)} trong ${HIEP_TANG} hiệp, ngươi hồi ${x(s.hl)} hồn lực.${them}`;
    default: return `Cả phe ta hồi ${x(s.hoi)} khí huyết tối đa.${them}`;
  }
};

/** Hồn kỹ thứ hai của vòng k (hồn hoàn ≥ mười vạn năm): hướng hợp khác hướng chính của vòng. */
function kyPhu(vh, vong, k) {
  const chinh = kyCua(vh, vong, k);
  const hop = vh?.hop?.length ? vh.hop : HOP_HUONG[vh?.nhom] ?? [];
  // Theo hồn thú của vòng (huong2); vòng cũ chưa ghi thì lấy hướng hợp khác của võ hồn
  const huong = (HUONG[vong[k]?.huong2] && vong[k].huong2) ?? hop.find((x) => x !== chinh.huong && HUONG[x]) ?? (chinh.huong === 'tu_cuong' ? 'cuong_cong' : 'tu_cuong');
  const ds = HUONG[huong].ky;
  return { huong, hop: hop.includes(huong), chanThan: false, ten: ds[ds.length - 1], hoi: chinh.hoi + 1, phiTi: chinh.phiTi, he: heNienHan(vong[k]?.nam ?? 100) * (hop.includes(huong) ? 1.15 : 1) };
}
/** Hồn cốt kỹ: khối hồn cốt c ở vị trí vi, kỹ thứ i (0 / 1). Hướng theo hồn thú rơi ra khối này (c.huong / c.huong2);
 *  khối cũ chưa ghi hướng thì theo bảng vị trí HUONG_COT. */
function kyCot(vi, c, i) {
  const theoThu = i === 0 ? c?.huong : c?.huong2;
  const huong = (HUONG[theoThu] && theoThu) || HUONG_COT[vi]?.[i] || 'cuong_cong';
  const ds = HUONG[huong].ky;
  return { huong, hop: false, chanThan: false, ten: `${viTriCot(vi)?.ten ?? 'Hồn cốt'} · ${ds[i % ds.length]}`, hoi: 3, phiTi: 0.15, he: heNienHan(c?.nam ?? 100) };
}
/**
 * Mọi hồn kỹ của người chơi: mỗi vòng một kỹ (vòng ≥ mười vạn năm thêm kỹ thứ hai), mỗi hồn cốt đã dung hợp
 * một kỹ (≥ mười vạn năm hai kỹ). Mục: { id, nhan, nam, ky } — id dùng làm khóa hồi chiêu.
 */
function dsKy(d) {
  const vh = vhCua(d);
  const vong = d?.vong ?? [];
  const ds = [];
  vong.forEach((v, k) => {
    ds.push({ id: `v${k}`, nhan: `Đệ ${k + 1} hồn kỹ`, nam: v.nam, ky: kyCua(vh, vong, k) });
    if (v.nam >= NIEN_HAN_HAI_KY) ds.push({ id: `v${k}b`, nhan: `Đệ ${k + 1} hồn kỹ (thứ hai)`, nam: v.nam, ky: kyPhu(vh, vong, k) });
  });
  const vh2 = vhCua2(d);
  const vong2 = d?.vong2 ?? [];
  vong2.forEach((v, k) => {
    const ten = vh2?.ten ?? 'Võ hồn thứ hai';
    ds.push({ id: `w${k}`, nhan: `${ten} · đệ ${k + 1} hồn kỹ`, nam: v.nam, ky: kyCua(vh2, vong2, k) });
    if (v.nam >= NIEN_HAN_HAI_KY) ds.push({ id: `w${k}b`, nhan: `${ten} · đệ ${k + 1} hồn kỹ (thứ hai)`, nam: v.nam, ky: kyPhu(vh2, vong2, k) });
  });
  for (const vt of VI_TRI_COT) {
    const c = d?.thanCot?.[vt.id];
    if (!c) continue;
    ds.push({ id: `c_${vt.id}`, nhan: 'Hồn cốt kỹ', nam: c.nam, ky: kyCot(vt.id, c, 0) });
    if (c.nam >= NIEN_HAN_HAI_KY) ds.push({ id: `c_${vt.id}b`, nhan: 'Hồn cốt kỹ (thứ hai)', nam: c.nam, ky: kyCot(vt.id, c, 1) });
  }
  return ds;
}

/** % cộng của một khối hồn cốt theo niên hạn: 1.000 năm 4%, 10.000 năm 8%, 100.000 năm 12%… */
const phanTramCot = (nam) => Math.max(2, 4 + 4 * Math.log10(nam / 1000));

// <ban-do-dau-la>
// Tên bản đồ Đấu La (sinh từ dữ liệu bản đồ gốc, giữ id / tọa độ / loại): quốc gia + địa danh đổi tên.
const TEN_BAN_DO = {
 "quoc_gia": {
  "luong": "Thiên Đấu Đế Quốc",
  "ung": "Tinh La Đế Quốc",
  "viem": "Nhật Nguyệt Đế Quốc",
  "minh": "Thiên Hồn Đế Quốc",
  "thinh": "Đấu Linh Đế Quốc"
 },
 "dia_danh": {
  "azgaar:burg:3": "Thiên Đấu Thành",
  "azgaar:burg:5": "Tinh La Thành",
  "azgaar:burg:4": "Minh Đô",
  "tong_mon:luong:dai_tong_mon:1": "Thất Bảo Lưu Ly Tông",
  "tong_mon:luong:tong_mon:1": "Thiên Đấu Hoàng Gia Học Viện",
  "tong_mon:luong:tong_mon:2": "Võ Hồn Điện",
  "tong_mon:luong:tong_mon:3": "Hạo Thiên Tông",
  "tong_mon:luong:tong_mon:4": "Lam Điện Bá Vương Long Tông",
  "tong_mon:luong:tong_mon:5": "Sử Lai Khắc Học Viện",
  "tong_mon:luong:mon_phai:2": "Lôi Đình Học Viện",
  "tong_mon:luong:mon_phai:3": "Bách Đạo Học Viện",
  "tong_mon:luong:mon_phai:4": "Kim Đạo Tông",
  "tong_mon:luong:mon_phai:5": "Sí Hỏa Học Viện",
  "tong_mon:luong:mon_phai:6": "Bích Trúc Tông",
  "tong_mon:luong:mon_phai:7": "Vạn Tinh Học Viện",
  "tong_mon:luong:mon_phai:8": "Vạn Đạo Tông",
  "tong_mon:luong:mon_phai:9": "Thiên Thủy Học Viện",
  "tong_mon:luong:mon_phai:10": "Xích Mộng Tông",
  "tong_mon:luong:mon_phai:11": "Lưu Liên Học Viện",
  "tong_mon:luong:mon_phai:12": "Ngân Chung Tông",
  "tong_mon:luong:mon_phai:13": "Thần Phong Học Viện",
  "tong_mon:luong:mon_phai:14": "Vũ Yên Tông",
  "tong_mon:luong:mon_phai:15": "Tượng Giáp Tông",
  "tong_mon:ung:dai_tong_mon:1": "Tinh La Hoàng Gia Học Viện",
  "tong_mon:ung:tong_mon:1": "Bạch Hổ Công Tước Phủ",
  "tong_mon:ung:tong_mon:2": "Đường Môn",
  "tong_mon:ung:tong_mon:3": "Lễ Tinh Tông",
  "tong_mon:ung:mon_phai:1": "U Chung Tông",
  "tong_mon:ung:mon_phai:2": "Cổ Long Học Viện",
  "tong_mon:ung:mon_phai:3": "Bích Liên Tông",
  "tong_mon:ung:mon_phai:4": "Tiên Phách Học Viện",
  "tong_mon:ung:mon_phai:5": "Linh Vân Tông",
  "tong_mon:ung:mon_phai:6": "Kim Đạo Học Viện",
  "tong_mon:ung:mon_phai:7": "Cửu Mai Tông",
  "tong_mon:viem:tong_mon:1": "Thánh Linh Giáo",
  "tong_mon:viem:dai_tong_mon:1": "Nhật Nguyệt Hoàng Gia Học Viện",
  "tong_mon:viem:tong_mon:2": "Cửu Cốt Tông",
  "tong_mon:viem:tong_mon:3": "Thái Dương Tông",
  "tong_mon:viem:tong_mon:4": "Tiên Ngọc Tông",
  "tong_mon:viem:tong_mon:5": "Bách Ẩn Tông",
  "tong_mon:viem:mon_phai:1": "Thúy Hà Học Viện",
  "tong_mon:viem:mon_phai:2": "Vạn Ngự Tông",
  "tong_mon:viem:mon_phai:3": "Linh Kiếm Học Viện",
  "tong_mon:viem:mon_phai:4": "Hắc Vân Tông",
  "tong_mon:viem:mon_phai:5": "Vạn Đạo Học Viện",
  "tong_mon:viem:mon_phai:6": "Tĩnh Phượng Tông",
  "tong_mon:viem:mon_phai:7": "Tịch Phượng Học Viện",
  "yeu:1": "Cực Bắc Chi Địa",
  "azgaar:burg:277": "Võ Hồn Thành",
  "azgaar:burg:167": "Tác Thác Thành",
  "azgaar:burg:357": "Nặc Đinh Thành",
  "azgaar:burg:127": "Thánh Hồn Thôn",
  "tong_mon:luong:gia_toc:2": "Phá Chi Nhất Tộc",
  "tong_mon:luong:gia_toc:1": "Lực Chi Nhất Tộc",
  "tong_mon:luong:gia_toc:4": "Mẫn Chi Nhất Tộc",
  "tong_mon:luong:gia_toc:5": "Ngự Chi Nhất Tộc",
  "tong_mon:luong:gia_toc:3": "Độc Cô gia",
  "khu_ta:7": "Sát Lục Chi Đô",
  "tong_mon:luong:mon_phai:1": "Sát Lục Chi Đô",
  "yeu:4": "Lạc Nhật Sâm Lâm",
  "yeu:28": "Tinh Đấu Đại Sâm Lâm",
  "azgaar:island:28": "Hải Thần Đảo"
 },
 "ten_han": {
  "quoc_gia": {
   "luong": "天斗帝国",
   "ung": "星罗帝国",
   "viem": "日月帝国"
  }
 }
};
// </ban-do-dau-la>

(window.tuTienMods ??= []).push({
  id: MOD_ID,
  boot(tt, mod) {
    const R = () => tt.core['kernel/realms'];
    const ctxMod = () => tt.core['kernel/context'];
    const log = (ctx, s) => ctxMod().log(ctx, s);
    const loi = (s) => new (ctxMod().LoiNguoiChoi)(s);

    // ---------- Bản đồ Đấu La: ngôn ngữ "Tiếng Việt · Đấu La" ----------
    // Chọn ở Cấu hình → Chung → Ngôn ngữ (đổi thì tải lại trang). Chữ thiếu lấy tiếng Việt; bản đồ giữ địa hình,
    // id, loại nơi, chỉ đổi tên quốc gia / địa danh (placeNames). Mod ngôn ngữ chỉ là chữ, không đổi luật.
    try {
      mod.addLanguage({ code: 'vi-dl', name: 'Tiếng Việt · Đấu La', fallback: 'vi', htmlLang: 'vi', placeNames: TEN_BAN_DO });
      // Pháp khí là hồn đạo khí; ô bản mệnh là Hồn đạo khí bản mệnh
      mod.addUiStrings('vi-dl', { 'Pháp khí': 'Hồn đạo khí', 'pháp khí': 'hồn đạo khí', 'Bản mệnh': 'Hồn đạo khí' });
    } catch (e) {
      mod.log('không khai được ngôn ngữ Đấu La', e?.message ?? e);
    }

    // ---------- Vật phẩm quà thần tứ: nằm trong túi, dùng thì mở hộp chọn hồn thú ----------
    // Hiệu ứng dùng vật trả lại đúng món vừa dùng (dùng chỉ để mở hộp); nhận xong (nhan_qua) mới lấy vật khỏi túi.
    try {
      mod.addEffect('dau_la_chon_qua', (value, ctx) => {
        const id = VAT_QUA[value];
        const tui = ctx.run.nhanVat.tuiDo;
        if (id) tui[id] = (tui[id] ?? 0) + 1;
      }, { validate: (v) => (VAT_QUA[v] ? undefined : 'cần "hoan" hoặc "cot"') });
      mod.addContent({
        'items/dau_la_qua.yaml': [
          { id: VAT_QUA.hoan, ten: 'Hồn hoàn thần tứ', loai: 'dac_san', pham_cap: 1, canh_gioi: 0, gia: 1, dung: [{ dau_la_chon_qua: 'hoan' }],
            mo_ta: 'Hồn hoàn mười vạn năm trời ban. Dùng để chọn loại hồn thú (quyết định hai hồn kỹ), rồi gắn vào ô hồn hoàn thứ nhất: không qua giới hạn niên hạn, không thể hỏng.' },
          { id: VAT_QUA.cot, ten: 'Hồn cốt thần tứ', loai: 'dac_san', pham_cap: 1, canh_gioi: 0, gia: 1, dung: [{ dau_la_chon_qua: 'cot' }],
            mo_ta: 'Hồn cốt mười vạn năm trời ban. Dùng để chọn loại hồn thú (quyết định hai hồn cốt kỹ) và vị trí, rồi dung hợp vào thân.' },
        ],
      });
      tt.assets.set('item', VAT_QUA.hoan, '/img/vat/khac/yeu_dan.webp');
      tt.assets.set('item', VAT_QUA.cot, '/img/vat/yeu_tai/dai_thanh_kim_cot.webp');
    } catch (e) {
      mod.log('không khai được vật phẩm quà thần tứ', e?.message ?? e);
    }

    // ---------- Hồn thú lớn của truyện (bảng THU_LON): khuôn địch + sự kiện gặp ở đúng vùng ----------
    // tag riêng: sự kiện yêu thú chung của game không rút các con này vào biến {yeu_thu}.
    // Vùng hẹp hơn tag (Tinh Đấu cùng tộc sói với Lạc Nhật Sâm Lâm; biển chỉ quanh Hải Thần Đảo): móc encounterWeight lọc.
    try {
      const enemies = [];
      const encounters = [];
      for (const t of THU_LON) {
        const [cg, tieu] = t.cg != null ? [t.cg, 0] : cgTheoNam(t.nam ?? 100000);
        const lon = !t.lap && (t.muc ?? 'boss') === 'boss';
        enemies.push({
          id: `enemy.dau_la_${t.k}`, ten: t.ten, loai: 'yeu_thu', tag: ['dau_la_thu_lon'], canh_gioi: cg, tieu_canh_gioi: tieu,
          ...(t.vung === 'cuc_bac' ? { toc: 'ho' } : t.vung === 'tinh_dau' ? { toc: 'lang' } : {}),
          ...(t.gioi ? { gioi: t.gioi } : {}), ...(t.he ? { he: t.he } : {}),
          ...(t.lap ? {} : { muc: t.muc ?? 'boss' }), ...(t.suc ? { he_so_suc: t.suc } : {}), ...(t.bo_chay ? { bo_chay: t.bo_chay } : {}),
          mo_ta: t.mo_ta,
        });
        const danh = t.danh ?? (lon ? 'Liều chết khiêu chiến' : 'Nghênh chiến');
        const lui = t.lui ?? (lon ? 'Lặng lẽ lui đi' : 'Tránh đi');
        encounters.push({
          id: `ev.dau_la_${t.k}`, kind: 'chien_dau', ten: t.ten,
          tags: { noi: ['hoang_da'], ...TAG_VUNG[t.vung], canh_gioi: [t.cgMin ?? 0, 12] },
          weight: t.lap ?? 1, limits: t.lap ? { hoi_chieu_nam: 1 } : { moi_run: 1 },
          text: t.text,
          choices: [
            { text: danh, effects: [{ combat: `enemy.dau_la_${t.k}` }, ...(t.thang ? [{ log: t.thang, if: 'won' }] : [])] },
            { text: lui, effects: [{ time: 0.01 }, { log: lon ? `Ngươi lùi từng bước. ${t.ten} không đuổi theo.` : `Ngươi tránh xa, ${t.ten} không đuổi theo.` }] },
          ],
        });
      }
      mod.addContent({ 'enemies/dau_la_thu_lon.yaml': enemies, 'encounters/dau_la_thu_lon.yaml': encounters });
    } catch (e) {
      mod.log('không khai được hồn thú lớn', e?.message ?? e);
    }
    // Lọc vùng: Tinh Đấu = ô tộc sói gần lãnh địa yeu:28 hơn các lãnh địa sói khác; biển = ô trong bán kính quanh Hải Thần Đảo
    const vungO = new Map();
    const oThuocVung = (slot, vung) => {
      const w = tt.game?.env?.world;
      if (!w) return true;
      const khoa = `${vung}|${slot}`;
      if (vungO.has(khoa)) return vungO.get(khoa);
      let dung = true;
      try {
        const s = w.slots.find((x) => x.id === slot);
        if (s && vung === 'tinh_dau') {
          const toc = w.info(slot)?.tocYeu;
          const lanh = [...w.diaDanhById.values()].filter((d) => d.loai === 'lanh_dia_yeu' && d.toc === toc);
          const gan = lanh.sort((a, b) => Math.hypot(a.x - s.x, a.y - s.y) - Math.hypot(b.x - s.x, b.y - s.y))[0];
          dung = gan?.id === LANH_TINH_DAU;
        } else if (s && vung === 'bien') {
          const dao = w.diaDanhById.get(DAO_HAI_THAN);
          dung = !!dao && Number.isFinite(dao.x) && Math.hypot(dao.x - s.x, dao.y - s.y) <= BAN_KINH_BIEN;
        }
      } catch {
        dung = true;
      }
      vungO.set(khoa, dung);
      return dung;
    };
    mod.modify('encounterWeight', ({ id, slot, value }) => {
      const vung = VUNG_SU_KIEN[id];
      if (!vung || !value) return value;
      return oThuocVung(slot, vung) ? value : 0;
    });

    // ---------- Bến Vong Xuyên (luân hồi) theo Đấu La ----------
    // Sửa các mục mo_khoa.* của content/meta/luan_hoi.yaml: linh căn → phẩm võ hồn; khóa mục không dùng (ngũ hành,
    // chế phù, khắc trận, tỉ lệ đột phá); lộ phí tu tiên đổi sang đồ Đấu La; câu điều kiện dùng tên cảnh giới Đấu La.
    try {
      const goc = (id) => {
        try {
          return mod.original(id);
        } catch {
          return null;
        }
      };
      const DOI_CANH = [['bước vào Luyện Khí', 'thành Hồn Sĩ'], ['trúc cơ', 'lên Hồn Sư'], ['kết Kim Đan', 'lên Đại Hồn Sư'], ['kết Nguyên Anh', 'lên Hồn Tôn'], ['hóa thần', 'lên Hồn Tông']];
      const doiCanh = (s) => DOI_CANH.reduce((a, [x, y]) => a.split(x).join(y), String(s ?? ''));
      const doiLc = (s) => String(s ?? '')
        .replace(/Hết vô linh căn/g, 'Hết phế võ hồn').replace(/[Vv]ô linh căn/g, 'phế võ hồn')
        .replace(/\btạp\b/gi, 'phổ thông').replace(/song linh căn|\bsong\b/gi, 'ưu tú')
        .replace(/\bthiên\b/gi, 'đỉnh cấp').replace(/biến dị/gi, 'cực phẩm').replace(/ngũ hành/gi, 'cực phẩm')
        .replace(/linh căn/g, 'võ hồn');
      const KHOA = { can_kiep: 9999, can: null };
      const p = {};
      const lc = goc('mo_khoa.linh_can');
      if (lc) p['mo_khoa.linh_can'] = { ten: 'Võ hồn', nac: Object.fromEntries((lc.nac ?? []).map((n, i) => [i, { mo_ta: doiLc(n.mo_ta) }])) };
      if (goc('mo_khoa.chon_linh_can')) p['mo_khoa.chon_linh_can'] = { ten: 'Thiên mệnh: Chọn phẩm võ hồn', mo_ta: 'Chọn thẳng phẩm võ hồn từng có ở kiếp trước (linh căn ẩn tương ứng).', can: null, goi_y: null, can_kiep: 3 };
      if (goc('mo_khoa.dinh_he')) p['mo_khoa.dinh_he'] = { ...KHOA, goi_y: 'Đấu La: võ hồn không phân ngũ hành, mục này không dùng.' };
      if (goc('mo_khoa.phu_tam')) p['mo_khoa.phu_tam'] = { ...KHOA, goi_y: 'Hồn sư không chế phù.' };
      if (goc('mo_khoa.tran_tam')) p['mo_khoa.tran_tam'] = { ...KHOA, goi_y: 'Hồn sư không khắc trận.' };
      if (goc('mo_khoa.dao_tam')) p['mo_khoa.dao_tam'] = { ...KHOA, goi_y: 'Hồn sư lên bậc bằng hồn hoàn, tỉ lệ đột phá không dùng.' };
      if (goc('mo_khoa.lo_phi.phu_luc')) {
        p['mo_khoa.lo_phi.phu_luc'] = {
          ten: 'Hồn lực tiên thiên', mo_ta: 'Lão Đò thổi một hơi vào đỉnh đầu: hồn lực bẩm sinh kiếp tới dày thêm.',
          nac: [{ gia: 80, mo_ta: 'Tiên thiên hồn lực kiếp tới +1 (tối đa 10)' }], khoi_dau: [{ flag: 'dau_la_hon_luc_them' }],
          loi: 'Lão Đò nói: "Một hơi này không mua được ở bờ bên kia. Đừng phí."',
        };
      }
      if (goc('mo_khoa.lo_phi.thong_mach')) {
        p['mo_khoa.lo_phi.thong_mach'] = {
          ten: 'Túi trữ vật', mo_ta: 'Một túi trữ vật cũ, hồn đạo khí loại thường, mang theo từ lúc lọt lòng.',
          nac: [{ gia: 60, mo_ta: '1 Trữ Vật Đại (15 ô)' }], khoi_dau: [{ add_item: 'item.tru_vat_dai' }],
          loi: 'Lão Đò quăng cho ngươi cái túi sờn mép: "Chật một chút, nhưng còn dùng được."',
        };
      }
      if (goc('mo_khoa.xuat_than.tan_tu')) p['mo_khoa.xuat_than.tan_tu'] = { mo_ta: 'Đứa trẻ lang bạt theo một lão hồn sư vừa mất. Ít linh thạch, không nhà.' };
      if (goc('mo_khoa.xuat_than.chuyen_the')) p['mo_khoa.xuat_than.chuyen_the'] = { mo_ta: 'Hồn mạnh còn sót ký ức kiếp trước. Ngộ tính cao, nhưng tâm ma đeo theo từ lúc lọt lòng.' };
      if (goc('origin.tan_tu')) p['origin.tan_tu'] = { mo_ta: 'Lang bạt theo một lão hồn sư từ thuở nhỏ. Lão vừa mất dọc đường, để lại vài viên linh thạch.' };
      // Câu điều kiện: tên cảnh giới Đấu La
      for (const id of ['mo_khoa.di_the', 'mo_khoa.xuat_than.tan_tu', 'mo_khoa.xuat_than.hoang_toc', 'mo_khoa.xuat_than.chuyen_the']) {
        const x = goc(id);
        if (x?.goi_y && doiCanh(x.goi_y) !== x.goi_y) p[id] = { ...(p[id] ?? {}), goi_y: doiCanh(x.goi_y) };
      }
      // Linh căn chỉ là phẩm võ hồn ẩn (PHAM_THEO_LC): tên hiện ra (ô Phẩm võ hồn ở Bến, bảng nhân vật) theo phẩm võ hồn
      const TEN_LC = { vo: 'Phế võ hồn', tap: 'Phổ thông', song: 'Ưu tú', bien_di: 'Cực phẩm', ngu_hanh: 'Cực phẩm (tu chậm)', thien: 'Đỉnh cấp' };
      for (const [k, ten] of Object.entries(TEN_LC)) if (goc(`linh_can.${k}`)) p[`linh_can.${k}`] = { ...(p[`linh_can.${k}`] ?? {}), ten };
      mod.patchContent(p);
    } catch (e) {
      mod.log('không sửa được Bến Vong Xuyên', e?.message ?? e);
    }

    // ---------- Lớp bảo vệ: lỗi của mod không làm game tắt cả mod ----------
    // Hành động lỗi: đổi thành "chưa làm được" (game hoàn tác hành động, mod vẫn chạy), báo kèm nội dung lỗi.
    // Móc lỗi: giữ giá trị của game. Nhịp thế giới lỗi: bỏ qua lượt đó. Mọi lỗi ghi vào nhật ký mod kèm stack.
    const ghiLoi = (noi, e) => mod.log(`LỖI ${noi}: ${e?.message ?? e}`, e?.stack ?? '');
    const laLoiNguoiChoi = (e) => e instanceof ctxMod().LoiNguoiChoi || e?.name === 'LoiNguoiChoi';
    const hanhDong = (ten, fn) =>
      mod.addAction(ten, (ctx, args, h) => {
        try {
          return fn(ctx, args, h);
        } catch (e) {
          if (laLoiNguoiChoi(e)) throw e;
          ghiLoi(`hành động ${ten}`, e);
          throw loi(`Mod Đấu La lỗi ở "${ten}": ${e?.message ?? e}. Hành động đã hoàn tác; gửi dòng này cho người làm mod.`);
        }
      });
    // Móc có thể bị gọi trước pha ready (game dựng màn hình): khi đó chưa có state, coi như không có kiếp
    const runNay = () => {
      try {
        return tt.state().run;
      } catch {
        return undefined;
      }
    };
    const moc = (ten, fn) =>
      mod.modify(ten, (input) => {
        try {
          return fn(input);
        } catch (e) {
          ghiLoi(`móc ${ten}`, e);
          return input.value;
        }
      });
    const nhip = (fn) =>
      mod.addTickHook((ctx, years, h) => {
        try {
          fn(ctx, years, h);
        } catch (e) {
          ghiLoi('nhịp thế giới', e);
        }
      });

    // ---------- Cảnh giới ----------
    const truong = (g) => ({
      thoNguyen: g.thoNguyen, tocDoDiLai: g.tocDoDiLai, tamDiLai: g.tamDiLai, tiLeDotPha: g.tiLeDotPha,
      namXungKich: g.namXungKich, tuViMoiTieu: g.tuViMoiTieu, mocBeQuan: [...g.mocBeQuan],
    });
    // Nhịp Đấu La (tùy chọn nhip, mặc định bật): tu luyện, bế quan, xung kích, đi đường theo tuyến truyện, Đường Tam
    // từ 6 tuổi (năm 1000) tới thần khoảng 19 năm. Tu vi mỗi cảnh giới = NAM_TU[cg] năm bế quan ở tốc độ tu luyện 1
    // (tuViCan = tuViMoiTieu × (1; 1,35; 1,7; 2,05), cộng 4 tiểu cảnh = × 6,1). Quãng đường ngắn đi HE_TOC_DI lần.
    const nhipDL = mod.options.nhip !== false;
    const nhipCG = (i) =>
      nhipDL
        ? {
            tuViMoiTieu: Math.max(1, Math.round((NAM_TU[i] * TU_VI_NAM_DL) / 6.1)),
            mocBeQuan: [...MOC_BQ_DL],
            namXungKich: XUNG_KICH_DL[i],
          }
        : {};
    // Đi đường: rút quãng đường (móc travelDistance), không đổi tốc độ cảnh giới (phương tiện phải nhanh hơn tốc độ cảnh giới)
    if (nhipDL) moc('travelDistance', ({ value }) => (Number.isFinite(value) && value > 0 ? value / HE_TOC_DI : value));
    for (let i = 0; i <= 5; i++) {
      const g = R().canhGioi(i);
      mod.addRealm({ id: g.id, ten: TEN_BAC[i], ...truong(g), ...nhipCG(i, g) });
    }
    {
      const g4 = R().canhGioi(4);
      const g5 = R().canhGioi(5);
      const he = (k, tran) => Math.min(tran, Math.max(1, g5[k] / g4[k] || 1));
      for (let j = 0; j < ID_MOI.length; j++) {
        const bac = 6 + j;
        const n = Math.min(bac, 10) - 5; // bậc Thần trở lên giữ số của Phong Hào
        const base = truong(g5);
        mod.addRealm({
          id: `${MOD_ID}_${ID_MOI[j]}`,
          ten: TEN_BAC[bac],
          ...base,
          thoNguyen: THO_MOI[j],
          tocDoDiLai: base.tocDoDiLai * he('tocDoDiLai', 1.3) ** n,
          tamDiLai: base.tamDiLai * he('tamDiLai', 1.3) ** n,
          namXungKich: base.namXungKich * 1.5 ** n,
          tuViMoiTieu: Math.round(base.tuViMoiTieu * he('tuViMoiTieu', 1.6) ** n),
          mocBeQuan: base.mocBeQuan.map((m) => Math.round(m * 1.5 ** n)),
          ...nhipCG(bac, g5),
        });
      }
    }
    // Bảng theo cảnh giới game tự chép số bậc cuối; hai bảng "10 + 4 × cảnh giới" thì nối tiếp cho đúng
    const can = {};
    for (let k = 6; k < TEN_BAC.length; k++) {
      can[`combat.ENEMY_BASE_STAT.${k}`] = 10 + 4 * k;
      can[`familiar.NPC_SENSE_BY_REALM.${k}`] = 10 + 4 * k;
    }
    // Hồn sư không dùng công pháp: tu luyện không công pháp không bị phạt (gốc 0,5)
    can['cultivation.NO_TECHNIQUE_SPEED'] = 1;
    try {
      mod.setBalance(can);
    } catch (e) {
      mod.log('không đặt được bảng chỉ số bậc cao', e);
    }
    if (nhipDL) {
      // Tu vi một năm bế quan ×20 (bảng cảnh giới đã tính theo số này); NPC tu chậm hơn người chơi chừng 4,5 lần
      // (NPC thiên kiêu ngang người chơi thiên phú cao); thưởng tu vi sự kiện bớt lại vì một cảnh giới chỉ còn vài năm.
      // Lịch luyện đi đường tính theo quãng đường đã rút (travelDistance): nhân lại HE_TOC_DI cho bằng gốc
      const nhipCan = { 'cultivation.TU_VI_MOI_NAM': TU_VI_NAM_DL, 'cultivation.HE_SO_TU_VI_SU_KIEN': 0.5, 'cultivation.LICH_LUYEN_DI_DUONG': HE_TOC_DI };
      const npcGoc = tt.core['balance/cultivation']?.NPC_SPEED ?? {};
      for (const [k, v] of Object.entries(npcGoc)) nhipCan[`cultivation.NPC_SPEED.${k}`] = Math.round(v * NPC_HE_SO_DL * 1000) / 1000;
      // Nhân vật Đấu La: nhiều hơn trần 30 NPC của một mod
      nhipCan['social.MOD_NPC_MAX'] = 80;
      for (const [k, v] of Object.entries(nhipCan)) {
        try {
          mod.setBalance({ [k]: v });
        } catch (e) {
          mod.log(`không đặt được ${k}`, e?.message ?? e);
        }
      }
    }

    // ---------- Cấp hồn lực ----------
    const soCap = (cg) => (cg === 10 ? 9 : 10);
    const binhCanh = (nv) => nv.canhGioi >= 1 && nv.canhGioi <= 9 && nv.tieuCanhGioi === 3 && nv.tuVi >= R().tuViCan(nv.canhGioi, 3);
    const capCua = (nv) => {
      const cg = nv.canhGioi;
      if (cg <= 0) return 0;
      if (cg > 10) return 100;
      const goc = (cg - 1) * 10;
      const L = soCap(cg);
      const can = R().tuViCan(cg, nv.tieuCanhGioi);
      if (nv.tieuCanhGioi === 3 && nv.tuVi >= can) return goc + L;
      const p = (nv.tieuCanhGioi + Math.min(1, nv.tuVi / can)) / 4;
      return goc + 1 + Math.min(L - 2, Math.floor(p * (L - 1)));
    };
    /** Đặt tiểu cảnh + tu vi cho đúng cấp n (1–10) trong cảnh giới hiện tại. */
    const datCap = (nv, n) => {
      if (n >= 10) {
        nv.tieuCanhGioi = 3;
        nv.tuVi = R().tuViCan(nv.canhGioi, 3);
        return;
      }
      const p = (n - 1) / 9 + 1e-6;
      const t = Math.min(3, Math.floor(p * 4));
      nv.tieuCanhGioi = t;
      nv.tuVi = Math.ceil(R().tuViCan(nv.canhGioi, t) * (p * 4 - t));
    };
    const tenCap = (nv) => {
      const cg = nv.canhGioi;
      if (cg <= 0) return TEN_BAC[0];
      if (cg > 10) return TEN_BAC[cg] ?? R().canhGioi(cg).ten;
      return `${TEN_BAC[cg]} cấp ${capCua(nv)}`;
    };

    // ---------- Đột phá ép ----------
    let epPha = false; // đang lên bậc bằng hồn hoàn / thức tỉnh
    let dongTomTat = null; // câu thay cho dòng "Đột phá thành công! …"
    moc('breakthroughChance', ({ value }) => (epPha ? 1 : value));
    moc('breakthroughSummary', ({ value }) => {
      if (!dongTomTat) return value;
      const cau = dongTomTat;
      return value.map((d) => {
        const m = d.match(/Thọ nguyên .*$/);
        // số lẻ (khí huyết nhân hệ số hồn cốt) làm tròn cho dễ đọc
        return m ? `${cau} ${m[0].replace(/\d+\.\d+/g, (x) => String(Math.round(Number(x))))}` : cau;
      });
    });
    const phaCuong = (ctx, cau) => {
      const dp = tt.core['progress/dot_pha'];
      epPha = true;
      dongTomTat = cau;
      try {
        const choice = dp.chuanHoa(ctx, { dan: [], thieuDot: 0 });
        return dp.resolveBreakthrough(ctx, choice, undefined);
      } finally {
        epPha = false;
        dongTomTat = null;
      }
    };
    /** Phàm nhân thức tỉnh có hồn lực: lên Hồn Sĩ, cấp = tiên thiên hồn lực. */
    const lenHonSi = (ctx, hl) => {
      const nv = ctx.run.nhanVat;
      if (nv.canhGioi !== 0) return;
      const kq = phaCuong(ctx, `Hồn lực tràn vào kinh mạch, bước vào Hồn Sĩ cấp ${hl}.`);
      if (kq === 'thanh_cong') datCap(nv, hl);
    };
    /** Nâng phẩm đột phá của bậc vừa lên theo độ tốt hồn hoàn (chỉ nâng, không hạ). */
    const nangPham = (ctx, cg, pham, rng) => {
      const nv = ctx.run.nhanVat;
      const realms = tt.core['balance/breakthrough'].GRADE_REALMS ?? [];
      const tu = nv.phamChat?.[cg];
      if (!realms.includes(cg) || !tu || BAC_PHAM_DP.indexOf(pham) <= BAC_PHAM_DP.indexOf(tu)) return;
      nv.phamChat[cg] = pham;
      if (cg === 3) nv.kimDan = rng.int(...tt.core['balance/breakthrough'].SO_KIM_DAN[pham]);
      if (cg === 4 && pham === 'hoan_my') nv.diTuong = tt.core['progress/intent'].pickDiTuong(nv);
      tt.core['character/kinh_mach'].topUpRegion(nv, ctx.content, cg, tu, pham, rng);
    };

    // ---------- Gia thế, truyền thừa võ hồn ----------
    /** Gia thế của người chơi theo xuất thân của game; không thuộc tộc truyền thừa nào thì null. */
    const timGiaThe = (ctx, h) => {
      const run = ctx.run;
      const w = ctx.world;
      const xt = String(run.nhanVat.xuatThan ?? '').replace(/^origin\./, '');
      const info = (s) => {
        try {
          return s ? w.info(s) : undefined;
        } catch {
          return undefined;
        }
      };
      if (xt === 'hoang_toc') {
        const ds = HOANG_TOC[info(run.xuatPhat)?.quocGia];
        return ds ? { ...bocTrongSo(ds, h.random()), nguon: 'Hoàng tộc' } : null;
      }
      if (xt === 'hau_boi_tong_mon') {
        for (const s of [run.flags?.mon_phai, run.tongMon?.slot, run.xuatPhat]) {
          const g = TRUYEN_THUA_NOI[info(s)?.diaDanh?.id];
          if (g) return { ...g, nguon: 'Hậu bối tông môn' };
        }
        return null;
      }
      if (xt === 'the_gia') {
        const i0 = info(run.xuatPhat);
        const g0 = TRUYEN_THUA_NOI[i0?.diaDanh?.id];
        if (g0) return { ...g0, nguon: 'Con cháu thế gia' };
        // Không đứng đúng nơi: lấy tộc gần nơi xuất phát nhất trong bán kính
        const sl = i0?.slot;
        if (!sl) return null;
        let tot = null;
        let gan = 60;
        for (const [id, g] of Object.entries(TRUYEN_THUA_NOI)) {
          const p = w.data.diaDanh.find((x) => x.id === id);
          const kc = p ? Math.hypot(p.x - sl.x, p.y - sl.y) : Infinity;
          if (kc < gan) {
            gan = kc;
            tot = g;
          }
        }
        return tot ? { ...tot, nguon: 'Con cháu thế gia' } : null;
      }
      return null;
    };
    /** Võ hồn của tộc biến dị: đa phần yếu đi 1–2 phẩm, đôi khi giữ phẩm; thêm một hướng hợp lạ. */
    const bienDi = (goc, h) => {
      const pham = h.random() < 0.7 ? Math.max(0, goc.pham - 1 - (h.random() < 0.4 ? 1 : 0)) : goc.pham;
      const ngoai = DS_HUONG.filter((x) => !(goc.hop ?? []).includes(x));
      const la = ngoai[Math.floor(h.random() * ngoai.length)];
      return { id: `bd_${goc.id}`, ten: `${goc.ten} biến dị`, nhom: goc.nhom, hop: [...(goc.hop ?? []), ...(la ? [la] : [])], pham, tuThem: true, bienDi: true };
    };

    // Đồ tu tiên hồn sư không dùng: công pháp, dụng cụ nghề (đan lô, phù bút, đỉnh, trận bút), dị hỏa.
    // Pháp khí giữ lại: trong Đấu La pháp khí là hồn đạo khí (tế luyện làm Hồn đạo khí bản mệnh).
    // Giữ luyện đan (đan lô), luyện khí (đỉnh), dị hỏa; bỏ công pháp, dụng cụ chế phù / trận pháp.
    const laDoBo = (it) => !!it && laDoKhongDung(it);
    /** Dọn túi lúc thức tỉnh: bỏ đồ tu tiên. Trả số món đã bỏ. */
    // Đồ khởi đầu của hồn sư: không có pháp khí, công pháp, dụng cụ nghề không dùng; bán hết ra linh thạch đúng giá.
    // Pháp khí nhặt được về sau vẫn giữ (là hồn đạo khí).
    const banKhoiDau = (ctx) => {
      const nv = ctx.run.nhanVat;
      const tui = nv.tuiDo ?? {};
      let mon = 0;
      let tien = 0;
      for (const id of Object.keys(tui)) {
        const it = ctx.content.items.get(id);
        if (!it || !(it.loai === 'phap_khi' || laDoBo(it))) continue;
        mon += tui[id];
        tien += (it.gia ?? 0) * tui[id];
        delete tui[id];
      }
      nv.linhThach = (nv.linhThach ?? 0) + tien;
      return { mon, tien };
    };
    // Kiếp đã thức tỉnh từ bản trước: bán bù đồ khởi đầu một lần
    hanhDong('ban_khoi_dau', (ctx, args, h) => {
      const d = structuredClone(h.data() ?? {});
      if (!d.voHon || d.daBanKhoiDau) return 'khong_tick';
      d.daBanKhoiDau = true;
      h.setData(d);
      const { mon, tien } = banKhoiDau(ctx);
      if (mon) log(ctx, `Hồn sư khởi đầu không mang pháp khí, công pháp: bán ${mon} món, được ${so(tien)} linh thạch.`);
      return 'khong_tick';
    });
    // Nhận đồ tu tiên về sau: đổi ra linh thạch nửa giá (đi qua hàng chờ của ready, chạy khi rảnh)
    hanhDong('doi_do', (ctx, args) => {
      const tui = ctx.run.nhanVat.tuiDo ?? {};
      const ten = [];
      let tien = 0;
      for (const id of Array.isArray(args?.ids) ? args.ids : []) {
        const it = ctx.content.items.get(id);
        const n = tui[id] ?? 0;
        if (!n || !laDoBo(it)) continue;
        delete tui[id];
        tien += Math.round((it.gia ?? 0) * 0.5) * n;
        ten.push(`${it.ten}${n > 1 ? ` ×${n}` : ''}`);
      }
      if (!ten.length) return 'khong_tick';
      ctx.run.nhanVat.linhThach = (ctx.run.nhanVat.linhThach ?? 0) + tien;
      log(ctx, `Hồn sư không dùng ${ten.join(', ')}: bán đi được ${so(tien)} linh thạch.`);
      return 'khong_tick';
    });

    /** Hồn sư không có kinh mạch: tháo mọi món đang đặt trên lưới, trả về túi đồ. */
    const thaoKinhMach = (ctx) => {
      const nv = ctx.run.nhanVat;
      const manh = nv.kinhMach?.manh ?? [];
      if (!manh.length) return 0;
      nv.tuiDo ??= {};
      for (const m of manh) if (m?.item) nv.tuiDo[m.item] = (nv.tuiDo[m.item] ?? 0) + 1;
      nv.kinhMach.manh = [];
      try {
        tt.core['character/path'].settlePath(nv, ctx.content);
      } catch {
        /* không có đạo lộ để tính lại */
      }
      return manh.length;
    };

    // ---------- Võ hồn thay linh căn ----------
    const datLinhCan = (ctx, vh) => {
      const content = ctx.content;
      const nv = ctx.run.nhanVat;
      const lc = tt.core['character/linh_can'];
      const km = tt.core['character/kinh_mach'];
      // Linh căn ẩn khớp phẩm võ hồn (tốc độ tu luyện vẫn tính theo linh căn). Đã khớp thì giữ nguyên.
      const pham = LC_THEO_PHAM[vh.pham] ?? 'tap';
      // Vô linh căn thì game chặn Phàm Nhân lên bậc khi không công pháp (tỉ lệ 0 trước cả móc) → luôn đổi sang Tạp
      if (nv.linhCan?.pham !== 'vo' && PHAM_THEO_LC[nv.linhCan?.pham] === vh.pham) return;
      const def = content.linhCan.get(`linh_can.${pham}`);
      if (!def) return;
      const duoc = def.he_bien_di?.length ? def.he_bien_di : (def.so_he?.[1] ?? 0) > 0 ? NAM_HE : [];
      const rng = ctx.rngFor(`${MOD_ID}:vo_hon`);
      nv.linhCan = lc.rollElements(rng, lc.linhCanDef(content, pham), duoc.includes(vh.he) ? vh.he : undefined);
      const cu = nv.kinhMach;
      const moi = km.taoKinhMach(content.theChat.get(nv.theChat), nv.linhCan, rng, lc.linhCanDef(content, pham));
      for (const k of ['daLinhNgo', 'mastery', 'wornYears', 'daTay']) if (cu[k] !== undefined) moi[k] = cu[k];
      nv.kinhMach = moi;
      for (const m of cu.manh ?? []) km.tuDatManh(nv, content, m.item);
      tt.core['character/path'].settlePath(nv, content);
    };

    // args.giua: mod bật giữa kiếp, chỉ gán võ hồn, không đổi tuổi / linh căn / cảnh giới; vòng đã có coi như có sẵn
    hanhDong('thuc_tinh', (ctx, args, h) => {
      if (h.data()?.voHon) return 'khong_tick';
      const nv = ctx.run.nhanVat;
      // Nơi sinh chọn ở Bến (Kiếp tới), cần đã khắc "Thiên mệnh: Chọn nước": dời chỗ xuất phát trước khi tính gia thế
      if (!args?.giua && typeof args?.noiSinh === 'string' && ctx.meta?.moKhoa?.['mo_khoa.chon_nuoc'] > 0) {
        const s = ctx.world.slots.find((x) => x.dia_danh === args.noiSinh && !x.an);
        if (s && ctx.run.viTri !== s.id) {
          ctx.run.xuatPhat = s.id;
          ctx.run.viTri = s.id;
          if (!ctx.run.daKhamPha.includes(s.id)) ctx.run.daKhamPha.push(s.id);
          try {
            tt.core['world/suong'].moSuongQuanh(ctx);
          } catch {
            tt.core['world/suong'].moSuong(ctx.run, s.x, s.y, 75, 'item');
          }
          log(ctx, `Thiên mệnh định nơi sinh: ${ctx.world.info(s.id)?.ten ?? s.id}.`);
        }
      }
      // Phẩm võ hồn theo linh căn game vừa rút cho kiếp: đã tính nấc "Linh căn" khắc vào chân linh và linh căn
      // chọn bằng điểm luân hồi ở Kiếp tới. Linh căn lạ (mod khác thêm) thì rút theo bảng phẩm.
      let pham = PHAM_THEO_LC[nv.linhCan?.pham];
      if (pham === undefined) {
        pham = 0;
        const tong = PHAM_TRONG_SO.reduce((a, b) => a + b, 0);
        let x = h.random() * tong;
        while (pham < PHAM_TRONG_SO.length - 1 && (x -= PHAM_TRONG_SO[pham]) >= 0) pham++;
      }
      // Võ hồn tự thêm (ô Tự thêm võ hồn) vào chung giỏ phẩm của nó
      const them = (Array.isArray(args?.them) ? args.them : [])
        .map(lamSachThem)
        .filter((v) => v && !VO_HON.some((x) => x.ten === v.ten))
        .map((v) => ({ ...v, hop: v.hop.filter((x) => HUONG[x]) }));
      themTuNoiDung(ctx.content);
      // Giỏ rút: võ hồn có sẵn / tự thêm là chính; võ hồn sinh từ yêu thú, linh dược chiếm TL_RUT_SINH (giỏ đó rất lớn)
      const gioPham = [...VO_HON, ...them].filter((v) => v.pham === pham);
      const gioSinh = gioPham.filter((v) => v.sinh);
      const gioGoc = gioPham.filter((v) => !v.sinh);
      const dsPham = gioSinh.length && gioGoc.length ? (h.random() < TL_RUT_SINH ? gioSinh : gioGoc) : gioPham;
      // Gia thế (chỉ khi bắt đầu kiếp): kế thừa / biến dị / võ hồn bên ngoài
      let giaThe = null;
      let vhTruyen = null;
      if (!args?.giua && !args?.voHon) {
        const g = timGiaThe(ctx, h);
        const goc = g && voHonCua(g.voHon);
        if (goc) {
          const r = h.random();
          const cach = r < TL_KE_THUA ? 'ke_thua' : r < TL_KE_THUA + TL_BIEN_DI ? 'bien_di' : 'khac';
          if (cach === 'ke_thua') vhTruyen = goc;
          else if (cach === 'bien_di') vhTruyen = bienDi(goc, h);
          giaThe = { ho: g.ho, noi: g.noi, nguon: g.nguon, cach };
        }
      }
      // Đặt trước bằng điểm luân hồi (Bến Vong Xuyên → Kiếp tới → Võ hồn kiếp sau): đủ điểm thì trừ và dùng, thiếu thì bỏ qua
      const tim = (id) => voHonCua(id) ?? them.find((v) => v.id === id);
      let dat1 = null;
      let dat2 = null;
      let ghiDat = '';
      if (!args?.giua && args?.datTruoc?.v1) {
        const a = tim(args.datTruoc.v1);
        const b = args.datTruoc.v2 ? tim(args.datTruoc.v2) : null;
        const gia = giaDat(a, b);
        const co = ctx.meta?.diemLuanHoi ?? 0;
        if (a && ctx.meta && co >= gia) {
          ctx.meta.diemLuanHoi = co - gia;
          dat1 = a;
          dat2 = b && b.id !== a.id ? b : null;
          ghiDat = `Điểm luân hồi −${gia}: võ hồn định sẵn ${a.ten}${dat2 ? ` và ${dat2.ten} (song sinh)` : ''}.`;
        } else if (a) {
          ghiDat = `Không đủ điểm luân hồi để định sẵn võ hồn (cần ${gia}, có ${co}): võ hồn rút như thường.`;
        }
      }
      const vh = voHonCua(args?.voHon) ?? dat1 ?? vhTruyen ?? dsPham[Math.floor(h.random() * dsPham.length)];
      // Song sinh: định sẵn, hoặc trời sinh (hiếm). Võ hồn thứ hai khác võ hồn thứ nhất.
      let vh2 = dat2;
      if (!vh2 && !args?.giua && !dat1 && h.random() < TL_SONG_SINH) {
        const khac = [...VO_HON, ...them].filter((v) => v.id !== vh.id);
        vh2 = khac[Math.floor(h.random() * khac.length)];
      }
      let hl = Number.isInteger(args?.honLuc) ? args.honLuc : bocTrongSo(HON_LUC[vh.pham], h.random());
      if (vh2) hl = Math.max(hl, HON_LUC_SONG_SINH);
      // Mua "Hồn lực tiên thiên" ở Bến Vong Xuyên (cờ do khoi_dau đặt lúc tạo kiếp): +1, tối đa 10
      if (!args?.giua && ctx.run.flags?.dau_la_hon_luc_them) hl = Math.min(10, hl + 1);
      // Võ hồn cấp thần (Lục Dực Thiên Sứ…): tiên thiên hồn lực hai mươi cấp
      if (!Number.isInteger(args?.honLuc) && (vh.tt20 || vh2?.tt20)) hl = TIEN_THIEN_THAN;
      const d = { voHon: vh.id, honLuc: hl, vong: [], cho: [], namTran: {} };
      // Tốc độ tu luyện theo tiên thiên hồn lực và song sinh: cộng vào Tuệ túc của game (nhân sau phần nén tốc độ)
      if (nhipDL) {
        d.tueThem = tueTucDL(hl, !!vh2);
        nv.tucTue = (nv.tucTue ?? 0) + d.tueThem;
      }
      // Võ hồn tự thêm / sinh từ nội dung game: ghi cả định nghĩa vào save để luôn tra được
      if (vh.tuThem || vh.sinh) d.voHonDef = { ...vh };
      if (vh2) {
        d.voHon2 = vh2.id;
        d.vong2 = [];
        if (vh2.tuThem || vh2.sinh) d.voHonDef2 = { ...vh2 };
      }
      if (dat1) d.datTruoc = true;
      else if (ghiDat) d.datLoi = ghiDat; // định sẵn không thành: báo trong hộp thức tỉnh
      if (dat1) giaThe = null; // định sẵn thì không theo gia thế
      if (giaThe) d.giaThe = giaThe;
      if (args?.giua) {
        const co = Math.max(0, Math.min(9, nv.canhGioi - 1));
        d.vong = Array.from({ length: co }, (_, i) => ({ nam: Math.round(GIOI_HAN[i] * 0.5), tu: 'vòng có từ trước' }));
        h.setData(d);
        const thao = thaoKinhMach(ctx);
        const ban = banKhoiDau(ctx);
        d.daBanKhoiDau = true;
        h.setData(d);
        log(ctx, `Võ hồn của ngươi: ${vh.ten} (${NHOM[vh.nhom]}, ${tenPham(vh)}), tiên thiên hồn lực ${hl}.${ban.mon ? ` Bán ${ban.mon} món pháp khí, công pháp, dụng cụ được ${so(ban.tien)} linh thạch.` : ''}`);
        return 'khong_tick';
      }
      nv.tuoi = 6;
      const thao = thaoKinhMach(ctx);
      const ban = banKhoiDau(ctx);
      d.daBanKhoiDau = true;
      if (ban.mon) log(ctx, `Hồn sư khởi đầu không mang pháp khí, công pháp: bán ${ban.mon} món, được ${so(ban.tien)} linh thạch.`);
      datLinhCan(ctx, vh);
      h.setData(d);
      if (ghiDat) log(ctx, ghiDat);
      if (giaThe) log(ctx, `Sinh trong ${giaThe.ho} (${giaThe.noi}): ${CACH_TRUYEN[giaThe.cach]}.`);
      log(ctx, `Sáu tuổi, lễ thức tỉnh: võ hồn ${vh.ten} (${NHOM[vh.nhom]}, ${tenPham(vh)})${vh2 ? ` và ${vh2.ten} (${NHOM[vh2.nhom]}, ${tenPham(vh2)}) — song sinh võ hồn` : ''}, tiên thiên hồn lực ${hl}.`);
      if (hl >= 1) lenHonSi(ctx, Math.min(10, hl));
      else log(ctx, 'Hồn lực bằng không. Không thành được hồn sư, trừ khi gặp cơ duyên cải mệnh.');
      // Tiên thiên hai mươi cấp: phá thẳng lên Hồn Sư cấp 20, chưa có vòng nào (hấp thu bù vòng 1 rồi vòng 2)
      if (hl > 10 && nv.canhGioi === 1) {
        datCap(nv, 10);
        const kq = phaCuong(ctx, `Tiên thiên hồn lực hai mươi cấp: không cần hồn hoàn, hồn lực tự phá bình cảnh, bước vào Hồn Sư cấp ${Math.min(20, hl)}.`);
        if (kq === 'thanh_cong') datCap(nv, Math.min(10, hl - 10));
      }
      if (d.tueThem) log(ctx, `Tốc độ tu luyện ${d.tueThem >= 0 ? '+' : '−'}${Math.round(Math.abs(d.tueThem) * 100)}% (tiên thiên hồn lực ${hl}${vh2 ? ', song sinh võ hồn' : ''}).`);
      return 'khong_tick';
    });

    // Cơ duyên cải mệnh: hồn lực 0, chưa quá 40 tuổi, mỗi nhịp thế giới một chút may
    nhip((ctx, years, h) => {
      const d = h.data();
      const nv = ctx.run?.nhanVat;
      if (!d?.voHon || d.honLuc > 0 || !nv || nv.canhGioi > 0 || nv.tuoi > 40) return;
      if (h.random() >= 0.03 * Math.max(1, years / 5)) return;
      const hl = 1 + Math.floor(h.random() * 3);
      h.setData({ ...d, honLuc: hl, caiMenh: true });
      log(ctx, `Cơ duyên cải mệnh: một luồng linh khí lạ thông kinh mạch, võ hồn thức tỉnh lại. Tiên thiên hồn lực ${hl}.`);
      lenHonSi(ctx, hl);
    });

    // ---------- Hồn thú, hồn hoàn ----------
    hanhDong('gan_nien_han', (ctx, args, h) => {
      const tran = ctx.run.tran;
      if (!tran || tran.pvp) return 'khong_tick';
      const d = structuredClone(h.data() ?? {});
      // args.dau: đầu trận thì làm mới; giữa trận (quân tiếp viện) chỉ gắn con chưa có
      if (args?.dau || !d.namTran) d.namTran = {};
      for (const u of tran.dich ?? []) {
        if (u.loai !== 'yeu_thu' || d.namTran[u.ma]) continue;
        const nam = namThuDL(u.id, ctx.run.nam) ?? nienHan(u.canhGioi, u.tieuCanhGioi, u.muc, h.random());
        const huong = huongCuaThu(u.id, u.he);
        d.namTran[u.ma] = { nam, ten: goc(u.ten), muc: u.muc, huong, huong2: huongThu2(u.id, u.he) };
        u.ten = `${goc(u.ten)} · ${so(nam)} năm · ${HUONG[huong].ten}`;
      }
      h.setData(d);
      return 'khong_tick';
    });

    // Hồn hoàn không cất được: rơi ra sau trận, hấp thu ngay một vòng hoặc để tan. Không phải vật, không mua bán.
    /** Có chỗ hấp thu hồn hoàn không: bình cảnh mà dãy dẫn đầu chưa có vòng của bậc này, hoặc dãy song sinh đang thiếu vòng. */
    const coTheHut = (d, nv) =>
      (binhCanh(nv) && nv.canhGioi <= 9 && soVong(d) < nv.canhGioi) ||
      (d.vong?.length ?? 0) < nv.canhGioi - 1 ||
      (!!d.voHon2 && Math.min(d.vong?.length ?? 0, d.vong2?.length ?? 0) < soVong(d));
    const tanHet = (ctx, d) => {
      if (d.cho?.length) log(ctx, `Không ai hấp thu, ${d.cho.length > 1 ? `${d.cho.length} hồn hoàn` : 'hồn hoàn'} ${d.cho.map((v) => `${so(v.nam)} năm`).join(', ')} tan vào trời đất.`);
      d.cho = [];
    };

    hanhDong('roi_hoan', (ctx, args, h) => {
      const d = structuredClone(h.data() ?? {});
      if (!d.voHon) return 'khong_tick';
      delete d.tui; // bản 0.1 còn túi
      tanHet(ctx, d);
      const ds = Object.values(d.namTran ?? {});
      d.namTran = {};
      if (args?.thang) {
        if (!ds.length) {
          // Tốc chiến: không có trận để gắn niên hạn, tính theo khuôn địch
          for (const id of args.enemies ?? []) {
            const def = ctx.content.enemies.get(id);
            if (def?.loai === 'yeu_thu') ds.push({ nam: namThuDL(def.id, ctx.run.nam) ?? nienHan(def.canh_gioi ?? 0, 1, 'thuong', h.random()), ten: def.ten, muc: 'thuong', huong: huongCuaThu(def.id, def.he), huong2: huongThu2(def.id, def.he) });
          }
        }
        if (ds.length) {
          const nv = ctx.run.nhanVat;
          const ten = ds.map((v) => `${goc(v.ten)} (${mauVong(v.nam).ten}, ${so(v.nam)} năm, ${HUONG[v.huong ?? 'cuong_cong'].ten})`).join(', ');
          if (coTheHut(d, nv)) {
            d.cho = ds.map((v) => ({ nam: v.nam, tu: goc(v.ten), huong: v.huong, huong2: v.huong2 }));
            d.choNam = ctx.run.nam;
            log(ctx, `Hồn thú gục, hồn hoàn hiện ra: ${ten}. Phải hấp thu ngay, không thì tan.`);
          } else {
            const ly = nv.canhGioi < 1 ? 'chưa thành hồn sĩ' : nv.canhGioi > 9 ? 'đã đủ chín vòng' : `hồn lực chưa tới cấp ${nv.canhGioi * 10}`;
            log(ctx, `Hồn thú gục, hồn hoàn hiện ra rồi tan vì ${ly}: ${ten}.`);
          }
          // Hồn cốt: mỗi con một lần gieo, không phụ thuộc bình cảnh
          d.kho ??= [];
          for (const v of ds) {
            if (h.random() >= tiLeCot(v.nam, v.muc)) continue;
            const sau = VI_TRI_COT.filter((x) => x.id !== 'ngoai_phu');
            const vt = h.random() < TL_NGOAI_PHU ? viTriCot('ngoai_phu') : sau[Math.floor(h.random() * sau.length)];
            const tu = goc(v.ten);
            d.kho.push({ vi: vt.id, nam: v.nam, tu, huong: v.huong, huong2: v.huong2 });
            log(ctx, `Trong xác ${tu} còn lại một khối hồn cốt: ${vt.ten} ${so(v.nam)} năm.`);
          }
          if (d.kho.length > KHO_COT_TOI_DA) {
            d.kho.sort((a, b) => b.nam - a.nam);
            d.kho.length = KHO_COT_TOI_DA;
          }
        }
      }
      h.setData(d);
      return 'khong_tick';
    });

    // ---------- Hồn kỹ trong trận ----------
    /** Uy lực gốc: chiêu mạnh nhất đang có trong trận, không có thì pháp lực. */
    const uyGoc = (ta) => Math.max(1, ta.spellPower ?? 0, ...(ta.chieu ?? []).map((c) => (Number.isFinite(c.uyLuc) ? c.uyLuc : 0)));
    const tranThuan = (u) => {
      const phu = u.thuanPhu ?? 0;
      return Math.max(0, Math.round(u.khiHuyetToiDa * tt.core['balance/combat'].SHIELD_CAP_RATIO) - phu);
    };
    const songDich = (tran) => tran.dich.filter((u) => u.khiHuyet > 0 && !u.nga);
    // xuyen: bỏ qua hộ thuẫn (mẫn công)
    const danh = (u, dmg, xuyen = false) => {
      let con = Math.max(1, Math.round(dmg));
      const thuan = xuyen ? 0 : Math.min(u.hoThuan ?? 0, con);
      if (thuan > 0) {
        u.hoThuan -= thuan;
        con -= thuan;
      }
      const mat = Math.min(u.khiHuyet, con);
      u.khiHuyet -= mat;
      return thuan + mat;
    };
    const hoi = (u, n) => {
      const them = Math.min(Math.round(n), Math.max(0, u.khiHuyetToiDa - u.khiHuyet));
      u.khiHuyet += them;
      return them;
    };
    const thuan = (u, n, luot) => {
      const them = Math.min(Math.round(n), Math.max(0, tranThuan(u) - (u.hoThuan ?? 0)));
      if (them > 0) {
        u.hoThuan = (u.hoThuan ?? 0) + them;
        u.shieldTurns = Math.max(u.shieldTurns ?? 0, luot);
      }
      return them;
    };

    // Tăng lực: tran.dlTang = { ta: {heSo, den}, doi: {heSo, den} }; 'ta' chỉ người chơi, 'doi' cả phe ta
    const tangCua = (tran, ai) => {
      const t = tran?.dlTang;
      if (!t) return 0;
      const con = (x) => (x && x.den >= tran.hiep ? x.heSo : 0);
      return ai === 'ta' ? Math.max(con(t.ta), con(t.doi)) : con(t.doi);
    };
    const datTang = (tran, ai, x) => {
      tran.dlTang ??= {};
      const cu = tran.dlTang[ai] && tran.dlTang[ai].den >= tran.hiep ? tran.dlTang[ai].heSo : 0;
      tran.dlTang[ai] = { heSo: Math.max(cu, x), den: tran.hiep + HIEP_TANG - 1 };
      return `sát thương ${ai === 'ta' ? 'của ngươi' : 'cả phe ta'} +${Math.round(tran.dlTang[ai].heSo * 100)}% tới hết hiệp ${tran.dlTang[ai].den}`;
    };
    /** Trói u mất `luot` lượt với tỉ lệ `tiLe`; cao hơn cảnh giới người chơi, thú đầu đàn, đang miễn thì khó / không trói được. */
    const troi = (ctx, tran, u, tiLe, luot, h) => {
      if ((u.controlImmunity ?? 0) > 0 || tran.hiep <= (u.mienDen ?? -1)) return `${u.ten} đang miễn khống chế`;
      const chenh = Math.max(0, (u.canhGioi ?? 0) - ctx.run.nhanVat.canhGioi);
      const p = Math.max(0.05, Math.min(0.95, tiLe - 0.25 * chenh - (u.muc === 'boss' ? 0.2 : 0)));
      if (h.random() >= p) return `${u.ten} giãy thoát (tỉ lệ trói ${Math.round(p * 100)}%)`;
      u.khongChe = 'mat_luot';
      u.matLuotThem = Math.max(u.matLuotThem ?? 0, luot - 1);
      return `${u.ten} bị trói, mất ${luot} lượt`;
    };

    hanhDong('hon_ky', (ctx, args, h) => {
      const tran = ctx.run.tran;
      const d = h.data();
      if (!tran || tran.ketThuc || tran.pvp) throw loi('Không ở trong trận.');
      if (tran.luot !== 'ta') throw loi('Chưa tới lượt ngươi.');
      // args.id (mục của dsKy); bản cũ gửi args.k = chỉ số vòng
      const id = typeof args?.id === 'string' ? args.id : `v${args?.k | 0}`;
      const mucKy = dsKy(d).find((x) => x.id === id);
      if (!mucKy) throw loi('Không có hồn kỹ này.');
      const { ky } = mucKy;
      const v = { nam: mucKy.nam };
      const st = (tran.dlHonKy ??= { hiep: -1, sanSang: {} });
      if (st.hiep === tran.hiep) throw loi('Mỗi hiệp chỉ phát được một hồn kỹ.');
      if ((st.sanSang[id] ?? 0) > tran.hiep) throw loi(`${ky.ten} còn hồi ${st.sanSang[id] - tran.hiep} hiệp.`);
      const ta = tran.ta;
      const phi = Math.round(ta.linhLucToiDa * ky.phiTi);
      if (ta.linhLuc < phi) throw loi(`Không đủ hồn lực (cần ${phi}).`);
      ta.linhLuc -= phi;
      st.hiep = tran.hiep;
      st.sanSang[id] = tran.hiep + ky.hoi;

      const T = tt.core['combat/tran'];
      const s = SO_KY[ky.huong];
      const x = ky.he;
      const uy = uyGoc(ta) * x * (1 + tangCua(tran, 'ta')); // hồn kỹ không qua móc damage nên tự nhân tăng lực
      const phan = [];
      let coDanh = false;
      const doi = [ta, ...(tran.dongMinh ?? [])].filter((u) => u && u.khiHuyet > 0 && !u.nga);
      const tenU = (u) => (u === ta ? 'ngươi' : u.ten);
      const ds = songDich(tran);
      const muc = ds.find((u) => u.ma === tran.mucTieu) ?? ds[0];
      switch (ky.huong) {
        case 'cuong_cong':
          if (muc) phan.push(`${muc.ten} mất ${danh(muc, uy * s.dmg)}`);
          break;
        case 'man_cong': {
          const trung = {};
          for (let n = 0; n < s.don; n++) {
            const con = songDich(tran);
            if (!con.length) break;
            const u = con[Math.floor(h.random() * con.length)];
            trung[u.ten] = (trung[u.ten] ?? 0) + danh(u, uy * s.dmg, true);
          }
          for (const [ten, n] of Object.entries(trung)) phan.push(`${ten} mất ${n}`);
          break;
        }
        case 'khong_che':
          if (muc) {
            phan.push(`${muc.ten} mất ${danh(muc, uy * s.dmg)}`);
            if (muc.khiHuyet > 0) phan.push(troi(ctx, tran, muc, s.troi * x, x >= 1.75 ? 2 : 1, h));
          }
          break;
        case 'doc': {
          tran.dlDoc ??= {};
          tran.dlDocHiep = tran.hiep;
          for (const u of ds) {
            phan.push(`${u.ten} trúng độc, mất ${danh(u, uy * s.dmg)}`);
            tran.dlDoc[u.ma] = { dmg: Math.round(uy * s.dmg), den: tran.hiep + HIEP_TANG };
          }
          break;
        }
        case 'phong_ngu':
          for (const u of doi) phan.push(`${tenU(u)} thuẫn +${thuan(u, u.khiHuyetToiDa * (u === ta ? s.thuan : s.thuanDoi) * x, HIEP_TANG)}`);
          break;
        case 'tu_cuong':
          phan.push(datTang(tran, 'ta', s.tang * x), `ngươi hồi ${hoi(ta, ta.khiHuyetToiDa * s.hoi * x)}`);
          break;
        case 'phu_tro': {
          phan.push(datTang(tran, 'doi', s.tang * x));
          const hl = Math.min(Math.round(ta.linhLucToiDa * s.hl * x), Math.max(0, ta.linhLucToiDa - ta.linhLuc));
          ta.linhLuc += hl;
          phan.push(`hồn lực +${hl}`);
          break;
        }
        default:
          for (const u of doi) phan.push(`${tenU(u)} hồi ${hoi(u, u.khiHuyetToiDa * s.hoi * x)}`);
      }
      if (ky.chanThan) phan.push(`chân thân hộ thể +${thuan(ta, ta.khiHuyetToiDa * 0.15, HIEP_TANG)}`);
      coDanh = ['cuong_cong', 'man_cong', 'khong_che', 'doc'].includes(ky.huong) && ds.length > 0;
      T.ghi(tran, `${mucKy.nhan} · ${ky.ten} [${HUONG[ky.huong].ten}] (${id.startsWith('c_') ? 'hồn cốt' : `vòng ${mauVong(v.nam).ten}`} ${so(v.nam)} năm, hồn lực −${phi}): ${phan.join('; ') || 'không trúng ai'}.`);
      if (coDanh) T.kiemTraKetThuc(tran);
      return 'khong_tick';
    });

    // Độc của hồn kỹ: mỗi hiệp mới trừ khí huyết địch đang trúng độc (gọi từ ready khi hiệp đổi)
    hanhDong('doc_tick', (ctx) => {
      const tran = ctx.run.tran;
      if (!tran || tran.ketThuc || !tran.dlDoc || tran.dlDocHiep === tran.hiep) return 'khong_tick';
      tran.dlDocHiep = tran.hiep;
      const phan = [];
      for (const [ma, p] of Object.entries(tran.dlDoc)) {
        const u = tran.dich.find((x) => x.ma === ma);
        if (!u || u.khiHuyet <= 0 || u.nga || p.den < tran.hiep) {
          delete tran.dlDoc[ma];
          continue;
        }
        phan.push(`${u.ten} mất ${danh(u, p.dmg)}`);
      }
      if (phan.length) {
        const T = tt.core['combat/tran'];
        T.ghi(tran, `Độc phát tác: ${phan.join('; ')}.`);
        T.kiemTraKetThuc(tran);
      }
      return 'khong_tick';
    });


    // Dung hợp hồn cốt thứ i trong kho vào vị trí của nó; vị trí đã có thì khối cũ vỡ.
    hanhDong('dung_cot', (ctx, args, h) => {
      const d = structuredClone(h.data() ?? {});
      const c = d.kho?.[args?.i];
      if (!c) throw loi('Không còn khối hồn cốt này.');
      if (ctx.run.nhanVat.canhGioi < 1) throw loi('Chưa thành hồn sĩ, thân thể không chịu nổi hồn cốt.');
      d.kho.splice(args.i, 1);
      d.thanCot ??= {};
      const cu = d.thanCot[c.vi];
      d.thanCot[c.vi] = { nam: c.nam, tu: c.tu, huong: c.huong, huong2: c.huong2 };
      h.setData(d);
      const vt = viTriCot(c.vi);
      log(ctx, `Dung hợp ${vt.ten} ${so(c.nam)} năm${cu ? `, khối cũ ${so(cu.nam)} năm vỡ nát` : ''}. ${vt.cong} +${phanTramCot(c.nam).toFixed(1)}%.`);
      return 'khong_tick';
    });
    hanhDong('bo_cot', (ctx, args, h) => {
      const d = structuredClone(h.data() ?? {});
      const c = d.kho?.[args?.i];
      if (!c) return 'khong_tick';
      d.kho.splice(args.i, 1);
      h.setData(d);
      log(ctx, `Bỏ ${viTriCot(c.vi).ten} ${so(c.nam)} năm.`);
      return 'khong_tick';
    });
    // Hồn kỹ tăng lực (võ hồn thức ăn): đòn của người chơi và đồng minh phe ta mạnh thêm tới hết hiệp đã ghi
    moc('damage', ({ attacker, value }) => {
      const tran = runNay()?.tran;
      if (!tran?.dlTang || !attacker) return value;
      const ai = attacker.ma === 'ta' ? 'ta' : (tran.dongMinh ?? []).some((u) => u.ma === attacker.ma) ? 'doi' : null;
      const x = ai ? tangCua(tran, ai) : 0;
      return x > 0 ? value * (1 + x) : value;
    });

    // Hồn cốt đã dung hợp cộng vào bảng chỉ số trận
    // Hồn sư chiến đấu bằng võ hồn + hồn kỹ, không có kinh mạch: bỏ mọi chiêu và bị động từ lưới kinh mạch
    // (công pháp, pháp khí đặt lên lưới không còn tác dụng). Chỉ áp cho người chơi của kiếp Đấu La.
    moc('meridians', ({ owner, value }) => {
      if (owner !== 'player' || !runNay()?.modData?.[MOD_ID]?.voHon) return value;
      const biDong = Object.fromEntries(Object.entries(value.biDong ?? {}).map(([k, x]) => [k, typeof x === 'number' ? 0 : x]));
      return { ...value, biDong, chieu: [] };
    });

    moc('playerSheet', ({ value }) => {
      const run = runNay();
      const d = run?.modData?.[MOD_ID];
      if (!d?.voHon) return value;
      const v = { ...value };
      const nhan = (k, x) => {
        if (x > 0 && Number.isFinite(v[k])) v[k] = v[k] * (1 + x);
      };
      // Hồn lực (linh lực trận) theo cấp và các vòng; pháp lực, khí huyết tăng theo vòng (niên hạn càng cao càng nhiều)
      const vong = [...(d.vong ?? []), ...(d.vong2 ?? [])];
      const cap = capCua(run.nhanVat);
      const tongVong = vong.reduce((a, x) => a + heNienHan(x.nam), 0);
      const pham = vhCua(d)?.pham ?? 0;
      const honLuc = Math.round((20 + cap * 3 + tongVong * 12) * (1 + 0.1 * pham));
      v.spiritMax = Math.max(v.spiritMax ?? 0, honLuc);
      v.spiritPerTurn = Math.max(v.spiritPerTurn ?? 0, Math.round(honLuc * 0.2 * 10) / 10);
      nhan('spellPower', tongVong * 0.12 + 0.05 * pham);
      nhan('maxHp', tongVong * 0.06);
      const tc = d.thanCot;
      if (!tc) return v;
      const p = (id) => (tc[id] ? phanTramCot(tc[id].nam) / 100 : 0);
      nhan('sense', p('dau'));
      nhan('spiritMax', p('dau'));
      nhan('maxHp', p('than') * 1.5);
      nhan('spellPower', p('tay_trai') + p('tay_phai'));
      nhan('speed', (p('chan_trai') + p('chan_phai') + p('ngoai_phu')) / 2);
      nhan('spellPower', p('ngoai_phu'));
      return v;
    });

    // Sát Lục Chi Đô đã biết từ đầu kiếp (xem SAT_LUC)
    hanhDong('biet_sat_luc', (ctx) => {
      const s = ctx.world.slots.find((x) => x.dia_danh === SAT_LUC);
      if (s && !ctx.run.daKhamPha.includes(s.id)) ctx.run.daKhamPha.push(s.id);
      return 'khong_tick';
    });

    hanhDong('tan_hoan', (ctx, args, h) => {
      const d = structuredClone(h.data() ?? {});
      if (!d.cho?.length) return 'khong_tick';
      tanHet(ctx, d);
      h.setData(d);
      return 'khong_tick';
    });

    // Vòng của bậc này đã có sẵn (hồn hoàn thần tứ gắn trước): tới bình cảnh thì tự lên bậc, không cần hấp thu
    hanhDong('len_bac', (ctx, args, h) => {
      const d = h.data();
      const nv = ctx.run.nhanVat;
      const cg = nv.canhGioi;
      if (!d?.voHon || cg < 1 || cg > 9 || !binhCanh(nv) || soVong(d) < cg) return 'khong_tick';
      const v = ((d.vong?.length ?? 0) >= cg ? d.vong : d.vong2)[cg - 1];
      const kq = phaCuong(ctx, `Vòng hồn hoàn thứ ${cg} vốn đã ở trên thân, hồn lực phá bình cảnh, bước vào ${TEN_BAC[cg + 1]} cấp ${cg * 10 + 1}.`);
      if (kq === 'thanh_cong') nangPham(ctx, cg + 1, v.thanTu ? 'hoan_my' : tiLeHapThu(v.nam, cg).pham, ctx.rngFor(`${MOD_ID}:pham:${cg + 1}`));
      return 'khong_tick';
    });

    // Quà thần tứ (mod Quà tân thủ Đấu La gọi qua_than_tu): chỉ trao quyền nhận, ghi vào d.quaCho. Người chơi chọn loại
    // hồn thú (quyết định hai hướng hồn kỹ như hồn thú thật) và, với hồn cốt, vị trí; rồi nhan_qua gắn vào:
    // hồn hoàn vào ô thứ nhất (không qua giới hạn niên hạn, không thể hỏng), hồn cốt dung hợp vào vị trí đã chọn.
    hanhDong('qua_than_tu', (ctx, args, h) => {
      const d = structuredClone(h.data() ?? {});
      if (!d.voHon) throw loi('Chưa thức tỉnh võ hồn, chưa nhận được quà.');
      const loai = args?.loai === 'cot' ? 'cot' : args?.loai === 'hoan' ? 'hoan' : null;
      d.qua ??= {};
      if (!loai || d.qua[loai]) return 'khong_tick';
      d.qua[loai] = true;
      const nam = Math.max(10, Math.round(Number(args?.nam) || NIEN_HAN_HAI_KY));
      if (loai === 'hoan' && (d.vong?.length ?? 0) > 0) {
        h.setData(d);
        log(ctx, 'Quà thần tứ: ô hồn hoàn thứ nhất đã có vòng, hồn hoàn thần tứ không gắn được.');
        return 'khong_tick';
      }
      (d.quaCho ??= {})[loai] = { nam };
      h.setData(d);
      const tui = ctx.run.nhanVat.tuiDo;
      tui[VAT_QUA[loai]] = (tui[VAT_QUA[loai]] ?? 0) + 1;
      log(ctx, `Quà thần tứ: ${loai === 'hoan' ? 'Hồn hoàn' : 'Hồn cốt'} thần tứ ${so(nam)} năm vào túi. Dùng nó để chọn loại hồn thú.`);
      return 'khong_tick';
    });

    const layVat = (ctx, id) => {
      const tui = ctx.run.nhanVat.tuiDo;
      if ((tui[id] ?? 0) > 1) tui[id] -= 1;
      else delete tui[id];
    };
    // Quà còn chờ mà vật đã mất khỏi túi (bán, vứt…): trả lại vật
    hanhDong('tra_qua', (ctx, args, h) => {
      const loai = args?.loai === 'cot' ? 'cot' : 'hoan';
      const tui = ctx.run.nhanVat.tuiDo;
      if (h.data()?.quaCho?.[loai] && !(tui[VAT_QUA[loai]] > 0)) tui[VAT_QUA[loai]] = 1;
      return 'khong_tick';
    });

    // Hồn hoàn thần tứ gắn từ bản 0.9.0 (chưa chọn hồn thú, chưa có hướng phụ): trao vật để chọn lại hồn thú cho vòng 1
    hanhDong('doi_qua_cu', (ctx, args, h) => {
      const d = structuredClone(h.data() ?? {});
      const v = d.vong?.[0];
      if (!v?.thanTu || v.huong2 || d.quaCho?.hoan) return 'khong_tick';
      (d.quaCho ??= {}).hoan = { nam: v.nam, doi: true };
      h.setData(d);
      const tui = ctx.run.nhanVat.tuiDo;
      tui[VAT_QUA.hoan] = (tui[VAT_QUA.hoan] ?? 0) + 1;
      log(ctx, `Hồn hoàn thần tứ ở ô thứ nhất chưa chọn hồn thú: Hồn hoàn thần tứ vào túi, dùng để chọn loài (đổi hướng hồn kỹ, giữ ${so(v.nam)} năm).`);
      return 'khong_tick';
    });

    hanhDong('nhan_qua', (ctx, args, h) => {
      const d = structuredClone(h.data() ?? {});
      const loai = args?.loai === 'cot' ? 'cot' : 'hoan';
      const cho = d.quaCho?.[loai];
      if (!cho) throw loi('Không còn quà thần tứ này.');
      const thu = loaiThanTu(ctx.content, args?.thu);
      if (!thu) throw loi('Chưa chọn loại hồn thú.');
      const huong = thu.h1;
      const huong2 = thu.h2;
      const tu = `Thần tứ · ${thu.ten}`;
      if (loai === 'hoan') {
        d.vong ??= [];
        if (cho.doi) {
          // Vòng thần tứ gắn từ bản cũ (chưa chọn hồn thú): giữ niên hạn, đổi hướng theo loài vừa chọn
          if (!d.vong[0]?.thanTu) throw loi('Ô thứ nhất không còn hồn hoàn thần tứ.');
          d.vong[0] = { ...d.vong[0], tu, huong, huong2 };
        } else {
          if (d.vong.length) throw loi('Ô hồn hoàn thứ nhất đã có vòng.');
          d.vong.push({ nam: cho.nam, tu, huong, huong2, thanTu: true });
        }
        delete d.quaCho.hoan;
        layVat(ctx, VAT_QUA.hoan);
        h.setData(d);
        const ky = dsKy(d).filter((x) => x.id === 'v0' || x.id === 'v0b');
        log(ctx, `Hồn hoàn thần tứ ${so(cho.nam)} năm (${thu.ten}) gắn vào ô thứ nhất. Lĩnh ngộ ${ky.map((x) => `${x.ky.ten} [${HUONG[x.ky.huong].ten}]`).join(' và ')}.`);
        return 'khong_tick';
      }
      d.thanCot ??= {};
      const vi = VI_TRI_COT.some((x) => x.id === args?.vi) ? args.vi : null;
      if (!vi) throw loi('Chưa chọn vị trí hồn cốt.');
      if (d.thanCot[vi]) throw loi(`${viTriCot(vi).ten} đã có hồn cốt.`);
      d.thanCot[vi] = { nam: cho.nam, tu, huong, huong2 };
      delete d.quaCho.cot;
      layVat(ctx, VAT_QUA.cot);
      h.setData(d);
      const ky = dsKy(d).filter((x) => x.id === `c_${vi}` || x.id === `c_${vi}b`);
      log(ctx, `${viTriCot(vi).ten} thần tứ ${so(cho.nam)} năm (${thu.ten}) dung hợp vào thân. ${viTriCot(vi).cong} +${phanTramCot(cho.nam).toFixed(1)}%. Lĩnh ngộ ${ky.map((x) => `${x.ky.ten} [${HUONG[x.ky.huong].ten}]`).join(' và ')}.`);
      return 'khong_tick';
    });


    // Hấp thu hồn hoàn vào dãy vòng args.cot (1 = võ hồn thứ nhất, 2 = võ hồn song sinh).
    // Dãy dẫn đầu (hay hai dãy ngang nhau): chỉ ở bình cảnh, vòng này đưa lên bậc. Dãy đang thiếu vòng (song sinh):
    // hấp thu bù lúc nào có hồn hoàn, không lên bậc. Giới hạn niên hạn theo số thứ tự vòng của dãy đó.
    hanhDong('hap_thu', (ctx, args, h) => {
      const d = structuredClone(h.data() ?? {});
      const nv = ctx.run.nhanVat;
      if (!d.voHon) throw loi('Chưa thức tỉnh võ hồn.');
      const cg = nv.canhGioi;
      if (cg < 1) throw loi('Chưa thành hồn sĩ, không chứa được hồn hoàn.');
      const cot = args?.cot === 2 && d.voHon2 ? 2 : 1;
      const day = cot === 2 ? (d.vong2 ??= []) : (d.vong ??= []);
      const N = soVong(d);
      const k = day.length + 1; // vòng thứ k của dãy này
      if (k > 9) throw loi('Võ hồn này đã đủ chín vòng.');
      // Thiếu vòng so với bậc đang đứng (tiên thiên hai mươi cấp): vòng bù, không lên bậc
      const thieuVong = cot === 1 && day.length < cg - 1;
      const lenBac = day.length >= N && !thieuVong;
      if (lenBac) {
        if (cg > 9) throw loi('Đã đủ chín vòng hồn hoàn.');
        if (N >= cg) throw loi(`Vòng thứ ${cg} đã có sẵn trên thân.`);
        if (!binhCanh(nv)) throw loi(`Chưa tới cấp ${cg * 10}: hồn lực chưa đủ để hấp thu hồn hoàn.`);
      }
      const v = d.cho?.[args?.i];
      if (!v) throw loi('Hồn hoàn này đã tan.');
      const t = tiLeHapThu(v.nam, k);
      if (t.thanh <= 0) throw loi(`Hồn hoàn ${so(v.nam)} năm vượt quá xa sức chịu của vòng thứ ${k}, hấp thu là chắc chắn bạo thể.`);
      d.cho.splice(args.i, 1);
      tanHet(ctx, d); // mỗi lần chỉ hấp thu một vòng, số còn lại tan
      const mau = mauVong(v.nam).ten;
      const vhX = cot === 2 ? vhCua2(d) : vhCua(d);
      const tenVH = d.voHon2 ? ` vào ${vhX?.ten ?? 'võ hồn'}` : '';
      if (h.random() < t.thanh) {
        day.push({ nam: v.nam, tu: v.tu, huong: v.huong, huong2: v.huong2 });
        h.setData(d);
        if (lenBac) {
          const kq = phaCuong(ctx, `Hồn hoàn ${mau} ${so(v.nam)} năm hòa${tenVH}, bước vào ${TEN_BAC[cg + 1]} cấp ${cg * 10 + 1}.`);
          if (kq !== 'thanh_cong') return 'khong_tick';
          nangPham(ctx, cg + 1, t.pham, ctx.rngFor(`${MOD_ID}:pham:${cg + 1}`));
        }
        log(ctx, `Vòng hồn hoàn thứ ${k}${tenVH} (${mau}, ${so(v.nam)} năm) hiện quanh thân. Độ hợp: ${TEN_PHAM_DP[t.pham]}.${lenBac ? '' : thieuVong ? ' Vòng bù cho đủ bậc đang đứng, không lên bậc.' : ' Vòng bù cho võ hồn song sinh, không lên bậc.'}`);
        const ky = kyCua(vhX, day, k - 1);
        log(ctx, `Lĩnh ngộ đệ ${k} hồn kỹ${tenVH}: ${ky.ten} (${HUONG[ky.huong].ten}${ky.hop ? ', hợp võ hồn' : ''}). ${moTaKy(ky)}`);
        return 'khong_tick';
      }
      h.setData(d);
      if (t.chet > 0 && h.random() < t.chet) {
        log(ctx, `Hồn hoàn ${so(v.nam)} năm vượt sức chịu, năng lượng nổ tung trong kinh mạch.`);
        tt.core['kernel/time'].endRun(ctx, 'dot_pha');
        return 'khong_tick';
      }
      nv.thuongThe = Math.min(3, (nv.thuongThe ?? 0) + 1);
      if (lenBac) nv.tuVi = Math.floor(nv.tuVi * 0.8);
      log(ctx, `Hấp thu thất bại: hồn hoàn ${mau} ${so(v.nam)} năm tan mất, kinh mạch bị thương${lenBac ? ', hồn lực tụt khỏi bình cảnh' : ''}.`);
      return 'khong_tick';
    });

    // ---------- Khóa đột phá thường ----------
    const lyDoChan = (run) => {
      const d = run?.modData?.[MOD_ID];
      const nv = run?.nhanVat;
      if (!nv || !d?.voHon) return 'Chưa thức tỉnh võ hồn.';
      const cg = nv.canhGioi;
      if (cg === 0) return d.honLuc > 0 ? 'Chưa thức tỉnh xong.' : 'Tiên thiên hồn lực 0: không tu được hồn lực, chỉ cơ duyên mới cải mệnh.';
      if (cg <= 9) {
        const cap = capCua(nv);
        const coVong = d.vong?.length ?? 0;
        if (coVong < cg - 1) return `Cấp ${cap}: tiên thiên hồn lực vượt bậc, còn thiếu hồn hoàn thứ ${coVong + 1}; hấp thu bù cho đủ ${cg - 1} vòng trước.`;
        if (soVong(d) >= cg) return `Cấp ${cap}: vòng thứ ${cg} đã có sẵn, tu tới cấp ${cg * 10} là tự lên bậc.`;
        return cap < cg * 10
          ? `Cấp ${cap}: tu tới cấp ${cg * 10} rồi hấp thu hồn hoàn thứ ${cg} để lên bậc.`
          : `Cấp ${cg * 10}, bình cảnh: hấp thu hồn hoàn thứ ${cg} (khung Đấu La) để lên cấp ${cg * 10 + 1}.`;
      }
      if (cg === 10) return 'Phong Hào Đấu La: lên Thần phải qua Thần khảo (bản này chưa có).';
      return 'Thần vị đã định, không đổi được bậc Thần.';
    };
    moc('placeActivities', ({ value }) => {
      const ly = lyDoChan(runNay());
      return ly ? value.map((a) => (a.id === 'ev.dot_pha' ? { ...a, lockedReason: ly } : a)) : value;
    });

    // ---------- Bảng nhân vật ----------
    moc('characterStats', ({ value }) => {
      const run = runNay();
      const d = run?.modData?.[MOD_ID];
      if (!run || !d?.voHon) return value;
      const vh = vhCua(d);
      const vong = d.vong ?? [];
      return [
        ...value,
        { key: 'dl_vo_hon', label: 'Võ hồn', value: `${vh ? `${vh.ten} · ${tenPham(vh)}` : d.voHon}${vhCua2(d) ? ` + ${vhCua2(d).ten} (song sinh)` : ''}` },
        { key: 'dl_cap', label: 'Hồn lực', value: `${tenCap(run.nhanVat)} (tiên thiên ${d.honLuc})` },
        { key: 'dl_vong', label: 'Hồn hoàn', value: vong.length ? vong.map((v) => mauVong(v.nam).ten).join(' · ') : 'chưa có' },
      ];
    });

    // Dùng chung cho ready
    DL = { lyDoChan, capCua, tenCap, binhCanh };
  },

  ready(tt, mod) {
    if (mod.options.ban_do !== false) {
      // Lớp vẽ bản đồ có thể dựng sau ready: áp ngay, rồi áp lại vài lần đầu (rẻ: chỉ đổi khi còn tên cũ)
      const ap = () => {
        try {
          apBanDoDauLa(tt);
        } catch (e) {
          mod.log('không đổi được tên bản đồ', e?.message ?? e);
        }
      };
      // Ghi Sát Lục Chi Đô là đã biết cho kiếp đang chơi (chỉ gọi khi chưa có, rảnh tay: không trong trận / sự kiện)
      const bietSatLuc = () => {
        const run = tt.state().run;
        const s = tt.game.env?.world?.slots?.find?.((x) => x.dia_danh === SAT_LUC);
        if (!run || run.ketThuc || run.tran || run.active || !s || run.daKhamPha?.includes(s.id)) return;
        try {
          tt.game.modAction(MOD_ID, 'biet_sat_luc', {});
        } catch (e) {
          mod.log('không ghi được Sát Lục Chi Đô', e?.message ?? e);
        }
      };
      ap();
      for (const ms of [500, 2000, 5000]) setTimeout(ap, ms);
      setTimeout(bietSatLuc, 0);
      tt.on('runStart', () => setTimeout(() => { ap(); bietSatLuc(); }, 0));
      tt.on('encounterEnd', () => setTimeout(bietSatLuc, 0));
    }
    const game = tt.game;
    themTuNoiDung(tt.content); // mọi yêu thú, linh dược thành võ hồn trước khi giao diện tra võ hồn
    const { lyDoChan, capCua, tenCap, binhCanh } = DL;
    const kit = mod.ui.kit;
    let dangVe = null; // khung Đấu La đang mở
    const duLieu = () => tt.state().run?.modData?.[MOD_ID];
    // Võ hồn tự thêm: lưu ở trình duyệt, áp cho lễ thức tỉnh của kiếp mới
    const KHOA_THEM = `mod:${MOD_ID}:vo_hon_them`;
    const docThem = () => {
      try {
        const ds = JSON.parse(localStorage.getItem(KHOA_THEM) || '[]');
        return Array.isArray(ds) ? ds.map(lamSachThem).filter(Boolean) : [];
      } catch {
        return [];
      }
    };
    const ghiThem = (ds) => {
      try {
        localStorage.setItem(KHOA_THEM, JSON.stringify(ds));
        return true;
      } catch {
        return false;
      }
    };
    const ranh = (run) => run && !run.ketThuc && !run.tran && !run.active && !run.thongBao;
    // Game tắt mod khi mod lỗi: mọi hành động sau đó bị từ chối kèm hộp báo. Mod không được tự gọi tiếp
    // (trước đây theo dõi state gọi lại mãi, hộp báo bật liên tục, kẹt cả game).
    let modTat = false;
    const chay = (ten, args) => {
      if (modTat) return false;
      try {
        game.modAction(MOD_ID, ten, args);
        return true;
      } catch (e) {
        const msg = String(e?.message ?? e);
        if (/tạm tắt vì lỗi/.test(msg)) {
          modTat = true;
          mod.log(`mod đã bị tắt, ngừng mọi lệnh tự động (gặp ở hành động ${ten})`);
          tt.ui.toast('Mod Đấu La bị game tắt vì lỗi. Tải lại trang để bật lại; xem dòng lỗi ở Cấu hình → Mods → Đấu La.');
        } else if (e?.name === 'LoiNguoiChoi' || e instanceof tt.core['kernel/context'].LoiNguoiChoi) tt.ui.toast(msg);
        else mod.log(`lỗi hành động ${ten}: ${msg}`, e?.stack ?? '');
        return false;
      }
    };

    // ---------- Bọc lệnh game ----------
    if (!game.__dauLaBoc) {
      const gocNewRun = game.newRun;
      game.newRun = function (...a) {
        const kq = gocNewRun.apply(this, a);
        if (!duLieu()?.voHon && chay('thuc_tinh', { them: docThem(), datTruoc: docDat() ?? undefined, noiSinh: docNoi() ?? undefined })) {
          if (duLieu()?.datTruoc) ghiDat(null);
          setTimeout(hienThucTinh, 0);
          if (docNoi()) setTimeout(bayVeNha, 50);
        }
        return kq;
      };
      const gocChuanBi = game.chuanBiDotPha;
      game.chuanBiDotPha = function (...a) {
        const kq = gocChuanBi.apply(this, a);
        const ly = lyDoChan(tt.state().run);
        return kq && ly ? { ...kq, chan: ly } : kq;
      };
      const gocDotPha = game.dotPha;
      game.dotPha = function (...a) {
        const ly = lyDoChan(tt.state().run);
        if (ly) {
          tt.ui.toast(ly);
          return;
        }
        return gocDotPha.apply(this, a);
      };
      game.__dauLaBoc = true;
    }

    // ---------- Dùng vật quà thần tứ trong túi: mở hộp chọn hồn thú ----------
    tt.on('itemUsed', (e) => {
      const loai = e.id === VAT_QUA.hoan ? 'hoan' : e.id === VAT_QUA.cot ? 'cot' : null;
      if (loai && !modTat) setTimeout(() => hienChonQua(loai), 0);
    });

    // ---------- Đồ hồn sư không dùng nhận về sau: đổi ra linh thạch khi rảnh ----------
    const choDoi = new Set();
    tt.on('itemGained', (e) => {
      if (!duLieu()?.voHon || modTat) return;
      const it = game.env?.content?.items?.get(e.id);
      if (it && laDoKhongDung(it)) choDoi.add(e.id);
    });
    tt.subscribe(() => {
      if (!choDoi.size || modTat || !ranh(tt.state().run)) return;
      const ids = [...choDoi];
      choDoi.clear();
      setTimeout(() => chay('doi_do', { ids }), 0);
    });

    // ---------- Luyện chế: luyện đan giữ nguyên; luyện khí chỉ ra hồn đạo khí; không chế phù, khắc trận ----------
    if (!game.__dauLaLuyen && typeof game.dotLo === 'function') {
      const gocDotLo = game.dotLo;
      game.dotLo = function (t, ...a) {
        const ly = duLieu()?.voHon && !modTat ? lyDoLuyen(game.env?.content, t?.dp) : '';
        if (ly) {
          tt.ui.toast(ly);
          return;
        }
        return gocDotLo.call(this, t, ...a);
      };
      game.__dauLaLuyen = true;
    }

    // ---------- Trận: gắn niên hạn, rơi hồn hoàn ----------
    tt.on('combatStart', () => {
      const run = tt.state().run;
      if (run?.tran && duLieu()?.voHon) chay('gan_nien_han', { dau: true });
    });
    // Độc hồn kỹ: sang hiệp mới thì phát tác (một lần mỗi hiệp)
    const thuDoc = () => {
      if (modTat) return;
      const tran = tt.state().run?.tran;
      if (tran && !tran.ketThuc && tran.dlDoc && Object.keys(tran.dlDoc).length && tran.dlDocHiep !== tran.hiep) {
        setTimeout(() => chay('doc_tick', {}), 0);
      }
    };
    tt.on('afterSkill', thuDoc);
    tt.subscribe(thuDoc);

    // Hồn thú tiếp viện vào giữa trận: gắn niên hạn cho con chưa có
    tt.on('afterSkill', () => {
      const run = tt.state().run;
      const nt = duLieu()?.namTran ?? {};
      if (run?.tran && !run.tran.ketThuc && run.tran.dich?.some((u) => u.loai === 'yeu_thu' && !nt[u.ma])) {
        setTimeout(() => chay('gan_nien_han', {}), 0);
      }
    });

    // ---------- Nút Hồn kỹ ở đáy màn trận ----------
    /** Trạng thái từng hồn kỹ trong trận hiện tại: được dùng không, vì sao. */
    const trangThaiKy = () => {
      const run = tt.state().run;
      const tran = run?.tran;
      const d = duLieu();
      if (!tran || !d?.voHon) return [];
      const st = tran.dlHonKy ?? { hiep: -1, sanSang: {} };
      return dsKy(d).map(({ id, nhan, nam, ky }) => {
        const phi = Math.round(tran.ta.linhLucToiDa * ky.phiTi);
        const con = (st.sanSang[id] ?? 0) - tran.hiep;
        const ly = tran.ketThuc ? 'Trận đã xong'
          : tran.pvp ? 'Tỉ thí không dùng hồn kỹ'
          : tran.luot !== 'ta' ? 'Chưa tới lượt'
          : st.hiep === tran.hiep ? 'Hiệp này đã phát hồn kỹ'
          : con > 0 ? `Hồi ${con} hiệp`
          : tran.ta.linhLuc < phi ? `Thiếu hồn lực (cần ${phi})`
          : '';
        return { id, nhan, nam, ky, phi, ly };
      });
    };
    mod.ui.addSlot('combatActions', {
      id: 'hon_ky',
      mount(el) {
        let hop = null;
        let bo = [];
        const nut = kit.button({ text: 'Hồn kỹ', kind: 'phu', onClick: () => moDanhSach(nut) });
        el.append(nut);
        let daGan = false; // lúc mount có thể chưa gắn vào trang
        const ve = () => {
          if (el.isConnected) daGan = true;
          else if (daGan) {
            // màn trận đã gỡ chỗ cắm: thôi theo dõi
            if (bo.length) {
              for (const f of bo) f?.();
              bo = [];
              hop?.close?.();
            }
            return;
          }
          const ds = trangThaiKy();
          nut.hidden = !ds.length;
          const dung = ds.filter((x) => !x.ly).length;
          nut.update({ text: `Hồn kỹ${dung ? ` (${dung})` : ''}`, kind: dung ? 'chinh' : 'phu' });
        };
        const moDanhSach = (neo) => {
          hop?.close?.();
          hop = kit.popup(neo, {
            width: 320,
            maxHeight: 420,
            mount(p) {
              p.style.padding = '6px';
              for (const x of trangThaiKy()) {
                const h = document.createElement('div');
                h.style.cssText = 'display:flex;align-items:flex-start;gap:8px;margin:4px 0';
                const chu = document.createElement('div');
                chu.style.cssText = 'flex:1;min-width:0';
                chu.append(
                  dongChu(`${x.ky.ten} · ${HUONG[x.ky.huong].ten}`, 'font-weight:600'),
                  dongChu(x.nhan, 'font-size:.85em;opacity:.7'),
                  dongChu(`${moTaKy(x.ky)} Hồn lực ${x.phi}, hồi ${x.ky.hoi} hiệp.`, 'font-size:.88em;opacity:.8;line-height:1.4'),
                );
                h.append(cham(x.nam), chu, kit.button({
                  text: x.ly || 'Phát',
                  kind: 'nho',
                  disabled: !!x.ly,
                  onClick: () => {
                    hop?.close?.();
                    chay('hon_ky', { id: x.id });
                  },
                }));
                p.append(h);
              }
            },
          });
        };
        bo = [tt.subscribe(ve), tt.on('afterSkill', ve)];
        ve();
      },
    });
    let choRoi = null;
    tt.on('combatEnd', (e) => {
      choRoi = { thang: e.result === 'win', enemies: e.enemies };
      setTimeout(thuRoi, 0);
    });
    function thuRoi() {
      if (!choRoi || !ranh(tt.state().run)) return;
      const a = choRoi;
      choRoi = null;
      const khoTruoc = duLieu()?.kho ?? [];
      if (!chay('roi_hoan', a)) return;
      const khoSau = duLieu()?.kho ?? [];
      const moi = khoSau.filter((c) => !khoTruoc.some((x) => x.vi === c.vi && x.nam === c.nam && x.tu === c.tu));
      for (const c of moi) tt.ui.toast(`Rơi hồn cốt: ${viTriCot(c.vi).ten} ${so(c.nam)} năm. Dung hợp ở khung Đấu La.`);
      if (duLieu()?.cho?.length) setTimeout(hienChonHoan, 0);
    }

    // ---------- Theo dõi state: thức tỉnh bù, rơi hồn hoàn chờ, báo bình cảnh ----------
    let capCu = null;
    let dangBu = false;
    let dangLenBac = false;
    const daMoQua = { hoan: false, cot: false };
    tt.subscribe(() => {
      if (modTat) return;
      const run = tt.state().run;
      thuRoi();
      if (!run || run.ketThuc) {
        capCu = null;
        return;
      }
      // Hồn hoàn chờ mà thời gian đã trôi (đi đường, bế quan…) thì tan
      const cho = duLieu();
      if (cho?.cho?.length && run.nam > (cho.choNam ?? run.nam) && ranh(run)) {
        setTimeout(() => chay('tan_hoan', {}), 0);
        return;
      }
      if (!duLieu()?.voHon && !dangBu && ranh(run)) {
        dangBu = true;
        const dauKiep = run.nam === run.namBatDau && run.nhanVat.canhGioi === 0;
        setTimeout(() => {
          if (!duLieu()?.voHon && chay('thuc_tinh', dauKiep ? { them: docThem(), datTruoc: docDat() ?? undefined, noiSinh: docNoi() ?? undefined } : { giua: true })) {
            if (duLieu()?.datTruoc) ghiDat(null);
            if (dauKiep && docNoi()) setTimeout(bayVeNha, 50);
            hienThucTinh();
          }
          dangBu = false;
        }, 0);
        return;
      }
      // Kiếp đã thức tỉnh từ bản trước: bán bù đồ khởi đầu (một lần)
      if (duLieu()?.voHon && !duLieu().daBanKhoiDau && !daMoQua.ban && ranh(run)) {
        daMoQua.ban = true;
        setTimeout(() => chay('ban_khoi_dau', {}), 0);
        return;
      }
      // Vòng thần tứ từ bản cũ chưa chọn hồn thú: trao vật để chọn (một lần mỗi phiên)
      const dQua = duLieu();
      if (dQua?.vong?.[0]?.thanTu && !dQua.vong[0].huong2 && !dQua.quaCho?.hoan && !daMoQua.doi && ranh(run)) {
        daMoQua.doi = true;
        setTimeout(() => chay('doi_qua_cu', {}), 0);
        return;
      }
      // Quà thần tứ còn chờ mà vật không còn trong túi: trả lại vật (một lần mỗi phiên)
      for (const loai of ['hoan', 'cot']) {
        if (duLieu()?.quaCho?.[loai] && !(run.nhanVat.tuiDo?.[VAT_QUA[loai]] > 0) && !daMoQua[loai] && ranh(run)) {
          daMoQua[loai] = true;
          setTimeout(() => chay('tra_qua', { loai }), 0);
          return;
        }
      }
      const nv = run.nhanVat;
      const cap = capCua(nv);
      // Vòng của bậc này đã có sẵn (thần tứ): chạm bình cảnh là tự lên bậc
      if (binhCanh(nv) && soVong(duLieu()) >= nv.canhGioi && ranh(run) && !dangLenBac) {
        dangLenBac = true;
        setTimeout(() => {
          chay('len_bac', {});
          dangLenBac = false;
        }, 0);
        return;
      }
      if (capCu !== null && cap > capCu && binhCanh(nv)) {
        tt.ui.toast(`Cấp ${cap}: chạm bình cảnh. Cần hồn hoàn thứ ${nv.canhGioi} để lên cấp ${cap + 1}.`);
      }
      capCu = cap;
      if (dangVe?.isConnected) veLai();
    });

    // ---------- Giao diện ----------
    const cham = (nam, co = 14) => {
      const s = document.createElement('span');
      const m = mauVong(nam).mau;
      s.style.cssText = `display:inline-block;width:${co}px;height:${co}px;border-radius:50%;flex:none;` +
        `border:2px solid ${m};box-shadow:0 0 0 1px var(--vien-muc, #0003) inset;background:${m}33`;
      return s;
    };
    const dongChu = (chu, kieu = '') => {
      const d = document.createElement('div');
      d.textContent = chu;
      d.style.cssText = kieu;
      return d;
    };

    // ---------- Bảng nhân vật, mục Tư chất: thay linh căn bằng võ hồn ----------
    // Game không có móc cho mục này. Mod không sửa chữ trong nút của game (React quản lý): chỉ ẩn dòng
    // "Linh căn", "Hệ linh căn", khối "Trên kinh mạch" bằng thuộc tính, rồi chèn cặp dt/dd "Võ hồn" của mod.
    {
      const kieu = document.createElement('style');
      kieu.textContent =
        'body[data-dau-la] .bnv-he-tieu, body[data-dau-la] ul.bnv-he { display: none !important; }\n' +
        '[data-dl-an] { display: none !important; }\n' +
        // Tab Kinh mạch · Túi đồ: hồn sư không có kinh mạch, giữ hình nhân vật của game, vẽ hồn hoàn quanh thân
        'body[data-dau-la] .km-tieu-de, body[data-dau-la] ul.km-ky-hieu:not(.chi-tiet), body[data-dau-la] .km-bao { display: none !important; }\n' +
        // Giữ chỗ của lưới (visibility, không display:none) để khung không co, rồi phủ lớp hồn hoàn lên
        'body[data-dau-la] .km-than { position: relative; }\n' +
        'body[data-dau-la] .km-than > *:not(.dl-hh) { visibility: hidden !important; pointer-events: none !important; }\n' +
        '.dl-hh { position: absolute; inset: 0; pointer-events: none; z-index: 2; }\n' +
        '.dl-hh-hinh { position: absolute; left: var(--dl-tam-x, 50%); bottom: 10.5%; height: 85%; transform: translateX(-50%); object-fit: contain;' +
        ' filter: drop-shadow(0 6px 10px #0003); }\n' +
        '.dl-hh svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }\n' +
        // Ô trang bị hồn sư: Trữ vật, Dị hỏa, Đan lô, Đỉnh, Phương tiện, Hồn đạo khí (ô bản mệnh); ẩn Phù bút, Trận bút
        'body[data-dau-la] .bnv-o[data-trang-bi="che_phu"], body[data-dau-la] .bnv-o[data-trang-bi="tran_phap"] { display: none !important; }\n' +
        // Hai cột ô trên khung hình: trái hồn cốt (7), phải hồn hoàn (9); ô dáng như ô trang bị của game
        '.dl-cot { position: absolute; top: 0; bottom: 0; display: flex; flex-direction: column; justify-content: center; gap: 4px; pointer-events: auto; }\n' +
        '.dl-cot-trai { left: 4px; } .dl-cot-phai { right: -6px; } .dl-cot-phai2 { right: 50px; }\n' +
        '.dl-cot-tieu { font-weight: 600; text-align: center; font-size: calc(11px * var(--co-chu, 1)); margin-bottom: 2px; }\n' +
        '.dl-o { width: 50px; height: 40px; flex: 0 1 40px; min-height: 30px; border: 1px dashed var(--vien-muc, #0004); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; font-size: calc(10px * var(--co-chu, 1)); line-height: 1.1; text-align: center; background: color-mix(in srgb, var(--giay, #f3ecdc) 80%, transparent); cursor: default; }\n' +
        '.dl-o.co { border-style: solid; } .dl-o.khoa { opacity: .55; } .dl-o.ke { border-color: var(--chu-do, #8b2a1f); }\n' +
        '.dl-vong { width: 28px; height: 10px; border-radius: 50%; border: 3px solid; box-sizing: border-box; }\n' +
        // Ảnh hồn hoàn: bóng tối mỏng cho vòng trắng nổi trên nền giấy
        // Vòng nằm phẳng dưới chân (elip): nửa xa vẽ sau hình nhân vật (chân che mất), nửa gần vẽ đè lên trước
        '.dl-hh-vong { position: absolute; left: var(--dl-tam-x, 50%); height: auto; aspect-ratio: 3.5 / 1; transform: translate(-50%, -50%); object-fit: fill; filter: drop-shadow(0 0 1.5px #000a) drop-shadow(0 0 5px #0004); opacity: .95; }\n' +
        '.dl-hh-vong.sau { z-index: 1; clip-path: inset(0 0 50% 0); } .dl-hh-hinh { z-index: 2; } .dl-hh-vong.truoc { z-index: 3; clip-path: inset(50% 0 0 0); }\n' +
        '.dl-hh .dl-cot { z-index: 4; }\n' +
        '.dl-o-vong { width: 26px; height: 26px; object-fit: contain; filter: drop-shadow(0 0 1px #000c); }\n' +
        '.dl-xuong { width: 22px; height: 12px; border-radius: 6px; border: 2px solid; box-sizing: border-box; background: #f6efe0; }\n' +
        '.dl-so { font-size: calc(9.5px * var(--co-chu, 1)); }';
      document.head.append(kieu);
      const LINH_CAN = 'Linh căn';
      const HE_LINH_CAN = 'Hệ linh căn';
      let hen = false;
      const apTuChat = () => {
        hen = false;
        const d = duLieu();
        const vh = vhCua(d);
        const bat = !!vh && !modTat;
        document.body.toggleAttribute('data-dau-la', bat);
        for (const dt of document.querySelectorAll('dl.bnv-ds > dt, dl.bnv-ds dt')) {
          if (dt.hasAttribute('data-dl-them')) continue;
          const nhan = dt.textContent.trim();
          if (nhan !== LINH_CAN && nhan !== HE_LINH_CAN) continue;
          const dd = dt.nextElementSibling?.tagName === 'DD' ? dt.nextElementSibling : null;
          const moc = dd ?? dt;
          let ta = moc.nextElementSibling?.hasAttribute('data-dl-them') ? moc.nextElementSibling : null;
          if (!bat) {
            dt.removeAttribute('data-dl-an');
            dd?.removeAttribute('data-dl-an');
            if (ta) {
              ta.nextElementSibling?.hasAttribute('data-dl-them') && ta.nextElementSibling.remove();
              ta.remove();
            }
            continue;
          }
          if (!dt.hasAttribute('data-dl-an')) dt.setAttribute('data-dl-an', '');
          if (dd && !dd.hasAttribute('data-dl-an')) dd.setAttribute('data-dl-an', '');
          if (nhan !== LINH_CAN) continue;
          // Hệ số tu luyện của linh căn ẩn (×0,8…) vẫn có tác dụng: giữ lại trên dòng Võ hồn
          const x = (dd?.textContent.match(/×\s*[\d.,]+/) ?? [''])[0];
          const chu = `${vh.ten} · ${tenPham(vh)}${x ? ` · tu luyện ${x}` : ''}`;
          if (!ta) {
            ta = document.createElement('dt');
            ta.setAttribute('data-dl-them', '');
            ta.textContent = 'Võ hồn';
            const gt = document.createElement('dd');
            gt.setAttribute('data-dl-them', '');
            moc.after(ta, gt);
          }
          const gt = ta.nextElementSibling;
          if (gt && gt.textContent !== chu) gt.textContent = chu;
        }
      };
      // Tên cảnh giới: game ghép "<cảnh giới> <tiểu cảnh>" ở hơn 30 chỗ. Đổi thẳng chữ trong nút chữ (không thay nút,
      // React ghi lại thì mod áp lại): của người chơi ra cấp chính xác, của người khác ra khoảng cấp theo tiểu cảnh.
      const TIEU = ['Sơ kỳ', 'Trung kỳ', 'Hậu kỳ', 'Đại viên mãn'];
      const tenBac = TEN_BAC.slice(1).sort((a, b) => b.length - a.length);
      const reCanh = new RegExp(`(?<![\\p{L}])(${tenBac.join('|')}) (${TIEU.join('|')})`, 'gu');
      const CHO_TA = '.bnv-ds, .hud-danh-rong, .ct-the-chu, .rel-root-nhan, .rel-root-phu, .hud-khung';
      const khoangCap = (cg, t) => {
        if (cg > 10) return TEN_BAC[cg];
        const goc = (cg - 1) * 10;
        const L = cg === 10 ? 9 : 10;
        const lo = goc + 1 + Math.floor((t / 4) * (L - 1));
        const hi = t === 3 ? goc + L : goc + 1 + Math.floor(((t + 1) / 4) * (L - 1) - 1e-9);
        return lo === hi ? `${TEN_BAC[cg]} cấp ${lo}` : `${TEN_BAC[cg]} cấp ${lo}–${hi}`;
      };
      const apCanhGioi = () => {
        const run = tt.state().run;
        if (!vhCua(duLieu()) || modTat || !run) return;
        const nv = run.nhanVat;
        const cuaTa = nv.canhGioi >= 1 ? `${TEN_BAC[nv.canhGioi]} ${TIEU[nv.tieuCanhGioi]}` : null;
        const capTa = tenCap(nv);
        const di = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        for (let n = di.nextNode(); n; n = di.nextNode()) {
          const s = n.nodeValue;
          if (!s || s.length > 400 || !/kỳ|viên mãn/.test(s)) continue;
          const p = n.parentElement;
          if (!p || p.closest('input, textarea, script, style')) continue;
          reCanh.lastIndex = 0;
          if (!reCanh.test(s)) continue;
          const laTa = !!p.closest(CHO_TA);
          const moi = s.replace(reCanh, (khop, canh, tieu) => {
            if (laTa && khop === cuaTa) return capTa;
            const cg = TEN_BAC.indexOf(canh);
            return cg > 0 ? khoangCap(cg, TIEU.indexOf(tieu)) : khop;
          });
          if (moi !== s) n.nodeValue = moi;
        }
      };
      // Hồn hoàn quanh hình nhân vật (thay lưới kinh mạch): số vòng = số vòng đã hấp thu, màu theo niên hạn,
      // vòng 1 thấp nhất (dưới chân) lên dần tới đỉnh đầu. Chỉ dựng lại khi dãy vòng đổi.
      const SVG = 'http://www.w3.org/2000/svg';
      // Hình đứng của nhân vật trên sân khấu trận: game chọn trong hàm nội bộ (không xuất ra), nên mod bắt URL ảnh
      // ngay trên sân khấu khi vào trận rồi nhớ theo kiếp. Chưa đánh trận nào thì tạm dùng ảnh chân dung.
      const KHOA_HINH = `mod:${MOD_ID}:hinh_dung`;
      const docHinh = (kiep) => {
        try {
          const x = JSON.parse(localStorage.getItem(KHOA_HINH) || 'null');
          return x && x.kiep === kiep ? x.src : undefined;
        } catch {
          return undefined;
        }
      };
      const ghiHinh = (src) => {
        const kiep = tt.state().run?.kiep;
        if (!src || kiep === undefined || docHinh(kiep) === src) return;
        try {
          localStorage.setItem(KHOA_HINH, JSON.stringify({ kiep, src }));
        } catch {
          /* trình duyệt chặn lưu */
        }
        henAp();
      };
      /** Hình đứng của người chơi như sân khấu trận: khóa chân dung tu_si.<kiểu tu>.<giới>.<bậc tuổi theo cảnh giới>,
       *  rồi tu_si.<kiểu tu>, cuối cùng tu_si.tan_tu (cùng thứ tự game thử). */
      const hinhDung = (nv) => {
        if (!nv) return undefined;
        let kieu;
        try {
          kieu = tt.core['character/path']?.styleOf?.(nv);
        } catch {
          kieu = undefined;
        }
        const gioi = nv.gioiTinh === 'nu' ? 'nu' : 'nam';
        const bac = nv.canhGioi >= 4 ? 3 : nv.canhGioi >= 2 ? 2 : 1;
        const khoa = [...(kieu ? [`tu_si.${kieu}.${gioi}.${bac}`, `tu_si.${kieu}`] : []), `tu_si.tan_tu.${gioi}.${bac}`, 'tu_si.tan_tu'];
        for (const k of khoa) {
          try {
            const url = tt.assets.get('portrait', k);
            if (url) return url;
          } catch {
            /* khóa không có */
          }
        }
        return undefined;
      };
      // Ảnh trên sân khấu trận: đơn vị người chơi là .san-nguoi[data-ma="ta"] (mod Khởi Tạo Nhân Vật của Thái Bình
      // Dương cũng thay ảnh đúng chỗ này). Có trận đang mở thì bắt URL ảnh, nhớ theo kiếp.
      const batHinhTran = () => {
        const img = document.querySelector('.san-nguoi[data-ma="ta"] img');
        if (img?.src && !img.src.startsWith('data:')) ghiHinh(img.src);
      };
      // Ảnh toàn thân của nhân vật chọn ở mod Khởi Tạo Nhân Vật (van_kiep_hoa_do_giam), nếu có cài
      const MOD_KHOI_TAO = 'van_kiep_hoa_do_giam';
      const hinhKhoiTao = () => {
        const run = tt.state().run;
        let id = run?.modData?.[MOD_KHOI_TAO]?.heroId;
        try {
          id ??= (run?.seed ? localStorage.getItem(`mod:${MOD_KHOI_TAO}:hero:${run.seed}`) : null) ?? localStorage.getItem(`mod:${MOD_KHOI_TAO}:hero_default`);
        } catch {
          /* không đọc được */
        }
        return id && /^[a-z0-9_]+$/.test(id) ? `/mods/${MOD_KHOI_TAO}/ui/hero_body/${id}.webp` : undefined;
      };

      // Ảnh hồn hoàn theo màu niên hạn (img/hon_hoan trong gói mod). Trắng, vàng, đỏ: ảnh người chơi cung cấp;
      // tím, đen: mod tự vẽ. Đường gói qua mod.assetUrl (không cần service worker), không có thì /mods/<id>/…
      const FILE_MAU = { trắng: 'trang', vàng: 'vang', tím: 'tim', đen: 'den', đỏ: 'do' };
      // Ảnh 256px, viền vòng mỗi màu nằm ở bán kính khác nhau (tỉ lệ so với nửa cạnh ảnh, đo theo kênh alpha):
      // đặt cỡ ảnh sao cho giữa viền rơi đúng bán kính muốn vẽ. Viền dày tự nhiên ~0,13 mỗi bên.
      const TAM_VIEN = { trang: 0.67, vang: 0.64, do: 0.72, tim: 0.66, den: 0.66 };
      const DAY_VIEN = 0.13;
      const anhVong = (nam) => {
        const rel = `img/hon_hoan/${FILE_MAU[mauVong(nam).ten] ?? 'trang'}.webp`;
        try {
          const u = mod.assetUrl?.(rel);
          if (u) return u;
        } catch {
          /* bản game chưa có assetUrl */
        }
        return `/mods/${MOD_ID}/${rel}`;
      };
      const apHonHoan = () => {
        const d = duLieu();
        const bat = !!vhCua(d) && !modTat;
        for (const than of document.querySelectorAll('.km-than')) {
          let lop = than.querySelector(':scope > .dl-hh');
          if (!bat) {
            lop?.remove();
            if (than.nextElementSibling?.classList.contains('dl-hh-o')) than.nextElementSibling.remove();
            continue;
          }
          const vong = d.vong ?? [];
          // Hình nhân vật, thứ tự: ảnh bắt trên sân khấu trận → ảnh toàn thân chọn ở mod Khởi Tạo Nhân Vật →
          // hình đứng tính theo khóa tu_si.* (mod khác có thể đè khóa này) → ảnh chân dung. Ảnh tải lỗi thì sang ảnh sau.
          const nv = tt.state().run?.nhanVat;
          let mat;
          try {
            mat = nv ? tt.assets.npcFace('player', nv.gioiTinh === 'nu' ? 'nu' : 'nam', Math.floor(nv.tuoi ?? 20)) : undefined;
          } catch {
            mat = undefined;
          }
          const dsHinh = [...new Set([docHinh(tt.state().run?.kiep), hinhKhoiTao(), hinhDung(nv), mat].filter(Boolean))];
          const khoa = JSON.stringify([Math.round((than.clientWidth || 440) / 20), vong.map((v) => v.nam), (d.vong2 ?? []).map((v) => v.nam), d.voHon2 ?? '', d.thanCot ?? {}, dsHinh]);
          if (than.nextElementSibling?.classList.contains('dl-hh-o')) than.nextElementSibling.remove(); // hàng ô bản cũ
          if (lop?.dataset.khoa === khoa) continue;
          if (!lop) {
            lop = document.createElement('div');
            lop.className = 'dl-hh';
            than.append(lop);
          }
          lop.dataset.khoa = khoa;
          lop.replaceChildren();
          if (dsHinh.length) {
            const img = document.createElement('img');
            img.className = 'dl-hh-hinh';
            img.alt = '';
            img.draggable = false;
            let thu = 0;
            img.addEventListener('error', () => {
              if (++thu < dsHinh.length) img.src = dsHinh[thu];
              else img.remove();
            });
            // Hai bàn chân vào giữa vòng: đo lề trong suốt dưới chân của ảnh (hàng thấp nhất có hình), hạ ảnh xuống
            // cho đế giày nằm ngay dưới tâm vòng (88%) một chút. Ảnh khác nguồn không đọc được điểm ảnh thì giữ 11%.
            img.addEventListener('load', () => {
              try {
                const H = 200;
                const Wc = Math.max(1, Math.round((img.naturalWidth / img.naturalHeight) * H));
                const cv = document.createElement('canvas');
                cv.width = Wc;
                cv.height = H;
                const g = cv.getContext('2d', { willReadFrequently: true });
                g.drawImage(img, 0, 0, Wc, H);
                const px = g.getImageData(0, 0, Wc, H).data;
                let day = H - 1;
                tim: for (; day > 0; day--) {
                  for (let x = 0; x < Wc; x++) if (px[(day * Wc + x) * 4 + 3] > 60) break tim;
                }
                const le = (H - 1 - day) / H; // tỉ lệ lề dưới so với chiều cao ảnh
                if (le > 0 && le < 0.3) img.style.bottom = `${(100 - 88 - 1.5 - le * 85).toFixed(2)}%`;
                // Giữa hai chân theo chiều ngang: mép trái, phải của phần có hình trong dải 4% dưới cùng (đôi giày).
                // Ảnh hay lệch (tóc, vạt áo bay một bên): dời ảnh cho giữa hai chân rơi đúng tâm vòng (--dl-tam-x).
                let trai = Wc;
                let phai = -1;
                for (let y = day; y >= Math.max(0, day - Math.round(H * 0.04)); y--) {
                  for (let x = 0; x < Wc; x++) {
                    if (px[(y * Wc + x) * 4 + 3] > 60) {
                      if (x < trai) trai = x;
                      if (x > phai) phai = x;
                    }
                  }
                }
                const giua = phai >= trai ? (trai + phai + 1) / 2 / Wc : 0.5;
                // translateX theo % bề ngang chính ảnh: -giua×100% đặt điểm giữa hai chân vào left (= tâm vòng)
                if (Math.abs(giua - 0.5) < 0.3) img.style.transform = `translateX(${(-giua * 100).toFixed(2)}%)`;
              } catch {
                /* ảnh khác nguồn: canvas bị khóa đọc */
              }
            });
            img.src = dsHinh[0];
            lop.append(img);
          }
          // Mọi vòng nằm đồng tâm dưới chân (tâm ở mức bàn chân): vòng 1 nhỏ nhất ôm sát chân, vòng cuối to nhất
          // (vừa khít giữa hai cột ô). Bán kính tính theo % bề ngang khung, các vòng giãn đều trong [R_MIN, R_MAX].
          // Song sinh: xen kẽ vòng k dãy 1 rồi vòng k dãy 2 (mờ hơn chút). Vòng dày quá khoảng cách thì làm mảnh
          // viền bằng mặt nạ elip để các vòng tách rời; ít vòng thì giữ nguyên ảnh (cả tia sáng).
          // Bề ngang thật của khung (tab đang ẩn thì 0 → lấy 440): chừa hai cột ô (~58px mỗi bên, song sinh thêm một cột).
          // Cỡ ước lượng; canGiua đo khe thật giữa hai cột rồi thu cụm vòng nếu cần.
          const W = than.clientWidth || 440;
          const R_MIN = 13;
          const R_MAX = Math.max(R_MIN + 8, ((W / 2 - (d.voHon2 ? 126 : 72)) / W) * 100);
          const ds = [];
          const v2 = d.vong2 ?? [];
          for (let k = 0; k < Math.max(vong.length, v2.length); k++) {
            if (vong[k]) ds.push({ v: vong[k] });
            if (v2[k]) ds.push({ v: v2[k], mo: 0.85 });
          }
          const buoc = ds.length > 1 ? (R_MAX - R_MIN) / (ds.length - 1) : 0;
          // bán kính vòng ngoài cùng (kể cả nửa viền), % bề ngang khung: để canGiua thu cụm vòng nếu khe giữa hai cột hẹp
          lop.dataset.rNgoai = String((ds.length > 1 ? R_MAX : 22) + 3);
          ds.forEach(({ v, mo }, i) => {
            const mau = FILE_MAU[mauVong(v.nam).ten] ?? 'trang';
            const R = ds.length > 1 ? R_MIN + i * buoc : 22;
            const rong = (2 * R) / (TAM_VIEN[mau] ?? 0.66);
            // nửa bề dày viền cho phép (đơn vị: tỉ lệ nửa cạnh ảnh) = 28% khoảng cách hai vòng, chừa khe giữa các vòng
            const t = buoc ? (0.28 * buoc * 2) / rong : DAY_VIEN;
            let mat = '';
            if (t < DAY_VIEN) {
              const c = (TAM_VIEN[mau] ?? 0.66) * 100;
              const p = (x) => `${Math.max(0, x).toFixed(2)}%`;
              const g = `radial-gradient(closest-side, transparent ${p(c - t * 150)}, #000 ${p(c - t * 100)}, #000 ${p(c + t * 100)}, transparent ${p(c + t * 150)})`;
              mat = `-webkit-mask-image:${g};mask-image:${g};`;
            }
            for (const nua of ['sau', 'truoc']) {
              const img = document.createElement('img');
              img.className = `dl-hh-vong ${nua}`;
              img.src = anhVong(v.nam);
              img.alt = '';
              img.draggable = false;
              img.style.cssText = `top:88%;width:calc(${rong.toFixed(2)}% * var(--dl-co, 1));${mo ? `opacity:${mo};` : ''}${mat}`;
              lop.append(img);
            }
          });
          veOHonHoan(lop, d, vong);
          canGiua(lop);
          // Tab đang ẩn (bề ngang 0) hay khung đổi cỡ: căn lại khi khung có cỡ mới
          if (!lop.dlRo && typeof ResizeObserver === 'function') {
            lop.dlRo = new ResizeObserver(() => canGiua(lop));
            lop.dlRo.observe(lop);
          }
        }
      };
      /**
       * Căn hình + vòng vào giữa khe giữa cột Hồn cốt (trái) và cột Hồn hoàn (phải, song sinh tính cột trong cùng).
       * Đo bằng offsetLeft (không lệ thuộc zoom/transform của game); cột rộng theo dòng tiêu đề nên phải đo thật.
       * Khe hẹp hơn vòng ngoài cùng thì thu cả cụm vòng (--dl-co).
       */
      const canGiua = (lop) => {
        const W = lop.clientWidth;
        if (!W) return;
        let a = -Infinity;
        let b = Infinity;
        for (const o of lop.querySelectorAll('.dl-cot-trai .dl-o')) a = Math.max(a, o.parentElement.offsetLeft + o.offsetLeft + o.offsetWidth);
        for (const o of lop.querySelectorAll('.dl-cot-phai .dl-o, .dl-cot-phai2 .dl-o')) b = Math.min(b, o.parentElement.offsetLeft + o.offsetLeft);
        if (!Number.isFinite(a) || !Number.isFinite(b) || b <= a) return;
        const tam = `${((a + b) / 2).toFixed(1)}px`;
        if (lop.style.getPropertyValue('--dl-tam-x') !== tam) lop.style.setProperty('--dl-tam-x', tam);
        const ngoai = ((Number(lop.dataset.rNgoai) || 0) * W) / 100;
        const co = ngoai > 0 ? Math.min(1, Math.max(0.5, ((b - a) / 2 - 6) / ngoai)).toFixed(3) : '1';
        if (lop.style.getPropertyValue('--dl-co') !== co) lop.style.setProperty('--dl-co', co);
      };
      /**
       * Hai cột ô trên khung hình: trái 7 ô hồn cốt, phải 9 ô hồn hoàn (vòng 1 dưới cùng → vòng 9 trên cùng, như
       * vòng quanh thân). Rê chuột: niên hạn, nguồn, cộng chỉ số, hồn kỹ (vòng / hồn cốt ≥ mười vạn năm có hai kỹ).
       */
      const veOHonHoan = (lop, d, vong) => {
        const tao = (cls) => {
          const x = document.createElement('div');
          x.className = cls;
          return x;
        };
        const gan = (o, chu) => {
          try {
            kit.tip(o, chu);
          } catch {
            /* không có hộp gợi ý */
          }
        };
        const kyCuaMuc = (tien) => dsKy(d).filter((x) => x.id === tien || x.id === `${tien}b`);
        const dongKy = (ds) => ds.map((x) => `${x.nhan}: ${x.ky.ten} [${HUONG[x.ky.huong].ten}${x.ky.hop ? ', hợp võ hồn' : ''}] — ${moTaKy(x.ky)}`).join('\n');

        // Cột trái: hồn cốt
        const trai = tao('dl-cot dl-cot-trai');
        const tdT = tao('dl-cot-tieu');
        tdT.textContent = `Hồn cốt ${Object.keys(d.thanCot ?? {}).length}/7`;
        trai.append(tdT);
        for (const vt of VI_TRI_COT) {
          const c = d.thanCot?.[vt.id];
          const o = tao(`dl-o${c ? ' co' : ''}`);
          if (c) {
            const hc = tao('dl-xuong');
            hc.style.boxShadow = `0 0 6px ${mauVong(c.nam).mau}`;
            hc.style.borderColor = mauVong(c.nam).mau;
            const so1 = tao('dl-so');
            so1.textContent = so(c.nam);
            o.append(hc, so1);
            gan(o, `${vt.ten} · ${so(c.nam)} năm${c.tu ? ` · ${c.tu}` : ''}\n${vt.cong} +${phanTramCot(c.nam).toFixed(1)}%\n${dongKy(kyCuaMuc(`c_${vt.id}`))}`);
          } else {
            o.textContent = vt.ten.replace(' hồn cốt', '').replace(' cốt', '');
            gan(o, `${vt.ten}: trống. Hồn cốt rơi từ hồn thú nghìn năm trở lên; dung hợp ở khung Đấu La.`);
          }
          trai.append(o);
        }

        // Cột phải: hồn hoàn, vòng 9 trên cùng. Song sinh võ hồn: hai cột 9 ô, mỗi võ hồn một cột.
        const vh2 = vhCua2(d);
        const N = soVong(d);
        const veCot = (day, tien, tieuDe, cls) => {
          const cot = tao(`dl-cot ${cls}`);
          const td = tao('dl-cot-tieu');
          td.textContent = tieuDe;
          cot.append(td);
          for (let k = 8; k >= 0; k--) {
            const v = day[k];
            const o = tao('dl-o');
            if (v) {
              const mv = mauVong(v.nam);
              o.classList.add('co');
              const vg = document.createElement('img');
              vg.className = 'dl-o-vong';
              vg.src = anhVong(v.nam);
              vg.alt = mv.ten;
              vg.draggable = false;
              const so1 = tao('dl-so');
              so1.textContent = so(v.nam);
              o.append(vg, so1);
              gan(o, `Vòng ${k + 1} · ${mv.ten} · ${so(v.nam)} năm${v.tu ? ` · ${v.tu}` : ''}\n${dongKy(kyCuaMuc(`${tien}${k}`))}`);
            } else {
              const ke = k === day.length;
              o.classList.add(ke ? 'ke' : 'khoa');
              o.textContent = `Vòng ${k + 1}`;
              const can = (k + 1) * 10;
              const bu = vh2 && day.length < N && k < N;
              gan(o, bu
                ? `Vòng ${k + 1}: võ hồn này đang thiếu vòng so với võ hồn kia — hạ hồn thú, hấp thu bù ngay sau trận (không cần bình cảnh, không lên bậc). Giới hạn an toàn ${so(GIOI_HAN[k])} năm.`
                : ke
                  ? `Vòng ${k + 1}: tu tới cấp ${can} (bình cảnh) rồi hạ hồn thú, hấp thu hồn hoàn ngay sau trận. Giới hạn an toàn ${so(GIOI_HAN[k])} năm.`
                  : `Vòng ${k + 1}: cần cấp ${can}.`);
            }
            cot.append(o);
          }
          return cot;
        };
        const vh1 = vhCua(d);
        const tenNgan = (vh) => (vh?.ten ?? '').split(' ').slice(0, 2).join(' ');
        lop.append(trai, veCot(vong, 'v', vh2 ? `${tenNgan(vh1)} ${vong.length}/9` : `Hồn hoàn ${vong.length}/9`, 'dl-cot-phai'));
        if (vh2) lop.append(veCot(d.vong2 ?? [], 'w', `${tenNgan(vh2)} ${(d.vong2 ?? []).length}/9`, 'dl-cot-phai2'));
      };
      // Màn luân hồi (Bến Vong Xuyên): linh căn của game là phẩm võ hồn kiếp sau (PHAM_THEO_LC) → đổi chữ cho khớp.
      // Chỉ đổi trong khung luân hồi (tìm qua nút "Khắc vào chân linh"), đổi chữ trong nút chữ, game vẽ lại thì áp lại.
      const TEN_LC = [
        ['Biến dị linh căn', 'Võ hồn cực phẩm'], ['Ngũ hành linh căn', 'Võ hồn cực phẩm'], ['Thiên linh căn', 'Võ hồn đỉnh cấp'],
        ['Song linh căn', 'Võ hồn ưu tú'], ['Tạp linh căn', 'Võ hồn phổ thông'], ['Vô linh căn', 'Phế võ hồn'],
      ];
      const TL_LC = [[/biến dị (\d)/gi, 'cực phẩm $1'], [/ngũ hành (\d)/gi, 'cực phẩm $1'], [/thiên (\d)/gi, 'đỉnh cấp $1'],
        [/song (\d)/gi, 'ưu tú $1'], [/tạp (\d)/gi, 'phổ thông $1'], [/vô (\d)/gi, 'phế $1']];
      const goiLuanHoi = () => {
        const nut = [...document.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Khắc vào chân linh');
        let p = nut;
        for (let n = 0; n < 8 && p; n++) {
          p = p.parentElement;
          if (p && /điểm luân hồi/.test(p.textContent)) return p;
        }
        return null;
      };
      const apLuanHoi = () => {
        const goc = goiLuanHoi();
        if (!goc || modTat) return;
        const di = document.createTreeWalker(goc, NodeFilter.SHOW_TEXT);
        for (let n = di.nextNode(); n; n = di.nextNode()) {
          const s0 = n.nodeValue;
          if (!s0 || !/linh căn|%/i.test(s0)) continue;
          let s1 = s0;
          for (const [a, b] of TEN_LC) s1 = s1.split(a).join(b);
          if (/%/.test(s1) && /Nấc|Tỉ lệ|tạp|song|thiên|biến dị|ngũ hành/i.test(s1)) for (const [re, b] of TL_LC) s1 = s1.replace(re, b);
          s1 = s1.replace(/Linh căn/g, 'Võ hồn').replace(/linh căn/g, 'võ hồn').replace(/khó ra hạng kém/g, 'khó ra phẩm kém');
          if (s1 !== s0) n.nodeValue = s1;
        }
      };
      const henAp = () => {
        if (hen) return;
        hen = true;
        requestAnimationFrame(() => {
          apLuanHoi();
          apBenVongXuyen();
          // Ô bản mệnh trống: chữ "Bản mệnh" → "Hồn đạo khí" (đổi chữ trong nút chữ, game vẽ lại thì áp lại)
          if (document.body.hasAttribute('data-dau-la')) {
            for (const s of document.querySelectorAll('[data-trang-bi="ban_menh"] .bnv-trang-bi-ten')) {
              const n = s.firstChild;
              if (n?.nodeType === 3 && n.nodeValue !== 'Hồn đạo khí') n.nodeValue = 'Hồn đạo khí';
            }
          }
          apTuChat();
          apCanhGioi();
          batHinhTran();
          apHonHoan();
        });
      };
      new MutationObserver(henAp).observe(document.body, { childList: true, subtree: true, characterData: true });
      tt.subscribe(henAp);
      henAp();
    }

    /** Hộp chọn loại hồn thú cho quà thần tứ (hồn hoàn / hồn cốt), hồn cốt chọn thêm vị trí trống. */
    function hienChonQua(loai) {
      const d = duLieu();
      const cho = d?.quaCho?.[loai];
      if (!cho) return;
      const content = game.env?.content;
      // Mọi hồn thú và cây cối: võ hồn loại thú / cây cỏ (có sẵn, yêu thú, linh dược), phẩm cao trước
      themTuNoiDung(content);
      const dsThu = VO_HON.filter((v) => v.nhom === 'thu' || v.nhom === 'thuc')
        .sort((a, b) => b.pham - a.pham || a.ten.localeCompare(b.ten, 'vi'))
        .map((v) => ({ ...loaiThanTu(content, v.id), pham: v.pham }));
      const trong = VI_TRI_COT.filter((v) => !d.thanCot?.[v.id]);
      let thu = null;
      let vi = trong[0]?.id ?? null;
      let loc = '';
      const laCot = loai === 'cot';
      kit.modal({
        title: `${laCot ? 'Hồn cốt' : 'Hồn hoàn'} thần tứ ${so(cho.nam)} năm`,
        size: 'md',
        mount(el) {
          el.append(dongChu(
            `Chọn loại hồn thú cho ${laCot ? 'khối hồn cốt' : 'hồn hoàn'} này. Loài quyết định hai hướng hồn kỹ: hướng chính cho kỹ thứ nhất, hướng phụ cho kỹ thứ hai (từ 10 vạn năm).`,
            'opacity:.85;line-height:1.5;margin-bottom:6px',
          ));
          if (laCot) {
            el.append(dongChu('Vị trí', 'font-weight:600;margin:6px 0 3px'));
            if (!trong.length) el.append(dongChu('Các vị trí đã đủ hồn cốt.', 'color:var(--do, #b3261e)'));
            else el.append(kit.radio({ inline: true, value: vi, options: trong.map((v) => ({ value: v.id, label: v.ten })), onChange: (x) => { vi = x; } }));
          }
          el.append(dongChu('Hồn thú', 'font-weight:600;margin:8px 0 3px'));
          el.append(kit.input({ placeholder: 'Lọc theo tên hoặc hướng…', onChange: (x) => { loc = String(x ?? '').toLowerCase(); veDs(); } }));
          const ds = document.createElement('div');
          ds.style.cssText = 'max-height:300px;overflow-y:auto;margin-top:4px;border:1px solid var(--vien-muc, #0003);scrollbar-width:thin';
          el.append(ds);
          const chon = dongChu('Chưa chọn hồn thú.', 'margin-top:6px;font-weight:600');
          el.append(chon);
          function veDs() {
            ds.replaceChildren();
            for (const t of dsThu) {
              const chu = `${t.ten} · ${t.nhom === 'thuc' ? 'cây' : 'thú'} · ${tenPham(t)} · ${HUONG[t.h1].ten} / ${HUONG[t.h2].ten}`;
              if (loc && !chu.toLowerCase().includes(loc)) continue;
              const r = dongChu(chu, `padding:4px 8px;cursor:pointer;${thu?.id === t.id ? 'background:color-mix(in srgb, var(--chu-do, #8b2a1f) 18%, transparent);font-weight:600' : ''}`);
              r.addEventListener('click', () => {
                thu = t;
                chon.textContent = `Đã chọn: ${t.ten} — kỹ thứ nhất ${HUONG[t.h1].ten}, kỹ thứ hai ${HUONG[t.h2].ten}.`;
                veDs();
              });
              ds.append(r);
            }
          }
          veDs();
        },
        buttons: [
          {
            text: 'Nhận',
            kind: 'chinh',
            onClick: () => {
              if (!thu || (laCot && !vi)) {
                tt.ui.toast(!thu ? 'Chưa chọn hồn thú.' : 'Chưa chọn vị trí.');
                return false;
              }
              chay('nhan_qua', { loai, thu: thu.id, vi });
              veLai();
            },
          },
          { text: 'Để sau' },
        ],
      });
    }

    // Chỉ một hộp thức tỉnh tại một lúc: hộp của kiếp trước còn treo (chưa bấm Đã rõ) thì đóng trước khi mở hộp mới
    let hopThucTinh = null;
    function hienThucTinh() {
      const d = duLieu();
      const vh = d && vhCua(d);
      if (!vh) return;
      const nv = tt.state().run.nhanVat;
      try {
        hopThucTinh?.close?.();
      } catch {
        /* hộp đã đóng */
      }
      const vh2 = vhCua2(d);
      hopThucTinh = kit.modal({
        title: 'Lễ thức tỉnh võ hồn',
        size: 'sm',
        mount(el) {
          if (d.datLoi) el.append(dongChu(d.datLoi, 'color:var(--do, #b3261e);margin-bottom:8px;line-height:1.45'));
          el.append(
            ...(d.giaThe ? [kit.row({ label: 'Gia thế', value: `${d.giaThe.ho} (${d.giaThe.noi}) · ${CACH_TRUYEN[d.giaThe.cach]}` })] : []),
            ...(d.datTruoc ? [kit.row({ label: 'Nguồn', value: 'Định sẵn ở Bến Vong Xuyên' })] : []),
            kit.row({ label: 'Võ hồn', value: vh.ten }),
            ...(vh2 ? [kit.row({ label: 'Song sinh', value: `${vh2.ten} (${tenPham(vh2)})` })] : []),
            kit.row({ label: 'Loại', value: NHOM[vh.nhom] }),
            kit.row({ label: 'Phẩm', value: tenPham(vh) }),
            kit.row({ label: 'Hướng hợp', value: tenHop(vh) }),
            kit.row({ label: 'Tiên thiên hồn lực', value: String(d.honLuc) }),
            kit.row({ label: 'Hiện tại', value: tenCap(nv) }),
          );
          el.append(dongChu(
            d.honLuc > 0
              ? 'Tu tới cấp 10 thì cần hồn hoàn đầu tiên. Hồn thú chết chắc chắn rơi hồn hoàn, phải hấp thu ngay sau trận, không thì tan. Hồn hoàn không cất giữ, không mua bán được.'
              : 'Hồn lực bằng không: sống như phàm nhân. Trước 40 tuổi vẫn có thể gặp cơ duyên cải mệnh.',
            'margin-top:10px;opacity:.85;line-height:1.5',
          ));
        },
        buttons: [{ text: 'Đã rõ', kind: 'chinh' }],
      });
    }
    tt.on('lifeEnd', () => {
      try {
        hopThucTinh?.close?.();
      } catch {
        /* hộp đã đóng */
      }
      hopThucTinh = null;
    });

    /** Dãy vòng cot (1 / 2) có nhận được hồn hoàn lúc này không: trả { k, lenBac } (vòng thứ k của dãy) hoặc null. */
    function dayNhan(d, nv, cot) {
      if (cot === 2 && !d?.voHon2) return null;
      const day = (cot === 2 ? d.vong2 : d.vong) ?? [];
      const N = soVong(d);
      const k = day.length + 1;
      if (k > 9) return null;
      // Thiếu vòng so với bậc đang đứng (tiên thiên hai mươi cấp lên thẳng Hồn Sư): hấp thu bù, không lên bậc
      if (cot !== 2 && day.length < nv.canhGioi - 1) return { k, lenBac: false };
      if (day.length >= N) {
        const cg = nv.canhGioi;
        return binhCanh(nv) && cg <= 9 && N < cg ? { k, lenBac: true } : null;
      }
      return { k, lenBac: false }; // dãy song sinh đang thiếu vòng: hấp thu bù
    }

    function xacNhanHapThu(i, v, t, k, cot) {
      kit.modal({
        title: 'Hấp thu hồn hoàn',
        size: 'sm',
        mount(el) {
          el.append(
            kit.row({ label: 'Hồn hoàn', value: `${mauVong(v.nam).ten} · ${so(v.nam)} năm` }),
            kit.row({ label: `Giới hạn vòng thứ ${k}`, value: `${so(GIOI_HAN[k - 1])} năm` }),
            kit.row({ label: 'Tỉ lệ thành công', value: `${Math.round(t.thanh * 100)}%` }),
            kit.row({ label: 'Thất bại mà bạo thể', value: `${Math.round(t.chet * 100)}%` }),
          );
          el.append(dongChu('Hồn hoàn vượt giới hạn: thất bại có thể chết ngay. Thất bại mà sống thì bị thương và mất hồn hoàn.', 'margin-top:10px;color:var(--do, #b3261e);line-height:1.5'));
        },
        buttons: [{ text: 'Vẫn hấp thu', kind: 'chinh' }, { text: 'Chọn lại' }],
      }).closed.then((n) => {
        if (n === 0) chay('hap_thu', { i, cot });
        else hienChonHoan();
        veLai();
      });
    }

    /** Hấp thu hồn hoàn thứ i đang chờ vào dãy cot; vượt giới hạn thì hỏi lại. */
    function hutHoan(i, cot = 1) {
      const run = tt.state().run;
      const d = duLieu();
      const v = d?.cho?.[i];
      if (!run || !v) return;
      const nhan = dayNhan(d, run.nhanVat, cot);
      if (!nhan) return tt.ui.toast('Võ hồn này chưa nhận được hồn hoàn lúc này.');
      const t = tiLeHapThu(v.nam, nhan.k);
      if (t.r > 1) return xacNhanHapThu(i, v, t, nhan.k, cot);
      chay('hap_thu', { i, cot });
      veLai();
    }

    /** Danh sách hồn hoàn vừa rơi. Mỗi hồn hoàn một nút cho mỗi võ hồn nhận được (song sinh: chọn vào võ hồn nào). */
    function veCho(el, onChon) {
      const run = tt.state().run;
      const d0 = duLieu();
      const ds = d0?.cho ?? [];
      const nv = run.nhanVat;
      const cacDay = [1, 2].map((cot) => ({ cot, vh: cot === 2 ? vhCua2(d0) : vhCua(d0), nhan: dayNhan(d0, nv, cot) })).filter((x) => x.vh && x.nhan);
      el.append(dongChu(
        `Mỗi lần chỉ hấp thu được một vòng, số còn lại tan ngay.${d0?.voHon2 ? ' Song sinh võ hồn: chọn vòng vào võ hồn nào. Vòng vào dãy dẫn đầu ở bình cảnh thì lên bậc; vòng bù cho dãy đang thiếu thì không lên bậc.' : ''}`,
        'margin-bottom:6px;opacity:.85;line-height:1.5',
      ));
      for (const [i, v] of ds.entries()) {
        const h = document.createElement('div');
        h.style.cssText = 'display:flex;align-items:flex-start;gap:8px;margin:6px 0;flex-wrap:wrap';
        const chu = document.createElement('div');
        chu.style.cssText = 'flex:1 1 200px;min-width:0';
        chu.append(dongChu(`${so(v.nam)} năm · ${mauVong(v.nam).ten}${v.tu ? ` · ${v.tu}` : ''}`, 'font-weight:600'));
        const nut = document.createElement('div');
        nut.style.cssText = 'display:flex;flex-direction:column;gap:4px';
        for (const { cot, vh, nhan } of cacDay) {
          // Hồn kỹ sẽ có nếu hấp thu vòng này vào dãy đó (phối hồn hoàn)
          const day = (cot === 2 ? d0.vong2 : d0.vong) ?? [];
          const ky = kyCua(vh, [...day, { nam: v.nam, huong: v.huong }], nhan.k - 1);
          const t = tiLeHapThu(v.nam, nhan.k);
          const ghi = t.thanh <= 0 ? 'vượt quá xa giới hạn, hấp thu là chết' : `thành ${Math.round(t.thanh * 100)}%${t.chet > 0 ? `, hỏng thì bạo thể ${Math.round(t.chet * 100)}%` : ''} · độ hợp ${TEN_PHAM_DP[t.pham]}`;
          chu.append(dongChu(
            `${d0.voHon2 ? `${vh.ten}, vòng ${nhan.k}${nhan.lenBac ? ' (lên bậc)' : ' (vòng bù)'}: ` : ''}${ky.ten} [${HUONG[ky.huong].ten}${ky.hop ? ', hợp võ hồn' : ''}] — ${ghi}`,
            `font-size:.9em;line-height:1.4;${t.r > 1 ? 'color:var(--do, #b3261e)' : 'opacity:.85'}`,
          ));
          nut.append(kit.button({ text: d0.voHon2 ? `Vào ${vh.ten}` : 'Hấp thu', kind: 'nho', disabled: t.thanh <= 0, onClick: () => onChon(i, cot) }));
        }
        h.append(cham(v.nam, 16), chu, nut);
        el.append(h);
      }
    }

    /** Hộp chọn sau trận: hấp thu một vòng, hoặc để tan. Đóng hộp cũng là để tan. */
    function hienChonHoan() {
      if (!duLieu()?.cho?.length || !tt.state().run) return;
      let chon = null;
      const hop = kit.modal({
        title: 'Hồn hoàn vừa rơi',
        size: 'md',
        mount(el) {
          veCho(el, (i, cot) => {
            chon = { i, cot };
            hop.close();
          });
        },
        buttons: [{ text: 'Để tan' }],
      });
      hop.closed.then(() => {
        if (chon !== null) return hutHoan(chon.i, chon.cot);
        chay('tan_hoan', {});
        veLai();
      });
    }

    const veLai = () => {
      if (!dangVe?.isConnected) return;
      dangVe.replaceChildren();
      veBang(dangVe);
    };

    mod.ui.addPanel({ id: 'dau_la', title: 'Đấu La', mount: (el) => {
      dangVe = el;
      veBang(el);
    } });

    /** Ô Tự thêm võ hồn: biểu mẫu + danh sách đã thêm (luôn hiện cuối khung). */
    let nhap = { ten: '', nhom: 'thu', pham: 4, hop: [] };
    let baoLoi = '';
    function veTuThem(el) {
      const khung = document.createElement('div');
      khung.append(kit.section({ title: 'Tự thêm võ hồn' }));
      khung.append(dongChu('Võ hồn tự thêm vào chung giỏ rút với phẩm đã chọn, áp từ kiếp mới. Lưu trên trình duyệt này.', 'opacity:.8;margin-bottom:6px;line-height:1.45'));
      const nhan = (chu) => dongChu(chu, 'font-weight:600;margin:8px 0 3px');
      khung.append(nhan('Tên võ hồn'));
      khung.append(kit.input({ value: nhap.ten, placeholder: 'Ví dụ: Băng Hùng Vương', onChange: (v) => { nhap.ten = v; } }));
      khung.append(nhan('Loại'));
      khung.append(kit.radio({
        inline: true,
        value: nhap.nhom,
        options: Object.entries(NHOM).map(([value, label]) => ({ value, label: label.replace('thực vật võ hồn · ', '').replace(' võ hồn', '') })),
        onChange: (v) => { nhap.nhom = v; },
      }));
      khung.append(nhan('Phẩm'));
      khung.append(kit.radio({
        inline: true,
        value: String(nhap.pham),
        options: PHAM.map((label, i) => ({ value: String(i), label })),
        onChange: (v) => { nhap.pham = Number(v); },
      }));
      khung.append(nhan('Hướng hợp (+15%)'));
      const luoi = document.createElement('div');
      luoi.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:2px 8px';
      for (const h of DS_HUONG) {
        luoi.append(kit.checkbox({
          label: HUONG[h].ten,
          checked: nhap.hop.includes(h),
          onChange: (on) => { nhap.hop = on ? [...new Set([...nhap.hop, h])] : nhap.hop.filter((x) => x !== h); },
        }));
      }
      khung.append(luoi);
      if (baoLoi) khung.append(dongChu(baoLoi, 'color:var(--do, #b3261e);margin-top:6px'));
      const hang = document.createElement('div');
      hang.style.cssText = 'margin-top:8px';
      hang.append(kit.button({
        text: 'Thêm võ hồn',
        kind: 'chinh',
        onClick: () => {
          const ten = nhap.ten.trim();
          const ds = docThem();
          baoLoi = !ten ? 'Chưa nhập tên.'
            : ten.length > 40 ? 'Tên dài quá 40 chữ.'
            : [...VO_HON, ...ds].some((v) => v.ten.toLowerCase() === ten.toLowerCase()) ? `Đã có võ hồn "${ten}".`
            : '';
          if (!baoLoi) {
            const moi = lamSachThem({ id: `tu_${Date.now().toString(36)}`, ten, nhom: nhap.nhom, pham: nhap.pham, hop: nhap.hop });
            if (!ghiThem([...ds, moi])) baoLoi = 'Trình duyệt chặn lưu, không thêm được.';
            else {
              tt.ui.toast(`Đã thêm võ hồn ${ten} (${tenPham(moi)}).`);
              nhap = { ...nhap, ten: '', hop: [] };
            }
          }
          veLai();
        },
      }));
      khung.append(hang);

      const ds = docThem();
      khung.append(nhan(`Đã thêm (${ds.length})`));
      if (!ds.length) khung.append(dongChu('Chưa có.', 'opacity:.7'));
      for (const v of ds) {
        const h = document.createElement('div');
        h.style.cssText = 'display:flex;align-items:center;gap:8px;margin:4px 0;flex-wrap:wrap';
        h.append(
          dongChu(`${v.ten} · ${NHOM[v.nhom]} · ${tenPham(v)} · hợp: ${tenHop(v)}`, 'flex:1 1 200px;min-width:0;line-height:1.4'),
          kit.button({ text: 'Xóa', kind: 'nho', onClick: () => { ghiThem(docThem().filter((x) => x.id !== v.id)); veLai(); } }),
        );
        khung.append(h);
      }
      el.append(khung);
    }

    // ---------- Võ hồn kiếp sau: đặt trước bằng điểm luân hồi (trừ lúc thức tỉnh) ----------
    const KHOA_DAT = `mod:${MOD_ID}:dat_truoc`;
    const docDat = () => {
      try {
        const x = JSON.parse(localStorage.getItem(KHOA_DAT) || 'null');
        return x && typeof x.v1 === 'string' ? { v1: x.v1, v2: typeof x.v2 === 'string' ? x.v2 : undefined } : null;
      } catch {
        return null;
      }
    };
    const ghiDat = (x) => {
      try {
        if (x?.v1) localStorage.setItem(KHOA_DAT, JSON.stringify(x));
        else localStorage.removeItem(KHOA_DAT);
      } catch {
        /* trình duyệt chặn lưu */
      }
    };
    const timVH = (id) => voHonCua(id) ?? docThem().find((v) => v.id === id);

    // ---------- Nơi sinh kiếp sau: chọn ở Bến (Kiếp tới), giữ cho mọi kiếp như Thiên mệnh của game ----------
    const KHOA_NOI = `mod:${MOD_ID}:noi_sinh`;
    const LOAI_NOI_SINH = { kinh_do: 'kinh đô', thanh: 'thành', tran: 'trấn', thon: 'thôn' };
    const docNoi = () => {
      try {
        const x = localStorage.getItem(KHOA_NOI);
        return x && typeof x === 'string' ? x : null;
      } catch {
        return null;
      }
    };
    const ghiNoi = (id) => {
      try {
        if (id) localStorage.setItem(KHOA_NOI, id);
        else localStorage.removeItem(KHOA_NOI);
      } catch {
        /* trình duyệt chặn lưu */
      }
    };
    const moChonNoi = () => (tt.state().meta?.moKhoa?.['mo_khoa.chon_nuoc'] ?? 0) > 0;
    /** Các nơi sinh được: thôn / trấn / thành / kinh đô không ẩn; nơi có tên Đấu La lên đầu. */
    function dsNoiSinh() {
      const w = tt.game.env.world;
      const out = [];
      for (const s of w.slots) {
        if (s.an || !s.dia_danh) continue;
        const d = w.diaDanhById.get(s.dia_danh);
        if (!d || !LOAI_NOI_SINH[d.loai]) continue;
        let nuoc = '';
        try {
          const q = w.info(s.id)?.quocGia;
          nuoc = (q && w.tenQuocGia(q)) || '';
        } catch {
          /* slot lạ */
        }
        out.push({ id: d.id, ten: d.ten, loai: LOAI_NOI_SINH[d.loai], nuoc, dl: !!TEN_BAN_DO.dia_danh[d.id] });
      }
      return out.sort((a, b) => b.dl - a.dl || a.nuoc.localeCompare(b.nuoc, 'vi') || a.ten.localeCompare(b.ten, 'vi'));
    }
    const tenNoi = (id) => {
      const d = id && tt.game.env.world.diaDanhById.get(id);
      if (!d) return null;
      return dsNoiSinh().find((x) => x.id === id) ?? { id, ten: d.ten, loai: LOAI_NOI_SINH[d.loai] ?? '', nuoc: '' };
    };
    const bayVeNha = () => {
      try {
        const r = tt.state().run;
        if (r?.viTri) tt.core?.store?.flyTo?.(r.viTri);
      } catch {
        /* bản đồ chưa sẵn */
      }
    };
    function hienChonNoi(onChon) {
      const ds = dsNoiSinh();
      let loc = '';
      const hop = kit.modal({
        title: 'Nơi sinh kiếp sau',
        size: 'md',
        mount(el) {
          el.append(kit.input({ placeholder: 'Lọc theo tên, nước, loại…', onChange: (x) => { loc = String(x ?? '').toLowerCase(); ve(); } }));
          const khung = document.createElement('div');
          khung.style.cssText = 'max-height:340px;overflow-y:auto;margin-top:4px;border:1px solid var(--vien-muc, #0003);scrollbar-width:thin';
          el.append(khung);
          function ve() {
            khung.replaceChildren();
            for (const n of ds) {
              const chu = `${n.dl ? '★ ' : ''}${n.ten} · ${n.loai}${n.nuoc ? ` · ${n.nuoc}` : ''}`;
              if (loc && !chu.toLowerCase().includes(loc)) continue;
              const r = dongChu(chu, `padding:4px 8px;cursor:pointer${n.dl ? ';font-weight:600' : ''}`);
              r.addEventListener('mouseenter', () => { r.style.background = 'color-mix(in srgb, var(--chu-do, #8b2a1f) 12%, transparent)'; });
              r.addEventListener('mouseleave', () => { r.style.background = ''; });
              r.addEventListener('click', () => {
                onChon(n);
                hop.close();
              });
              khung.append(r);
            }
          }
          ve();
        },
        buttons: [{ text: 'Đóng' }],
      });
    }
    /** Phần Nơi sinh trong khối của mod ở Bến. */
    function veNoiSinh(el, veLai) {
      if (!moChonNoi()) {
        el.append(dongChu('Nơi sinh ra: khắc "Thiên mệnh: Chọn nước" ở tab Khắc vào chân linh để chọn đích danh thôn / thành sinh ra.', 'opacity:.8;line-height:1.45'));
        return;
      }
      const n = tenNoi(docNoi());
      el.append(kit.row({ label: 'Nơi sinh ra', value: n ? `${n.ten}${n.nuoc ? ` (${n.nuoc})` : ''}` : 'theo ô Nước sinh ra' }));
      if (n) el.append(dongChu('Nơi sinh chọn ở đây thay cho ô "Nước sinh ra" phía trên; giữ cho mọi kiếp tới khi bỏ.', 'opacity:.75;line-height:1.45'));
      const hang = document.createElement('div');
      hang.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;margin:6px 0 10px';
      hang.append(kit.button({ text: n ? 'Đổi nơi sinh' : 'Chọn nơi sinh…', kind: n ? 'phu' : 'chinh', onClick: () => hienChonNoi((x) => { ghiNoi(x.id); veLai(); }) }));
      if (n) hang.append(kit.button({ text: 'Bỏ nơi sinh', kind: 'nho', onClick: () => { ghiNoi(null); veLai(); } }));
      el.append(hang);
    }

    /** Hộp chọn võ hồn (danh sách có ô lọc, xếp theo phẩm, ghi giá). onChon(vh). */
    function hienChonVoHon(tieuDe, boQua, onChon) {
      const ds = [...VO_HON, ...docThem()].filter((v) => v.id !== boQua).sort((a, b) => b.pham - a.pham || a.ten.localeCompare(b.ten, 'vi'));
      let loc = '';
      const hop = kit.modal({
        title: tieuDe,
        size: 'md',
        mount(el) {
          el.append(kit.input({ placeholder: 'Lọc theo tên, loại, phẩm…', onChange: (x) => { loc = String(x ?? '').toLowerCase(); ve(); } }));
          const khung = document.createElement('div');
          khung.style.cssText = 'max-height:340px;overflow-y:auto;margin-top:4px;border:1px solid var(--vien-muc, #0003);scrollbar-width:thin';
          el.append(khung);
          function ve() {
            khung.replaceChildren();
            for (const v of ds) {
              const chu = `${v.ten} · ${tenPham(v)} · ${NHOM[v.nhom]} · ${GIA_DAT[v.pham]} điểm`;
              if (loc && !chu.toLowerCase().includes(loc)) continue;
              const r = dongChu(chu, 'padding:4px 8px;cursor:pointer');
              r.addEventListener('mouseenter', () => { r.style.background = 'color-mix(in srgb, var(--chu-do, #8b2a1f) 12%, transparent)'; });
              r.addEventListener('mouseleave', () => { r.style.background = ''; });
              r.addEventListener('click', () => {
                onChon(v);
                hop.close();
              });
              khung.append(r);
            }
          }
          ve();
        },
        buttons: [{ text: 'Đóng' }],
      });
    }

    /** Phẩm linh căn đang chọn ở Thiên mệnh của game (mod gọi là "Phẩm võ hồn"): { ten, gia } hoặc null. */
    const phamGame = () => {
      try {
        const meta = tt.state().meta;
        const g = meta?.thienMenh?.spiritRoot?.grade;
        if (!g || !(meta.moKhoa?.['mo_khoa.chon_linh_can'] > 0)) return null;
        const lc = tt.content?.linhCan?.get(`linh_can.${g}`);
        const gia = lc?.gia_chon ?? 0;
        if (!gia) return null;
        const pham = PHAM_THEO_LC[g];
        return { ten: pham != null ? PHAM[pham] : (lc?.ten ?? g), gia };
      } catch {
        return null;
      }
    };
    /** Bỏ chọn ô Phẩm võ hồn của Thiên mệnh (game không trừ điểm cho ô đó nữa). */
    const boPhamGame = () => {
      try {
        if (tt.state().meta?.thienMenh?.spiritRoot) tt.game.datThienMenh({ spiritRoot: undefined });
      } catch (e) {
        mod.log(`không bỏ được ô Phẩm võ hồn: ${e?.message ?? e}`);
      }
    };

    /** Khối Võ hồn kiếp sau, vẽ trong tab Kiếp tới của Bến Vong Xuyên. ve(): vẽ lại khối. */
    function veDatTruoc(el, ve) {
      const veLai = ve;
      const dat = docDat();
      const a = dat?.v1 ? timVH(dat.v1) : null;
      const b = dat?.v2 ? timVH(dat.v2) : null;
      const diem = tt.state().meta?.diemLuanHoi ?? 0;
      const gia = giaDat(a, b);
      // Gọn: chưa định sẵn thì chỉ một dòng + một nút; giá từng phẩm ghi trong hộp chọn
      el.append(dongChu(
        a
          ? `Điểm luân hồi chỉ trừ lúc thức tỉnh ở kiếp tới (chưa trừ bây giờ). Định sẵn thì không theo gia thế truyền thừa.`
          : `Không định sẵn: kiếp tới rút võ hồn như thường. Định sẵn tốn ${GIA_DAT.slice(1).map((g, i) => `${PHAM[i + 1]} ${g}`).join(', ')} điểm, trừ lúc thức tỉnh.`,
        'opacity:.8;line-height:1.45;margin-bottom:4px',
      ));
      const pg = phamGame();
      if (a) {
        el.append(
          kit.row({ label: 'Võ hồn chính', value: `${a.ten} (${tenPham(a)})` }),
          ...(b ? [kit.row({ label: 'Song sinh', value: `${b.ten} (${tenPham(b)})` })] : []),
          kit.row({ label: 'Giá / điểm đang có', value: `${gia} / ${diem}` }),
        );
        if (gia > diem) el.append(dongChu(`Chưa đủ điểm (thiếu ${gia - diem}): nếu vào kiếp bây giờ, võ hồn sẽ rút ngẫu nhiên và không trừ điểm. Chọn võ hồn rẻ hơn hoặc bỏ định sẵn.`, 'color:var(--do, #b3261e);line-height:1.45'));
        // Ô "Phẩm võ hồn" của Thiên mệnh (linh căn game) cũng trừ điểm mỗi kiếp: đã định sẵn thì ô đó thừa, trừ hai lần
        if (pg) el.append(dongChu(`Ô "Phẩm võ hồn" ở Thiên mệnh phía trên đang chọn ${pg.ten}: game trừ thêm ${pg.gia} điểm mỗi kiếp. Đã định sẵn võ hồn thì phẩm theo võ hồn định sẵn, ô đó thừa. Bấm "Bỏ chọn ô Phẩm võ hồn" để khỏi mất điểm hai lần.`, 'color:var(--do, #b3261e);line-height:1.45;margin-top:4px'));
      }
      const hang = document.createElement('div');
      hang.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;margin-top:6px';
      hang.append(kit.button({ text: a ? 'Đổi võ hồn chính' : 'Định sẵn võ hồn…', kind: a ? 'phu' : 'chinh', onClick: () => hienChonVoHon('Võ hồn chính kiếp sau', b?.id, (v) => { ghiDat({ v1: v.id, v2: b?.id }); boPhamGame(); veLai(); }) }));
      if (a && pg) hang.append(kit.button({ text: 'Bỏ chọn ô Phẩm võ hồn', kind: 'chinh', onClick: () => { boPhamGame(); veLai(); } }));
      if (a) hang.append(kit.button({ text: b ? 'Đổi võ hồn song sinh' : `Thêm song sinh (+${GIA_SONG_SINH})`, kind: 'phu', onClick: () => hienChonVoHon('Võ hồn thứ hai (song sinh)', a?.id, (v) => { ghiDat({ v1: a.id, v2: v.id }); veLai(); }) }));
      if (b) hang.append(kit.button({ text: 'Bỏ song sinh', kind: 'nho', onClick: () => { ghiDat({ v1: a.id }); veLai(); } }));
      if (a) hang.append(kit.button({ text: 'Bỏ định sẵn', kind: 'nho', onClick: () => { ghiDat(null); veLai(); } }));
      el.append(hang);
    }

    function veBang(el) {
      veBangChinh(el);
      el.append(dongChu('Võ hồn kiếp sau: định sẵn ở Bến Vong Xuyên, tab Kiếp tới.', 'opacity:.75;margin:10px 0 4px;line-height:1.45'));
      veTuThem(el);
    }

    // Bến Vong Xuyên không có chỗ cắm cho mod: chèn một nhóm (như .ben-nhom của game) vào cuối tab "Kiếp tới".
    // Game vẽ lại thì khối mất, MutationObserver (henAp) gọi lại hàm này để chèn lại. Phần tử kit tạo ngoài mount
    // nên tự destroy khi vẽ lại hay gỡ.
    let benKhoi = null;
    let benKit = [];
    const benDon = () => {
      for (const k of benKit) k.destroy?.();
      benKit = [];
    };
    function veBen() {
      if (!benKhoi) return;
      benDon();
      benKhoi.replaceChildren();
      const h = document.createElement('h2');
      h.textContent = 'Đấu La: nơi sinh và võ hồn kiếp sau';
      benKhoi.append(h);
      const than = document.createElement('div');
      than.style.cssText = 'padding:2px 2px 6px';
      benKhoi.append(than);
      veNoiSinh(than, veBen);
      veDatTruoc(than, veBen);
      benKit = [...than.querySelectorAll('*')].filter((x) => typeof x.destroy === 'function');
    }
    const benKy = () => {
      try {
        const m = tt.state().meta;
        return JSON.stringify([m?.diemLuanHoi, m?.thienMenh?.spiritRoot?.grade, docDat(), docNoi(), moChonNoi()]);
      } catch {
        return '';
      }
    };
    function apBenVongXuyen() {
      const hop = document.querySelector('.ben[role="dialog"]');
      const tab = hop?.querySelector('.ben-tab [aria-selected="true"], .ben-tab .dang-chon');
      const than = hop?.querySelector('.ben-than');
      const dung = !modTat && than && tab?.textContent.trim() === 'Kiếp tới';
      if (!dung) {
        if (benKhoi) {
          benDon();
          benKhoi.remove();
          benKhoi = null;
        }
        return;
      }
      if (benKhoi?.isConnected && benKhoi.parentElement === than) {
        // Điểm, định sẵn hay ô Phẩm võ hồn của game đổi thì vẽ lại khối cho đúng
        const ky = benKy();
        if (ky !== benKhoi.dataset.ky) {
          benKhoi.dataset.ky = ky;
          veBen();
        }
        return;
      }
      benDon();
      benKhoi?.remove();
      benKhoi = document.createElement('section');
      benKhoi.className = 'ben-nhom dl-vo-hon-kiep-sau';
      // Đặt ngay sau nhóm Thiên mệnh của game (chọn nước… vẫn ở trên cùng); không có nhóm đó thì đặt cuối
      const thienMenh = [...than.children].find((x) => x !== benKhoi && /^Thiên mệnh/.test(x.querySelector('h2,h3')?.textContent.trim() ?? ''));
      if (thienMenh) thienMenh.after(benKhoi);
      else than.append(benKhoi);
      benKhoi.dataset.ky = benKy();
      veBen();
    }

    function veBangChinh(el) {
      const run = tt.state().run;
      const d = duLieu();
      if (!run || !d?.voHon) {
        el.append(kit.empty('Chưa thức tỉnh võ hồn. Bắt đầu kiếp mới để thức tỉnh lúc 6 tuổi.'));
        return;
      }
      const nv = run.nhanVat;
      const vh = vhCua(d);
      const cg = nv.canhGioi;

      el.append(kit.section({ title: 'Võ hồn' }));
      el.append(
        ...(d.giaThe ? [kit.row({ label: 'Gia thế', value: `${d.giaThe.ho} (${d.giaThe.noi}) · ${CACH_TRUYEN[d.giaThe.cach]}` })] : []),
        kit.row({ label: 'Võ hồn', value: vh ? `${vh.ten} (${NHOM[vh.nhom]})` : d.voHon }),
        kit.row({ label: 'Phẩm', value: vh ? tenPham(vh) : '?' }),
        kit.row({ label: 'Hướng hợp (+15%)', value: tenHop(vh) }),
        kit.row({ label: 'Tiên thiên hồn lực', value: `${d.honLuc}${d.caiMenh ? ' (cải mệnh)' : ''}` }),
        ...(vhCua2(d) ? [
          kit.row({ label: 'Song sinh võ hồn', value: `${vhCua2(d).ten} (${NHOM[vhCua2(d).nhom]}, ${PHAM[vhCua2(d).pham]})` }),
          kit.row({ label: 'Hướng hợp võ hồn 2', value: tenHop(vhCua2(d)) }),
        ] : []),
        kit.row({ label: 'Cảnh giới', value: tenCap(nv) }),
      );
      if (cg >= 1 && cg <= 10) {
        const cap = capCua(nv);
        const dau = (cg - 1) * 10;
        el.append(kit.progress({ value: cap - dau, max: cg === 10 ? 9 : 10, label: `Tới cấp ${dau + (cg === 10 ? 9 : 10)}`, showValue: true, tone: binhCanh(nv) ? 'gold' : 'green' }));
      }
      const ly = lyDoChan(run);
      if (ly) el.append(dongChu(ly, 'margin:6px 0;opacity:.85;line-height:1.5'));

      el.append(kit.section({ title: `Hồn hoàn (${(d.vong ?? []).length}/9)` }));
      if (!(d.vong ?? []).length) el.append(dongChu('Chưa có vòng nào.', 'opacity:.7'));
      for (const [k, v] of (d.vong ?? []).entries()) {
        const h = document.createElement('div');
        h.style.cssText = 'display:flex;align-items:flex-start;gap:8px;margin:4px 0';
        const ky = kyCua(vh, d.vong, k);
        const chu = document.createElement('div');
        chu.style.cssText = 'flex:1;min-width:0';
        chu.append(
          dongChu(`Vòng ${k + 1}: ${mauVong(v.nam).ten}, ${so(v.nam)} năm${v.tu ? ` · ${v.tu}` : ''}`),
          dongChu(`Hồn kỹ: ${ky.ten} (${HUONG[ky.huong].ten}${ky.hop ? ', hợp võ hồn' : ''}, hồi ${ky.hoi} hiệp, ${Math.round(ky.phiTi * 100)}% hồn lực). ${moTaKy(ky)}`, 'font-size:.9em;opacity:.8;line-height:1.45'),
        );
        h.append(cham(v.nam), chu);
        el.append(h);
      }

      if (vhCua2(d)) {
        const vh2 = vhCua2(d);
        const vong2 = d.vong2 ?? [];
        el.append(kit.section({ title: `Hồn hoàn ${vh2.ten} (${vong2.length}/9)` }));
        if (!vong2.length) el.append(dongChu('Chưa có vòng nào. Võ hồn thiếu vòng so với võ hồn kia thì hấp thu bù được sau trận, không cần bình cảnh.', 'opacity:.7;line-height:1.45'));
        for (const [k, v] of vong2.entries()) {
          const h = document.createElement('div');
          h.style.cssText = 'display:flex;align-items:flex-start;gap:8px;margin:4px 0';
          const ky = kyCua(vh2, vong2, k);
          const chu = document.createElement('div');
          chu.style.cssText = 'flex:1;min-width:0';
          chu.append(
            dongChu(`Vòng ${k + 1}: ${mauVong(v.nam).ten}, ${so(v.nam)} năm${v.tu ? ` · ${v.tu}` : ''}`),
            dongChu(`Hồn kỹ: ${ky.ten} (${HUONG[ky.huong].ten}${ky.hop ? ', hợp võ hồn' : ''}, hồi ${ky.hoi} hiệp, ${Math.round(ky.phiTi * 100)}% hồn lực). ${moTaKy(ky)}`, 'font-size:.9em;opacity:.8;line-height:1.45'),
          );
          h.append(cham(v.nam), chu);
          el.append(h);
        }
      }

      // Hồn cốt: sáu vị trí đã dung hợp + kho
      const tc = d.thanCot ?? {};
      el.append(kit.section({ title: `Hồn cốt (${Object.keys(tc).length}/6)` }));
      for (const vt of VI_TRI_COT) {
        const c = tc[vt.id];
        el.append(kit.row({ label: vt.ten, value: c ? `${so(c.nam)} năm · ${vt.cong} +${phanTramCot(c.nam).toFixed(1)}%` : 'trống' }));
      }
      const kho = d.kho ?? [];
      if (kho.length) {
        el.append(dongChu(`Kho hồn cốt (${kho.length}/${KHO_COT_TOI_DA})`, 'font-weight:600;margin:8px 0 2px'));
        for (const [i, c] of kho.entries()) {
          const vt = viTriCot(c.vi);
          const cu = tc[c.vi];
          const h = document.createElement('div');
          h.style.cssText = 'display:flex;align-items:center;gap:8px;margin:4px 0;flex-wrap:wrap';
          const chu = document.createElement('div');
          chu.style.cssText = 'flex:1 1 160px;min-width:0';
          chu.append(
            dongChu(`${vt.ten} · ${so(c.nam)} năm`, 'font-weight:600'),
            dongChu(`${c.tu ? `${c.tu} · ` : ''}${vt.cong} +${phanTramCot(c.nam).toFixed(1)}%${cu ? ` (đang có ${so(cu.nam)} năm, khối cũ sẽ vỡ)` : ''}`, 'font-size:.9em;opacity:.8'),
          );
          h.append(
            chu,
            kit.button({ text: 'Dung hợp', kind: 'nho', disabled: cg < 1, tip: cg < 1 ? 'Chưa thành hồn sĩ' : undefined, onClick: () => { chay('dung_cot', { i }); veLai(); } }),
            kit.button({ text: 'Bỏ', kind: 'nho', onClick: () => { chay('bo_cot', { i }); veLai(); } }),
          );
          el.append(h);
        }
      }

      // Hồn hoàn vừa rơi còn chờ (hộp chọn bị đóng ngang, tải lại trang…)
      if (d.cho?.length && cg >= 1 && cg <= 9) {
        el.append(kit.section({ title: 'Hồn hoàn vừa rơi' }));
        veCho(el, hutHoan);
        el.append(kit.button({ text: 'Để tan', kind: 'phu', onClick: () => { chay('tan_hoan', {}); veLai(); } }));
      }
    }
  },
});
