# Khóa cân bằng cho mod

Sinh bởi `npm run export-mod-schema` (app/scripts/export-mod-schema.ts), không sửa tay. Bản JSON: `/mod/balance.json` của mỗi bản build.

Khóa dùng trong `balance:` của `mod.yaml` hoặc `mod.setBalance({...})` ở pha `boot` (gdd 60 §8.3). Dạng `module.TÊN`, thêm
`.trường` / `.chỉ_số` để đổi một phần tử của object / mảng (vd. `difficulty.DIFFICULTY.enemyHealth`, `combat.ENEMY_BASE_STAT.2`).
Giá trị phải cùng kiểu với giá trị hiện tại. Hằng dẫn xuất từ hằng khác không tự tính lại: đổi cả hai.

## admin

| Khóa | Giá trị | Ghi chú |
|---|---|---|
| `admin.ADMIN_TIERS` | `["mon_phai","tong_mon","dai_tong_mon"]` | Tầng thế lực theo thứ tự thấp → cao, khớp thứ tự các mảng "môn phái / tông môn / đại tông". |
| `admin.ADMIN_PULL` | `0.1` | Mỗi năm chỉ số kéo về mục tiêu chừng này khoảng cách. |
| `admin.RESERVE_YEARS` | `40` | Kho đủ `chi chuẩn × RESERVE_YEARS` năm thì Tài nguyên = 100. |
| `admin.CRISIS_LINE` | `15` | Chỉ số dưới mức này là đáy (khủng hoảng). |
| `admin.START_TREASURY_YEARS` | `20` | Kho khởi đầu khi lên ghế: chừng này năm chi chuẩn (Tài nguyên 50). |
| `admin.DEBT_POWER` | `2` | Nợ bổng lộc (kho cạn mà chi lớn hơn thu): mỗi năm Thế lực mất chừng này, hội trưởng lão hảo cảm −`DEBT_AFFINITY`. |
| `admin.DEBT_AFFINITY` | `1` |  |
| `admin.COUNCIL_PERIOD` | `5` |  |
| `admin.COUNCIL_MATTERS` | `[2,3]` |  |
| `admin.AUTO_GAIN` | `0.5` |  |
| `admin.TRUST_AFFINITY` | `50` |  |
| `admin.LOYAL_AFFINITY` | `70` |  |
| `admin.HOSTILE_AFFINITY` | `30` |  |
| `admin.VOTE_FOR_AFFINITY` | `3` |  |
| `admin.VOTE_AGAINST_AFFINITY` | `5` |  |
| `admin.ABSENT_REGENCY` | `3` |  |
| `admin.SUCCESSION_WAIT` | `3` |  |
| `admin.VOTE_CLEAR_MARGIN` | `2` |  |
| `admin.ABDICATE_AFFINITY` | `60` |  |
| `admin.ABDICATE_RETRY` | `20` |  |
| `admin.ABDICATE_LOSE_AFFINITY` | `10` | Thua phiếu thỉnh thoái vị: Tông Chủ hảo cảm với người chơi giảm chừng này. |
| `admin.VOTE_RIVAL_AFFINITY` | `10` | Thắng phiếu: đối thủ hảo cảm giảm chừng này. |
| `admin.USURP_PRESTIGE` | `10` |  |
| `admin.USURP_COUNCIL_AFFINITY` | `20` |  |
| `admin.NEW_HEAD_AFFINITY` | `50` | Ân huệ ngày lên ghế hợp lệ (tuyển, thoái vị, được chỉ định, phế rồi đặt): người trong hội trưởng lão hảo cảm với người chơi dưới mức này được nâng lên đúng mức này, để tín nhiệm không về 0 ngay lúc nhận tông. Đoạt vị không được. |
| `admin.USURP_EXILES` | `[1,2]` | Số người bỏ tông khi đoạt vị: [ít, nhiều]. |
| `admin.VOTE_FRIEND_AFFINITY` | `60` | Phiếu theo hảo cảm với người chơi: từ mức này là phiếu người chơi; dưới `VOTE_HOSTILE` là phiếu đối thủ. |
| `admin.VOTE_HOSTILE_AFFINITY` | `0` |  |
| `admin.HEAD_PEAK_SPEED` | `1.8` |  |
| `admin.HEAD_NO_GUARD_PRESTIGE` | `10` | Không về giữ núi khi tông bị vây (thư triệu): Uy danh, hội trưởng lão hảo cảm. |
| `admin.HEAD_NO_GUARD_AFFINITY` | `5` |  |
| `admin.HEAD_RULE_DIVISOR` | `10` | Chỉ Tông Chủ: điều nặng phạm môn quy trừ Uy danh = nặng ÷ chừng này. |
| `admin.UPKEEP` | `[50,130,350]` |  |
| `admin.BASE_INCOME` | `[30,60,120]` | Thu nền (điền trang, cống phàm) theo tầng: tông không có sản nghiệp vẫn không lỗ nặng (gdd 79 §6.4, chốt 2026-11-16). |
| `admin.SITE_INCOME` | `[15,30,60]` |  |
| `admin.HALL_INCOME` | `[20,40,80]` |  |
| `admin.TRIBUTE` | `[10,30,60]` | Cống chư hầu theo tầng chư hầu: [nhà, môn phái, tông môn]. |
| `admin.TRIBE_TRIBUTE` | `60` | Cống mỗi năm của tộc yêu làm chư hầu (linh thạch, × hệ số mức cống), kèm một yêu tài của tộc (gdd 85 §4). |
| `admin.TRIBE_DESTROY_P` | `-40` | Đánh vương đình bằng chiến dịch, kết cục "Phá vương đình": tộc mất chừng này hưng thịnh (kẹp sàn, gdd 85 §4). |
| `admin.TRIBE_UPKEEP` | `200` | Chi chuẩn mỗi năm của tộc: cố định (không nhân quy mô; `UPKEEP` là mảng theo tầng tông nên tầng `toc` sẽ ra 50). |
| `admin.HO_TOC_MIN_REALM` | `4` | Cảnh giới tối thiểu làm Hộ tộc (Nguyên Anh, ngang sàn ghế); thách đấu cũng từ cảnh giới này. |
| `admin.HO_TOC_DUEL_RETRY` | `20` | Thách đấu Hộ tộc ở tộc tôn kẻ mạnh: chờ chừng này năm giữa hai lần. |
| `admin.HO_TOC_DUEL_LOSE_REP` | `5` | Thua thách đấu: danh vọng tộc −chừng này. |
| `admin.TRIBE_HUNT_INCOME` | `6` | Săn chủ: thu = hệ số chức × chừng này mỗi năm; thu bộ lạc nhân thêm (1 + hệ số ÷ 20). |
| `admin.CAMP_INCOME` | `40` | Thu mỗi bộ lạc còn mỗi năm. |
| `admin.TRIBE_VASSAL_TRIBUTE` | `15` | Cống mỗi năm của mỗi tiểu tộc chư hầu của tộc mình. |
| `admin.TRIBE_CAMP_STAT` | `3` | Mục tiêu Tộc chúng: mỗi bộ lạc còn +chừng này, trần `TRIBE_CAMP_STAT_CAP`; Lãnh thổ: Hộ tộc ở vương đình +`TRIBE_COURT_STAY`; Uy thế: mỗi chư hầu là tộc +`TRIBE_VASSAL_PRESTIGE`. |
| `admin.TRIBE_CAMP_STAT_CAP` | `12` |  |
| `admin.TRIBE_COURT_STAY` | `5` |  |
| `admin.TRIBE_VASSAL_PRESTIGE` | `5` |  |
| `admin.CAMP_REBUILD_COST` | `2` | Dựng bộ lạc (việc làm ở thẻ Công trình): giá = chừng này × chi chuẩn, dựng chừng này năm. |
| `admin.CAMP_REBUILD_YEARS` | `3` |  |
| `admin.TRIBE_COURT_GROUND_STEP` | `0.05` | Vương đình: địa lợi khi bị đánh +chừng này mỗi cấp trên 1 (cộng vào hệ số `MANOR_GROUND_BONUS.toc`). |
| `admin.TRIBE_TRADE_MULT` | `[0.5,1,1.4]` | Núm Với nhân tộc (Đóng cửa / Giao thương / Thân người): hệ số thu Bãi đổi; khách tộc ở thôn trấn người × `TRIBE_HUMAN_VISIT_MULT` khi Thân người. |
| `admin.TRIBE_HUMAN_VISIT_MULT` | `1.5` |  |
| `admin.TRIBE_HUNT_MULT` | `[0.7,1,1.4]` | Núm Săn (Giữ rừng / Vừa / Săn rộng): hệ số thu bộ lạc; `lenh_san` nhắm tộc × `TRIBE_HUNT_LENH_SAN` khi Săn rộng. |
| `admin.TRIBE_HUNT_LENH_SAN` | `1.5` |  |
| `admin.TRIBE_STRONG_RIVAL_AFFINITY` | `3` | Kế ngôi Tôn kẻ mạnh: mỗi kỳ thiếu chủ hảo cảm −chừng này. |
| `admin.CROWN_LOSE_AFFINITY` | `15` | Lập thiếu chủ: người bị bỏ hảo cảm −chừng này; ứng viên từ cảnh giới Kết Đan. |
| `admin.CROWN_MIN_REALM` | `3` |  |
| `admin.SCALE_RATIO_RANGE` | `[0.5,2]` | Quy mô hiện tại / quy mô chuẩn của tầng (giữa khoảng `SCALE_TABLE`) nhân vào chi bổng lộc, kẹp trong khoảng này. |
| `admin.BUILD_UPKEEP` | `0.05` |  |
| `admin.BUILD_PARALLEL` | `2` |  |
| `admin.THRIFT_LOW_YEARS` | `5` | NPC đứng đầu dưới quyền Lão Tổ người chơi giữ kho (gdd 78 §10.2): cuối kỳ, kho dự tính tới cuối kỳ sau dưới chừng này năm chi chuẩn thì hạ núm tốn tiền (Bổng lộc Keo, Chiêu đệ tử bỏ Rộng, Sản phẩm Bán, Gia sản Tập trung). Tăng: hạ sớm hơn. |
| `admin.THRIFT_HIGH_YEARS` | `20` | Kho trên chừng này năm chi chuẩn thì NPC trả Bổng lộc về Vừa. |
| `admin.WITHDRAW_CAP` | `0.1` |  |
| `admin.WITHDRAW_AFFINITY` | `3` |  |
| `admin.WITHDRAW_PRESTIGE` | `2` |  |
| `admin.DEPOSIT_STEP` | `0.1` | Bỏ vào kho: hội trưởng lão +1 hảo cảm mỗi `DEPOSIT_STEP` (phần chi chuẩn năm), trần `DEPOSIT_CAP` mỗi kỳ. |
| `admin.DEPOSIT_CAP` | `5` |  |
| `admin.RECRUIT_COST` | `3` |  |
| `admin.RECRUIT_CANDIDATES` | `3` | Số ứng viên hiện ra khi chiêu hiền (gdd 79 §3.1): người chơi chọn một trong chừng này. |
| `admin.GENIUS_JOIN_CHANCE` | `0.3` |  |
| `admin.OFFICE_SLACK_AFFINITY` | `20` |  |
| `admin.DISMISS_AFFINITY` | `5` |  |
| `admin.APPOINT_AFFINITY` | `3` |  |
| `admin.CRISIS_MAX` | `2` | Số việc khủng hoảng tối đa mỗi kỳ. |
| `admin.PLOT_STREAK` | `2` | `lowStreak` từ mức này (kèm tín nhiệm không quá nửa) thì kỳ đó có hợp mưu. |
| `admin.VOTE_MAJORITY_PRESTIGE` | `3` | Quá nửa hội chống lựa chọn: Uy danh giảm chừng này. |
| `admin.CRISIS_POWER` | `8` | Khủng hoảng không gỡ (§8.3): Thế lực −`CRISIS_POWER` khi Tài nguyên đáy; hội trưởng lão hảo cảm theo chỉ số đáy. |
| `admin.CRISIS_COUNCIL_AFFINITY` | `{"wealth":-5,"defense":0,"power":0,"prestige":-8}` |  |
| `admin.CLAN_THEFT` | `0.1` | Phòng thủ đáy không gỡ, tông: chuyện thôn tính nhắm tông; nhà: trộm kho mất chừng này phần kho. |
| `admin.CRISIS_LOW_YEARS` | `10` | Thế lực đáy không gỡ (tông): `lowSince` coi như đã lùi chừng này năm. |
| `admin.RECRUIT_MAX_GAIN` | `25` | Lối gỡ `chieu_hien`: tốn `RECRUIT_COST` × chi chuẩn; nội dung đặt n tối đa chừng này. |
| `admin.FORMER_HEAD_AFFINITY` | `5` | Hợp mưu, kết cục Nhượng ghế: người trong tông mở đầu hảo cảm với Tiền Tông Chủ cộng chừng này. |
| `admin.SUPPRESS_PRESTIGE` | `10` | Trấn áp thắng: Uy danh −, người còn lại trong hội hảo cảm −; số đợt trận theo tầng [môn phái, tông môn, đại tông]. |
| `admin.SUPPRESS_AFFINITY` | `10` |  |
| `admin.SUPPRESS_WAVES` | `[1,2,2]` |  |
| `admin.LEAVE_FOLLOW_AFFINITY` | `70` | Rời tông: tông ghi thù mức này; người hảo cảm từ mức này đi theo. |
| `admin.ANCESTOR_PEAK_SPEED` | `2` |  |
| `admin.ANCESTOR_FREE_PICKS` | `2` |  |
| `admin.ANCESTOR_PICK_PERIOD` | `10` |  |
| `admin.PRESENCE_YEARS` | `5` |  |
| `admin.LECTURE_PERIOD` | `10` |  |
| `admin.LECTURE_YEARS` | `3` |  |
| `admin.LECTURE_BREAK_CHANCE` | `0.15` |  |
| `admin.DEPOSE_COOLDOWN` | `50` |  |
| `admin.SUMMONS_WINDOW` | `100` |  |
| `admin.HEIR_AFFINITY` | `10` | Người kế được chỉ định: hảo cảm +; người trong hội hảo cảm với người chơi dưới `HOSTILE_AFFINITY`: − chừng này. |
| `admin.HEIR_SNUB_AFFINITY` | `5` |  |
| `admin.DEPOSE_PRESTIGE` | `10` | Phế Tông Chủ NPC: Uy danh −, bất phục hội trưởng lão −, Tông Chủ cũ −, xác suất một người bất phục bỏ tông. |
| `admin.DEPOSE_UNREST_AFFINITY` | `15` |  |
| `admin.DEPOSE_FORMER_AFFINITY` | `40` |  |
| `admin.DEPOSE_EXILE_CHANCE` | `0.3` |  |
| `admin.SUMMONS_MISS_PRESTIGE` | `10` | Lỡ thư triệu đại sự: Uy danh −; kết cục mặc định vây núi: bên bị vây −sức. |
| `admin.SUMMONS_MISS_SIEGE_POWER` | `10` | Lão Tổ lỡ thư vây: kết cục mặc định, bên bị vây − chừng này sức (§10.7). |
| `admin.LECTURE_MAX_BREAKS` | `6` | Giảng đạo: người trong tông (thật) nhận lượt đột phá nhiều nhất chừng này mỗi lần (chặn quét cả tông). |
| `admin.CLAN_FOUND_KIN` | `3` |  |
| `admin.CLAN_UPKEEP` | `4` |  |
| `admin.CLAN_STEWARD_INCOME` | `4` |  |
| `admin.CLAN_ADULT_AGE` | `16` | Tuổi vào hội trưởng lão / giữ chức / làm trữ. |
| `admin.CLAN_START_P` | `40` |  |
| `admin.CLAN_START_TREASURY_YEARS` | `10` |  |
| `admin.CLAN_MIN_UPKEEP` | `20` | Chi chuẩn của nhà tối thiểu. |
| `admin.CLAN_KIN_POWER` | `3` | Con cháu đã tu: Nhân đinh +, trần; người Kết Đan+ thêm. |
| `admin.CLAN_KIN_POWER_CAP` | `30` |  |
| `admin.CLAN_ELITE_POWER` | `3` |  |
| `admin.CLAN_ELITE_PRESTIGE` | `5` |  |
| `admin.CLAN_ELITE_PRESTIGE_CAP` | `15` |  |
| `admin.CLAN_HOME_DEFENSE` | `5` | Gia Chủ ở thôn trấn của nhà: Phòng hộ +. |
| `admin.HEIR_LOSE_AFFINITY` | `15` | Lập trữ: người mất trữ hảo cảm −. |
| `admin.DISPUTE_GAP` | `2` | Tranh đích: người tranh hơn trữ từ chừng này tiểu cảnh giới, hảo cảm với người chơi dưới `LOYAL_AFFINITY`; mỗi cặp một lần mỗi chừng này kỳ. |
| `admin.DISPUTE_COOLDOWN_TERMS` | `3` |  |
| `admin.MARRIAGE_HOLD_TERMS` | `2` | Hôn sự "Sắp đặt": con cháu đã được đưa lên nghị sự xin kết duyên thì nghỉ xin chừng này kỳ. |
| `admin.LEGIT_WEAK_GAP` | `1` | Con đích yếu quá xa: con thứ hơn từ chừng này đại cảnh giới. |
| `admin.CLAN_HEIR_MIN_REALM` | `1` | Đại cảnh giới tối thiểu của Lão Tổ gia tộc kế vị: Luyện Khí. |
| `admin.DOJO_SPEED` | `0.1` | Diễn võ trường: tốc độ tu của con cháu ở thôn trấn của nhà × (1 + hệ số × cấp) (§9.3). |
| `admin.SHRINE_AFFINITY` | `1` | Gia từ: mỗi kỳ nghị sự nhà, con cháu hảo cảm + hệ số × cấp (§9.3). |
| `admin.FOUND_GAP` | `30` | Khoảng cách tối thiểu từ ô khai sơn / sơn môn NPC lập mới tới mọi sơn môn còn sống (kèm bán kính lãnh địa của tông đó; §2.3). |
| `admin.TERRITORY_RADIUS` | `{"mon_phai":22,"tong_mon":45,"dai_tong_mon":70}` | Bán kính lãnh địa của lớp phủ tông theo tầng (tông gốc đọc `lanh_dia_ban_kinh` trên bản đồ). |
| `admin.HOLDING_BASE_INCOME` | `{"vein":40,"mine":30,"herb":25,"market":30,"ore":15,"garden":12,"field":10}` | Thu gốc mỗi năm theo loại; thu thật nhân `HOLDING_TIER_MULT` theo tầng chủ. |
| `admin.HOLDING_TIER_MULT` | `{"mon_phai":1,"hao_toc":1,"tieu_gia_toc":1,"tong_mon":2,"gia_toc":2,"dai_tong_mon":4,"the_gia":4}` | Hệ số theo tầng chủ: môn phái / hào tộc / tiểu gia tộc 1, tông môn / gia tộc 2, đại tông / thế gia 4. |
| `admin.HOLDING_CAP` | `{"mon_phai":2,"tong_mon":3,"dai_tong_mon":6,"hao_toc":1,"tieu_gia_toc":1,"gia_toc":2,"the_gia":3}` | Trần số sản nghiệp theo tầng; tầng không có trong bảng (hội, hoàng tộc) không giữ. |
| `admin.CLAN_HOLDING_RADIUS` | `40` | Bán kính nhận sản nghiệp quanh thành của nhà (tông dùng bán kính lãnh địa). |
| `admin.HOLDING_CLAIM_CHANCE` | `0.1` | Thế lực NPC dưới trần, có sản nghiệp vô chủ trong bán kính: mỗi nhịp chừng này xác suất lấy một cái. |
| `admin.HOLDING_FIRST_RADIUS_MUL` | `1.5` | Gán đầu kiếp vòng 1: mỗi thế lực lấy một sản nghiệp gần nhất trong bán kính × hệ số này, trước khi lấp tới trần (gdd 79 §6.2). |
| `admin.WILD_HOLDING_SHARE` | `0.25` | Tỉ lệ ô hoang dã hợp loại (núi / đỉnh, cốc / rừng, đồng / đầm) thành sản nghiệp nhỏ, chọn theo seed (gdd 79 §6.1b). |
| `admin.CLAIM_COST` | `3` | Người chơi chiếm sản nghiệp vô chủ: giá = chừng này × chi chuẩn; dựng chừng này năm. |
| `admin.CLAIM_YEARS` | `1` |  |
| `admin.HOLDING_OFFICE_BASE` | `0.8` | Ngoại vụ (tông) / Quản sự (nhà) nhân thu sản nghiệp × (`HOLDING_OFFICE_BASE` + hệ số chức ÷ `HOLDING_OFFICE_DIV`). |
| `admin.HOLDING_OFFICE_DIV` | `25` |  |
| `admin.HOLDING_VEIN_POWER` | `3` | Mục tiêu Thế lực / Nhân đinh: +mỗi linh mạch, trần; Uy danh / Danh vọng: +mỗi phường thị. |
| `admin.HOLDING_VEIN_POWER_CAP` | `9` |  |
| `admin.HOLDING_MARKET_PRESTIGE` | `2` |  |
| `admin.HOLDING_NPC_P` | `1` | Thế lực NPC: mỗi sản nghiệp cộng `p` chừng này ở nhịp khi `p` còn dưới `HOLDING_NPC_P_BELOW`, tổng không quá `HOLDING_NPC_P_CAP`. |
| `admin.HOLDING_NPC_P_BELOW` | `50` |  |
| `admin.HOLDING_NPC_P_CAP` | `3` |  |
| `admin.TRESPASS_CHANCE` | `0.35` | Đào / hái ở sản nghiệp người khác (§6.6): xác suất bị bắt gặp mỗi chỗ mỗi năm; phí theo loại (× hệ số tầng chủ); người của chủ thu hoạch × `OWNER_YIELD`. |
| `admin.TRESPASS_FEE` | `{"vein":30,"mine":20,"herb":15,"market":20,"ore":8,"garden":6,"field":5}` |  |
| `admin.OWNER_YIELD` | `1.2` |  |
| `admin.FOUND_REALM` | `4` | Cảnh giới tối thiểu khai sơn (Nguyên Anh); đường có người theo hạ còn `TIER_HEAD_FLOOR.mon_phai` (Kết Đan). |
| `admin.FOUND_COST` | `{"wild":500,"cave":300,"ruin":150}` | Giá dựng (mất hẳn) theo đường; kho khởi đầu = `FOUND_TREASURY_YEARS` năm chi chuẩn môn phái. |
| `admin.FOUND_TREASURY_YEARS` | `5` |  |
| `admin.FOUND_YEARS` | `{"wild":3,"cave":2,"ruin":1}` | Năm dựng theo đường (thời gian trôi như bế quan). |
| `admin.RUIN_MIN_YEARS` | `1` | Phế tích phải bỏ hoang ít nhất chừng này năm mới dựng lại được. |
| `admin.FOUND_P` | `40` | Hưng thịnh `p` lúc lập. |
| `admin.FOUND_PRESTIGE` | `{"wild":20,"cave":20,"ruin":10}` | Uy danh khởi theo đường; mỗi người theo ≥ Kết Đan +`FOUND_FOLLOWER_PRESTIGE`, trần `FOUND_FOLLOWER_PRESTIGE_CAP`. |
| `admin.FOUND_FOLLOWER_PRESTIGE` | `3` |  |
| `admin.FOUND_FOLLOWER_PRESTIGE_CAP` | `15` |  |
| `admin.FOUND_GROWTH` | `0.3` | Quy mô đệ tử khởi (so chuẩn tầng, 0–1); đường `ruin`: đệ tử cũ quay về. |
| `admin.FOUND_GROWTH_RUIN` | `0.4` |  |
| `admin.GROWTH_RATE` | `[0.06,0.03,0.01]` | Mỗi năm `growth` +`GROWTH_RATE[mức chiêu đệ tử]` × (0,5 + Uy danh ÷ 100). Mức theo núm Chiêu đệ tử: Rộng, Chọn lọc, Chỉ thiên tài. |
| `admin.FADE_GROWTH` | `0.1` | Cuối kỳ không còn người thật nào và `growth` không quá mức này thì tông tan. |
| `admin.GROWTH_CRISIS` | `0.1` | Khủng hoảng Tài nguyên không gỡ: `growth` −; tụt khỏi tầng thấp nhất: `growth` −; lên tầng: `growth` × `GROWTH_ASCEND_MUL`, sàn `GROWTH_ASCEND_MIN`. |
| `admin.GROWTH_DECLINE` | `0.2` |  |
| `admin.GROWTH_ASCEND_MUL` | `0.6` |  |
| `admin.GROWTH_ASCEND_MIN` | `0.3` |  |
| `admin.FOLLOWER_WAIT` | `30` | Người theo: chờ tối đa chừng này năm; hảo cảm dưới `FOLLOWER_KEEP_AFFINITY` thì tản đi. |
| `admin.FOLLOWER_KEEP_AFFINITY` | `50` |  |
| `admin.INVITE_AFFINITY` | `50` | Mời vào tông: hảo cảm tối thiểu, năm chờ mời lại sau khi bị từ chối; xác suất nhận `INVITE_BASE` + (hảo cảm − `INVITE_AFFINITY`) ÷ 100 + tính cách. |
| `admin.INVITE_RETRY` | `10` |  |
| `admin.INVITE_BASE` | `0.3` |  |
| `admin.INVITE_TRAIT_CARING` | `0.15` |  |
| `admin.INVITE_TRAIT_HERMIT` | `-0.2` |  |
| `admin.INVITE_GREEDY_WEALTH` | `50` | Tính cách `loi_dung` chỉ nhận khi Tài nguyên tông ≥ mức này. |
| `admin.PROMOTE_AFFINITY` | `50` | Thăng ghế: người thật `core_disciple` lên Kết Đan vào ghế `elder` trống khi hảo cảm ≥ mức này. |
| `admin.ASCEND_COST` | `10` | Nâng tầng chủ động (§5): giá = `ASCEND_COST` × chi chuẩn tầng mới; Uy danh / Danh vọng cộng sau đại điển. |
| `admin.ASCEND_PRESTIGE` | `10` |  |
| `admin.ASCEND_RULES` | `{"mon_phai":{"to":"tong_mon","min":{"power":70,"prestige":50},"hold":2},"tong_mon":{"to":"dai_tong_mon","min":{"power":80,"prestige":60,"defense":50},"hold":3},"hao_toc":{"to":"tieu_gia_toc","min":{"power":50,"prestige":30},"hold":2},"tieu_gia_toc":{"to":"gia_toc","min":{"power":60,"prestige":45},"hold":2},"gia_toc":{"to":"the_gia","min":{"power":70,"prestige":60,"defense":50},"hold":3}}` |  |
| `admin.ADMIN_KINDS` | `{"sect":{"base":{"power":25,"defense":15,"prestige":20},"offices":{"law":{"stat":"prestige","trait":"nghiem"},"alchemy":{"income":true,"trait":"an_y","craft":"luyen_dan"},"forge":{"income":true,"trait":"an_y","craft":"luyen_bao"},"outer_affairs":{"stat":"prestige","trait":"loi_dung"},"teaching":{"stat":"power","trait":"che_cho"},"defense":{"stat":"defense","trait":"nghiem","craft":"tran_phap"}},"policies":{"stipend":{"levels":3,"def":1,"stat":{"power":[-5,0,3]},"upkeep":[0.7,1,1.4],"affinity":[-3,0,3]},"recruit":{"levels":3,"def":1,"stat":{"power":[5,0,-3],"prestige":[-3,0,3]},"upkeep":[1.15,1,1]},"rules":{"levels":3,"def":1,"stat":{"prestige":[-4,0,4],"defense":[-3,0,3]},"affinity":[2,0,-2],"verdict":[0.5,1,2]},"library":{"levels":3,"def":1,"stat":{"power":[-3,0,5],"prestige":[2,0,-2]},"library":[-1,0,1]},"goods":{"levels":3,"def":0}},"works":{"ward_array":{"max":5,"costMul":3,"yearsBase":2,"stat":{"defense":8},"start":[1,2,3],"focus":{"bastion":{"stat":{"defense":2}},"maze":{"perk":{"maze":0.08}}}},"site":{"max":4,"costMul":2,"yearsBase":1,"incomeByTier":[15,30,60],"start":[1,1,2],"focus":{"sell":{"income":0.15},"supply":{"incomeMult":0.5,"mark":"supply"}}},"library":{"max":3,"costMul":3,"yearsBase":2,"stat":{"power":4},"start":[0,1,2],"focus":{"teach":{"stat":{"power":2}},"secret":{"stat":{"prestige":2},"mark":"secret"}}},"gather_array":{"max":3,"costMul":4,"yearsBase":3,"stat":{"power":4},"start":[0,0,1],"focus":{"sect":{"stat":{"power":2}},"peak":{"perk":{"peak":0.05}}}},"main_hall":{"max":3,"costMul":2,"yearsBase":2,"stat":{"prestige":5},"start":[0,1,2],"focus":{"awe":{"stat":{"prestige":2}},"council":{"perk":{"autoGain":0.15}}}}}},"clan":{"base":{"power":10,"defense":10,"prestige":10},"offices":{"steward":{"income":true,"trait":"an_y"},"warden":{"stat":"defense","trait":"nghiem","craft":"tran_phap"},"tutor":{"stat":"power","trait":"che_cho"},"envoy":{"stat":"prestige","trait":"loi_dung"}},"policies":{"inherit":{"levels":2,"def":0,"stat":{"power":[0,3]},"group":{"legit":[0,-3]}},"estate":{"levels":2,"def":0,"stat":{"defense":[0,-3]},"income":[1,0.9],"group":{"all":[0,3]},"matterWeight":{"nghi_su.phan_gia":[1.5,0.3],"nghi_su.con_thu_bat_man":[1.5,1]}},"marriage":{"levels":2,"def":0,"stat":{"prestige":[4,0]},"group":{"adult":[-2,0]}},"lineage":{"levels":2,"def":0,"stat":{"power":[0,5],"prestige":[2,-2]},"group":{"cadet":[-2,0]}},"goods":{"levels":3,"def":0}},"works":{"manor":{"max":4,"costMul":4,"yearsBase":1,"stat":{"defense":8},"start":[1,1,1],"focus":{"fort":{"stat":{"defense":2}},"guest":{"stat":{"prestige":2},"perk":{"guest":0.05}}}},"field":{"max":4,"costMul":3,"yearsBase":1,"income":20,"start":[1,1,1],"focus":{"sell":{"income":0.15},"herb":{"incomeMult":0.5,"mark":"herb"}}},"shop":{"max":3,"costMul":3,"yearsBase":1,"income":25,"start":[0,0,0],"focus":{"tavern":{"stat":{"prestige":2},"incomeMult":0.8},"teahouse":{"stat":{"prestige":2},"incomeMult":0.8},"inn":{"stat":{"prestige":2},"incomeMult":0.8},"general_store":{"income":0.15},"auction_house":{"income":0.25,"tiers":["the_gia"],"fallback":"general_store"},"clinic":{"incomeMult":0.8,"goodsSell":0.1},"apothecary":{"incomeMult":0.8,"goodsSell":0.1},"smithy":{"incomeMult":0.8,"goodsSell":0.1}}},"dojo":{"max":3,"costMul":3,"yearsBase":2,"stat":{"power":5},"start":[0,0,0],"focus":{"drill":{"perk":{"drill":0.05}},"spar":{"stat":{"power":2}}}},"shrine":{"max":2,"costMul":5,"yearsBase":2,"stat":{"prestige":5},"start":[0,0,0]}}},"tribe":{"base":{"power":25,"defense":15,"prestige":20},"offices":{"hunt":{"income":true,"trait":"an_y"},"patrol":{"stat":"defense","trait":"nghiem"},"rite":{"stat":"power","trait":"che_cho"},"tribe_envoy":{"stat":"prestige","trait":"loi_dung"}},"policies":{"tribe_relations":{"levels":3,"def":1,"stat":{"defense":[4,0,-3],"prestige":[3,0,-2]}},"tribe_hunt":{"levels":3,"def":1,"stat":{"power":[3,0,-4]}},"tribe_succession":{"levels":2,"def":0,"stat":{"power":[0,3]}}},"works":{"tribe_court":{"max":4,"costMul":3,"yearsBase":2,"stat":{"defense":8},"start":[2]},"bazaar":{"max":3,"costMul":2,"yearsBase":1,"income":30,"start":[1]},"shift_terrace":{"max":3,"costMul":3,"yearsBase":2,"stat":{"power":5},"start":[1]},"ancestral_hall":{"max":2,"costMul":4,"yearsBase":2,"stat":{"prestige":5},"start":[0]}}}}` |  |
| `admin.OFFICE_REALM_POINTS` | `[2,4,6]` | Hệ số chức theo chênh cảnh giới so với sàn ghế `elder` (§5.2): thấp hơn / bằng / cao hơn một đại cảnh giới trở lên. |
| `admin.OFFICE_TRAIT_POINTS` | `2` |  |
| `admin.OFFICE_CRAFT_POINTS` | `2` |  |
| `admin.OFFICE_CRAFT_MIN_LEVEL` | `2` | Nghề hợp chỉ tính từ bậc nghề này. |
| `admin.OFFICE_GREEDY_PENALTY` | `1` |  |
| `admin.OFFICE_SLACK_FACTOR` | `0.5` |  |
| `admin.OFFICE_MAX` | `10` |  |
| `admin.ELDER_POWER_EACH` | `2` | Người có ghế (trưởng lão trở lên) vượt khoảng cảnh giới ghế: Thế lực +2 mỗi người, trần. |
| `admin.ELDER_POWER_CAP` | `6` |  |
| `admin.ANCESTOR_DEFENSE` | `8` | Lão Tổ (NPC) tọa trấn: Phòng thủ mục tiêu cộng. |
| `admin.GRAND_TOURNAMENT_PRESTIGE` | `5` | Đầu bảng Vạn Tông Đại Hội gần nhất: Uy danh mục tiêu cộng. |
| `admin.TITLE_UY_DANH_MAX` | `3` | Danh hiệu thế lực (gdd 87 §2.3): mỗi hiệu cộng mục tiêu Uy danh / Danh vọng tối đa chừng này (chỉ validator đọc, không trần tổng). |
| `admin.SIEGE_DEFENSE_MULT` | `0.4` | Vây núi: Phòng thủ nhân hệ số này thay `SECT_DEFENSE_BONUS` (§4.5). |
| `admin.HALL_DEFENSE_WAVES` | `1` | Hộ pháp đường (Trưởng lão, chưa lên đỉnh): bên bị vây cộng thêm sức (đơn vị như `SECT_DEFENSE_WAVE_BONUS`) này lần. |
| `admin.FOCUS_SWITCH_COST` | `0.5` | Đổi hướng: giá = `FOCUS_SWITCH_COST` × giá cấp hiện tại, `FOCUS_SWITCH_YEARS` năm (chiếm một suất dựng, có chi duy trì). |
| `admin.FOCUS_SWITCH_YEARS` | `2` |  |
| `admin.GOODS_RATE` | `0.04` | Tông: món mỗi năm mỗi điểm hệ số chức Đan / Khí đường; hướng Cấp các đường thêm `GOODS_SUPPLY_RATE` × (cấp nơi đặc trưng − 1) mỗi đường. |
| `admin.GOODS_SUPPLY_RATE` | `0.1` |  |
| `admin.CLAN_GOODS_RATE` | `0.15` | Nhà: linh điền Dưỡng dược ra `CLAN_GOODS_RATE` × (cấp − 1) × (1 + hệ số Quản sự ÷ 20) món mỗi năm. |
| `admin.CLAN_GOODS_PHAM` | `{"hao_toc":2,"tieu_gia_toc":3,"gia_toc":4,"the_gia":5}` | Trần phẩm đan của nhà theo tầng nhà. |
| `admin.GOODS_CAP` | `{"mon_phai":6,"hao_toc":6,"tong_mon":10,"tieu_gia_toc":10,"gia_toc":10,"dai_tong_mon":16,"the_gia":16}` | Trần kho sản phẩm theo tầng (tông và nhà). |
| `admin.GOODS_SELL_MULT` | `1` | Bán sản phẩm: kho += giá × `TY_LE_BAN` × `GOODS_SELL_MULT`. |
| `admin.GOODS_ISSUE_POWER` | `1` | Phát: mục tiêu Thế lực / Nhân đinh +`GOODS_ISSUE_POWER` mỗi món phát kỳ trước, trần theo tông / nhà; hội trưởng lão (con cháu) hảo cảm +`GOODS_ISSUE_AFFINITY` mỗi kỳ có phát. |
| `admin.GOODS_ISSUE_CAP` | `{"sect":6,"clan":5}` |  |
| `admin.GOODS_ISSUE_AFFINITY` | `1` |  |
| `admin.GOODS_SIEGE_DEF` | `2` | Bị vây / bị đánh phủ: Phòng thủ (Phòng hộ) tạm +`GOODS_SIEGE_DEF` mỗi món dự trữ, trần `GOODS_SIEGE_DEF_CAP`; xong tiêu một nửa (làm tròn lên). |
| `admin.GOODS_SIEGE_DEF_CAP` | `10` |  |
| `admin.GOODS_TAKE_MULT` | `1` | Người chơi lấy món dự trữ về: giá = giá gốc × `GOODS_TAKE_MULT`, tối đa `GOODS_TAKE_CAP` món mỗi kỳ nghị sự. |
| `admin.GOODS_TAKE_CAP` | `3` |  |
| `admin.WARD_ARRAY_DISCOUNT_TRAN` | `0.2` | Tông `tran` (phái trận) xây Hộ sơn đại trận rẻ hơn. |
| `admin.ONE_OFF` | `{"seatLost":{"power":-3},"siegeWon":{"prestige":8},"siegeHeld":{"prestige":5},"siegeLost":{"prestige":-10,"power":-10,"defense":-15},"discipleTraitor":{"prestige":-2},"discipleKilled":{"prestige":-2},"tournamentWin":{"prestige":3},"lecture":{"power":5}}` | Việc một lần theo biến cố (§4.2): [Thế lực, Phòng thủ, Uy danh]. |
| `admin.MANOR_REALM` | `2` | Cảnh giới tối thiểu mua phủ lập nhà (Trúc Cơ). |
| `admin.MANOR_COST` | `{"thon":150,"tran":300,"thanh":600,"kinh_do":1500}` | Giá mua phủ theo loại thành (`thon` / `tran` / `thanh` / `kinh_do`): giá theo nơi bán, không theo cảnh giới người chơi. Kho khởi đầu như hào tộc mọc từ con cháu (`CLAN_START_TREASURY_YEARS`). |
| `admin.BRANCH_CAP` | `{"hao_toc":0,"tieu_gia_toc":1,"gia_toc":2,"the_gia":4}` | Số chi nhánh tối đa theo tầng nhà (hào tộc chưa mở được). |
| `admin.BRANCH_COST` | `6` | Mở chi nhánh: giá = `BRANCH_COST` × chi chuẩn nhà, dựng `BRANCH_YEARS` năm (tính vào `BUILD_PARALLEL`). |
| `admin.BRANCH_YEARS` | `2` |  |
| `admin.BRANCH_INCOME` | `30` | Mỗi chi nhánh đã dựng xong: thu `BRANCH_INCOME` × hệ số tầng nhà, Danh vọng +`BRANCH_PRESTIGE`; không có người giữ thì thu × `BRANCH_NO_KEEPER_MULT`. |
| `admin.BRANCH_PRESTIGE` | `3` |  |
| `admin.BRANCH_NO_KEEPER_MULT` | `0.5` |  |
| `admin.BRANCH_KEEPER_REALM` | `2` | Người giữ chi nhánh: cảnh giới tối thiểu (Trúc Cơ). |
| `admin.WAR_RANK` | `{"hao_toc":0,"tieu_gia_toc":1,"mon_phai":1,"gia_toc":2,"tong_mon":2,"the_gia":3,"dai_tong_mon":3,"toc":3}` | Hạng chiến tranh của tầng (so tầng địch với mình): hào tộc 0 · tiểu gia tộc / môn phái 1 · gia tộc / tông môn 2 · thế gia / đại tông 3. |
| `admin.WAR_COOLDOWN_COUNCILS` | `1` | Nghỉ sau chiến dịch trước khi tuyên chiến thế lực khác: số kỳ nghị sự (kỳ = `COUNCIL_PERIOD` × hệ số cảnh giới năm). |
| `admin.WAR_REMATCH_COUNCILS` | `2` | Nghỉ trước khi đánh lại đúng đối thủ vừa đánh: số kỳ nghị sự (góp ý người chơi 2026-11-28: Hóa Thần nghỉ chung 80 năm quá lâu). |
| `admin.WAR_COST` | `3` | Phí khai chiến = `WAR_COST` × chi chuẩn; quân phí mỗi năm = `WAR_UPKEEP` × chi chuẩn suốt chiến dịch. |
| `admin.WAR_UPKEEP` | `0.3` |  |
| `admin.WAR_YEARS` | `4` | Số năm của một chiến dịch. |
| `admin.WAR_NO_PRETEXT_PRESTIGE` | `10` | Không cớ: Uy danh / Danh vọng trừ chừng này; mỗi đồng minh có xác suất `ALLY_DESERT_CHANCE` về trung lập. |
| `admin.ALLY_DESERT_CHANCE` | `0.5` |  |
| `admin.PRETEXT_YEARS` | `30` | Cớ chỉ tính việc trong chừng này năm. |
| `admin.COUNTER_CHANCE` | `0.3` | Án binh bị phản công: xác suất địch lấy một sản nghiệp của mình. |
| `admin.WAR_LEADER_DEATH` | `0.2` | "Giao người": người cầm quân (thua) / người có ghế của địch (thắng) chết thật với xác suất này. |
| `admin.WAR_DECISIVE_SCORE` | `2` | Thế trận (bên tấn công) tối thiểu để mở trận quyết định / để thắng khi hết hạn. |
| `admin.WAR_LOSE_SCORE` | `-2` | Thế trận ≤ ngưỡng này lúc hết hạn thì thua. |
| `admin.INDEMNITY` | `[2,3,4,5]` | Bồi thường theo `WAR_RANK` địch (bậc linh thạch, `linhThachBac`). |
| `admin.TRUCE_YEARS` | `30` | Đình chiến sau hòa ước (năm); xin hòa khi thế trận 0 được nhận với xác suất `PEACE_EVEN_CHANCE`. |
| `admin.PEACE_EVEN_CHANCE` | `0.5` |  |
| `admin.WAR_DECISIVE_WAIT` | `2` | Trận quyết định "Tự tay": số năm chờ người chơi đánh xong (quá hạn thì giao người). |
| `admin.WAR_STRONG_LINE` | `0.6` | Chữ "Sức ta trội / hai bên ngang / ta kém": ngưỡng tỉ lệ thắng. |
| `admin.WAR_WEAK_LINE` | `0.4` |  |
| `admin.WAR_REALM_EDGE` | `0.05` | Tỉ lệ thắng "Giao người" = sức ta / (ta + địch) + chênh cảnh giới × `WAR_REALM_EDGE`, kẹp trong khoảng này. |
| `admin.WAR_WIN_CLAMP` | `[0.1,0.9]` |  |
| `admin.WAR_DEFENSE_MULT` | `0.2` | Phòng thủ cộng vào sức chiến dịch của bên người chơi khi thủ (trận thường / trận quyết định). |
| `admin.WAR_BATTLE_PRESTIGE` | `1` | Mỗi trận thắng / thua: Uy danh cộng thẳng. |
| `admin.WAR_WIN_ONE_OFF` | `{"prestige":8,"power":3}` | Thắng chiến dịch: Uy danh, Thế lực cộng; thua: Uy danh, Thế lực trừ (như vây núi thua gdd 78 §4.2). |
| `admin.WAR_LOSE_ONE_OFF` | `{"prestige":-10,"power":-8}` |  |
| `admin.LOYALTY_FORCED` | `30` | Lòng trung chư hầu khởi khi bị ép (gdd 80 §3.2). |
| `admin.VASSAL_SURE_LOYALTY` | `70` | Chư hầu của người chơi lòng trung ≥ mức này chắc vào giúp, < mức dưới không bao giờ (§2.3). |
| `admin.VASSAL_NEVER_LOYALTY` | `30` |  |
| `admin.ALLY_CUT_PRESTIGE` | `3` | Cắt đồng minh: Uy danh trừ. |
| `admin.PEACE_OFFER_YEARS` | `1` | Hạn việc gấp xin hòa (năm). |
| `admin.GUEST_POWER` | `15` | Sức khách khanh Kết Đan cộng vào sức chiến dịch / vây núi (gdd 80 §5.1); các cảnh giới khác nhân `GUEST_POWER_MULT` (Trúc Cơ ×0,5 · Kết Đan ×1 · Nguyên Anh ×2 · Hóa Thần ×4 = 8 · 15 · 30 · 60). |
| `admin.GUEST_POWER_MULT` | `[0,0,0.5,1,2,4]` |  |
| `admin.LOYALTY_SUBMIT` | `55` | Chư hầu của người chơi (gdd 80 §3, §10). Lòng trung khởi theo đường vào: chiêu hàng / xin nương nhờ / có sẵn khi lên ghế; xin nương nhờ mà "đòi thêm" thì khởi `LOYALTY_PLEA_GREEDY`. |
| `admin.LOYALTY_PLEA` | `70` |  |
| `admin.LOYALTY_PLEA_GREEDY` | `50` |  |
| `admin.LOYALTY_INHERITED` | `60` |  |
| `admin.TRIBUTE_MULT` | `[0.5,1,1.5]` | Cống nhẹ / vừa / nặng nhân `TRIBUTE` (theo tầng chư hầu). |
| `admin.LOYALTY_UNREST` | `30` | Lòng trung dưới mức này: kỳ nghị sự có việc bất phục; bất phục liền `UNREST_REBEL_TERMS` kỳ thì phản. |
| `admin.UNREST_REBEL_TERMS` | `2` |  |
| `admin.REBEL_DEFECT` | `0.5` | Phản: xác suất đổi sang làm chư hầu của thế lực thù người chơi mạnh hơn; Uy danh trừ. |
| `admin.REBEL_PRESTIGE` | `5` |  |
| `admin.LOYALTY_BASE` | `50` | Mục tiêu lòng trung (gdd 80 §3.4): nền, cống nhẹ / vừa / nặng, Thế lực của mình ≥ / ≤ ngưỡng, khác phe, mình thù thế lực chư hầu thông gia / đồng minh. |
| `admin.LOYALTY_TRIBUTE_GOAL` | `[15,0,-20]` |  |
| `admin.LOYALTY_POWER_GOAL` | `{"high":60,"low":30,"highBonus":10,"lowBonus":-15}` |  |
| `admin.LOYALTY_CREED_GOAL` | `-10` |  |
| `admin.LOYALTY_KIN_FOE_GOAL` | `-10` |  |
| `admin.LOYALTY_PROTECT` | `15` | Việc một lần cộng thẳng lòng trung (§3.4): che chở thành công, bỏ mặc, thua chiến dịch, thắng chiến dịch, ban thưởng, ép thắng / thua, giảm cống. |
| `admin.LOYALTY_ABANDON` | `-25` |  |
| `admin.LOYALTY_WAR_LOSE` | `-15` |  |
| `admin.LOYALTY_WAR_WIN` | `5` |  |
| `admin.LOYALTY_GIFT` | `10` |  |
| `admin.LOYALTY_PRESS` | `[10,-10]` |  |
| `admin.LOYALTY_REDUCE_TRIBUTE` | `15` |  |
| `admin.ABANDON_PRESTIGE` | `5` | Uy danh: bỏ mặc chư hầu cầu cứu, ép bất phục thắng, thả chư hầu. |
| `admin.PRESS_PRESTIGE` | `3` |  |
| `admin.RELEASE_PRESTIGE` | `3` |  |
| `admin.SUBMIT_POWER_RATIO` | `0.5` | Chiêu hàng: nhận được khi sức họ ≤ `SUBMIT_POWER_RATIO` × sức mình (hoặc tầng thấp hơn ≥ 2 bậc), Uy danh ≥ `SUBMIT_PRESTIGE`, phí `SUBMIT_COST` × chi chuẩn. |
| `admin.SUBMIT_PRESTIGE` | `50` |  |
| `admin.SUBMIT_COST` | `1` |  |
| `admin.SUBMIT_RETRY` | `10` |  |
| `admin.SUBMIT_HOSTILE` | `0.3` |  |
| `admin.PROTECT_COST` | `1` | Che chở chư hầu cầu cứu: phí "Phái người" = `PROTECT_COST` × chi chuẩn. |
| `admin.WAR_GRACE` | `10` | NPC tuyên chiến người chơi (§2.9): không khởi trong `WAR_GRACE` năm sau khi lập / lên ghế; tỉ lệ khởi nhân `1 − Phòng thủ ÷ WAR_DEFENSE_DIV`. |
| `admin.WAR_DEFENSE_DIV` | `150` |  |
| `admin.SUBMIT_DEMAND_RATIO` | `2` | Sức địch ≥ mức này × sức mình thì người chơi thua phải nghe "đòi thần phục" (§2.8). |
| `admin.LORD_HELP_CHANCE` | `0.5` | Người chơi thần phục: chủ vào giúp khi mình bị NPC khác tuyên chiến (xác suất, §3.7). |
| `admin.DIPLOMACY_URGENT_YEARS` | `1` | Hạn việc gấp (năm) của đòi thần phục và xin nương nhờ khi không có hạn từ chuyện khác. |
| `admin.MATCH_WILLING` | `50` | Người bên mình tự nguyện định hôn khi hảo cảm với người chơi ≥ mức này; chính sách Sắp đặt ép dưới mức: hảo cảm trừ, có xác suất bỏ nhà. |
| `admin.MATCH_RUNAWAY` | `0.2` |  |
| `admin.MATCH_FORCE_AFFINITY` | `-15` |  |
| `admin.MATCH_RETRY` | `10` | Bị từ hôn: không định hôn lại thế lực đó chừng này năm. |
| `admin.BETROTHAL_COST` | `2` | Sính lễ × chi chuẩn; từ chối thì hoàn lại tỉ lệ này. |
| `admin.BETROTHAL_REFUND` | `0.5` |  |
| `admin.MARRIAGE_PRESTIGE` | `3` | Nhận hôn: Uy danh +. Mục tiêu Uy danh mỗi thông gia + (trần). |
| `admin.MARRIAGE_GOAL` | `2` |  |
| `admin.MARRIAGE_GOAL_CAP` | `6` |  |
| `admin.MATCH_BASE` | `0.3` | Tỉ lệ nhận định hôn: nền, mỗi bậc `WAR_RANK` mình hơn họ, đồng minh, chư hầu của mình, Danh vọng quy đổi (÷), kẹp. |
| `admin.MATCH_RANK_STEP` | `0.15` |  |
| `admin.MATCH_ALLY_BONUS` | `0.2` |  |
| `admin.MATCH_VASSAL_BONUS` | `0.3` |  |
| `admin.MATCH_FAME_DIV` | `200` |  |
| `admin.MATCH_CLAMP` | `[0.05,0.9]` |  |
| `admin.REFUSE_HOSTILE` | `0.3` | Từ chối dạm hỏi của nhà tầng ≥ mình: xác suất thành thù; người quen (hảo cảm ≥ mức) bị trừ hảo cảm. |
| `admin.REFUSE_KNOWN_AFFINITY` | `60` |  |
| `admin.REFUSE_KNOWN_PENALTY` | `-5` |  |
| `admin.SWAP_ACCEPT` | `0.5` | "Đổi người": xác suất họ chịu. |
| `admin.MATCH_ASK_BASE` | `0.05` | Dạm hỏi: xác suất sinh mỗi kỳ nghị sự theo Uy danh (nền + Uy danh ÷ chia). |
| `admin.MATCH_ASK_PRESTIGE_DIV` | `400` |  |
| `admin.MARRIAGE_FADE` | `20` | Nhạt dần: năm không còn cặp nào thì về trung lập. Bỏ hôn ước: Uy danh −, đạo lữ / người gả hảo cảm −, xác suất bỏ về nhà. |
| `admin.RENOUNCE_PRESTIGE` | `8` |  |
| `admin.RENOUNCE_AFFINITY` | `-30` |  |
| `admin.RENOUNCE_LEAVE` | `0.5` |  |
| `admin.HEIR_SPOUSE_VOTES` | `2` | Người nhà nhập gia: phiếu thêm khi đạo lữ là con đích của Gia Chủ cũ; hạn thư mời bàn kế vị (năm); làm ngơ liền chừng này lần thì mất tư cách; hảo cảm trừ. |
| `admin.CLAN_BID_YEARS` | `3` |  |
| `admin.CLAN_JOIN_IGNORE_LIMIT` | `2` |  |
| `admin.CLAN_JOIN_NEGLECT_AFFINITY` | `-10` |  |
| `admin.CLAN_JOIN_AFFINITY` | `10` |  |
| `admin.GUEST_CAP` | `[1,1,2,3]` | Khách khanh NPC của người chơi: trần theo `WAR_RANK` (0–1 / 2 / 3), hảo cảm tối thiểu để mời, mời lại sau chừng năm. |
| `admin.GUEST_INVITE_AFFINITY` | `40` |  |
| `admin.GUEST_REFUSE_YEARS` | `10` |  |
| `admin.GUEST_STIPEND` | `{"2":20,"3":50,"4":120,"5":300}` | Bổng khách khanh theo cảnh giới (Trúc Cơ · Kết Đan · Nguyên Anh · Hóa Thần), nhân hệ số nấc thấp / vừa / hậu. |
| `admin.GUEST_PAY_MULT` | `[0.7,1,1.5]` |  |
| `admin.GUEST_ACCEPT_BASE` | `0.2` | Tỉ lệ nhận lời mời: nền, hảo cảm trừ mức `GUEST_INVITE_AFFINITY` ÷ chia, bổng thấp / vừa / hậu, tính cách (tham hậu +, ẩn dật / cô độc −, che chở khi bị đánh +). |
| `admin.GUEST_ACCEPT_DIV` | `100` |  |
| `admin.GUEST_ACCEPT_PAY` | `[-0.15,0,0.2]` |  |
| `admin.GUEST_TRAIT_GREEDY` | `0.1` |  |
| `admin.GUEST_TRAIT_RECLUSE` | `-0.2` |  |
| `admin.GUEST_TRAIT_PROTECT` | `0.1` |  |
| `admin.GUEST_UNPAID_LIMIT` | `2` | Thiếu bổng: số năm liền thì bỏ đi, hảo cảm mất mỗi lần thiếu; hảo cảm dưới mức này cũng bỏ đi; cho thôi trừ hảo cảm. |
| `admin.GUEST_UNPAID_AFFINITY` | `-10` |  |
| `admin.GUEST_LEAVE_AFFINITY` | `30` |  |
| `admin.GUEST_DISMISS_AFFINITY` | `-5` |  |
| `admin.GUEST_DEFENSE` | `{"2":1,"3":3,"4":5,"5":8}` | Tác dụng khách khanh theo cảnh giới (Trúc Cơ · Kết Đan · Nguyên Anh · Hóa Thần): Phòng thủ, Uy danh; trần tổng mỗi loại. |
| `admin.GUEST_PRESTIGE` | `{"2":1,"3":2,"4":3,"5":5}` |  |
| `admin.GUEST_DEFENSE_CAP` | `10` |  |
| `admin.GUEST_PRESTIGE_CAP` | `8` |  |
| `admin.GUEST_VETERAN_YEARS` | `30` | Khách khanh lâu năm hảo cảm cao xin nhập tông / nhà: số năm, hảo cảm, xác suất mỗi kỳ. |
| `admin.GUEST_VETERAN_AFFINITY` | `70` |  |
| `admin.GUEST_JOIN_ASK_CHANCE` | `0.15` |  |
| `admin.GUEST_HONOR_YEARS` | `30` | Người chơi làm khách khanh: trưởng lão khách / nghĩa tử sau chừng năm, hảo cảm với người đứng đầu; bổng trưởng lão khách ×; giá cống hiến → linh thạch. |
| `admin.GUEST_HONOR_AFFINITY` | `70` |  |
| `admin.GUEST_ELDER_PAY_MULT` | `1.5` |  |
| `admin.GUEST_MERIT_PRICE` | `2` |  |
| `admin.GUEST_VOTE_LOSS_MULT` | `0.6` | Trưởng lão khách bỏ phiếu chuyện tranh vị (gdd 80 §5.4): hệ số thiệt hại hưng thịnh của thế lực, hảo cảm người được bầu cộng cho người chơi. |
| `admin.GUEST_VOTE_AFFINITY` | `10` |  |
| `admin.SECT_GUEST_MIN_REALM` | `{"mon_phai":2,"tong_mon":3,"dai_tong_mon":4}` | Khách khanh tông của người chơi: cảnh giới tối thiểu theo tầng tông (môn phái Trúc Cơ · tông môn Kết Đan · đại tông Nguyên Anh), số việc treo thưởng để miễn thử. |
| `admin.SECT_GUEST_SKIP_JOBS` | `2` |  |
| `admin.__modPrivate` | `{"SHOP_FOOD":{"stat":{"prestige":2},"incomeMult":0.8},"SHOP_CRAFT":{"incomeMult":0.8,"goodsSell":0.1},"SHOP_FOCUS":{"tavern":{"stat":{"prestige":2},"incomeMult":0.8},"teahouse":{"stat":{"prestige":2},"incomeMult":0.8},"inn":{"stat":{"prestige":2},"incomeMult":0.8},"general_store":{"income":0.15},"auction_house":{"income":0.25,"tiers":["the_gia"],"fallback":"general_store"},"clinic":{"incomeMult":0.8,"goodsSell":0.1},"apothecary":{"incomeMult":0.8,"goodsSell":0.1},"smithy":{"incomeMult":0.8,"goodsSell":0.1}}}` |  |
## breakthrough

| Khóa | Giá trị | Ghi chú |
|---|---|---|
| `breakthrough.TI_LE_THEO_PHAM` | `{"ha":-0.05,"trung":0,"thuong":0.05,"hoan_my":0.1}` | Tỉ lệ lần đột phá đại cảnh giới kế theo phẩm chất cảnh giới hiện tại (§5.2). Tăng: phẩm cao được thưởng nhiều hơn, đột phá dễ hơn. |
| `breakthrough.REALM_BREAKTHROUGH_BASE` | `[1,1,0.3,0.25,0.1,0.05]` | Tỉ lệ gốc lên từng cảnh giới, từ Phàm Nhân tới Hóa Thần. |
| `breakthrough.CONG_PHAP_CAP` | `0.12` | Trần cộng từ bị động `dot_pha` của công pháp. Tăng: công pháp hỗ trợ đột phá mạnh hơn. |
| `breakthrough.DEMON_RESIST_CAPACITY` | `0.4` | Kháng tâm ma (công pháp + ý cảnh): tổng tới mức này giữ nguyên, vượt thì cong dần về `DEMON_RESIST_MAX` (gdd 40 §18). Tăng: dồn kháng được lâu hơn mới bị nén. |
| `breakthrough.DEMON_RESIST_MAX` | `0.8` | Kháng tâm ma tiệm cận mức này mà không chạm; không bao giờ miễn hẳn tâm ma. Tăng: kháng tối đa cao hơn. |
| `breakthrough.NOI_CONG` | `{"dong_phu":0.1,"son_thuy":0.05,"thanh_tri":-0.05}` | Mỗi nơi xung kích: cộng / trừ tỉ lệ theo loại nơi (động phủ, linh địa, thành trì). Tăng: chọn nơi tốt lợi hơn. |
| `breakthrough.NOI_CONG_HIGH` | `{"dong_phu":0.05,"tong_mon":0.05,"son_thuy":0,"thanh_tri":-0.1}` | Nơi xung kích lên Nguyên Anh, Hóa Thần; sư môn chỉ tính khi thuộc tông của mình. |
| `breakthrough.SECT_HOME_BONUS` | `0.05` | Xung kích ngay trong tông môn của mình (sư môn): cộng chừng này tỉ lệ. Tăng: về sư môn đột phá lợi hơn. |
| `breakthrough.TI_LE_LINH_KHI` | `[-0.05,-0.02,0,0.05]` | Linh khí chỗ xung kích (gdd 19 §1.4), theo bậc của LINH_KHI: rất loãng, loãng, trung bình, dồi dào. Tăng: chọn chỗ linh khí đáng công hơn. |
| `breakthrough.PHAT_BI_QUAY` | `0.15` | Bị quấy giữa lúc xung kích: khí tức rối loạn, trừ chừng này tỉ lệ. Tăng: biến cố giữa chừng nguy hơn. |
| `breakthrough.DI_TUONG_HE_SO` | `[1,1,1.5,2,3]` | Dị tượng đột phá (gdd 19 §1.5): hệ số nhân tỉ lệ bị quấy lúc xung kích ở chỗ trống trải (ngoài trời, thôn trấn), theo cảnh giới đích (chỉ số = cảnh giới đích: Luyện Khí ×1, Trúc Cơ ×1,5, Kết Đan ×2, Nguyên Anh trở lên ×3). Tăng: đột phá ngoài trời nguy hơn, động phủ / sơn môn đáng giá hơn. |
| `breakthrough.GUARDIAN_BONUS` | `0.05` | Hộ pháp canh ngoài động phủ: cộng chừng này tỉ lệ. Tăng: có hộ pháp lợi hơn. |
| `breakthrough.INJURY_PENALTY` | `0.1` | Mỗi bậc thương thế trừ chừng này tỉ lệ. Tăng: cố đột phá lúc bị thương khó hơn. |
| `breakthrough.PREV_FAIL_PENALTY` | `[0.05,0.05,0.05,0.05,0.1,0.1]` | Mỗi đạo cơ chấn tổn (thất bại chưa chữa, gdd 13 §14) ở cùng cảnh giới đích trừ chừng này tỉ lệ; 5%, lên Nguyên Anh / Hóa Thần 10%. Tăng: thất bại dồn lại nặng hơn. |
| `breakthrough.ROOT_DAMAGE_PENALTY` | `0.05` | Mỗi điểm căn cơ tổn hại trừ chừng này tỉ lệ. Tăng: tẩu hỏa để lại hậu quả dài hơn. |
| `breakthrough.BACKLASH_PER_POINT` | `0.03` | Phản phệ: mỗi điểm nghịch kinh mạch (× hệ số thể chất) trừ chừng này tỉ lệ. Tăng: tu đường nghịch đột phá khó hơn. |
| `breakthrough.BACKLASH_CAP` | `0.15` | Trần phần trừ do phản phệ. Tăng: phản phệ có thể nặng hơn. |
| `breakthrough.PHAT_SOM` | `[0,0.1,0.2]` | Phạt đột phá sớm theo `som` (§2.2): 0 viên mãn, 1 Đại viên mãn chưa đầy, 2 Hậu kỳ. Tăng: đột phá sớm khó hơn (áp tới Kết Đan). |
| `breakthrough.EARLY_PENALTY_FOUNDATION` | `[0,0.2,0.3,0.4]` | Phạt riêng bước lên Trúc Cơ (gdd 13 §15.2), thay PHAT_SOM ở bước này: 0 đã phá ải đỉnh, 1 Đại viên mãn đầy chưa phá ải, 2 Đại viên mãn chưa đầy, 3 Hậu kỳ. Tăng: lên Trúc Cơ khi chưa phá ải khó hơn. |
| `breakthrough.EARLY_BREAKTHROUGH_MULT` | `[1,0.8,0.5]` | Nhân tỉ lệ khi đột phá sớm: Viên mãn, chưa đầy, từ Hậu kỳ; áp dụng từ Nguyên Anh. Giảm: đột phá sớm ở Nguyên Anh trở lên khó hơn. |
| `breakthrough.SO_DAN_TOI_DA` | `2` | Số đan phụ trợ tối đa mỗi lần xung kích. Tăng: chồng được nhiều đan hơn. |
| `breakthrough.BREAKTHROUGH_PILL_REALM_SPAN` | `2` | Đan cộng tỉ lệ chỉ dùng được tới cảnh giới cao hơn cảnh giới của phẩm đan chừng này bậc. |
| `breakthrough.NAC_THIEU_DOT` | `2` | Số nấc thiêu đốt thọ nguyên tối đa. Tăng: đổi thọ lấy tỉ lệ được nhiều hơn. |
| `breakthrough.THIEU_DOT` | `{"tho":0.1,"tiLe":[0,0,0.1,0.08,0.07,0.06]}` | Mỗi nấc thiêu đốt: % thọ nguyên tối đa của cảnh giới hiện tại, + tỉ lệ (theo cảnh giới sắp lên: giảm dần). Tăng `tho`: thiêu đốt tốn nhiều năm hơn; tăng `tiLe`: thiêu đốt lợi hơn. |
| `breakthrough.BREAK_SITE_RENT` | `20` | Mượn linh mạch khi đột phá (gdd 48 §4.4): giá = chừng này × L(cảnh giới đích), ở tông của mình / kinh đô / Vạn Bảo Thương Hội. Tăng: mượn đắt hơn. |
| `breakthrough.BREAK_SITE_RANK_DISCOUNT` | `[1,1,0.7,0.5,0.3]` | Tông của mình giảm giá mượn linh mạch theo cấp bậc (chỉ số = cấp bậc: Tạp dịch, Ngoại môn, Nội môn, Chân truyền, Trưởng lão). Giảm: người trong tông được giá tốt hơn. |
| `breakthrough.BREAK_SITE_MIN_REALM` | `3` | Mượn linh mạch chỉ mở từ cảnh giới đích này (Kết Đan) trở lên. |
| `breakthrough.NGO_DAO_MOI_NAM` | `0.02` | Ngộ đạo mỗi năm thật bế quan ở Nguyên Anh Đại viên mãn (§2.3). Tăng: ngộ đạo nhanh hơn. |
| `breakthrough.THUONG_THANG_TAM_MA` | `0.05` | Thắng trận tâm ma cộng chừng này tỉ lệ. Tăng: vượt tâm ma được thưởng nhiều hơn. |
| `breakthrough.CAN_GIOI_TAM_MA` | `4` | Từ cảnh giới đích này (Nguyên Anh) trở đi có trận tâm ma. Giảm: tâm ma xuất hiện sớm hơn. |
| `breakthrough.TAM_MA_HO_PHAP` | `10` | Hộ pháp bớt chừng này điểm tâm ma hiệu dụng. Tăng: hộ pháp trấn tâm ma mạnh hơn. |
| `breakthrough.GUONG_TAM_MA` | `{"goc":0.75,"toiDa":1.3}` | Tâm ma soi gương người chơi (gdd 13 §7): sức lúc T = 0 (`goc`) và trần (`toiDa`). Tăng: tâm ma mạnh hơn. |
| `breakthrough.GUONG_HIEU_CHINH` | `{"minHiep":3}` | Hiệu chỉnh uy tâm ma (2026-11-02, người chơi báo bị đánh một đòn chết): `minHiep` = sát thương người chơi gây mỗi hiệp lấy chuẩn tối thiểu từng này hiệp (giết tâm ma trong 1 hiệp thì không ép tâm ma gây k² × khí huyết trong 1 hiệp). Giảm: tâm ma nhẹ tay với người chơi đánh nhanh. |
| `breakthrough.TAM_MA_BOSS_AT` | `40` | Tâm ma hiệu dụng từ mức này là trận Boss. Giảm: tâm ma nặng sớm hơn. |
| `breakthrough.TAM_MA_ELITE_AT` | `15` | Tâm ma hiệu dụng từ mức này là trận Tinh anh. Giảm: tâm ma nặng sớm hơn. |
| `breakthrough.SO_KIM_DAN` | `{"ha":[7,9],"trung":[4,6],"thuong":[2,3],"hoan_my":[1,1]}` | Khoảng số phẩm kim đan theo bậc (§5): số nhỏ là phẩm cao. |
| `breakthrough.GRADE_CAP_RATE` | `0.05` | Cầu phẩm (gdd 13 §13): mỗi bậc kỳ vọng bị trần cắt cộng chừng này tỉ lệ. Tăng: hạ trần phẩm lợi hơn. |
| `breakthrough.GRADE_CAP_BONUS_MAX` | `0.1` | Cầu phẩm cộng tối đa chừng này tỉ lệ dù hạ nhiều bậc. |
| `breakthrough.GRADE_ROLL` | `[[1,0.2],[0,0.6],[-1,0.2]]` | Phân bố phẩm quay (§5.1): [lệch bậc, xác suất]; khớp ngưỡng 0,2 / 0,4 trong `thanhCong`. Tăng xác suất lệch +1: dễ ra phẩm cao hơn. |
| `breakthrough.GRADE_REALMS` | `[2,3,4,5]` | Cảnh giới sửa được phẩm: Trúc Cơ, Kết Đan, Nguyên Anh, Hóa Thần. |
| `breakthrough.NURTURE_CAP` | `2` | Ôn dưỡng không vượt trần Thượng (bậc 2): Hoàn Mỹ chỉ đến từ đột phá hoặc trùng kết. Tăng: ôn dưỡng được lên cao hơn. |
| `breakthrough.FAIL_DEATH_BELOW` | `[0.1,0.1,0.1,0.1,0.1,0.15]` | Số ngẫu nhiên r (0–1) dưới mức này khi có thể chết thì chết (Nguyên Anh trở lên hoặc đang bị thương). Tăng: thất bại dễ chết hơn. |
| `breakthrough.FAIL_FIRE_BELOW` | `0.3` | r dưới mức này (từ Kết Đan) là tẩu hỏa nhập ma, căn cơ tổn hại. Tăng: tẩu hỏa thường hơn. |
| `breakthrough.FAIL_SETBACK_BELOW` | `0.6` | r dưới mức này là tụt tầng / tu vi tán loạn, bị thương; trên là chỉ hao tu vi. Tăng: hậu quả nặng thường hơn. |
| `breakthrough.BREAKTHROUGH_BACKLASH_CHANCE_PER_POINT` | `0.1` | Phản phệ: mỗi điểm nghịch (× hệ số thể chất) thêm chừng này xác suất hậu quả nặng thêm một bậc. Tăng: tu đường nghịch thất bại đau hơn. |
| `breakthrough.BACKLASH_ROLL_SHIFT` | `0.3` | Khi phản phệ trúng: r bị trừ chừng này (nặng thêm một bậc). Tăng: phản phệ đẩy hậu quả nặng hơn. |
| `breakthrough.FAIL_KEEP_TU_VI` | `0.8` | Thất bại nhẹ nhất (hao tổn): giữ lại chừng này phần tu vi. Giảm: mất nhiều tu vi hơn. |
| `breakthrough.REFORGE_FIRE_RISK` | `{"2":0.1,"3":0.1,"4":0.15,"5":0.15}` | Tẩu hỏa khi trùng kết theo cảnh giới (Hạ bất kể công thức, căn cơ tổn hại +1, thương thế nặng). Tăng: trùng kết rủi ro hơn. |
| `breakthrough.REFORGE_DEATH_SHARE` | `0.3333333333333333` | Nguyên Anh, Hóa Thần: một phần ba rủi ro tẩu hỏa là chết (5% tổng). Tăng: trùng kết ở hai cảnh giới này dễ chết hơn. |
| `breakthrough.MAX_REFORGE_PILLS` | `2` | Số đan tối đa dùng cho một lần trùng kết. Tăng: chồng được nhiều đan hơn. |
## combat

| Khóa | Giá trị | Ghi chú |
|---|---|---|
| `combat.MORTAL_HP` | `30` | Khí huyết Phàm Nhân (người chơi, đồng minh, địch cùng thang). Không nhân tiểu cảnh giới. |
| `combat.MORTAL_SPELL_POWER` | `4` | Pháp lực (sát thương chuẩn mỗi lượt) Phàm Nhân. |
| `combat.QI_START_HP` | `115` | Khí huyết Sơ kỳ Luyện Khí: mốc của thang cảnh giới (gdd 40 §2). Tăng: cả thang từ Luyện Khí trở lên lớn theo. |
| `combat.QI_START_SPELL_POWER` | `15` | Pháp lực Sơ kỳ Luyện Khí: mốc của thang pháp lực (gdd 40 §2). |
| `combat.HE_SO_TIEU` | `1.15` | Mỗi tiểu cảnh giới nhân khí huyết và pháp lực (gdd 40 §2). Tăng: tiểu cảnh giới cao vượt trội hơn. |
| `combat.REALM_JUMP` | `1.7` | Sơ kỳ đại cảnh giới sau = Đại viên mãn cảnh giới trước × hệ số này (gdd 40 §2). Tăng: mỗi đại cảnh giới nhảy vọt hơn. |
| `combat.REALM_MAX` | `5` | Cảnh giới cao nhất của bảng (5 = Hóa Thần); cảnh giới ngoài bảng dùng cảnh giới này. |
| `combat.INNATE_SKILL` | `{"id":"innate.chan_nguyen_kich","ten":"Chân Nguyên Kích","minRealm":1,"uy":0.6,"hoi":0,"costRatio":0.6}` | Chiêu bẩm sinh Chân Nguyên Kích (gdd 37 §3.2): mọi tu sĩ từ Luyện Khí có sẵn, không chiếm ô lưới, vô sắc, đánh một mục tiêu. Phí = `costRatio` × phí chuẩn của cảnh giới mình (tính ở combat/setup.ts, vì phí chuẩn nằm ở balance/cultivation.ts). |
| `combat.HIEP_TOI_DA` | `30` | Đánh tới hiệp này mà chưa phân thắng bại thì bên còn ít khí huyết hơn (theo tỉ lệ) phải rút: địch kém thì tháo chạy (tính won), ta kém thì rút lui. Tăng: trận kéo dài được lâu hơn. |
| `combat.SIEGE_MAX_ROUNDS` | `100` | Công lại sơn môn bị vây khốn (gdd 14 §20.2): không trần `HIEP_TOI_DA`, chỉ chặn kỹ thuật ở hiệp này chống treo; quá thì tính thua. |
| `combat.UY_DI_ANH` | `1.15` | Dị anh: chiêu cùng hệ dị tượng nhân uy lực (gdd 13 §5.2). Tăng: dị anh mạnh hơn. |
| `combat.DI_HOA_COMBAT_BONUS` | `[0,0,0.06,0.08,0.1,0.12,0.15,0.2]` | Dị hỏa đang đeo: chiêu cùng hệ với lửa nhân uy thêm (1 + mức theo phẩm lửa; gdd 17 §15.6). Chỉ số = phẩm − 1 (phẩm 1–8). Tăng: dị hỏa mạnh hơn trong trận. |
| `combat.NGUONG_TA` | `0.08` | Ngưỡng khống chế khi mục tiêu là người chơi (địch theo mức, §1.5). Tăng: người chơi khó bị trói hơn. |
| `combat.SPEED_PER_RANK` | `4` | Thân pháp (tốc) cộng thêm mỗi bậc (4 × cảnh giới + tiểu cảnh giới) của người ra đòn. Tăng: cảnh giới cao nhanh hơn rõ rệt. |
| `combat.SPIRIT_STORE_TURNS` | `3` | Linh lực tối đa trong đan điền = chừng này lượt linh lực mỗi lượt (gdd 12). Tăng: trữ được nhiều lượt chiêu hơn. |
| `combat.DONG_MINH_TOI_DA` | `11` | Tối đa đồng minh (gdd 41 §4): người chơi + 11 = 12 ô lưới. Tăng: trận đông hơn. |
| `combat.CROWD_FIELD_SIZE` | `8` | Trận đông (gdd 86 §6.4): trên sân từ chừng này đơn vị còn đứng thì lượt đơn vị AI (đồng minh, con, địch) phát nhanh hơn. Giảm: tua sớm hơn. |
| `combat.AI_TURN_SPEED` | `3` | Tốc độ phát tối thiểu (×) của lượt đơn vị AI khi trận đông; lượt người chơi giữ tốc độ đang chọn. |
| `combat.FORMATION_PER_SIDE` | `2` | Số trận pháp mỗi phe, tính cả trận có sẵn. Tăng: được giữ nhiều trận cùng lúc. |
| `combat.FORMATION_SPIRIT_LOCK` | `0.2` | Mỗi trận người chơi bày (kể cả có sẵn khi bế quan ngoài trời) khóa phần này linh lực tối đa tới khi trận tan. Tăng: bày trận đắt hơn. |
| `combat.FORMATION_EYE_HP` | `0.5` | Khí huyết trận nhãn = hệ số này × f × khí huyết tối đa người bày. Tăng: trận khó phá hơn. |
| `combat.FORMATION_SPLASH` | `0.3` | Sát trận: đòn đơn trúng một địch lan phần này × f sang hai địch kề. Tăng: sát trận mạnh hơn. |
| `combat.FORMATION_MISDIRECT` | `0.2` | Mê trận: đòn đơn của phe kia có tỉ lệ này × f đánh nhầm đồng bọn. Tăng: mê trận mạnh hơn. |
| `combat.FORMATION_RAISE_HP` | `0.3` | Câu hồn: địch ngã đứng dậy với phần này × f khí huyết tối đa. Tăng: con dậy trâu hơn. |
| `combat.FORMATION_RAISE_TURNS` | `2` | Câu hồn: số lượt con dậy đánh rồi tan. |
| `combat.FORMATION_RAISE_MAX` | `2` | Câu hồn: số con dậy tối đa mỗi trận. |
| `combat.FORMATION_BLOOD_SPIRIT` | `0.1` | Huyết tế: mỗi người ngã, người bày hồi phần này × f linh lực tối đa. Tăng: huyết tế mạnh hơn. |
| `combat.FORMATION_HEAL_CUT` | `0.5` | Tuyệt Sinh: khí huyết phe kia hồi được × (1 − hệ số này · f). Tăng: chống hồi mạnh hơn. |
| `combat.FORMATION_SHIELD_CUT` | `0.5` | Phá Thuẫn: hộ thuẫn phe kia nhận × (1 − hệ số này · f). Tăng: chống thuẫn mạnh hơn. |
| `combat.FORMATION_ELEMENT_BONUS` | `0.2` | Ngũ Hành: đòn đúng hệ của trận bàn, sát thương phe bày × (1 + hệ số này · f). Tăng: trận hệ mạnh hơn. |
| `combat.FORMATION_CHANCE_BONUS` | `0.15` | Dẫn Linh: tỉ lệ khống chế / hiệu ứng hại / phù của phe bày cộng thẳng hệ số này · f. Tăng: dẫn linh mạnh hơn. |
| `combat.FORMATION_SPIRIT_DRAIN` | `0.25` | Tán Linh: linh lực phe kia sinh mỗi lượt × (1 − hệ số này · f). Tăng: bóp linh lực mạnh hơn. |
| `combat.DICH_TOI_DA` | `12` | Tối đa địch mỗi trận. Tăng: trận đông địch hơn. |
| `combat.SUMMON_ENEMY_CAP` | `4` | Hú bầy / viện binh chỉ gọi thêm khi số địch còn đứng chưa đủ chừng này (giữ cân bằng cũ, không theo trần sân). |
| `combat.ALLY_REQUEST_MAX` | `2` | Số đồng minh tối đa nội dung (`dong_minh`, đồng hành) được xin vào một trận. |
| `combat.LOAI` | `{"yeu_thu":{"thanPhap":12,"anTuc":5,"ai":"da_tinh","chieu":["chieu.can_xe","chieu.vo"],"chieuManh":["chieu.gam_thet"]},"tu_si":{"thanPhap":10,"anTuc":10,"ai":"tinh_toan","chieu":["chieu.phap_thuat","chieu.ho_the_chan_khi","chieu.sat_chieu"],"chieuManh":["chieu.lieu_thuong"]}}` | Loại địch (gdd 40 §10.6): thân pháp / ẩn tức mặc định (mốc để tính độ lệch `than_phap` / `an_tuc` của khuôn, không còn là chỉ số), kiểu AI, bộ chiêu mặc định khi khuôn không ghi `chieu` (thường / mạnh). Sức địch không nhân theo loại nữa. |
| `combat.MUC` | `{"thuong":{"anTuc":0,"nguong":0.08,"effectResist":0},"tinh_anh":{"anTuc":5,"nguong":0.12,"effectResist":0.05},"boss":{"anTuc":10,"nguong":0.15,"effectResist":0.1},"lau_la":{"anTuc":0,"nguong":0.05,"effectResist":0}}` | Theo mức địch (§1.5): ẩn tức cộng thêm, ngưỡng khống chế. Sức đánh / khí huyết theo `ENEMY_RANK`. Tăng anTuc: khó bị thần thức nhìn thấu; tăng nguong: khó trói hơn. |
| `combat.ENEMY_RANK` | `{"lau_la":{"skillGear":[1,1],"passiveGear":[0,0],"talents":[1,1],"talentGear":[0,0],"pieceFactor":0.7,"hp":0.5},"thuong":{"skillGear":[2,2],"passiveGear":[1,2],"talents":[2,2],"talentGear":[0,1],"pieceFactor":1,"hp":1.8},"tinh_anh":{"skillGear":[3,3],"passiveGear":[2,3],"talents":[2,3],"talentGear":[1,1],"pieceFactor":1.2,"hp":1.45},"boss":{"skillGear":[4,4],"passiveGear":[3,4],"talents":[3,3],"talentGear":[2,2],"pieceFactor":1.4,"hp":1.62}}` | Bảng hạng địch (gdd 40 §10.5): hạng cao = bộ đồ dày hơn, hệ số mảnh cao hơn, thêm chút khí huyết; không nhân sát thương trực tiếp. Tăng pieceFactor: chiêu và linh lực hạng đó mạnh theo xấp xỉ bình phương; tăng hp: hạng đó trâu hơn. Khí huyết chỉnh 2026-10-20 theo mục tiêu thắng mới của người chuẩn (§10.10: thường 70–80%, tinh anh 45–65%, boss 10–20%); chỉnh lại sau khi quyền cước đổi theo pháp lực (§12), rồi hạ khi có điểm sở trường và AI theo bậc (§13.3). |
| `combat.ENEMY_PIECE_FACTOR_BY_REALM` | `[1,1.1,1.3,1.6,1.8,2]` | Hệ số mảnh giả lập nhân thêm theo cảnh giới địch (Phàm Nhân → Hóa Thần), nhân vào `ENEMY_RANK.pieceFactor`. Người chơi lên cảnh giới thì lưới có nhiều huyệt, hệ số mảnh trung bình người 6 mảnh đo 1,24 / 1,49 / 1,81 / 1,90 / 2,25 / 2,16 (2026-10-21); địch neo khoảng 80–90%. Tăng: chiêu và linh lực địch cảnh giới đó mạnh hơn. |
| `combat.ENEMY_PIECE_FACTOR_SPREAD` | `0.15` | Mỗi món trong bộ địch lệch hệ số mảnh ngẫu nhiên trong ±tỉ lệ này quanh hạng × cảnh giới (rút theo seed). Tăng: bộ địch chênh nhau nhiều hơn. |
| `combat.ALLY_HP` | `1` | Khí huyết đồng minh (rút bộ như địch thường nhưng không theo `ENEMY_RANK.thuong.hp`: địch trâu lên thì đồng minh không trâu theo). |
| `combat.COMPANION_PAIR_POWER` | `0.7` | Đang có hai người đồng hành thì mỗi người vào trận × hệ số này khí huyết và sức đánh (gdd 86 §2, chốt 2026-11-18). Giảm: hai người yếu hơn. |
| `combat.ENEMY_GEAR_STANDARD_CHANCE` | `[0.15,0.25,0.35,0.58,0.72,0.85]` | Tỉ lệ mỗi món trong bộ tu sĩ là phẩm chuẩn (cảnh giới + 2) theo cảnh giới địch, còn lại thấp hơn một phẩm. Tăng: đồ địch xịn hơn. (`ENEMY_TURN.rareByRealm` chỉ còn cho đan / phù.) |
| `combat.ENEMY_GEAR_STANDARD_BONUS` | `{"lau_la":0,"thuong":0,"tinh_anh":0.15,"boss":0.3}` | Cộng thêm vào tỉ lệ phẩm chuẩn theo hạng (tinh anh +0,15, boss +0,3). Tu sĩ tinh anh / boss / NPC siêu mạnh nay luôn phẩm chuẩn (gdd 89 §6) nên không đọc bảng này nữa; chỉ yêu thú còn dùng. Tăng: hạng đó hay có đồ xịn hơn. |
| `combat.ENEMY_SPIRIT_BAND` | `[0.8,1.25]` | Dải linh lực mỗi lượt của bộ tu sĩ so với `LINH_LUC_CHUAN × hệ số mảnh`; ngoài dải thì rút lại bộ (§10.4). |
| `combat.ENEMY_BUILD_SMART` | `[0.2,0.35,0.5,0.65,0.8,0.9]` | Xác suất "thông minh" của mỗi ô khi dựng bộ địch theo cảnh giới (Phàm Nhân → Hóa Thần): thông minh thì chọn món lấp vai còn thiếu (công, khống chế, hồi phục, thủ, hiệu ứng) hoặc món bị động giá trị cao nhất; không thì rút ngẫu nhiên trong pool đã lọc. Tăng: bộ địch đủ vai hơn. |
| `combat.ENEMY_SKILL_GEAR_BY_REALM` | `[0,0,1,2,2,3]` | Số món có chiêu (tu sĩ) / chiêu thiên phú (phi nhân) cộng thêm theo cảnh giới địch (Phàm Nhân → Hóa Thần), cộng vào số theo hạng `ENEMY_RANK`; lâu la không cộng (gdd 40 §15.8, +1 mọi cảnh giới §15.10, Phàm Nhân / Luyện Khí bớt lại 1 cho đầu game dễ thở hơn 2026-10-22). Người chơi cảnh giới cao mang nhiều chiêu, địch thường cũng phải có. Tăng: địch cảnh giới đó nhiều chiêu hơn. |
| `combat.ENEMY_BUILD_SMART_RANK` | `{"lau_la":-0.1,"thuong":0,"tinh_anh":0.1,"boss":0.2}` | Cộng vào xác suất thông minh theo hạng (kết quả kẹp 0–1). |
| `combat.ENEMY_BUILD_TRIES` | `12` | Số lần rút lại bộ tối đa để linh lực vào dải; hết lần thì lấy bộ gần dải nhất. Tăng: bộ khít dải hơn, tốn thời gian dựng hơn. |
| `combat.ENEMY_BASE_STAT` | `[10,14,18,22,26,30]` | Chỉ số nền mặc định của địch theo cảnh giới (căn cốt, thân pháp, thần thức), khởi điểm 10 + 4 × cảnh giới (§10.14 mục 4). Sẽ đặt bằng trung vị người chơi cùng cảnh giới sau khi đo bot. Tăng: địch cảnh giới đó có khí huyết (căn cốt), tốc, ẩn tức cao hơn. |
| `combat.ENEMY_BEAST_HP_MULT` | `1.25` | Buff phi nhân (bù ít đồ, không đan / phù, AI dã tính; §10.6): nhân khí huyết. |
| `combat.ENEMY_BEAST_TALENT_PIECE_BONUS` | `0` | Buff phi nhân: cộng vào hệ số mảnh của chiêu thiên phú. Về 0 (2026-10-20): độ khó chuyển sang khí huyết hạng. |
| `combat.ENEMY_BEAST_STAT_BONUS` | `0` | Buff phi nhân: cộng vào chỉ số nền (căn cốt, thân pháp, thần thức). Về 0 (2026-10-20): +5 thân pháp làm phi nhân Phàm Nhân đi trước gần như mọi trận. |
| `combat.ENEMY_SKILL_COST_CAP` | `1.8` | Phí chiêu thiên phú = `skillCostStandard(cảnh giới) × min(uy / giá dạng, hằng này)` (§10.14 mục 3): kẹp vì vài chiêu `uy` rất cao. Tăng: chiêu mạnh tốn linh lực hơn. |
| `combat.AI_SPIRIT_HOLD_BELOW` | `0.5` | Tu sĩ `tinh_toan` giữ linh lực cho sát chiêu khi mục tiêu còn dưới tỉ lệ khí huyết này (§10.9). Tăng: giữ chiêu sớm hơn. |
| `combat.BOOST_AXES` | `["hp","power","spirit","agility","guard","gear","quality","mind"]` |  |
| `combat.ENEMY_BOOST_POINTS` | `{"lau_la":[0,0],"thuong":[1,2],"tinh_anh":[4,5],"boss":[7,7]}` | Số điểm sở trường mỗi địch nhận lúc rút bộ, theo hạng, `[ít nhất, nhiều nhất]` (rút theo seed). NPC siêu mạnh tính như boss. Tăng: địch hạng đó mạnh theo nhiều trục hơn. |
| `combat.ENEMY_FAMILIAR_COUNT` | `{"lau_la":1,"thuong":1,"tinh_anh":2,"boss":3}` | Tu sĩ dẫn con (thú, cổ, thi, khôi, hồn — khuôn đi kèm loại yêu thú): số con ít nhất theo hạng chủ, lấy max với `bay` của khuôn. Tăng: phái ngự linh địch đông con hơn. |
| `combat.ENEMY_PET_CHANCE` | `{"lau_la":[0,0,0,0,0,0],"thuong":[0,0,0,0.15,0.25,0.35],"tinh_anh":[0.25,0.25,0.25,0.4,0.55,0.7],"boss":[0.5,0.5,0.5,0.7,0.85,1]}` | Tỉ lệ tu sĩ địch (trừ phàm nhân) mang một linh thú cùng cảnh giới theo hạng và cảnh giới địch (Phàm Nhân → Hóa Thần). Từ Kết Đan tăng dần, địch thường cũng có (gdd 53 A1). Tăng: hay gặp tu sĩ có linh thú hơn. |
| `combat.ENEMY_FORMATION_CHANCE` | `{"lau_la":[0,0,0,0,0,0],"thuong":[0,0,0,0.1,0.2,0.3],"tinh_anh":[0.25,0.25,0.25,0.35,0.5,0.6],"boss":[0.5,0.5,0.5,0.6,0.75,0.9]}` | Tỉ lệ tu sĩ địch (trừ phàm nhân) bày một trận từ lượt đầu theo hạng và cảnh giới địch (gdd 53 A1). Tăng: hay gặp trận pháp hơn. |
| `combat.SECT_GUARD_FORMATION_CHANCE` | `0.8` | Trận hộ sơn (`combat: { ho_son: true }`, công phá sơn môn, gdd 53 B): tỉ lệ phe tông đã bày một trận bàn phẩm chuẩn từ lượt đầu. Tăng: tông hay có trận hơn. |
| `combat.ENEMY_DEMON_SHARE` | `0.5` | Ma tu địch (kiểu `ma`) coi như mang ma niệm bằng tỉ lệ này của trần khống ma: chiêu × `demonFactor` như người chơi tà. Tăng: ma tu địch nặng tay hơn. |
| `combat.ENEMY_CROWD_POINTS_MAX` | `3` | Hung uy: mỗi đơn vị phụ phe ta lúc vào trận (con, linh thú, đồng minh; không tính trận nhãn) cho địch phi nhân (trừ lâu la) một điểm sở trường khí huyết / pháp lực xen kẽ, tối đa chừng này. Tăng: phi nhân đuổi kịp người đông hơn. |
| `combat.ENEMY_BOOST` | `{"hp":{"per":0.2,"max":3},"power":{"per":0.12,"max":3},"spirit":{"per":0.15,"max":2},"agility":{"per":6,"max":2},"guard":{"per":0.03,"max":2},"gear":{"per":1,"max":2},"quality":{"per":1,"max":1},"mind":{"per":1,"max":1}}` | Giá trị mỗi điểm (`per`) và số điểm tối đa vào một trục (`max`). hp: +% khí huyết (không vào nền thể); power: +% pháp lực; spirit: +% linh lực mỗi lượt và tối đa; agility: + thân pháp; guard: + hộ thể (trần `HO_THE_MAX`); gear: +món; quality / mind: không dùng `per`. Tăng `per`: mỗi điểm mạnh hơn. Tăng `max`: một con dồn được nhiều điểm hơn vào trục đó. |
| `combat.ENEMY_BOOST_WEIGHT` | `{"hp":1,"power":1,"spirit":1,"agility":1,"guard":1,"gear":1,"quality":1,"mind":1}` | Trọng số rút trục cho mỗi điểm sở trường (bằng nhau = đều tay). Tăng: trục đó hay được chọn hơn. |
| `combat.ENEMY_BOOST_KIEU_WEIGHT` | `{"the_tu":{"hp":2,"guard":2},"kiem":{"power":2,"agility":2}}` | Nghiêng nhẹ trọng số theo kiểu khuôn (nhân vào `ENEMY_BOOST_WEIGHT`): thể tu ưu khí huyết / hộ thể, kiếm tu ưu pháp lực / thân pháp. Tăng: kiểu đó nghiêng rõ hơn. |
| `combat.ENEMY_GRID_ON` | `true` | Bật lưới kinh mạch ảo cho tu sĩ địch (gdd 89 §4): bật thì hệ số mảnh lấy từ lưới; tắt thì hệ số mảnh giả lập cũ (hạng × cảnh giới, lệch ngẫu nhiên). Chỉ test luật trận (`PLAIN_ENEMY`) tắt để hệ số phẳng. |
| `combat.ENEMY_ROOT_WEIGHTS` | `{"lau_la":{"tap":35,"song":45,"thien":18,"bien_di":2},"thuong":{"tap":25,"song":45,"thien":24,"bien_di":5,"ngu_hanh":1},"tinh_anh":{"tap":10,"song":40,"thien":33,"bien_di":14,"ngu_hanh":3},"boss":{"song":22,"thien":43,"bien_di":25,"ngu_hanh":10}}` | Trọng số phẩm linh căn của tu sĩ địch / NPC theo hạng (gdd 92 §2), khóa là phần sau "linh_can." (phẩm không ghi = 0, mod thêm phẩm thì thêm khóa). Hạng cao nghiêng về thiên / biến dị / ngũ hành. Tu sĩ không rút phẩm `vo`. Tăng một phẩm: hạng đó gặp phẩm ấy nhiều hơn. |
| `combat.NPC_ROOT_WEIGHTS` | `{"pham":{"tap":1},"kha":{"song":1},"thien_tai":{"thien":45,"bien_di":20,"ngu_hanh":5},"thien_kieu":{"thien":45,"bien_di":40,"ngu_hanh":15}}` | Trọng số phẩm linh căn của NPC có tên theo tư chất (`phamChat`, gdd 92 §2), thay bảng theo hạng trận: người tư chất cao thì căn tốt, không phụ thuộc trận nào gặp họ. Mỗi tư chất chỉ ra đúng bậc linh căn của nó, cùng luật con cháu (`temperFromRoot`, gdd 74 §3.2): kém / thường → tạp, khá → song, thiên tài → thiên hoặc phẩm đặc biệt (biến dị, ngũ hành), thiên kiêu như thiên tài nhưng nghiêng phẩm đặc biệt (thể chất khác phàm thể lo ở `rollEnemyRoot`). Khóa phẩm như `ENEMY_ROOT_WEIGHTS`; tư chất `vo` (phàm nhân) không rút, `kem` dùng dòng `pham`. Tăng một phẩm: tư chất đó hay gặp phẩm ấy hơn (đừng thêm phẩm khác bậc). |
| `combat.NPC_CONSTITUTION_FACTOR` | `{"pham":0.4,"kha":0.7,"thien_tai":0,"thien_kieu":2}` | Hệ số dị thể khi rút thể chất của NPC có tên theo tư chất (thay hệ số theo hạng trận để kết quả không đổi theo trận): nhân trọng số mọi thể chất khác phàm thể. Thiên tài 0: không rút dị thể ngẫu nhiên (thiên tài có linh căn đỉnh mà mang dị thể là thiên kiêu, `storeNpcRoot`); thể chất theo lối (Kiếm cốt, Thiết cốt) vẫn có ở mọi tư chất. Thiên kiêu luôn mang thể chất khác phàm thể. Tăng: tư chất đó hay mang thể chất đặc biệt hơn. |
| `combat.ENEMY_CONSTITUTION_FACTOR` | `{"lau_la":0,"thuong":0.4,"tinh_anh":1,"boss":2}` | Hệ số dị thể khi rút thể chất của tu sĩ theo hạng (gdd 92 §2): nhân trọng số mọi thể chất khác phàm thể. 0 = luôn phàm thể. Tăng: hạng đó hay mang thể chất đặc biệt hơn. |
| `combat.ENEMY_BODY_CONSTITUTION_CHANCE` | `0.3` | Thể tu có thể chất luyện thể (`the_chat.thiet_cot`) với xác suất này (gdd 92 §2); thiếu thể chất đó trong nội dung thì rút như thường. |
| `combat.ENEMY_GRID_RANK_FACTOR` | `{"lau_la":1,"thuong":1.04,"tinh_anh":1.06,"boss":1.12}` | Hệ số hạng nhân thêm lên hệ số lưới của tu sĩ (gdd 89 §4); khởi đầu 1 cho mọi hạng (yêu thú vẫn dùng `ENEMY_RANK.pieceFactor`). Tăng: hạng đó đánh và hồi linh lực mạnh hơn. |
| `combat.ENEMY_GRID_REALM_FACTOR` | `[0.7,0.65,0.7,1,1.1,1.15]` | Hệ số lưới của tu sĩ theo cảnh giới địch (Phàm Nhân → Hóa Thần), nhân cùng `ENEMY_GRID_RANK_FACTOR` (gdd 89 §12). Đầu game hạ vì tinh anh / boss Phàm Nhân → Trúc Cơ khó lên 9–15 điểm thắng khi chuyển sang lưới thật (đo 2026-11-19); Nguyên Anh / Hóa Thần nâng nhẹ vì người chơi thật dồn build mạnh hơn bot. Tăng: tu sĩ cảnh giới đó mạnh hơn. |
| `combat.ENEMY_MASTERY` | `{"lau_la":0.6,"thuong":0.8,"tinh_anh":1,"boss":1}` | Độ thuần thục mảnh của địch theo hạng (gdd 89 §4; NPC siêu mạnh tính như boss): nhân vào hệ số lưới theo `MASTERY_START` → 100%. Tăng: hạng đó phát huy đồ trọn hơn. |
| `combat.ENEMY_GRID_OPEN_RATE` | `1` | Tỉ lệ ô mở của mỗi vùng ngoài vùng 0 trên lưới ảo (vùng 0 thông hết, vùng sau cảnh giới địch không mở). Tăng: lưới địch rộng hơn, dễ xếp chồng sinh khắc. |
| `combat.ENEMY_GRID_BASE_ACUPOINTS` | `{"lau_la":0,"thuong":4,"tinh_anh":5,"boss":8}` | Số huyệt thêm mà mọi tu sĩ hạng này có sẵn (như đan / cơ duyên mở huyệt của người chơi, gdd 89 §4), cộng với điểm hành trang trục pháp lực; chia cho cả bộ (chủ lực, món có chiêu, rồi món bị động, gdd 89 §16): mỗi món đứng trên huyệt đầu tiên được ×2, huyệt thứ hai chỉ +0,25. Tăng: cả bộ hạng đó mạnh hơn. |
| `combat.ENEMY_GRID_SEARCH_CELLS` | `40` | Trần số vị trí thử khi tự đặt mỗi mảnh trên lưới ảo (gdd 89 §4, giữ thời gian dựng bộ dưới 20 ms): vượt thì chỉ thử ô kề đan điền / huyệt / mảnh đã đặt. Giảm: dựng nhanh hơn, xếp kém tối ưu hơn. |
| `combat.ENEMY_PACK_MAX` | `{"hp":3,"power":2,"spirit":2,"agility":2,"guard":2,"gear":2,"quality":1,"mind":1}` | Số điểm hành trang tối đa vào mỗi trục (gdd 89 §5); điểm hành trang là điểm sở trường đổi thành đồ thật. Tăng: một con dồn được nhiều đồ vào trục đó. |
| `combat.ENEMY_PACK_PATH_WEIGHT` | `{"body":{"hp":3,"power":0.5,"spirit":0.5,"agility":0.5,"guard":2,"gear":1,"quality":1,"mind":1},"sword":{"hp":0.5,"power":3,"spirit":1,"agility":2,"guard":0.5,"gear":1,"quality":1,"mind":1},"beast":{"hp":1,"power":1,"spirit":2,"agility":1,"guard":1,"gear":1.5,"quality":1,"mind":1.5},"spell":{"hp":0.5,"power":3,"spirit":2,"agility":1,"guard":1,"gear":1,"quality":1,"mind":1}}` | Trọng số rút trục điểm hành trang theo lối (nhân vào `ENEMY_BOOST_WEIGHT`, gdd 89 §5): thể tu nặng khí huyết / hộ thể, kiếm tu nặng pháp lực / thân pháp, pháp tu nặng pháp lực / linh lực. Tăng: lối đó nghiêng rõ hơn. |
| `combat.ENEMY_FIRE_CHANCE` | `{"lau_la":[0,0,0,0,0,0],"thuong":[0,0,0,0.05,0.1,0.15],"tinh_anh":[0,0,0.1,0.2,0.3,0.4],"boss":[0,0,0.25,0.4,0.55,0.7],"elite":[0,0,0.5,0.7,0.85,1]}` | Tỉ lệ tu sĩ địch có dị hỏa (gdd 89 §7) theo hạng (NPC siêu mạnh = `elite`) và cảnh giới (Phàm Nhân → Hóa Thần). Có lửa hợp hệ chủ lực mới mang. Tăng: hạng đó hay mang dị hỏa hơn (chiêu cùng hệ nặng tay hơn, `DI_HOA_COMBAT_BONUS`). |
| `combat.ENEMY_BEAST_FAMILIAR_ON` | `true` | Bật cách dựng phi nhân như con ngự linh hoang (gdd 89 §14): tư chất, dòng đặc tính, bậc chiêu thay điểm sở trường cộng thẳng và yêu đan bản mệnh. Tắt thì dựng đường cũ (điểm sở trường, yêu đan bản mệnh): test luật trận (`PLAIN_ENEMY`) và test so sức giữ đường cũ bằng cờ này. |
| `combat.ENEMY_BEAST_WILD_HP_MULT` | `1.36` | Bù khí huyết cho phi nhân dựng như con hoang (gdd 89 §14.1): nhân thêm sau `ENEMY_BEAST_HP_MULT`, chỉ khi bộ đồ có tư chất (không đụng con ngự linh, đồng minh, Vô Nhai Uyên vốn cũng nhân `ENEMY_BEAST_HP_MULT`). Huyết mạch rút như khi bắt trung bình chỉ ×0,77 và bậc chiêu 1 là ×0,85, nên bản mới hụt ~×0,56–0,70 sức so với điểm sở trường + yêu đan của HEAD; số này kéo mọi ô hạng × cảnh giới về không yếu hơn (đo ở `enemyBeast.test.ts`, `BEAST_PROBE=1`). Tăng: phi nhân hoang trâu hơn. |
| `combat.ENEMY_BEAST_WILD_POWER_MULT` | `1.38` | Bù uy cho phi nhân dựng như con hoang (gdd 89 §14.1): nhân pháp lực và uy mọi chiêu, cùng điều kiện với `ENEMY_BEAST_WILD_HP_MULT` (bộ có tư chất, không đồng minh, không con người chơi). Hai núm chỉnh cho từng vế (khí huyết, uy chiêu công) mỗi ô hạng × cảnh giới không thấp hơn HEAD và không vượt ~1,15 lần (đo ở `enemyBeast.test.ts`). Tăng: phi nhân hoang đánh nặng hơn. |
| `combat.ENEMY_BEAST_APTITUDE_SHIFT` | `{"lau_la":0,"thuong":0,"tinh_anh":1,"boss":2,"elite":3}` | Nấc tư chất và dòng đặc tính của phi nhân theo hạng (gdd 89 §14.2): mỗi nấc thêm một lượt rút, giữ lần cao nhất. `elite`: NPC siêu mạnh dạng thú. Tăng: hạng đó có huyết mạch / dòng tốt hơn, nên khí huyết và sát thương cao hơn. |
| `combat.ENEMY_BEAST_PATH_WEIGHT` | `3` | Trọng số rút dòng đặc tính hợp lối của phi nhân (gdd 89 §14.3). Tăng: dòng của con càng thiên về lối của nó. |
| `combat.AI_TEMPERATURE` | `[0.6,0.4,0.25,0.12]` | Nhiệt độ chọn phương án của AI theo bậc 0–3 (§13.2). Phương án được chấm 0–1 (tốt nhất = 1), chọn trong `AI_TOP_CHOICES` phương án đầu theo trọng số `exp((điểm - 1) / T)`. 0 = luôn chọn phương án tốt nhất (tất định, không tốn RNG). Tăng: bậc đó khó đoán và đánh kém hơn. |
| `combat.AI_LEVEL_UP` | `[0.1,0.15,0.25,0.35,0.45,0.55]` | Xác suất địch lên 1 bậc AI theo cảnh giới (Phàm Nhân → Hóa Thần). Tăng: địch cảnh giới đó thông minh hơn. |
| `combat.AI_LEVEL_UP_RANK` | `{"lau_la":-0.1,"thuong":0,"tinh_anh":0.15,"boss":0.3}` | Cộng vào xác suất lên bậc AI theo hạng (kết quả kẹp 0–1). Tăng: hạng đó thông minh hơn. |
| `combat.AI_LEVEL_UP_EXTRA_FROM` | `3` | Tinh anh / boss từ cảnh giới này trở lên gieo lần lên bậc thứ hai (3 = Kim Đan). Giảm: nhiều địch có hai lần gieo hơn. |
| `combat.AI_FORCE_LEVEL` | `-1` | Ép mọi địch về một bậc AI (0–3) để đo theo bậc; âm = không ép (dùng bậc đã rút). Chỉ dùng trong kịch bản đo. |
| `combat.AI_TOP_CHOICES` | `3` | Số phương án tốt nhất AI cân nhắc khi chọn theo nhiệt độ. Tăng: AI khó đoán hơn. |
| `combat.AI_SHIELD_FULL_RATIO` | `0.5` | Bậc 2+: không dựng thuẫn khi hộ thuẫn còn trên tỉ lệ này của trần (`SHIELD_CAP_RATIO`). Giảm: AI dựng thuẫn dè dặt hơn. |
| `combat.AI_LOOKAHEAD_WEIGHT` | `0.8` | Bậc 3 tính trước: giá trị lượt sau nhân hệ số này khi chấm cặp (lượt này, lượt sau). Tăng: AI nhịn đòn lượt này để dồn lượt sau nhiều hơn. |
| `combat.UY_AP` | `[1,1,1,1,1,1,1,1.3,1.1,1.1,1.1,1.5,1.2,1.2,1.2,2,1.3,1.3,1.3,2.2,1.4,1.4,1.4,1]` | Uy áp chiến lực của từng bước bậc k → k + 1 (bậc = 4 × cảnh giới + tiểu cảnh giới, §22); kịch bản có thể thử bộ số khác. Sinh từ `UY_AP_BY_REALM` (gdd 40 §16); kịch bản đổi cả mảng qua `combat.UY_AP`. |
| `combat.REALM_GAP_EFFECT` | `[1,0.5,0.15,0]` | Mọi khống chế, hiệu ứng hại, kích ấn: hệ số tỉ lệ theo cảnh giới đích − nguồn; phần tử cuối dùng từ chênh 3. |
| `combat.TALISMAN_BOSS_CONTROL_MULT` | `0.5` | Boss, thủ bảo: trói khó hơn và chỉ mất tối đa một lượt. |
| `combat.TALISMAN_BOSS_CONTROL_TURNS` | `1` |  |
| `combat.TALISMAN_CONTROL_CHANCE` | `0.75` | Phù trói (người chơi và địch): tỉ lệ gốc, trước chênh cảnh giới và boss. Giảm: phù trói khó trúng hơn. |
| `combat.EFFECT_CHANCE_MIN` | `0.15` | Sàn tỉ lệ trúng của hiệu ứng hại / trói: kháng không đẩy tỉ lệ xuống dưới mức này (tỉ lệ gốc vốn thấp hơn thì giữ nguyên). |
| `combat.CONTROL_CHANCE_BY_REALM` | `[0.6,0.65,0.7,0.75,0.8]` | Tỉ lệ trói gốc của chiêu địch thiếu `controlChance`, theo đại cảnh giới của kẻ ra chiêu (Phàm Nhân … Nguyên Anh trở lên); trói 2 lượt trừ 0,1. |
| `combat.TALISMAN_ESCAPE_DROP` | `0.4` | Phù độn: mỗi đại cảnh giới vượt phù giảm 40%, sàn 10%. |
| `combat.TALISMAN_ESCAPE_MIN` | `0.1` |  |
| `combat.ENEMY_TURN` | `{"actions":{"thuong":2,"tinh_anh":2,"boss":3,"lau_la":1},"combo":{"thuong":0,"tinh_anh":0.06,"boss":0.06,"lau_la":0},"oneshotFactor":0.25,"healBelow":0.3,"smartHealBelow":0.5,"shieldBelow":0.6,"burstAbove":0.4,"useChance":0.5,"dropByRealm":[0.25,0.25,0.2,0.12,0.08,0.06],"carry":{"thuong":0.5,"tinh_anh":0.7,"boss":0.7,"lau_la":0},"kitExtraByRealm":[0,0,1,2,4,6],"rareByRealm":[0.15,0.25,0.35,0.58,0.72,0.85],"healCap":0.3,"phuUy":1.3}` | Lượt của đơn vị AI gồm nhiều bước (gdd 12 §17): chiêu, Quyền cước, đan, phù đều là một bước. Mỗi lượt tối đa một chiêu công / khống chế; liên chiêu (thêm chiêu thứ hai) chỉ theo tỉ lệ hiếm. |
| `combat.ENEMY_KIT` | `{"thuong":["heal","attack"],"lau_la":[],"tinh_anh":["heal","heal","attack"],"boss":["heal","heal","attack","attack"]}` | Đồ mang theo mặc định của tu sĩ theo mức (yêu thú không dùng đan phù). Nội dung ghi `consumables` thì thay. Ghi lặp một loại thì tung riêng từng món; cảnh giới cao tung thêm `ENEMY_TURN.kitExtraByRealm` lượt mỗi loại. Phù thuẫn không có trong bộ mặc định: đo bằng kịch bản 14, boss có phù thuẫn khó hơn hẳn (Kết Đan thắng 100% → 77%). |
| `combat.ENEMY_KIT_BY_REALM` | `{"tinh_anh":[[],[],[],["control"],["control"],["control"]],"boss":[[],[],[],[],[],["shield"]]}` | Đồ cộng thêm theo cảnh giới địch (Phàm Nhân → Hóa Thần), sau lượt tung thêm `kitExtraByRealm` nên mỗi loại chỉ một món (gdd 53 A3): tinh anh từ Kết Đan thêm phù trói, boss từ Nguyên Anh thêm phù thuẫn. Thêm loại: hạng / cảnh giới đó mang thêm món đó. |
| `combat.ENEMY_KIT_BY_SECT` | `{"dan":{"thuong":["heal"],"tinh_anh":["heal","heal","burst"],"boss":["heal","heal","burst"]},"phu":{"thuong":["attack"],"tinh_anh":["attack","attack","control"],"boss":["attack","attack","control"]},"tran":{"tinh_anh":["control"],"boss":["control","control"]},"khi":{"thuong":["attack"],"tinh_anh":["attack","attack"],"boss":["attack","attack","attack"]},"kiem":{"tinh_anh":["attack"],"boss":["attack"]},"hoa_phap":{"tinh_anh":["attack"],"boss":["attack"]},"loi_phap":{"tinh_anh":["attack"],"boss":["attack"]},"bang_phap":{"tinh_anh":["attack"],"boss":["attack"]},"am_sat":{"tinh_anh":["control"],"boss":["control"]},"doc":{"thuong":["heal"],"tinh_anh":["heal"],"boss":["heal"]},"phat":{"thuong":["heal"],"tinh_anh":["heal"],"boss":["heal"]}}` | Đồ cộng thêm theo phái của địch (gdd 12 §28): cộng vào `ENEMY_KIT` của mức, tung riêng từng món như bộ mặc định (cảnh giới cao tung thêm `kitExtraByRealm`). Phái lấy từ `EnemyDef.phai` / `kieu`, hoặc phái của tông NPC. Phù thuẫn không có: boss mang phù thuẫn từng kéo Kết Đan thắng 100% → 77% (đoạn trên). Thêm / bớt một loại trong dòng một phái: địch phái đó mang nhiều / ít loại đó hơn. |
| `combat.ENEMY_BURST_SCALE` | `0.6` | Đan bộc phát của địch: tăng sát thương này nhân `1 + (BURST_DAMAGE_MULT − 1) × hệ số phẩm × ENEMY_BURST_SCALE` trong số lượt ghi trên đan. Tăng: địch bộc phát đau hơn. |
| `combat.ELEMENT_ADVANTAGE` | `1.3` | Sinh khắc: hệ chiêu khắc hệ thân người nhận thì nhân hệ số này (§3.2). Tăng: khắc chế đau hơn. |
| `combat.ELEMENT_DISADVANTAGE` | `0.7` | Sinh khắc: hệ chiêu bị hệ thân người nhận khắc thì nhân hệ số này (§3.2). Giảm: bị khắc càng yếu. |
| `combat.ELEMENT_FACTOR_MIN` | `0.5` | Kẹp hệ số sinh khắc nhiều hệ: sàn. Giảm: bị khắc kép yếu hơn nữa. |
| `combat.ELEMENT_FACTOR_MAX` | `1.5` | Kẹp hệ số sinh khắc nhiều hệ: trần. Tăng: khắc kép đau hơn. |
| `combat.DAC_KHAC` | `{"loi":{"am":1.3}}` | Đặc khắc (§3.3, gdd 59 §3): hệ chiêu → hệ của người nhận → hệ số, nhân thêm sau sinh khắc ngũ hành. Khóa theo hệ (địch tối mang hệ `am`), không theo chủng loại. Chỉ một luật "Lôi khắc Ám và tà vật" cho dễ nhớ (tà vật = chủng ma / quỷ / thi, tính như mang Ám ở `heSoHe`); Lôi chỉ có ở biến dị linh căn và mảnh hiếm. Tăng: hệ đó chuyên trị hệ nhận tương ứng mạnh hơn. |
| `combat.HE_SO_HE_TOI_DA` | `1.6` | Trần của sinh khắc × đặc khắc. Tăng: đòn khắc chế đau hơn khi cộng dồn đặc khắc. |
| `combat.BURST_DAMAGE_MULT` | `1.5` | Bộc phát (thiêu đốt thọ nguyên / đan): sát thương người chơi nhân hệ số này (gdd 12 §5.2, "nặng gấp rưỡi"). Tăng: bộc phát đau hơn. |
| `combat.BURN_LIFE_BURST_TURNS` | `4` | Thiêu đốt thọ nguyên: bộc phát kéo dài chừng này lượt (tính cả lượt dùng). Tăng: bộc phát lâu hơn. |
| `combat.BURN_LIFE_DAMAGE_MULT` | `2` | Thiêu đốt thọ nguyên: sát thương người chơi nhân hệ số này trong thời gian bộc phát (riêng, mạnh hơn đan; gdd 12 §5.2, đổi 2026-10-21). Tăng: đốt thọ phản kháng mạnh hơn. |
| `combat.PUNCH_SPELL_RATIO` | `0.4` | Quyền cước: uy lực cơ bản = tỉ lệ này × nền đánh (pháp lực; thân thể tu thì nền thể), cộng thêm cường hóa, tối đa cũng chừng này (gdd 40 §12). Tăng: đánh thường đau hơn. |
| `combat.BODY_POWER_EXPONENT` | `0.4` | Nền thể = pháp lực × (tỉ lệ khí huyết thân)^số mũ này (gdd 40 §12.7): càng dồn khí huyết càng mạnh nhưng chậm dần. Tăng: thể tu đánh đau hơn; 1 = tuyến tính như cũ. |
| `combat.BODY_POWER_BASE` | `1.15` | Nền thể nhân thêm hệ số cố định này (gdd 40 §12.7, 2026-10-24): giữ lợi thế thể tu đầu game khi khí huyết thân còn ít. Tăng: thể tu đánh đau hơn đều mọi cảnh giới. |
| `combat.CONTROL_DAMAGE_RATIO` | `0.5` | Chiêu khống chế gây sát thương bằng tỉ lệ này uy lực (tính cả khi AI chấm điểm chiêu). Tăng: chiêu trói đau hơn. |
| `combat.SHIELD_UY_MULT` | `1.5` | Chiêu thủ: hộ thuẫn = hệ số này × uy lực × hệ số phạm vi. Tăng: thuẫn dày hơn. |
| `combat.HEAL_UY_MULT` | `0.9` | Chiêu hồi phục: hồi = hệ số này × uy lực × hệ số phạm vi. Thấp hơn hộ thuẫn vì hồi không bị hộ thể trừ như đòn đánh (gdd 40 §15, 1,5 → 0,9). Tăng: chiêu hồi phục hồi nhiều hơn. |
| `combat.SHIELD_CAP_RATIO` | `0.6` | Trần hộ thuẫn (kể cả phù thuẫn) theo tỉ lệ khí huyết tối đa. Tăng: dựng được thuẫn dày hơn. |
| `combat.SCOPE_RULES` | `{"spreadSide":0.4,"all":0.6,"allies":0.6,"multiControl":0.5,"spreadTotal":1.2,"allTotal":2.4}` | Hệ số uy lực theo phạm vi (gdd 12 §16): lan (kẻ phụ), quần (mọi kẻ), đồng đội; `multiControl` là hệ số tỉ lệ trúng mỗi kẻ của khống chế và mọi hiệu ứng hại khi chiêu nhắm nhiều mục tiêu (giữ tên cũ cho mod). Tăng: chiêu diện rộng mạnh hơn. |
| `combat.CHILL_CAP` | `0.4` | Hàn khí giảm tối đa chừng này sát thương gây ra (40%). Tăng: hàn khí làm địch yếu đi nhiều hơn. |
| `combat.CHILL_STACK_SCALE` | `0.5` | Hàn khí là một tag có tầng: mỗi tầng giảm sát thương gây ra `ratio` của chiêu × hệ số này (ratio 0,1 → 5% mỗi tầng). Tăng: Hàn khí làm yếu địch nhiều hơn từ tầng đầu. |
| `combat.REGEN_HP_BASE` | `0.12` | Hồi xuân hồi mỗi lượt `ratio` × hệ số này × khí huyết tối đa của người nhận (ratio 0,25 → 3% mỗi lượt). Tăng: Hồi xuân hồi nhiều hơn, thân máu dày hưởng nhiều hơn. |
| `combat.CHILL_BOSS_MAX_STACK` | `2` | Boss chỉ lạnh, không thể bị đóng băng: tối đa chừng này tầng hàn khí. Tăng: boss bị làm yếu mạnh hơn. |
| `combat.DECAY_BOSS_MAX_STACK` | `1` | Tuyệt hồi (Ám): boss chỉ giữ chừng này tầng (thường 2 tầng, mỗi tầng giảm hồi `ratio` của chiêu). Tăng: boss bị cắt hồi mạnh hơn. |
| `combat.SUNDER_GUARD_CUT` | `0.25` | Phá giáp: mỗi tầng còn trừ chừng này hộ thể của mục tiêu (nhân: hộ thể × (1 − hệ số × tầng)). Tăng: Phá giáp mạnh hơn với thể tu / mục tiêu nhiều hộ thể. |
| `combat.ENDURE_GUARD_RATIO` | `0.2` | Bất khuất (`endure`): hộ thể cộng thêm nếu món không ghi `ratio`. Tăng: Bất khuất đỡ đòn mạnh hơn. |
| `combat.ENDURE_GUARD_CAP_BONUS` | `0.1` | Bất khuất: trong thời hạn trần hộ thể của người mang là `HO_THE_MAX` + chừng này (trần chung không đổi). Tăng: thể tu dày hộ thể hưởng Bất khuất nhiều hơn. |
| `combat.DETONATE_RATIO` | `0.8` | Dẫn bạo (`detonate`): phần sát thương theo lượt còn lại của độc / thiêu / xuất huyết nổ ngay nếu món không ghi `ratio`. Tăng: Dẫn bạo kết liễu mạnh hơn. |
| `combat.DOT_POWER_MULT` | `1.3` | Sức độc / thiêu / xuất huyết lúc gán nhân thêm hệ số này (2026-11-21: DoT ra chậm, dễ mất vì Tịnh hóa / địch chết, nên thua lối dồn hiệu ứng + Phệ hồn). Tăng: DoT đau hơn. |
| `combat.SHIELD_BREAK_RATIO` | `0.5` | Phá thuẫn: phần hộ thuẫn / phù thuẫn bị xé và phần thuẫn dựng mới bị cắt nếu món không ghi `ratio`. Tăng: Phá thuẫn mặc định mạnh hơn. |
| `combat.DEVOUR_BONUS_PER_KIND` | `0.15` | Phệ hồn (chiêu Ám `devour`): mỗi loại hiệu ứng hại mục tiêu đang mang cộng chừng này sát thương. Tăng: chiêu Phệ hồn kết liễu mạnh hơn. |
| `combat.DEVOUR_MAX_KINDS` | `3` | Phệ hồn chỉ đếm tối đa chừng này loại hiệu ứng hại (mức riêng của chiêu, như số tầng tối đa). |
| `combat.EFFECT_CHANCE_MAX` | `0.85` | Trần tỉ lệ trúng của hiệu ứng hại và khống chế do chiêu ghi. Giảm: hiệu ứng khó trúng hơn. |
| `combat.MAX_EFFECT_TRIES` | `3` | Mỗi lượt một đơn vị chỉ thử tối đa chừng này hiệu ứng / kích ấn. Tăng: một lượt gây được nhiều hiệu ứng hơn. |
| `combat.CHILL_FREEZE_STACKS` | `3` | Hàn khí chồng tới số tầng này thì mục tiêu (không phải boss) bị đóng băng, mất lượt. Giảm: dễ đóng băng hơn. |
| `combat.CONTROL_IMMUNITY_TURNS` | `2` | Sau khi bị khống chế (mất lượt / đóng băng), đơn vị miễn khống chế chừng này lượt. Tăng: khó bị trói liên tục hơn. |
| `combat.ITEMS_PER_TURN` | `10` | Mỗi lượt người chơi dùng tối đa chừng này món đan + phù cộng chung (phù độn thổ không tính). Tăng: dồn được nhiều món hơn trong một lượt. |
| `combat.WARD_TURNS` | `3` | Hộ thuẫn từ phù / vật phẩm giữ chừng này lượt. Tăng: thuẫn tồn tại lâu hơn. |
| `combat.HO_THE_MAX` | `0.6` | Hộ thể (giảm sát thương nhận) tiệm cận mức này mà không chạm (gdd 40 §18); thể chất `ho_the_tran` nâng thêm. Tăng: người đỡ đòn tốt hơn. |
| `combat.GUARD_CAPACITY` | `0.3` | Hộ thể: tổng gốc tới mức này thì giữ nguyên, vượt thì cong dần về `HO_THE_MAX` (gdd 40 §18). Tăng: dồn hộ thể được lâu hơn mới bị nén. |
| `combat.GUARD_CAPACITY_BODY` | `0.4` | Mức giữ nguyên hộ thể của thể tu (tâm pháp luyện thể đã thông; địch có món tag `the`). Phải nhỏ hơn `HO_THE_MAX`. |
| `combat.HP_CAPACITY` | `2` | Sức chứa nhục thân: tổng % khí huyết từ đồ / bộ / thể chất / bản mệnh (B) tới mức này thì giữ nguyên (2 = +200%), vượt thì nén dần (gdd 40 §17). Tăng: dồn khí huyết được lâu hơn mới bị nén. |
| `combat.HP_CAPACITY_BODY` | `3` | Sức chứa nhục thân của thể tu (tâm pháp luyện thể đã thông; địch có món tag `the`). Tăng: thể tu dồn khí huyết được xa hơn. |
| `combat.HP_CAPACITY_SOFT` | `1.5` | Độ mềm khi nén phần khí huyết vượt sức chứa: phần dư qua `K · ln(1 + dư / K)`. Tăng: nén nhẹ hơn (tới vô hạn thì như không nén); giảm: nén gắt hơn. |
| `combat.MARK_BURST_RATIO` | `0.5` | Kích ấn: sát thương kích phát tối đa bằng tỉ lệ này uy lực chiêu (tổng cả chiêu; cũng là trần điểm thưởng AI). Tăng: kích ấn đau hơn. |
| `combat.COMBAT_BACKLASH_CHANCE_PER_POINT` | `0.04` | Tỉ lệ phản phệ mỗi lượt = điểm nghịch × hệ số này (kẹp trần bên dưới), rồi nhân hệ số phản phệ. Tăng: kinh mạch nghịch dễ phản phệ hơn. |
| `combat.BACKLASH_CHANCE_CAP` | `0.4` | Trần tỉ lệ phản phệ (trước hệ số phản phệ). Tăng: phản phệ có thể thường xuyên hơn. |
| `combat.BACKLASH_HP_RATIO` | `0.05` | Phản phệ mất khí huyết = tỉ lệ này × hệ số phản phệ × khí huyết tối đa. Tăng: phản phệ đau hơn. |
| `combat.ENEMY_TALISMAN_REALM_BOOST` | `[1,1,1.5,2,2.5,3]` | Hệ số thêm cho phù công của ĐỊCH theo cảnh giới tờ phù (gdd 12 §5.1c): chỉ dùng cho phù địch (người chơi dùng công thức chiêu cùng phẩm). Chỉ số 0–5 (Phàm Nhân → Hóa Thần). Tăng: phù công của địch cảnh giới đó mạnh hơn. |
| `combat.ENEMY_SPEED_OFFSET_MIN` | `-10` | Độ lệch thân pháp của khuôn địch (`than_phap` trừ mặc định của `LOAI`): nhỏ nhất. |
| `combat.ENEMY_SPEED_OFFSET_MAX` | `10` | Độ lệch thân pháp của khuôn địch: lớn nhất. |
| `combat.ENEMY_SENSE_OFFSET_MIN` | `-10` | Độ lệch ẩn tức của khuôn địch (`an_tuc` trừ mặc định của `LOAI`): nhỏ nhất. |
| `combat.ENEMY_SENSE_OFFSET_MAX` | `10` | Độ lệch ẩn tức của khuôn địch: lớn nhất. |
| `combat.ENEMY_POWER_COEF_MIN` | `0.5` | Hệ số sức riêng của khuôn địch (`he_so_suc.khi_huyet` / `sat_thuong`): nhỏ nhất. |
| `combat.ENEMY_POWER_COEF_MAX` | `1.5` | Hệ số sức riêng của khuôn địch: lớn nhất. |
| `combat.PHU_COMMON_BASE_UY` | `3` | Chuẩn uy (tương đối) của phù công Phàm Nhân = hệ số này × hệ số phẩm. 3 = 10 × 1,2 / 4 (gdd 40 §5). |
| `combat.PHU_UY_BAND_LOW` | `0.7` | Dải uy lực phù công từ Luyện Khí so với chuẩn 1 (uy tương đối, gdd 40 §5): cận dưới. |
| `combat.PHU_UY_BAND_HIGH` | `1.4` | Dải uy lực phù công từ Luyện Khí so với chuẩn: cận trên. |
| `combat.PHU_COMMON_BAND_LOW` | `0.6` | Dải uy phù công Phàm Nhân so với chuẩn: cận dưới. |
| `combat.PHU_COMMON_BAND_HIGH` | `1.5` | Dải uy lực phù công Phàm Nhân so với chuẩn: cận trên. |
| `combat.BURN_LIFE_MAX_USES` | `2` | Số lần thiêu đốt thọ nguyên tối đa mỗi trận (§5.2). Tăng: đốt thọ liều được nhiều lần hơn. |
| `combat.BURN_LIFE_FIRST` | `0.05` | Giá thiêu đốt lần đầu: tỉ lệ thọ nguyên tối đa. Tăng: đốt thọ đắt hơn. |
| `combat.BURN_LIFE_SECOND` | `0.1` | Giá thiêu đốt lần hai: tỉ lệ thọ nguyên tối đa. Tăng: đốt thọ lần hai đắt hơn. |
| `combat.ESCAPE_SPEED_FACTOR_MIN` | `0.3` | Hệ số giá bỏ chạy theo thân pháp: sàn (kẹp 0,3–1). Giảm: nhanh hơn địch thì bỏ chạy càng rẻ. |
| `combat.ESCAPE_STONE_BASE` | `15` | Giá bỏ chạy bằng linh thạch: gốc × `ESCAPE_STONE_GROWTH` ^ cảnh giới địch. Tăng: ném đồ thoát thân đắt hơn. |
| `combat.ESCAPE_STONE_GROWTH` | `3` | Mỗi cảnh giới của địch nhân giá bỏ chạy bằng linh thạch chừng này lần. Tăng: gặp địch cao cảnh giới càng khó thoát bằng tiền. |
| `combat.ESCAPE_LIFE_RATIO` | `0.03` | Giá huyết độn: tỉ lệ thọ nguyên tối đa (trước hệ số thân pháp). Tăng: huyết độn đắt hơn. |
| `combat.ESCAPE_LOW_HP_BELOW` | `0.3` | Khí huyết hiện tại / tối đa dưới mức này (kiệt sức) thì cả hai giá bỏ chạy nhân `ESCAPE_LOW_HP_MULT` (gdd 12 §5.3). Tăng: dễ bị tính kiệt sức hơn. |
| `combat.ESCAPE_LOW_HP_MULT` | `2` | Hệ số giá bỏ chạy khi khí huyết dưới `ESCAPE_LOW_HP_BELOW`. Tăng: đánh tới kiệt mới chạy càng đắt. |
| `combat.ESCAPE_CRITICAL_HP_BELOW` | `0.1` | Khí huyết hiện tại / tối đa dưới mức này (cận tử) thì giá bỏ chạy nhân `ESCAPE_CRITICAL_HP_MULT`. Tăng: dễ bị tính cận tử hơn. |
| `combat.ESCAPE_CRITICAL_HP_MULT` | `3` | Hệ số giá bỏ chạy khi khí huyết dưới `ESCAPE_CRITICAL_HP_BELOW`. Tăng: chạy lúc cận tử càng đắt. |
| `combat.BLOOD_ESCAPE_INJURY` | `1` | Huyết độn sau khi đã giao chiến cộng chừng này bậc thương thế (gdd 12 §5.3). Tăng: huyết độn để lại thương nặng hơn. |
| `combat.DEATH_INJURY_FROM` | `2` | Mang thương thế từ mức này trở lên mà vẫn đánh và thua thì tử trận (gdd 12 §5.3). Giảm: dễ chết hơn; tăng: dễ sống hơn. |
| `combat.DEATH_REALM_GAP` | `2` | Thua trận không luật trước kẻ mạnh hơn mình từ chừng này đại cảnh giới thì tử trận dù đang lành (can-bang/chong-khai-thac §5.3). Tăng: vượt cấp thua đỡ chết. |
| `combat.ESCAPE_BLOCK_REALM_GAP` | `3` | Kẻ địch còn đứng hơn mình từ chừng này đại cảnh giới thì khí cơ khóa chặt: không huyết độn, ném đồ hay phù độn thổ được (can-bang/chong-khai-thac §5.6). Tăng: dễ thoát hơn. |
| `combat.INJURY_HP_PENALTY` | `0.2` | Khí huyết người chơi mất thêm mỗi bậc thương thế khi vào trận: × (1 − hệ số × thương thế). Tăng: mang thương vào trận yếu hơn. |
| `combat.ENEMY_ESCAPE_CHANCE` | `{"lau_la":{"tu_si":0.2,"yeu_thu":0},"thuong":{"tu_si":0.2,"yeu_thu":0},"tinh_anh":{"tu_si":0.2,"yeu_thu":0.2},"boss":{"tu_si":0.2,"yeu_thu":0}}` | Tỉ lệ bỏ chạy mỗi lượt theo mức × loại (khuôn không ghi `bo_chay`). Boss phi nhân giữ ổ nên 0; muốn chạy thì khuôn ghi `bo_chay` hoặc đặc tính `tron_chay` (gdd 40 §9 đợt 5). Tăng: địch hay bỏ chạy hơn. Đổi khi đo: `combat.ENEMY_ESCAPE_CHANCE.boss.yeu_thu=0.1`. |
| `combat.ENEMY_FLEE_HP_BELOW` | `0.25` | Thủ lĩnh địch dưới tỉ lệ khí huyết này mới tính chuyện bỏ chạy. Tăng: địch tháo chạy sớm hơn. |
| `combat.ENEMY_FLEE_SPEED_RATIO` | `0.7` | Thủ lĩnh địch chỉ bỏ chạy được khi thân pháp tối thiểu bằng tỉ lệ này thân pháp người chơi. Giảm: địch chậm hơn vẫn chạy được. |
| `combat.AI_CALC_HEAL_BELOW` | `0.35` | Kẻ tính toán: khí huyết dưới tỉ lệ này thì ưu tiên chiêu hồi phục. Tăng: địch hồi phục sớm hơn. |
| `combat.AI_WILD_HEAL_BELOW` | `0.3` | Kẻ đánh theo bản năng: khí huyết dưới tỉ lệ này thì ưu tiên chiêu hồi phục. Tăng: địch hồi phục sớm hơn. |
| `combat.AI_CALC_GUARD_BELOW` | `0.5` | Kẻ tính toán: khí huyết dưới tỉ lệ này thì ưu tiên chiêu thủ. Tăng: địch phòng thủ sớm hơn. |
| `combat.AI_CONTROL_MIN_CHANCE` | `0.3` | AI chỉ chọn chiêu khống chế khi tỉ lệ trói đạt mức này. Tăng: AI kén khống chế hơn. |
| `combat.AI_READ_WINDOW` | `[0,0,5,6]` | Bắt bài (gdd 92 §4.1), theo bậc AI 0–3: cửa sổ hành động gần nhất và số lần một nhãn phải lặp để địch nhìn thấu (Mưu sâu 4/5, Lão luyện 3/6; bậc 0–1 không). |
| `combat.AI_READ_NEED` | `[0,0,4,3]` |  |
| `combat.AI_READ_BONUS` | `0.6` | Điểm cộng cho chiêu khắc thói quen đã bị nhìn thấu, nhân max(uy chiêu, 0,3 × pháp lực). Tăng: địch đổi lối đáp mạnh tay hơn. |
| `combat.AI_CUNNING_SCALE` | `[0,0.5,0.8,1]` | AI tinh quái (gdd 92 §4) theo bậc 0–3: hệ số nhân mọi điều chỉnh (giữ Dẫn bạo, không phí hiệu ứng lên mục tiêu sắp chết, ưu đứa hồi / buff). |
| `combat.AI_DETONATE_HOLD` | `0.7` | Giữ Dẫn bạo: trừ hằng này × phần nổ dự kiến khi vết thương chưa dày. Tăng: AI nhịn Dẫn bạo lâu hơn. |
| `combat.AI_DETONATE_MIN_LAYERS` | `2` | Vết thương coi là dày khi mục tiêu có từ ngần này bản (hoặc có bản sắp hết lượt). |
| `combat.AI_CUNNING_TARGET` | `0.25` | Điểm cộng chọn mục tiêu đang hồi / buff (thang 0–1 của điểm mục tiêu). |
| `combat.ENEMY_BUILD_CANDIDATES_ON` | `true` | Bật dựng K bộ ứng viên rồi chọn bộ tốt nhất (gdd 92 §5, số K ở `balance/ai.ts`). Tắt: mọi tu sĩ giữ bộ đầu (dùng khi đo so bản trước / test). |
| `combat.AI_HEAL_WEIGHT` | `0.8` | AI bậc 1+ (gdd 92 §4): trọng số giá trị hồi máu so với điểm chiêu công (cùng đơn vị sát thương). Tăng: AI hồi sớm hơn. |
| `combat.AI_SUSTAIN_HEAL_MULT` | `1.5` | AI bậc 1+: nhãn `sustain` của phái nhân giá trị hồi máu với hằng này. |
| `combat.AI_SHIELD_WEIGHT` | `0.8` | AI bậc 1+: trọng số giá trị thuẫn (phần thuẫn chặn được đòn kế của đối thủ). Tăng: AI dựng thuẫn nhiều hơn. |
| `combat.AI_DANGER_WEIGHT` | `1` | AI bậc 1+: hồi / thuẫn đáng thêm `1 + hằng này × độ nguy` (độ nguy = đòn kế / máu hiện có, kẹp 0..1,5). Tăng: gặp đòn nặng AI thủ sớm hơn. |
| `combat.AI_ENDURE_HP_MAX` | `0.6` | AI bậc 1+: Bất khuất chỉ có giá khi khí huyết không quá tỉ lệ này (và đòn kế có thể hạ mình). |
| `combat.AI_ENDURE_WEIGHT` | `0.8` | AI bậc 1+: giá Bất khuất = hằng này × khí huyết hiện có (phần mạng giữ được). |
| `combat.AI_CLEANSE_DEBUFF_WEIGHT` | `0.3` | AI bậc 1+: giá mỗi hiệu ứng hại khác DoT mà Tịnh hóa gỡ = hằng này × pháp lực của mình. |
| `combat.AI_CLEANSE_SURE_COUNT` | `2` | AI bậc 1+: Tịnh hóa khi dính từ ngần này hiệu ứng hại, hoặc DoT còn lại ≥ `AI_CLEANSE_SURE_DOT` khí huyết hiện có, thì giá nhân `AI_CLEANSE_SURE_MULT` (gần như chắc dùng). |
| `combat.AI_CLEANSE_SURE_DOT` | `0.15` |  |
| `combat.AI_CLEANSE_SURE_MULT` | `3` |  |
| `combat.AI_KILLER_UY_RATIO` | `1.5` | AI bậc 1+: đối thủ có "sát chiêu" sẵn sàng khi chiêu công đã hồi, uy ≥ hằng này × uy trung bình các chiêu công còn lại (hoặc Quyền cước nếu chỉ có một). |
| `combat.AI_CONTROL_BLOCK_WEIGHT` | `0.7` | AI bậc 1+: khống chế đáng thêm hằng này × sát thương sát chiêu của đối thủ × tỉ lệ trói khi đối thủ có sát chiêu sẵn sàng. |
| `combat.COMBO_ONESHOT_HP_ABOVE` | `0.6` | Liên chiêu: chỉ xét "đủ hạ một lượt" khi mục tiêu đang trên tỉ lệ khí huyết này (dưới mức đó là chuyện thường). |
| `combat.PLAYER_TARGET_WEIGHT` | `2` | Địch ngẫu nhiên chọn mục tiêu: người chơi nặng gấp chừng này lần đồng minh. Tăng: địch nhắm người chơi nhiều hơn. |
| `combat.INJURY_HP_NONE_FROM` | `0.6` | Khí huyết thấp nhất / tối đa từ mức này trở lên: không thương thế. Tăng: dễ mang thương hơn. |
| `combat.INJURY_HP_LIGHT_FROM` | `0.3` | Khí huyết thấp nhất / tối đa từ mức này (dưới mức không thương) trở lên: thương nhẹ; thấp hơn là thương nặng. |
| `combat.WOUND_HEAL_YEARS_PER_HP` | `0.5` | Năm dưỡng thương cộng thêm cho mỗi 100% khí huyết tối đa hồi lại trong trận (khí huyết cuối trừ thấp nhất), chỉ khi đang mang thương. Mang đan / bảo vật hồi máu thì vết thương lành nhanh hơn. Tăng: hồi máu trong trận rút ngắn thời gian lành nhiều hơn. |
| `combat.COMBAT_YEARS_PER_ROUND` | `0.008333333333333333` | Năm mỗi hiệp khi thắng, bỏ chạy hoặc địch rút (gdd 25 §8.1), chừng 3 ngày; trước khi nhân hệ số cảnh giới. Tăng: trận ăn nhiều thọ hơn. |
| `combat.COMBAT_YEARS_MAX` | `0.25` | Năm trận tối đa, cũng là năm khi thua / hết hiệp (thời gian thoát thân). Tăng: trận dài và thua tốn thọ hơn. |
| `combat.COMBAT_BOSS_YEARS_MULT` | `2` | Boss (và tầng cuối bí cảnh) tốn gấp chừng này lần năm. |
| `combat.LOSS_ROBBED_RATIO` | `0.3` | Thua trận trước tu sĩ: tỉ lệ bị cướp. |
| `combat.ALLY_LOOT_SHARE` | `0.3` | Thắng có đồng minh: tỉ lệ chia thưởng cho đồng minh. |
| `combat.FEUD_LEVEL_BY_ACT` | `{"kill":[1,1,3],"cripple":[0,1,1],"spare":[0,0,1],"kill_attacker":[1,1,2]}` | Mức thù khi hạ người của thế lực: theo cách ra tay × chức vụ người bị hạ [nhẹ, vừa, nặng] (0 = không ghi thù). Nhẹ: tạp dịch, ngoại môn, đệ tử thường; vừa: nội môn; nặng: chân truyền trở lên, thiếu gia. Tăng: thế lực thù dai hơn. |
| `combat.LAN_LEN_BAO_THU` | `3` | Ghi thù lần thứ mấy thì thành báo thù. Giảm: thế lực dễ báo thù hơn. |
| `combat.DANH_VONG_THU` | `{"1":-3,"2":-5,"3":-10}` | Danh vọng với đại tông của nước thế lực ở theo mức thù vừa ghi. Tăng độ lớn: gây thù mất danh vọng nặng hơn. |
| `combat.NAM_GOC_HET_GHI_THU` | `10` | Thù nhạt: mức 1 hết sau 10 năm ở ngoài, mức 2 hạ sau 30; bế quan / luyện chế không tính. Tăng: thù dai hơn. |
| `combat.NAM_GOC_HA_BAO_THU` | `30` |  |
| `combat.TI_LE_NHAN_RA` | `0.35` | Bị truy nã mà vào chỗ đông người (thôn, trấn, thành, kinh đô) trong tầm: tỉ lệ bị nhận ra. Tăng: truy nã nguy hiểm hơn. |
| `combat.TI_LE_DUOI_KIP` | `0.35` | Kẻ đang truy đuổi đuổi kịp mỗi lần người chơi tới nơi mới. Tăng: bỏ chạy khó dứt hơn. |
| `combat.LAN_TRUY_DUOI` | `3` | Số lần đuổi kịp tối đa và thời hạn (năm thật) của một lần truy đuổi. Tăng: kẻ đuổi bám lâu / nhiều hơn. |
| `combat.NAM_GOC_TRUY_DUOI` | `3` |  |
| `combat.SO_THE_LUC_GAN` | `3` | Kẻ địch có thế lực gần: rút trong từng này thế lực gần nhất. Tăng: thế lực gây sự đa dạng, xa hơn. |
| `combat.NAM_GOC_TIN_THU` | `[0.5,2]` | Tin thù oán (báo thù, truy nã) tới tai người chơi sau từng này năm thật. Tăng: người chơi nghe tin muộn hơn. |
| `combat.CANH_GIOI_SUU_HON` | `2` | Sưu hồn cần thần thức đủ mạnh: từ cảnh giới này, và kẻ bại trận kém người chơi ít nhất một đại cảnh giới. Tăng: sưu hồn đến muộn hơn. |
| `combat.TI_LE_HOI_MA_THUONG` | `0.35` | Kẻ được tha / bị sưu hồn có thể quay lại (gdd 12 §21): tỉ lệ quay lại. Tăng: tha người hay gặp lại hơn. |
| `combat.TI_LE_HOI_OAN_HAN` | `0.3` | Kẻ được tha quay lại: tỉ lệ mang oán dù không phải ác nhân / vai nặng. Tăng: tha người dễ rước oán hơn. |
| `combat.PURSUIT_YEARS_MIN` | `0.05` | Một chặng đuổi theo kẻ tháo chạy tốn tối thiểu chừng này năm thật. Tăng: đuổi theo tốn thời gian hơn. |
| `combat.PURSUIT_YEARS_SPAN` | `0.05` | Thời gian một chặng đuổi dao động thêm [0, chừng này) năm. Tăng: chặng đuổi dài và khó đoán hơn. |
| `combat.PURSUIT_CHANCE_MIN` | `0.05` | Tỉ lệ đuổi kịp: sàn và trần. |
| `combat.PURSUIT_CHANCE_MAX` | `0.95` |  |
| `combat.PURSUIT_CHANCE_BASE` | `0.5` | Tỉ lệ đuổi kịp gốc khi ngang tốc. Tăng: đuổi kịp dễ hơn. |
| `combat.PURSUIT_SPEED_WEIGHT` | `0.4` | Mỗi đơn vị chênh thân pháp (ta / địch − 1) cộng chừng này vào tỉ lệ đuổi kịp. Tăng: thân pháp quan trọng hơn. |
| `combat.PURSUIT_PERCEPTION_WEIGHT` | `0.15` | Thần thức cộng tối đa chừng này vào tỉ lệ đuổi kịp (thần thức / (thần thức + nửa điểm)). Tăng: thần thức dò dấu hiệu quả hơn. |
| `combat.PURSUIT_PERCEPTION_HALF` | `100` | Thần thức đạt giá trị này thì cộng một nửa mức tối đa. Tăng: cần thần thức cao mới có lợi. |
| `combat.RELEASE_SINGLE_LOOT_CHANCE` | `0.5` | Buông tha kẻ tháo chạy: vật lẻ (một món) nhặt được theo tỉ lệ này. Tăng: nhặt chiến lợi phẩm lẻ dễ hơn. |
| `combat.RELEASE_REVENGE_CHANCE` | `0.1` | Buông tha kẻ tháo chạy là người: tỉ lệ ôm hận tìm tới sau. Tăng: tha người dễ sinh kẻ thù. |
| `combat.RULED_DUEL_GRUDGE_CHANCE` | `0.15` | Thắng người ở trận có luật (lôi đài, đại bỉ, tỉ thí): kẻ bại tâm tính hẹp hòi (`hiem`) ngứa mắt ghi thù riêng với tỉ lệ này. Tăng: thắng đồng môn dễ sinh kẻ thù. |
| `combat.RULED_DUEL_FRIEND_CHANCE` | `0.15` | Như trên nhưng kẻ bại trọng nghĩa (`trong_nghia`) mến tài mà kết đạo hữu với tỉ lệ này. Tăng: tỉ thí dễ kết bạn. |
| `combat.RARE_DROP_CHANCE` | `[1,0.7,0.4,0.1,0.062,0.044,0.026,0.013]` | Tỉ lệ rơi món quý mỗi lần thắng, theo phẩm (chỉ số = phẩm − 1): Phàm 100% · Hoàng 70% · Huyền 40% · Địa 10% · Thiên 6,2% · Tiên 4,4% · Thần 2,6% · Nghịch Thiên 1,3% (Địa trở lên hạ một nửa 2026-10-19; Thiên trở lên ×0,88 khi có pity ẩn 2026-11-25, gdd 98 §2.2). Chỗ duy nhất đặt tỉ lệ: khuôn địch muốn rơi dễ / khó hơn thì ghi `uu_tien` (hệ số), không ghi số tuyệt đối. Tăng: đồ quý rơi dễ hơn. |
| `combat.RARE_DROP_RANK_FACTOR` | `{"lau_la":0.5,"thuong":1,"tinh_anh":1.5,"boss":2}` | Hệ số tỉ lệ rơi món quý theo mức địch vừa hạ (đồ rơi của sự kiện sau trận cũng theo mức trận đó). Tăng: mức đó rơi dễ hơn. |
| `combat.KIT_DROP_MAX` | `0.1` | Trần tỉ lệ rơi gốc của món trong bộ đồ địch (gdd 40 §10.14 mục 13): tỉ lệ = min(`RARE_DROP_CHANCE[phẩm]`, hằng này) × hệ số hạng. Kẹp vì bảng `roi_quy` cho Huyền 40%, Hoàng 70% sẽ xả đồ dày ở Luyện Khí – Trúc Cơ. Tăng: đồ địch mang rơi dễ hơn ở phẩm thấp. |
| `combat.ELITE_ENEMY_IDS` | `["enemy.chuong_mon","enemy.thai_thuong_truong_lao","enemy.truong_lao_nguyen_anh"]` | Khuôn địch luôn mang bộ xịn (phẩm chuẩn, khôn = 1, món mạnh nhất): chưởng môn, thái thượng trưởng lão, trưởng lão Nguyên Anh. NPC có tên ngồi trên các khuôn này cũng vậy. |
| `combat.ELITE_ELDER_REALM` | `4` | NPC trưởng lão từ cảnh giới này trở lên (4 = Nguyên Anh) mang bộ xịn. Tăng: chỉ trưởng lão cao hơn mới xịn. |
| `combat.TRAIT_STONE_PHYSICAL_MULT` | `0.65` | Thạch bì: đòn thường / thể tu (hệ vô sắc) vào kẻ mang đặc tính chịu hệ số này. Giảm: đánh thường càng vô dụng. |
| `combat.TRAIT_STONE_SPELL_MULT` | `1.15` | Thạch bì: pháp thuật (đòn có hệ) chịu hệ số này. Tăng: pháp thuật càng hiệu quả. |
| `combat.TRAIT_REGEN_RATIO` | `0.03` | Sinh sôi: đầu lượt hồi chừng này tỉ lệ khí huyết tối đa (mất lượt hồi nếu trúng hỏa). Tăng: quái trâu hơn. |
| `combat.TRAIT_ESCAPE_FROM_ROUND` | `3` | Thoát độn: từ hiệp này trở đi quái bắt đầu tính chuyện bỏ chạy. |
| `combat.TRAIT_ESCAPE_CHANCE` | `0.3` | Thoát độn: tỉ lệ bỏ chạy mỗi lượt của quái (chỉ khi là con cuối còn đứng). Tăng: phải đánh nhanh hơn. |
| `combat.TRAIT_SUMMON_EVERY` | `4` | Hú bầy: cứ mỗi chừng này lượt của quái thì gọi thêm một lâu la (tối đa `DICH_TOI_DA` địch). Giảm: gọi dày hơn. |
| `combat.TRAIT_SUMMON_MAX` | `2` | Hú bầy: mỗi con gọi tối đa chừng này lần mỗi trận (gdd 32 §13.1). Tăng: trận kéo dài, đàn đông hơn. |
| `combat.TRAIT_REFLECT_RATIO` | `0.2` | Phản chấn: phản lại tỉ lệ này sát thương nhận từ đòn thường / thể tu (cận chiến). Tăng: đánh thường đau hơn cho người đánh. |
| `combat.TRAIT_LEECH_RATIO` | `0.3` | Hút huyết: hồi tỉ lệ này sát thương gây ra. Tăng: kéo dài trận hơn. |
| `combat.TRAIT_PHANTOM_DODGE` | `0.5` | Hư ảnh: xác suất né đòn đơn mục tiêu ở hiệp lẻ. Tăng: khó đánh hơn. |
| `combat.TRAIT_BERSERK_BELOW` | `0.5` | Cuồng bạo: khi khí huyết dưới tỉ lệ này thì cuồng bạo. |
| `combat.TRAIT_BERSERK_DAMAGE_MULT` | `1.3` | Cuồng bạo: hệ số sát thương khi đã cuồng bạo (đồng thời bỏ chiêu thủ / hồi). Tăng: giai đoạn cuối đau hơn. |
| `combat.TRAIT_SPLIT_COUNT` | `2` | Phân thân: số con tách ra khi chết lần đầu (gồm cả con đứng lại tại chỗ). |
| `combat.TRAIT_SPLIT_HP_RATIO` | `0.25` | Phân thân: khí huyết mỗi con = tỉ lệ này khí huyết tối đa gốc. |
| `combat.TRAIT_SPLIT_COPY_DAMAGE` | `0.6` | Phân thân: uy chiêu / pháp lực của ảnh thân (bản sao) nhân hệ số này; ảnh thân không mang đặc tính. Tăng: ảnh thân đau hơn. |
| `combat.TRAIT_REBIRTH_HP_RATIO` | `0.4` | Niết bàn: sống lại với tỉ lệ này khí huyết tối đa. |
| `combat.TRAIT_REBIRTH_FIRE_MULT` | `1.2` | Niết bàn: sau khi sống lại sát thương hệ hỏa nhân hệ số này. |
| `combat.TRAIT_ELEMENTAL_WEAK_MULT` | `1.3` | Thân nguyên tố: nhận thêm hệ số này từ hệ khắc nó (nhân sau sinh khắc thường). Tăng: chọn hệ đúng quan trọng hơn. |
| `combat.TRAIT_SELF_DESTRUCT_BELOW` | `0.15` | Tự bạo: bật khi khí huyết dưới tỉ lệ này (gdd 32 §13.2). |
| `combat.TRAIT_SELF_DESTRUCT_RATIO` | `0.6` | Tự bạo: mỗi người phe ta mất tỉ lệ này khí huyết tối đa CỦA KẺ NỔ. |
| `combat.TRAIT_SELF_DESTRUCT_TARGET_CAP` | `0.5` | Tự bạo: trần mỗi người chịu = tỉ lệ này khí huyết tối đa của chính người đó. Giảm: cú nổ bớt chí mạng. |
| `combat.TRAIT_CALL_DELAY` | `3` | Cầu viện: số lượt của kẻ cầu viện từ lúc bóp phù tới khi viện binh tới. Tăng: có thêm thời gian giết nó. |
| `combat.TRAIT_FORMATION_MIN` | `3` | Kết trận: số địch mang đặc tính còn đứng tối thiểu để trận thế giữ; dưới ngưỡng thì vỡ hẳn. |
| `combat.TRAIT_FORMATION_MULT` | `0.75` | Kết trận: hệ số sát thương con mang đặc tính nhận khi trận thế còn. Giảm: phải phá trận sớm hơn. |
| `combat.TRAIT_SWORD_INTENT_STEP` | `0.06` | Kiếm ý: mỗi tầng cộng chừng này vào hệ số sát thương gây ra. |
| `combat.TRAIT_SWORD_INTENT_MAX` | `5` | Kiếm ý: số tầng tối đa. |
| `combat.TRAIT_PACK_STEP` | `0.08` | Bầy đàn: sát thương cộng thêm cho mỗi yêu thú khác cùng phe còn đứng. |
| `combat.TRAIT_PACK_MAX` | `3` | Bầy đàn: số yêu thú khác tối đa được tính. |
| `combat.__modPrivate` | `{}` |  |
## crafting

| Khóa | Giá trị | Ghi chú |
|---|---|---|
| `crafting.BAC_NGHE` | `[{"diem":0,"canhGioi":0,"kinhNghiem":0},{"diem":8,"canhGioi":1,"kinhNghiem":40},{"diem":16,"canhGioi":2,"kinhNghiem":120},{"diem":24,"canhGioi":3,"kinhNghiem":300},{"diem":32,"canhGioi":4,"kinhNghiem":600}]` | Bậc nghề (§3): điểm cộng, cảnh giới tối thiểu, kinh nghiệm để dự khảo hạch lên bậc này. Kinh nghiệm tính riêng từng bậc (không cộng dồn; qua khảo hạch thì về 0, §15.5). Tăng điểm: dễ thành mẻ hơn; tăng kinh nghiệm: lên bậc chậm hơn. |
| `crafting.PHAT_VUOT_BAC` | `20` | Luyện vượt trần bậc: trừ chừng này điểm và không ra Cực. Tăng: luyện vượt bậc khó hơn. |
| `crafting.HE_SO_KINH_NGHIEM` | `{"hong_nang":0,"hong":0.5,"ha":1,"trung":2,"thuong":3,"cuc":5}` | Kinh nghiệm nghề mỗi mẻ = phẩm × hệ số theo kết quả. Tăng: lên bậc nghề nhanh hơn (chỉnh từng ô để thưởng thành phẩm cao). |
| `crafting.EXP_RANGE_FACTOR` | `{"above":1.5,"atCap":1,"below1":0.25}` | Hệ số tầm của kinh nghiệm mẻ (§15.5) theo phẩm món so với trần phẩm T của bậc hiện tại: `above` = T + 1 (vượt bậc), `atCap` = T, `below1` = T − 1; thấp hơn nữa thì 0. Tăng: mức tương ứng lên bậc nhanh hơn. |
| `crafting.THAN_THUC_THAY_SO` | `40` | Thần thức hiệu dụng từ mức này thì thấy tỉ lệ dạng số. Giảm: dễ thấy số chính xác hơn. |
| `crafting.THAN_THUC_THAY_CHU` | `15` | Thần thức hiệu dụng từ mức này thì thấy tỉ lệ dạng chữ (dưới nữa là ẩn). Giảm: dễ thấy gợi ý hơn. |
| `crafting.HOA_HAU` | `{"on":{"diem":10,"nam":1.5,"pb":[0.4,0.5,0.1],"hongNang":0},"thuong":{"diem":0,"nam":1,"pb":[0.25,0.5,0.25],"hongNang":0.25},"lieu":{"diem":-10,"nam":0.75,"pb":[0.1,0.45,0.45],"hongNang":0.5}}` | Hỏa hầu (§5.2): điểm, hệ số thời gian, phân bố Hạ / Trung / Thượng khi thành, phần hỏng nặng trong số lần hỏng. Tăng điểm: hỏa hầu đó dễ thành hơn; tăng nam: mẻ lâu hơn. |
| `crafting.DIEM_KEN_HOA` | `5` | Bí phương kén hỏa: đúng lửa +5, ngược lửa −5. Tăng: chọn sai lửa phạt nặng, chọn đúng thưởng nhiều. |
| `crafting.NAM_THIEU_DOT` | `2` | Một hơi (phù) / Huyết luyện (bảo) thiêu đốt chừng này năm thọ nguyên mỗi mẻ để bỏ phần hỏng nặng (§5.2). Tăng: Liều tốn thọ hơn. |
| `crafting.DIEM_MOI_DAI_CANH_GIOI` | `15` | Điểm cộng mỗi đại cảnh giới (§5.3). Tăng: tu vi cao dễ thành mẻ hơn. |
| `crafting.DIEM_MOI_TIEU_CANH_GIOI` | `4` | Điểm cộng mỗi tiểu cảnh giới. Tăng: tu vi cao dễ thành mẻ hơn. |
| `crafting.DIEM_MOI_BAC_LO` | `3` | Điểm cộng mỗi bậc phẩm của lò / phù bút. Tăng: dụng cụ tốt đáng giá hơn. |
| `crafting.DIEM_PHAT_THUONG_THE` | `5` | Điểm phạt mỗi tầng thương thế. Tăng: bị thương luyện càng khó. |
| `crafting.DIEM_DAN_CUNG_HE` | `6` | Dẫn dược cùng hệ món luyện: cộng chừng này điểm. Tăng: dẫn dược hợp hệ đáng dùng hơn. |
| `crafting.DIEM_DAN_KHAC` | `-15` | Dẫn dược khắc hệ món luyện: trừ chừng này điểm (số âm). Giảm: dẫn dược sai hệ phạt nặng hơn. |
| `crafting.DIEM_PHU_MOI_NAC` | `4` | Phụ liệu cao hơn yêu cầu: cộng chừng này điểm mỗi bậc phẩm. Tăng: phụ liệu xịn đáng tiền hơn. |
| `crafting.DIEM_LINH_CAN` | `6` | Linh căn hợp (Hỏa cho đan / bảo, cùng hệ lá phù cho phù): cộng chừng này điểm. Tăng: linh căn đáng giá hơn. |
| `crafting.DI_HOA_HOP_HE` | `1.5` | Lửa cùng hệ với món đang luyện cộng thêm phần này cho dị hỏa (§15.3). Tăng: dị hỏa hợp hệ mạnh hơn. |
| `crafting.DIEM_PHONG_SON_MON` | `10` | Điểm nơi luyện đan phòng / khí phòng sơn môn (§10). Tăng: luyện ở tông dễ thành hơn. |
| `crafting.DIEM_HOANG_DA` | `-5` | Điểm nơi luyện giữa hoang dã (số âm, §8). Giảm: luyện ngoài trời khó hơn. |
| `crafting.DIEM_DONG_PHU` | `5` | Điểm nơi luyện ở động phủ của mình (gdd 19 §1.5), không mùi đan. Tăng: luyện ở động phủ lợi hơn. |
| `crafting.DIEM_LUA_DAT_LUYEN_BAO` | `5` | Điểm riêng của luyện bảo ở hoang dã có lửa đất (hoang mạc / yêu vực). Tăng: tìm lửa đất đáng hơn. |
| `crafting.KINH_NGHIEM_NGHE_GIANG` | `20` | Nghe giảng lại khi hết bí phương để học: cộng chừng này kinh nghiệm nghề. Tăng: nghe giảng lên bậc nhanh hơn. |
| `crafting.PHAM_HONG_NANG_NANG` | `4` | Hỏng nặng từ phẩm này trở lên thì thương thế nặng hơn. Giảm: món thấp phẩm cũng dễ bị thương nặng. |
| `crafting.THUONG_THE_HONG_NANG_CAO` | `2` | Hỏng nặng ở phẩm từ ngưỡng `PHAM_HONG_NANG_NANG`: thương thế cộng chừng này tầng. Tăng: luyện món cao phẩm hỏng nặng đau hơn. |
| `crafting.THUONG_THE_HONG_NANG_THAP` | `1` | Hỏng nặng ở phẩm dưới ngưỡng: thương thế cộng chừng này tầng. Tăng: hỏng nặng món thường cũng đau hơn. |
| `crafting.NGHE_NUMBERS` | `{"luyen_dan":{"heSoNam":1,"so":[1,2,3,4]},"che_phu":{"heSoNam":0.5,"so":[2,3,5,6]},"luyen_bao":{"heSoNam":1.5,"so":[1,1,1,1]},"tran_phap":{"heSoNam":1,"so":[1,1,2,2]}}` | Hệ số năm mỗi mẻ (§5.4) và số thành phẩm mặc định ở Hạ / Trung / Thượng / Cực (§6) theo nghề. Tăng heSoNam: mẻ lâu hơn; tăng so: ra nhiều thành phẩm hơn. |
| `crafting.DO_KHO_GOC` | `10` | Độ khó mẻ = gốc + mỗi phẩm × (phẩm − 1). Tăng: món cao phẩm khó thành hơn. |
| `crafting.DO_KHO_MOI_PHAM` | `15` | Độ khó tăng mỗi bậc phẩm của món luyện. Tăng: món cao phẩm khó thành hơn. |
| `crafting.TI_LE_THANH_GOC` | `0.5` | Tỉ lệ thành = gốc + (điểm − độ khó) × hệ số, kẹp trong [tối thiểu, tối đa]. Gốc tăng: mẻ nào cũng dễ thành hơn. |
| `crafting.TI_LE_THANH_MOI_DIEM` | `0.03` | Mỗi điểm hơn độ khó cộng chừng này tỉ lệ thành. Tăng: điểm có sức nặng hơn. |
| `crafting.TI_LE_THANH_MIN` | `0.05` | Sàn tỉ lệ thành. Tăng: mẻ khó mấy cũng có cơ may hơn. |
| `crafting.TI_LE_THANH_MAX` | `0.95` | Trần tỉ lệ thành. Giảm: luôn có rủi ro hỏng. |
| `crafting.TI_LE_CUC` | `0.1` | Phần của ô Thượng đổi thành Cực khi bậc đủ. Tăng: Cực dễ ra hơn. |
| `crafting.DAN_SINH_DOI` | `0.1` | Dẫn dược sinh hệ thành phẩm: dời phần này từ Hạ sang Thượng. Tăng: dẫn dược sinh hệ ra phẩm cao hơn. |
| `crafting.SO_ME_TOI_DA` | `5` | Số mẻ tối đa một lần luyện. Tăng: luyện hàng loạt được nhiều hơn một lượt. |
| `crafting.SECT_FURNACE_TIER` | `4` | Phẩm lò đan / khí phòng của đại tông thường (§15.5). Tăng: đệ tử luyện được món cao hơn ở tông. |
| `crafting.SECT_FURNACE_TIER_TOP` | `5` | Phẩm lò đan phòng Đan Hà Cốc và khí phòng hai tông kiếm (Thanh Vân, Thiên Hà Kiếm Sơn Trang) cho đệ tử từ Nội môn (§15.5). |
| `crafting.SECT_FURNACE_TOP_MIN_RANK` | `2` | Cấp bậc tông môn tối thiểu (2 = Nội môn) để dùng lò `SECT_FURNACE_TIER_TOP`. |
| `crafting.SECT_FURNACE_TOP_SWORD_NAMES` | `["Thiên Hà Kiếm Sơn Trang"]` | Tông (tầng nhỏ hơn đại tông) cũng có khí phòng lò tối cao, nhận theo tên địa danh. |
| `crafting.CONG_HIEN_DAN_PHONG` | `5` | Cống hiến mỗi mẻ ở đan phòng = hệ số × phẩm số (§10). Tăng: dùng lò tông tốn cống hiến hơn. |
| `crafting.TI_LE_MUI_DAN` | `0.1` | Mỗi mẻ luyện ngoài nơi kín (sơn môn, động phủ) có chừng này phần mùi đan / ánh lửa thu hút kẻ lạ (§8). Tăng: luyện ở chốn đông người / hoang dã nguy hiểm hơn. |
| `crafting.THUONG_THE_CHAN_LUYEN` | `3` | Cầm lửa lò khi thương thế từ tầng này trở lên thì bị chặn. Giảm: bị thương nhẹ đã không luyện được. |
| `crafting.NAM_CHO_THI_LAI` | `3` | Rớt khảo hạch thì chừng này năm sau mới được thi lại. Tăng: rớt phạt nặng hơn. |
| `crafting.CONG_HIEN_KHAO_HACH` | `10` | Lệ phí khảo hạch trả bằng cống hiến = hệ số × (bậc mới + 1) × hệ số tông. Tăng: thi ở tông mình tốn cống hiến hơn. |
## cultivation

| Khóa | Giá trị | Ghi chú |
|---|---|---|
| `cultivation.MAX_INJURY` | `3` | Thương thế tối đa (trọng thương); mọi khoản cộng thương thế kẹp ở đây. Tăng: bị thương nặng hơn được phép chồng thêm tầng. |
| `cultivation.TU_VI_MOI_NAM` | `5` | Tu vi của **một năm bế quan** ở tốc độ tu luyện 1, mọi cảnh giới. Đơn vị gốc: bế quan = năm × số này × tốc độ; sự kiện `tu_vi: n` = n × số này × HE_SO_TU_VI_SU_KIEN × tốc độ. Ngoài bế quan (đi đường, làm việc) không tự lên tu vi. Tăng: mọi nguồn tu vi cùng nhanh hơn. |
| `cultivation.HE_SO_TU_VI_SU_KIEN` | `2` | Thưởng tu vi trong sự kiện nhân thêm: đi khám phá không thua người chỉ ngồi bế quan. Tăng: sự kiện cho nhiều tu vi hơn. |
| `cultivation.ENEMY_TU_VI` | `0.1` | Tu vi trong đồ rơi của địch (`roi`) nhân thêm hệ số này: trận chủ yếu cho lịch luyện, ngồi mới thành tu vi. Giảm: đánh quái ít tu vi hơn. |
| `cultivation.TOC_DO_PHAM` | `{"ha":0.9,"trung":1,"thuong":1.1,"hoan_my":1.25}` | Tốc độ tu luyện theo phẩm chất đột phá của cảnh giới hiện tại (gdd 13 §5.2). Tăng: đột phá hoàn mỹ càng đáng. |
| `cultivation.WOUND_SPEED_PENALTY` | `0.15` | Mỗi bậc thương thế trừ chừng này tốc độ tu (nhân `1 - hệ số × thương thế`). Tăng: bị thương tu chậm hẳn. |
| `cultivation.HEAL_REALM_SLACK` | `2` | Đan chữa thương (`heal`) chỉ ăn khi cảnh giới người dùng ≤ cảnh giới của đan + chừng này (gdd 28 §10); độ khó cộng thêm `healSlack` (Thuận Thiên +1, Nghịch Thiên −1, Tuyệt Mệnh −2). Tăng: đan thấp dùng được lâu hơn. |
| `cultivation.NO_TECHNIQUE_SPEED` | `0.5` | Không có công pháp nào thông: tốc độ tu nhân hệ số này. Tăng: thiếu công pháp đỡ thiệt. |
| `cultivation.SPEED_SOFT_CAP` | `1.5` | Ngưỡng nén tốc độ tu luyện. Tăng: ít bị nén, build tu nhanh càng nhanh. |
| `cultivation.SPEED_SOFT_SLOPE` | `0.5` | Phần tốc độ vượt ngưỡng chỉ giữ một phần tư. Giảm: nén mạnh hơn, chênh tốc độ giữa các build thu hẹp. |
| `cultivation.SPEED_CHANNEL_CAPACITY` | `0.6` | Sức dẫn kinh mạch (gdd 29 §3): tổng "Tu luyện" của mảnh giữ nguyên tới mốc này, như sức chứa nhục thân của khí huyết. Tăng: chồng nhiều sách đỡ bị nén. |
| `cultivation.SPEED_CHANNEL_SOFT` | `1.2` | Độ mềm khi nén phần "Tu luyện" vượt sức dẫn: phần dư qua `K · ln(1 + dư / K)`, không trần. Tăng: nén nhẹ hơn; giảm: nén gắt hơn. |
| `cultivation.DUOC_KHANG_GOC` | `0.6` | Dược kháng: hệ số giữ lại mỗi lần dùng đan / linh dược (gdd 28). Tăng: dùng lặp một loại đỡ giảm lực. |
| `cultivation.DUOC_KHANG_MIN` | `0.5` | Giới hạn dưới / trên của hệ số dược kháng sau khi cộng đặc tính thể chất. |
| `cultivation.DUOC_KHANG_MAX` | `0.95` |  |
| `cultivation.CALM_RETENTION` | `0.6` | Tâm đã lặng (gdd 28 §3i): đồ hạ tâm ma dùng lại cùng loại chỉ giữ phần này mỗi lần. Tăng: dùng dồn đỡ phí. |
| `cultivation.CALM_HALF_LIFE` | `2` | Số năm để mức "tâm đã lặng" của một loại vơi đi một nửa. Giảm: dùng lại sớm hơn vẫn thấm. |
| `cultivation.SPARE_CALM_HALF_LIFE` | `10` | Như CALM_HALF_LIFE nhưng cho tha địch (can-bang/chong-khai-thac §2.2): tha đều tay thì đạo tâm +1 nhạt hẳn. Giảm: tha lại sớm hơn vẫn thấm. |
| `cultivation.MINOR_REALM_STEP` | `0.35` | Tu vi cần tăng mỗi tiểu cảnh giới (nhân `1 + hệ số × tiểu`). Tăng: bước sau trong cùng cảnh giới càng dài. |
| `cultivation.REALM_CULTIVATION_PER_STAGE` | `[20,40,130,800,2000,4000]` | Tu vi sơ kỳ từng cảnh giới, từ Phàm Nhân tới Hóa Thần. |
| `cultivation.BINH_CANH_TIEU` | `[0,0,0.15,0.1,0.1,0.1]` | Phần tu vi cần tích lũy thêm ở ba bước tiểu cảnh từ Trúc Cơ tới Hóa Thần (theo cảnh giới). Tăng: bình cảnh dày hơn. |
| `cultivation.BOTTLENECK_GAIN` | `0.1` | Tu vi tràn vào ải bình cảnh chỉ thấm chừng này (gdd 13 §15.1), mọi nguồn; cơ duyên và đan phá bình cảnh cộng thẳng, không qua hệ số. Tăng: ải qua nhanh bằng tu vi thường, ra ngoài tìm cơ duyên kém đáng. |
| `cultivation.PEAK_BOTTLENECK` | `[0,0.5,0,0,0,0]` | Ải đỉnh Luyện Khí (gdd 13 §15.2): ngưỡng = hệ số × tuViCan(cảnh giới, Đại viên mãn); chỉ Luyện Khí khác 0. Tăng: ải đỉnh dày hơn. |
| `cultivation.CO_DUYEN_PHAN` | `[0,0.3,0.3,0.2,0.15,0.1]` | Phần ngưỡng ải một cơ duyên (hệ số 1) cộng vào bình cảnh, theo cảnh giới (gdd 13 §15.3). Tăng: tầng đó cần ít cơ duyên hơn. |
| `cultivation.CO_DUYEN_WEIGHT_AT_GATE` | `3` | Khi đang chạm ải, Đạo Diễn nhân trọng số sự kiện gắn `tinh_chat: co_duyen` chừng này (gdd 13 §15.10). Tăng: cơ duyên gặp dày hơn lúc bị phanh. |
| `cultivation.CHIEN_LUC_MOI_CANH_GIOI` | `3` | Chiến lực tương đối: mỗi đại cảnh giới nhân chừng này (gdd 02). |
| `cultivation.CHIEN_LUC_MOI_TIEU` | `1.3` | Chiến lực tương đối: mỗi tiểu cảnh giới nhân chừng này (gdd 02). |
| `cultivation.DIEM_CANH_GIOI_GOC` | `10` | Điểm luân hồi: cảnh giới đạt được (từ Luyện Khí) nhân đôi mỗi đại cảnh giới, gốc chừng này. |
| `cultivation.TUONG_SINH_NOI_TAI` | `1.1` | Mảnh đa hệ có hai hệ sinh nhau: tương sinh nội tại (gdd 11 §4.5). Tăng: mảnh đa hệ sinh nhau mạnh hơn. |
| `cultivation.DAN_DIEN` | `[1,2,3,6,10,16]` | Linh lực đan điền sinh mỗi lượt theo cảnh giới (gdd 11 §7). Từ Kết Đan tăng nhanh: lưới chỉ thêm ~12 ô mỗi cảnh giới, không đủ chỗ cho tâm pháp bắt kịp mức chuẩn. |
| `cultivation.KINH_LO_TOI_DA` | `5` | Số kinh lộ tối đa tính cho một pháp khí (thể chất có thể ghi đè). Tăng: pháp khí hưởng thêm nhiều bậc kinh lộ hơn. |
| `cultivation.KINH_LO_NUT_TOI_DA` | `2000` | Số nút DFS tối đa khi tìm kinh lộ cho một pháp khí (chống nổ tổ hợp trên lưới nhiều công pháp). |
| `cultivation.LINH_LUC_CHUAN` | `[1,4,9,17,30,50]` | Linh lực mỗi lượt của build trung bình theo cảnh giới (gdd 11 §7). |
| `cultivation.TI_LE_THONG` | `{"ha":0.55,"trung":0.7,"thuong":0.85,"hoan_my":1}` | Ô thông của vùng mới theo phẩm chất đột phá (gdd 11 §9.1). Tăng: vùng mới thông nhiều ô hơn. |
| `cultivation.MANH_MAU_BASE` | `0.85` | Hệ số màu của mảnh = nền + biên × độ hợp trung bình các ô (gdd 11 §6.1). Tăng nền: lệch màu đỡ thiệt. |
| `cultivation.MANH_MAU_SPAN` | `0.45` | Biên độ của hệ số màu theo độ hợp (xem `MANH_MAU_BASE`). Tăng: hợp màu thưởng nhiều hơn. |
| `cultivation.TA_CONG_SINH_BONUS` | `0.15` | Tà công: mỗi mảnh thông kề sinh nó cộng chừng này vào hệ số sinh khắc. |
| `cultivation.TA_CONG_KHAC_BONUS` | `0.25` | Tà công: mỗi mảnh thông kề mà nó khắc cộng chừng này vào hệ số sinh khắc. |
| `cultivation.SINH_KHAC_SINH_BONUS` | `0.15` | Mảnh thường: mỗi mảnh thông kề sinh nó cộng chừng này vào hệ số sinh khắc. |
| `cultivation.SINH_KHAC_GRADE_GAP_WEIGHT` | `[1,0.6666666666666666,0.3333333333333333,0]` | Phần sinh một mảnh kề góp, theo số bậc phẩm nó thấp hơn mảnh được sinh (chỉ số = số bậc; cùng phẩm hoặc cao hơn lấy [0], quá cuối lấy phần tử cuối). Áp cả mảnh thường lẫn tà công; phần khắc không đổi. Tăng: mảnh phẩm thấp làm cầu sinh lời hơn. |
| `cultivation.SINH_KHAC_KHAC_PENALTY` | `0.15` | Mảnh thường: mỗi mảnh thông kề khắc nó trừ chừng này khỏi hệ số sinh khắc. |
| `cultivation.SINH_KHAC_FLOOR` | `0.4` | Sàn của hệ số sinh khắc mảnh thường (bị khắc nặng cũng không tụt dưới). Tăng: bị khắc đỡ thiệt. |
| `cultivation.HUYET_HE_SO` | `2` | Mảnh nằm trên huyệt: hệ số huyệt. Tăng: đặt mảnh quan trọng lên huyệt lời hơn. |
| `cultivation.HUYET_CHONG` | `0.25` | Mỗi huyệt thêm dưới cùng một mảnh cộng chừng này vào hệ số huyệt (2 huyệt ×2,25, 3 huyệt ×2,5). Tăng: thể chất huyệt dày (Cửu Âm) lời hơn. |
| `cultivation.KINH_LO_BONUS` | `0.1` | Kinh lộ: mỗi bậc kinh lộ hợp cộng chừng này vào hệ số kinh lộ của pháp khí. Tăng: đi kinh lộ dài lời hơn. |
| `cultivation.VO_SAC_LINH_LUC_HE_SO` | `0.85` | Mảnh vô sắc: linh lực nhân hệ số này khi tính tổng linh lực. Tăng: mảnh vô sắc đỡ thiệt. |
| `cultivation.SUC_CHUA_GOC` | `30` | Sức chứa túi gốc (ô), chưa tính túi trữ vật / ô mở thêm / phương tiện. Tăng: ít phải dọn đồ. |
| `cultivation.NPC_SPEED` | `{"vo":0,"kem":0.4,"pham":1,"kha":3,"thien_tai":6,"thien_kieu":8}` | Hệ số tốc độ tu của NPC theo phẩm chất (gdd 43 §3): tu vi mỗi năm = `TU_VI_MOI_NAM` × hệ số này, nên NPC tự theo khi chỉnh tốc độ người chơi. Tăng: NPC phẩm chất đó tu nhanh, lên cảnh giới sớm. |
| `cultivation.NPC_BREAK_FACTOR` | `{"vo":0,"kem":0.6,"pham":0.8,"kha":1,"thien_tai":1.5,"thien_kieu":2}` | Hệ số tỉ lệ đột phá đại cảnh giới của NPC theo phẩm chất (nhân `tiLeDotPha` của cảnh giới đích; gdd 10 §10.1). Tăng: NPC dễ qua cửa đột phá. |
| `cultivation.NPC_VIRTUAL_PACE` | `0.6` | Người ảo của tông (chưa sinh thật) lớn dần theo năm với phần này của tốc độ thật: trừ hao cho lần trượt đột phá / thương thế (gdd 43 §7). Tăng: người ảo lên cảnh giới nhanh hơn. |
| `cultivation.MAX_DISTURB_ROLLS` | `8` | Số lượt xét bị quấy tối đa mỗi lần ngồi / mẻ luyện. Tăng: ngồi dài dễ bị quấy giữa chừng hơn. |
| `cultivation.DISTURB_STOP_MIN` | `0.25` | Bị quấy giữa chừng: điểm dừng nằm ở `nền + biên × U(0;1)` của bước xét; đây là nền. Tăng: bị quấy thì vẫn ngồi được lâu hơn. |
| `cultivation.DISTURB_STOP_SPAN` | `0.7` | Biên của điểm dừng khi bị quấy (xem `DISTURB_STOP_MIN`). |
| `cultivation.HE_SO_HIEM` | `2` | Nơi nguy hiểm: dễ bị quấy gấp chừng này. Tăng: nơi hiểm càng khó ngồi. |
| `cultivation.HE_SO_LO_CUA` | `1.5` | Lộ của: kẻ tham dòm ngó, dễ bị quấy gấp chừng này. Tăng: giữ của càng nhọc. |
| `cultivation.QUAY_TOI_DA` | `0.6` | Trần tỉ lệ bị quấy mỗi lượt xét (không áp cho chỗ ghi đè từ nội dung). Giảm: ngồi yên ổn hơn ở mọi nơi. |
| `cultivation.SO_DAN_BE_QUAN` | `2` | Đan tu luyện uống cùng lúc. Tăng: tu nhanh hơn nhờ đan, tốn đan hơn. |
| `cultivation.HE_SO_YEU_DAN_THAP` | `0.25` | Yêu đan kém cảnh giới người dùng một bậc: tu vi còn chừng này (gdd 21 §2.5). Kém hơn nữa hoặc cao hơn thì không dùng. Tăng: yêu đan cũ đỡ phí. |
| `cultivation.CHO_BE_QUAN_NUMBERS` | `{"hoang_da":{"maxMilestone":1,"heSo":0.9,"quay":0.15},"linh_mach":{"maxMilestone":1,"heSo":0.9,"quay":0.3},"thon_tran":{"maxMilestone":1,"heSo":0.9,"quay":0.07},"tong_mon":{"maxMilestone":3,"heSo":1,"quay":0.03},"dong_phu":{"maxMilestone":null,"heSo":1.1,"quay":0.03}}` | Phần số của chỗ ngồi theo loại: mốc tối đa, hệ số tu vi, tỉ lệ bị quấy mỗi lượt xét (gdd 19 §1). Tăng heSo: ngồi chỗ đó tu nhanh hơn; tăng quay: dễ bị quấy hơn. |
| `cultivation.LINH_KHI_NUMBERS` | `[{"max":-1.5,"heSo":0.7},{"max":-0.5,"heSo":0.85},{"max":0.5,"heSo":1},{"max":null,"heSo":1.25}]` | Phần số của linh khí theo độ chênh linh khí của nơi (`spiritQi`) − cảnh giới: ngưỡng trên và hệ số tu vi (gdd 19 §1); thứ tự từ loãng tới dồi dào. Tăng heSo: nơi đó tu nhanh hơn. |
| `cultivation.OUTDOOR_QI_TIER_CAP` | `2` | Ngồi ngoài trời (chỗ `hoang_da`, không tính linh mạch) không trận bày quanh (gdd 19 §1.6 A): bậc linh khí gốc kẹp ở chỉ số này của `LINH_KHI_NUMBERS` (2 = Trung bình ×1) trước khi cộng dị bảo / trận. Tăng lên 3: bỏ kẹp; giảm: ngồi ngoài trời tu chậm hơn. |
| `cultivation.SPIRIT_QI_FLOOR` | `{"thon":0,"tran":0,"thanh":0,"kinh_do":2,"mon_phai":1,"tong_mon":2,"dai_tong_mon":3,"other":0}` | Sàn linh khí (bậc cấp nền) theo loại nơi, gdd 07 §4.1: nơi có trận tụ linh / linh mạch thì linh khí không thấp hơn sàn dù cấp nền (độ hiểm) thấp. Tăng: nơi đó linh khí dày hơn với người cảnh giới cao. |
| `cultivation.LINH_MACH_QI_BONUS` | `1` | Linh mạch (gdd 47 §10 A): linh khí trong bán kính linh mạch = cấp nền của linh mạch + chừng này bậc, đầy trong 0,3 bán kính rồi giảm mượt tới mép. Trường linh khí tính một lần cho mỗi bản đồ, đổi giữa chừng không tính lại. Tăng: tu ở / quanh linh mạch nhanh hơn. |
| `cultivation.QI_SENSE_BY_REALM` | `[0,0.5,0.75,1,1.25,1.5]` | Hệ số tầm cảm linh khí trên bản đồ theo đại cảnh giới (Phàm Nhân … Hóa Thần), nhân với tầm đi lại (gdd 07 §4.2). Phàm Nhân 0 = không cảm. Tăng: cảm được xa hơn. |
| `cultivation.QI_SENSE_SENSE_DIV` | `200` | Thần thức chia cho số này rồi cộng 1 thành hệ số nhân tầm cảm linh khí (gdd 07 §4.2). Tăng: thần thức ít làm tầm cảm rộng ra. |
| `cultivation.DO_YEN_MAX` | `[0.05,0.1,0.2,null]` | Ngưỡng trên của tỉ lệ bị quấy cho từng mức động tĩnh (thứ tự từ tĩnh tới rình rập). Tăng: mức đó gộp thêm nơi động hơn. |
| `cultivation.LICH_LUYEN_TOI_DA` | `20` | Trần gốc Phàm Nhân / Luyện Khí; giữ export cũ, dùng lichLuyenToiDa để lấy trần hiện tại. |
| `cultivation.EXPERIENCE_CAP` | `[20,20,25,30,35,40]` | Trần lịch luyện theo cảnh giới (năm chuẩn). Tăng: ngồi được lâu hơn trước khi ngưng trệ. |
| `cultivation.LICH_LUYEN_REALM_FACTOR` | `[1,1,0.9,0.8,0.7,0.6]` | Hệ số mọi khoản cộng lịch luyện theo cảnh giới. Giảm: cảnh giới cao khó gom lịch luyện hơn. |
| `cultivation.LICH_LUYEN_DAU` | `10` | Lịch luyện lúc mới vào đời (save cũ chưa có trường này cũng tính như vậy). Tăng: đầu đời ngồi được lâu hơn. |
| `cultivation.HE_SO_NGUNG_TRE` | `0.3` | Ngưng trệ: tu vi bế quan còn chừng này. Tăng: ngồi mãi một chỗ đỡ phạt. |
| `cultivation.HE_SO_NGUNG_TRE_BE_QUAN` | `0.5` | Như HE_SO_NGUNG_TRE nhưng riêng bế quan (thải bổ, song tu, vật dùng vẫn theo HE_SO_NGUNG_TRE để Hợp Hoan không lợi thêm). Tăng: ngồi cạn lịch luyện đỡ phạt. |
| `cultivation.LICH_LUYEN_TRAN` | `{"thuong":2,"tinh_anh":6,"boss":10,"thua":1}` | Lịch luyện sau một trận: thắng theo mức địch, thua / bỏ chạy cũng học được chút ít. Tăng: đánh trận gom lịch luyện nhanh hơn. |
| `cultivation.LICH_LUYEN_DI_DUONG` | `1` | Lịch luyện mỗi 80 đơn vị thế giới đi đường. Tăng: đi đường gom lịch luyện nhanh hơn. |
| `cultivation.NAM_CHUAN_CHIA` | `8` | Một năm chuẩn = chừng 1/N tu vi cần cho sơ kỳ (gdd 21 §8). Tăng: năm chuẩn nhỏ đi, lịch luyện tiêu nhanh hơn theo tu vi. |
| `cultivation.SO_DONG_PHU` | `[1,1,2,3,4,4]` | Số động phủ tối đa theo cảnh giới (Phàm Nhân … Hóa Thần). Tăng: giữ được nhiều chỗ ngồi hơn. |
| `cultivation.HE_SO_DONG_PHU` | `{"trong":1,"phe_tich":1.15,"son_thuy":1.25}` | Hệ số linh khí riêng của chỗ lập: ô trống, phế tích (linh mạch cũ), linh địa (đất thiêng). Tăng: lập phủ ở chỗ đặc biệt lời hơn. |
| `cultivation.KHO_SUC_CHUA` | `50` | Số ô kho đồ mỗi động phủ (một loại vật một ô, chồng không giới hạn). Tăng: cất được nhiều thứ hơn. |
| `cultivation.SO_LUONG` | `3` | Số luống linh điền. Tăng: trồng được nhiều thuốc cùng lúc. |
| `cultivation.STORAGE_UPGRADES` | `[{"add":10,"realm":1,"costL":40},{"add":10,"realm":1,"costL":40},{"add":10,"realm":2,"costL":40},{"add":10,"realm":3,"costL":40},{"add":10,"realm":4,"costL":40},{"add":10,"realm":4,"costL":40},{"add":10,"realm":5,"costL":40}]` | Bậc mở rộng kho đồ (bảy bậc: Luyện Khí hai, Trúc Cơ / Kết Đan mỗi cảnh một, Nguyên Anh hai, Hóa Thần một; gdd 48 §4.6): `add` ô thêm, đòi cảnh giới `realm`, giá `costL` × L chuẩn của cảnh giới đó. Tăng costL: nâng đắt hơn. |
| `cultivation.FIELD_UPGRADES` | `[{"add":1,"realm":1,"costL":60},{"add":1,"realm":2,"costL":60},{"add":1,"realm":3,"costL":60},{"add":1,"realm":4,"costL":60}]` | Bậc khai thêm luống linh điền (như `STORAGE_UPGRADES`; đắt hơn kho vì đẻ ra linh dược). |
| `cultivation.HERB_MATURITY_YEARS` | `[1,2,5,15,40,100,250,60]` | Năm linh dược chín từ Phàm đến Nghịch Thiên (gdd 25 §6.3). Giảm: thuốc chín nhanh hơn. |
| `cultivation.FIELD_GROWTH_MULT` | `[1,1,1,1.5,2,4,3,1]` | Linh điền: rời đất mẹ, linh vật phẩm cao mọc chậm; không áp dụng ổ thuốc hoang dã. |
| `cultivation.LIFESPAN_DRUG_RETENTION` | `0.6` | Hệ số giữ dược lực thọ nguyên mỗi lần dùng (đếm theo từng món như chỉ số khác); phần cộng thể chất tính riêng bên dưới. |
| `cultivation.LIFESPAN_DRUG_CONSTITUTION_MULT` | `0.5` | Thọ nguyên chỉ hưởng một nửa phần cộng dược kháng từ thể chất; các chỉ số khác giữ nguyên. |
| `cultivation.SO_THU` | `3` | Thu hoạch một luống được từng này cây (gieo một). Tăng: linh điền ra nhiều thuốc hơn. |
| `cultivation.FORMATION_GRADE_FACTOR` | `[0,0.25,0.5,1,1.5]` | Núm sức `f` của trận bàn theo phẩm trận bàn − phẩm đối tượng (gdd 20 §5.1): ≤ −3, −2, −1, 0, ≥ +1. Trận nào cũng bày được, f = 0 chỉ là không tác dụng. Tăng: trận phẩm lệch còn dùng được. |
| `cultivation.ENEMY_TARGET_KINDS` | `["khon","sat","me","toa_linh","tuyet_sinh","pha_thuan","tan_linh"]` | Kiểu đánh lên phe kia: sức tính theo cảnh giới từng kẻ chịu, không theo người bày (gdd 20 §5.1). |
| `cultivation.FORMATION_UPKEEP` | `0.5` | Động phủ đặt trận không giới hạn; mỗi trận đang có hiệu lực ăn quỹ trận nhãn chừng này × L theo phẩm trận bàn mỗi năm. Tăng: giữ nhiều trận đắt hơn. |
| `cultivation.FORMATION_SIT_UPKEEP` | `[0,0.25,0.5,1.25,1.25,1.25]` | Tụ linh trận hút theo người ngồi (gdd 48 §4.1): khi bế quan ở chỗ có trận Tụ linh nâng thật 1 bậc linh khí, ăn thêm chừng này × L(cảnh giới người ngồi) mỗi năm ngồi, ngoài phí duy trì trận; theo cảnh giới người ngồi 0–5, Phàm Nhân miễn. Tăng: tụ linh đắt hơn. |
| `cultivation.FORMATION_WARD_CUT` | `0.5` | Phòng hộ: tỉ lệ bị quấy và phần kho mất × (1 − hệ số này · f). Tăng: hộ trận chắc hơn. |
| `cultivation.FORMATION_GROWTH_CUT` | `0.3` | Dục linh: năm chín linh điền × (1 − hệ số này · f). Tăng: cây chín nhanh hơn. |
| `cultivation.CAVE_THEFT_GRACE` | `3` | Vắng ít hơn từng này năm thì không ai động tới kho. Tăng: đi xa lâu hơn mới lo. |
| `cultivation.CAVE_THEFT_RATE` | `0.01` | Tỉ lệ bị nhắm mỗi năm vắng (chia hệ số hạn vắng theo cảnh giới `HAN_VANG_CANH_GIOI`). Tăng: dễ mất trộm hơn. |
| `cultivation.CAVE_THEFT_WEALTH` | `{"tiers":[{"upTo":100,"mult":0.5},{"upTo":500,"mult":1}],"rich":1.5}` | Hệ số giàu theo giá kho (đơn vị L của cảnh giới): mốc `upTo` L tăng dần, vượt mốc cuối thì `rich`. Tăng: kho đầy dễ bị nhắm hơn. |
| `cultivation.CAVE_THEFT_SHARE` | `0.3` | Phần mỗi món trong kho bị lấy khi trúng (nhân Phòng hộ). Bằng `mat_kho: 0.3` của sự kiện. |
| `cultivation.CAVE_THEFT_CATCH` | `0.25` | Về phủ đúng lúc kẻ trộm còn trong đó (đánh `ev.dp_tan_tu_luc_loi`). Tăng: hay bắt được tận tay hơn. |
| `cultivation.HEAVEN_DEFYING_MULT` | `[0.6,0.6,0.6,0.85,1.15,1.15]` | Nghịch Thiên chưa nhận chủ: hệ số theo cảnh giới (nhân mọi đầu ra), từ Nguyên Anh mới thúc nổi. |
| `cultivation.MORTAL_GRADE_MULT` | `0.6` | Phàm phẩm: nhân mọi đầu ra chừng này (so với Hoàng phẩm). |
| `cultivation.SKILL_CAP_STAGE` | `0` | Trần chiêu (gdd 40 §14): uy chiêu của món chỉ theo pháp lực tới tiểu cảnh giới này của cảnh giới ngay trên phẩm (0 = Sơ kỳ). Tăng: đồ cũ theo người lâu hơn. |
| `cultivation.STALE_EFFECT_BY_GAP` | `[1,1,0.5,0]` | Đồ cũ (gdd 40 §14.7): tỉ lệ gán Phá giáp / Hàn khí của chiêu món nhân hệ số này theo số đại cảnh giới người dùng vượt cảnh giới của món (cảnh giới ngay trên phẩm, cùng mốc trần chiêu). Chỉ số = chênh 0, 1, 2, ≥3. Nâng phần tử: đồ cũ giữ hiệu ứng lâu hơn. |
| `cultivation.GRADE_STATS` | `[{"heSo":0.5,"hoiPhanTram":0.12},{"heSo":1,"hoiPhanTram":0.3},{"heSo":1.75,"hoiPhanTram":0.4},{"heSo":2.75,"hoiPhanTram":0.55},{"heSo":4,"hoiPhanTram":0.6},{"heSo":5.5,"hoiPhanTram":0.65},{"heSo":7.5,"hoiPhanTram":0.7},{"heSo":5,"hoiPhanTram":0.45}]` | Số theo phẩm vật phẩm (chỉ số = phẩm − 1, cùng thứ tự `PHAM` ở character/pham.ts, hàng cuối là Nghịch Thiên): `heSo` sức mạnh tương đối (Hoàng = 1; công pháp: linh lực gốc ≈ heSo, pháp khí: uy lực chiêu ≈ 10 × heSo, đan / linh dược cùng nhịp), `hoiPhanTram` tỉ lệ hồi tối đa của đan (gdd 28 §3b). Sàn hồi khí huyết tính từ `SAN_HOI_TI` × khí huyết Sơ kỳ cảnh giới của phẩm (gdd 40 §5), không viết số tay. Tăng heSo: đồ phẩm đó mạnh hơn; tăng hoiPhanTram: đan hồi nhiều hơn. |
| `cultivation.SAN_HOI_TI` | `0.2` | Sàn hồi của đan = tỉ lệ này × khí huyết Sơ kỳ cảnh giới của phẩm (gdd 40 §5). Tăng: đan phẩm thấp hồi nhiều hơn cho người máu đầy. |
| `cultivation.SAN_HOI_TI_PHAM` | `0.1` | Như `SAN_HOI_TI` nhưng cho Phàm phẩm. |
| `cultivation.QUALITY_BAND` | `[0.9,1.15]` | Khoảng chất lượng hợp lệ của một món so với chuẩn phẩm (gdd 37 §4.1). |
| `cultivation.HEIRLOOM_SCALE_MAX` | `1.25` | Món trấn phái / gia truyền (`thuoc`) được nới trần trên của thang chất lượng, `toc_do` và ngân sách bị động ×hệ số này; sàn dưới giữ như món thường. Tăng: đồ trấn phái được mạnh hơn món thường cùng phẩm. |
| `cultivation.HEIRLOOM_PASSIVE_SCALE_MAX` | `1.6` | Riêng ngân sách bị động của món trấn phái / gia truyền nới ×hệ số này (thay `HEIRLOOM_SCALE_MAX`): đồ trấn phái mạnh chủ yếu nhờ bị động dày. Tăng: bị động đồ trấn phái được dày hơn. |
| `cultivation.ITEM_SET_BUDGET_PER_PIECE` | `0.4` | Ngân sách thưởng của bộ đồ (gdd 91 §2): tổng mọi bậc ≈ ngân sách bị động của hệ số này × (N − 1) món cùng phẩm thấp nhất bộ. Chiêu hợp kích tính như chiêu cùng phẩm × 0,5. Tăng: bộ đồ thưởng dày hơn. |
| `cultivation.ITEM_SET_SURGE_STACKS` | `3` | Số tầng thế mặc định để chiêu hợp kích của bộ tự phát (gdd 91 §2.1); YAML `tich_the` 2–4 đổi từng bộ. Tăng: hợp kích phát thưa hơn. |
| `cultivation.ITEM_SET_SKILL_BUDGET_RATIO` | `0.5` | Phần ngân sách một chiêu hợp kích của bộ chiếm so với chiêu cùng phẩm (gdd 91 §2). |
| `cultivation.SKILL_COST_RATIO` | `0.55` | Phí chuẩn của phẩm = hệ số này × `LINH_LUC_CHUAN` của cảnh giới ứng phẩm (gdd 37 §4.5). Tăng: chiêu tốn linh lực hơn. |
| `cultivation.SKILL_COST_GRADE_MULT` | `[1,1,1,1.1,1.2,1.3,1.4,1.1]` | Hệ số phí chiêu theo phẩm, nhân lúc chạy lên phí gốc `phi` trong YAML (gdd 40 §15.3). Chỉ số 0-based: Phàm, Hoàng, Huyền, Địa, Thiên, Tiên, Thần, Nghịch Thiên. Nghịch Thiên như Địa (cảnh giới 2); trấn phái tính như Thiên. Tăng: chiêu phẩm cao tốn linh lực hơn. |
| `cultivation.SKILL_SHAPE_COST` | `{"spread":0.75,"all":0.6,"effectSlope":0.25,"dotWeight":0.7,"dotMult":1.3,"devour":0.8,"markTrigger":0.85,"controlSlope":0.5,"controlPivot":0.65,"cooldown0":0.9,"cooldown2":1.12,"cooldown3":1.25}` | `dotWeight`, `dotMult` (2026-11-24, docs/can-bang/gia-dang-dot.md): độc / thiêu / xuất huyết tính giá theo sức thay vì theo tỉ lệ trúng, ×1 / (1 + dotWeight × tỉ lệ × ratio × lượt × dotMult); `dotMult` chép `DOT_POWER_MULT` (balance/combat.ts, test giữ khớp). Tăng `dotWeight`: DoT đắt hơn. |
| `cultivation.PASSIVE_BUDGET_TAM_PHAP` | `1.3` | Ngân sách bị động tâm pháp = hệ số này × hệ số phẩm (gdd 37 §4.6). |
| `cultivation.PASSIVE_BUDGET_BAO_VAT_RATIO` | `2.5` | Ngân sách bị động bảo vật không có linh lực = hệ số này × ngân sách tâm pháp. |
| `cultivation.PASSIVE_BUDGET_BAND` | `[0.75,1.25]` | Khoảng hợp lệ của bị động so với ngân sách. |
| `cultivation.PASSIVE_BUDGET_LINH_LUC_PER_10` | `0.06` | Bảo vật có linh lực: mỗi 10% linh lực chuẩn bảo vật ăn chừng này (tỉ lệ) ngân sách. |
| `cultivation.BAO_VAT_LINH_LUC_RATIO` | `0.7` | Bảo vật linh lực chuẩn = hệ số này × linh lực tâm pháp cùng phẩm (gdd 37 §4.1; cũ 0,5). |
| `cultivation.TAM_PHAP_TOC_DO_RATIO` | `0.12` | Tốc độ tu luyện của tâm pháp ≈ hệ số này × hệ số phẩm (gdd 37 §4.6). |
| `cultivation.PASSIVE_COST` | `{"chi_so":1,"khi_huyet":50,"ho_the":100,"khang_tam_ma":50,"dot_pha":50,"toc_do_bao_vat":25,"an_tuc":0.1}` | Điểm ngân sách của một đơn vị bị động; khóa chưa khai báo ở đây thì validator cảnh báo khi gặp. |
| `cultivation.__modPrivate` | `{"DOT_KINDS":["poison","burn","bleed"]}` |  |
## difficulty

| Khóa | Giá trị | Ghi chú |
|---|---|---|
| `difficulty.DIFFICULTY` | `{"enemyHealth":1,"enemyDamage":1,"breakthrough":0,"cultivationSpeed":1,"bottleneckGain":1,"reward":1,"incidents":1,"loot":1,"enemyGear":1,"hunt":1,"sellRate":1,"marketGlut":1,"relic":1,"deathRisk":1,"escapeCost":1,"injury":1,"ambush":1,"pursuit":1,"affinity":1,"buyPrice":1,"craftSuccess":0,"craftExp":1,"capture":1,"patron":1,"stipend":1,"healSlack":0,"tierSlack":1,"daoHeartBreakthrough":1,"breakthroughAids":1,"lootKinds":0,"lootRolls":0,"enemyAiBonus":0,"enemyEliteMaxAi":0,"enemySmartBuild":0,"enemyFullKit":0,"enemyKitExtra":0,"enemyBoostPoints":0,"drugUsesPerRealm":0,"rebirthCarry":1,"natalGrowth":1,"rivalFactions":1,"adminIncome":1,"adminStrain":1,"lineage":1,"notoriety":1,"nemesis":1,"realmPressure":1}` | Hệ số độ khó (dev): một chỗ nhân chung lên các mảng cân bằng chính. Mặc định là trung tính (×1, +0). File lá: không import gì từ dự án. Chưa có UI chọn; đo bằng `npm run bot -- --difficulty enemy=1.2,reward=0.8`. |
| `difficulty.DIFFICULTY_MODES` | `{"easy":{"enemyHealth":0.7,"enemyDamage":0.7,"breakthrough":0.08,"cultivationSpeed":1.15,"bottleneckGain":3,"reward":1.15,"incidents":0.8,"loot":1.1,"enemyGear":0.8,"hunt":0.6,"sellRate":1.15,"marketGlut":1.4,"relic":0.5,"deathRisk":0.5,"escapeCost":0.7,"injury":0.75,"ambush":0.7,"pursuit":0.7,"affinity":1,"buyPrice":1,"craftSuccess":0,"craftExp":1,"capture":1,"patron":1,"stipend":1,"healSlack":1,"tierSlack":1,"daoHeartBreakthrough":1,"breakthroughAids":1,"lootKinds":1,"lootRolls":0,"enemyAiBonus":0,"enemyEliteMaxAi":0,"enemySmartBuild":0,"enemyFullKit":0,"enemyKitExtra":0,"enemyBoostPoints":0,"drugUsesPerRealm":0,"rebirthCarry":1,"natalGrowth":1,"rivalFactions":1,"adminIncome":1,"adminStrain":1,"lineage":1,"notoriety":1,"nemesis":1,"realmPressure":1},"normal":{"enemyHealth":1,"enemyDamage":1,"breakthrough":0,"cultivationSpeed":1,"bottleneckGain":2,"reward":1,"incidents":1,"loot":1,"enemyGear":1,"hunt":1,"sellRate":1,"marketGlut":1,"relic":1,"deathRisk":1,"escapeCost":1,"injury":1,"ambush":1,"pursuit":1,"affinity":1,"buyPrice":1,"craftSuccess":0,"craftExp":1,"capture":1,"patron":1,"stipend":1,"healSlack":0,"tierSlack":1,"daoHeartBreakthrough":1,"breakthroughAids":1,"lootKinds":0,"lootRolls":0,"enemyAiBonus":0,"enemyEliteMaxAi":0,"enemySmartBuild":0,"enemyFullKit":0,"enemyKitExtra":0,"enemyBoostPoints":0,"drugUsesPerRealm":0,"rebirthCarry":1,"natalGrowth":1,"rivalFactions":1,"adminIncome":1,"adminStrain":1,"lineage":1,"notoriety":1,"nemesis":1,"realmPressure":1},"hardcore":{"enemyHealth":1.25,"enemyDamage":1.25,"breakthrough":-0.08,"cultivationSpeed":0.75,"bottleneckGain":1,"reward":0.7,"incidents":1.3,"loot":0.75,"enemyGear":1.2,"hunt":1.4,"sellRate":0.8,"marketGlut":0.6,"relic":1.5,"deathRisk":1.5,"escapeCost":1.5,"injury":1.25,"ambush":1,"pursuit":1.3,"affinity":0.7,"buyPrice":1.1,"craftSuccess":-0.05,"craftExp":1.25,"capture":0.8,"patron":0.75,"stipend":0.8,"healSlack":-1,"tierSlack":0,"daoHeartBreakthrough":0.8,"breakthroughAids":0.85,"lootKinds":-1,"lootRolls":0,"enemyAiBonus":1,"enemyEliteMaxAi":0,"enemySmartBuild":1,"enemyFullKit":1,"enemyKitExtra":0,"enemyBoostPoints":1,"drugUsesPerRealm":3,"rebirthCarry":0.5,"natalGrowth":0.75,"rivalFactions":1.3,"adminIncome":0.7,"adminStrain":1.2,"lineage":1.3,"notoriety":1.25,"nemesis":1.3,"realmPressure":1.3},"oneLife":{"enemyHealth":1.35,"enemyDamage":1.35,"breakthrough":-0.1,"cultivationSpeed":0.65,"bottleneckGain":0.8,"reward":0.6,"incidents":1.4,"loot":0.7,"enemyGear":1.3,"hunt":1.6,"sellRate":0.75,"marketGlut":0.5,"relic":1.5,"deathRisk":2,"escapeCost":2,"injury":1.4,"ambush":1.1,"pursuit":1.4,"affinity":0.6,"buyPrice":1.2,"craftSuccess":-0.08,"craftExp":1.25,"capture":0.7,"patron":0.65,"stipend":0.7,"healSlack":-2,"tierSlack":0,"daoHeartBreakthrough":0.55,"breakthroughAids":0.7,"lootKinds":-2,"lootRolls":-1,"enemyAiBonus":1,"enemyEliteMaxAi":1,"enemySmartBuild":1,"enemyFullKit":1,"enemyKitExtra":1,"enemyBoostPoints":2,"drugUsesPerRealm":2,"rebirthCarry":0,"natalGrowth":0.65,"rivalFactions":1.5,"adminIncome":0.6,"adminStrain":1.3,"lineage":1.5,"notoriety":1.4,"nemesis":1.5,"realmPressure":1.6}}` |  |
| `difficulty.START_EASY_MAX_TIER` | `1` | Thuận Thiên: chỉ bốc điểm xuất phát có cấp nền ≤ số này (bậc 0 → viền vàng, đỏ; không tử địa). |
| `difficulty.START_HARDCORE_DEADLY_CHANCE` | `0.5` | Nghịch Thiên: tỉ lệ bốc điểm xuất phát vào nơi cấp nền cao hơn (tử địa, viền tím) khi nước có. |
| `difficulty.DIFFICULTY_POINTS` | `{"easy":0.75,"normal":1,"hardcore":1.25,"oneLife":0}` | Nhân điểm luân hồi của kiếp theo chế độ (sau sàn và thưởng Ngẫu nhiên): lệch nhau 0,25 để không cày điểm bằng chế độ dễ. |
| `difficulty.DIFFICULTY_KNOB_INFO` | `{"enemyHealth":{"ten":"Khí huyết địch","tot":-1},"enemyDamage":{"ten":"Sát thương địch","tot":-1},"enemyGear":{"ten":"Đồ địch mang","tot":-1},"incidents":{"ten":"Biến cố và phục kích","tot":-1},"hunt":{"ten":"Bị truy nã, truy đuổi","tot":-1},"breakthrough":{"ten":"Tỉ lệ đột phá","tot":1},"cultivationSpeed":{"ten":"Tốc độ tu luyện","tot":1},"bottleneckGain":{"ten":"Tu vi nhận khi vướng bình cảnh","tot":1},"reward":{"ten":"Linh thạch thưởng","tot":1},"loot":{"ten":"Đồ rơi","tot":1},"sellRate":{"ten":"Giá bán đồ","tot":1},"marketGlut":{"ten":"Sức chợ chịu bán dồn","tot":1},"relic":{"ten":"Bảo vật Nghịch Thiên","tot":1},"deathRisk":{"ten":"Nguy cơ chết khi đột phá hỏng","tot":-1},"escapeCost":{"ten":"Cái giá bỏ chạy","tot":-1},"injury":{"ten":"Thương thế bào mòn khí huyết","tot":-1},"ambush":{"ten":"Bị chặn đầu trên đường","tot":-1},"pursuit":{"ten":"Bị đuổi kịp","tot":-1},"affinity":{"ten":"Hảo cảm nhận được","tot":1},"buyPrice":{"ten":"Giá mua đồ","tot":-1},"craftSuccess":{"ten":"Tỉ lệ luyện chế thành","tot":1},"craftExp":{"ten":"Kinh nghiệm nghề luyện chế","tot":1},"capture":{"ten":"Thu phục ngự linh, rơi trứng","tot":1},"patron":{"ten":"Tốc độ thành khách quen","tot":1},"stipend":{"ten":"Bổng lộc tông môn","tot":1},"healSlack":{"ten":"Đan chữa thương dùng được cho cảnh giới cao hơn","tot":1},"tierSlack":{"ten":"Đan thông mạch, cao chữa tổn, quả nâng phẩm dùng được lên cao hơn","tot":1},"daoHeartBreakthrough":{"ten":"Đạo tâm giúp đột phá","tot":1},"breakthroughAids":{"ten":"Đan, công pháp, hộ pháp giúp đột phá","tot":1},"lootKinds":{"ten":"Số loại vật rơi mỗi trận","tot":1},"lootRolls":{"ten":"Số lượt rút đồ rơi mỗi trận","tot":1},"enemyAiBonus":{"ten":"Địch đánh khôn hơn (bậc AI)","tot":-1},"enemyEliteMaxAi":{"ten":"Tinh anh, boss luôn chọn đòn tốt nhất","tot":-1},"enemySmartBuild":{"ten":"Địch luôn dựng bộ đồ đủ vai","tot":-1},"enemyFullKit":{"ten":"Tu sĩ địch luôn mang đủ đan phù","tot":-1},"enemyKitExtra":{"ten":"Đan phù địch mang thêm","tot":-1},"enemyBoostPoints":{"ten":"Điểm hành trang địch thêm","tot":-1},"drugUsesPerRealm":{"ten":"Số viên mỗi loại đan còn thấm trong một cảnh giới","tot":1},"rebirthCarry":{"ten":"Buff Tiên lộ mang qua kiếp","tot":1},"natalGrowth":{"ten":"Tâm huyết bản mệnh nhận được","tot":1},"rivalFactions":{"ten":"Thế lực nhòm ngó tông, nhà mình","tot":-1},"adminIncome":{"ten":"Thu sổ tông, nhà, tộc","tot":1},"adminStrain":{"ten":"Gánh nặng cai quản","tot":-1},"lineage":{"ten":"Con cháu, đệ tử khó giữ","tot":-1},"notoriety":{"ten":"Tiếng xấu, tội trạng","tot":-1},"nemesis":{"ten":"Kẻ thù tìm tới","tot":-1},"realmPressure":{"ten":"Uy áp của địch cảnh giới cao hơn","tot":-1}}` | Tên hiện cho người chơi của từng núm; `tot` = 1 nếu tăng là có lợi cho người chơi, −1 nếu tăng là có hại. |
| `difficulty.DIFFICULTY_GROUP` | `{"enemyHealth":"combat","enemyDamage":"combat","enemyGear":"combat","escapeCost":"combat","injury":"combat","enemyAiBonus":"combat","enemyEliteMaxAi":"combat","enemySmartBuild":"combat","enemyFullKit":"combat","enemyKitExtra":"combat","enemyBoostPoints":"combat","realmPressure":"combat","capture":"combat","breakthrough":"cultivation","cultivationSpeed":"cultivation","bottleneckGain":"cultivation","deathRisk":"cultivation","healSlack":"cultivation","tierSlack":"cultivation","daoHeartBreakthrough":"cultivation","breakthroughAids":"cultivation","drugUsesPerRealm":"cultivation","rebirthCarry":"cultivation","natalGrowth":"cultivation","reward":"economy","loot":"economy","lootKinds":"economy","lootRolls":"economy","sellRate":"economy","marketGlut":"economy","relic":"economy","buyPrice":"economy","craftSuccess":"economy","craftExp":"economy","patron":"economy","stipend":"economy","incidents":"world","hunt":"world","ambush":"world","pursuit":"world","affinity":"world","rivalFactions":"world","adminIncome":"world","adminStrain":"world","lineage":"world","notoriety":"world","nemesis":"world"}` |  |
| `difficulty.DIFFICULTY_GROUP_LABELS` | `{"combat":"Chiến đấu","cultivation":"Tu luyện","economy":"Kinh tế","world":"Thế giới sống"}` |  |
| `difficulty.DIFFICULTY_LABELS` | `{"easy":"Thuận Thiên","normal":"Trung Đạo","hardcore":"Nghịch Thiên","oneLife":"Tuyệt Mệnh"}` |  |
| `difficulty.afterApplyDifficulty` | `[]` | Việc chạy lại sau mỗi lần đặt độ khó: mod đổi `difficulty.DIFFICULTY.*` (balance/override.ts `applyBalance`) áp lại để không bị chế độ đè. |
| `difficulty.__modPrivate` | `{"currentMode":"normal"}` |  |
## contest

| Khóa | Giá trị | Ghi chú |
|---|---|---|
| `contest.PUPIL_GUIDES_PER_FIGHT` | `2` | Số lần chỉ điểm mỗi trận đại bỉ. |
| `contest.CALM_TURNS` | `2` | Số lượt miễn khống chế sau "truyền âm ổn tâm"; "giữ tâm" trước trận đại hội cộng thêm 1. |
| `contest.GUIDE_LOW_HP` | `0.5` | Thời cơ "trò nguy": khí huyết trò lần đầu dưới tỉ lệ này. |
| `contest.GUIDE_AFFINITY` | `1` | Hảo cảm trò cộng mỗi lần chỉ điểm / dặn. |
| `contest.GUIDE_HEAL` | `0.2` | Lời thầy tiếp sức: mỗi lần chỉ điểm trò hồi phần khí huyết tối đa này (đo do-chi-diem: +7..16 điểm tỉ lệ thắng một trận). |
| `contest.INSIGHT_CHANCE` | `0.12` | Xác suất lĩnh ngộ (nhân hệ số ngộ tính của trò) khi thắng một trận đã được chỉ điểm / dặn. |
| `contest.PUPIL_INJURY_YEARS` | `0.3` | Thương nhẹ khi trò ngã (năm). |
| `contest.PUPIL_CONTEST_SHARE` | `0.5` | Phần cống hiến / danh vọng người chơi nhận khi trò đoạt hạng. |
| `contest.SPECTATE_STEP_MS` | `300` | Nghỉ giữa hai hành động ở ×1 của màn xem (ms), tính sau khi hoạt ảnh hành động trước diễn xong. |
| `contest.SPECTATE_PLAY_BOOST` | `3` | Hoạt ảnh trận xem chạy nhanh gấp chừng này lần so với trận đánh tay (nhân với ×1 ×2 ×4): ×1 vào khoảng một giây một hành động. |
| `contest.PUPIL_WIN_AFFINITY` | `2` | Hảo cảm trò cộng khi thắng ít nhất một trận đại bỉ. |
| `contest.INSIGHT_FACTOR` | `{"vo":0.5,"kem":0.65,"pham":0.8,"kha":1,"thien_tai":1.5,"thien_kieu":2}` | Hệ số ngộ tính theo phẩm chất trò (như truyền công, gdd 75 §5): nhân `INSIGHT_CHANCE`. |
| `contest.FIGHT_STYLES` | `{"theo_phai":{"order":"school","usePills":true,"useTalismans":true,"pillRules":{"healBelow":0.45,"spiritBelow":0.3,"maxGrade":0,"burstOn":"strong"},"talismanRules":{"shieldBelow":0.8,"maxGrade":0,"controlOn":"strong","attackOn":"strong"}},"don_cong":{"order":"power","usePills":true,"useTalismans":true,"controlOnlyWhenBinding":true,"pillRules":{"healBelow":0.3,"spiritBelow":0.3,"maxGrade":0,"burstOn":"strong"},"talismanRules":{"shieldBelow":0.8,"maxGrade":0,"controlOn":"strong","attackOn":"all"}},"thu_chac":{"order":"guard","usePills":true,"useTalismans":true,"stackShields":true,"pillRules":{"healBelow":0.6,"spiritBelow":0.3,"maxGrade":0,"burstOn":"strong"},"talismanRules":{"shieldBelow":1,"maxGrade":0,"controlOn":"strong","attackOn":"strong"}},"khong_che":{"order":"control","usePills":true,"useTalismans":true,"controlOnlyWhenBinding":true,"pillRules":{"healBelow":0.45,"spiritBelow":0.3,"maxGrade":0,"burstOn":"strong"},"talismanRules":{"shieldBelow":0.8,"maxGrade":0,"controlOn":"strong","attackOn":"strong"}}}` | Bốn lối đánh dựng sẵn (gdd 77 §3.2). Không thêm AI mới: chỉ là bộ luật `CombatAutomationSettings`. |
## disciple

| Khóa | Giá trị | Ghi chú |
|---|---|---|
| `disciple.DISCIPLE_MIN_REALM` | `2` | Đại cảnh giới tối thiểu của người chơi để thu đồ đệ (2 = Trúc Cơ). |
| `disciple.DISCIPLE_REALM_GAP` | `1` | Người chơi phải hơn người được thu chừng này đại cảnh giới. |
| `disciple.DISCIPLE_ACCEPT_AFFINITY` | `40` | Hảo cảm tối thiểu để người ta chịu bái sư. |
| `disciple.DISCIPLE_FAME_NEED` | `{"thien_tai":1,"thien_kieu":2}` | Bậc tiếng (gdd 68) người chơi cần ở nước đang đứng, theo phẩm chất người được thu (linh căn cao kén sư phụ). |
| `disciple.DISCIPLE_TAKE_AFFINITY` | `10` | Hảo cảm cộng khi thu. |
| `disciple.GENIUS_PC` | `{"thien_tai":0.8,"thien_kieu":0.2}` | Phẩm chất của thiên tài gặp ngoài đường (trọng số). |
| `disciple.GENIUS_AGE` | `[12,18]` | Tuổi thiên tài gặp ngoài đường: [min, max]. |
| `disciple.GENIUS_AFFINITY` | `30` | Hảo cảm đầu của thiên tài gặp ngoài đường (đã được giúp). |
| `disciple.GENIUS_BEAT_CHANCE` | `0.12` | Mỗi nhịp, xác suất ra một sự kiện gặp thiên tài (người chơi ≥ `DISCIPLE_MIN_REALM`). |
| `disciple.GENIUS_REPEAT_YEARS` | `10` | Hai lần gặp thiên tài cách nhau tối thiểu chừng này năm. |
| `disciple.DISCIPLE_PLEA_CHANCE` | `0.06` | Mỗi nhịp (`BEAT_YEARS`), đồ đệ ở xa gửi thư cầu cứu với xác suất này. |
| `disciple.DISCIPLE_PUPIL_CHANCE` | `0.1` | Đồ đệ ≥ Kết Đan, mỗi nhịp thu một đệ tử riêng (dạng ghi) với xác suất này. |
| `disciple.DISCIPLE_PUPIL_REALM` | `3` | Đại cảnh giới tối thiểu để thu đệ tử riêng (3 = Kết Đan). |
| `disciple.DISCIPLE_AVENGE_AFFINITY` | `70` | Hảo cảm tối thiểu để đồ đệ đi báo thù cho sư phụ. |
| `disciple.DISCIPLE_AVENGE_CHANCE` | `0.25` | Mỗi nhịp, mỗi mối thù, đồ đệ đủ điều kiện đi với xác suất này. |
| `disciple.DISCIPLE_AVENGE_BIG` | `10` | Thắng hơn kẻ thù chừng này điểm sức (10 = một đại cảnh giới) thì "thắng đậm": kẻ thù có thể chết. |
| `disciple.DISCIPLE_AVENGE_KILL` | `0.3` | Xác suất kẻ thù chết khi thắng đậm (không thì trọng thương). |
| `disciple.GRUDGE_MAX` | `5` | Số mối thù tối đa người chơi ghi (cũ nhất rớt). |
| `disciple.DISCIPLE_AVENGE_WIN_AFFINITY` | `5` | Hảo cảm đồ đệ cộng khi báo thù thắng. |
| `disciple.DISCIPLE_PLEA_MISS_AFFINITY` | `-5` | Hảo cảm trừ khi bỏ lỡ lời cầu cứu (nội dung dùng). |
| `disciple.DISCIPLE_FOUND_CHANCE` | `0.08` | Tự lập tông: mỗi nhịp thế giới (10 năm), đồ đệ đủ điều kiện lập với xác suất này. |
| `disciple.DISCIPLE_FOUND_REALM` | `4` | Đại cảnh giới tối thiểu để tự lập tông (4 = Nguyên Anh). |
| `disciple.DISCIPLE_FOUND_AFFINITY` | `60` | Hảo cảm tối thiểu của đồ đệ để lập tông gắn với sư phụ. |
| `disciple.DISCIPLE_SECT_AFFINITY` | `10` | NPC sinh từ ghế tông đồ đệ lập: hảo cảm đầu với người chơi. |
| `disciple.DISCIPLE_LEAVE_AFFINITY` | `40` | Hảo cảm dưới ngưỡng này thì đồ đệ xét bỏ đi. |
| `disciple.DISCIPLE_AFFINITY_FLOOR` | `30` | Sàn nhạt hảo cảm của đồ đệ khi lâu không gặp: dưới `DISCIPLE_LEAVE_AFFINITY` để bỏ bê dẫn tới xin đi / phản sư. |
| `disciple.DISCIPLE_BETRAY_CHANCE` | `0.35` | Tâm tính xấu (hiểm / lợi dụng): xác suất phản sư mỗi nhịp khi dưới ngưỡng. |
| `disciple.DISCIPLE_DEPART_CHANCE` | `0.25` | Còn lại: xác suất xin xuất sư mỗi nhịp khi dưới ngưỡng. |
| `disciple.DISCIPLE_BETRAY_AFFINITY` | `30` | Hảo cảm trừ khi phản sư. |
| `disciple.DISCIPLE_EXPEL_AFFINITY` | `30` | Hảo cảm trừ khi trục xuất. |
| `disciple.DISCIPLE_EXPEL_GRUDGE` | `20` | Trục xuất người tâm tính hiểm: hảo cảm sau khi trừ dưới mức này thì thành hiềm khích, còn lại người quen (người còn thân không trở mặt). |
| `disciple.DISCIPLE_FEUD_AFFINITY` | `10` | Người chơi gây thù mức 1 với thế lực đồ đệ đang giữ chức: hảo cảm đồ đệ trừ ngần này. Thù từ mức 2 thì đồ đệ phản sư. |
| `disciple.DISCIPLE_DEPART_FRIEND` | `20` | Hảo cảm từ mức này khi người chơi xin xuất sư khỏi sư phụ NPC thì thành bằng hữu (su_mon.ts). Đồ đệ xuất sư khỏi người chơi luôn thành người quen. |
## economy

| Khóa | Giá trị | Ghi chú |
|---|---|---|
| `economy.TY_LE_THUONG` | `0.05` | Một đơn vị thưởng L bằng chừng này giá một món cùng cấp (gdd 16 §9.4). Tăng: mọi phần thưởng sự kiện / việc giàu lên. |
| `economy.TY_LE_BAN` | `0.6` | Bán cho phường thị thì được bao nhiêu phần giá gốc (trước hệ số nước). Tăng: bán lãi hơn, buôn dễ giàu. |
| `economy.OFF_TRADE_SELL_RATE` | `0.75` | Bán nhanh ở tiệm chuyên thu hàng trái nghề: nhận chừng này phần giá. Tăng: bán đồ trái nghề đỡ thiệt. |
| `economy.DAN_HA_EP_GIA` | `0.7` | Bán đan ở Thịnh khi không có đan bài của Đan Hà Cốc: giá nhân hệ số này. Giảm: ép giá nặng hơn. |
| `economy.PRICE_DRIFT` | `0.2` | Giá mỗi món ở mỗi nơi lệch ± chừng này theo năm (trôi giá). Tăng: giá biến động mạnh, dễ buôn chênh. |
| `economy.DEMAND_PRICE_RISE` | `0.3` | Hàng khan: kho bị vét hết thì giá mua đắt thêm chừng này, nhạt dần khi kho hồi. Tăng: gom hàng đắt hơn. |
| `economy.MARKET_GLUT_CLUSTER_BY_GRADE` | `["low","low","mid","mid","high","high","high","high"]` | Cụm phẩm chia riêng bộ đếm lạm phát (chỉ số = phẩm − 1: Phàm … Nghịch Thiên): bán dồn đồ rẻ không làm đồ quý rẻ theo. Đổi cụm: sửa mảng này. |
| `economy.MARKET_GLUT_TIERS` | `[2.5,4,5]` | Ngưỡng bộ đếm "phần kho" (mỗi nước, mỗi loại vật) để lên nấc 1 (đồn đại) / 2 (lạm phát) / 3 (không thu). Giảm: bán dồn chóng ngập chợ. |
| `economy.MARKET_GLUT_PRICE` | `[1,0.8,0.5]` | Giá thu của tiệm ở nấc 0 / 1 / 2 (nấc 3 không thu, báo giá theo nấc 2). Giảm: bán dồn lỗ hơn. |
| `economy.MARKET_GLUT_STEP_MULT` | `{"low":1,"mid":1,"high":2.6}` | Hệ số phần kho mỗi món theo cụm phẩm (bộ đếm tăng `hệ số ÷ STOCK_BY_GRADE`): thượng phẩm (Thiên trở lên) ngập sớm hơn, Thiên phẩm lên nấc 1 sau 3 món thay vì 8 (đợt 10d). |
| `economy.MARKET_GLUT_BUY_PRICE` | `[1,0.85,0.7,0.6]` | Giá bán ra của tiệm (người chơi mua) ở nấc 0 / 1 / 2 / 3, mềm hơn giá thu để không có đường buôn chênh. Giảm: mua ở chợ ngập rẻ hơn. |
| `economy.MARKET_GLUT_RECOVER` | `3` | Đang không thu (nấc 3) thì bộ đếm phai xuống dưới số này mới thu lại. Tăng: chợ hồi sớm hơn. |
| `economy.AUCTION_FEE` | `{"house":0.15,"grand":0.15}` | Phí hội đấu giá, chỉ trừ khi bán được (phần người chơi = giá × (1 − phí)): `house` = đấu giá thường trực (thành, kinh đô), `grand` = đại hội. Đại hội là nơi bán đồ phẩm cao có lời (khách giàu ở CONSIGN_CAP.grand), hội thường lời ít. Tăng: gửi bán kém lời. |
| `economy.CONSIGN_CAP` | `{"house":{"count":[1,3],"normal":[0.5,0.85],"rich":[1,1.25],"richChance":0.1},"grand":{"count":[2,4],"normal":[0.7,1.05],"rich":[1.2,1.5],"richChance":0.15}}` | Khách NPC khi người chơi gửi bán (gdd 30 §6.7.1), theo loại hội. `count` = số khách [min, max]; trần ẩn thường U(normal) × giá gốc, `richChance` thì U(rich). Hạ: gửi bán lấy được ít hơn (tránh vòng mua tiệm → gửi bán có lãi). |
| `economy.CONSIGN_DEFAULT_RESERVE` | `0.7` | Giá sàn mặc định khi gửi bán = giá gốc × hệ số này; trần cho phép = giá gốc × `CONSIGN_MAX_RESERVE`. |
| `economy.CONSIGN_MAX_RESERVE` | `3` |  |
| `economy.CONSIGN_SUPPLY_STEP` | `0.5` | Ép giá cung: giá gốc gửi bán nhân `1 / (1 + hệ số × n)`, n = số món cùng id đã bán được qua hội trong cửa sổ. Tăng: bán trùng món càng kém. |
| `economy.CONSIGN_HISTORY_YEARS` | `10` | Cửa sổ cung cầu gửi đấu giá, tính theo năm thật. |
| `economy.STALK_TRAP_CHANCE` | `0.15` | Rình đoạt (gdd 30 §6.7.4): tỉ lệ kẻ bị rình là cao thủ giấu tu vi (cảnh giới thật cao hơn `STALK_TRAP_REALM`), đã chờ sẵn kẻ bám theo. |
| `economy.STALK_TRAP_REALM` | `1` |  |
| `economy.AUCTION_FACTION_GUEST_CHANCE` | `{"house":0.25,"grand":0.5}` | Khách đấu giá có thế lực (gdd 30 §6.7.4): xác suất mỗi khách là người giữ chức vị của một thế lực trong tầm, theo loại hội. Tăng: hội đông chân truyền / thiếu gia hơn. |
| `economy.AUCTION_HAND_LOT_SHARE` | `0.3333333333333333` | Lô viết tay (`dau_gia.lo`: đan, đan phương, trận đồ…) chiếm tối đa tỉ lệ này của số lô mỗi kỳ (làm tròn lên); phần còn lại để kệ pháp khí / công pháp. Tăng: hội nhiều đan, đan phương hơn. |
| `economy.TALISMAN_FEE_MULT` | `{"quy_tuc":1,"na_di":2}` | Linh thạch dẫn trận khi đốt phù: Quy Tức ngang trận công, Na Di gấp đôi. |
| `economy.DAC_SAN_GOC` | `0.6` | Đặc sản quốc mua ở nước gốc: nhân giá này (rẻ hơn giá gốc). Giảm: đặc sản mua càng rẻ, lãi buôn tăng. |
| `economy.DAC_SAN_XA` | `2` | Đặc sản bán ở nước khác cùng Thổ (× TY_LE_BAN → 1,2 lần giá gốc ở món đầu; mua 0,6 nên món đầu ×2). Tính cả sức mua, bán trọn lô CHO_NO món thu về ~×1,5 vốn. Tăng: bán xa lãi hơn. |
| `economy.DAC_SAN_KHAC_THO` | `2.5` | Đặc sản bán ở Thổ bên kia (× TY_LE_BAN → 1,5 lần giá gốc ở món đầu; trọn lô ~×1,8 vốn). Tăng: đường xa lãi hơn. |
| `economy.SUC_MUA_DAC_SAN` | `3` | Sức mua hàng phương xa của một nơi: bán chừng này món cùng loại thì lãi đặc sản còn một nửa. Tăng: chợ nuốt được nhiều hàng hơn. |
| `economy.NAM_HOI_SUC_MUA` | `2` | Số món đã bán ở một nơi vơi đi một nửa sau chừng này năm. Tăng: chợ lâu hồi, buôn lặp một chỗ kém đi. |
| `economy.CHO_NO` | `6` | `ban_dac_san` chỉ thu tới khi đã bán chừng này món một loại ở nơi đó (chợ no). Tăng: bán được nhiều một lượt. |
| `economy.STOCK_BY_GRADE` | `[20,12,8,5,3,2,1]` | Tồn gốc theo phẩm 1–7 (Phàm … Thần). Tăng: tiệm nhiều hàng, ít khan. |
| `economy.STOCK_BY_PLACE` | `{"thon":0.5,"tran":0.75,"thanh":1,"kinh_do":1.5,"mon_phai":0.75,"tong_mon":1,"dai_tong_mon":1.25,"other":1}` | Hệ số tồn theo cỡ nơi (thôn ít, kinh đô nhiều). |
| `economy.STOCK_REFILL_PER_YEAR` | `0.5` | Mỗi năm hồi lại chừng này phần tồn gốc (0,5: hai năm đầy lại). Tăng: kho hồi nhanh. |
| `economy.BREAKTHROUGH_STOCK_CAP` | `2` | Đan đột phá một tiệm chỉ có tối đa chừng này viên. Tăng: đan đột phá dễ mua hơn. |
| `economy.SHELF_SIZE_BY_PLACE` | `{"thon":0.6,"tran":0.8,"thanh":1,"kinh_do":1.3,"mon_phai":0.8,"tong_mon":1,"dai_tong_mon":1.2,"other":1}` | Hệ số số món mỗi kệ theo cỡ nơi (thôn ít, kinh đô nhiều). |
| `economy.PLACE_TIER` | `{"thon":0,"tran":1,"thanh":3,"kinh_do":3,"mon_phai":1,"tong_mon":2,"dai_tong_mon":3,"other":1}` | Cấp hàng của nơi theo cỡ nơi (thôn thấp, thành / kinh đô cao), không theo cảnh giới người chơi. Tiệm thường chỉ bày tới Thiên phẩm (cấp 3), nên thành / kinh đô / đại tông là trần (gdd 16 §9.5). Tăng: nơi đó có hàng tốt hơn. |
| `economy.HE_SO_CO_HANG` | `{"thon":0.7,"tran":1,"thanh":1.3,"kinh_do":1.6}` | Hệ số `co_hang` theo nơi: thành lớn có hàng hiếm dễ hơn thôn trấn. Tăng: hàng hiếm hay có hơn. |
| `economy.HE_SO_CO_HANG_TONG` | `{"mon_phai":0.7,"tong_mon":1,"dai_tong_mon":1.3}` | Hệ số `co_hang` theo tầng tông môn (môn phái nhỏ < tông môn < đại tông môn). |
| `economy.SHOP_MAX_GRADE` | `5` | Phẩm cao nhất tiệm thường được bày (Thiên). Tiên / Thần chỉ có ở đấu giá (gdd 30 §2.3). Tăng: tiệm bày được hàng cao hơn. |
| `economy.SHOP_MAX_GRADE_HIGH` | `6` | Phẩm cao nhất kệ được bày ở kinh đô, đại tông và phân hội Vạn Bảo (Tiên, gdd 48 §4.3). Nơi khác giữ `SHOP_MAX_GRADE`. |
| `economy.HIGH_GRADE_STOCK_CHANCE` | `0.05` | Mỗi ô Tiên phẩm trên kệ có hàng với xác suất này mỗi lần kệ đổi (tồn 1). Tăng: Tiên phẩm hay lên kệ hơn. |
| `economy.HIGH_GRADE_MARKUP` | `1.8` | Giá Tiên phẩm trên kệ nhân hệ số này. Tăng: Tiên phẩm đắt hơn. |
| `economy.CONG_PHAP_BUY_MULT` | `1.5` | Giá mua công pháp Thiên phẩm trở lên (tiệm, đấu giá) × hệ số này; giá bán không đổi (đợt 10d: công pháp hợp cảnh quá rẻ so thu nhập). |
| `economy.AUCTION_TOP_GRADE_CHANCE` | `0.3` | Đại hội đấu giá: xác suất thêm một lô Thần phẩm (công pháp, pháp khí, đan đột phá) mỗi hội (gdd 48 §4.3). Tăng: Thần phẩm hay có hơn. |
| `economy.HIGH_GRADE_PLACE` | `{"thon":0,"tran":0,"thanh":0,"kinh_do":1,"mon_phai":0,"tong_mon":0,"dai_tong_mon":1,"other":0}` | Nơi được bày Tiên phẩm trên kệ: kinh đô, đại tông môn (phân hội Vạn Bảo nhận qua tag `tinh_chat: van_bao` của tiệm). |
| `economy.EVIL_TOWN_EVIL_WEIGHT` | `3` | Thôn trấn tà phái (gdd 47 §10 B3): trọng số lên kệ của món tà (có phái tà). Tăng: tiệm nơi tà bày đồ tà dày hơn. |
| `economy.EVIL_TOWN_RIGHTEOUS_WEIGHT` | `0.3` | Thôn trấn tà phái: trọng số lên kệ của món Phật môn (tag `phat`). Giảm: đồ Phật môn hiếm hơn ở nơi tà. |
| `economy.RIGHTEOUS_TOWN_EVIL_WEIGHT` | `0.4` | Nơi chính đạo (không `phe`: chợ, đấu giá, Vạn Bảo Các): trọng số lên kệ của món tà (người chơi than đồ tà ra quá nhiều, 2026-10-31). Giảm: kệ chính đạo ít đồ tà hơn. |
| `economy.TY_GIA` | `0.6` | Giá đổi cống hiến: một món đổi ở tông tính bằng chừng này phần giá linh thạch. Tăng: đổi đồ đắt cống hiến hơn. |
| `economy.HE_SO_CONG_HIEN_BAC` | `[1,1,2,4,8]` | Hệ số cống hiến theo cấp bậc trong tông (§6): Tạp dịch, Ngoại môn, Nội môn, Chân truyền, Trưởng lão. Không theo cảnh giới. |
| `economy.HE_SO_CONG_HIEN` | `[1,1,2,4,8,16]` | Hệ số cống hiến theo cấp của việc (Treo thưởng): cảnh giới địch từ Phàm Nhân tới Hóa Thần. |
| `economy.BONG_LOC` | `[[0,0],[4,1],[6,1],[10,2],[15,2]]` | Bổng lộc mỗi năm thật theo cấp bậc (gdd 25 §9.3): [linh thạch, cống hiến] thô; cống hiến còn nhân hệ số cống hiến. |
| `economy.BONG_LOC_TOI_DA` | `[0,10,20,50,100]` | Trần bổng lộc cộng dồn theo cấp bậc. |
| `economy.PHAT_CONG_HIEN` | `0.2` | Việc điện nhiệm vụ bỏ dở: mất phần này của cống hiến lẽ ra được. Tăng: phạt bỏ việc nặng hơn. |
| `economy.CONG_HIEN_FACTORS` | `[1,1,0.6,0.4,0.25,0.2]` | Giảm bớt hệ số cống hiến theo cấp việc (cấp cao thì hệ số gốc tăng quá nhanh). |
| `economy.DONATE_RATE` | `4` | Quyên linh thạch cho tông (gdd 48 §4.5): bấy nhiêu linh thạch ăn 1 cống hiến (chỉ cống hiến tiêu, không công tích). Tăng: quyên lỗ hơn. |
| `economy.DONATE_DECAY` | `0.8` | Tỉ giá quyên nhân hệ số này sau mỗi `DONATE_BLOCK_L` L (cảnh giới người chơi) đã quyên trong năm; hồi đầu năm. Giảm: quyên nhiều xuống giá nhanh. |
| `economy.DONATE_BLOCK_L` | `20` | Số L (cảnh giới người chơi) mỗi bậc giảm tỉ giá quyên. |
| `economy.LOOKUP_TOPIC_FEE` | `3` | Tiền trà cho một câu dò hỏi theo nhu cầu (chưa hỏi nơi kiếm một món cụ thể). |
| `economy.LOOKUP_FEE_BY_GRADE` | `[2,5,20,70,200,800,2500]` | Phí dò hỏi một vật theo phẩm 1–7 (Phàm … Thần): vật càng quý, tin càng đắt. Giá trung vị mỗi phẩm 12 / 40 / 180 / 700 / 3.000 nên phí chừng 15–25% giá món. Tăng: dò hỏi tốn hơn. |
| `economy.ORDER_MARKUP_BY_GRADE` | `[1.3,1.3,1.5,1.8,2.2,3,4]` | Giá đặt hàng = giá mua tại tiệm × hệ số theo phẩm 1–7 (Phàm … Thần): phẩm càng cao càng đắt. Tăng: nhờ tiệm tìm hàng đắt hơn. |
| `economy.ORDER_MAX_QTY_BY_GRADE` | `[15,10,5,3,1,1,1]` | Số món tối đa một đơn đặt hàng theo phẩm 1–7 (Phàm … Thần): phẩm càng cao đặt được càng ít. Tăng: một đơn gom được nhiều hàng hơn. |
| `economy.BUILD_L` | `{"hoang":5,"huyen":15,"dia":40}` | Phí dựng trận truyền tống lần đầu theo phẩm (đơn vị L theo phẩm trận − 2, gdd 48 §3.3), trả khi đặt trận bàn truyền tống; phẩm cao hơn chỉ trả phần chênh. Tăng: dựng trận đắt hơn. |
| `economy.FURNACE_RENT_RATE` | `0.2` | Thuê lò mỗi mẻ = chừng này phần giá giữa khung của phẩm lò (lò Hoàng ~16, Huyền ~50, Địa ~145). Tăng: mượn lò đắt hơn. |
| `economy.MERIDIAN_LOADOUT_UNLOCK_COST` | `[0,1000,15000]` | Giá mở ô bộ kinh mạch thứ 1, 2, 3 (linh thạch); ô 1 có sẵn. Mở theo thứ tự. |
## encounter

| Khóa | Giá trị | Ghi chú |
|---|---|---|
| `encounter.BEAT_YEARS` | `5` | Một nhịp thời gian là chừng này năm; mỗi nhịp node hết hạn, Đạo Diễn bù node, ghi nợ biến cố, nhân quả nở. Tăng: thế giới đổi chậm hơn theo năm. |
| `encounter.TARGET_ENCOUNTER_NODES` | `10` | Số node sự kiện lẻ ở hoang dã quanh người chơi. Tăng: bản đồ dày chấm sự kiện hơn. |
| `encounter.MAX_PLACE_NODES` | `40` | Số node nền gần nhất hiện trên bản đồ: nơi chốn và ô hoang dã tính chung. Tăng: nhiều nơi chốn hiện cùng lúc, refreshNodes tốn hơn. |
| `encounter.OVERLAY_LIFETIME_BEATS` | `[2,5]` | Node sự kiện phủ sống từ a tới b nhịp (rút đều). Tăng: chấm sự kiện tồn tại lâu, bản đồ ít đổi. |
| `encounter.SAME_TEMPLATE_GAP` | `30` | Hai node cùng template không đứng gần hơn khoảng này (đơn vị thế giới). Tăng: cùng một sự kiện rải thưa hơn. |
| `encounter.FAR_NODE_CLEAR_RATIO` | `1.5` | Node có hạn ở xa quá chừng này lần tầm đi lại thì bị dọn. Giảm: dọn node xa sớm hơn. |
| `encounter.PLACE_EVENT_COUNT` | `[1,2]` | Số việc "Đang xảy ra" mỗi nhịp khi loại nơi không ghi `so_su_kien`: từ a tới b. Tăng: thôn trấn nhiều chuyện hơn. |
| `encounter.STANDING_EVENT_COUNT` | `[1,2]` | Số chuyện thường trú (`lam_moi: thuong_tru`) rút một lần ở mỗi nơi khi loại nơi không ghi `so_thuong_tru`. Tăng: nơi có nhiều địa vật / người thường trú hơn. |
| `encounter.CONTEXT_EVENT_COUNT` | `[0,1]` | Số chuyện theo ngữ cảnh (`lam_moi: ngu_canh`) rút mỗi lần khóa ngữ cảnh đổi khi loại nơi không ghi `so_ngu_canh`. Tăng: nơi đổi nhiều hơn theo thế cục / cảnh giới, phần thoáng qua nhường chỗ. |
| `encounter.PLACE_RECENT_MEMORY` | `8` | Nhớ bao nhiêu sự kiện gần nhất ở mỗi nơi; sự kiện trong trí nhớ bị loại hẳn (hết ứng viên mới quay về ×recentlySeen). Tăng: ít lặp hơn, nhưng kho nhỏ thì cạn lựa chọn. |
| `encounter.GLOBAL_RECENT_YEARS` | `30` | Trí nhớ toàn cục (can-bang/chong-khai-thac §3): sự kiện đã gặp ở bất kỳ đâu trong chừng này năm thì nhân `DIRECTOR_WEIGHT.recentGlobal`. Tăng: lâu mới gặp lại cùng sự kiện. |
| `encounter.RELIC_WAIT_YEARS` | `25` | Thiên đạo bù dị bảo (gdd 38 §4.3): sự kiện nguồn chính của vật Nghịch Thiên ở một nơi chưa gặp càng lâu thì trọng số càng lớn, ×(1 + số năm chờ / `RELIC_WAIT_YEARS`); chờ đủ `RELIC_WAIT_GUARANTEE` năm thì lần rút kế chắc có. Năm chờ tính từ lần đầu sự kiện hợp lệ ở nơi đó, hoặc từ lúc hết hồi chiêu sau lần gặp trước. Giảm `RELIC_WAIT_YEARS`: lực bù tăng nhanh hơn; giảm `RELIC_WAIT_GUARANTEE`: chắc gặp sớm hơn. |
| `encounter.RELIC_WAIT_GUARANTEE` | `300` |  |
| `encounter.RELIC_WILD_CHANCE` | `0.015` | Dị bảo gắn ô hoang dã (loại nơi không rút "chuyện đang xảy ra", `so_su_kien: [0, 0]`): mỗi nhịp làm mới có tỉ lệ này hiện vào danh sách của ô, nhân cùng hệ số chờ ×(1 + năm chờ / `RELIC_WAIT_YEARS`). Canh mỗi nhịp thì trung vị ~85 năm. Tăng: gặp sớm hơn. |
| `encounter.RARITY_DRAW_CHANCE` | `[0,0.15,0.05]` | Thiên tài địa bảo hiếm ngoài bí cảnh: biến `from: item` khai `pham_hiem: true` chia ứng viên theo bậc hiếm của phẩm (`rarity` trong bảng phẩm, character/pham.ts). Chỉ số mảng = bậc hiếm, phần tử = tỉ lệ ra bậc đó; bậc 0 (thường) nhận phần còn lại nên phần tử 0 bỏ qua. Hiện: bậc 1 (Thiên) 15%, bậc 2 (Tiên / Thần) 5%. Thêm bậc hiếm mới thì nối thêm phần tử. Tăng: bậc đó ra dày hơn. |
| `encounter.WAIT_YEARS_MAX` | `3` | Ngồi đợi một chỗ tối đa ngần này năm. Tăng: chờ thế cục lâu hơn được. |
| `encounter.DIRECTOR_WEIGHT` | `{"riskyThreshold":0.5,"dangerAtRisky":1.5,"dangerAtSafe":0.8,"veryRiskyThreshold":1,"fortuneAtVeryRisky":1,"fortune":0.6,"secret":3,"placeTrait":1.5,"grudge":4,"worldEvent":8,"leaning":3,"recentlySeen":0.2,"recentGlobal":0.3}` | Hệ số nhân vào trọng số chọn sự kiện (`weightFor`). Tăng: loại đó ra nhiều hơn. - `riskyThreshold`: độ chênh hiểm trên mức này thì tính là nơi hiểm; `dangerAtRisky` / `dangerAtSafe`: hệ số tag `nguy_hiem` ở nơi hiểm / nơi lành. - `veryRiskyThreshold`: nơi rất hiểm; `fortuneAtVeryRisky`: hệ số tag `co_duyen` ở đó. - `fortune`: hệ số mọi sự kiện tag `co_duyen` / `ky_van` (kỳ ngộ); giảm: kỳ ngộ thưa hơn. - `secret`: mật bí; `placeTrait`: đặc trưng nơi chốn; `grudge`: chuyện của thế lực đang thù; `worldEvent`: sự kiện của thế cục đang diễn ra ở đó; `recentlySeen`: vừa gặp ở đây (hạ, chỉ dùng khi loại hẳn làm cạn ứng viên); `recentGlobal`: đã gặp ở bất kỳ đâu trong `GLOBAL_RECENT_YEARS` năm (hạ); `leaning`: sự kiện hợp thiên hướng của người chơi (phái đang đi, encounter/leaning.ts). |
| `encounter.INCIDENT_CHANCE_PER_BEAT` | `0.55` | Tỉ lệ mỗi nhịp có biến cố tại chỗ (ngoài bế quan). Tăng: bị làm phiền nhiều hơn. |
| `encounter.INCIDENT_CHANCE_CAP` | `0.95` | Trần tỉ lệ biến cố tại chỗ mỗi nhịp sau khi nhân hệ số thế cục, lộ của, độ khó. Tăng: cho phép dày hơn nữa. |
| `encounter.INCIDENT_ON_ENTER` | `0.2` | Tỉ lệ có biến cố tại chỗ mỗi lần vào một nơi chốn. Tăng: vào nơi hay có chuyện tìm tới. |
| `encounter.INCIDENT_REST_BEATS` | `0.5` | Hai biến cố (tại chỗ / dọc đường) cách nhau ít nhất từng này nhịp. Tăng: biến cố thưa hơn. |
| `encounter.AMBUSH_MIN_DISTANCE` | `30` | Chuyến đi ngắn hơn quãng này (đơn vị thế giới) thì không bị chặn đường. Tăng: đi gần được yên hơn. |
| `encounter.AMBUSH_BASE` | `0.4` | Tỉ lệ bị chặn ở chuyến dài `AMBUSH_REF_DISTANCE`, vùng không hiểm. Tăng: đi đường hay bị chặn. |
| `encounter.AMBUSH_REF_DISTANCE` | `100` | Quãng đường mốc tính `AMBUSH_BASE`. Tăng: cùng quãng đường thì ít bị chặn hơn. |
| `encounter.AMBUSH_DISTANCE_CAP` | `2` | Trần hệ số theo quãng đường (× `AMBUSH_BASE`). Tăng: chuyến thật dài càng dễ bị chặn. |
| `encounter.AMBUSH_RISKY_THRESHOLD` | `0.5` | Độ chênh hiểm trên mức này thì vùng đi qua tính là hiểm. Giảm: nhiều vùng tính là hiểm. |
| `encounter.AMBUSH_RISKY_FACTOR` | `1.5` | Vùng đi qua hiểm thì dễ bị chặn hơn: nhân hệ số này. Tăng: đi vùng hiểm nguy hơn. |
| `encounter.AMBUSH_AVOID_GAP` | `-1` | Quái né (gdd 32 §2.3): người chơi hơn cấp nền của ô từ chừng này (`doChenh` <= số này) thì biến cố có địch theo ô không ập tới. Hạ: quái né sớm hơn. |
| `encounter.ENEMY_REALM_SPREAD` | `[[0,60],[-1,25],[1,15]]` | Rải cảnh giới địch quanh cảnh giới cấp nền của ô (gdd 32 §2.3): [lệch so với `floor(capNen)`, trọng số]. Chỉ dùng khi cửa sổ `canh_gioi` của biến rộng từ 1 bậc trở lên; lệch nào không có địch trong cửa sổ thì bỏ lệch đó. |
| `encounter.AMBUSH_ENEMY_REALM_SPREAD` | `[[0,60],[1,15]]` | Bảng rải cho biến cố ập tới: như `ENEMY_REALM_SPREAD` nhưng bỏ lệch −1 (người Hóa Thần ở đất Nguyên Anh không bị Kết Đan chặn). |
| `encounter.AMBUSH_EARLY_FACTOR` | `[0.7,0.8]` | Hệ số tỉ lệ chặn đường theo cảnh giới người chơi (chỉ số = cảnh giới: Phàm Nhân, Luyện Khí…); cảnh giới không ghi thì ×1. Giảm: đầu game đỡ chết vì bị chặn đường. |
| `encounter.ENEMY_STAGE_ROLL` | `[35,30,25,10]` | Tiểu cảnh giới địch từ Trúc Cơ khi khuôn không đặt tầng riêng: Sơ / Trung / Hậu / Đại viên mãn. |
| `encounter.ENEMY_REALM_UP_CHANCE` | `[0.4,0.3,0.2,0.1]` | Nâng mốc (gdd 32 §2.3, người dùng 2026-10-17: đất thấp toàn quái phàm nhân): mỗi lần rút địch theo ô, mốc `floor(capNen)` có tỉ lệ này lên thêm một bậc, theo chỉ số = mốc (Phàm, Luyện Khí, Trúc Cơ, Kết Đan). Tăng: đất thấp hay ra quái mạnh hơn. |
| `encounter.ENEMY_REALM_UP_MAX` | `4` | Nâng mốc không vượt cảnh giới này (4 = Nguyên Anh): đất Nguyên Anh, Hóa Thần không nâng. |
| `encounter.WEALTH_EXPOSED_GRADE_GAP` | `3` | Đồ quý vượt cảnh giới: phẩm từ cảnh giới + chừng này trở lên thì lộ của. Giảm: dễ bị lộ hơn. |
| `encounter.WEALTH_EXPOSED_YEARS` | `5` | Lộ của giữ chừng này năm thật. Tăng: bị nhòm ngó lâu. |
| `encounter.WEALTH_EXPOSED_FACTOR` | `1.5` | Đang lộ của thì biến cố tại chỗ dày thêm hệ số này. Tăng: lộ của nguy hơn. |
| `encounter.WORLD_EVENT_RUMOR_RANGE` | `2` | Tin thế cục (khi thế cục không ghi `lan_truyen`) bay tới xa gấp chừng này lần tầm đi lại. Tăng: biến cố của thế cục lan xa hơn. |
| `encounter.KARMA_BLOOM_PER_BEAT` | `0.35` | Mỗi hạt nhân quả tới cửa sổ thì nở với tỉ lệ này mỗi nhịp. Tăng: nhân quả nở nhanh. |
| `encounter.WORLD_EVENTS_PER_TICK_MAX` | `3` | Một lần tick không nổ quá ngần này thế cục ngẫu nhiên cùng loại (bế quan cả trăm năm). Tăng: thế cục dồn nhiều hơn sau bế quan dài. |
| `encounter.LISTEN_RANGE_FACTOR` | `3` | Nghe ngóng ở trà lâu, phường thị… với tới xa gấp chừng này lần tin tự bay tới. Tăng: nghe ngóng thấy xa hơn. |
| `encounter.RUMOR_RADIUS` | `24` | Vòng mở sương quanh nơi có thế cục / việc vừa nghe tin (đơn vị thế giới). Tăng: tin lộ vùng rộng hơn. |
| `encounter.ROTATING_UTILITIES_PER_PLACE` | `{"thon":1,"tran":1,"thanh":2,"kinh_do":2}` | Tiện ích luân phiên (`luan_phien`): mỗi nơi chỉ giữ ngần này việc trong cùng nhóm, chọn cố định theo seed nơi; loại nơi không ghi thì 1. Tăng: mỗi nơi nhiều việc vị thế hơn, các nơi giống nhau hơn. |
| `encounter.BOUNTY_REFRESH_YEARS` | `1` | Bảng treo thưởng làm mới sau chừng này năm thật. Tăng: bảng đổi chậm. |
| `encounter.BOUNTY_COUNT` | `[2,3]` | Số việc treo mỗi lần làm mới: từ a tới b. Tăng: bảng nhiều việc hơn. |
| `encounter.BOUNTY_MAX_TAKEN` | `3` | Nhận cùng lúc tối đa. Tăng: ôm được nhiều việc. |
| `encounter.BOUNTY_DISTANCE` | `[0.15,1]` | Nơi phải tới cách nơi treo bảng trong khoảng này (phần của tầm đi lại). Tăng b: việc đòi đi xa hơn. |
| `encounter.BOUNTY_DEFAULT_DEADLINE` | `3` | Hạn mặc định của việc treo thưởng (năm thật) khi khuôn không ghi. Tăng: việc rộng hạn. |
| `encounter.BOUNTY_ABANDON_PENALTY` | `1` | Danh vọng mất khi bỏ / quá hạn việc. Tăng: bỏ việc đau hơn. |
| `encounter.HUNTS_PER_SLOT` | `3` | Số lần săn một nơi trước khi cạn. Tăng: săn được nhiều hơn mỗi nơi. |
| `encounter.HUNT_RECOVERY_YEARS` | `2` | Hồi một lần săn sau chừng này năm thật. Tăng: nơi săn hồi chậm hơn. Phải dài hơn hẳn một trận (vài ngày tới 0,25 năm, `COMBAT_YEARS_*`): trận ăn thời gian nên hồi nhanh quá thì săn mãi không cạn. |
| `encounter.TARGET_HUNT_DIVISOR` | `3` | Truy tìm đích danh (gdd 21 §2.2.1): số tháng = clamp(round(kỳ vọng số lần roll ÷ K), 1, trần). Kỳ vọng roll = 1 / xác suất gặp loài đó ở ô. Tăng K: truy tìm nhanh hơn (số tháng nhỏ đi). Tăng trần: loài lạ tốn tối đa nhiều tháng hơn. |
| `encounter.TARGET_HUNT_MAX_MONTHS` | `2` |  |
| `encounter.TARGET_HUNT_REALM_FACTOR` | `[1,1,0.75,0.5,0.35,0.25]` | Nhân số tháng truy tìm theo cảnh giới người chơi (chỉ số CANH_GIOI): thần thức mạnh thì quét ra dấu nhanh. Giảm: cảnh giới đó truy tìm nhanh hơn. |
| `encounter.TARGET_HUNT_APEX_FACTOR` | `2` | Truy tìm con đầu đàn (tinh anh): nhân số tháng (cả trần) và tốn từng ấy lần săn của nơi. Tăng: đầu đàn đích danh đắt hơn. |
| `encounter.DUNGEON_LOSS_ON_DEFEAT` | `0.5` | Thua / bỏ chạy giữa hang: mất phần này của đồ đã gom. Tăng: thua hang đau hơn. |
| `encounter.DUNGEON_MID_FLOOR_LOOT` | `0.5` | Trận ở tầng chưa phải tầng cuối của hang / bí cảnh: đồ rơi (bảng, yêu đan, đồ khai tay của địch) nhân hệ số này; tầng cuối giữ đủ. Đặt 0,5 (2026-11-04, góp ý: bí cảnh nhiều tầng ra quá nhiều đồ, một lượt mang ra 5 viên yêu đan). Tăng: tầng giữa rơi nhiều hơn. |
| `encounter.FORAGE_SEASON_YEARS` | `[1,5]` | Độ dài một mùa thuốc của ô, năm thật [ngắn, dài], ngẫu nhiên mỗi mùa. Tăng: ổ thuốc mọc thưa hơn. |
| `encounter.FORAGE_FERTILITY` | `[0.25,0.65]` | Độ màu mỡ của ô (tỉ lệ có ổ mỗi mùa), cố định cả kiếp: [cằn, mỡ]. Tăng: ô nào cũng dễ có thuốc. |
| `encounter.FORAGE_FERTILITY_RUIN` | `0.1` | Cộng màu mỡ khi quanh ô có di tích / bí cảnh (linh khí đọng lại). |
| `encounter.FORAGE_FERTILITY_VEIN` | `0.2` | Cộng màu mỡ khi gần linh mạch (chờ bản đồ có địa danh linh mạch). |
| `encounter.FORAGE_FERTILITY_CAP` | `0.85` | Trần độ màu mỡ sau khi cộng. |
| `encounter.FORAGE_AGE_UPGRADE` | `0.05` | Tỉ lệ lên phẩm mỗi mùa ổ sống sang mà chưa ai hái; chỉ áp khi núm độ khó `loot` ≥ 1 (Thuận Thiên / Trung Đạo), Nghịch Thiên / Tuyệt Mệnh là 0. Tăng: để lâu dễ ra món tốt. |
| `encounter.FORAGE_AGE_MAX` | `2` | Số mùa tối đa một ổ sống sang (qua ngần ấy mùa thì mùa kế tung như ổ mới). |
| `encounter.FORAGE_TIER_UP_BASE` | `0.08` | Tỉ lệ lên một bậc thuốc = BASE + FRAC × phần lẻ cấp nền. |
| `encounter.FORAGE_TIER_UP_FRAC` | `0.17` |  |
| `encounter.FORAGE_TIER_DOWN_BASE` | `0.3` | Tỉ lệ xuống một bậc thuốc = BASE − FRAC × phần lẻ cấp nền. |
| `encounter.FORAGE_TIER_DOWN_FRAC` | `0.15` |  |
| `encounter.FORAGE_MAX_TIER` | `3` | Trần bậc (cảnh giới của món) và trần phẩm của thuốc mọc hoang: Thiên phẩm. Tiên / Thần phẩm chỉ rơi từ đại yêu, boss. |
| `encounter.FORAGE_MAX_GRADE` | `5` |  |
| `encounter.FORAGE_RARE_WEIGHT` | `0.18` | Trọng số món hiếm (phẩm cao hơn món thấp nhất cùng bậc, cùng địa hình) so với món thường (1). |
| `encounter.FORAGE_CLIFF_CHANCE` | `0.25` | Tỉ lệ ổ có thêm món trên vách. |
| `encounter.FORAGE_CLIFF_RARE_WEIGHT` | `0.5` | Trọng số món hiếm trên vách. |
| `encounter.FORAGE_FIGHT_CHANCE` | `{"1":0.05,"2":0.15,"3":0.3,"4":0.5,"5":0.8}` | Tỉ lệ giao chiến khi hái theo phẩm món tốt nhất của ổ (phẩm không ghi: 0). |
| `encounter.FORAGE_FIGHT_DEEP_BONUS` | `0.15` | Cộng tỉ lệ giao chiến mỗi cấp nền trên trần bậc (cấp nền 4: +0.15, 5: +0.30); chỉ cộng khi tỉ lệ gốc > 0. |
| `encounter.FACTION_EVENT_GAP_YEARS` | `15` | Nhóm sự kiện thế lực (`nhom: the_luc`, gdd 12 §20.8 E7): một sự kiện trong nhóm xảy ra thì cả nhóm nghỉ chừng này năm ngoài (nhóm gây sự `nhom_thu` chia cho 1 + số thế lực đang thù) (không tính bế quan / luyện chế). Giảm: dày hơn. |
| `encounter.FORAGE_RIVAL_SHARE` | `0.35` |  |
| `encounter.FORAGE_RIVAL_FACTION_SHARE` | `0.33` | Tu sĩ tranh thuốc có phần này là đệ tử thật của thế lực gần nhất (gdd 31 §3, E6); còn lại vô danh. |
| `encounter.FORAGE_RIVAL_SHARE_YEU` | `0.1` |  |
| `encounter.WILD_MASTER_MIN_QI` | `2` | Linh khí tối thiểu của ô hoang để có thể có chủ (`qiAt`). Tăng: chủ ô chỉ ở nơi linh khí đậm, ít chủ hơn. |
| `encounter.WILD_MASTER_CHANCE` | `{"base":0.25,"perQi":0.1,"min":0.25,"max":0.5}` | Xác suất ô đủ điều kiện có chủ: `clamp(base + perQi × (qi - WILD_MASTER_MIN_QI), min, max)`. Tăng: nhiều chủ ô hơn (đo ~100 trên bản đồ). |
| `encounter.WILD_MASTER_RARE_MIN_CAP` | `3` | Ô cấp nền từ mức này có thêm cơ hội rút chủ từ nhóm dị thú. |
| `encounter.WILD_MASTER_RARE_CHANCE` | `0.2` | Cơ hội chủ là dị thú ở ô đủ cấp nền. Tăng: nhiều hung thú dị loại làm chủ. |
| `encounter.WILD_MASTER_TITLE` | `{"son_mach":"Sơn Quân","rung_ram":"Lâm Chủ","ho_nuoc":"Đàm Chủ","hoang_mac":"Sa Chủ","hoang_nguyen":"Nguyên Chủ"}` | Danh xưng chủ ô theo địa hình đầu tiên của ô; địa hình không có trong bảng dùng `WILD_MASTER_TITLE_DEFAULT`. |
| `encounter.WILD_MASTER_VACANT_YEARS` | `10` | Số năm ô vô chủ sau khi chủ bị hạ, hết hạn thì tung lại chủ mới. Tăng: ô trống lâu hơn, có thời gian lập động phủ. |
| `encounter.WILD_MASTER_LAIR_BONUS` | `1.1` | Hệ số linh khí động phủ nhân thêm khi chiếm hang ổ của chủ ô do chính người chơi hạ trong hạn vô chủ. Tăng: chiếm hang lời hơn. |
## faction

| Khóa | Giá trị | Ghi chú |
|---|---|---|
| `faction.FACTION_RANKS` | `["ancestor","guardian","leader","vice_leader","elder","core_disciple","inner_disciple"]` | Thứ tự bậc từ cao xuống thấp (§2). |
| `faction.GUILD_KINDS` | `["tieu_cuc","thuong_hoi","bang","vo_quan"]` |  |
| `faction.SECT_WORD_GROUPS` | `["chu_dau","chu_giua","duoi","duoi_ta"]` | Nhóm chữ ghép tên tông NPC lập (YAML `the_luc.ten_tong.<nhóm>`, world/faction_new.ts): chữ đầu, chữ giữa, chữ cuối tông thường / tông ma - tà. |
| `faction.CLAN_LADDER` | `["hao_toc","tieu_gia_toc","gia_toc","the_gia"]` | Tầng nhà từ thấp lên cao (thang nhà, gdd 71 §2.1). |
| `faction.SEAT_TABLE` | `{"mon_phai":{"ancestor":{"count":1,"realm":[4,4],"stage":[0,0]},"guardian":{"count":2,"realm":[3,3],"stage":[2,2]},"leader":{"count":1,"realm":[3,3]},"elder":{"count":2,"realm":[2,3]},"core_disciple":{"count":1,"realm":[2,2]},"inner_disciple":{"count":2,"realm":[1,2]}},"tong_mon":{"ancestor":{"count":1,"realm":[5,5],"stage":[0,0]},"guardian":{"count":2,"realm":[4,4],"stage":[2,2]},"leader":{"count":1,"realm":[3,4]},"vice_leader":{"count":1,"realm":[3,3]},"elder":{"count":3,"realm":[3,3]},"core_disciple":{"count":2,"realm":[2,3]},"inner_disciple":{"count":3,"realm":[1,2]}},"dai_tong_mon":{"ancestor":{"count":1,"realm":[5,5]},"guardian":{"count":2,"realm":[5,5],"stage":[0,0]},"leader":{"count":1,"realm":[4,4]},"vice_leader":{"count":1,"realm":[4,4]},"elder":{"count":4,"realm":[4,4]},"core_disciple":{"count":3,"realm":[2,3]},"inner_disciple":{"count":4,"realm":[1,2]}},"hao_toc":{"leader":{"count":1,"realm":[1,1]},"elder":{"count":1,"realm":[0,1]},"core_disciple":{"count":1,"realm":[0,1]},"inner_disciple":{"count":2,"realm":[0,1]}},"tieu_gia_toc":{"leader":{"count":1,"realm":[2,3]},"elder":{"count":1,"realm":[2,2]},"core_disciple":{"count":2,"realm":[1,1]},"inner_disciple":{"count":2,"realm":[1,2]}},"gia_toc":{"ancestor":{"count":1,"realm":[4,4]},"leader":{"count":1,"realm":[3,3]},"elder":{"count":2,"realm":[3,3]},"core_disciple":{"count":3,"realm":[1,2]},"inner_disciple":{"count":3,"realm":[2,3]}},"the_gia":{"ancestor":{"count":1,"realm":[4,4]},"leader":{"count":1,"realm":[3,3]},"elder":{"count":3,"realm":[3,3]},"core_disciple":{"count":4,"realm":[1,2]},"inner_disciple":{"count":4,"realm":[2,3]}},"hoi":{"leader":{"count":1,"realm":[1,2]},"elder":{"count":2,"realm":[0,1]},"inner_disciple":{"count":3,"realm":[0,1]}},"hoang_toc":{"guardian":{"count":1,"realm":[3,4]},"leader":{"count":1,"realm":[0,1]},"vice_leader":{"count":1,"realm":[0,1]},"elder":{"count":3,"realm":[2,3]},"core_disciple":{"count":4,"realm":[0,2]},"inner_disciple":{"count":4,"realm":[1,2]}},"toc":{"guardian":{"count":1,"realm":[4,4]},"leader":{"count":1,"realm":[4,5]},"vice_leader":{"count":1,"realm":[3,4]},"elder":{"count":3,"realm":[3,3]},"core_disciple":{"count":3,"realm":[2,3]},"inner_disciple":{"count":4,"realm":[1,2]}}}` | Số chức vị và khoảng cảnh giới theo chức vị (§3); 0 Phàm Nhân … 5 Hóa Thần. Thiếu bậc = không có chức vị. `stage`: tiểu cảnh giới cố định (0 sơ kỳ … 3 Đại viên mãn, gdd 14 §21.1). Bậc có `stage` không chia tiểu cảnh giới với bậc khác; bậc dưới nó cùng cảnh giới chỉ chia phần dưới mốc thấp nhất của nó. |
| `faction.ROYAL_HEAD_ORDER` | `["leader","vice_leader","guardian","elder","core_disciple","inner_disciple"]` | Thứ tự bậc khi tìm người đứng đầu của hoàng tộc: hoàng đế trước, quốc sư sau (gdd 72 §2.2). |
| `faction.TERM_YEARS` | `{"ancestor":[300,600],"guardian":[200,500],"leader":[150,300],"vice_leader":[100,250],"elder":[100,300],"core_disciple":[30,80],"inner_disciple":[20,50]}` | Nhiệm kỳ (năm) theo chức vị (§5). |
| `faction.CLAN_TERM_YEARS` | `{"leader":[100,200],"elder":[100,250],"core_disciple":[30,60]}` | Nhiệm kỳ riêng của gia tộc (§15); bậc nào không ghi thì theo `TERM_YEARS`. |
| `faction.TRIBE_TERM_YEARS` | `{"leader":[400,800],"guardian":[400,800]}` | Nhiệm kỳ riêng của tộc yêu (gdd 82 §2.3): yêu vương và Hộ tộc ngồi tới chết hoặc thua tranh ngôi (thọ yêu dài hơn mọi nhiệm kỳ khác); bậc dưới theo `CLAN_TERM_YEARS`. |
| `faction.ROYAL_TERM_YEARS` | `{"leader":[30,40],"guardian":[100,250]}` |  |
| `faction.FACTION_EPOCH` | `0` | Mốc năm người đầu chuỗi chức vị bắt đầu (trước năm khởi đầu kiếp), §5. |
| `faction.SCALE_TABLE` | `{"mon_phai":{"elder":[2,4],"coreDisciple":[1,3],"inner":[10,30],"outer":[50,150]},"tong_mon":{"elder":[5,10],"coreDisciple":[3,6],"inner":[50,150],"outer":[300,800]},"dai_tong_mon":{"elder":[15,30],"coreDisciple":[8,15],"inner":[300,800],"outer":[2000,5000]}}` | Quy mô theo tầng (§4): khoảng [min, max] mỗi bậc. |
| `faction.MENIAL_RATIO` | `0.5` | Tạp dịch = ngoại môn × hệ số này. |
| `faction.SCALE_FACTOR_BY_TRAIT` | `{"hieu_chien":1.2,"be_quan_toa_mon":0.7}` | Hệ số quy mô theo `tinh_cach` của tông (§4); không ghi = ×1. |
| `faction.MEMBER_PC_WEIGHTS` | `{"disciple":[["pham",0.45],["kha",0.45],["thien_tai",0.09],["thien_kieu",0.01]],"senior":[["pham",0.5],["kha",0.5],["thien_tai",0]]}` | Phẩm chất người sinh của tông theo chức vị (gdd 43 §4): phàm / khá / thiên tài / thiên kiêu. Đệ tử = nội môn, đại đệ tử; trưởng lão sinh mới chỉ phàm / khá. Thiên kiêu chiếm 1% đệ tử; tăng trọng số tư chất cao khiến bảng nhân sự mạnh hơn. |
| `faction.TOP_SEAT_WAIT_YEARS` | `10` | Lão tổ / tông chủ trống chức vị: chờ người dưới đủ cảnh giới tối đa chừng này năm, quá thì sinh người mới (§7). |
| `faction.ALLIANCE_AFTER` | `1` | Số tông cùng phe (mọi tầng) đã bị người chơi diệt (trong `ALLIANCE_MEMORY_YEARS` năm gần nhất) để các tông còn lại chắc chắn liên thủ trấn áp. |
| `faction.ALLIANCE_EARLY_CHANCE` | `0.25` | Chưa tới `ALLIANCE_AFTER`: xác suất liên minh vẫn ra tay, chỉ một tông viện. Rút cố định theo (tông bị công, số tông đã mất) nên vào ra không rút lại. |
| `faction.ALLIANCE_ESCALATE_AFTER` | `3` | Số tông cùng phe (mọi tầng) đã bị diệt (trong `ALLIANCE_MEMORY_YEARS` năm) để liên minh kéo thêm tông viện của TẦNG TRÊN (chỉ lên một tầng). |
| `faction.ALLIANCE_MAX_HELPERS` | `2` | Số tông viện tối đa trong một trận công sơn (gần nhất trước, ưu tiên cùng nước). |
| `faction.ALLIANCE_MEMORY_YEARS` | `100` | Liên minh nhớ vụ diệt tông chừng ấy năm; quá thì vụ cũ không tính nữa. Cũng là hạn phản đồ chính đạo bị chặn cửa (`run.blocTraitor`). |
| `faction.TRAITOR_REPUTATION` | `-20` | Phe chính diệt tông chính (tự tàn sát đồng đạo, gdd 14 §21.8): danh vọng với mỗi đại tông chính đạo còn đứng. |
| `faction.RIVAL_BLOC_REPUTATION` | `5` | Diệt tông khác phe: danh vọng với mỗi đại tông cùng phe người chơi còn đứng. |
| `faction.DISPATCH_RANKS` | `["inner_disciple","core_disciple","elder"]` | Chức vị được cử đi truy sát, xét từ thấp lên (nội môn / hộ vệ → đại đệ tử / thiếu gia → trưởng lão). Phó tông chủ trở lên không bao giờ đi. |
| `faction.DISPATCH_RETRY_YEARS` | `[1,3]` | Người truy sát chết hoặc tụt quá ngưỡng thì chờ chừng này năm (U[min, max]) rồi cử người kế. |
| `faction.DISPATCH_SEAT_VACANT_YEARS` | `[10,20]` | Người được cử bị người chơi giết thì chức vị trống chừng này năm (U[min, max]) rồi mới lấp. |
| `faction.RANK_TITLE` | `{"ancestor":["Lão tổ","Lão tổ"],"guardian":["Thái Thượng Trưởng Lão","Thái Thượng Trưởng Lão"],"leader":["Tông chủ","Giáo chủ"],"vice_leader":["Phó tông chủ","Phó giáo chủ"],"elder":["Trưởng lão","Trưởng lão"],"core_disciple":["Đại đệ tử","Thánh tử"],"inner_disciple":["Đệ tử nội môn","Đệ tử"]}` | Tên gọi bậc (§3): [chính / trung lập, ma]. |
| `faction.GUILD_RANK_TITLE` | `{"tieu_cuc":{"leader":"Tổng tiêu đầu","elder":"Tiêu đầu","inner_disciple":"Tiêu sư"},"thuong_hoi":{"leader":"Chưởng quỹ","elder":"Quản sự","inner_disciple":"Hỏa kế"},"bang":{"leader":"Bang chủ","elder":"Đường chủ","inner_disciple":"Bang chúng"},"vo_quan":{"leader":"Quán chủ","elder":"Giáo đầu","inner_disciple":"Môn sinh"}}` | Tên gọi bậc theo loại hội (gdd 71 §2.2): đứng đầu / quản / người dưới. |
| `faction.CLAN_RANK_TITLE` | `{"ancestor":"Lão tổ","leader":"Gia chủ","elder":"Trưởng lão","core_disciple":"Thiếu gia","inner_disciple":"Hộ vệ"}` | Tên gọi bậc ở gia tộc (§15): thiếu gia ↔ tiểu thư theo giới tính (`CLAN_CORE_FEMALE_TITLE`); hộ vệ cũng gọi khách khanh nhưng code chỉ dùng "Hộ vệ". |
| `faction.ROYAL_RANK_TITLE` | `{"leader":"Hoàng đế","vice_leader":"Thái tử","core_disciple":"Hoàng tử","guardian":"Quốc sư","elder":"Cung phụng","inner_disciple":"Cấm vệ"}` | Tên gọi bậc ở hoàng tộc (gdd 72 §2.2): hoàng tử ↔ công chúa theo giới tính (`ROYAL_CORE_FEMALE_TITLE`). |
| `faction.TRIBE_RANK_TITLE` | `{"leader":"Yêu vương","guardian":"Hộ tộc","vice_leader":"Thiếu chủ","elder":"Trưởng lão","core_disciple":"Yêu tướng","inner_disciple":"Tuần vệ"}` | Tên gọi bậc ở tộc yêu (gdd 82 §2.3); `leader` thay bằng `ten_vuong` của tộc (Lang Vương…) khi có. |
| `faction.MASTER_TERM_YEARS` | `2` | Kỳ nhận đồ đệ (năm): kỳ `k = floor(năm / MASTER_TERM_YEARS)`, mỗi kỳ tông cử `SO_SU_PHU` trưởng lão nhận đồ đệ (§14.2). |
| `faction.SECT_NEWS_MAX` | `8` | Số tin mới nhất giữ ở `run.sectNews` (§14.4). |
| `faction.SEAT_PICK_YEARS` | `10` | Biến `from: the_luc_nguoi`: cùng một sự kiện ở cùng tông thì chừng này năm liền rút cùng một người (§14.1). |
| `faction.ANCESTOR_MIN_STAGE` | `3` | Tiểu cảnh giới thấp nhất của Lão tổ đại tông người ảo (3 = Đại viên mãn): trùm cuối cho người chơi Hóa Thần cuối game. Lão tổ có tên ghi ở YAML. |
## factionLife

| Khóa | Giá trị | Ghi chú |
|---|---|---|
| `factionLife.FACTION_TICK_YEARS` | `10` | Một nhịp thế lực là chừng này năm. |
| `factionLife.FACTION_CATCHUP_MAX` | `30` | Bế quan dài thì chạy bù từng nhịp, trần chừng này nhịp (gdd 70 §3.1). |
| `factionLife.PROSPERITY_LEVEL_MAX` | `[15,35,64,84]` | Cận trên của nấc 1–4 (nấc 5 là phần còn lại): Suy vi ≤ 15, Yếu ≤ 35, Bình ổn ≤ 64, Hưng ≤ 84, Thịnh. |
| `factionLife.PROSPERITY_START` | `[35,65]` | Hưng thịnh đầu kiếp rút trong khoảng này; đại tông rút `PROSPERITY_START_GREAT`. |
| `factionLife.PROSPERITY_START_GREAT` | `[60,80]` |  |
| `factionLife.PROSPERITY_NEW` | `40` | Thế lực mới lập bắt đầu ở mức này; dư đảng phục dựng bắt đầu ở `PROSPERITY_REVIVAL`. |
| `factionLife.PROSPERITY_REVIVAL` | `30` |  |
| `factionLife.PROSPERITY_SCALE_FACTOR` | `[0.6,0.8,1,1.15,1.3]` | Hệ số quy mô tông theo nấc 1–5 (`sectScale`, §2.3). |
| `factionLife.HEAD_CHANGE_DELTA` | `-8` | Đổi người đứng đầu (tọa hóa, bị giết, bỏ đi). |
| `factionLife.HEAD_ABOVE_DELTA` | `3` | Người đứng đầu cao hơn khoảng cảnh giới của ghế đầu, đủ khoảng, thấp hơn mức sàn của tầng, ghế đầu trống. |
| `factionLife.HEAD_BELOW_DELTA` | `-4` |  |
| `factionLife.HEAD_VACANT_DELTA` | `-6` |  |
| `factionLife.DRIFT_MAX` | `6` | Trôi ngẫu nhiên mỗi nhịp: ±(0…DRIFT_MAX). |
| `factionLife.PULL_TO_MID` | `0.04` | Kéo về mức giữa: + (PULL_TARGET − p) × PULL. Gdd 70 ghi 50; đặt cao hơn một chút bù cho các lần đổi chủ (−8) luôn kéo p xuống (số do đo, gdd 70 §9). |
| `factionLife.PULL_TARGET` | `57` |  |
| `factionLife.VASSAL_BONUS` | `0.5` | Mỗi chư hầu đóng góp cho chủ `VASSAL_BONUS`, tối đa `VASSAL_BONUS_CAP`. |
| `factionLife.VASSAL_BONUS_CAP` | `1.5` |  |
| `factionLife.GREAT_SECT_FACTOR` | `0.5` | Mọi cộng trừ trong nhịp của đại tông nhân hệ số này (§3.3); việc người chơi làm thì không giảm. |
| `factionLife.KILL_ANCESTOR_DELTA` | `-15` | Người chơi giết lão tổ / người đứng đầu / trưởng lão thì đẩy p ngay (§3.1). |
| `factionLife.KILL_LEADER_DELTA` | `-10` |  |
| `factionLife.KILL_ELDER_DELTA` | `-3` |  |
| `factionLife.TIER_UP_P` | `80` |  |
| `factionLife.TIER_UP_P_GREAT` | `90` | Ngưỡng p riêng cho tông môn lên đại tông (cao hơn: đại tông đổi người cả thế giới chừng 500 năm một lần). |
| `factionLife.TIER_DOWN_P` | `15` |  |
| `factionLife.TIER_HOLD_YEARS` | `30` | Đứng ở vùng bao lâu thì đổi tầng (năm). Đại tông chậm gấp đôi. |
| `factionLife.TIER_HOLD_YEARS_GREAT` | `60` |  |
| `factionLife.TIER_UP_RESET_P` | `55` | Sau khi lên / xuống tầng, p đặt ở mức này. |
| `factionLife.TIER_DOWN_RESET_P` | `45` |  |
| `factionLife.HEAD_LOW_BEATS` | `2` | Người đứng đầu thấp hơn mức sàn của tầng liền chừng này nhịp thì xuống tầng. |
| `factionLife.TIER_HEAD_FLOOR` | `{"mon_phai":3,"tong_mon":4,"dai_tong_mon":5,"hao_toc":1,"tieu_gia_toc":2,"gia_toc":3,"the_gia":4,"hoi":1,"hoang_toc":0,"toc":4}` | Cảnh giới tối thiểu của người đứng đầu để đứng ở tầng (mức sàn); lên tầng cần mức sàn của tầng trên. Thiếu tầng = không xét. |
| `factionLife.TIER_UP_FILL_YEARS` | `[5,25]` | Ghế của tầng trên mới có thì trống chừng này năm (U[min, max]) rồi lấp dần (§3.2). |
| `factionLife.STORY_CHANCE` | `0.08` | Mỗi nhịp mỗi thế lực khởi một chuyện với xác suất này (khi chưa có chuyện đang diễn ra). |
| `factionLife.STORY_REPEAT_YEARS` | `50` | Cùng loại chuyện không khởi lại ở cùng thế lực trong chừng này năm. |
| `factionLife.STORY_SUCCESSION_CHANCE` | `0.4` | Đổi chủ thì khởi `tranh_vi` với xác suất này. |
| `factionLife.TRAIT_STORY_FACTOR` | `2` | Nét hợp loại chuyện: trọng số nhân thế này. |
| `factionLife.TRAIT_TWO_CHANCE` | `0.5` | Số nét mỗi thế lực: rút 1 hoặc 2 (xác suất 2 nét). |
| `factionLife.DEFAULT_TRAITS` | `{"dan":["bao_vat"],"khi":["bao_vat"],"vo":["thon_tinh","bao_thu"],"buon":["lien_hon","cau_vien"],"tran":["be_quan","cau_vien"],"thu":["bao_vat","thien_tai"],"ho":["phan_gia","tranh_vi"],"don":["tho_tan","thien_tai"],"am":["lien_hon","tranh_vi"],"le":["ket_minh"],"tham":["thon_tinh","chu_hau_phan"],"bi":["phan_do","mat_truyen_thua"]}` | Bảng nét mặc định (khi YAML `the_luc.net.*` chưa có): khóa → các loại chuyện hay gặp hơn (§7.2). |
| `factionLife.ANNEX_GAP` | `25` | `thon_tinh` khởi khi chênh p ≥ mức này. |
| `factionLife.WEAK_LEVEL` | `2` | Thế lực nhà ở nấc ≤ mức này thì `phan_gia` / `cau_vien` / `chu_hau_phan` được xét. |
| `factionLife.LIFESPAN_LOW_YEARS` | `30` | Người đứng đầu còn ít hơn chừng này năm thọ thì xét `tho_tan`. |
| `factionLife.PAIR_RADIUS` | `160` | Ghép đôi hai thế lực ("gần nhau"): bán kính tối đa (đơn vị bản đồ). |
| `factionLife.STORY_BASE` | `{"tranh_vi":{"khoi":"doi_chu","nam":[3,8],"w":1},"be_quan":{"khoi":"tran_canh","nam":[5,15],"w":1},"tho_tan":{"khoi":"tho_gan_het","nam":[5,10],"w":1},"thien_tai":{"khoi":"dinh_ky","nam":[3,6],"w":1.5,"nac":[3,4]},"phan_do":{"khoi":"dinh_ky","nam":[2,5],"w":0.5},"noi_gian":{"khoi":"co_thu","nam":[2,4],"w":1},"phan_gia":{"khoi":"nha_yeu","nam":[2,5],"w":0.3},"mat_truyen_thua":{"khoi":"dinh_ky","nam":[3,8],"w":0.5,"nac":[1,3]},"bao_vat":{"khoi":"net","nam":[2,4],"w":1,"net":["dan","khi","thu"]},"thon_tinh":{"khoi":"co_thu","nam":[3,10],"w":1,"pair":true},"bao_thu":{"khoi":"co_oan","nam":[2,6],"w":1,"pair":true},"lien_hon":{"khoi":"trung_lap_gan","nam":[1,3],"w":1,"pair":true},"ket_minh":{"khoi":"chung_thu","nam":[1,3],"w":1,"pair":true},"chu_hau_phan":{"khoi":"chu_yeu","nam":[2,5],"w":1,"pair":true},"cau_vien":{"khoi":"nha_yeu_co_thu","nam":[1,3],"w":1,"pair":true},"lap_moi":{"khoi":"he_thong","nam":[1,2],"w":0,"system":true},"phuc_dung":{"khoi":"he_thong","nam":[1,3],"w":0,"system":true},"ta_phai_lo":{"khoi":"he_thong","nam":[2,5],"w":0,"system":true},"tranh_loi":{"khoi":"cung_thanh","nam":[2,5],"w":3,"pair":true},"bao_ke":{"khoi":"co_bang","nam":[1,4],"w":3,"pair":true},"gui_con":{"khoi":"tong_gan","nam":[1,3],"w":3},"thuong_chien":{"khoi":"thuong_chien","nam":[2,4],"w":3,"pair":true},"tranh_ngoi":{"khoi":"noi_ngoi","nam":[3,8],"w":0,"system":true},"muu_phan":{"khoi":"am_muu","nam":[2,6],"w":0,"system":true},"cau_truong_sinh":{"khoi":"vua_gia","nam":[3,6],"w":0,"system":true},"phong_ho_quoc":{"khoi":"mat_ho_quoc","nam":[1,3],"w":0,"system":true},"lenh_san":{"khoi":"he_thong","nam":[2,5],"w":0,"system":true},"vay_son":{"khoi":"he_thong","nam":[1,3],"w":0,"system":true},"chien_tranh":{"khoi":"he_thong","nam":[5,15],"w":0,"system":true}}` |  |
| `factionLife.ROYAL_ONLY_STORIES` | `["tranh_ngoi","muu_phan","cau_truong_sinh","phong_ho_quoc"]` | Loại chuyện chỉ hoàng tộc có (gdd 72 §7). Nhà / tông / hội không rút. |
| `factionLife.TRIBE_STORIES` | `["tranh_vi","be_quan","tho_tan","thien_tai","noi_gian","bao_vat","bao_thu","ket_minh","chu_hau_phan","cau_vien","lenh_san","thon_tinh"]` | Chuyện tộc yêu nhận được (gdd 82 §2.6): các chuyện chung của gdd 70 §7.3 trừ những chuyện thuộc nhà / tông (phản đồ, phân gia, mất truyền thừa, liên hôn, thôn tính…). `lenh_san` do `tribe.ts` khởi. |
| `factionLife.ROYAL_SHARED_STORIES` | `["lien_hon","thien_tai","noi_gian"]` | Chuyện chung hoàng tộc nhận được ngoài bốn loại riêng (gdd 72 §2.4). |
| `factionLife.OUTCOME_SUCCESSION_LOSS` | `[5,15]` | Kết cục mặc định (khi người chơi đứng ngoài, và YAML chưa có `khi_het_han`): các độ đổi hưng thịnh. |
| `factionLife.SPLIT_CHANCE` | `0.018` | Người thua tranh vị tách ra: xác suất (§6.2 đường `split`). |
| `factionLife.PHAN_GIA_SPLIT_CHANCE` | `0.4` | Phân gia: chi thứ thật sự tách ra lập nhà mới (còn lại chỉ mất hưng thịnh). |
| `factionLife.OUTCOME_RETREAT_WIN` | `0.5` |  |
| `factionLife.OUTCOME_RETREAT_GAIN` | `15` |  |
| `factionLife.OUTCOME_RETREAT_FAIL` | `-10` |  |
| `factionLife.OUTCOME_RETREAT_DIE` | `0.3333333333333333` |  |
| `factionLife.OUTCOME_GENIUS_GAIN` | `5` |  |
| `factionLife.OUTCOME_GENIUS_HARM_CHANCE` | `0.3` |  |
| `factionLife.OUTCOME_GENIUS_HARM` | `-5` |  |
| `factionLife.OUTCOME_BETRAY` | `-8` |  |
| `factionLife.TRAITOR_LEAVE_CHANCE` | `0.05` | Phản đồ cuốn bí truyền: xác suất kẻ phản thật sự bỏ đi thành tán tu / phản môn (đường `founded`); còn lại chỉ mất bí truyền. |
| `factionLife.OUTCOME_SPY_SELF` | `-6` |  |
| `factionLife.OUTCOME_SPY_RIVAL` | `3` |  |
| `factionLife.OUTCOME_SPLIT_CLAN` | `-10` |  |
| `factionLife.OUTCOME_LOST_HERITAGE` | `-8` |  |
| `factionLife.OUTCOME_TREASURE` | `8` |  |
| `factionLife.OUTCOME_TREASURE_COVET_CHANCE` | `0.3` |  |
| `factionLife.OUTCOME_ANNEX_WEAK` | `-25` |  |
| `factionLife.OUTCOME_ANNEX_STRONG` | `10` |  |
| `factionLife.OUTCOME_GREAT_SPARED` | `-25` | Lựa chọn / chuyện đòi diệt một đại tông: đại tông không diệt được bằng chuyện, chỉ bị đẩy hưng thịnh xuống chừng này (gdd 70 §4). |
| `factionLife.ANNEX_RESCUE_CHANCE` | `0.5` |  |
| `factionLife.OUTCOME_REVENGE_WIN_CHANCE` | `0.5` |  |
| `factionLife.OUTCOME_REVENGE_LOSS` | `-12` |  |
| `factionLife.OUTCOME_MARRIAGE` | `5` |  |
| `factionLife.OUTCOME_VASSAL_REBEL_ENEMY_CHANCE` | `0.5` |  |
| `factionLife.GRUDGE_YEARS` | `20` | Hận (người nhà bị giết) còn tính cho `bao_thu` chừng này năm. |
| `factionLife.SPLIT_ORIGIN_LOSS` | `-10` | Gốc nhà tách ra / bị tách: p đổi (§6.2 `split`). |
| `factionLife.CONQUEST_GAIN` | `10` | Bên thắng chiếm chỗ: tông không chi phái được thì cộng (§6.3). |
| `factionLife.EVIL_REVEAL_MIN_YEARS` | `20` | Tà phái ẩn lộ: tà phái tồn tại ≥ chừng này năm, mỗi nhịp xác suất lộ (§7.3). |
| `factionLife.EVIL_REVEAL_CHANCE` | `0.2` |  |
| `factionLife.EVIL_MA_KHI_PER_TICK` | `0.2` | Tà phái ẩn mỗi nhịp đẩy `ma_khi` thế giới thêm. |
| `factionLife.REL_VASSAL_CLAN_UNDER_CLAN` | `0.6` |  |
| `factionLife.REL_VASSAL_CLAN_UNDER_SECT` | `0.4` |  |
| `factionLife.REL_ENEMY_SAME_TOWN` | `0.3` |  |
| `factionLife.REL_ALLY_SAME_SCHOOL` | `0.2` |  |
| `factionLife.REL_ENEMY_OTHER_BLOC` | `0.25` |  |
| `factionLife.REL_NEAR_SECT` | `220` | "Gần nhau" của hai tông (đơn vị bản đồ). |
| `factionLife.REL_SECT_LORD_RADIUS` | `260` | Chư hầu chỉ tính khi tông gần hơn mức này. |
| `factionLife.FOUND_PER_TICK_MAX` | `2` | Mỗi nhịp tối đa chừng này thế lực mới trên toàn thế giới (không tính phục dựng). |
| `factionLife.FOUND_CHANCE_GOLD_CORE` | `0.024` | Tỉ lệ mỗi nhịp mỗi NPC thật (Kết Đan, Nguyên Anh trở lên) của đường `founded`. |
| `factionLife.FOUND_CHANCE_NASCENT` | `0.06` |  |
| `factionLife.OFFSHOOT_CHANCE` | `0.006` | Chi phái xuất sư: xác suất mỗi tông (nấc Hưng / Thịnh), tối đa chừng này chi phái còn sống mỗi tông. |
| `factionLife.OFFSHOOT_MAX` | `2` |  |
| `factionLife.EVIL_FOUND_CHANCE` | `0.036` | Tà tu lập tà phái ẩn: xác suất mỗi nhịp (Kết Đan trở lên). |
| `factionLife.REVIVAL_MIN_YEARS` | `30` | Dư đảng phục dựng: sau chừng này năm từ lúc diệt, mỗi nhịp xác suất dựng lại. |
| `factionLife.REVIVAL_CHANCE` | `0.25` |  |
| `factionLife.TOWN_CLAN_CAPACITY` | `{"thon":1,"tran":3,"thanh":4,"kinh_do":8}` | Số nhà tối đa ở một thành trấn theo cỡ (thôn / trấn / thành / kinh đô; đếm gốc + sinh thêm còn sống). |
| `factionLife.TOWN_GUILD_CAPACITY` | `{"thon":0,"tran":1,"thanh":2,"kinh_do":3}` | Số hội tối đa ở một thành trấn theo cỡ (không tính vào `TOWN_CLAN_CAPACITY`, gdd 71 §2.3). |
| `factionLife.TOWN_FACTION_PLAN` | `{"thon":{"hao_toc":0.5},"tran":{"tieu_gia_toc":[1,2],"hao_toc":0.4,"hoi":0.4},"thanh":{"gia_toc":[1,1],"tieu_gia_toc":[1,2],"hao_toc":0.3,"hoi":[1,2]},"kinh_do":{"gia_toc":[2,2],"tieu_gia_toc":[2,3],"hoi":[2,3]}}` | Số nhà sinh theo cỡ nơi (gdd 71 §2.3): đếm cả nhà gốc trên bản đồ (nhà gốc chiếm chỗ trước, sinh thêm cho đủ). Thế gia ở kinh đô riêng (`GREAT_CLAN_PER_CAPITAL`). |
| `factionLife.GREAT_CLAN_PER_CAPITAL` | `[1,2]` | Thế gia mỗi kinh đô [min, max], và số chi nhánh mỗi thế gia (tiểu gia tộc cùng họ ở thành gần, chư hầu của thế gia). |
| `factionLife.GREAT_CLAN_BRANCHES` | `[1,2]` |  |
| `factionLife.GUILD_KIND_WEIGHTS` | `{"thon":[1,1,1,1],"tran":[1,0,2,3],"thanh":[3,3,2,2],"kinh_do":[3,3,2,2]}` | Trọng số loại hội theo cỡ nơi: [tiêu cục, thương hội, bang, võ quán]. |
| `factionLife.GUILD_MARKET_FACTOR` | `2` | Gần phường thị thương hội nhân hệ số này; trấn biên giới tiêu cục nhân hệ số này. |
| `factionLife.GUILD_BORDER_FACTOR` | `2` |  |
| `factionLife.GUILD_RESPAWN_YEARS` | `30` | Hội trống chỗ từ chừng này năm thì mỗi nhịp thế giới xác suất `GUILD_RESPAWN_CHANCE` lập hội mới (gdd 71 §2.4). |
| `factionLife.GUILD_RESPAWN_CHANCE` | `0.3` |  |
| `factionLife.LAZY_BEAT_REACH` | `3` | Nhà nhỏ / hội ngoài chừng này tầm đi lại của người chơi (hoặc ngoài nước) chạy nhịp 20 năm một lần (gdd 71 §11). |
| `factionLife.FACTION_ANNALS_MAX` | `8` | Gia sử / Môn sử giữ tối đa chừng này mốc, bỏ cũ nhất (gdd 71 §3.5). |
| `factionLife.FACTION_FOUNDED_AGO` | `{"hao_toc":[200,400],"tieu_gia_toc":[200,500],"gia_toc":[300,650],"the_gia":[400,800],"hoi":[100,300],"hoang_toc":[60,250],"toc":[300,900]}` | Năm lập nhà tính từ seed khi chưa có mốc nào: rút trước năm đầu kiếp chừng này năm theo tầng (gdd 71 §3.5). |
| `factionLife.GEN_PROSPERITY_START` | `[35,65]` | Hưng thịnh đầu của nhà / hội sinh theo seed lúc thức (gdd 71 §2.3). |
| `factionLife.MANOR_GROUND_BONUS` | `{"hoi":{"hp":1,"power":1},"hao_toc":{"hp":1,"power":1},"tieu_gia_toc":{"hp":1.05,"power":1.05},"gia_toc":{"hp":1.1,"power":1.05},"the_gia":{"hp":1.2,"power":1.1},"hoang_toc":{"hp":1.2,"power":1.1},"toc":{"hp":1.2,"power":1.1}}` | Địa lợi của phủ (nhẹ hơn sơn môn): hệ số HP / sức đánh theo tầng. |
| `factionLife.MANOR_WAVES` | `{"hoi":1,"hao_toc":1,"tieu_gia_toc":2,"gia_toc":3,"the_gia":3,"hoang_toc":3,"toc":3}` | Số đợt theo tầng (gdd 71 §7.1). |
| `factionLife.MANOR_WAVE_P` | `-5` | Mỗi đợt thắng nhà mất chừng này hưng thịnh; đợt cuối thắng (cướp kho) mất `MANOR_SACK_P` (cộng dồn). |
| `factionLife.MANOR_SACK_P` | `-30` |  |
| `factionLife.MANOR_WAVE_BAC` | `{"hoi":1,"hao_toc":1,"tieu_gia_toc":2,"gia_toc":3,"the_gia":3,"hoang_toc":4,"toc":3}` | Linh thạch (bậc theo tầng nhà) mỗi đợt thắng, và khi cướp kho. |
| `factionLife.MANOR_SACK_BAC` | `{"hoi":3,"hao_toc":3,"tieu_gia_toc":5,"gia_toc":8,"the_gia":12,"hoang_toc":15,"toc":12}` |  |
| `factionLife.MANOR_SACK_ITEMS` | `[1,3]` | Số món rút thêm từ bảng `kho_phu.<tầng>` khi cướp kho: [min, max]. |
| `factionLife.MANOR_HELPER_CHANCE` | `0.5` | Viện binh ở đợt cuối: mỗi đồng minh / chủ / thông gia cùng nước trong `MANOR_HELPER_RANGE` đơn vị bản đồ (≈ 2 tầm đi lại) có xác suất cử một người; tối đa. |
| `factionLife.MANOR_HELPER_MAX` | `2` |  |
| `factionLife.MANOR_HELPER_RANGE` | `160` |  |
| `factionLife.MANOR_SIEGE_LOCK_YEARS` | `10` | Thua hay rút thì phủ khóa chừng này năm (gdd 71 §7.1). |
| `factionLife.MANOR_EVENT_CHANCE` | `0.35` | Sự kiện thường có `phu_de` rút khi vào phủ với xác suất này, mỗi nhà tối đa một lần mỗi năm (gdd 71 §8). |
| `factionLife.SECT_NEAR_RANGE` | `220` | Chuyện nhà gửi con vào tông: tông cùng nước trong chừng này đơn vị bản đồ (≈ 3 tầm đi lại, gdd 71 §9). |
| `factionLife.OUTCOME_TRANH_LOI_STRONG_CHANCE` | `0.6` |  |
| `factionLife.OUTCOME_TRANH_LOI_WIN` | `6` |  |
| `factionLife.OUTCOME_TRANH_LOI_LOSS` | `-6` |  |
| `factionLife.TRANH_LOI_NEUTRAL_ENEMY_CHANCE` | `0.5` |  |
| `factionLife.OUTCOME_BAO_KE_VASSAL_CHANCE` | `0.5` |  |
| `factionLife.OUTCOME_BAO_KE_LOSS` | `-8` |  |
| `factionLife.BAO_KE_GAP` | `20` | `bao_ke` khởi khi kẻ đòi hơn bên kia chừng này hưng thịnh. |
| `factionLife.OUTCOME_GUI_CON_GAIN` | `4` |  |
| `factionLife.OUTCOME_GUI_CON_ALLY_CHANCE` | `0.3` |  |
| `factionLife.OUTCOME_THUONG_CHIEN_WIN` | `8` |  |
| `factionLife.OUTCOME_THUONG_CHIEN_LOSS` | `-8` |  |
| `factionLife.THUONG_CHIEN_RELIEF_CHANCE` | `0.3` |  |
| `factionLife.FOUND_SEARCH_RADIUS` | `200` | Bán kính tìm chỗ lập thế lực quanh quê người lập (đơn vị bản đồ). |
| `factionLife.PROTECTOR_P_HIGH` | `2` | Hộ quốc: hoàng tộc cộng / trừ hưng thịnh mỗi nhịp theo nấc tông hộ quốc (nấc 4–5 / nấc 1–2 / không có hộ quốc). |
| `factionLife.PROTECTOR_P_LOW` | `-2` |  |
| `factionLife.PROTECTOR_P_NONE` | `-4` |  |
| `factionLife.ROYAL_NO_HEIR_P` | `-2` | Không có thái tử sau nhịp: hoàng tộc −2. |
| `factionLife.ROYAL_USURP_LOW` | `15` | Hoàng tộc `p ≤ ROYAL_USURP_LOW` liền `ROYAL_USURP_YEARS` năm thì chắc chắn khởi `muu_phan` soán ngôi (không bị diệt vì p, gdd 72 §2.4). |
| `factionLife.ROYAL_USURP_YEARS` | `30` |  |
| `factionLife.SUCCESSION_CHANCE` | `0.4` | Lập thái tử: ghế trống, có ≥ 2 hoàng tử thì xác suất khởi `tranh_ngoi` thay vì lập thẳng; vua còn < `ROYAL_OLD_KING_YEARS` năm thọ thì mỗi nhịp xác suất tranh ngôi. |
| `factionLife.SUCCESSION_OLD_CHANCE` | `0.25` |  |
| `factionLife.ROYAL_OLD_KING_YEARS` | `10` |  |
| `factionLife.USURP_CHANCE_PRECEPTOR` | `0.06` | Mưu phản: quốc sư (nét tham, hộ quốc yếu, vua phàm) / thế gia hơn hoàng tộc ≥ `USURP_LEVEL_GAP` nấc, mỗi nhịp. |
| `factionLife.USURP_CHANCE_HOUSE` | `0.04` |  |
| `factionLife.USURP_LEVEL_GAP` | `2` |  |
| `factionLife.LONGEVITY_PLEA_YEARS` | `15` | Cầu trường sinh: vua còn < `LONGEVITY_PLEA_YEARS` năm thọ, mỗi nhịp xác suất `LONGEVITY_PLEA_CHANCE`. |
| `factionLife.LONGEVITY_PLEA_CHANCE` | `0.2` |  |
| `factionLife.ROYAL_STORY_REPEAT_YEARS` | `{"tranh_ngoi":15}` | Chống lặp riêng của `tranh_ngoi` (năm), thay `STORY_REPEAT_YEARS`. |
| `factionLife.ROYAL_HEIR_VACANT_YEARS` | `11` | Ghế thái tử trống chừng này năm rồi mới lập (gdd 72 §3.1 "nhịp kế": hơn một nhịp thế lực). |
| `factionLife.TRANH_NGOI_W_HEIR` | `2` | Tranh ngôi: trọng số thái tử, có quốc sư đứng sau, nhà đứng sau nấc Hưng / Thịnh; người thua chết với xác suất; hoàng tộc −; nhà thua −. |
| `factionLife.TRANH_NGOI_W_PRECEPTOR` | `2` |  |
| `factionLife.TRANH_NGOI_W_BACKER` | `1.5` |  |
| `factionLife.TRANH_NGOI_LOSER_DIE` | `0.5` |  |
| `factionLife.TRANH_NGOI_ROYAL_LOSS` | `-8` |  |
| `factionLife.TRANH_NGOI_BACKER_LOSS` | `-15` |  |
| `factionLife.TRANH_NGOI_PRECEPTOR_HEIR_CHANCE` | `0.5` |  |
| `factionLife.MUU_PHAN_CHANCE_PRECEPTOR` | `0.4` | Mưu phản: xác suất thành (quốc sư; ×`MUU_PHAN_WEAK_FACTOR` nếu hoàng tộc ≤ Yếu) / (thế gia); nhà đồng mưu bại −; thế gia bại bị tông hộ quốc diệt. |
| `factionLife.MUU_PHAN_CHANCE_HOUSE` | `0.5` |  |
| `factionLife.MUU_PHAN_WEAK_FACTOR` | `1.5` |  |
| `factionLife.MUU_PHAN_BACKER_LOSS` | `-25` |  |
| `factionLife.MUU_PHAN_DESTROY_CHANCE` | `0.5` |  |
| `factionLife.LONGEVITY_REAL_CHANCE` | `0.3` | Cầu trường sinh: tu sĩ dâng đan thật / đan độc; vua thêm thọ (năm); hoàng tộc +. |
| `factionLife.LONGEVITY_POISON_CHANCE` | `0.2` |  |
| `factionLife.LONGEVITY_EXTRA_YEARS` | `[5,10]` |  |
| `factionLife.LONGEVITY_ROYAL_GAIN` | `3` |  |
| `factionLife.PROTECTOR_PICK_GAIN` | `5` | Phong hộ quốc: tông được phong +; tông của người chơi được tiến cử +. |
| `factionLife.PROTECTOR_NOMINATE_GAIN` | `10` |  |
| `factionLife.ROYAL_RESTORE_CHANCE` | `0.08` | Phục quốc: mỗi nhịp, nếu có dư đảng tiền triều, xác suất khởi; thắng thì đổi triều về họ cũ. |
| `factionLife.ROYAL_RESTORE_WIN` | `0.4` |  |
| `factionLife.DYNASTY_RESET_P` | `50` | Đổi triều: hoàng tộc đặt lại hưng thịnh. |
| `factionLife.ROYAL_SACK_BAC` | `15` |  |
| `factionLife.ROYAL_WANTED_YEARS` | `50` |  |
| `factionLife.ROYAL_SIEGE_LOCK_YEARS` | `20` |  |
| `factionLife.ROYAL_SACK_P` | `-30` |  |
| `factionLife.PROTECTOR_HELPER_CHANCE` | `0.7` |  |
| `factionLife.PROTECTOR_HELPER_MAX` | `2` |  |
| `factionLife.PROTECTOR_HUNT_YEARS` | `50` | Truy sát theo sức (bổ sung 2026-11-13): thù mức 3 với cờ bỏ luật lượng sức kéo dài chừng này năm. |
| `factionLife.SUPPRESS_CLAN_KILLS` | `2` | Liên minh trấn áp mở cho nhà / triều: đã thí quân (giết vua) một lần, hoặc diệt chừng này nhà tầng gia tộc trở lên trong `SUPPRESS_WINDOW_YEARS` năm. |
| `factionLife.SUPPRESS_WINDOW_YEARS` | `50` |  |
| `factionLife.TRIBE_P_FLOOR` | `5` | Hưng thịnh của tộc không xuống dưới mức này (đại tộc không bao giờ bị diệt, gdd 82 §2.4). |
| `factionLife.TRIBE_P_START` | `[50,75]` | Hưng thịnh đầu kiếp của đại tộc: rút trong khoảng này (lâu đời, vững hơn thế lực thường). |
| `factionLife.TRIBE_DECLINE_P` | `20` | Tộc ở nấc Suy vi (`p ≤ TRIBE_DECLINE_P`) liền chừng này năm thì chắc chắn khởi `tranh_vi` (đổi yêu vương) thay cho bị diệt. |
| `factionLife.TRIBE_DECLINE_YEARS` | `30` |  |
| `factionLife.TRIBE_CAMP_GONE_P` | `-2` | Mỗi bộ lạc đang tan trừ hưng thịnh của tộc chừng này mỗi nhịp (gdd 82 §2.4). |
| `factionLife.TRIBE_WAR_RANGE` | `220` | Tầm chiến tranh của tộc (đơn vị bản đồ ≈ 3 tầm đi lại): tộc chỉ đánh / kết minh với tông / nhà có sơn môn / phủ trong tầm này quanh một nơi của tộc; thay lọc cùng nước vì nơi tộc không thuộc nước nào (gdd 85 §2.1). |
| `factionLife.TRIBE_ENEMY_START_CHANCE` | `0.15` | Xác suất quan hệ đầu kiếp tộc – tông / nhà là thù (rút theo seed, gdd 82 §2.5, gdd 85 §2.5). |
| `factionLife.TRIBE_SACK_REALM` | `4` | Cướp tộc khố vương đình: món rút từ `kho_phu.toc` ở cảnh giới này (không lấy `HOUSE_JOB_REALM.toc` của việc thuê, gdd 85 §3). |
| `factionLife.TRIBE_KING_KILL_P` | `-10` | Giết yêu vương trong đánh vào vương đình: tộc mất thêm chừng này hưng thịnh (kẹp sàn, gdd 85 §3). |
| `factionLife.LENH_SAN_CHANCE` | `0.15` | Chuyện `lenh_san`: xác suất khởi mỗi nhịp khi tộc có thù; bên săn / tộc đổi hưng thịnh; xác suất một yêu tướng / tuần vệ chết (gdd 82 §2.6). |
| `factionLife.LENH_SAN_TRIBE_LOSS` | `-8` |  |
| `factionLife.LENH_SAN_HUNTER_GAIN` | `3` |  |
| `factionLife.LENH_SAN_KILL_CHANCE` | `0.3` |  |
| `factionLife.ROYAL_JOB_MAX` | `2` | Việc thuê triều: số việc tối đa mỗi nhịp việc thuê (gdd 72 §8.2). |
| `factionLife.TIEN_KHOA_YEARS` | `6` | Tiên khoa (Đại Ung): năm chia hết cho số này có kỳ thi (gdd 72 §6.4). |
| `factionLife.TIER_POWER` | `{"mon_phai":0,"tong_mon":30,"dai_tong_mon":60,"hao_toc":0,"tieu_gia_toc":0,"gia_toc":20,"the_gia":45,"toc":50}` | Sức cộng theo tầng tông khi vây núi (gdd 73 §2.2): `sức = p + TIER_POWER[tầng] + 15 × cảnh giới người đứng đầu`. |
| `factionLife.SIEGE_HEAD_REALM_POWER` | `15` | Mỗi cảnh giới của người đứng đầu cộng chừng này sức. |
| `factionLife.SECT_DEFENSE_BONUS` | `20` | Bên bị vây cộng chừng này sức (hộ sơn đại trận). |
| `factionLife.TRIBE_DEFENSE_BONUS` | `15` | Bên tộc bị vây ở vương đình cộng chừng này sức thay `SECT_DEFENSE_BONUS` (gdd 85 §2.1). |
| `factionLife.SIEGE_ALLY_CHANCE` | `0.5` | Mỗi đồng minh / chủ / thông gia cùng nước của một bên có xác suất này vào giúp, cộng nửa sức người đó. |
| `factionLife.SIEGE_FROM_ANNEX_CHANCE` | `0.35` | Thôn tính giữa hai tông hết hạn: xác suất thành vây núi (gdd 73 §2.1); không thì chạy kết cục thôn tính cũ. Đo 2026-11-13: luôn vây thì ~7,8 vây núi / 300 năm, mục tiêu 3–6. |
| `factionLife.SIEGE_AID_POWER` | `25` | Thư cầu viện của người chơi (`cau_vien`) cộng chừng này sức cho bên được đưa thư (như một đồng minh trung bình). |
| `factionLife.SIEGE_WIN_P` | `10` | Hưng thịnh đổi theo kết cục: vây thắng (bên vây +), bên bị vây − ; giữ được (bên vây −, bên bị vây −). |
| `factionLife.SIEGE_LOSE_P` | `-30` |  |
| `factionLife.SIEGE_HOLD_BESIEGER_P` | `-15` |  |
| `factionLife.SIEGE_HOLD_DEFENDER_P` | `-5` |  |
| `factionLife.SIEGE_DEATHS_WIN` | `[1,3]` | Số người có ghế (trưởng lão trở lên) chết thật: vây thắng chết ở bên bị vây, giữ được chết ở bên vây. |
| `factionLife.SIEGE_DEATHS_HOLD` | `[1,2]` |  |
| `factionLife.GRAND_WAR_CHANCE` | `0.05` | Chính ma đại chiến (gdd 73 §4): xác suất khởi mỗi nhịp, khoảng cách tối thiểu (năm) từ lần trước, hạn (năm), số cặp tông rút mỗi nhịp, tầm chiến trường (đơn vị bản đồ ≈ 3 tầm đi lại). |
| `factionLife.GRAND_WAR_GAP` | `150` |  |
| `factionLife.GRAND_WAR_YEARS` | `[10,20]` |  |
| `factionLife.GRAND_WAR_PAIRS` | `[1,2]` |  |
| `factionLife.GRAND_WAR_FRONT_RANGE` | `220` |  |
| `factionLife.GRAND_WAR_WIN_P` | `5` | Kết đại chiến: phe thắng mọi tông +, phe thua −; ma khí thế giới đổi theo phe thắng (ma +, chính −). |
| `factionLife.GRAND_WAR_LOSE_P` | `-10` |  |
| `factionLife.GRAND_WAR_MA_KHI` | `2` |  |
| `factionLife.GRAND_WAR_AID_MAX` | `2` | Việc người chơi giúp một phe ở chiến trường: mỗi việc +1 vây thắng ảo cho phe đó, tối đa chừng này cả cuộc chiến. |
| `factionLife.LOST_SECT_FIND_YEARS` | `[1,5]` | Sư môn bị diệt (gdd 73 §5): tìm đồng môn sau [min, max] năm, tầm tìm quanh sơn môn cũ (≈ 3 tầm đi lại), chuỗi tự hết sau chừng này năm. |
| `factionLife.LOST_SECT_FIND_RANGE` | `220` |  |
| `factionLife.LOST_SECT_YEARS` | `200` |  |
| `factionLife.LOST_SECT_AVENGE_HEART_DEMON` | `-2` | Tâm ma khi báo thù xong (số âm = giảm). |
| `factionLife.LOST_SECT_REVIVAL_MIN_YEARS` | `10` | Dư đảng của sư môn đã mất phục dựng sớm hơn (sau chừng này năm) và tỉ lệ nhân hệ số này. |
| `factionLife.LOST_SECT_REVIVAL_FACTOR` | `2` |  |
| `factionLife.WAR_CHANCE` | `0.05` | Chiến tranh phàm (gdd 73 §6): xác suất khởi mỗi nhịp, tầm binh lửa quanh biên (≈ 2 tầm đi lại), giá lương thực / linh dược phàm. |
| `factionLife.WAR_FRONT_RANGE` | `150` |  |
| `factionLife.WAR_PRICE` | `1.3` |  |
| `factionLife.WAR_AFTER_GRAND_CHANCE` | `0.5` | Sau đại chiến: phe thua có nước giáp nước phe thắng thì xác suất khởi chiến tranh phàm. |
| `factionLife.WAR_WIN_ROYAL_P` | `8` | Kết cục chiến tranh phàm: hưng thịnh đổi của hoàng tộc / tông hộ quốc bên thắng, bên thua; xác suất bên thua khởi `muu_phan` soán ngôi. |
| `factionLife.WAR_WIN_PROTECTOR_P` | `5` |  |
| `factionLife.WAR_LOSE_ROYAL_P` | `-12` |  |
| `factionLife.WAR_LOSE_PROTECTOR_P` | `-5` |  |
| `factionLife.WAR_USURP_CHANCE` | `0.3` |  |
| `factionLife.WAR_WANTED_YEARS` | `30` | Người chơi theo quân một nước: nước kia truy nã chừng này năm. |
| `factionLife.COUNTRY_ADJACENT_RANGE` | `130` | Hai nước coi là giáp nhau khi địa danh gần nhất của hai bên cách nhau không quá chừng này (đơn vị bản đồ); thêm / bớt cặp bằng YAML `the_luc.giap_ranh`. |
## familiar

| Khóa | Giá trị | Ghi chú |
|---|---|---|
| `familiar.FAMILIAR_COST_BY_APTITUDE` | `[6,8,10,13,14,16]` | Giá thần thức một con theo tư chất 1–5 (bảng cố định, người dùng chốt 2026-10-31), khi cảnh giới con bằng chủ và chưa giảm giá. |
| `familiar.FAMILIAR_COST_REALM_GAP` | `0.6` | Nhân giá mỗi cảnh giới con thấp hơn chủ. |
| `familiar.FAMILIAR_COST_REALM_GAP_UP` | `1.5` | Nhân giá mỗi cảnh giới con CAO hơn chủ (bắt / ấp con vượt cấp thì đắt: 1,5 mũ số cảnh giới chênh). |
| `familiar.FAMILIAR_COST_MIN` | `2` | Sàn giá sau mọi giảm. |
| `familiar.PET_COST_MULT` | `1.33` | Linh thú đắt hơn (mạnh hơn, không nhận tăng sức tâm pháp). |
| `familiar.FAMILIAR_BUDGET_BASE` | `23` | Nền ngân sách (đầu kiếp thực tế ~25–28 kể cả phần thần thức gốc). |
| `familiar.FAMILIAR_BUDGET_SENSE_DIV` | `5` | Số điểm thần thức đổi 1 điểm ngân sách (7 → 5 ngày 2026-11-01, người chơi than ngự lực chật). Giảm: thần thức cao đeo được nhiều con hơn. |
| `familiar.FAMILIAR_FIELD_MAX` | `5` | Trần số con đeo / vào sân, kể cả linh thú. |
| `familiar.FAMILIAR_TECHNIQUE_DISCOUNT` | `[0,0,0.1,0.2,0.3]` | Giảm giá con đúng loại theo phẩm tâm pháp, chỉ số = `phamSo` (1-based, kẹp 4; ô 0 không dùng): Phàm 0, Hoàng −10%, Huyền −20%, Địa trở lên −30% (kể cả Nghịch Thiên). |
| `familiar.FAMILIAR_TREASURE_DISCOUNT` | `0.1` | Bảo vật phái khai `o`: thêm −10% đúng loại (nhiều bảo vật không cộng dồn; không mở loại). |
| `familiar.FAMILIAR_BODY_DISCOUNT` | `0.2` | Mức giảm giá thi / hồn của thể chất trên. |
| `familiar.FAMILIAR_POWER` | `0.4` | Con Huyền phẩm không công pháp ≈ 40% một đồng minh cùng cảnh giới (khí huyết và pháp lực); 0,6 → 0,8 để con gánh được chủ (gdd 45 §13.1), hạ 0,4 khi đo đường tu 2026-10-28 (ngự thú / khôi lỗi thắng boss 60–99%, docs/can-bang/duong-tu-va-dich-0.0.2.md). |
| `familiar.PET_POWER` | `0.65` | Linh thú mạnh hơn mỗi con khác (gdd 45 §5.4); 1 → 0,75 (2026-10-28): một linh thú cộng tới +45 điểm thắng ở Hóa Thần; 0,75 → 0,65 (2026-11-06, docs/can-bang/ban-menh-the-tu-ngu-linh.md). |
| `familiar.FAMILIAR_APTITUDE_MULT` | `[0.6,0.8,1,1.25,1.6,2]` | Hệ số tư chất 1–5 (Phàm → Thiên, gdd 45 §5.1): nhân khí huyết, pháp lực, linh lực, thân pháp của con. Giãn từ 0,75–1,3 lên 0,6–1,6 (2026-10-25) để hai con cùng loài khác nhau rõ theo tư chất. |
| `familiar.APTITUDE_MAX` | `6` | Bậc tư chất cao nhất: 6 = Thánh huyết, rút từ trứng xịn (`RARE_EGG_TOP_APTITUDE_CHANCE`) hoặc tiến hóa từ Thần huyết (`EVOLVE_SAINT_CHANCE`, gdd 98 §3). |
| `familiar.APTITUDE_NORMAL_MAX` | `5` | Bậc cao nhất rút / tiến hóa thường đạt được (Thần huyết). |
| `familiar.EVOLVE_APTITUDE_MAX` | `6` | Tiến hóa nâng tư chất tối đa tới Thánh huyết (6); bậc Thần → Thánh dùng `EVOLVE_SAINT_CHANCE` (gdd 98 §3, chốt 2026-11-25). |
| `familiar.FAMILIAR_APTITUDE_CHANCE` | `[0.45,0.33,0.165,0.05,0.005]` | Tỉ lệ rút tư chất 1–5 khi bắt / nở / luyện (tổng 1). Hạ Chân / Thần huyết từ 10% / 3% xuống 5% / 0,5% (2026-10-29): nấc rút thêm cộng dồn nên bản cũ ra quá dễ. |
| `familiar.FAMILIAR_TECHNIQUE_WEIGHT` | `0.5` | Công pháp triệu hồi: sức × `1 + (hệ số mảnh − 1) × trọng số` (gdd 45 §2.2); 1 → 0,5 (2026-10-28): mảnh 2 → con ×1,5. |
| `familiar.FAMILIAR_SKILL_MAX` | `4` | Ô đặc tính, ô chiêu tối đa của một con (gdd 45 §5.2). |
| `familiar.FAMILIAR_TRAIT_MAX` | `3` |  |
| `familiar.FAMILIAR_AUTO_RECALL_HP` | `0.2` | Tự đánh thu con về khi khí huyết dưới tỉ lệ này và đang bị địch nhắm. |
| `familiar.FAMILIAR_INJURY_HP` | `0.2` | Khí huyết đầu trận của con × (1 − hệ số × bậc thương thế), như người chơi. |
| `familiar.FAMILIAR_INJURY_ON_FALL` | `2` | Con chết trong trận: bậc thương thế = max(số này, bậc cũ + 1). |
| `familiar.FAMILIAR_INJURY_LEAVE` | `4` | Bậc thương thế rời ô (về túi con, không đeo / không vào trận; tự lành chậm xuống bậc dưới hoặc trị bằng liệu). |
| `familiar.FAMILIAR_HEAL_YEARS` | `[0,0.25,0.5,1,3]` | Năm tự lành mỗi bậc thương thế 1–4 (nhanh gấp đôi người chơi; bậc 4 rời ô lành chậm xuống bậc 3 để không kẹt vòng không đánh được thì không có liệu); bế quan × `FAMILIAR_HEAL_RETREAT_MULT`. |
| `familiar.FAMILIAR_HEAL_RETREAT_MULT` | `1.5` |  |
| `familiar.FAMILIAR_REVIVE_ITEMS` | `3` | Trị bậc rời ô: số món liệu nuôi đúng loại và linh thạch theo cảnh giới con. |
| `familiar.FAMILIAR_REVIVE_STONE` | `[40,100,400,1200,3500,12000]` |  |
| `familiar.FAMILIAR_FEED_PRICE` | `[12,35,140,380,1150,3800]` | Giá liệu nuôi theo cảnh giới con 0–5 (Phàm Nhân → Hóa Thần), gdd 45 §3.9. Cơ sở tính linh thạch kèm. |
| `familiar.FAMILIAR_FEED_STONE` | `[0,0.25,0.5,0.75,1,1.25]` | Linh thạch kèm mỗi món liệu (cho ăn, trị bậc 1–3) = hệ số theo cảnh giới con 0–5 × giá liệu nuôi cùng cảnh giới: 0 · 9 · 70 · 285 · 1.150 · 4.750 (Phàm Nhân miễn); nâng từ 0 · 0 · 35 · 190 · 575 · 1.900 (2026-10-29). |
| `familiar.FAMILIAR_RITUAL_STONE` | `10` | Linh thạch kèm nghi thức (ấp, luyện, tiến hóa) = hệ số × mức cho ăn của cảnh giới con sau nghi thức. |
| `familiar.CAPTURE_SKILL_POWER` | `0.5` |  |
| `familiar.CAPTURE_ELITE_CHANCE` | `0.5` |  |
| `familiar.CAPTURE_PER_FIGHT` | `1` |  |
| `familiar.CAPTURE_TALISMAN_MULT` | `0.5` |  |
| `familiar.EGG_DROP_CHANCE` | `{"thuong":0.03,"tinh_anh":0.1,"boss":0.35,"than_thu":0.15}` | Cơ hội rơi trứng / con non theo mức địch; `than_thu` là boss thần thú (gdd 45 §4.5, §4.6). |
| `familiar.EGG_DROP_PER_FIGHT` | `1` |  |
| `familiar.EGG_APTITUDE_SHIFT` | `1` | Ấp trứng / ấu trùng (`trung_thu`): thêm bấy nhiêu nấc (mỗi nấc một lượt rút tư chất, giữ cao nhất) so với con bắt bằng chiêu (gdd 45 §4.5, §5.1). |
| `familiar.DIVINE_MIN_APTITUDE` | `3` | Sàn tư chất của thần thú huyết duệ (khuôn tag `than_thu`): 3 = Dị huyết (gdd 45 §4.6, §5.1). |
| `familiar.RARE_EGG_MIN_APTITUDE` | `3` | Trứng xịn (vật trứng tag `trung_quy`, nở ra con ấu rồi nuôi lớn; gdd 45 §4.5, góp ý người chơi 2026-11-01): sàn tư chất Dị huyết, `RARE_EGG_TOP_APTITUDE_CHANCE` ra Thánh huyết, luôn kèm một dòng đặc tính hiếm (`RARE_PASSIVE_IDS`). |
| `familiar.RARE_EGG_TOP_APTITUDE_CHANCE` | `0.01` |  |
| `familiar.RARE_EGG_TOP_PHAM_MULT` | `[0,0,0,0.1,0.5,1,1]` | Hệ số nhân `RARE_EGG_TOP_APTITUDE_CHANCE` theo phẩm trứng xịn (chỉ số = phẩm; Phàm, Hoàng không có cửa; Huyền 0,1 · Địa 0,5 · Thiên trở lên 1, tức 0,1% · 0,5% · 1%): trứng càng thấp phẩm càng khó ra Thánh huyết. |
| `familiar.RITUAL_AUX_HIGH_GAP` | `2` | Liệu phụ có phẩm hơn liệu chính từ bấy nhiêu bậc thì thêm `RITUAL_AUX_HIGH_SHIFT` nấc thay vì một (gdd 45 §4.4). |
| `familiar.RITUAL_AUX_HIGH_SHIFT` | `2` |  |
| `familiar.FAMILIAR_FEED_DROP_CHANCE` | `0.3` | Thi khí / hồn phách tàn rơi sau trận (gdd 45 §4.7). |
| `familiar.HATCH_YEARS` | `1` | Nghi thức ấp trứng (hoặc nghi thức không ghi `thoi_gian`): số năm. |
| `familiar.RITUAL_AUX_MAX` | `2` | Liệu phụ nghi thức tối đa mỗi lần; mỗi món (phẩm ≥ liệu chính) thêm một nấc tư chất (gdd 45 §4.4, §5.1). |
| `familiar.RITUAL_YEARS_BY_REALM` | `[1,1,1.5,2,3,4]` | Thời gian nghi thức × hệ số theo cảnh giới khuôn ra con (gdd 45 §4.4): Phàm Nhân, Luyện Khí giữ nguyên, Hóa Thần ×4. |
| `familiar.FAMILIAR_BAG_MAX` | `25` | Túi con chứa tối đa (20 → 25 ngày 2026-11-01, tối đa 40 sau mở rộng), tính cả con đang đeo và con sắp ra từ nghi thức đang chạy (gdd 45 §4.9). Đầy thì không bắt, không ra con non, không bắt đầu nghi thức; save cũ vượt trần giữ nguyên. |
| `familiar.RITUAL_MAX` | `3` | Nghi thức chạy cùng lúc tối đa, mọi loại chung (gdd 45 §4.9; 2 → 3 sau góp ý 2026-11-01). Tăng: ra con nhanh hơn. |
| `familiar.FAMILIAR_BAG_UPGRADES` | `[{"add":5,"realm":2,"costL":40},{"add":5,"realm":4,"costL":40},{"add":5,"realm":5,"costL":40}]` | Bậc mở rộng túi con / ô nghi thức (như `STORAGE_UPGRADES`): `add` thêm, đòi cảnh giới `realm`, giá `costL` × L chuẩn của cảnh giới đó. |
| `familiar.RITUAL_UPGRADES` | `[{"add":1,"realm":3,"costL":40},{"add":1,"realm":5,"costL":40}]` |  |
| `familiar.PET_BREAKTHROUGH_EXP` | `1` |  |
| `familiar.PET_BOND_MILESTONES` | `[30,60,100]` |  |
| `familiar.PET_BOND_TRAIT_MULT` | `[1.25,1.5]` | Hệ số ô bản mệnh theo mốc thân thiết 60 / 100 (gdd 45 §5.4): ×1,25 và ×1,5. Dưới mốc 60 là ×1. |
| `familiar.PET_TRANSFORM_REALM` | `5` | Hóa hình (gdd 45 §11.3): linh thú từ cảnh giới này (Ngũ giai) và thân thiết mốc cuối thì đổi sang dạng người. |
| `familiar.PET_INTERACT_BOND` | `3` | Thân thiết cộng mỗi lần tương tác (mỗi tháng thời gian game một lần). Spec chưa ghi số: ~34 tháng tới 100. |
| `familiar.PET_FEED_BOND` | `2` | Thân thiết cộng thêm khi cho ăn món thích (tính khí nào thích hệ nào: `PET_FAVORITE_FOOD`). Món không thích thì ăn vẫn lớn nhưng không cộng. |
| `familiar.PET_INTERACT_FIND_CHANCE` | `0.15` | Cơ hội linh thú tha về một vật khi tương tác, và bảng vật (linh dược Nhất giai, rẻ). |
| `familiar.PET_INTERACT_FINDS` | `["item.thanh_tam_thao","item.sa_can_thao","item.mach_hoa_thao","item.ha_diep_suong"]` |  |
| `familiar.PET_WIN_BOND` | `1` | Thân thiết cộng khi linh thú đang đeo cùng thắng trận (đứng tới cuối trận). |
| `familiar.PET_FAVORITE_FOOD` | `{"hien":["moc","tho"],"nghich":["phong","hoa"],"kieu":["kim","loi"],"nhat":["thuy","bang"],"tham_an":null}` | Món thích theo tính khí (gdd 45 §5.4): liệu cho ăn có hệ thuộc danh sách là món thích; `null` = món nào cũng thích (tham ăn). Spec chưa khai món thích: chọn bảng hệ đơn giản. |
| `familiar.TRAIT_GUARD_MASTER_CHANCE` | `0.25` |  |
| `familiar.TRAIT_SYNC_CHANCE` | `0.3` |  |
| `familiar.TRAIT_SYNC_POWER` | `0.3` |  |
| `familiar.LINK_PER_FAMILIAR` | `0.04` | Linh khế (tâm pháp): chủ +chừng này khí huyết tối đa và sát thương (pháp lực) mỗi con đúng loại tâm pháp đang trên sân, không đếm linh thú. |
| `familiar.PACK_WEAPON_BONUS` | `0.15` | Pháp khí phái: uy chiêu × `1 + PACK_WEAPON_BONUS × số con đúng loại trên sân`, không đếm linh thú. |
| `familiar.LENH_HOP_KICH_POWER` | `0.35` | Chiêu lệnh Hợp kích: mỗi con trên sân đánh theo bằng chiêu công mạnh nhất × hệ số này. |
| `familiar.LENH_THUC_DMG` | `0.3` | Chiêu lệnh Thúc: mọi con trên sân +chừng này sát thương trong `LENH_THUC_TURNS` lượt của chính nó. |
| `familiar.LENH_THUC_TURNS` | `3` |  |
| `familiar.LENH_HIEN_COST` | `0.3` | Chiêu lệnh Hiến: con nhiều khí huyết nhất mất chừng này khí huyết tối đa (còn ít nhất 1); chủ hồi lượng đó × `LENH_HIEN_HEAL`. |
| `familiar.LENH_HIEN_HEAL` | `1` |  |
| `familiar.FAMILIAR_YEARLY_EXP` | `0.25` | Dưỡng sinh tự lớn mỗi năm: phần ngưỡng tiểu cảnh giới (~4 năm một tiểu cảnh giới nếu không cho ăn). |
| `familiar.CRAFTED_YEARLY_EXP` | `0.1` | Luyện chế (khôi lỗi, thi, hồn) tự tế luyện mỗi năm, chậm hơn dưỡng sinh (~10 năm một tiểu cảnh giới). Thêm 2026-11-08: nuôi khôi chỉ bằng liệu quá đắt so với dưỡng sinh. |
| `familiar.FAMILIAR_STAGE_EXP_MULT` | `0.3` | Ngưỡng tiểu cảnh giới của con = `REALM_CULTIVATION_PER_STAGE` × hệ số này: 6 · 12 · 39 · 240 · 600 · 1.200. |
| `familiar.EVOLVE_BASE_CHANCE` | `0.6` |  |
| `familiar.EVOLVE_APTITUDE_CHANCE` | `0.1` |  |
| `familiar.EVOLVE_SAINT_CHANCE` | `0.03` | Tỉ lệ tư chất lên bậc Thánh huyết khi con Thần huyết tiến hóa (thay `EVOLVE_APTITUDE_CHANCE`, vẫn cộng đặc tính huyết mạch). |
| `familiar.EVOLVE_FAIL_EXP_LOSS` | `0.3` |  |
| `familiar.EVOLVE_AUX_MAX` | `2` | Liệu phụ tiến hóa (gdd 45 §6.2): tối đa chừng này món, mỗi món +`EVOLVE_AUX_BONUS` tỉ lệ thành. Lấy từ liệu phụ nghi thức cùng loại, phẩm ≥ cảnh giới sau tiến hóa. |
| `familiar.EVOLVE_AUX_BONUS` | `0.1` |  |
| `familiar.EVOLVE_INPLACE_CHANCE` | `0.85` | Khuôn chưa khai `tien_hoa` (lên đại cảnh giới tại chỗ): tỉ lệ cao hơn, không đổi hình. Spec chưa ghi số. |
| `familiar.EVOLVE_DIVINE_PENALTY` | `0.2` | Khuôn thần thú huyết duệ (tag `than_thu`) trừ thêm vào tỉ lệ tiến hóa. Spec chưa ghi số. |
| `familiar.DEVOUR_EXP_STAGES` | `1` | Nuốt một con cùng loại: nhận chừng này lần ngưỡng tiểu cảnh giới của con bị nuốt. Spec chưa ghi số. |
| `familiar.FAMILIAR_PASSIVE_MAX` | `4` | Số dòng tối đa của một con, tách khỏi ô đặc tính. |
| `familiar.PASSIVE_COUNT_BY_APTITUDE` | `[[1,1],[1,1],[1,2],[2,2],[2,3],[3,3]]` | Số dòng khi có con theo tư chất 1–6: [ít, nhiều]; khác nhau thì 50/50. |
| `familiar.PASSIVE_BAD_CHANCE` | `[0.4,0.3,0.2,0.1,0.05,0]` | Tỉ lệ mỗi dòng rút ra là dòng xấu theo tư chất 1–6. |
| `familiar.PASSIVE_TIER_CHANCE` | `[0.45,0.3,0.16,0.07,0.02]` | Tỉ lệ phẩm dòng tốt Hoàng · Huyền · Địa · Thiên · Tiên; mỗi nấc (khốn trận, trứng, liệu phụ) thêm một lượt rút, giữ cao nhất, như tư chất. |
| `familiar.PASSIVE_BAD_TIER_CHANCE` | `[0.6,0.3,0.1]` | Tỉ lệ bậc dòng xấu Nhẹ · Vừa · Nặng. |
| `familiar.PASSIVE_DEVOUR_CHANCE` | `0.03` | Thôn phệ rút riêng, mỗi con một lần, ngoài bảng phẩm. |
| `familiar.PASSIVE_DEVOUR_INNATE` | `["enemy.huyet_co","enemy.quy_mau","enemy.thao_thiet_du_due"]` | Khuôn có Thôn phệ bẩm sinh (ngoài mọi thi / hồn). |
| `familiar.DEVOUR_RANK_GAP` | `1` | Thôn phệ: con bị nuốt không thấp hơn con nuốt quá chừng này tiểu cảnh giới. |
| `familiar.DEVOUR_PER_REALM` | `1` | Thôn phệ: số lần được nuốt cho mỗi đại cảnh giới con đã đạt (tính cả cảnh giới hiện tại), dồn lại nếu chưa dùng. |
| `familiar.SKILL_TIER_UY` | `[0.85,1,1.2]` | Uy chiêu nhân theo bậc 1–3 (chiêu ngự linh dưỡng sinh; thiếu bậc = bậc 1). |
| `familiar.SKILL_TIER3_CHANCE` | `{"base":0.05,"perAptitude":0.04,"perRealm":0.02}` | Tỉ lệ ra bậc 3 / bậc 2 khi rút lĩnh ngộ: gốc + mỗi bậc tư chất trên 1 + mỗi đại cảnh giới; còn lại là bậc 1. |
| `familiar.SKILL_TIER2_CHANCE` | `{"base":0.25,"perAptitude":0.05,"perRealm":0.02}` |  |
| `familiar.REROLL_BASE_ITEMS` | `1` | Đổi lĩnh ngộ (rút lại ba lựa chọn / quên chiêu để ngộ lại) không giới hạn lần, tốn liệu cho ăn đúng loại của con: `REROLL_BASE_ITEMS + REROLL_STEP × n` món, n = lần đã đổi trong cảnh giới hiện tại. |
| `familiar.REROLL_STEP` | `1` |  |
| `familiar.PASSIVE_TREASURE_BUDGET` | `0.5` | Tầm bảo: món rơi thêm rút từ bảng rơi với chừng này phần ngân sách trận. |
| `familiar.PASSIVE_LOW_HP` | `0.3` | Truy sát / Trung thành: khí huyết (địch / chủ) dưới tỉ lệ này. |
| `familiar.PASSIVE_BLOODRAGE_HP` | `0.5` | Cuồng huyết: khí huyết của con dưới tỉ lệ này. |
| `familiar.PASSIVE_DOUBLE_STRIKE_POWER` | `0.5` | Liên kích: đòn thêm có uy × hệ số này. |
| `familiar.PASSIVE_REGEN_HEAL` | `[1.25,1.5,1.75,2,2.5]` | Hồi phục nhanh ngoài trận: thời gian lành thương ÷ hệ số này theo phẩm. |
| `familiar.PASSIVE_VALUES` | `{"might":[0.05,0.08,0.12,0.16,0.22],"tough":[0.06,0.1,0.15,0.2,0.28],"agile":[0.06,0.1,0.15,0.2,0.28],"vanguard":[0.15,0.2,0.3,0.4,0.55],"executioner":[0.12,0.18,0.25,0.35,0.5],"counter_element":[0.08,0.12,0.18,0.25,0.35],"bloodrage":[0.12,0.18,0.25,0.35,0.5],"double_strike":[0.08,0.12,0.16,0.22,0.3],"mana_drain":[0.02,0.03,0.05,0.07,0.1],"venom":[0.05,0.08,0.12,0.16,0.22],"regen":[0.015,0.02,0.03,0.04,0.055],"resolve":[0.15,0.25,0.35,0.5,0.7],"pressure_ward":[1,1,2,2,3],"unyielding":[1],"pack":[0.03,0.04,0.06,0.08,0.11],"lone_wolf":[0.15,0.22,0.3,0.4,0.55],"loyal":[0.12,0.18,0.25,0.35,0.5],"attune":[0.008,0.012,0.018,0.025,0.035],"guardian":[0.1,0.15,0.2,0.25,0.35],"sync":[0.12,0.18,0.24,0.3,0.4],"glutton":[0.15,0.25,0.35,0.5,0.7],"gifted":[0.04,0.06,0.09,0.12,0.16],"treasure":[0.03,0.05,0.07,0.1,0.14],"insight":[1],"essence":[1],"devour":[1],"sovereign":[0.15],"prodigy":[0.5],"bloodline":[0.15],"timid":[0.05,0.1,0.15],"frail":[0.06,0.12,0.18],"sluggish":[0.06,0.12,0.18],"fragile":[0.05,0.1,0.15],"unruly":[0.03,0.06,0.1],"picky":[0.15,0.3,0.45],"slow_heal":[1.25,1.5,2],"dull":[0.04,0.08,0.12]}` | Số của từng dòng theo phẩm (gdd 45 §13.2): dòng tốt năm số Hoàng → Tiên (dòng cố định một phẩm chỉ một số), dòng xấu ba số Nhẹ → Nặng. Tỉ lệ là phần (0,05 = 5%); Phá áp là số tiểu cảnh giới cộng vào bậc uy áp; Chậm lành là hệ số thời gian lành. |
| `familiar.NPC_SENSE_BY_REALM` | `[10,14,18,22,26,30]` | Thần thức chuẩn của NPC theo cảnh giới (Phàm Nhân → Hóa Thần), để tính ngân sách ngự lực vì NPC không có lưới. Bằng chỉ số nền chuẩn của người / địch cùng cảnh giới (`ENEMY_BASE_STAT` = 10 + 4 × cảnh giới, thang gdd 40 §11); cộng `boosts.spirit` nếu người chơi tặng đan thần thức. Tăng: NPC dắt nhiều con hơn. |
| `familiar.NPC_FAMILIAR_KEEP` | `3` | NPC chỉ giữ con đang dắt, tối đa chừng này (kể cả linh thú); không có túi con, để save gọn. |
| `familiar.NPC_FAMILIAR_FIELD` | `2` | Trần con của một NPC ra sân (gdd 86 §6.1; phần trận dùng). |
| `familiar.NPC_FAMILIAR_FIELD_HEAD` | `3` | Trần con ra sân của NPC giữ ghế trưởng lão trở lên, đứng đầu thế lực hoặc khuôn hạng boss. |
| `familiar.NPC_FAMILIAR_LAG` | `0.4` | Lúc thức con: tỉ lệ con thấp hơn chủ một bậc đại cảnh giới (cho đa dạng). |
| `familiar.NPC_EVOLVE_RETRY_YEARS` | `10` | Tiến hóa của NPC bại thì chờ chừng này năm mới thử lại (không mất gì). |
| `familiar.NPC_FAMILIAR_REPLACE_YEARS` | `10` | Mất con hoặc vừa có con thì chờ chừng này năm mới tìm con mới. |
| `familiar.NPC_FAMILIAR_ADOPT_CHANCE` | `0.3` | Giết chủ: tỉ lệ linh thú / thú / trùng của người bị giết theo người chơi (khôi lỗi, thi, hồn đoạt chắc). |
## grandTournament

| Khóa | Giá trị | Ghi chú |
|---|---|---|
| `grandTournament.GRAND_TOURNAMENT_PERIOD` | `{"2":25,"3":60,"4":200}` | Chu kỳ (năm) từng bảng, khóa là đại cảnh giới: Trúc Cơ 25, Kết Đan 60, Nguyên Anh 200. Không có bảng Hóa Thần (gdd 50 §1). |
| `grandTournament.GRAND_TOURNAMENT_SIZE` | `16` | Số người một bảng (4 vòng). |
| `grandTournament.GRAND_TOURNAMENT_KEEP` | `10` | Số kỳ đoạt khôi giữ lại mỗi bảng. |
| `grandTournament.GRAND_TOURNAMENT_TIME` | `0.5` | Cả đại hội (vòng loại tính vào) tốn chừng này năm của người chơi. |
| `grandTournament.GRAND_TOURNAMENT_NOTICE` | `2` | Tin "sắp mở" lan khắp bản đồ trước kỳ chừng này năm (thế cục `world.dai_hoi_bao_truoc_<cg>`, gdd 50 §2). |
| `grandTournament.GRAND_TOURNAMENT_FEE` | `{"2":300,"3":1000,"4":3000}` | Phí tự đăng ký (linh thạch), ghim theo bảng. Tông cử thì miễn. |
| `grandTournament.GRAND_PILL_PRICE` | `{"2":1500,"3":4000,"4":10000}` | Giá đan đột phá chính của bảng (Kết Kim Đan, Dưỡng Anh Đan, Ngộ Đạo Trà), gốc tính linh thạch thưởng (gdd 50 §4 chú thích 1). |
| `grandTournament.GRAND_QUARTER_SHARE` | `0.1` | Thua tứ kết (đã thắng 1 trận): thưởng linh thạch = chừng này × giá đan đột phá chính, hoàn phí đăng ký. |
| `grandTournament.GRAND_ROUND_STAGE` | `[[1,1],[2,2],[2,3],[3,3]]` | Tiểu cảnh giới đối thủ theo vòng 1–4 (chỉ số 0 sơ kỳ … 3 đại viên mãn), [thấp, cao]; không bao giờ thấp hơn người chơi (gdd 50 §3.1). |
| `grandTournament.GRAND_ROUND_MUC` | `["thuong","thuong","tinh_anh","tinh_anh"]` | Mức địch theo vòng 1–4. |
| `grandTournament.GRAND_QUALIFIER_STAGE` | `1` | Tiểu cảnh giới đối thủ vòng loại (trung kỳ). |
| `grandTournament.GRAND_REWARD_STONE` | `{"1":2,"2":1,"3":0.5}` | Hạng → bội số linh thạch (× giá đan đột phá chính), danh vọng thanh tông, cống hiến (nếu tông cử), điểm Thiên Kiêu Bảng. |
| `grandTournament.GRAND_REWARD_REPUTATION` | `{"1":15,"2":10,"3":5}` |  |
| `grandTournament.GRAND_REWARD_MERIT` | `{"1":200,"2":120,"3":60}` |  |
| `grandTournament.GRAND_REWARD_BOARD` | `{"1":2,"2":1,"3":0}` |  |
| `grandTournament.GRAND_REWARDS` | `{"2":{"1":{"pick":2,"options":[{"loai":"cong_phap","pham":4},{"loai":"phap_khi","pham":4},{"item":"item.ket_kim_dan"}],"plus":["item.thien_nguyen_qua","item.thanh_tam_dan"]},"2":{"pick":1,"options":[{"loai":"cong_phap","pham":3},{"loai":"phap_khi","pham":3},{"item":"item.pha_chuong_dan"}],"plus":["item.ket_kim_dan"]},"3":{"pick":0,"options":[{"loai":"cong_phap","pham":3},{"loai":"phap_khi","pham":3}],"plus":["item.pha_chuong_dan"]}},"3":{"1":{"pick":2,"options":[{"loai":"cong_phap","pham":5},{"loai":"phap_khi","pham":5},{"item":"item.duong_anh_dan"}],"plus":["item.thien_nguyen_qua","item.thanh_tam_dan"]},"2":{"pick":1,"options":[{"loai":"cong_phap","pham":4},{"loai":"phap_khi","pham":4},{"item":"item.toai_bich_dan"}],"plus":["item.duong_anh_dan"]},"3":{"pick":0,"options":[{"loai":"cong_phap","pham":4},{"loai":"phap_khi","pham":4}],"plus":["item.toai_bich_dan"]}},"4":{"1":{"pick":2,"options":[{"loai":"cong_phap","pham":6},{"loai":"phap_khi","pham":6},{"item":"item.ngo_dao_tra"}],"plus":["item.thien_nguyen_qua"]},"2":{"pick":1,"options":[{"loai":"cong_phap","pham":5},{"loai":"phap_khi","pham":5},{"item":"item.thong_huyen_dan"}],"plus":["item.ngo_dao_tra"]},"3":{"pick":0,"options":[{"loai":"cong_phap","pham":5},{"loai":"phap_khi","pham":5}],"plus":["item.thong_huyen_dan"]}}}` | Bảng thưởng theo bảng (đại cảnh giới) rồi hạng (gdd 50 §4). Hạng 3: một món Huyền / Địa / Thiên rút (`options` hai ô công pháp / pháp khí, chọn ngẫu nhiên một). |
## loot

| Khóa | Giá trị | Ghi chú |
|---|---|---|
| `loot.LOOT_BUDGET` | `{"lau_la":1,"thuong":2.5,"tinh_anh":6,"boss":15}` | Ngân sách giá trị của một trận theo mức địch chính, nhân L(cảnh giới địch) và `DIFFICULTY.loot`. Phần theo bảng chỉ lấp chỗ thiếu so với ngân sách này sau khi trừ đồ khai tay. Tăng: trận mức đó rơi nhiều giá trị hơn từ bảng. |
| `loot.LOOT_COMPANION_FACTOR` | `0.3` | Địch kèm góp vào ngân sách trận chừng này phần ngân sách của mức nó. Tăng: trận đông địch rơi nhiều hơn. |
| `loot.LOOT_OVERSHOOT` | `1.2` | Món từ bảng nhận được nếu giá ≤ phần còn lại × hệ số này (cho vượt nhẹ để món vừa tầm không bị bỏ). Tăng: bảng dễ ra món đắt hơn phần còn. |
| `loot.LOOT_MAX_ROLLS` | `2` | Số lượt rút bảng tối đa mỗi trận, bất kể bao nhiêu địch. Tăng: trận có thể ra nhiều món từ bảng hơn. |
| `loot.LOOT_ROLL_CHANCE` | `0.6` | Mỗi lượt rút bảng xảy ra với xác suất này, để có trận trắng tay, có trận trúng. Tăng: bảng ra đều hơn. |
| `loot.LOOT_MAX_KINDS` | `4` | Trần tổng số loại vật (id khác nhau, không tính linh thạch và yêu đan) của gói rơi một trận: bảng không rút thêm khi đã chạm. Tăng: gói rơi được lắm loại hơn. |
| `loot.LOOT_MAX_RARE` | `2` | Trần số món quý (món từ `roi_quy`) mỗi trận; chạm trần thì `roi_quy` còn lại bỏ qua, không gieo, không đặt cờ. Tăng: nhiều món quý cùng ra một trận. |
| `loot.LOOT_JACKPOT_CHANCE` | `{"lau_la":0.0088,"thuong":0.026,"tinh_anh":0.053,"boss":0.088}` | Trúng đồ ngon: mỗi trận một lần gieo riêng, bỏ qua ngân sách, rơi một món đúng phẩm chuẩn của cảnh giới địch (tốn một suất `LOOT_MAX_RARE`). Nhân `DIFFICULTY.loot`. ×0,88 khi có pity ẩn (2026-11-25, gdd 98 §2.2). Tăng: đánh quái cùng cảnh giới hay ra đồ ngon hơn. |
| `loot.LOOT_JACKPOT_UP_CHANCE` | `0.1` | Trong số lần trúng đồ ngon, phần này là món của cảnh giới trên địch một bậc (phẩm chuẩn bậc đó). Tăng: đồ vượt cấp hay ra hơn. |
| `loot.LOOT_HIGH_GRADE` | `4` | Phẩm từ đây trở lên (Địa = 4, màu tím) là đồ ngon: khó rơi hơn ở bảng và lần trúng đồ ngon. |
| `loot.LOOT_HIGH_GRADE_FACTOR` | `0.5` | Hệ số cho phẩm từ `LOOT_HIGH_GRADE`: nhân trọng số món đó khi rút bảng, nhân tỉ lệ trúng đồ ngon khi phẩm chuẩn của cảnh giới địch đạt mốc (cả lượt vượt cấp). `roi_quy` hạ thẳng trong `RARE_DROP_CHANCE`. Tăng: đồ Địa phẩm trở lên rơi dễ hơn. |
| `loot.LOOT_MAX_SHARE` | `0.6` | Một món từ bảng không được đắt quá phần này của ngân sách trận (độc đắc chỉ từ `roi_quy`). Tăng: bảng ra được món chiếm phần lớn ngân sách. |
| `loot.LOOT_MATCH_WEIGHT` | `3` | `theo_dich`: vật khớp hệ / tộc của địch có trọng số nhân hệ số này, không cấm vật khác. Tăng: bảng bám bản sắc địch chặt hơn. |
| `loot.BEAST_CORE_DROP` | `{"thuong":{"chac":0,"them":0.3},"tinh_anh":{"chac":1,"them":0.2},"boss":{"chac":2,"them":0.5}}` | Yêu đan theo giai (gdd 21 §2.5) mỗi con yêu thú hạ được, theo mức: `chac` viên chắc chắn, rồi một viên nữa với xác suất `them`. Địch kèm nhân thêm `LOOT_COMPANION_FACTOR`. Tăng: đánh yêu thú ra nhiều yêu đan hơn. |
| `loot.CLAN_DROP_RATE` | `0.4` | Bảng rơi theo tộc / họ (`roi_toc`, `roi_ho`, gdd 21 §2.2) nằm ngoài ngân sách trận: tỉ lệ từng dòng nhân hệ số này. Hạ 1 → 0,6 (2026-10-21, góp ý người chơi: săn yêu bán yêu tài kiếm tiền quá dễ), rồi 0,6 → 0,4 (2026-10-30, săn yêu vẫn lời; cùng đợt bỏ linh thạch rơi của yêu thú). Tăng: săn yêu, hang, chủ ổ rơi nhiều yêu tài hơn. |
| `loot.LOOT_LIFESPAN_PILL_FACTOR` | `0.15` | Đan cộng thọ nguyên khi dùng (Duyên Thọ Đan, Trường Xuân Đan…): nhân trọng số món đó khi rút bảng, kể cả lần trúng đồ ngon, không cấm hẳn. Đặt 0,15 (2026-11-01, góp ý: đánh tu sĩ rớt Duyên Thọ Đan và đan tăng thọ quá nhiều, thọ đan mất giá). Tăng: đan thọ nguyên rơi nhiều hơn. |
| `loot.LOOT_LIFESPAN_HERB_FACTOR` | `0.5` | Linh dược cộng thọ nguyên khi dùng (Vạn Niên Bàn Đào, Thái Tuế…): như `LOOT_LIFESPAN_PILL_FACTOR` nhưng chỉnh riêng cho linh dược. Tăng: dược thọ nguyên rơi nhiều hơn. |
| `loot.LOOT_STACK` | `{"nguyen_lieu":[1,2],"linh_duoc":[1,2]}` | Số lượng mỗi món từ bảng, [ít, nhiều], theo loại vật (loại không ghi: 1). Tăng: ra chồng lớn hơn. |
| `loot.LOOT_EXCLUDED_KINDS` | `["lenh_bai","dac_san","di_hoa"]` | Loại vật không bao giờ rơi theo bảng (nguồn riêng hoặc không phải chiến lợi phẩm; dị hỏa là kỳ ngộ); vẫn rơi được nếu khai tay. Giảm: thêm loại vào bảng. |
| `loot.LOOT_JACKPOT_ONLY_KINDS` | `["tru_vat","phuong_tien","dung_cu"]` | Loại vật chỉ ra ở lần trúng đồ ngon (dòng `ngon` của bảng), không ra ở phần bảng thường: đồ dùng lâu dài. Bớt: loại đó thành đồ vặt rơi đều. |
| `loot.LOOT_EXCLUDED_TAGS` | `["nghich_thien","di_bao","chi_khai_bao","ngu_linh"]` | Tag loại vật khỏi bảng rơi: Nghịch Thiên, `chi_khai_bao` (vật cốt truyện, nhiệm vụ, thành tựu: chỉ ra từ nơi đã khai), `ngu_linh` (món phái ngự linh: tông đúng phái, kệ xin tag, rơi quý; gdd 45 §4.7). |
| `loot.EVIL_GEAR_TAGS` | `["ma","thi","quy","doc","hop_hoan"]` | Tag của công pháp / pháp khí các phái tà (ma đạo, luyện thi, luyện hồn, độc cổ, hợp hoan): chỉ vào bộ đồ và bảng rơi của địch phe tà (`isEvilEnemy`). |
| `loot.EVIL_GEAR_LEAK` | `0.1` | Địch không thuộc phe tà nhặt được đồ tà trong bảng rơi với trọng số nhân hệ số này (bộ đồ địch mang thì không có). Tăng: tu sĩ thường, yêu thú ra đồ tà nhiều hơn. |
| `loot.EVIL_OWN_GEAR_FACTOR` | `0.4` | Địch phe tà nhặt đồ tà trong bảng rơi với trọng số nhân hệ số này (đồ tà bớt ngập bảng rơi người chơi chính đạo gặp, đồ phái chính ra nhiều hơn; góp ý RienTheCat 2026-11-29). |
## natal

| Khóa | Giá trị | Ghi chú |
|---|---|---|
| `natal.NATAL_MIN_REALM` | `2` | Đại cảnh giới thấp nhất tế luyện được bản mệnh (2 = Trúc Cơ). Giảm: mở sớm hơn. |
| `natal.NATAL_MIN_GRADE` | `2` | Phẩm (1-based) thấp nhất / cao nhất nhận làm bản mệnh: Hoàng (2) → Thần (7). Nghịch Thiên và Phàm không nhận. |
| `natal.NATAL_MAX_GRADE` | `7` |  |
| `natal.NATAL_MAX_BASE_GRADE` | `6` | Phẩm cao nhất nhận làm bản mệnh mới: Tiên (6). Món gốc Thần đã trần, không Dưỡng giai được; bản mệnh vẫn lên Thần qua Dưỡng giai. |
| `natal.NATAL_REFINE_YEARS` | `[0.5,1,2,4,8,16]` |  |
| `natal.NATAL_ESSENCE_YEARS` | `[3,5,10,20,40,80]` | Tinh huyết: thọ nguyên đốt thật khi luyện; nghề luyện bảo nhân bớt (`NATAL_CRAFT_ESSENCE_MULT`). |
| `natal.NATAL_ASCEND_YEARS` | `[0,3,6,12,25,50]` | Đốt thọ khi Dưỡng giai lên phẩm ở cột (cột Hoàng không dùng: không lên được Hoàng). |
| `natal.NATAL_RELEASE_YEARS` | `[1,2,4,8,15,30]` | Phản phệ thọ khi Hóa bản mệnh. |
| `natal.NATAL_TEMPER_YEARS` | `[1,2,3,5,8,15]` | Đốt thọ mỗi lần Huyết luyện (+`NATAL_EXP_TEMPER` tâm huyết). |
| `natal.NATAL_BLOOD_SACRIFICE_YEARS` | `[0.1,0.1,0.2,0.4,0.8,1.5]` | Đốt thọ mỗi lần dùng chiêu Tế huyết trong trận. |
| `natal.NATAL_REFINE_COST` | `40` | Linh thạch luyện = giá này × `heSo` phẩm. Tăng: luyện tốn tiền hơn. |
| `natal.NATAL_ENGRAVE_COST` | `60` | Linh thạch khắc một văn lần đầu = giá này × `heSo` phẩm hiệu dụng; sau đó đổi qua lại miễn phí. |
| `natal.NATAL_LIFESPAN_GUARD` | `2` | Luyện / dưỡng giai chỉ được khi thọ còn lại ≥ số năm sắp đốt × hệ số này (không tự chết vì luyện). |
| `natal.NATAL_CRAFT_ESSENCE_MULT` | `[1,0.9,0.8,0.7,0.6,0.5]` |  |
| `natal.NATAL_CRAFT_FAIL` | `[30,25,20,15,10,5]` | Tỉ lệ hỏng mẻ (%). Hỏng: mất một nửa tinh huyết, mất thời gian, món về túi, không phụ phẩm. |
| `natal.NATAL_CRAFT_BYPRODUCT` | `[1,1,2,2,3,3]` |  |
| `natal.NATAL_FAIL_ESSENCE_RATIO` | `0.5` | Nhân tinh huyết khi hỏng mẻ. |
| `natal.NATAL_TIER_EXP` | `[0,30,90,200]` | Mốc tâm huyết để lên tầng 1, 2, 3, Viên mãn (chỉ số 0–3). |
| `natal.NATAL_GRID_MULT` | `[1.5,1.65,1.8,1.8]` | Hệ số mảnh cố định theo tầng (thay hệ số ô trên lưới). |
| `natal.NATAL_SLOTS_BY_TIER` | `[0,1,2,3]` | Số ô văn mở theo tầng. |
| `natal.NATAL_MAX_SLOTS` | `4` | Thêm ô văn thứ 4 sau lần Dưỡng giai đầu; tối đa. |
| `natal.NATAL_TIER2_COST_MULT` | `0.85` | Từ tầng 2: phí chiêu ×. Từ tầng 3: hồi chiêu giảm. |
| `natal.NATAL_TIER3_COOLDOWN_CUT` | `1` |  |
| `natal.NATAL_EXP_WIN` | `1` |  |
| `natal.NATAL_WIN_REALM_GAP` | `1` | Thắng chỉ tính khi địch ≥ cảnh giới người − ngần này (không cày địch yếu). |
| `natal.NATAL_EXP_WIN_LOWER` | `0.5` | Tâm huyết mỗi trận khi địch thấp hơn cảnh giới người (trong khoảng `NATAL_WIN_REALM_GAP`). |
| `natal.NATAL_EXP_WIN_HIGHER` | `1.5` | Tâm huyết mỗi trận khi địch cao hơn cảnh giới người (đánh vượt cấp, đợt 10d theo góp ý người chơi); trần năm giữ nguyên. |
| `natal.NATAL_EXP_WIN_YEAR_CAP` | `6` | Tối đa tâm huyết từ thắng trận trong một năm lịch (chặn cày trận). |
| `natal.NATAL_EXP_YEAR` | `1` |  |
| `natal.NATAL_EXP_YEAR_CAP` | `3` | Tối đa tâm huyết từ bế quan trong một năm lịch. |
| `natal.NATAL_EXP_BREAKTHROUGH` | `10` |  |
| `natal.NATAL_EXP_TEMPER` | `3` |  |
| `natal.NATAL_TEMPER_PER_REALM` | `3` | Số lần Huyết luyện tối đa mỗi đại cảnh giới. |
| `natal.NATAL_LOSS_RATIO` | `0.25` | Thua trận mất tỉ lệ tâm huyết này (không tụt dưới mốc tầng đang đứng). |
| `natal.NATAL_GRADE_CAP` | `2` | Phẩm hiệu dụng tối đa = phẩm gốc + hằng này. |
| `natal.NATAL_ASCEND_EXP` | `30` | Sau Dưỡng giai: tâm huyết về mốc này (tầng 2). |
| `natal.NATAL_RUNE_LEVEL_POINTS` | `[10,30]` | Điểm cần để lên cấp 2, cấp 3 của một văn (chỉ số = cấp hiện tại 0, 1 → tới cấp kế). Cấp 4–5 lên bằng tỉ lệ, không tính điểm. |
| `natal.NATAL_RUNE_MAX_LEVEL` | `4` | Cấp cao nhất của văn (tính từ 0): 4 = cấp 5 (gdd 56 §4.3.3, 2026-11-06). |
| `natal.NATAL_RUNE_HIGH_CHANCE` | `[0.12,0.06]` | Tỉ lệ thành công mỗi lần nuốt để lên cấp 4, cấp 5; trượt thì lần sau cộng thêm `NATAL_RUNE_LUCK_STEP` (cùng chỉ số). Tăng: văn đầy cấp nhanh hơn. |
| `natal.NATAL_RUNE_LUCK_STEP` | `[0.06,0.03]` |  |
| `natal.NATAL_RUNE_FAIL_CHANCE` | `0.2` | Nâng văn cấp 1–3: tỉ lệ nuốt trượt (món tan, văn không nhận điểm). Tăng: văn lên chậm, hên xui hơn. |
| `natal.NATAL_RUNE_LUCKY_CHANCE` | `0.1` | Linh quang: nâng văn cấp 1–3 có tỉ lệ này nhận điểm ×`NATAL_RUNE_LUCKY_MULT` (cùng một lần rút với tỉ lệ trượt, hai đầu khác nhau). |
| `natal.NATAL_RUNE_LUCKY_MULT` | `2` |  |
| `natal.NATAL_RUNE_HIGH_GAP` | `0` | Nâng lên cấp 4–5 cần món phẩm ≥ phẩm hiệu dụng − ngần này. |
| `natal.NATAL_RUNE_MUTANT_CHANCE` | `0.05` | Dị văn (đột biến): tỉ lệ mỗi lần văn lên cấp, riêng lần lên cấp 5 dùng `_TOP`. Dị văn nhân giá trị văn ×`NATAL_RUNE_MUTANT_MULT`; văn Dạng thay vào đó cộng `NATAL_RUNE_MUTANT_FORM` vào hệ số uy. |
| `natal.NATAL_RUNE_MUTANT_CHANCE_TOP` | `0.15` |  |
| `natal.NATAL_RUNE_MUTANT_MULT` | `1.5` |  |
| `natal.NATAL_RUNE_MUTANT_FORM` | `0.05` |  |
| `natal.NATAL_DEVOUR_PER_YEAR` | `5` |  |
| `natal.NATAL_DEVOUR_LOW_GAP` | `3` | Món thấp hơn phẩm hiệu dụng từ ngần này bậc trở lên chỉ cho nửa điểm. |
| `natal.NATAL_DEVOUR_LOW_RATIO` | `0.5` |  |
| `natal.NATAL_LEARN_GAP` | `2` | Ngộ văn mới cần món phẩm ≥ phẩm hiệu dụng − ngần này. |
| `natal.NATAL_RUNE_CANDIDATES` | `3` | Số văn ứng viên mỗi lượt nuốt. |
| `natal.NATAL_RUNE_VALUE` | `{"liet":[0.08,0.14,0.2,0.25,0.3],"phagiap":[0.1,0.15,0.2,0.25,0.3],"lienhoan":[0.1,0.15,0.2,0.25,0.3],"echo_ratio":[0.5,0.5,0.5,0.5,0.5],"hothe":[0.03,0.06,0.1,0.13,0.16],"kimchung":[0.05,0.08,0.12,0.15,0.18],"hutmau":[0.05,0.1,0.15,0.18,0.21],"tulinh":[0.04,0.08,0.12,0.15,0.18],"effect_chance":[0.25,0.35,0.45,0.5,0.55],"troi":[0.1,0.15,0.2,0.22,0.24],"troi_turns":[1,1,1,1,1],"phan":[0.75,0.8,0.85,0.9,0.95],"van":[0.6,0.65,0.7,0.72,0.75],"quy":[1.33,1.4,1.5,1.55,1.6],"nhiem":[0,0.06,0.12,0.15,0.18],"uanbao":[0.08,0.14,0.2,0.25,0.3],"inner_stat":[0.6,1,1.5,1.7,1.9]}` | Giá trị văn theo cấp (chỉ số 0–4 = cấp 1–5); khóa dùng ở `character/natalRunes.ts`. |
| `natal.NATAL_RUNE_MUTANT_SKIP` | `["echo_ratio","troi_turns"]` | Khóa giá trị không nhân khi Dị văn (tỉ lệ đòn phụ, số lượt). Văn Dạng (`phan / van / quy`) cộng `NATAL_RUNE_MUTANT_FORM`. |
| `natal.NATAL_RUNE_FORM_KEYS` | `["phan","van","quy"]` |  |
| `natal.NATAL_EFFECT_UY_MULT` | `0.85` | Văn Hiệu ứng không gây sát thương theo lượt (Hàn, Tuyệt Hồi, Trói) nhân uy chiêu (giá dạng, gdd 37 §4.5). Thiêu / Độc / Huyết tính giá theo sức như chiêu món (`dotShapeCost`, 2026-11-24). |
| `natal.NATAL_STATUS_TURNS` | `2` | Số lượt trạng thái do văn Hiệu ứng gây. |
| `natal.NATAL_SHAPE_CHANCE` | `{"single":1,"spread":0.75,"all":0.6}` | Tỉ lệ gây hiệu ứng nhân theo hình dạng chiêu: chặn khống chế / hiệu ứng cả trận mỗi lượt. |
| `natal.NATAL_AFFINITY_BONUS` | `0.1` |  |
| `natal.NATAL_GRADE_UY_EXPONENT` | `0.5` | Dưỡng giai nhân uy chiêu theo (heSo phẩm hiệu dụng / heSo phẩm gốc)^số mũ này; linh lực, bị động vẫn nhân đủ tỉ lệ. 1 = như cũ (gốc Thiên → Thần ×1,875), 0 = chỉ gỡ trần như đồ thường. 1 → 0,5 (2026-11-06, docs/can-bang/ban-menh-the-tu-ngu-linh.md). Tăng: Dưỡng giai mạnh uy hơn. |
| `natal.NATAL_BLOOD_SACRIFICE_POWER` | `2` | Tế huyết: uy nhân, khí huyết hiện tại đốt, sàn khí huyết (tỉ lệ) để dùng được. Uy 2,5 → 2 (2026-11-06). |
| `natal.NATAL_BLOOD_SACRIFICE_HP` | `0.08` |  |
| `natal.NATAL_BLOOD_SACRIFICE_MIN_HP` | `0.25` |  |
| `natal.NATAL_DAMAGE_YEARS` | `0.5` | Bản mệnh tổn: số năm (6 tháng game) và thời gian chữa bằng bế quan. |
| `natal.NATAL_MEND_YEARS` | `0.25` |  |
| `natal.NATAL_DAMAGE_REALM_GAP` | `1` | Thua địch hơn mình từ ngần này đại cảnh giới thì bản mệnh tổn ngoài trận. |
| `natal.NATAL_BREAK_CHANCE` | `0.5` | Phá bảo trong trận (gdd 56 §5.2): tỉ lệ trúng gốc (nhân thần thức hai bên), số lượt bản mệnh tổn, khí huyết tối đa chủ hộc. |
| `natal.NATAL_BREAK_TURNS` | `3` |  |
| `natal.NATAL_BREAK_HP` | `0.15` |  |
| `natal.NATAL_BREAK_INJURY` | `1` | Bậc thương thế cộng thêm khi trận kết thúc (gdd 51), mỗi lần Phá bảo trúng. |
| `natal.ENEMY_NATAL_CHANCE` | `{"lau_la":[0,0,0,0,0,0],"thuong":[0,0,0,0.05,0.12,0.2],"tinh_anh":[0,0,0,0.3,0.55,0.8],"boss":[0,0,0,0.5,0.8,1]}` | Tỉ lệ tu sĩ / phi nhân có bản mệnh theo hạng và cảnh giới địch (Phàm Nhân → Hóa Thần); từ Kết Đan. Tăng: hay gặp địch có bản mệnh hơn. |
| `natal.ENEMY_NATAL_ELITE` | `[0,0,0,0.7,0.9,1]` | Như trên cho NPC siêu mạnh (elite); `MucDich` không có elite. |
| `natal.ENEMY_NATAL_ATTACK_SHARE` | `0.75` | Tu sĩ có bản mệnh: tỉ lệ là pháp bảo công (có chiêu), còn lại là bảo vật nội tại. |
| `natal.ENEMY_NATAL_TIER` | `{"lau_la":[0,0],"thuong":[0,1],"tinh_anh":[1,2],"boss":[2,3]}` | Khoảng tầng (0–3) theo hạng; elite lấy như boss. Tăng: bản mệnh địch xịn hơn (hệ số, ô văn, hồi chiêu). |
| `natal.ENEMY_NATAL_RUNE_LEVEL` | `{"lau_la":0,"thuong":0,"tinh_anh":1,"boss":1}` | Cấp văn (0–2 = cấp 1–3) theo hạng. |
| `natal.ENEMY_NATAL_REPLACES` | `{"lau_la":false,"thuong":false,"tinh_anh":false,"boss":false}` | Cờ theo hạng, `true`: bản mệnh thay một món trong bộ thay vì thêm. Dùng nếu đo thấy hạng đó quá khó. |
| `natal.ENEMY_NATAL_BEAST_UY` | `[0,0.05,0.1,0.15]` | Yêu đan bản mệnh (phi nhân): uy chiêu nâng thêm theo tầng 0–3, cộng ngoài văn. |
| `natal.ENEMY_NATAL_BANNED_RUNES` | `["van.phuc_van","van.tinh_tam","van.troi"]` | Văn không đưa vào pool địch: Phúc Vận, Tĩnh Tâm (vô tác dụng trong trận), Trói (chưa qua kháng khống chế, gdd 57 §5). |
## nurture

| Khóa | Giá trị | Ghi chú |
|---|---|---|
| `nurture.STASH_MAX` | `10` | Số món tối đa trong hành trang một người thân (không tính `bag`). |
| `nurture.TAKE_BACK_AFFINITY` | `-3` | Hảo cảm khi người chơi lấy lại món đã cho. |
| `nurture.TAKE_BACK_SOON_AFFINITY` | `-15` | Hảo cảm khi đòi lại món vừa cho chưa tới `TAKE_BACK_SOON_YEARS` năm (cho rồi đòi, mất mặt người nhận; chống dùng người thân làm kho gửi đồ). |
| `nurture.TAKE_BACK_SOON_YEARS` | `5` |  |
| `nurture.KIN_FIND_CHANCE` | `0.2` | Mỗi nhịp (`BEAT_YEARS`), người thân đủ điều kiện ra một món tự kiếm với xác suất này. |
| `nurture.KIN_FIND_AGE` | `16` | Tuổi tối thiểu để tự kiếm đồ. |
| `nurture.SECT_ISSUE_GRADE_BONUS` | `1` | Nội môn trở lên được tông phát món phẩm cao hơn chừng này bậc (trần chuẩn cảnh giới). |
| `nurture.TEACH_YEARS` | `[0.5,1,2,3,4]` | Thời gian truyền công (năm) theo phẩm công pháp, thứ tự Hoàng · Huyền · Địa · Thiên · Tiên (phẩm 1 Phàm → 8 Nghịch Thiên; phẩm thấp hơn Hoàng tính như Hoàng). |
| `nurture.TEACH_CHANCE` | `{"vo":0.3,"kem":0.4,"pham":0.5,"kha":0.7,"thien_tai":0.85,"thien_kieu":0.95}` | Xác suất lĩnh hội theo phẩm chất người học. |
| `nurture.TEACH_OFF_SCHOOL` | `0.7` | Công pháp khác phái người học (đã có phái) nhân xác suất lĩnh hội. |
| `nurture.TEACH_AFFINITY` | `5` | Hảo cảm khi truyền công thành / không thành. |
| `nurture.TEACH_FAIL_AFFINITY` | `2` |  |
| `nurture.TEACH_EASY` | `0.8` | Mức hiện chữ khả năng lĩnh hội: dễ từ ngưỡng này, khó dưới ngưỡng thấp. |
| `nurture.TEACH_HARD` | `0.5` |  |
| `nurture.GUARD_WAIT` | `3` | Chờ hộ pháp tối đa bấy nhiêu năm kể từ lúc gửi thư. |
| `nurture.GUARD_TIME` | `0.5` | Hộ pháp tốn bấy nhiêu năm. |
| `nurture.GUARD_BONUS` | `0.15` | Cộng vào tỉ lệ xung kích khi có hộ pháp. |
| `nurture.GUARD_DEATH_FACTOR` | `0.5` | Hệ số tử vong khi trượt có hộ pháp. |
| `nurture.GUARD_AFFINITY` | `8` | Hảo cảm khi hộ pháp thành. |
| `nurture.GUARD_MIN_TARGET` | `2` | Đại cảnh giới đích tối thiểu để chờ hộ pháp (2 = Trúc Cơ). |
## obstacle

| Khóa | Giá trị | Ghi chú |
|---|---|---|
| `obstacle.OBSTACLE_SIGN_WEIGHT` | `4` | Nhân trọng số rút chướng khi nhân vật có dấu hiệu của chướng đó (gdd 13 §16.2). Tăng: chướng rút ra hợp đời nhân vật hơn. |
| `obstacle.OBSTACLE_WEIGHT` | `4` | Đạo Diễn nhân trọng số sự kiện tag `chuong` trùng chướng đang mang (gdd 13 §16.3), nhân chung với ×`CO_DUYEN_WEIGHT_AT_GATE`. Tăng: chuyện phá chướng gặp dày hơn. |
| `obstacle.OBSTACLE_WIN_HP` | `0.2` | Tử chướng: thắng trận khi khí huyết cuối trận dưới tỉ lệ này thì phá chướng (gdd 13 §16.3a). Tăng: dễ phá hơn. |
| `obstacle.OBSTACLE_SIGNS` | `{"killDeed":[0,2,4,9,12,15],"wins":[0,6,9,22,26,30],"stone":[0,6,6,4,3,3],"insights":[0,4,7,8,9,10],"insightStat":[0,18,24,30,36,42],"unbeatenWins":[0,1,5,10,12,14]}` | Mốc dấu hiệu theo cảnh giới (gdd 13 §16.2). Chốt theo lần đo 2026-11-24 (§16.9, `npm run bot -- --obstacle`): mỗi dấu hiệu bật ở khoảng 1/4 – 1/3 nhân vật của tầng đó. - `killDeed`: tổng `fame.self` của dấu `sat + vo + tru_ma` (Sát chướng); `wins`: số trận thắng (Sát chướng, Ngã chướng khi chưa bại trận nào). - `stone`: linh thạch ≥ bội số này × L của cảnh giới (`linhThachPhi`; Tham chướng), nên tự co theo thang tiền từng tầng. - `insights`: số ngộ ý đã lĩnh (Tri kiến chướng); `insightStat`: ngộ tính gốc. - `fameRank` (Danh chướng) và `visitedMax` (Trần chướng) không đổi theo tầng nên là hằng ở dưới. |
| `obstacle.OBSTACLE_FAME_RANK` | `2` | Danh chướng: bậc tiếng ở nước đang đứng từ mức này (2 = nổi danh). |
| `obstacle.OBSTACLE_VISITED_MAX` | `1` | Trần chướng: số nước đã đặt chân tới không quá chừng này. |
| `obstacle.OBSTACLE_AGE_SHARE` | `0.75` | Tử chướng: tuổi từ tỉ lệ này của thọ nguyên tối đa (hoặc đang trọng thương). |
| `obstacle.ENLIGHTENMENT_PASSIVE_KEYS` | `["khi_huyet","ho_the","khang_tam_ma","toc_do","dot_pha","an_tuc","tho"]` | Khóa mà một ngộ có thể cộng vào: chỉ số (`chi_so.<tên>`), bị động có sẵn (`PassiveKey`) hoặc thọ (cộng % thọ gốc, không qua luân hồi). |
| `obstacle.ENLIGHTENMENT_VALUE` | `{"chi_so":[0,1,1,2,2,3],"khi_huyet":[0,0.02,0.03,0.04,0.05,0.06],"ho_the":[0,0.01,0.015,0.02,0.025,0.03],"khang_tam_ma":[0,0.03,0.04,0.05,0.06,0.08],"toc_do":[0,0.03,0.04,0.05,0.06,0.08],"dot_pha":[0,0.01,0.015,0.02,0.025,0.03],"an_tuc":[0,4,6,8,10,12],"tho":[0,0.02,0.03,0.04,0.05,0.06]}` | Độ mạnh ngộ theo cảnh giới của ải (gdd 13 §16.4), chỉ số = đại cảnh giới 0..5. Mỗi ngộ ngang bị động một món trang bị đúng tầng; phần trăm ghi dạng phân số (0,02 = 2%), `chi_so` và `an_tuc` cộng thẳng. Số đề xuất, chỉnh khi đo. Tăng: ngộ đáng giá hơn. |
## path

| Khóa | Giá trị | Ghi chú |
|---|---|---|
| `path.PATH_SHARE` | `0.3333333333333333` | Tỉ phần ô của mảnh tà trong ô mảnh thông từ mức này thì lưới là đường tà. Giảm: ít đồ tà đã thành tà tu. |
| `path.PATH_SHIFT_YEARS` | `[5,5,10,20,40,60]` | Năm tu luyện / bế quan giữ lưới đường mới để chuyển đạo, theo cảnh giới (Phàm Nhân … Hóa Thần). Tăng: đổi đường khó hơn. |
| `path.HEART_DEMON_TIERS` | `[20,40,70]` | Ba mốc tâm ma của chính đạo (tâm bất an, ma chướng, tâm ma nhập thể). |
| `path.HEART_DEMON_SPEED_AT_TOP` | `0.85` | Tốc độ tu khi tâm ma từ mốc cuối. Giảm: tâm ma nặng tu chậm hơn. |
| `path.CONTROL_BASE` | `30` | Trần khống ma = nền + mỗi cảnh giới + bản tâm. Tăng: giữ được nhiều ma niệm hơn. |
| `path.CONTROL_PER_REALM` | `10` |  |
| `path.ERODE` | `0.2` | Mỗi điểm ma niệm nạp vào bào chừng này bản tâm. Tăng: nạp ma niệm hại dây cương hơn. |
| `path.RESTRAIN` | `3` | Mỗi điểm bản tâm tăng nén chừng này ma niệm. Tăng: giữ bản tâm hạ ma niệm mạnh hơn. |
| `path.DEMON_POWER` | `0.03` | Chiêu tà mạnh thêm chừng này mỗi 10 ma niệm (tới trần). |
| `path.DEMON_CULTIVATION_DIV` | `400` | Tốc độ tu × (1 + ma niệm / chừng này), ma niệm kẹp ở trần. Giảm: ma niệm tu nhanh hơn. |
| `path.OVER_CAP_RATE` | `0.02` | Đột phá: mỗi điểm ma niệm vượt trần trừ chừng này tỉ lệ. |
| `path.LOSE_CONTROL_PER` | `0.02` | Mỗi điểm ma niệm vượt trần thêm chừng này xác suất mất kiểm soát đầu lượt, tới trần LOSE_CONTROL_MAX. |
| `path.LOSE_CONTROL_MAX` | `0.5` |  |
| `path.OVER_CAP_GAIN` | `0.25` | Chiêu `nap` nạp phần vượt trần chỉ tính chừng này. Giảm: đánh hăng khó đẩy ma niệm lên quá trần. |
| `path.NAP_UY` | `0.3` | Chiêu `nap` (nhập ma) được phép uy cao hơn chừng này so với chiêu cùng phẩm (validator). |
| `path.BURN_UY` | `0.02` | Chiêu `dot` (đốt ma niệm): uy × (1 + n × BURN_UY). |
| `path.MA_HOA_AT` | `0.8` | Chiêu `ma_hoa` bật hiệu ứng ma hóa khi ma niệm từ tỉ lệ này của trần. |
| `path.LIFESTEAL_BASE` | `0.1` | Phái huyết: chiêu tà hút máu nền + mỗi 10 ma niệm; ma hóa nhân đôi. |
| `path.LIFESTEAL_PER_10` | `0.01` |  |
| `path.MA_HOA_LEECH_MULT` | `2` |  |
| `path.SCHOOL_PER_10` | `0.01` | Phái độc / hợp hoan: độc mạnh thêm, tỉ lệ khống chế thêm chừng này mỗi 10 ma niệm. |
| `path.MA_HOA_POISON_TURNS` | `2` | Ma hóa phái độc: độc thêm lượt; hợp hoan: khống chế thêm lượt; thi: con thi hồi tỉ lệ khí huyết tối đa; hồn: Hồn ấn giữ chừng này lượt. |
| `path.MA_HOA_CONTROL_TURNS` | `1` |  |
| `path.MA_HOA_THI_HEAL` | `0.1` |  |
| `path.MA_HOA_MARK_TURNS` | `3` |  |
| `path.BLOOD_REFINE_TU_VI` | `2` | Huyết luyện: phái huyết kết liễu thì tu vi rơi nhân chừng này. |
| `path.MA_KHI_FROM_DEMON` | `0.5` | Ma khí = 100 × tỉ phần tà của lưới + (tà tu) ma niệm × hệ số này. |
| `path.DETECT_PLACE_FACTOR` | `{"hoang_da":0.1,"thon":0.1,"tran":0.3,"thanh":0.6,"kinh_do":0.9,"tong_mon":1,"chua":1.2,"quan_ai":0.8}` | Hệ số phép thử theo nơi: hoang dã đất chính đạo, thôn, trấn, thành, kinh đô, sơn môn chính đạo, chùa. Tăng: dễ bị nhận ra hơn. |
| `path.RIGHTEOUS_DETECT_RATE` | `0.5` | Nơi tà phái soi người chính đạo (gdd 47 §10 B4): cùng công thức và hệ số nơi như lộ ma khí, nhân thêm hệ số này. Tăng: người chính đạo vào nơi tà hay bị gây sự hơn. |
| `path.DETECT_REALM_STEP` | `0.1` | Mỗi đại cảnh giới hơn cảnh giới vùng trừ chừng này xác suất bị nhận ra. |
| `path.DETECT_MAX` | `0.8` | Trần xác suất bị nhận ra một lần vào. |
| `path.EXPOSED_YEARS` | `10` | Nơi đã lộ nhớ mặt chừng này năm: vào lại là bị đánh ngay. |
| `path.EXPOSE_REP` | `5` | Danh vọng mất với thế lực quản vùng mỗi lần lộ. |
| `path.HIDE_RANKING_AT` | `30` | Liễm tức từ chừng này thì giấu được tu vi, không lên Thiên Kiêu Bảng (§4.4). |
| `path.CONCEAL_HUNT_SCALE` | `50` | Truy nã / truy đuổi nhân 1 / (1 + liễm tức / chừng này): liễm tức 20 còn ~71%, 45 ~53%, 90 ~36% (§4.6). |
| `path.HEART_DEMON_EVENT_CHANCE` | `[0.1,0.2,0.35]` | Xác suất sự kiện tâm ma theo mốc (tâm bất an, ma chướng, tâm ma nhập thể) mỗi lần bế quan / tu luyện từ HEART_DEMON_EVENT_YEARS năm. |
| `path.HEART_DEMON_EVENT_YEARS` | `10` |  |
| `path.TEMPLE_CALM` | `15` | Tĩnh tâm ở chùa: tâm ma giảm max(TEMPLE_CALM, TEMPLE_CALM_SHARE × tâm ma), cúng linh thạch theo cảnh giới (Phàm Nhân … Hóa Thần), mỗi chừng này năm một lần. |
| `path.TEMPLE_CALM_SHARE` | `0.25` | Tĩnh tâm ở chùa: phần tâm ma hiện có được gỡ khi tâm ma cao. Tăng: tâm ma nặng gỡ nhanh hơn. |
| `path.TEMPLE_COST` | `[30,100,300,1000,3000,10000]` |  |
| `path.TEMPLE_COOLDOWN` | `10` |  |
| `path.MASTER_SUPPRESS` | `0.5` | Sư phụ áp chế: tâm ma nhân (1 − hệ số này), mỗi đại cảnh giới một lần. |
| `path.PENANCE_YEARS` | `3` | Khổ tu sám hối (gdd 46 §2.2b): ngồi chừng này năm không tu luyện, nghiệp giảm max(PENANCE_KARMA, PENANCE_SHARE × nghiệp). |
| `path.PENANCE_KARMA` | `10` |  |
| `path.PENANCE_SHARE` | `0.3` |  |
| `path.DEED_KARMA_PER_WEIGHT` | `2` | Hành thiện tiêu nghiệp (gdd 46 §2.2b): mỗi điểm nặng của việc thiện (dấu `hiep` / `tru_ma`) tiêu chừng này nghiệp, mỗi năm không quá DEED_KARMA_YEAR_CAP. |
| `path.DEED_KARMA_YEAR_CAP` | `5` |  |
| `path.SLAY_DEMON_REALM` | `4` | Trảm tâm ma: từ cảnh giới này, tâm ma tối thiểu, T = tâm ma × hệ số; mỗi chừng này năm một lần. |
| `path.SLAY_DEMON_MIN` | `20` |  |
| `path.SLAY_DEMON_T` | `1.2` |  |
| `path.SLAY_DEMON_COOLDOWN` | `20` |  |
| `path.SLAY_WIN_DAO_TAM` | `5` | Trảm thắng: đạo tâm +; thua: tâm ma +, thương thế ít nhất mức này. |
| `path.SLAY_LOSE_DEMON` | `10` |  |
| `path.SLAY_LOSE_INJURY` | `2` |  |
| `path.SUPPRESS_YEARS` | `10` | Mỗi chừng này năm bế quan trấn ma: bản tâm +1. Tu vi bế quan × SUPPRESS_SPEED. |
| `path.SUPPRESS_SPEED` | `0.7` |  |
| `path.DUAL_GAIN` | `0.05` | Song tu với đạo lữ: mỗi bên tu vi + tỉ lệ này của tu vi tiểu cảnh giới; mảnh hợp hoan thông thì phần người chơi ×DUAL_HOP_HOAN. |
| `path.DUAL_HOP_HOAN` | `2` |  |
| `path.DUAL_AFFINITY` | `5` |  |
| `path.DUAL_COOLDOWN` | `5` |  |
| `path.DRAIN_MIN_AFFINITY` | `60` | Thải bổ người quen: hảo cảm tối thiểu, tu vi được (× hệ số cảnh giới), ma niệm +, hảo cảm −, xác suất thế lực họ biết mà ghi thù. |
| `path.DRAIN_GAIN` | `0.1` |  |
| `path.DRAIN_DEMON` | `2` |  |
| `path.DRAIN_AFFINITY` | `15` |  |
| `path.DRAIN_FEUD` | `0.25` |  |
| `path.DRAIN_COOLDOWN` | `5` |  |
| `path.DRAIN_GLOBAL_COOLDOWN` | `3` | Năm giữa hai lần thải bổ người quen, chung mọi người (chống xoay vòng nhiều người để năm nào cũng thải bổ). |
| `path.DRAIN_DEFEATED` | `0.15` | Thải bổ kẻ bại trận ở bước xử trí: tu vi được, ma niệm +. |
| `path.DRAIN_DEFEATED_DEMON` | `1` |  |
| `path.DRAIN_DEFEATED_COOLDOWN` | `1` | Năm giữa hai lần thải bổ kẻ bại trận (chung mọi kẻ địch, chống cày địch sinh vô hạn). |
| `path.DRAIN_REALM_CLAMP` | `[0.5,1.5]` | Hệ số cảnh giới thải bổ (cảnh giới họ / cảnh giới mình) kẹp trong khoảng này. |
| `path.DRAIN_DEMON_DIV` | `200` | Phái hợp hoan: thải bổ được thêm ma niệm / chừng này. |
## pity

| Khóa | Giá trị | Ghi chú |
|---|---|---|
| `pity.PITY_SOFT` | `1` | Từ điểm xui này tỉ lệ bắt đầu nhích (đã trượt chừng bằng số lượt trung bình). Tăng: pity tới muộn hơn. |
| `pity.PITY_HARD` | `2.5` | Tới điểm xui này thì chắc trúng (gấp 2,5 lần số lượt trung bình). Giảm: pity chắc hơn. |
| `pity.PITY_SAINT_EGG_WEIGHT` | `10` | Hệ số cộng điểm của nhóm `saint_egg`: mỗi quả trứng quý trượt cộng `p × hệ số` (p tối đa 1% nên cộng thẳng thì cả đời không chạm mốc). |
| `pity.PITY_BY_GROUP` | `{}` | Ghi đè `PITY_SOFT` / `PITY_HARD` riêng từng nhóm; nhóm không ghi dùng số chung. |
## rebirth

| Khóa | Giá trị | Ghi chú |
|---|---|---|
| `rebirth.DIEM_SAN` | `3` | Kiếp nào cũng ít nhất chừng này điểm (§2). Tăng: kiếp yểu vẫn tích được nhiều. |
| `rebirth.ISLAND_START_CHANCE` | `0.1` | Xác suất điểm xuất phát bốc trúng đảo khi trong nước có cả đảo lẫn đất liền (đảo phải qua đò mới đi được). Tăng: khởi đầu ở đảo thường hơn. |
| `rebirth.GIVE_UP_MIN_REALM` | `2` | Tán công dưới đại cảnh giới này (2 = Trúc Cơ) chỉ còn điểm lần đầu: không cảnh giới, sàn, ×1,2 (gdd 15 §12.1). Tăng: chặn tán công farm điểm gắt hơn. |
| `rebirth.THUONG_NGAU_NHIEN` | `0.2` | Thưởng chế độ Ngẫu nhiên: không dùng quyền chọn nào (gdd 08). Tăng: ngẫu nhiên lời hơn chọn tay. |
| `rebirth.PHAM_CHAT_DIEM` | `{"thuong":2,"hoan_my":5}` | Điểm cộng cho phẩm chất đột phá Thượng / Hoàn Mỹ ở đại cảnh giới 1; mỗi đại cảnh giới sau nhân thêm hệ số này. |
| `rebirth.PHAM_CHAT_DIEM_NHAN` | `2` |  |
| `rebirth.PHAM_KY_UC_MAX` | `5` | Công pháp xuất thân Chuyển thế nhớ lại được: phẩm tối đa. |
| `rebirth.GIA_XAC_NHAN` | `50` | Món từ chừng này điểm thì HUD hỏi xác nhận trước khi mua. |
| `rebirth.IMMORTAL_CARRY_BASE` | `1` | Số món bất diệt mặc định và số ô tối đa mua thêm bằng điểm luân hồi. |
| `rebirth.IMMORTAL_CARRY_UPGRADES` | `3` |  |
| `rebirth.LINH_THACH_NAC` | `[0,20,50,100,200,350]` | Linh thạch khởi đầu theo nấc Hành trang. |
| `rebirth.LIFESPAN_BONUS_PER_LEVEL` | `0.04` | Phần trăm thọ gốc cộng thêm mỗi nấc Thọ ở Bến. |
| `rebirth.LIFESPAN_BONUS_LEVELS` | `7` | Số nấc Thọ tối đa và số năm mỗi nấc đã cộng trong save cũ (chỉ dùng migration). |
| `rebirth.LEGACY_LIFESPAN_PER_LEVEL` | `5` |  |
| `rebirth.O_TUI_MOI_NAC` | `2` | Ô túi cộng thêm mỗi nấc Túi. |
| `rebirth.REINCARNATION_SPEED_BONUS` | `[0,0.1,0.2,0.3,0.4,0.5,0.75,1]` | Túc tuệ theo nấc, nhân sau nén tốc độ; nấc 0 chưa mua. |
| `rebirth.DI_THE_NAC` | `[1,1.5,2,2.5,3]` | Hệ số dị thể theo nấc. |
| `rebirth.BREAKTHROUGH_BONUS_PER_LEVEL` | `0.02` | Tỉ lệ đột phá cộng thêm mỗi nấc Đạo tâm (gdd 15 §12.4). Tăng: Đạo tâm mạnh hơn. |
| `rebirth.BREAKTHROUGH_BONUS_MAX_LEVEL` | `3` | Số nấc Đạo tâm tối đa. |
## sect

| Khóa | Giá trị | Ghi chú |
|---|---|---|
| `sect.CAP_BAC` | `["Tạp dịch","Ngoại môn","Nội môn","Chân truyền","Trưởng lão"]` | Tên bậc trong sư môn của người chơi, thấp tới cao (gdd 14 §3). |
| `sect.PHAM_CAP_BAC` | `[0,2,4,5,5]` | Phẩm cao nhất đổi được theo cấp bậc (§5.1): Nội môn Địa (đồ Trúc Cơ), Chân truyền và Trưởng lão Thiên. Tăng: bậc đó đổi được món phẩm cao hơn. |
| `sect.PHAM_TANG` | `{"mon_phai":3,"tong_mon":4,"dai_tong_mon":5}` | Phẩm cao nhất đổi được theo tầng tông (§5.1). |
| `sect.HEIRLOOM_TOP_GRADE` | `6` | Đồ trấn phái (`thuoc`, gdd 90 §4.2) từ phẩm này trở lên (Tiên) chỉ Trưởng lão đổi được; thấp hơn: bậc theo phẩm như món thường (`PHAM_CAP_BAC`), tối thiểu Nội môn, trên trần tầng thì Chân truyền. Tăng: nhiều món hơn mở ở Chân truyền. |
| `sect.VARIANT_ELEMENT_BY_SECT_ELEMENT` | `{"kim":"loi","moc":"phong","thuy":"bang","tho":"am"}` | Hệ biến dị tông bày thêm theo hệ chủ tu (Tàng Kinh Các / bảo khố): tông có hệ khóa (key) bày thêm công pháp / pháp khí mang hệ giá trị (Kim → Lôi, Mộc → Phong, Thủy → Băng, Thổ → Âm; Hỏa không có). Tông nhiều hệ thì thêm theo từng hệ. Xóa dòng: tông hệ đó thôi bày thêm. |
| `sect.HEIRLOOM_SEIZE_REP_LOSS` | `5` | Danh vọng mất với đại tông cùng phái khi người chơi diệt một nơi và đoạt bí truyền của nó (gdd 90 §4.3). Tăng: diệt tông tốn tiếng hơn. |
| `sect.HEIRLOOM_REDEEM_RATE` | `0.5` | Chuộc bí truyền đang mượn khi xin xuống núi (gdd 90 §4.3): mỗi món tốn chừng này × giá đổi cống hiến hiện tại, cộng vào phí xuống núi. Tăng: chuộc đắt hơn. |
| `sect.TIEN_CU_HAO_CAM` | `85` | Sư phụ phải đạt chừng này hảo cảm mới tiến cử. Tăng: khó xin tiến cử hơn. |
| `sect.SECT_GROUND_BONUS` | `{"mon_phai":{"hp":1.15,"power":1.1},"tong_mon":{"hp":1.25,"power":1.15},"dai_tong_mon":{"hp":1.35,"power":1.2}}` | Hộ sơn đại trận (địa lợi, gdd 14 §20.2): người của tông chủ nhà trong trận `ho_son` nhân khí huyết (`hp`) và sức đánh (`power`: pháp lực, uy chiêu) theo tầng tông. Người viện tông khác không hưởng. Tăng: công phá khó hơn. |
| `sect.SIEGE_YIELD_CHANCE` | `[0,0.5,1]` | Uy áp mở đường (gdd 14 §20.3): xác suất người dẫn đợt chặn tự lùi theo độ chênh đại cảnh giới (người chơi − người dẫn, chỉ số = độ chênh, kẹp chỉ số cuối). Chênh 0 không bao giờ lùi, chênh 1 nửa số lần, chênh 2 trở lên luôn lùi. Tăng: dễ lùi hơn. |
| `sect.SECT_ADMISSION_FLOOR` | `{"mon_phai":1,"tong_mon":2,"dai_tong_mon":3}` | Sàn cấp nền phép thử tuyển đồ theo tầng sơn môn. |
| `sect.HAN_VANG` | `[[10,15],[20,30],[30,50],[60,100],[null,null]]` | Hạn nhắc / xóa tên (năm) theo cấp bậc; Trưởng lão chỉ có nghĩa vụ qua sự kiện. Tăng: được vắng lâu hơn. |
| `sect.HAN_VANG_CANH_GIOI` | `[1,1,1,2,4,8]` | Hạn vắng nhân theo đại cảnh giới (theo tỉ lệ thọ nguyên so với Trúc Cơ): cảnh giới cao bế quan lâu hơn. Tăng: được vắng lâu hơn. |
| `sect.HAN_VANG_NGHIEM` | `0.7` | Kiếm tông nghiêm hơn: hạn vắng nhân hệ số này. Giảm: nghiêm hơn nữa. |
| `sect.LEAVE_FEE_PER_RANK` | `50` | Cống hiến cần có để xin xuống núi êm đẹp: mỗi bậc (bậc + 1) tính chừng này (nhân hệ số cống hiến). |
| `sect.DANH_VONG_TONG` | `{"vao":10,"thang":5,"phan":-60}` | Danh vọng theo đường tông môn: bái nhập +10, mỗi bậc thăng +5, phản môn rơi xuống Tử thù. |
| `sect.SWORD_REDEEM_DISCOUNT` | `0.7` | Kiếm Tông: món có tag kiếm đổi bằng hệ số giá này. Giảm: rẻ hơn. |
| `sect.PILL_REDEEM_DISCOUNT` | `0.6` | Đan Hà: đan dược / bí phương luyện đan đổi bằng hệ số giá này. |
| `sect.MIN_REDEEM_PRICE` | `5` | Giá đổi tối thiểu một món (cống hiến). |
| `sect.RANK_REDEEM_FACTOR` | `[1,1,0.9,0.8,0.7]` | Hệ số giá cống hiến theo bậc Tạp dịch … Trưởng lão (cộng dồn với đặc ân đại tông). Giảm: bậc đó đổi rẻ hơn. |
| `sect.BLOOD_SECT_WIN_MERIT` | `5` | Huyết Sát Tông: mỗi trận thắng cộng chừng này cống hiến (nhân hệ số cống hiến). |
| `sect.BUDDHA_SIN_PENALTY` | `-10` | Kim Cương Tự: kết liễu người phạm sát giới thì trừ chừng này cống hiến (nhân hệ số cống hiến). |
| `sect.LINH_MACH_PRICE` | `30` | Giá bế quan ở linh mạch mỗi LINH_MACH_BASE_YEARS năm (cống hiến, không nhân hệ số cống hiến theo cảnh giới). |
| `sect.LINH_MACH_PRICE_PER_RANK` | `0.1` | Giá linh mạch tăng thêm mỗi cấp bậc (tỉ lệ trên giá gốc). Đặt 0: giá cố định. |
| `sect.LINH_MACH_BASE_YEARS` | `5` | Số năm mặc định mỗi lần bế quan linh mạch, cũng là đơn vị tính giá. |
| `sect.LINH_MACH_SPEED_BY_RANK` | `[1,1.1,1.3,1.4,1.5]` | Hệ số tu luyện ở linh mạch theo bậc Tạp dịch … Trưởng lão (Nội môn nhảy rõ để lên bậc thấy được). Tăng: bậc đó tu nhanh hơn. |
| `sect.LINH_MACH_MAX_MILESTONE_BY_RANK` | `[3,3,4,4,4]` | Mốc bế quan dài nhất ở linh mạch theo bậc (mốc của cảnh giới, gdd 25). Ngoại môn như chỗ ngồi sơn môn; Nội môn trở lên ngồi lâu hơn. |
| `sect.TOURNAMENT_REWARD` | `[0,20,50,100,160]` | Cống hiến thưởng theo số trận thắng (0..4), nhân hệ số cống hiến (gdd 14 §15.1). Thắng hết bảng 8 người là 3 trận (100), bảng 16 người là 4 trận (160). |
| `sect.TOURNAMENT_SIZE` | `{"mon_phai":8,"tong_mon":8,"dai_tong_mon":16}` | Số người mỗi bảng đại bỉ theo tầng tông (`DiaDanh.tang`); số vòng = log2. Tăng: bảng dài hơn, đầu bảng khó hơn. |
| `sect.TOURNAMENT_WINNERS_KEEP` | `10` | Giữ bảng đầu bảng của chừng này kỳ gần nhất mỗi tông. |
| `sect.TOURNAMENT_WIN_AFFINITY` | `10` | Người chơi đứng đầu bảng: hảo cảm với mọi người có chức vị đã gặp, và danh vọng thanh của đại tông. |
| `sect.TOURNAMENT_WIN_REPUTATION` | `10` |  |
| `sect.PROMOTION_RETRY_YEARS` | `2` | Khảo hạch thăng Nội môn / Chân truyền (§15.3): thua thì chờ chừng này năm mới khảo lại; thắng thì hảo cảm với đối thủ có tên. |
| `sect.PROMOTION_WIN_AFFINITY` | `5` |  |
| `sect.SECT_BOUNTY_TIERS` | `[-1,0,0,0,1,1]` | Điện nhiệm vụ (gdd 14 §16.1): độ lệch cảnh giới địch so với người chơi, mỗi phần tử một việc (1 dễ / 3 vừa / 2 khó). Thêm phần tử: bảng dài hơn. |
| `sect.SECT_BOUNTY_REACH` | `[1,2,3,4]` | Điện nhiệm vụ không dựng được việc nào trong tầm đi lại thì nới tầm tìm nơi phải tới theo lần lượt các bội này (sơn môn nằm giữa thôn trấn không có hoang dã gần, hay giữa vùng tử địa với người cảnh giới thấp). Tăng: ít tông trống việc hơn, việc xa hơn. |
| `sect.SECT_RANK_BONUS` | `0.1` | Cống hiến của việc điện nhiệm vụ nhân thêm `1 + SECT_RANK_BONUS × capBac`. Tăng: bậc cao làm việc lời hơn. |
| `sect.SECT_OFFERING_RATE` | `0.3` | Cống hiến nhận được = round(giá × hệ số này), tối thiểu 1. Tăng: nộp đồ lợi hơn. |
| `sect.SECT_OFFERING_CAP_PER_YEAR` | `[30,80,200,500,1200]` | Trần cống hiến nhận từ nộp đồ mỗi năm, theo cấp bậc (Tạp dịch … Trưởng lão). Tăng: nộp đồ cày cống hiến nhanh hơn. |
| `sect.SECT_OFFERING_KINDS_BY_SCHOOL` | `{"dan":["dan_duoc","linh_duoc"],"khi":["phap_khi","nguyen_lieu"],"phu":["phu_luc","nguyen_lieu"],"tran":["tran_ban","tran_van","nguyen_lieu"],"kiem":["phap_khi"],"ngu_thu":["yeu_tai"],"khoi_loi":["phap_khi","nguyen_lieu"],"the":["yeu_tai","linh_duoc"],"phat":["linh_duoc"],"am":["phap_khi","linh_duoc"],"ma":["yeu_tai","phap_khi"],"thi":["yeu_tai","phap_khi"],"doc":["linh_duoc","yeu_tai"],"hop_hoan":["dan_duoc","linh_duoc"],"quy":["yeu_tai","phap_khi"]}` | Loại vật bảo khố nhận theo phái của tông; loại công pháp nhận ở mọi tông (`SECT_OFFERING_ALWAYS_KINDS`). Phái tà đạo mới thêm dòng ở đây. |
| `sect.SECT_OFFERING_DEFAULT_KINDS` | `["dan_duoc","linh_duoc"]` | Phái chưa có trong bảng trên thì nhận các loại này. |
| `sect.SECT_OFFERING_ALWAYS_KINDS` | `["cong_phap"]` | Loại nhận ở mọi tông (Tàng Kinh Các thu bí tịch). |
| `sect.SECT_ORDER_TERM_YEARS` | `3` | Mỗi kỳ chừng này năm bảo khố có một đơn (món tông cần, giao từ túi). |
| `sect.SECT_ORDER_RATE` | `0.6` | Cống hiến (cộng cả công tích) khi giao đủ đơn = giá × số lượng × hệ số này; không tính vào trần nộp năm. Tăng: đơn lợi hơn. |
| `sect.SCHOOL_PERK` | `{"mon_phai":{"kindRedeem":0.85,"swordRedeem":0.85,"pillRedeem":0.8,"winMerit":2,"heartDemon":0.75},"tong_mon":{"kindRedeem":0.85,"swordRedeem":0.85,"pillRedeem":0.8,"winMerit":2,"heartDemon":0.75}}` |  |
| `sect.DISCIPLE_REPUTATION_FLOOR` | `-59` | Đang là đệ tử đại tông thì danh vọng thanh đại tông đó không xuống dưới mức này (Lạnh nhạt, gdd 14 §14.6). Phản môn mới rơi xuống `DANH_VONG_TONG.phan`. |
| `sect.SECT_STORAGE_SLOTS` | `[5,10,15,20,30]` | Sức chứa tĩnh thất (số loại vật) theo bậc Tạp dịch … Trưởng lão. Tăng: kho rộng hơn, thêm lý do lên bậc. |
| `sect.SECT_THEFT_MIN_YEARS` | `5` | Vắng ít hơn từng này năm thì đồng môn không động tay. |
| `sect.SECT_THEFT_RATE_PER_YEAR` | `0.02` | Tỉ lệ bị trộm mỗi năm vắng (nhân hệ số bậc). Tăng: mất đồ dễ hơn. |
| `sect.SECT_THEFT_MAX` | `0.4` | Trần tỉ lệ bị trộm (trước hệ số bậc). |
| `sect.SECT_THEFT_RANK_FACTOR` | `[1,1,0,0,0]` | Hệ số tỉ lệ trộm theo bậc: tĩnh thất từ Nội môn có cấm chế, không ai trộm được. |
| `sect.SECT_THEFT_TWO_KINDS_FROM` | `8` | Tĩnh thất từng này loại vật trở lên thì kẻ trộm lấy 2 loại thay vì 1. |
| `sect.ELDER_INVITE_REALM` | `{"mon_phai":4,"tong_mon":4,"dai_tong_mon":5}` | Cảnh giới tối thiểu được mời làm Trưởng lão theo tầng tông (Nguyên Anh; đại tông Hóa Thần). Tăng: khó được mời hơn. |
| `sect.ELDER_INVITE_REPUTATION` | `40` | Danh vọng tối thiểu với đại tông (môn phái / tông môn không có thanh danh vọng). |
| `sect.ELDER_INVITE_TAM_MA` | `{"chinh":{"max":15},"ma":{"min":20},"ta":{"min":12}}` | Tâm ma theo đường lối tông: chính đạo đòi tâm ma thấp (`max`), ma / tà đạo đòi có tâm ma (`min`: người đạo tâm quá sạch họ không tin). Tăng `max`: chính đạo dễ nhận hơn. Tăng `min`: ma / tà khó nhận hơn. |
| `sect.ELDER_INVITE_TAM_MA_SHIFT` | `{"nghiem_khac":-8,"khoan_dung":10}` | Chỉnh theo tính cách tông (cộng vào ngưỡng tâm ma đã chọn): khắc nghiệt thì chặt hơn, khoan dung thì thoáng hơn. |
| `sect.ELDER_INVITE_GREED_STONES` | `500` | Tông tham lam đòi người mời có sẵn chừng này linh thạch làm lễ ra mắt (không bị trừ). |
| `sect.SECT_DEFENSE_WAVE_BONUS` | `10` | Mỗi đợt người chơi thắng ở chuỗi giữ núi: cộng chừng này điểm sức cho bên bị vây ở kết cục mặc định. |
| `sect.SECT_DEFENSE_MERIT` | `{"mon_phai":60,"tong_mon":120,"dai_tong_mon":240}` | Cống hiến (gốc, nhân hệ số cấp bậc của người chơi như `cong_hien: { theo_canh_gioi: true }`) khi giữ núi / xuất chinh thắng, theo tầng tông của người chơi (≈ gấp 3 việc tông lớn nhất). |
| `sect.SECT_CALL_IGNORE_MERIT` | `{"mon_phai":20,"tong_mon":40,"dai_tong_mon":80}` | Cống hiến (gốc) mất khi không về giữ núi (≈ gấp 1 việc tông lớn nhất), theo tầng tông. |
| `sect.SECT_CALL_IGNORE_AFFINITY` | `-10` | Không về giữ núi: sư phụ và tông chủ giảm hảo cảm chừng này. Giữ núi thắng: tông chủ tăng chừng này. |
| `sect.SECT_DEFENSE_WIN_AFFINITY` | `20` |  |
| `sect.GRAND_WAR_BETRAY_MERIT` | `{"mon_phai":20,"tong_mon":40,"dai_tong_mon":80}` | Chính ma đại chiến (gdd 73 §4): đệ tử giúp phe khác phe tông mình thì mất cống hiến (gốc, nhân hệ số cấp bậc) theo tầng tông. |
| `sect.GRAND_WAR_BETRAY_AFFINITY` | `-10` | Giúp phe khác phe tông mình: sư phụ và tông chủ giảm hảo cảm chừng này. |
| `sect.GRAND_WAR_LOYAL_MERIT` | `{"mon_phai":5,"tong_mon":10,"dai_tong_mon":20}` | Giúp đúng phe tông mình: cống hiến (gốc, nhân hệ số cấp bậc) cộng thêm theo tầng tông. |
| `sect.SECT_CALL_RETREAT_EXCUSE` | `0.5` | Không về giữ núi mà bế quan quá nửa hạn chuyện thì không phạt (tỉ lệ hạn). |
| `sect.SECT_CODE` | `[{"id":"harm_fellow","level":1,"weight":50,"always":true},{"id":"harm_fellow","level":2,"weight":70,"always":true},{"id":"harm_fellow","level":3,"weight":90,"always":true},{"id":"neglect_duty","weight":15,"always":true},{"id":"dodge_trial","weight":10,"always":true},{"id":"vouch","weight":15,"always":true},{"id":"steal_sect","weight":20,"always":false},{"id":"collude_enemy","weight":90,"always":true},{"id":"collude_tribe","weight":8,"always":true},{"id":"collude_tribe","weight":15,"always":true,"scope":"dai:phat"},{"id":"collude_tribe","weight":15,"always":true,"scope":"low:phat"},{"id":"kill_innocent","weight":10,"always":false,"bloc":["chinh"]},{"id":"rob","weight":6,"always":false,"bloc":["chinh"]},{"id":"evil_art","weight":15,"always":false,"bloc":["chinh"]},{"id":"drain","weight":20,"always":false,"bloc":["chinh"]},{"id":"spare_foe","weight":6,"always":false,"bloc":["ma"]},{"id":"flee_duty","weight":10,"always":true,"bloc":["ma"]},{"id":"flee_righteous","weight":8,"always":false,"bloc":["ma"]},{"id":"spare_witness","weight":6,"always":false,"bloc":["ta"]},{"id":"expose_sect","weight":8,"always":false,"bloc":["ta"]},{"id":"precept","weight":30,"always":true,"scope":"dai:phat","acts":["dao_lu","song_tu","thai_bo"]},{"id":"precept","weight":30,"always":true,"scope":"dai:kiem","acts":["thai_bo"]},{"id":"precept","weight":10,"always":true,"scope":"low:phat","acts":["dao_lu","song_tu","thai_bo"]},{"id":"false_accuse","weight":8,"always":true},{"id":"cover_up","weight":10,"always":false},{"id":"lose_member","weight":5,"always":true}]` | Bảng môn quy (§22.2). Sửa `weight` để chỉnh độ nặng; mod thêm / bỏ điều bằng `withBalance` hoặc sửa tại chỗ. |
| `sect.GUILT_SUMMON` | `10` | Tội đạt mức này thì Chấp pháp đường mở án (triệu về núi). Tăng: dung túng hơn. |
| `sect.GUILT_DECAY` | `1` | Mỗi năm tội phai chừng này, chia hệ số `HAN_VANG_CANH_GIOI` của cảnh giới (cảnh giới cao bế quan lâu, không để một lần ngồi xóa sạch). |
| `sect.GUILT_REDEEM` | `4` | 1 tội = chừng này cống hiến (nhân hệ số cống hiến theo bậc) khi chuộc ở Chấp pháp đường. |
| `sect.SENTENCE_BY_GUILT` | `[10,20,35,50,70,90]` | Ngưỡng tổng tội của mức án 1 … 6 (Phạt, Thụ hình, Diện bích, Giáng bậc, Trục xuất, Trục xuất kèm truy nã). |
| `sect.FINE_RATE` | `3` | Phạt cống hiến = tội × chừng này × hệ số cống hiến. |
| `sect.CONFINE_YEARS` | `3` | Diện bích: năm cấm túc = chừng này × `HAN_VANG_CANH_GIOI`; trong đó tu luyện chỉ còn `CONFINE_CULTIVATION` lần tốc độ bế quan. |
| `sect.CONFINE_CULTIVATION` | `0.3` |  |
| `sect.ELDER_FINE` | `200` | Trưởng lão án giáng bậc thì không giáng: diện bích gấp đôi và trừ chừng này cống hiến (nhân hệ số cống hiến). |
| `sect.MERIT_REWARD` | `[{"merit":10,"guiltCut":10,"grant":false,"honor":false,"promote":false},{"merit":30,"guiltCut":null,"grant":true,"honor":false,"promote":false},{"merit":80,"guiltCut":null,"grant":true,"honor":true,"promote":true}]` | Lập công theo mức 1 (công nhỏ) / 2 (công lớn) / 3 (đại công), thưởng: `merit` = cống hiến + công tích gốc (nhân hệ số cống hiến); `guiltCut` = tội bớt (null = về 0 và xóa án treo); `grant` = tông ban đồ (chọn 1 trong 3); `honor` = hiệu công thần; `promote` = thăng bậc sớm. |
| `sect.GRANT_VALUE` | `60` | Món tông ban có giá đổi tối đa ngần này cống hiến gốc (nhân hệ số cống hiến). |
| `sect.HONOR_AFFINITY` | `10` | Hiệu công thần: người trong tông mở đầu hảo cảm cộng chừng này. |
| `sect.ATTENDANTS_BY_RANK` | `[0,0,1,2,3]` | Số hầu cận tối đa theo bậc Tạp dịch … Trưởng lão (đặc quyền, đợt sau dùng). |
| `sect.ATTENDANT_MERIT` | `1` |  |
| `sect.RECOMMEND_YEARS` | `10` |  |
| `sect.RECOMMEND_AFFINITY` | `30` |  |
| `sect.PEAK_SPEED` | `1.6` | Ngọn núi riêng của Trưởng lão: tốc độ bế quan; linh thạch mỗi năm theo tầng tông. |
| `sect.PEAK_STONES` | `{"mon_phai":10,"tong_mon":20,"dai_tong_mon":40}` |  |
| `sect.HALL_SWITCH_YEARS` | `20` | Đổi chức đường được mỗi chừng này năm (nhân hệ số cảnh giới năm). |
| `sect.HALL_PERKS` | `{"law":{"guiltDecay":2},"alchemy":{"discount":0.9,"order":1.25},"forge":{"discount":0.9,"order":1.25},"outer_affairs":{"bounty":1.25,"absence":1.5},"teaching":{"discount":0.9,"affinity":5},"defense":{"siege":1}}` | Đặc quyền chức đường của Trưởng lão (§22.6). `law`: tội phai nhân `guiltDecay`; `alchemy` / `forge`: giá đổi (đan / pháp khí) nhân `discount`, thưởng đơn của tông nhân `order`; `outer_affairs`: cống hiến việc điện nhiệm vụ nhân `bounty`, hạn vắng nhân `absence`; `teaching`: giá Tàng Kinh Các nhân `discount`, người trong tông mở đầu hảo cảm cộng `affinity`. |
| `sect.DUTY_PERIOD_BY_RANK` | `[0,0,20,15,10]` | Nghĩa vụ giao việc (§22.7): kỳ (năm gốc, nhân `HAN_VANG_CANH_GIOI`) theo bậc Tạp dịch … Trưởng lão; hạn làm gốc. |
| `sect.DUTY_DEADLINE` | `5` |  |
| `sect.DUTY_NEED` | `{"bounty":2,"place":2,"order":1,"hall":1,"errand":1}` | Số việc phải xong theo loại (`bounty` điện nhiệm vụ, `place` nơi đặc trưng, `order` đơn của tông, `hall` việc chức đường). |
| `sect.DUTY_BOUNTY_GAP_BY_RANK` | `[0,0,0,1,0]` | Việc điện nhiệm vụ của nghĩa vụ phải có cảnh giới địch ≥ cảnh giới mình + chừng này (Nội môn: Vừa = 0; Chân truyền: Khó = 1), theo bậc. |
| `sect.NPC_VERDICT_CHANCE` | `0.1` | Đồng môn bị xét (§22.8): xác suất mỗi năm tông của người chơi có một vụ. |
| `sect.INCIDENT_GAP` | `3` | Tình huống / thư cách nhau ít nhất chừng này năm (nhân `HAN_VANG_CANH_GIOI`); rút ở sơn môn trúng `INCIDENT_CHANCE`. |
| `sect.INCIDENT_CHANCE` | `0.5` |  |
| `sect.LETTER_CHANCE` | `0.04` | Thư khi vắng: xác suất mỗi năm (chia hệ số cảnh giới); hạn về núi mặc định (năm, nhân hệ số cảnh giới). |
| `sect.LETTER_DEADLINE` | `3` |  |
| `sect.ERRAND_SLOTS` | `[0,1,1,2,2]` | Việc ngoại vụ thêm mỗi năm ở điện nhiệm vụ theo bậc Tạp dịch … Trưởng lão (§23.3). |
| `sect.ERRAND_REACH` | `[1,2.8]` | Đích việc ngoại vụ cách sơn môn trong khoảng này (bội của tầm đi lại, như `FAVOR_DISTANCE` × 2); không có đích hợp thì bỏ cận dưới. |
| `sect.ERRAND_DEADLINE` | `2` | Hạn việc ngoại vụ = thời gian đi ước tính + chừng này năm. |
| `sect.ERRAND_DISTANCE_BONUS` | `0.1` | Cống hiến việc ngoại vụ nhân `1 + ERRAND_DISTANCE_BONUS × số năm đi`, trần × 2. |
| `sect.ERRAND_AMBUSH_CHANCE` | `0.12` | Chặn đường: xác suất mỗi chặng; tối đa chừng này lần mỗi việc. |
| `sect.ERRAND_AMBUSH_MAX` | `2` |  |
| `sect.GUARD_MAX_YEARS` | `5` | Trấn thủ (§23.4): số năm ngồi tối đa (nhân hệ số cảnh giới); tu luyện × hệ số này; xác suất biến cố mỗi năm; tối đa biến cố mỗi lần ngồi; cống hiến gốc mỗi năm. |
| `sect.GUARD_CULTIVATION` | `0.5` |  |
| `sect.GUARD_EVENT_CHANCE` | `0.25` |  |
| `sect.GUARD_EVENT_MAX` | `2` |  |
| `sect.GUARD_MERIT` | `4` |  |
| `sect.DUTY_GUARD_YEARS` | `2` | Nghĩa vụ `guard`: số năm ngồi trấn thủ cộng dồn (nhân hệ số cảnh giới năm). |
| `sect.ALLY_DEATH_CHANCE` | `0.3` | Dẫn người đi (§23.6): xác suất đồng minh ngã trong trận thì chết thật; người thân của người chết giảm hảo cảm chừng này với người chơi. |
| `sect.ALLY_DEATH_AFFINITY` | `15` |  |
| `sect.SECT_REALM_PERIOD` | `[20,30]` | Bí cảnh tông (§23.7): độ dài kỳ [min, max] năm; năm mở đầu kỳ; suất theo tầng tông; công tích kỳ trước để có suất thẳng (nhân hệ số cống hiến); số người dẫn đội; xác suất NPC có suất tử nạn mỗi người. |
| `sect.SECT_REALM_OPEN` | `3` |  |
| `sect.SECT_REALM_SEATS` | `{"mon_phai":3,"tong_mon":5,"dai_tong_mon":8}` |  |
| `sect.SECT_REALM_MERIT` | `40` |  |
| `sect.SECT_REALM_TEAM` | `2` |  |
| `sect.SECT_REALM_NPC_DEATH` | `0.1` |  |
| `sect.EXP_TEAM_MAX` | `3` | Cử đội thám hiểm bí cảnh tông (gdd 81 §4): số người tối đa; tỉ lệ thắng tầng i = `EXP_FLOOR_P[i]` + `EXP_MEMBER_P` mỗi người thêm + `EXP_GEAR_P` mỗi người mang đủ chỗ món có chiêu − `EXP_UNDER_WINDOW` khi đội trưởng dưới cửa sổ cảnh giới của loại; `EXP_RETREAT`: đội rút trước tầng kế khi tỉ lệ thắng tầng đó dưới ngưỡng (mức liều `bold` không rút); `EXP_DEATH` / `EXP_INJURY_YEARS`: khi thua mỗi người chết / người sống bị thương chừng này năm; `EXP_INSIGHT`: qua từ 3 tầng, mỗi người sống có xác suất ngộ (lên một tiểu cảnh giới); `EXP_YEARS`: đội vắng bao lâu. |
| `sect.EXP_FLOOR_P` | `[0.85,0.75,0.65,0.55,0.45]` |  |
| `sect.EXP_MEMBER_P` | `0.05` |  |
| `sect.EXP_GEAR_P` | `0.03` |  |
| `sect.EXP_UNDER_WINDOW` | `0.25` |  |
| `sect.EXP_RETREAT` | `{"careful":0.6,"normal":0.45}` |  |
| `sect.EXP_DEATH` | `0.25` |  |
| `sect.EXP_INJURY_YEARS` | `2` |  |
| `sect.EXP_INSIGHT` | `0.2` |  |
| `sect.EXP_YEARS` | `1` |  |
## social

| Khóa | Giá trị | Ghi chú |
|---|---|---|
| `social.HAO_CAM_HAT` | `{"an_nghia":30,"nhan_duyen":20,"oan_han":-40,"phan_boi":-60}` | Hảo cảm khởi điểm theo loại hạt gieo vào người đó (gdd 10 §10.1). Tăng: hạt ân nghĩa thân sẵn, hạt oán thù hằn sẵn. |
| `social.MOC_HAO_CAM` | `[-100,-50,-20,20,60,100]` | Các mốc hảo cảm (cận dưới mỗi nhãn của `tenHaoCam`), từ thấp lên cao; trần là 100. |
| `social.AFFINITY_MIN` | `-100` | Hảo cảm kẹp trong thang này. |
| `social.AFFINITY_MAX` | `100` |  |
| `social.REPAY_AFFINITY_GAIN` | `5` | Hảo cảm cộng thêm khi trả hết nợ linh thạch cho người đó. Tăng: trả nợ lấy lại lòng tin nhiều hơn. |
| `social.PHAT_QUA_HAN` | `-20` | Quá hạn không trả nợ thì hảo cảm cộng (số âm) chừng này. Giảm: quỵt nợ mất lòng nặng hơn. |
| `social.HAO_CAM_NHUONG` | `40` | Ninh Tam Sinh từ chừng này hảo cảm thì nhường cơ duyên cho người chơi. |
| `social.DU_DUYEN` | `{"tri_ky":15,"ket_nghia":15,"dao_lu":15,"tu_thu":-15,"phan_boi":-15}` | Dư duyên (gdd 10 §8.3): danh phận cuối kiếp → hảo cảm khởi điểm kiếp sau. |
| `social.ROMANCE_MAX_AGE_RATIO` | `0.6` | Tình ý / kết duyên chỉ với người có tuổi không quá phần này thọ nguyên cảnh giới của họ (Phàm Nhân 42, Luyện Khí 72, Trúc Cơ 168…); trung niên vẫn cưới được, mặt lúc chạm trần chừng 42 tuổi nên chưa ra ảnh lão. Tăng: người lớn tuổi hơn cũng thành đạo lữ được. |
| `social.FERTILE_MAX_AGE_RATIO` | `0.4` | Người mẹ còn sinh nở được khi tuổi không quá phần này thọ nguyên cảnh giới của chính họ (Phàm Nhân 28, Luyện Khí 48, Trúc Cơ 112…); cưới muộn thì khó có con. Tăng: mẹ lớn tuổi hơn vẫn có con. |
| `social.SO_BANG_HUU_TOI_DA` | `5` | Tối đa bằng hữu (kể cả tri kỷ, kết nghĩa). |
| `social.SO_KE_THU_CHU_DONG` | `3` | Chỉ ba kẻ thù đầu tiên chủ động; người thứ tư trở đi nằm chờ (gdd 10 §6.2). |
| `social.FOE_GANG_MAX_GAP` | `4` | Kẻ thù kém người chơi tới chừng này tiểu cảnh giới (4 = một đại cảnh) vẫn truy sát nhưng kéo bè; kém hơn nữa thì thôi. Tăng: kẻ yếu hơn vẫn dám tìm tới. |
| `social.GAN_CANH_ABOVE_GAP` | `4` | Biến `the_luc_nguoi` có `gan_canh`: người hơn người chơi tối đa chừng này tiểu cảnh giới vẫn tính là ngang sức (kém tối đa `FOE_GANG_MAX_GAP`). |
| `social.HOSTILE_ROLE_MAX_AFFINITY` | `60` | Biến `the_luc_nguoi` có `doi_dau` (vai kẻ gây sự): bỏ người có hảo cảm với người chơi từ chừng này trở lên (mốc "Thân thiết"). |
| `social.CHENH_VUOT_HAN` | `2` | Chênh từng này đại cảnh giới thì kẻ thù thôi đi săn; bằng hữu không theo kịp. |
| `social.ALLY_MAX_REALM_GAP` | `2` | Bạn đồng hành / đồng minh chỉ ra tay khi chênh dưới chừng này đại cảnh giới. |
| `social.TI_LE_CUU_VIEN` | `0.2` | Thua trận: mỗi bằng hữu cùng nước có tỉ lệ này xông vào cứu. Tăng: bạn cứu nhiều hơn. |
| `social.THUONG_HO_PHAP` | `0.05` | Tỉ lệ bằng hữu ra tay hộ pháp. |
| `social.NAM_DONG_HANH` | `5` | Bạn đồng hành mặc định theo người chơi chừng này năm. |
| `social.COMPANION_MAX` | `2` | Số bạn đồng hành tối đa cùng lúc (gdd 86 §2). |
| `social.COMPANION_REST_YEARS` | `10` | Người vừa hết chuyến đồng hành nghỉ chừng này năm mới mời lại được bằng lệnh (gdd 86 §2.1). |
| `social.COMPANION_JOIN_MAX` | `2` | Số lượt người mới vào đồng hành tối đa trong `COMPANION_JOIN_WINDOW` năm gần nhất, tính cho lệnh mời. |
| `social.COMPANION_JOIN_WINDOW` | `10` | Khoảng năm tính hạn lượt mời đồng hành. |
| `social.COMPANION_ACCEPT_CONSORT` | `0.75` | Tỉ lệ nhận lời mời đồng hành ở hảo cảm 50, theo danh phận (gdd 86 §2.2): đạo lữ, con / cháu, bạn. Tăng: rủ dễ được hơn. |
| `social.COMPANION_ACCEPT_KIN` | `0.6` |  |
| `social.COMPANION_ACCEPT_FRIEND` | `0.45` |  |
| `social.COMPANION_ACCEPT_AFFINITY` | `0.005` | Mỗi điểm hảo cảm trên / dưới 50 cộng / trừ chừng này vào tỉ lệ nhận lời. |
| `social.COMPANION_ACCEPT_REALM_GAP` | `0.2` | Mỗi đại cảnh giới người được mời cao hơn người chơi trừ chừng này (người cao ít chịu theo kẻ dưới). |
| `social.COMPANION_ACCEPT_MIN` | `0.05` | Kẹp tỉ lệ nhận lời: không bao giờ chắc chắn đi, cũng không bao giờ hết cửa. |
| `social.COMPANION_ACCEPT_MAX` | `0.9` |  |
| `social.COMPANION_REFUSE_YEARS` | `3` | Bị từ chối thì chừng này năm sau mới rủ lại người đó được. |
| `social.TAM_MA_BOI_THE` | `10` | Tâm ma cộng khi giết huynh đệ kết nghĩa. |
| `social.TAM_MA_MAT_DAO_LU` | `15` | Tâm ma cộng khi đạo lữ qua đời. |
| `social.MAT_KHI_TRUOT` | `0.3` | Đột phá đại cảnh giới trượt thì mất phần tu vi này. |
| `social.TOC_DO_TU_THU` | `1.2` | Tử thù tu luyện nhanh hơn vì mối thù. |
| `social.TOC_DO_DAO_LU` | `1.5` | Đạo lữ tu nhanh hơn nhờ song tu. |
| `social.NPC_BASE_LIFESPAN` | `120` | Thọ chuẩn (năm) của mốc / tốc độ nhạt; bạn sống lâu hơn thì nhạt chậm tương ứng. |
| `social.NPC_LIFESPAN_MARGIN` | `5` | NPC mới sinh cách ngưỡng thọ ít nhất chừng này năm. |
| `social.NAM_NHAT` | `15` | Mốc (năm) / tốc độ nhạt chuẩn ở thọ 120 năm; hảo cảm bạn nhạt dần tới HAO_CAM_BAN rồi dừng. |
| `social.TOC_DO_NHAT` | `0.5` |  |
| `social.HAO_CAM_BAN` | `40` |  |
| `social.TI_LE_BIET_CA_BA` | `0.05` | Sư phụ sinh biết hai nghề: 25%; thêm 5% biết cả ba. |
| `social.TI_LE_BIET_HAI` | `0.3` |  |
| `social.NPC_MISHAP_DEATH` | `[0,0.005,0.005,0.004,0.003,0.002]` | Tử nạn mỗi nhịp theo cảnh giới hiện tại (chỉ số = cảnh giới; Phàm Nhân không có). Tăng: NPC chết bất đắc kỳ tử nhiều hơn. |
| `social.NPC_WOUND_CHANCE` | `0.04` | Trọng thương mỗi nhịp. Tăng: NPC hay bị thương, tu chậm. |
| `social.NPC_WOUND_YEARS` | `15` | Trọng thương kéo dài chừng này năm. |
| `social.NPC_WOUND_SPEED` | `0.5` | Đang trọng thương: tốc độ tu nhân hệ số này. Tăng: thương ít ảnh hưởng. |
| `social.NPC_FORTUNE_CHANCE` | `0.03` | Cơ duyên mỗi nhịp. Tăng: NPC hay gặp kỳ ngộ. |
| `social.NPC_FORTUNE_FRAC` | `0.5` | Cơ duyên cộng thêm phần này của tu vi cần cho tiểu cảnh giới hiện tại. |
| `social.NPC_BREAKTHROUGH_DEATH` | `[0,0,0,0.01,0.03,0.06]` | Đột phá đại cảnh giới trượt thì có tỉ lệ chết, theo cảnh giới đích (chỉ số = cảnh giới đích; Luyện Khí / Trúc Cơ không chết). Tăng: đột phá hiểm hơn. |
| `social.NPC_MOVE_CLOSER` | `{"tri_ky":0.15,"ket_nghia":0.15,"bang_huu":0.08}` | Bạn ở xa người chơi quá tầm đi lại: mỗi nhịp tỉ lệ dời chỗ đóng về gần, theo danh phận. Tăng: bạn bè dời về gần nhanh hơn. |
| `social.NPC_RELOCATE` | `0.05` | Tán tu khác: mỗi nhịp tỉ lệ đổi chỗ đóng sang nơi chốn khác cùng nước. |
| `social.NPC_TRIP_CHANCE` | `{"disciple":0.3,"senior":0.1,"consort":0.15,"friend":0.25,"drifter":0.35}` | Tỉ lệ mỗi nhịp người đang ở chỗ đóng khởi hành chuyến đi, theo vai. Tăng: người đó hay vắng nhà. |
| `social.NPC_TRIP_MIX` | `{"disciple":{"lich_luyen":6,"viec":4},"senior":{"lich_luyen":5,"viec":5},"consort":{"lich_luyen":5,"ve_que":5},"friend":{"lich_luyen":6,"ve_que":4},"drifter":{"lich_luyen":6,"viec":4}}` | Trọng số loại chuyến theo vai (`tham` không rút ngẫu nhiên). |
| `social.NPC_TRIP_BEATS` | `{"disciple":[1,2],"senior":[1,3],"consort":[1,1],"friend":[1,2],"drifter":[1,2]}` | Chuyến đi kéo dài từ chừng này tới chừng này nhịp, theo vai. Tăng: đi lâu hơn. |
| `social.NPC_TRIP_RANGE_SCALE` | `1` | Tầm đi lịch luyện = tầm đi lại của người chơi cùng cảnh giới × hệ số này. |
| `social.NPC_TRIP_RISK` | `2` | Đang lịch luyện: tử nạn, trọng thương, cơ duyên nhân hệ số này (ở chỗ đóng nhân `NPC_HOME_RISK`). Tăng: đi lịch luyện hiểm hơn. |
| `social.NPC_HOME_RISK` | `0.5` |  |
| `social.NHAN_MACH_FAR_LIFETIME` | `2` | Node `cho_ho` (người chơi tới chỗ họ) sống lâu gấp chừng này lần node thường. Tăng: lời mời chờ lâu hơn. |
| `social.INVITE_STAY_MIN_BEATS` | `1` | Phù Mời tới (gdd 43 §20): bạn tới rồi ở lại ít nhất chừng này nhịp. |
| `social.INVITE_STAY_MAX_BEATS` | `2` | Phù Mời tới: ở lại nhiều nhất chừng này nhịp (rút ngẫu nhiên giữa hai mốc). |
| `social.INVITE_MAX_YEARS` | `30` | Phù Mời tới: bạn ở xa hơn chừng này năm đường thì không nhận lời. Tăng: gọi được người ở xa hơn. |
| `social.NPC_LIFE_EVENT_YEARS` | `15` | Dịp đời (đột phá, trọng thương, cơ duyên, tử nạn) còn hiệu lực chừng này năm. |
| `social.NPC_LIFE_EVENT_BOOST` | `2` | Người có dịp đời còn hạn được xét trước và nhân tỉ lệ này. Tăng: chuyện theo dịp đời tới sớm hơn. |
| `social.NHAN_MACH_MAX_NODES` | `3` | Tối đa chừng này node nhân mạch cùng lúc trên bản đồ. |
| `social.NHAN_MACH_BEAT_CHANCE` | `0.5` | Mỗi nhịp, xác suất dịp nhân mạch được quay (một lần quay mỗi nhịp, gdd 43 §12.3). Tăng: chuyện nhân mạch dày hơn. |
| `social.SEED_PERSON_EPOCH_YEARS` | `10` | Người thoáng qua (rút từ seed, chưa vào save) đổi thế hệ mỗi chừng này năm; người đã để dấu thì thành NPC thật, không đổi. |
| `social.BUSY_WINDOW_YEARS` | `3` | Trạng thái bận của NPC (bế quan, gặp nạn) tính lại mỗi chừng này năm, rút từ seed nên không lưu. |
| `social.FOE_SCAN_PER_BEAT` | `3` | Kiếp Thế giới sống: mỗi nhịp chỉ xét tối đa chừng này kẻ thù có tên (xoay vòng, tử thù trước); là phanh hiệu năng, không phải trần số thù. |
| `social.BUSY_RETREAT_CHANCE` | `0.15` | Xác suất một người có tu vi đang bế quan trong một cửa sổ bận (không tới cứu, không hộ pháp). Tăng: bạn hay vắng hơn. |
| `social.BUSY_TROUBLE_CHANCE` | `0.05` | Xác suất một người đang gặp nạn / vướng việc nhà trong một cửa sổ bận (kể cả phàm nhân). |
| `social.JOURNEY_EPOCH_YEARS` | `40` | Hành trình (chuỗi chặng rút từ seed) dựng lại mỗi chừng này năm (8 nhịp). Tăng: lộ trình dài hơn trước khi đổi. |
| `social.JOURNEY_STOPS` | `{"lich_luyen":[2,4],"tuyen":[3,4]}` | Số chặng đi của một chu kỳ hành trình: lịch luyện của tán tu / tuyến của thương nhân. |
| `social.JOURNEY_LEG_BEATS` | `[1,2]` | Một chặng kéo dài từ chừng này tới chừng này nhịp; giữa hai chặng về chỗ đóng nghỉ `JOURNEY_REST_BEATS` nhịp (vắng nhà chừng 40% thời gian, gần mức chuyến đi cũ của gdd 43 §8). |
| `social.JOURNEY_REST_BEATS` | `2` |  |
| `social.ELDER_HOME_AGE_RATIO` | `0.8` | Người tuổi ≥ chừng này phần thọ nguyên thì về quê, thôi đi lại. |
| `social.FLEE_BEATS` | `2` | Kẻ trốn (thua trận mà thoát) lang bạt chừng này nhịp ở một nơi nước khác, rồi đóng ở chỗ mới. |
| `social.SEEN_STALE_YEARS` | `5` | Dấu cuối của người trên bản đồ nhạt đi sau chừng này năm. |
| `social.NPC_PIN_MAX` | `8` | Số dấu người tối đa trên bản đồ. |
| `social.NPC_ANNALS_MAX` | `12` | Biên niên NPC giữ tối đa chừng này mục; đầy thì bỏ mục nhẹ nhất, bằng nhau thì cũ nhất. |
| `social.LOOKUP_PERSON_FEE_FACTOR` | `0.5` | Phí hỏi thăm người = hệ số này × `LINH_THACH_CHUAN` của cảnh giới người đó. |
| `social.LOOKUP_HIDE_CHANCE` | `0.5` | Hỏi thăm một kẻ trốn / người bế quan: xác suất không ai biết. |
| `social.NPC_PAIR_PER_BEAT` | `3` | Kiếp Thế giới sống: mỗi nhịp xét chừng này cặp NPC (người A dính tới người chơi, người B cùng nước). Là phanh hiệu năng. |
| `social.NPC_BOND_MAX` | `4` | Mỗi NPC giữ tối đa chừng này quan hệ với NPC khác; đầy thì bỏ bạn cũ nhất, rồi thù cũ nhất, đạo lữ không bị bỏ. |
| `social.NPC_PAIR_WEIGHTS` | `{"friend":20,"foe":12,"consort":8,"duel":15,"none":45}` | Trọng số chuyện của một cặp mỗi nhịp: kết giao, kết oán, kết duyên, giao thủ (cặp đã là thù), không có gì. |
| `social.NPC_PAIR_TEMPER_MULT` | `1.5` | Tâm tính kéo nặng: cùng tâm tính nhân kết giao; một bên `hiem` nhân kết oán và giao thủ (hệ số chung). |
| `social.NPC_DUEL_DEATH` | `0.25` | Giao thủ: bên thua chết với xác suất này, còn lại trọng thương. |
| `social.NPC_PAST_BONDS` | `[0,2]` | Quá khứ người mới thành thật: số quan hệ với người thật đang sống cùng nước, rút trong [min, max] theo seed. |
| `social.NPC_PAST_FRIEND_CHANCE` | `0.6` | Quan hệ quá khứ: xác suất là bạn (còn lại là thù). |
| `social.NPC_PAST_BOND_YEARS` | `30` | Quan hệ quá khứ rơi trong chừng này năm trước lúc gặp. |
| `social.RIVAL_CHANCE` | `0.3` | Hiệu ứng `tranh_co_duyen` (thiên tài địa bảo…): xác suất có người tới tranh. |
| `social.RIVAL_LINKED_MULT` | `1.5` | Có người dính tới người chơi (bạn, thù, đồng môn có chức vị) ở cùng vùng thì xác suất tranh nhân hệ số này. |
| `social.RIVAL_DUNGEON_CHANCE` | `0.3` | Vào hang bí cảnh: xác suất có một tầng "có người tới trước". |
| `social.RIVAL_BUYOUT` | `1` | Trả giá mua lại phần cơ duyên: số lần `LINH_THACH_CHUAN` của cảnh giới đối thủ. |
| `social.RIVAL_SHARE` | `0.5` | Liên thủ chia: hệ số thưởng người chơi nhận (cùng cơ chế nhặt nửa của buông tha kẻ thoát). |
| `social.RIVAL_AFFINITY` | `{"buy":5,"share":10,"yield":15}` | Hảo cảm đối thủ với người chơi sau cảnh tranh: trả giá, liên thủ chia, nhường (sửa tại chỗ). |
| `social.BI_CANH_PULL` | `0.4` | Chặng lịch luyện của tán tu giao kỳ khai mở của bí cảnh cùng nước (cảnh giới hợp) thì đổi đích sang bí cảnh đó với xác suất này. |
| `social.NPC_SPOILS_MAX` | `3` | Số món tối đa một NPC giữ trong `spoils` (món đoạt / được nhường của người chơi); đầy thì bỏ món cũ nhất. |
| `social.TRIBE_VISIT_RANGE` | `180` | Đại tộc có sào huyệt trong chừng này tầm đi lại (ô × 10 đơn vị) thì người tộc đi ngang thôn trấn làm khách, trọng số 3 (gdd 82 §4.2). |
| `social.TRIBE_VISIT_WEIGHT` | `{"near":3,"sameLand":0.3,"fox":2}` | Trọng số vai khách tộc: đại tộc gần, đại tộc khác cùng Thổ, Hồ tộc nhân thêm. |
| `social.TRIBE_VISITOR_CAP` | `{"thon":1,"tran":1,"thanh":2,"kinh_do":2}` | Số người tộc tối đa mỗi nhịp ở thôn trấn của người, theo loại nơi (thôn trấn vẫn là của người). |
| `social.TRIBE_RAID_REP` | `-15` | Danh vọng tộc đổi khi diệt sào huyệt ở bộ lạc / vương đình; giết người tộc: thường / tuần vệ + yêu tướng / ghế cao. |
| `social.TRIBE_KILL_REP` | `{"common":-5,"guard":-8,"high":-15}` |  |
| `social.TRIBE_CAMP_GONE_YEARS` | `30` | Bộ lạc tan chừng này năm sau khi bị diệt. |
| `social.TRIBE_GUEST_DANGER` | `0.5` | Khách khanh tộc: sự kiện nguy hiểm có `toc_yeu` của tộc đó, rút trong lãnh địa / bộ lạc của tộc, nhân trọng số này. |
| `social.TRIBE_LIKE_SELL_MULT` | `1.2` | Tộc thu mua món đúng loại `ua` của tộc ở nơi của tộc: giá thu nhân hệ số này (gdd 82 §6). |
| `social.TRIBE_PAY_MATERIAL_CHANCE` | `0.3` | Bổng khách khanh / thưởng việc của tộc: tỉ lệ kèm một yêu tài của tộc thay một phần linh thạch (gdd 82 §7, §8). |
| `social.TRIBE_JOB_MAX` | `{"camp":1,"court":2}` | Việc của tộc: tối đa mỗi bộ lạc / vương đình. |
| `social.TRIBE_CAMP_VASSAL_CHANCE` | `0.3` | Khách ở bộ lạc / vương đình: tỉ lệ tiểu tộc chư hầu trong số người tộc (gdd 82 §4.3; tỉ lệ người tộc / người do trọng số vai `bo_lac` ở vai.yaml). Cũng là tỉ lệ yêu tướng / tuần vệ là tiểu tộc. |
| `social.TRIBE_LIFESPAN_MULT` | `1.5` | Thọ người tộc nhân hệ số này (yêu sống lâu, gdd 82 §3.1). |
| `social.TURTLE_LIFESPAN_MULT` | `3` | Thọ của Quy (rùa, tộc chư hầu Giao) nhân hệ số này thay cho `TRIBE_LIFESPAN_MULT` (gdd 83 §5). |
| `social.TRIBE_REP_GAIN` | `{"job":3,"guestCall":3,"seatGift":1,"hold":15}` | Danh vọng cửa vào: ngưỡng Thân thiện / Tôn kính lấy từ `REPUTATION_RANK`; việc xong, khách khanh nhận lời gọi, quà cho người ngồi ghế (gdd 82 §5.4). |
| `social.HAVEN_TRIP_YEARS` | `0.1` | Năm thật tốn khi ra nơi con hải tộc từ bến (gdd 83 §2.3); ghé giữa chuyến cũng tốn chừng này. |
| `social.HAVEN_VISITORS` | `[3,5]` | Số khách rút mỗi nhịp ở nơi con hải tộc (gdd 83 §2.4). |
| `social.SEA_GUIDE_WEIGHT` | `{"tu_thu":0,"lanh_nhat":0.5,"trung_lap":1,"than_thien":1.5,"ton_kinh":2}` | Trọng số rút sự kiện biển theo bậc danh vọng thanh được nêu ở mục `theo_danh_vong` của `goto_encounter` (gdd 83 §3); mục thường trọng số 1. |
| `social.HAVEN_KEEPER_SLOTS` | `{"camp":[3,3],"court":[2,2]}` | Số chỗ người giữ chỗ ở nơi con hải tộc (gdd 83 §2.4): bộ lạc ngư nhân (đầu mục, chủ chợ, Quy lão), thủy cung (chủ chợ, Quy lão). |
| `social.QUY_LORE_YEARS` | `0.5` | Năm thật "Nghe chuyện cũ" của Quy lão tốn (gdd 83 §5), và hảo cảm tối thiểu để Quy lão kể. |
| `social.QUY_LORE_AFFINITY` | `20` |  |
| `social.VISITOR_EPOCH_YEARS` | `5` | Khách qua lại ở một nơi đổi mỗi chừng này năm (một nhịp). Người cố định và người thoáng qua trong lời kể giữ chu kỳ `SEED_PERSON_EPOCH_YEARS`. |
| `social.VISITOR_COUNT` | `{"thon":[2,3],"tran":[3,5],"thanh":[5,8],"kinh_do":[6,10],"bo_lac":[3,5],"vuong_dinh":[3,5],"phuong_thi":[3,5],"quan_ai":[1,3],"bi_canh":[1,3],"di_tich":[0,2],"son_thuy":[0,2],"linh_mach":[0,2],"khoang_mach":[0,2],"hoang_da":[0,1]}` | Số khách rút trong khoảng này theo loại nơi (khóa ngắn của `noi.*`; ô hoang dã là `hoang_da`); loại nơi không có ở đây thì không có khách (tông môn, sào huyệt, ẩn sĩ, phế tích, động phủ). Nơi ngoài thành chỉ thi thoảng có người (gdd 66 §13): khoảng bắt đầu từ 0 là có nhịp vắng. |
| `social.KEEPER_SLOTS` | `{"thon":[1,2],"tran":[3,4],"thanh":[5,7],"kinh_do":[7,9],"bo_lac":[2,2],"vuong_dinh":[2,2]}` | Số chỗ đứng cố định tối đa theo loại nơi (kể cả người đứng đầu), rút trong khoảng theo seed; dư thì bỏ chỗ thứ tự thấp, ưu tiên người đứng đầu. Loại nơi không có ở đây thì không có người cố định. |
| `social.SECT_NEAR_RANGE` | `90` | Tông trong chừng này đơn vị bản đồ (≈ 1 ô = 10 đơn vị) thì đệ tử tông đó có thể đi ngang thôn trấn làm khách. |
| `social.PEOPLE_ROWS_MAX` | `3` | Nhóm "Người ở đây": tối đa chừng này dòng riêng cho người dính tới mình, còn lại gộp vào dòng "Khách qua lại". |
| `social.PEOPLE_INLINE_MAX` | `2` | Nơi ít người (gdd 69 §7): không có dòng riêng nào mà chỉ có chừng này người trở xuống thì hiện thẳng mỗi người một dòng, không gộp "Khách qua lại". |
| `social.SENSE_REVEAL_STAT` | `30` | Thần thức hiệu dụng từ mức này thì nhìn ra đại cảnh giới của người cao hơn mình đúng một đại cảnh giới (dưới mức: "khí tức thâm sâu"). |
| `social.TALK_TRACE_RANGE` | `80` | Trò chuyện: tung tích chỉ hỏi được NPC dính tới mình đang ở trong chừng này đơn vị bản đồ quanh đây (≈ 8 ô). |
| `social.TALK_TRACE_FACTOR` | `0.5` | Trò chuyện: xác suất ra tung tích = xác suất dò hỏi (gdd 64 §2.3) nhân hệ số này, rồi nhân độ biết tin của vai người nói. |
| `social.TALK_AFFINITY` | `1` | Hảo cảm mỗi lần trò chuyện. |
| `social.TALK_AFFINITY_PER_YEAR` | `3` | Hảo cảm tối đa từ trò chuyện với một người trong một năm. |
| `social.TALK_TOLD_MAX` | `8` | Người nhớ tối đa chừng này tin đã kể (cũ nhất ra trước). |
| `social.GIFT_VALUE_PER_POINT` | `10` | Tặng quà: hảo cảm = giá bán của tiệm ÷ số này (làm tròn, tối thiểu 1). |
| `social.GIFT_LIKE_FACTOR` | `1.5` | Tặng quà: hệ số khi hợp sở thích (phái / tâm tính). |
| `social.GIFT_HATE_FACTOR` | `0.3` | Tặng quà: hệ số khi phái khắc món (đồ ma tặng phật tu). |
| `social.GIFT_FOE_FACTOR` | `0.5` | Tặng quà: kẻ thù nhận quà thì hảo cảm nhân hệ số này (hóa giải dần). |
| `social.GIFT_AFFINITY_PER_YEAR` | `20` | Tặng quà: hảo cảm tối đa từ quà cho một người trong một năm (tính riêng với trò chuyện). |
| `social.GIFT_REALM_DIVISOR` | `[1,1,2,4,8,16]` | Tặng quà: hảo cảm chia theo đại cảnh giới người nhận, chỉ mục = cảnh giới (Phàm, Luyện Khí, Trúc Cơ, Kết Đan, Nguyên Anh, Hóa Thần; gdd 66 §4.2). Cao nhân không màng đồ rẻ. |
| `social.SOCIAL_GIFT_CEIL` | `40` | Người chưa thân (người lạ, quen biết, đối thủ): trò chuyện và quà chỉ đẩy hảo cảm tới mức này (gdd 66 §4.4 b); trên đó phải bằng việc, không bằng lễ. |
| `social.ACQUAINT_TRACK_MIN_AFFINITY` | `40` | Người Quen biết / Đối thủ có hảo cảm từ mức này được ghim dấu bản đồ và hỏi thăm ở tiệm như bằng hữu (gdd 64 §2.1, §2.3), để khỏi lạc người đang làm quen. |
| `social.BEFRIEND_MIN_AFFINITY` | `60` | Nút Kết giao (gdd 66 §4.4 c): cần hảo cảm từ mức này. |
| `social.BEFRIEND_MIN_YEARS` | `5` | Nút Kết giao: quen từ chừng này năm (tính từ lần đầu gặp). |
| `social.BEFRIEND_MAX_GAP` | `1` | Nút Kết giao: chênh tối đa chừng này đại cảnh giới, hai phía. |
| `social.CONFESS_COOLDOWN_YEARS` | `5` | Nút Tỏ lòng (gdd 66 §4.4 d): trượt thì chờ chừng này năm mới tỏ lại với cùng một người. |
| `social.DEBATE_COOLDOWN_YEARS` | `3` | Luận đạo: mỗi người một lần trong chừng này năm (2026-11-25 hạ 10 → 3; trần chung `DEBATE_PER_BEAT` đã chặn cày nhiều người). |
| `social.DEBATE_PER_BEAT` | `2` | Luận đạo: tổng số lần tối đa mỗi nhịp (5 năm), tính chung mọi người. |
| `social.DEBATE_YEARS` | `0.5` | Luận đạo: tốn chừng này năm. |
| `social.DEBATE_MIN_AFFINITY_UP` | `10` | Thỉnh giáo người cao hơn (đại cảnh giới): cần hảo cảm từ mức này. |
| `social.DEBATE_MIN_AFFINITY_EVEN` | `3` | Luận đạo với người ngang: cần hảo cảm từ mức này. |
| `social.DEBATE_EXP_UP` | `4` | Lịch luyện cộng khi thỉnh giáo (gấp đôi một trận thường), trước hệ số cảnh giới và trần của `themLichLuyen`. |
| `social.DEBATE_EXP_EVEN` | `2` | Lịch luyện cộng khi luận đạo với người ngang (bằng một trận thường). |
| `social.DEBATE_AFFINITY` | `{"up":2,"even":3,"down":6}` | Hảo cảm cộng sau thỉnh giáo (`up`) / luận đạo (`even`) / chỉ điểm (`down`). |
| `social.DEBATE_SCHOOL_MULT` | `1.5` | Lịch luyện nhân thêm hệ số này khi cùng phái hoặc phái hợp với đạo thống người chơi. |
| `social.DEBATE_COACH_PROGRESS` | `0.05` | Chỉ điểm người thấp hơn: tu vi người đó nhích thêm chừng này phần tu vi cần của tiểu cảnh giới hiện tại. |
| `social.SMALLTALK_AFFINITY` | `5` | Người chỉ mới trò chuyện (hảo cảm dưới mức này, không dấu khác) bị dọn trước tiên khi save vượt `NPC_LIVE_CAP`. |
| `social.ATTITUDE_MIN` | `-60` | Thái độ đầu (`attitudeOf`) kẹp trong khoảng này. |
| `social.ATTITUDE_MAX` | `30` |  |
| `social.ATTITUDE_REPUTATION` | `{"ton_kinh":10,"than_thien":5,"trung_lap":0,"lanh_nhat":-10,"tu_thu":-25}` | Thái độ đầu cộng theo bậc danh vọng của thế lực người đó (đệ tử tông: thanh của tông; còn lại: thanh của nước). |
| `social.ATTITUDE_FEUD` | `[0,-10,-25,-40]` | Thái độ đầu trừ theo mức thù oán (0 / 1 ghi thù / 2 báo thù / 3 truy nã) của thế lực người đó với người chơi. |
| `social.ATTITUDE_SCHOOL` | `{"cung":6,"hop":3,"khac":-8}` | Thái độ đầu cộng theo quan hệ phái người đó với đạo thống người chơi (gdd 62); `ky` và `trung` không cộng. |
| `social.ATTITUDE_DEMON_SEEN` | `-30` | Tu sĩ chính phái nhận ra ma khí của người chơi: cộng chừng này (số âm). |
| `social.ATTITUDE_DEMON_KIN` | `5` | Tà tu thấy người chơi có ma khí lộ: cộng chừng này. |
| `social.CROSS_MATE_PLAYER_ATTITUDE` | `10` | Người chơi có đạo lữ người tộc / con cháu bán yêu của tộc đó còn sống: thái độ đầu của người tộc ấy cộng thêm (vào phần danh vọng, gdd 84 §5.1). |
| `social.ATTITUDE_CRUEL_MULT` | `1.3` | Phần âm của thái độ nhân hệ số này với người tâm tính hiểm (tàn nhẫn) / trọng nghĩa (nhân hậu). |
| `social.ATTITUDE_KIND_MULT` | `0.7` |  |
| `social.ATTITUDE_WARM` | `10` | Thái độ từ mức này thì lời chào "kính"; từ `REFUSE_ATTITUDE` trở xuống thì "lạnh"; từ `DISMISS_ATTITUDE` trở xuống thì "ghét". |
| `social.REFUSE_ATTITUDE` | `-20` | Hảo cảm dưới / bằng mức này: người đó lạnh, trò chuyện đáp lạnh không cộng hảo cảm, quà ×`GIFT_COLD_FACTOR`, từ chối luận đạo. |
| `social.DISMISS_ATTITUDE` | `-50` | Hảo cảm dưới / bằng mức này: người đó đuổi khéo ngay một câu (trò chuyện, tiệm giá "ghét"). |
| `social.GIFT_COLD_FACTOR` | `0.5` | Tặng quà cho người lạnh / ghét: hảo cảm nhân hệ số này. |
| `social.TRADE_AFFINITY_PRICE` | `[{"min":60,"buy":0.9,"sell":1.1},{"min":20,"buy":0.95,"sell":1.05},{"min":-19,"buy":1,"sell":1},{"min":-49,"buy":1.15,"sell":0.85},{"min":-79,"buy":1.35,"sell":0.7}]` | Hảo cảm với người giữ tiệm → hệ số giá, từ bậc cao xuống thấp (bậc đầu có `min` ≤ hảo cảm thì dùng). `buy` nhân giá mua, `sell` nhân giá tiệm trả khi mua đồ của người chơi. |
| `social.TRADE_REFUSE_AFFINITY` | `-80` | Hảo cảm từ mức này trở xuống: người giữ không bán, không mua. |
| `social.TRADE_SPEND_PER_POINT` | `500` | Mỗi chừng này linh thạch tiêu ở tiệm (mua, không tính bán) thì hảo cảm với người giữ +1. |
| `social.TRADE_AFFINITY_PER_YEAR` | `4` | Hảo cảm tối đa từ tiêu tiền với một người giữ trong một năm. |
| `social.HEIR_CARRY` | `0.3` | Người giữ tiệm đổi đời: người kế bắt đầu từ thái độ đầu cộng phần này hảo cảm của người trước. |
| `social.TRADE_SPEND_KEEP` | `40` | Sổ phần dư tiêu tiền (`run.tradeSpend`) giữ tối đa chừng này mục (cũ nhất ra trước). |
| `social.FAVOR_CHANCE` | `0.35` | Mỗi người mỗi nhịp có một việc nhờ với xác suất này. |
| `social.FAVOR_PER_PLACE` | `2` | Mỗi nơi tối đa chừng này người có việc nhờ trong một nhịp (lấy theo thứ tự ổn định). |
| `social.FAVOR_DISTANCE` | `[0.5,1.4]` | Đưa tin: nơi nhận cách nơi nhờ trong khoảng này (bội của tầm đi lại, `travelRange`). |
| `social.FAVOR_FETCH_QTY` | `[1,3]` | Tìm vật: số món cần giao, [ít nhất, nhiều nhất]. |
| `social.FAVOR_MAX_TAKEN` | `2` | Việc nhờ nhận cùng lúc tối đa (tách khỏi `BOUNTY_MAX_TAKEN`). |
| `social.FAVOR_DEADLINE` | `3` | Hạn làm (năm thật); đưa tin xa thì cộng thời gian đi ước tính, làm tròn lên. |
| `social.FAVOR_FAIL_AFFINITY` | `5` | Bỏ việc hoặc quá hạn: hảo cảm người nhờ trừ chừng này (không trừ danh vọng). |
| `social.FAVOR_AFFINITY` | `8` | Xong việc: hảo cảm người nhờ cộng chừng này (ngoài trần năm của trò chuyện / tặng quà). |
| `social.FAVOR_AFFINITY_PER_DECADE` | `16` | Hảo cảm từ việc nhờ của một người tối đa chừng này mỗi 10 năm. |
| `social.FAVOR_PAY` | `0.6` | Linh thạch thưởng = mức treo thưởng cùng khuôn × hệ số này; người nhờ là phàm nhân trả thêm ×`FAVOR_MORTAL_PAY`. |
| `social.FAVOR_MORTAL_PAY` | `0.5` |  |
| `social.FAVOR_BASE_TIER` | `2` | Bậc linh thạch gốc (như `treo_thuong.thuong`) của việc đưa tin / tìm vật, nhân `FAVOR_PAY`. |
| `social.FAVOR_ENEMY_MAX_GAP` | `2` | Dẹp hại / hộ tống: bỏ việc có kẻ địch hơn người chơi từ chừng này đại cảnh giới. |
| `social.GUEST_CAP_BY_REALM` | `[[2,1],[3,2],[99,3]]` | Trần khách khanh cùng lúc theo cảnh giới (1 Luyện Khí … 4 Nguyên Anh): từ cảnh giới đứng đầu bảng này trở xuống. |
| `social.GUEST_MIN_REALM` | `{"hoi":1,"hao_toc":1,"tieu_gia_toc":1,"gia_toc":2,"the_gia":3,"hoang_toc":2,"toc":2}` | Cảnh giới tối thiểu để xin làm khách khanh theo tầng nhà (1 Luyện Khí … 4 Nguyên Anh). |
| `social.GUEST_PAY_YEARS` | `2` | Bổng khách khanh: lĩnh mỗi chừng này năm, dồn tối đa 2 lần; bậc linh thạch theo tầng nhà (người trả); hệ số theo nấc 1–5. |
| `social.GUEST_PAY_BAC` | `{"hoi":1,"hao_toc":1,"tieu_gia_toc":1,"gia_toc":2,"the_gia":3,"hoang_toc":4,"mon_phai":1,"tong_mon":2,"dai_tong_mon":3,"toc":3}` |  |
| `social.GUEST_PAY_LEVEL_FACTOR` | `[0.5,0.75,1,1.25,1.5]` |  |
| `social.GUEST_PAY_BACKLOG` | `2` |  |
| `social.GUEST_IGNORE_LIMIT` | `2` | Làm ngơ lời gọi liền chừng này lần thì thu lệnh bài; không nhận lại `GUEST_BAN_YEARS` năm (đánh / giết người nhà thì `GUEST_TRAITOR_BAN_YEARS`). |
| `social.GUEST_BAN_YEARS` | `30` |  |
| `social.GUEST_TRAITOR_BAN_YEARS` | `100` |  |
| `social.GUEST_SKIP_TEST_JOBS` | `2` | Đã làm chừng này việc thuê cho nhà thì miễn thử khi xin khách khanh. |
| `social.HEIRLOOM_GUEST_JOBS` | `5` | Khách khanh làm đủ chừng này việc thuê cho một nhà thì nhà ban món gia truyền phẩm thấp nhất (một lần, gdd 90 §4.4). Tăng: lâu mới được ban. |
| `social.GUEST_RETREAT_EXCUSE` | `0.5` | Người chơi bế quan quá nửa hạn chuyện thì không tính là làm ngơ. |
| `social.HOUSE_REFUSE_REALM_GAP` | `1` | Không tiếp: gia chủ / lão tổ cao hơn người chơi chừng này đại cảnh giới; mở khi khách khanh nhà đó, có tiếng, hoặc hảo cảm ≥ `HOUSE_REFUSE_AFFINITY` (gdd 71 §4). |
| `social.HOUSE_REFUSE_AFFINITY` | `30` |  |
| `social.HOUSE_JOB_MAX` | `{"gia_toc":2,"the_gia":2,"hoang_toc":2,"tong_mon":2,"dai_tong_mon":2,"toc":2}` | Nhà treo việc: số việc tối đa mỗi nhà (gia tộc, thế gia / còn lại), bậc linh thạch theo tầng (dẹp, hộ tống +1 bậc), hệ số có việc theo nấc 1–5. |
| `social.HOUSE_JOB_DEFAULT_MAX` | `1` |  |
| `social.HOUSE_JOB_BAC` | `{"hoi":1,"hao_toc":1,"tieu_gia_toc":2,"gia_toc":3,"the_gia":4,"hoang_toc":4,"mon_phai":2,"tong_mon":3,"dai_tong_mon":4,"toc":3,"toc_camp":2}` |  |
| `social.HOUSE_JOB_LEVEL_FACTOR` | `[1.5,1.2,1,0.85,0.7]` |  |
| `social.HOUSE_JOB_PROSPERITY` | `1` | Xong việc thuê: nhà cộng hưng thịnh, tối đa mỗi nhịp. |
| `social.HOUSE_JOB_PROSPERITY_CAP` | `3` |  |
| `social.HOUSE_JOB_KINDS` | `{"hao_toc":{"slay":2,"deliver":1},"clan":{"deliver":1,"fetch":1,"slay":1,"escort":1},"hoang_toc":{"slay":2,"escort":1,"fetch":1},"toc":{"slay":2,"fetch":1,"deliver":1,"escort":1},"sect":{"slay":2,"escort":1,"fetch":1,"deliver":1},"tieu_cuc":{"escort":3,"slay":1},"thuong_hoi":{"fetch":2,"deliver":2},"bang":{"slay":3},"vo_quan":{"slay":2,"fetch":1}}` | Việc thuê theo loại nhà (trọng số): hào tộc, nhà thường, và bốn loại hội. |
| `social.HAVEN_JOB_KINDS` | `{"camp":{"slay":2,"fetch":1,"escort":1},"court":{"slay":1,"deliver":1,"fetch":1}}` | Việc của tộc trên biển theo loại nơi con hải tộc (trọng số, gdd 83 §8): đảo ngư nhân (`camp`) và thủy cung (`court`); thay bảng chung của tộc. |
| `social.HOUSE_JOB_REALM` | `{"hoi":[1,1],"hao_toc":[1,1],"tieu_gia_toc":[1,2],"gia_toc":[2,3],"the_gia":[3,4],"hoang_toc":[2,3],"toc":[2,3],"toc_camp":[1,2],"mon_phai":[1,2],"tong_mon":[2,3],"dai_tong_mon":[3,4]}` | Cảnh giới địch / vật của việc thuê theo tầng nhà: [min, max] đại cảnh giới (1 Luyện Khí … 4 Nguyên Anh). |
| `social.MANOR_WANTED_TIERS` | `["gia_toc","the_gia","hoang_toc"]` | Truy nã cả nước và ghi thù khi đánh vào phủ (gdd 71 §7.3): chỉ gia tộc / thế gia bị truy nã. |
| `social.COURT_GUEST_MIN_REALM` | `2` | Cung phụng: cảnh giới tối thiểu (2 Trúc Cơ), bậc linh thạch bổng (nhân hệ số nấc `GUEST_PAY_LEVEL_FACTOR`; cũng đặt ở `GUEST_MIN_REALM.hoang_toc` / `GUEST_PAY_BAC.hoang_toc`). |
| `social.COURT_GUEST_PAY_BAC` | `4` |  |
| `social.PRECEPTOR_MIN_REALM` | `3` | Quốc sư: cảnh giới tối thiểu (3 Kết Đan), bậc bổng mỗi `PRECEPTOR_PAY_YEARS` năm, cống phẩm mỗi `PRECEPTOR_TRIBUTE_YEARS` năm (bậc dự phòng khi chưa có bảng `cong_pham.*`). |
| `social.PRECEPTOR_PAY_BAC` | `6` |  |
| `social.PRECEPTOR_PAY_YEARS` | `2` |  |
| `social.PRECEPTOR_TRIBUTE_YEARS` | `5` |  |
| `social.PRECEPTOR_TRIBUTE_BAC` | `4` |  |
| `social.PRECEPTOR_KEEP_CHANCE` | `0.7` | Đổi vua: vua mới giữ quốc sư người chơi với xác suất này (phò đúng người thì chắc chắn giữ). |
| `social.PRECEPTOR_INVITE_YEARS` | `20` | Cung phụng lâu năm (từ chừng này năm) thì vua mời làm quốc sư; lời mời tông cử / vua mời / phong thưởng còn hiệu lực chừng này năm. |
| `social.PRECEPTOR_OFFER_YEARS` | `5` |  |
| `social.PRECEPTOR_OUTSIDER_GRUDGE` | `1` | Quốc sư không phải người tông hộ quốc: tông ghi thù mức này (khó chịu, không đánh). |
| `social.EMPEROR_MEET_FAME_RANK` | `2` | Gặp hoàng đế: độ nổi tối thiểu (bậc `FAME_RANK`: 0 vô danh … 3; "nổi danh" = 2) hoặc hảo cảm tối thiểu (gdd 72 §6.3). |
| `social.EMPEROR_MEET_AFFINITY` | `30` |  |
| `social.ROYAL_WIN_BAC` | `5` | Thắng tranh ngôi / hộ giá: bậc linh thạch, hảo cảm vua mới; dâng linh dược cho vua: bậc linh thạch, hảo cảm. |
| `social.ROYAL_WIN_AFFINITY` | `30` |  |
| `social.LONGEVITY_GIFT_BAC` | `6` |  |
| `social.LONGEVITY_GIFT_AFFINITY` | `40` |  |
| `social.TRANH_NGOI_WANTED_YEARS` | `30` | Tranh ngôi thua: truy nã cả nước chừng này năm (nước ghi `countryWanted` theo `COUNTRY_WANTED_YEARS`, nên ghi năm lùi lại). |
| `social.ROYAL_NOMINATE_MERIT` | `40` | Tiến cử tông mình làm hộ quốc thành: cống hiến gốc người chơi được ghi công (nhân hệ số cấp bậc, `heSoCongHien`). |
| `social.TIEN_KHOA_PRIZE_BAC` | `1` | Tiên khoa: linh thạch nhỏ khi đỗ (bậc). |
| `social.BOARD_NAMED_SHARE` | `0.5` | Bảng treo thưởng thôn trấn (kiếp Thế giới sống): khả năng một việc hợp khuôn ghi tên người treo, và hảo cảm cộng khi xong việc có tên. |
| `social.BOARD_NAMED_AFFINITY` | `4` |  |
| `social.PERSON_PURGE_CHANCE` | `0.5` | Người thoáng qua gây chuyện (gdd 67 §3.3): mỗi lần vào nơi có người, tối đa một chuyện (trừ ma có tên → cướp → thiện duyên). Tỉ lệ rút từng chuyện khi có người hợp điều kiện. |
| `social.PERSON_ROB_CHANCE` | `0.25` |  |
| `social.PERSON_KIND_CHANCE` | `0.15` |  |
| `social.ROB_STONE_MIN` | `3` | Cướp: người chơi mang từ chừng này (bậc linh thạch theo cấp nền của vùng, `linhThachBac`) thì mới bị nhắm (ngoài lúc lộ của). |
| `social.ROB_TOLL` | `0.3` | Cướp: nộp tiền mãi lộ mất chừng này phần linh thạch đang mang. |
| `social.INCIDENT_FOE_AFFINITY` | `-40` | Người gây chuyện (trừ ma / cướp) thành NPC thật với hảo cảm này, danh phận Kẻ thù. |
| `social.ROB_PAID_AFFINITY` | `-20` | Cướp mà người chơi nộp tiền: kẻ cướp được của thì đi, không thành thù; danh phận về Quen biết với hảo cảm này (lạnh). |
| `social.KIND_ATTITUDE_MIN` | `10` | Thiện duyên: chỉ người có ấn tượng đầu (`attitudeOf`) từ mức này trở lên mới tìm tới. |
| `social.KIND_INTRO_AFFINITY` | `10` | Thiện duyên loại Giới thiệu: người đó thành Quen biết với hảo cảm đầu cộng chừng này. |
| `social.ADULT_AGE` | `16` | Người thoáng qua dưới tuổi này là trẻ con (gdd 66 §13): chỉ trò chuyện được một câu, không thành người thật, không tặng quà / luận đạo. |
| `social.ELDER_LABEL_AGE` | `60` | Từ tuổi này vai có `ten_gia` hiện tên lúc già (Ngư phủ → Lão ngư). |
| `social.HEAD_MALE_CHANCE` | `0.8` | Người đứng đầu nơi (vai `giu` có `dau_noi`: lý trưởng, trấn trưởng, thành chủ) không ghi `gioi`: xác suất là nam. |
| `social.HEAD_REALM_OFFSETS` | `[0,1,1]` | Người đứng đầu nơi `theo_nen`: độ lệch cảnh giới so cấp nền vùng (rút đều trong mảng), kẹp trong `canh_gioi` của vai. |
| `social.HEAD_AGE_LIFE_SHARE` | `[0.35,0.65]` | Người đứng đầu nơi có tu vi: tuổi rút trong khoảng này × thọ nguyên cảnh giới (Trúc Cơ 280 → 98–182). |
| `social.GOI_ELDER_AGE` | `50` | Biến `from: nguoi_o` có cách gọi mang lứa tuổi (gdd 69 §1.2): `lao` / `ba` chỉ chọn người từ `GOI_ELDER_AGE` tuổi; `huynh` / `muoi` / `co` / `tieu` / `cong_tu` / `tieu_thu` chỉ chọn người dưới `GOI_YOUNG_MAX` tuổi. Không ai khớp thì lùi tên tạm. |
| `social.GOI_YOUNG_MAX` | `40` |  |
| `social.NPC_PRUNE_YEARS` | `30` | Người chết chưa gặp, không chức vị, quá chừng này năm thì xóa khỏi save. |
| `social.NPC_LIVE_CAP` | `600` | Trần số NPC còn sống trong save: vượt thì bỏ người chưa gặp cũ nhất. |
| `social.NPC_DEAD_KEEP` | `60` | Người đã gặp chết giữ tối đa chừng này người gần nhất. |
| `social.NPC_FADE_YEARS` | `50` | Người quen thoáng qua (danh phận Quen biết, hảo cảm dưới `NPC_FADE_AFFINITY`, không ghim) quá chừng này năm không gặp thì phai khỏi Nhân mạch. |
| `social.NPC_FADE_AFFINITY` | `20` | Hảo cảm từ mức này trở lên (Có thiện cảm) thì không phai. |
| `social.NPC_LIFESPAN_BONUS_MAX` | `0.25` | Thọ cộng thêm tối đa (tỉ lệ thọ nguyên cảnh giới); mỗi người một hệ số băm cố định, lệch về thấp (bình phương). |
| `social.NPC_YOUTH_CHANCE_PER_REALM` | `0.15` | Tỉ lệ có định nhan tự nhiên, cộng mỗi đại cảnh giới từ Trúc Cơ (Trúc Cơ 15%, Kết Đan 30%…), trần 75%; tính cho nữ. |
| `social.NPC_YOUTH_MALE_FACTOR` | `0.5` | Nam có định nhan tự nhiên bằng chừng này lần tỉ lệ của nữ. |
| `social.NPC_STARTING_AGE_TALENT` | `{"vo":1,"kem":1,"pham":1,"kha":3,"thien_tai":8,"thien_kieu":12}` | Hệ số đạt cảnh giới sớm khi quy đổi tuổi sinh theo tư chất; độc lập tốc độ tu hiện tại để cân tốc độ không đổi tuổi. |
| `social.NPC_KEM_SHARE` | `0.3` | Tỉ lệ người tầng dưới (rút ra `pham`: người thôn trấn / tán tu có tu vi, đệ tử nội / ngoại môn) thành tư chất kém `kem`. Tăng: thế giới nhiều người tu bò hơn. |
| `social.NPC_WANDER_KHA_SHARE` | `0.22` | Tỉ lệ người có tu vi mà khuôn không ghi phẩm chất (tán tu, người thôn trấn) ra tư chất khá `kha` (song linh căn, gdd 92 §2). Tăng: tán tu song linh căn nhiều hơn. |
| `social.NPC_MIN_AGE_BY_REALM` | `{"vo":[0,35,120,300,700,1400],"kem":[0,45,180,420,950,1900],"pham":[0,35,120,300,700,1400],"kha":[0,25,80,200,450,900],"thien_tai":[0,20,50,120,300,600],"thien_kieu":[0,16,40,90,200,400]}` | Tuổi tối thiểu của NPC mới sinh lúc đã tới cuối đại cảnh giới (chỉ số = cảnh giới: 1 Luyện Khí … 5 Hóa Thần), theo phẩm chất. Trong một đại cảnh giới, sàn tăng dần theo tiểu cảnh giới từ sàn cảnh giới trước (Luyện Khí tính từ `ADULT_AGE`) tới số này ở Đại viên mãn. Là sàn, tuổi rút ngẫu nhiên lớn hơn thì giữ; cảnh giới vượt bảng nhân đôi mỗi bậc. Thiên kiêu giữ dưới `TUOI_THIEN_KIEU` (100) tới Kết Đan; thiên tài Kết Đan cuối kỳ đã quá tuổi bảng. Tăng: thế giới tu khó hơn, NPC cảnh giới cao già hơn. |
| `social.GAN_NHAT` | `3` | Rút trong chừng này thế lực gần nơi gặp nhất, ưu tiên cùng nước. |
| `social.TI_LE_KHACH_XA` | `0.3` | Tỉ lệ người gặp là khách phương xa: thế lực rút ngẫu nhiên khắp thế giới thay vì gần nơi gặp (gdd 10 §10.1). |
| `social.TI_LE_DIP` | `{"quen_biet":0.2,"doi_thu":0.2,"bang_huu":0.3,"hiem_khich":0.15,"ke_thu":0.25,"tu_thu":0.4,"tri_ky":0.3,"ket_nghia":0.3,"dao_lu":0.3,"con":0.25,"chau":0.2,"tinh_y":0.35,"su_phu":0.25,"chua_gap":0.15,"do_de":0.25}` | Tỉ lệ mỗi nhịp một người có danh phận này tìm tới (gdd 10 §10.2). Tăng: người đó năng tìm tới hơn. |
| `social.HE_SO_KE_THU_TREN_BANG` | `1.5` | Người chơi có tên trên Thiên Kiêu Bảng: kẻ thù chú ý hơn (gdd 10 §3.1). |
| `social.HE_SO_KE_THU_BE_QUAN` | `1.5` | Đang bế quan: kẻ thù rình được lúc ngươi không đề phòng. |
| `social.GAP_XA` | `0.3333333333333333` | Nhân vật cố định chưa gặp: ở cùng nước mà ngoài tầm quê họ thì tỉ lệ gặp chỉ còn phần này. |
| `social.NHIP_NGHI` | `2` | Cách lần trước ít nhất từng này nhịp. |
| `social.EVENT_REPEAT_GAP` | `4` | Một chuyện nhân mạch (của bất kỳ ai) đã xảy ra thì từng này nhịp sau mới lặp lại. Tăng: ít lặp hơn, nhưng kho nhỏ thì thưa chuyện. |
| `social.TI_LE_THU_BAN` | `0.5` | Mỗi nhịp, mỗi bằng hữu có tỉ lệ này gửi thư báo một thế cục ở nước quê họ. |
| `social.NODE_LIFETIME_MIN` | `2` | Node chuyện của người đó chờ trên bản đồ từ chừng này tới chừng này nhịp thì hết hạn. |
| `social.NODE_LIFETIME_MAX` | `5` |  |
| `social.CHU_KY_BANG` | `5` | Bảng công bố mỗi chừng này năm. |
| `social.SO_TEN_BANG` | `20` | Số tên trên bảng. |
| `social.TUOI_THIEN_KIEU` | `100` | Thiên kiêu sinh: người phẩm chất thiên tài còn trẻ hơn chừng này tuổi. |
| `social.TI_LE_TOI_TRUOC` | `0.25` | Mỗi nhịp Ninh Tam Sinh có tỉ lệ này tới cơ duyên trước người chơi. |
| `social.REPUTATION_MIN` | `-100` | Danh vọng kẹp trong thang này (gdd 08 §8.1). |
| `social.REPUTATION_MAX` | `100` |  |
| `social.FADE_START_YEARS` | `60` | Vắng chừng này năm thì danh vọng thế lực bắt đầu phai (nhân hệ số nhớ của thế lực). |
| `social.FADE_STEP` | `5` | Sau đó mỗi 10 năm vắng danh vọng kéo về 0 chừng này điểm (chia hệ số nhớ). |
| `social.FADE_MEMORY` | `{"yeu_toc":2,"huyet_sat":1.5,"toc_lang":2,"toc_ho":2,"toc_giao":2,"toc_bang":2,"toc_hung":2,"toc_ho_cop":2,"toc_hat":2,"toc_vien":2,"toc_xa":2}` | Hệ số nhớ theo thế lực: lớn thì nhớ lâu hơn (mốc phai dài ra, phai chậm đi). Không ghi = 1. |
| `social.FEUD_FORGET_YEARS` | `150` | Vắng chừng này năm thì thù oán / truy nã của thế lực hết hiệu lực (kẻ thù cá nhân còn sống giữ như cũ). |
| `social.BOARD_DROP_YEARS` | `50` | Vắng chừng này năm thì rớt khỏi Thiên Kiêu Bảng. |
| `social.OLD_FAME_BONUS` | `2` | Tiếng tăm cũ: điểm xếp bảng cộng một lần ở kỳ đầu sau khi lên lại (1 điểm = 1 tiểu cảnh giới). |
| `social.REPUTATION_RANK` | `{"enemy":-60,"cold":-20,"friendly":20,"revered":60}` | Ngưỡng điểm của từng bậc danh vọng: ≤ `enemy` Tử thù, ≤ `cold` Lạnh nhạt, < `friendly` Trung lập, < `revered` Thân thiện, còn lại Tôn kính. |
| `social.GIA_THEO_BAC` | `{"tu_thu":1.5,"lanh_nhat":1.3,"trung_lap":1,"than_thien":0.9,"ton_kinh":0.8}` | Hệ số giá mua trong nước của thế lực theo bậc (gdd 08 §8.1). Tử thù: họ không bán, nội dung chặn; giá vẫn tính cao. Tăng: bậc đó mua đắt hơn. |
| `social.HE_SO_CONG` | `{"than_thien":0.5,"ton_kinh":0.25}` | Hệ số điểm cộng theo bậc đang đứng: càng được trọng càng khó lên thêm. |
| `social.CACH_NAM_LAP` | `1` | Việc lặp: cách tối thiểu (năm) giữa hai lần cộng cho cùng một thanh. |
| `social.SO_SU_PHU` | `2` | Mỗi tông có chừng này sư phụ còn sống. |
| `social.PHAT_ROI_MON` | `-30` | Rời sư môn không êm: hảo cảm sư phụ cộng (số âm) chừng này. |
| `social.MASTER_REALM_OFFSET_MIN` | `2` | Sư phụ sinh: đại cảnh giới = người chơi + từ `MIN` tới `MAX` bậc, kẹp trong [FLOOR, CEIL]. |
| `social.MASTER_REALM_OFFSET_MAX` | `3` |  |
| `social.MASTER_REALM_FLOOR` | `2` |  |
| `social.MASTER_REALM_CEIL` | `4` |  |
| `social.MASTER_MIN_AGE_RATIO` | `0.6` | Sư phụ không thể trẻ hơn chừng này phần thọ của cảnh giới liền dưới. |
| `social.GIFT_AFFINITY` | `[1,2,4,6,9]` | Hảo cảm khi tặng đồ theo độ chênh `d` = phẩm món − phẩm hợp cảnh giới người nhận, cột ứng với d ≤ −2, −1, 0, +1, ≥ +2. Tăng: quà dễ lấy lòng hơn. |
| `social.GIFT_LIKE_MULT` | `2` | Tặng đúng loại người đó ưa: nhân hảo cảm chừng này. |
| `social.GIFT_GREEDY_MULT` | `1.5` | Người tâm tính trọng lợi nhận quà: nhân hảo cảm chừng này. |
| `social.GIFT_AFFINITY_CAP` | `15` | Hảo cảm tối đa một lần tặng (sau khi nhân). |
| `social.ASK_AFFINITY_COST` | `1` | Hảo cảm trừ khi hỏi tin bạn (mất chút nhân tình). |
| `social.DAO_LU_GUARD_MULT` | `0.5` | Đạo lữ canh phủ: nhân tỉ lệ bị quấy khi bế quan ở phủ đó. Giảm: canh phủ hiệu quả hơn. |
| `social.DAO_LU_HOME_TRIP_MULT` | `0.5` | Đạo lữ ở phủ người chơi: nhân tỉ lệ đi chuyến. |
| `social.LOAN_GREEDY_MULT` | `1.2` | Bạn tâm tính trọng lợi cho mượn linh thạch thì đòi lời: số trả = số mượn × chừng này. |
| `social.ASK_TIER_REALMS` | `[0,2,4]` | Mốc cảnh giới của bậc tin khi hỏi tin qua người quen: Phàm Nhân / Luyện Khí bậc 0, Trúc Cơ / Kết Đan bậc 1, từ Nguyên Anh bậc 2 (gdd 10 §10.9.2). |
| `social.GIFT_VERY_HAPPY` | `10` | Quà nhận được hảo cảm từ chừng này thì "rất vui", từ mức dưới thì "vui", thấp hơn là "nhận cho phải phép" (chỉ là nhãn ở hộp tặng quà). |
| `social.GIFT_HAPPY` | `4` |  |
| `social.NPC_GEAR_MAX` | `4` | Số món pháp khí / công pháp tối đa một người nhận quà mang theo đánh (gdd 10 §10.9.1); quá số này giữ món phẩm cao nhất. |
| `social.NPC_CULTIVATION_DRUG_RETENTION` | `0.75` | Dược kháng tu vi của người nhận quà: mỗi viên đan tu vi đã uống (cùng món), viên sau công hiệu nhân chừng này (thọ nguyên dùng `LIFESPAN_DRUG_RETENTION`). |
| `social.DEED_WEIGHT` | `{"kill":2,"killHead":6,"killKeeper":4,"killLord":10,"killCommoner":3,"duel":1,"favor":1,"bountyNamed":1,"spare":1,"expose":3,"purge":2,"boss":1,"robbery":2,"threat":1,"flee":1,"drain":2,"drainLight":1,"sect":12,"sectSmall":8,"clan":8,"tradeSave":1,"tradeTown":3,"royal":16,"invasion":3,"breach":3,"takeDisciple":1,"discipleSurpass":3,"discipleAvenge":2,"discipleBetray":2,"pupilTournament":1,"pupilGrand3":1,"pupilGrand2":2,"pupilGrand1":4}` | Nặng của từng loại việc ghi vào dấu (`recordDeed`). `kill` giết thường, `killHead` giết người đứng đầu nơi, `killLord` giết thành chủ; `sect` / `sectSmall` / `clan` diệt tông lớn / môn phái nhỏ / gia tộc (phần 6, đợt 4). |
| `social.DEED_READ` | `{"hiep":{"chinh":1,"ta":0,"pham":1},"tru_ma":{"chinh":1,"ta":-1,"pham":1},"sat":{"chinh":-1,"ta":0,"pham":-1},"dao_tac":{"chinh":-1,"ta":0,"pham":-1},"ma":{"chinh":-2,"ta":1,"pham":-1},"vo":{"chinh":1,"ta":1,"pham":1},"nghe":{"chinh":1,"ta":1,"pham":1},"danh_su":{"chinh":1,"ta":1,"pham":1},"xam_lang":{"chinh":-1,"ta":0,"pham":-1},"boi_uoc":{"chinh":-1,"ta":0,"pham":-1}}` | Cách đọc từng dấu theo phía người xem (gdd 68 §1): `chinh` chính phái, `ta` tà / ma phái, `pham` phàm nhân. Dương là tiếng tốt, âm là tiếng xấu. `do_mon` đọc theo `DOMON_READ`. Tăng độ lớn: dấu đó đẩy ấn tượng mạnh hơn. |
| `social.DOMON_READ` | `{"chinh":{"chinh":-2,"ta":1,"pham":-1},"ta":{"chinh":2,"ta":-2,"pham":1}}` | Đồ môn (diệt cả tông, gdd 68 §8.3) đọc theo phe của tông bị diệt: `ta` gồm cả tông ma / tà. |
| `social.WILD_WITNESS_CHANCE` | `0.15` | Việc không ai thấy ở nơi vắng khách: người qua đường vẫn thấy với xác suất này. |
| `social.NEWS_HOP_MIN` | `3` | Tin nặng từ mức này sang nước giáp ranh sau `NEWS_HOP_YEARS` năm (dưới mức: chỉ ở nước xảy ra). |
| `social.NEWS_HOP_YEARS` | `3` |  |
| `social.NEWS_CONTINENT_MIN` | `8` | Tin nặng từ mức này lan cả đại lục sau `NEWS_CONTINENT_YEARS` năm. |
| `social.NEWS_CONTINENT_YEARS` | `8` |  |
| `social.NEWS_HALF_LIFE` | `20` | Nặng hiệu dụng của tin giảm một nửa sau chừng này năm (tin đồ môn chậm gấp `NEWS_DOMON_SLOW` lần). Năm vắng mặt (`absentYears`) cũng cộng vào tuổi tin. |
| `social.NEWS_DOMON_SLOW` | `2` |  |
| `social.NEWS_MERGE_YEARS` | `5` | Hai tin cùng dấu, cùng nước, cách nhau dưới chừng này năm thì gộp (cộng nặng). |
| `social.NEWS_MAX` | `40` | Số tin tối đa giữ trong save; vượt thì bỏ tin nhạt nhất (nặng hiệu dụng thấp nhất). |
| `social.FAME_RANK` | `[5,15,40]` | Cận dưới độ nổi của ba bậc tiếng: có tiếng / nổi danh / lừng lẫy (dưới bậc đầu là vô danh). |
| `social.TITLE_SHARE` | `0.4` | Một dấu chiếm từ chừng này phần độ nổi thì thành dấu chính để sinh hiệu (hiệu ghép: mọi dấu của hiệu phải đạt mức này). |
| `social.ATTITUDE_FAME_RANK` | `[0,10,20,30]` | Ấn tượng đầu từ tiếng: cực đại theo bậc (vô danh, có tiếng, nổi danh, lừng lẫy) nhân độ lệch thiện / ác trong [−1, +1]; kết quả kẹp trong `ATTITUDE_FAME`. |
| `social.ATTITUDE_FAME` | `[-30,15]` |  |
| `social.PURGE_FAME_BONUS` | `[0,0.5,0.75,1]` | Trừ ma có tên: tỉ lệ nhân `1 + bonus theo bậc × tỉ lệ dấu ma / sát trong độ nổi` (tối đa ×2); bonus theo bậc (vô danh … lừng lẫy). |
| `social.ROB_FAME_AVOID` | `0.3` | Kẻ cướp né người có hiệu vũ / sát / ma từ bậc nổi danh: tỉ lệ cướp nhân hệ số này. |
| `social.FAME_RUMOR_MIN_RANK` | `1` | Lời đồn về người chơi chỉ được kể khi bậc tiếng ở nước đó từ mức này (1 = có tiếng). |
| `social.DUEL_WIN_AFFINITY` | `3` | Tỉ thí: hảo cảm cộng khi thắng người cùng / cao cảnh giới hơn (phục tài); thấp hơn thì không cộng. |
| `social.DUEL_PER_BEAT` | `2` | Tỉ thí: tối đa chừng này lần mỗi nhịp (chung mọi người), mỗi người một lần mỗi `DUEL_COOLDOWN_YEARS` năm. |
| `social.DUEL_COOLDOWN_YEARS` | `2` |  |
| `social.KIN_FOE_AFFINITY` | `-60` | Người thân / bạn / đồng môn của nạn nhân bị giết thành kẻ thù: hảo cảm đặt về mức này. |
| `social.KIN_FOE_CHANCE` | `{"none":[0.6,0.35],"mon_phai":[0.65,0.45],"tong_mon":[0.75,0.55],"dai_tong":[0.9,0.7]}` | Tỉ lệ người thân thành kẻ thù theo thế lực của nạn nhân (gdd 68 §8.2): `[có người thấy, không ai thấy]`, theo tầng: `none` không thế lực (tán tu, phàm nhân), `mon_phai` môn phái nhỏ, `tong_mon` tông môn, `dai_tong` đại tông / hoàng tộc. |
| `social.HEIR_AVENGE_AFFINITY` | `-80` | Giết người giữ chỗ / đứng đầu nơi: người kế mở đầu ở mức hảo cảm này (thay `HEIR_CARRY`). |
| `social.STAIN_YEARS` | `10` | Vết nơi (`run.stains`): giữ chừng này năm, người ở nơi đó ấn tượng thêm `STAIN_ATTITUDE` với người chơi. |
| `social.STAIN_ATTITUDE` | `-20` |  |
| `social.COUNTRY_WANTED_YEARS` | `30` | Truy nã cả nước (giết thành chủ) phai sau chừng này năm. |
| `social.COURT_LORD_KILL_WANTED_YEARS` | `10` | Cung phụng của hoàng tộc nước đó giết thành chủ: truy nã ngắn hơn, chừng này năm (quốc sư thì triều đình ỉm đi, không truy nã). |
| `social.FALLEN_SECT_PICK_YEARS` | `10` | Biến `from: tong_diet` (gdd 69 §6.1): tông rút cố định trong chừng này năm; không có tông cùng nước thì rút trong chừng này tông gần nhất. |
| `social.FALLEN_SECT_NEAREST` | `3` |  |
| `social.PURSE_BY_ROLE` | `{"thuong_nhan":3,"chu_tiem":3,"thanh_chu":4,"tran_truong":2,"chu_khach_diem":2,"tan_tu":1.5,"tho_ren":1.5,"duoc_si":1.5,"ly_truong":1,"de_tu_tong":1,"quan_binh":1,"tho_san":1,"lu_khach":1,"hai_thuoc":1,"tho_mo":0.6,"nong_phu":0.3,"ngu_phu":0.3,"muc_dong":0.3,"tieu_phu":0.3,"chu_quan_tra":1}` | Túi của người (cướp, uy hiếp): số "bậc" linh thạch của cảnh giới người đó theo vai (`linhThachBac`); vai không ghi dùng `PURSE_DEFAULT`. |
| `social.PURSE_DEFAULT` | `0.5` |  |
| `social.THREAT_BASE` | `0.5` | Uy hiếp (gdd 68 §9): tỉ lệ thành công gốc, cộng mỗi đại cảnh giới chênh, cộng khi phàm nhân sợ ác danh; kẹp `[THREAT_MIN, THREAT_MAX]`. |
| `social.THREAT_STEP` | `0.15` |  |
| `social.THREAT_FEAR` | `0.2` |  |
| `social.THREAT_MIN` | `0.1` |  |
| `social.THREAT_MAX` | `0.95` |  |
| `social.THREAT_TAKE` | `0.5` | Uy hiếp được tiền: phần túi lấy. Hậu quả: hảo cảm đặt thêm chừng này. |
| `social.THREAT_AFFINITY` | `-40` |  |
| `social.DRAIN_NEWS_CHANCE` | `0.25` | Thải bổ trên thẻ có người thấy: xác suất bị lộ thành tin `ma`. |
| `social.SECT_AVENGER_AFFINITY` | `-80` | Diệt tông: đệ tử đã quen người chơi thành kẻ thù, hảo cảm đặt về mức này. |
| `social.FOE_AMBUSH_BASE` | `{"hiem_khich":0.15,"ke_thu":0.4,"tu_thu":0.8}` | Kẻ thù gặp mặt tại chỗ (gdd 68 §8.4): tỉ lệ gốc theo danh phận (`hiem_khich` / `ke_thu` / `tu_thu`), nhân hệ số cảnh giới và độ khó `nemesis`, kẹp trần `FOE_AMBUSH_MAX`. |
| `social.FOE_AMBUSH_REALM` | `{"up":1.5,"same":1,"down1":0.5}` | Hệ số theo đại cảnh giới kẻ thù − người chơi: `up` (≥ +1), `same` (0), `down1` (−1; hiềm khích luôn 0 ở mức này); thấp hơn 2 trở lên thì không ra tay. |
| `social.FOE_AMBUSH_MAX` | `0.9` |  |
| `social.DINH_NHAN_SAN_TANG` | `["dai_tong_mon","gia_toc","the_gia"]` | Đạo lữ thuộc các tầng thế lực này có sẵn Định Nhan (gdd 43 §10b): đại tông môn, đại thế gia. |
| `social.DINH_NHAN_SAN_TUOI` | `28` | Tuổi chân dung của họ không quá mức này ("trẻ" của ảnh Nhân mạch, dưới 30). |
| `social.MOD_NPC_MAX` | `30` | Mỗi mod tối đa ngần này NPC còn sống do chính mod tạo trong một kiếp. Giảm: mod bớt tràn Nhân mạch. |
| `social.MOD_JOB_LABEL_MAX` | `24` | Độ dài tối đa nhãn "Đang lo việc" mod đặt (ký tự). |
## stats

| Khóa | Giá trị | Ghi chú |
|---|---|---|
| `stats.STAT_CURVE_K` | `100` | Đường cong điểm tính: K * ln(1 + x / K). Gần tuyến tính lúc đầu, tăng chậm dần nhưng không trần. Tăng K: chỉ số cao ít bị nén hơn. |
| `stats.PHYSIQUE_HP_PER_POINT` | `0.01` | Căn cốt: khí huyết tối đa +% mỗi điểm. |
| `stats.PHYSIQUE_HEAL_PER_POINT` | `0.005` | Căn cốt: hồi khí huyết nhận được (đan, chiêu hồi) +% mỗi điểm. |
| `stats.AGILITY_TRAVEL_PER_POINT` | `0.003` | Thân pháp: thời gian đi đường chia (1 + hằng này × điểm). |
| `stats.SENSE_CONTROL_BASE` | `100` | Thần thức: uy lực khống chế nhân (BASE + thần thức bên khống chế) / (BASE + thần thức bên bị khống chế). |
| `stats.INSIGHT_SPEED_PER_POINT` | `0.01` | Ngộ tính: tốc độ tu luyện +% mỗi điểm. |
| `stats.INSIGHT_COMPREHEND_PER_POINT` | `0.02` | Ngộ tính: thời gian lĩnh ngộ công pháp chia (1 + hằng này × điểm). |
| `stats.LUCK_LOOT_DIV` | `300` | Khí vận: số lượt rút bảng rơi thêm kỳ vọng = điểm / hằng này (phần nguyên chắc chắn, phần lẻ là xác suất). |
| `stats.LUCK_FORAGE_DIV` | `400` | Khí vận: cộng tỉ lệ hái dược lên bậc = điểm / hằng này. |
| `stats.LUCK_MARKET_DIV` | `100` | Khí vận: tỉ lệ chí bảo phủ bụi ở chợ tạp nhân (1 + điểm / hằng này). |
| `stats.DAO_HEART_DEMON_DIV` | `200` | Đạo tâm: tâm ma nhận vào chia (1 + điểm / hằng này). |
| `stats.DAO_HEART_BREAKTHROUGH_PER_POINT` | `0.0015` | Đạo tâm: cộng tỉ lệ đột phá mỗi điểm tính (không trần, thay công thức bão hòa cũ). |
## travel

| Khóa | Giá trị | Ghi chú |
|---|---|---|
| `travel.REALM_TRAVEL_SPEED` | `[1,1,1.6,2.5,10,24]` | Tốc độ so với bộ hành, từ Phàm Nhân tới Hóa Thần. |
| `travel.TRAVEL_YEARS_PER_UNIT` | `0.0125` | Một năm bộ hành đi được khoảng 80 đơn vị thế giới. |
| `travel.TRAVEL_MIN_YEARS` | `0.02` | Chuyến ngắn vẫn cần thời gian thu xếp, lên đường (~1 tuần; trước 0,1 năm, chuyến sang chỗ bên cạnh cũng hơn tháng). |
| `travel.TRAVEL_LI_PER_UNIT` | `10` | Một đơn vị thế giới bằng mười dặm. |
| `travel.TRAVEL_REFERENCE_LI` | `1000` | Quãng chuẩn để so tốc độ trên bảng nhân vật. |
| `travel.GATE_RULES` | `{"majorCity":{"freeRealm":2,"fee":50,"pass":2000},"capital":{"freeRealm":3,"fee":150,"pass":2000},"town":{"freeRealm":1,"fee":5,"pass":2000},"greatSect":{"freeRealm":3,"fee":200,"pass":0},"sect":{"freeRealm":2,"fee":40,"pass":0}}` | Lệ phí vào (gdd 104 §2): theo loại nơi, cảnh giới vào tự do (2 Trúc Cơ, 3 Kết Đan), lệ phí mỗi lần vào và giá lệnh bài thông hành (linh thạch, cố định theo nơi). Lệnh bài là của cả nước (kinh đô + mọi thành nước đó, cùng một giá); sơn môn không bán lệnh bài (`pass` 0). Lệ phí và lệnh bài × `buyPrice` ÷ `harshHigh('reward')` theo độ khó; mốc cảnh giới không đổi. Tăng `freeRealm`: phải lên cao hơn mới vào tự do; tăng `fee` / `pass`: vào trước cảnh giới đắt hơn. |
