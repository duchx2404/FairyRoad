// Đạo Lữ Tái Sinh: đạo lữ gặp nạn thì cầu viện người chơi; không cứu kịp thì người mất, mở chuỗi nhiệm vụ tái sinh.
//
// Cầu viện: vá npcChet của game (globalThis.__tuTienPatch['core/character/npc'], game cho mod thay hàm nội bộ qua đây).
// Đạo lữ sắp chết vì tử nạn hay bị NPC giết thì không chết ngay mà ghi một lần cầu viện tại chỗ người đó đang ở
// (npcLocation: chặng hành trình, hoang dã, động phủ…). Tới nơi trong 6 tháng thì mở trận cứu; thua, bỏ chạy hay hết hạn
// thì người mất thật (gọi npcChet gốc), hồn phách vương lại nơi đó 3 năm.
// Tái sinh: chuỗi nhiệm vụ của game chain.dao_lu_tai_sinh_nhuc_than (bảng Ghi chú, điểm trên bản đồ), tự mở khi đạo lữ mất:
//   1 thu hồn phách vào Dưỡng Hồn Phiên (tới nơi là tự mở) · 2-4 tìm ba vật liệu ở rừng / núi, cốc / đầm, thác gần nhất
//   5 nặn lại nhục thân (người chơi Kết Đan) · 6 đưa hồn vào nhục thân (người chơi Nguyên Anh, dùng 1 Dẫn Hồn Hoa): đạo lữ sống lại, tụt một
//   đại cảnh giới (Luyện Khí thì về Luyện Khí sơ kỳ).
// Chuỗi của game chỉ có một bản: nhiều đạo lữ cùng mất thì làm lần lượt, người sau vẫn thu hồn được trong lúc chờ.
// Cố nhân kiếp trước (1.3.0): người đã khuất có "Ký ức kiếp trước" (chiaNhanVatChi().past) gọi hồn được từ bảng mod; hồn vương
//   ở chỗ đóng của họ, không tan; đi cùng chuỗi 6 bước như đạo lữ.
// Bước 5 chọn vật làm chủ (Mộc / Thổ / Thủy): người sống lại có Thiên linh căn hệ đó và Bách Thảo thể (cả đạo lữ lẫn cố nhân).
// Người nhà (1.4.0): con cháu người chơi (run.family) đi y hệt đạo lữ: gặp nạn thì cầu viện, mất thì chuỗi Tái sinh.
// Người được ghim (1.6.0): ai được ghim trong Nhân mạch (đạo lữ coi như luôn ghim) mất vì bất cứ lẽ gì, trừ bị chính người
//   chơi giết, thì hồn vương ở chỗ người đó 3 năm, báo người chơi tới thu hồn; chuỗi Tái sinh như đạo lữ. Chỉ tính người mất
//   từ khi bật tính năng (d.ghimTu); bắt cả cái chết "tính bù" lúc thế giới tự trôi vì quét trạng thái chứ không chờ npcChet.
(() => {
  const MOD = 'dao_lu_tai_sinh';
  const HAN_CUU = 0.5; // năm: thời hạn tới cứu
  const HAN_HON = 3; // năm: hồn phách vương lại nơi mất
  const BAT_CHAN = ['tu_nan', 'npc']; // chết vì hết thọ, đột phá hay bị người chơi giết thì không cầu viện
  const CG_NAN = 3; // Kết Đan: nặn nhục thân
  const CG_NHAP = 4; // Nguyên Anh: đưa hồn vào nhục thân
  // he: hệ linh căn của nhục thân mới khi lấy vật này làm chủ (chọn ở bước 5)
  const VAT = {
    moc: { id: 'item.dao_lu_tai_sinh_duong_hon_moc', ten: 'Thiên Niên Dưỡng Hồn Mộc', ev: 'ev.dao_lu_tai_sinh_tim_moc', noi: ['rung'], noiTen: 'rừng', hinh: '/img/vat/phap_khi/duong_hon_moc.webp', he: 'moc', heTen: 'Mộc' },
    nhuong: { id: 'item.dao_lu_tai_sinh_tuc_nhuong', ten: 'Cửu U Tức Nhưỡng', ev: 'ev.dao_lu_tai_sinh_tim_nhuong', noi: ['nui', 'coc'], noiTen: 'núi / cốc', hinh: '/img/vat/phap_khi/tuc_nhuong.webp', he: 'tho', heTen: 'Thổ' },
    lien: { id: 'item.dao_lu_tai_sinh_thanh_lien', ten: 'Tạo Hóa Thanh Liên', ev: 'ev.dao_lu_tai_sinh_tim_lien', noi: ['dam', 'thac'], noiTen: 'đầm / thác', hinh: '/img/vat/linh_duoc/bang_tam_thanh_lien.webp', he: 'thuy', heTen: 'Thủy' },
  };
  const HE_TEN = { moc: 'Mộc', tho: 'Thổ', thuy: 'Thủy' };
  // Nhục thân nặn từ ba vật liệu: Thiên linh căn (một hệ theo vật làm chủ) và Bách Thảo thể
  const LINH_CAN_MOI = 'thien';
  const THE_CHAT_MOI = 'the_chat.bach_thao';
  // Nhục thân nặn trước bản 1.3.0 chưa ghi hệ: chọn cố định theo id để tải lại không đổi
  const heMacDinh = (id) => ['moc', 'tho', 'thuy'][[...String(id)].reduce((s, c) => s + c.charCodeAt(0), 0) % 3];
  // Dưỡng Hồn Phiên (1.6.0): một lá phiên chứa mọi tàn hồn đã thu, thay Dưỡng Hồn Giới cũ (mỗi hồn một nhẫn, tốn ô túi).
  // Vật nhiệm vụ: không trang bị, không chỉ số, không bán (không khai giá), không vào bảng rơi / cửa hàng; thẻ vật ghi phẩm
  // "Bất diệt". Có hồn đã thu thì túi luôn có đúng một lá (mất thì trả lại), hết hồn thì cất đi.
  const PHIEN = { id: 'item.dao_lu_tai_sinh_duong_hon_phien', ten: 'Dưỡng Hồn Phiên', hinh: '/img/vat/phap_khi/van_hon_phien.webp' };
  const NHAN_CU = { id: 'item.dao_lu_tai_sinh_duong_hon_gioi', hinh: '/img/vat/phap_khi/nhan_tan_hon.webp' }; // save cũ: đổi sang phiên
  const MAU_BAT_DIET = '#b8860b';
  const EV_NGO_LOI = 'ev.dao_lu_tai_sinh_ngo_loi';
  const HAN_DAP_LE = 3; // năm: người sống lại (không ngỏ lời) gửi quà đáp lễ sau chừng này
  // Quà đáp lễ: ít nhất Thiên phẩm (pham_cap 5; 6 Tiên phẩm, 7 Thần phẩm), rút phẩm theo trọng số rồi rút món trong phẩm.
  // Chỉ đan dược, linh dược, pháp khí, công pháp, phù lục; bỏ đồ gia truyền / trấn phái, đồ theo kiếp, Bảo lục
  const LOAI_QUA = new Set(['dan_duoc', 'linh_duoc', 'phap_khi', 'cong_phap', 'phu_luc']);
  const PHAM_QUA = [[5, 6], [6, 3], [7, 1]]; // [phẩm, trọng số]: Thiên 60%, Tiên 30%, Thần 10%
  // Bước 6 (1.5.0): cho nhục thân ngậm cánh Dẫn Hồn Hoa của game (linh dược Tiên phẩm, đấu giá / yêu vực / di tích) dẫn hồn vào thân
  const HOA = { id: 'item.dan_hon_hoa', ten: 'Dẫn Hồn Hoa' };
  const CHUOI = 'chain.dao_lu_tai_sinh_nhuc_than';
  const EV_THU = 'ev.dao_lu_tai_sinh_thu_hon';
  // Sự kiện của từng bước chuỗi (khớp steps trong content/encounters/dao_lu_tai_sinh.yaml)
  const BUOC_EV = { 1: EV_THU, 2: VAT.moc.ev, 3: VAT.nhuong.ev, 4: VAT.lien.ev, 5: 'ev.dao_lu_tai_sinh_nan_than', 6: 'ev.dao_lu_tai_sinh_nhap_hon' };
  const BUOC_VAT = { 2: 'moc', 3: 'nhuong', 4: 'lien' };
  const SO_BUOC = 6;
  const PHIEN_BAN = 2; // 1.1.0 đánh số chuỗi từ bước tìm gỗ; 1.2.0 thêm bước thu hồn ở đầu

  let TT = null; // tt, gán ở boot
  let npcChetGoc = null; // npcChet gốc của game
  let honTrongNhan = []; // tên các hồn đang trú trong lá phiên, cho chú thích vật phẩm (cập nhật ở ready)
  const dataOf = (run) => run?.modData?.[MOD] ?? {};
  const chuan = (d) => ({ ...d, cauVien: { ...(d?.cauVien ?? {}) }, hon: { ...(d?.hon ?? {}) }, than: { ...(d?.than ?? {}) } });
  const ghi = (ctx, msg) => { try { TT.core['kernel/context'].log(ctx, msg); } catch (e) { /* bỏ qua */ } };
  const tenNoi = (world, slot) => {
    if (!slot) return 'nơi xa';
    try { const i = world.info(slot); return i?.diaDanh?.ten || i?.ten || slot; } catch (e) { return slot; }
  };
  const loaiNoi = (world, slot) => { try { return world.info(slot)?.diaDanh?.loai; } catch (e) { return undefined; } };
  // Hàm nội bộ của game, tìm theo tên trong tt.core (không phụ thuộc tên module)
  const hamDaTim = {};
  const ham = (ten) => {
    if (hamDaTim[ten]) return hamDaTim[ten];
    for (const m of Object.values(TT.core)) {
      try { if (typeof m?.[ten] === 'function') return (hamDaTim[ten] = m[ten]); } catch (e) { /* bỏ qua */ }
    }
    throw new Error(`Bản game không có ${ten}`);
  };
  // Ô gần người chơi nhất có địa hình trong `loai`; bỏ ô đang đứng và ô đã có điểm sự kiện (bước tai: truoc không mọc ở đó)
  const ganNhat = (ctx, loai) => {
    const w = ctx.world;
    const cur = w.slots.find((s) => s.id === ctx.run.viTri);
    if (!cur) return null;
    let best = null;
    for (const s of w.slots) {
      if (s.id === ctx.run.viTri || ctx.run.nodes?.[s.id]?.encounter || !loai.includes(loaiNoi(w, s.id))) continue;
      const dd = Math.hypot(s.x - cur.x, s.y - cur.y);
      if (!best || dd < best.dd) best = { id: s.id, dd };
    }
    return best?.id ?? null;
  };
  const nguoiChuoi = (run) => run?.chains?.[CHUOI]?.vars?.doi_tuong;
  // Người nhà: con cháu theo huyết thống (run.family.members, game giữ cả người đã mất); save thiếu family thì theo danh phận con / cháu
  const laNguoiNha = (run, id, n) => Boolean(run?.family?.members?.includes(id)) || n?.danhPhan === 'con' || n?.danhPhan === 'chau';
  // Người được cầu viện và tái sinh khi gặp nạn: đạo lữ hoặc người nhà
  const laNguoiThan = (run, id, n) => n?.danhPhan === 'dao_lu' || laNguoiNha(run, id, n);
  // Cố nhân kiếp trước: người cố định (không phải khách qua đường) đã khuất, không phải đạo lữ, có sự việc ở kiếp khác
  // trong Nhân vật chí (thẻ "Ký ức kiếp trước" của game, chiaNhanVatChi().past)
  const kyUcKiepTruoc = (meta, n) => { try { return ham('chiaNhanVatChi')(meta, n.goc)?.past ?? []; } catch (e) { return []; } };
  const laCoNhan = (ctx, n) => {
    if (!n || n.song !== false || n.danhPhan === 'dao_lu' || !n.goc) return false;
    try { if (!ham('laCoDinh')(ctx, n)) return false; } catch (e) { return false; }
    return kyUcKiepTruoc(ctx.meta, n).length > 0;
  };
  const DONG_KY_UC = { chet: 'chứng kiến người này chết', bi_giet: 'chết dưới tay ngươi', giet_ta: 'kẻ từng giết ngươi', gap: 'đã quen biết', bi_mat: 'biết một bí mật' };
  const dongKyUc = (x) => {
    const dong = DONG_KY_UC[x.muc] ?? (x.muc.startsWith('menh_do.') ? 'cùng trải một mốc mệnh đồ' : x.muc);
    return x.kiep != null ? `Kiếp ${x.kiep}: ${dong}` : dong.charAt(0).toUpperCase() + dong.slice(1);
  };
  // Ghi bước chuỗi như hiệu ứng start_chain / advance_chain của game; namMo gần như ngay, điểm do sinh_nut đặt
  const datBuoc = (ctx, id, buoc, slot) => {
    ctx.run.chains ??= {};
    ctx.run.chains[CHUOI] = { buoc: String(buoc), namMo: ctx.run.nam + (buoc === 1 ? 0 : 0.01), daSinh: false, vars: { doi_tuong: id }, ...(slot ? { slot } : {}) };
  };
  // Dọn điểm sự kiện của chuỗi trên bản đồ (khi chuỗi dứt); chừa điểm đang mở
  const donNut = (ctx) => {
    const ds = new Set(Object.values(BUOC_EV));
    for (const [slot, n] of Object.entries(ctx.run.nodes ?? {})) {
      if (n?.encounter && ds.has(n.encounter) && ctx.run.active?.slot !== slot) ham('clearEncounter')(ctx, slot);
    }
  };
  const dungChuoi = (ctx) => { if (ctx.run.chains?.[CHUOI]) { delete ctx.run.chains[CHUOI]; donNut(ctx); } };
  // Mở chuỗi cho một đạo lữ: chưa thu hồn thì bước 1 tại nơi hồn vương; đã thu thì bước 2 (hay 6 nếu nhục thân đã nặn)
  const moChuoi = (ctx, d, id) => {
    const hon = d.hon[id];
    const ten = ctx.run.npc[id]?.ten ?? 'đạo lữ';
    if (!hon.thu) {
      datBuoc(ctx, id, 1, hon.noi);
      ghi(ctx, hon.coNhan
        ? `Chuỗi Tái sinh ${ten} mở ra. Hồn phách ${ten} còn vương ở ${tenNoi(ctx.world, hon.noi)}: tới đó thu hồn.`
        : `Chuỗi Tái sinh ${ten} mở ra. Hồn phách ${ten} còn vương ở ${tenNoi(ctx.world, hon.noi)}: tới đó thu hồn trước khi tan.`);
    } else if (d.than[id]) {
      datBuoc(ctx, id, 6, d.than[id].noi ?? ctx.run.viTri);
      ghi(ctx, `Chuỗi Tái sinh ${ten} mở ra. Nhục thân đã nặn xong, chỉ chờ đưa hồn vào.`);
    } else {
      const slot = ganNhat(ctx, VAT.moc.noi);
      datBuoc(ctx, id, 2, slot);
      ghi(ctx, `Chuỗi Tái sinh ${ten} mở ra. Việc đầu tiên: tìm ${VAT.moc.ten} ở ${tenNoi(ctx.world, slot)}.`);
    }
  };
  // Hồn chờ mở chuỗi: đã thu, hoặc còn vương và chưa tan
  const honCho = (d, nam) => Object.entries(d.hon ?? {}).filter(([, h]) => h.thu || (h.noi && (h.han == null || nam <= h.han)));
  // Người được ghim (đạo lữ coi như luôn ghim): mất từ khi bật tính năng, chưa xét, không phải bị người chơi giết
  const laGhimMoiMat = (d, id, n) => Boolean(n) && n.song === false && (n.pinned === true || n.danhPhan === 'dao_lu') && !n.biGiet
    && d.ghimTu != null && typeof n.namMat === 'number' && n.namMat >= d.ghimTu && !d.hon?.[id] && !d.cauVien?.[id] && !d.daXetGhim?.[id];
  // Ngỏ lời kết đạo lữ sau khi sống lại (1.6.0): khác giới với người chơi, chưa là đạo lữ, không phải con cháu
  const coTheNgoLoi = (run, id, n) => Boolean(n?.song) && Boolean(n.gioiTinh) && Boolean(run?.nhanVat?.gioiTinh)
    && n.gioiTinh !== run.nhanVat.gioiTinh && n.danhPhan !== 'dao_lu' && !laNguoiNha(run, id, n);
  // Hồn đã tan / siêu thoát / bỏ: ghi đã xét để lần quét sau không mở lại
  const danhDauXet = (d, id) => { d.daXetGhim = { ...(d.daXetGhim ?? {}), [id]: true }; };

  // ---- Chặn cái chết của đạo lữ / người nhà, đổi thành cầu viện ----
  function chanChet(ctx, id, cause) {
    const run = ctx?.run;
    const n = run?.npc?.[id];
    if (!n || !n.song || !laNguoiThan(run, id, n) || n.biGiet || !BAT_CHAN.includes(cause) || run.ketThuc) return false;
    run.modData ??= {};
    const d = chuan(run.modData[MOD]);
    if (d.cauVien[id]) return true; // đang chờ cứu: chưa chết
    let noi;
    try { noi = TT.core['character/npc_place'].npcLocation(ctx, n); } catch (e) { noi = n.home ?? n.que; }
    d.cauVien[id] = { nam: run.nam, han: run.nam + HAN_CUU, noi, cause, killedBy: n.killedBy ?? null };
    run.modData[MOD] = d;
    ghi(ctx, `${n.ten} gặp nạn ở ${tenNoi(ctx.world, noi)}, bóp nát phù cầu cứu gửi về cho ngươi. Phải tới nơi trong sáu tháng, chậm thì không kịp.`);
    return true;
  }
  function vaNpcChet(mod) {
    const P = globalThis.__tuTienPatch?.['core/character/npc'];
    const i = P ? P[0].split(',').indexOf('npcChet') : -1;
    const goc = i >= 0 ? P[1]()[i] : null;
    const dat = i >= 0 ? P[2][i] : null;
    if (typeof goc !== 'function' || typeof dat !== 'function') {
      mod.log('Bản game không cho vá npcChet: tắt phần cầu viện, phần tái sinh vẫn dùng được');
      return;
    }
    npcChetGoc = goc;
    dat(function (ctx, id, cause, year) {
      try { if (chanChet(ctx, id, cause)) return undefined; } catch (e) { mod.log('lỗi cầu viện', e); }
      return goc.call(this, ctx, id, cause, year);
    });
  }
  // Thông tin các tàn hồn trong lá phiên, mỗi hồn một dòng [tên, tình trạng] cho thẻ vật
  function dongTanHon() {
    let r;
    try { r = TT.state()?.run; } catch (e) { return []; }
    const d = dataOf(r);
    const ai = nguoiChuoi(r);
    const buoc = Number(r?.chains?.[CHUOI]?.buoc);
    const ds = Object.entries(d.hon ?? {}).filter(([, x]) => x.thu).map(([id, x]) => {
      const n = r.npc?.[id];
      const ai_la = x.coNhan ? 'cố nhân kiếp trước' : n?.danhPhan === 'dao_lu' ? 'đạo lữ' : laNguoiNha(r, id, n) ? 'người nhà' : x.ghim ? 'người được ghim' : 'cố nhân';
      const tinh = id === ai ? `đang làm chuỗi Tái sinh, bước ${buoc}/${SO_BUOC}` : d.than?.[id] ? 'nhục thân đã nặn, chờ đưa hồn vào' : 'chờ tới lượt chuỗi Tái sinh';
      return [n?.ten ?? id, `${ai_la} · ${tinh}`];
    });
    return ds.length ? ds : [['Tàn hồn', 'Chưa có']];
  }

  // ---- Dưỡng Hồn Phiên: không vứt, bán, nộp, cất; luôn ở ô đầu hành trang (vá hàm lõi qua __tuTienPatch như npcChet) ----
  const vaHam = (mod, mo, ten, boc) => {
    const P = globalThis.__tuTienPatch?.[mo];
    const i = P ? P[0].split(',').indexOf(ten) : -1;
    const goc = i >= 0 ? P[1]()[i] : null;
    const dat = i >= 0 ? P[2][i] : null;
    if (typeof goc !== 'function' || typeof dat !== 'function') { mod.log(`Bản game không cho vá ${mo}.${ten}`); return false; }
    dat(boc(goc));
    return true;
  };
  function khoaPhien(mod) {
    const LY_DO = `${PHIEN.ten} giữ tàn hồn, không vứt, bán, nộp hay cất đi được.`;
    // Luôn khóa, không mở được: game đã chặn vật khóa ở vứt (kể cả vứt loạt, phím Del), bán, bán nhanh, gửi bán đấu giá,
    // nộp bảo khố / đơn hàng tông, tặng người, thôn phệ, bị trộm kho
    vaHam(mod, 'core/character/item_lock', 'isItemLocked', (goc) => function (nv, id) { return id === PHIEN.id || goc.call(this, nv, id); });
    vaHam(mod, 'core/character/item_lock', 'toggleItemLock', (goc) => function (ctx, id) { return id === PHIEN.id ? LY_DO : goc.call(this, ctx, id); });
    // Không cất vào kho (kho động phủ và mọi kho đi qua depositToStorage; hàm này không xét khóa)
    vaHam(mod, 'core/progress/dong_phu', 'depositToStorage', (goc) => function (ctx, kho, sucChua, id) { return id === PHIEN.id ? LY_DO : goc.apply(this, arguments); });
    // Túi đầy vẫn vào thẳng túi, không rơi vào chỗ "chờ cất" (ở đó có nút Bỏ lại không xét khóa); lỡ ở đó thì không bỏ lại được
    vaHam(mod, 'core/character/tui_do', 'conCho', (goc) => function (nv, content, id) { return id === PHIEN.id || goc.apply(this, arguments); });
    vaHam(mod, 'core/character/tui_do', 'boDoCho', (goc) => function (ctx, id) { return id === PHIEN.id ? LY_DO : goc.apply(this, arguments); });
    // Bố cục túi luôn đặt lá phiên ở ô đầu: đổi chỗ, kéo thả, sắp xếp xong thì lá phiên vẫn về ô 1 (món ở ô 1 đổi sang chỗ cũ của phiên)
    vaHam(mod, 'core/character/tui_do', 'bayTui', (goc) => function () {
      const r = goc.apply(this, arguments);
      const k = Array.isArray(r) ? r.indexOf(PHIEN.id) : -1;
      if (k > 0) { r[k] = r[0]; r[0] = PHIEN.id; }
      return r;
    });
  }

  // Người mất thật (hết hạn / thua / bỏ chạy): gọi npcChet gốc, hồn vương lại nơi đó; chuỗi tái sinh tự mở ở bộ theo dõi
  function chetThat(ctx, d, id, cv) {
    const n = ctx.run.npc[id];
    if (n?.song) {
      if (npcChetGoc) npcChetGoc(ctx, id, cv?.cause ?? 'tu_nan');
      else TT.core['character/npc'].npcChet(ctx, id, cv?.cause ?? 'tu_nan');
    }
    delete d.cauVien[id];
    d.hon[id] = { noi: cv?.noi ?? null, han: ctx.run.nam + HAN_HON, thu: false };
  }

  // ---- Hồi sinh ----
  // he: hệ linh căn của nhục thân mới (moc / tho / thuy)
  function hoiSinh(ctx, id, he) {
    const n = ctx.run.npc[id];
    if (!n) return;
    n.song = true;
    delete n.namMat;
    delete n.deathCause;
    delete n.killedBy;
    delete n.biGiet;
    const TM = TT.core['kernel/realms']?.TIEU_MAX ?? 3;
    if (n.canhGioi > 1) { n.canhGioi -= 1; n.tieuCanhGioi = TM; } else { n.canhGioi = 1; n.tieuCanhGioi = 0; }
    n.tuVi = 0;
    n.home = ctx.run.viTri;
    n.namCapNhat = ctx.run.nam;
    n.haoCam = Math.max(n.haoCam ?? 0, 80);
    // Nhục thân mới: Thiên linh căn một hệ, Bách Thảo thể; phẩm chất tu suy lại theo luật của game (ra thiên kiêu)
    n.spiritRoot = { pham: LINH_CAN_MOI, he: [HE_TEN[he] ? he : heMacDinh(id)] };
    if (ctx.content?.theChat?.has?.(THE_CHAT_MOI)) n.constitution = THE_CHAT_MOI;
    try { n.phamChat = ham('temperFromRoot')(n.spiritRoot, n.constitution); } catch (e) { n.phamChat = 'thien_kieu'; }
  }

  function boot(tt, mod) {
    TT = tt;
    for (const v of Object.values(VAT)) tt.assets.set('item', v.id, v.hinh);
    tt.assets.set('item', PHIEN.id, PHIEN.hinh);
    tt.assets.set('item', NHAN_CU.id, NHAN_CU.hinh);
    // Thẻ vật của lá phiên: phẩm "Bất diệt" (game không có phẩm này; không thêm phẩm thật vì phẩm mod lan sang rơi đồ / luyện chế)
    try {
      // Bấm vào lá phiên: chỉ mô tả và thông tin các tàn hồn bên trong (bỏ hết dòng thông số khác)
      mod.modify('itemCard', ({ item, value }) => (item !== PHIEN.id ? value : {
        ...value,
        ...(value.pham ? { pham: { label: 'Bất diệt', color: MAU_BAT_DIET } } : {}),
        rows: dongTanHon(),
        capLine: null,
        extra: [],
      }));
      mod.modify('itemTile', ({ item, value }) => (item === PHIEN.id ? { ...value, color: MAU_BAT_DIET } : value));
    } catch (e) { mod.log('Bản game không có móc itemCard / itemTile: lá phiên hiện phẩm gốc', e); }
    vaNpcChet(mod);
    khoaPhien(mod);
    mod.modify('itemTooltip', ({ item, value }) => (item === PHIEN.id && honTrongNhan.length ? [...value, `Tàn hồn đang trú (${honTrongNhan.length}): ${honTrongNhan.join(', ')}`] : value));

    const can = (cond, msg) => { if (!cond) throw new tt.core['kernel/context'].LoiNguoiChoi(msg); };
    // openEncounter lúc đang có sự kiện / trận thì game ném lỗi và tắt mod: chặn trước bằng lỗi người chơi
    const ranh = (ctx) => can(!ctx.run.active && !ctx.run.tran, 'Đang có việc khác, xong rồi hãy làm');
    const idSuKien = (ctx, du) => ctx.enc?.vars?.doi_tuong ?? du;

    // Hết hạn cầu viện / người đã mất vì lẽ khác
    mod.addAction('het_han', (ctx, args, h) => {
      const d = chuan(h.data());
      const cv = d.cauVien[args?.id];
      if (!cv) return 'khong_tick';
      const n = ctx.run.npc[args.id];
      const daMat = !n?.song;
      chetThat(ctx, d, args.id, cv);
      h.setData(d);
      if (!daMat) ghi(ctx, `Ngươi không tới kịp. ${n.ten} đã ngã xuống ở ${tenNoi(ctx.world, cv.noi)}. Hồn phách còn vương lại đó ba năm.`);
      return 'khong_tick';
    });
    mod.addAction('mo_cuu', (ctx, args, h) => {
      const d = chuan(h.data());
      ranh(ctx);
      can(d.cauVien[args?.id], 'Không còn lời cầu viện này');
      h.setData({ ...d, dangCuu: args.id });
      h.openEncounter('ev.dao_lu_tai_sinh_cuu_vien', { doi_tuong: args.id });
    });
    mod.addAction('hon_tan', (ctx, args, h) => {
      const d = chuan(h.data());
      const hon = d.hon[args?.id];
      if (!hon || hon.thu) return 'khong_tick';
      delete d.hon[args.id];
      danhDauXet(d, args.id);
      h.setData(d);
      if (nguoiChuoi(ctx.run) === args.id) dungChuoi(ctx);
      ghi(ctx, `Hồn phách ${ctx.run.npc[args.id]?.ten ?? 'đạo lữ'} ở ${tenNoi(ctx.world, hon.noi)} đã tan theo gió.`);
      return 'khong_tick';
    });
    // Tới nơi hồn vương: mở sự kiện thu hồn (bỏ điểm bước 1 ở đó để không mở hai lần)
    mod.addAction('mo_thu_hon', (ctx, args, h) => {
      const d = chuan(h.data());
      ranh(ctx);
      can(d.hon[args?.id] && !d.hon[args.id].thu, 'Không còn hồn phách để thu');
      if (ctx.run.nodes?.[ctx.run.viTri]?.encounter === EV_THU) ham('clearEncounter')(ctx, ctx.run.viTri);
      h.setData({ ...d, dangThu: args.id });
      h.openEncounter(EV_THU, { doi_tuong: args.id });
    });
    // Cố nhân kiếp trước đã khuất: người chơi chủ động gọi hồn. Hồn vương ở chỗ đóng của người đó (game không ghi nơi chết),
    // không tan theo hạn; chuỗi Tái sinh tự mở khi không có chuỗi nào đang chạy.
    mod.addAction('goi_hon', (ctx, args, h) => {
      const d = chuan(h.data());
      const id = args?.id;
      const n = ctx.run.npc?.[id];
      can(laCoNhan(ctx, n), 'Người này không gọi hồn được');
      can(!d.hon[id], 'Đã gọi hồn người này rồi');
      const noi = n.home ?? n.que ?? ctx.run.viTri;
      d.hon[id] = { noi, han: null, thu: false, coNhan: true };
      h.setData(d);
      ghi(ctx, `Ngươi đốt một nén hương, khấn tên ${n.ten} theo ký ức kiếp trước. Khói hương bay về phía ${tenNoi(ctx.world, noi)}: hồn phách người ấy còn vương ở đó.`);
      return 'khong_tick';
    });
    // Đạo lữ đã mất trước khi cài mod: coi như đã thu hồn (theo yêu cầu người chơi)
    mod.addAction('quet_cu', (ctx, _args, h) => {
      const d = chuan(h.data());
      if (d.daQuetCu) return 'khong_tick';
      for (const [id, n] of Object.entries(ctx.run.npc ?? {})) {
        if (n?.danhPhan === 'dao_lu' && n.song === false && !n.biGiet && !d.hon[id]) d.hon[id] = { noi: null, han: null, thu: true, cu: true };
      }
      d.daQuetCu = true;
      d.phienBan = PHIEN_BAN;
      h.setData(d);
      return 'khong_tick';
    });
    // Người nhà đã mất trước bản 1.4.0: coi như đã thu hồn như đạo lữ, nhưng chỉ người chết vì nạn (tử nạn, bị NPC giết, save cũ
    // không ghi lý do); hết thọ hay chết khi đột phá thì không, như luật cầu viện
    mod.addAction('quet_nha', (ctx, _args, h) => {
      const d = chuan(h.data());
      if (d.daQuetNha) return 'khong_tick';
      for (const [id, n] of Object.entries(ctx.run.npc ?? {})) {
        if (n?.song === false && !n.biGiet && !d.hon[id] && laNguoiNha(ctx.run, id, n) && !['het_tho', 'dot_pha'].includes(n.deathCause)) {
          d.hon[id] = { noi: null, han: null, thu: true, cu: true };
        }
      }
      d.daQuetNha = true;
      h.setData(d);
      return 'khong_tick';
    });
    // Bật tính năng người được ghim: chỉ tính người mất từ năm này (người đã mất trước đó không tự mở)
    mod.addAction('ghim_bat', (ctx, _args, h) => {
      const d = chuan(h.data());
      if (d.ghimTu != null) return 'khong_tick';
      d.ghimTu = ctx.run.nam;
      h.setData(d);
      return 'khong_tick';
    });
    // Người được ghim vừa mất: hồn vương ở chỗ người đó (nơi đang ở lúc mất, không rõ thì chỗ đóng / quê) 3 năm
    mod.addAction('ghim_mat', (ctx, args, h) => {
      const d = chuan(h.data());
      for (const id of Array.isArray(args?.ids) ? args.ids : []) {
        const n = ctx.run.npc?.[id];
        if (!laGhimMoiMat(d, id, n)) continue;
        danhDauXet(d, id);
        let noi;
        try { noi = TT.core['character/npc_place'].npcLocation(ctx, n); } catch (e) { /* bỏ qua */ }
        noi = noi || n.home || n.que;
        if (!noi) continue;
        d.hon[id] = { noi, han: ctx.run.nam + HAN_HON, thu: false, ghim: true };
        ghi(ctx, `${n.ten} đã mất. Hồn phách còn vương ở ${tenNoi(ctx.world, noi)}, ba năm nữa là tan: tới đó thu hồn vào ${PHIEN.ten} để làm chuỗi Tái sinh.`);
      }
      h.setData(d);
      return 'khong_tick';
    });
    // Lưu từ bản 1.1.0: chuỗi cũ đánh số 1-4 (gỗ, đất, sen, nặn) thành 2-5
    mod.addAction('nang_cap', (ctx, _args, h) => {
      const d = chuan(h.data());
      if (d.phienBan === PHIEN_BAN) return 'khong_tick';
      const c = ctx.run.chains?.[CHUOI];
      if (c && Number(c.buoc) >= 1 && Number(c.buoc) <= 4) c.buoc = String(Number(c.buoc) + 1);
      delete d.dangNan;
      d.phienBan = PHIEN_BAN;
      h.setData(d);
      return 'khong_tick';
    });
    // Có hồn đã thu thì túi có đúng một Dưỡng Hồn Phiên (lỡ vứt / mất thì trả lại, thừa thì bớt), hết hồn thì cất đi.
    // Save cũ còn Dưỡng Hồn Giới (mỗi hồn một nhẫn): bỏ hết nhẫn, hồn chuyển sang lá phiên.
    mod.addAction('bu_nhan', (ctx, _args, h) => {
      const td = tt.core['character/tui_do'];
      const tui = ctx.run.nhanVat.tuiDo ?? {};
      const nhanCu = tui[NHAN_CU.id] ?? 0;
      if (nhanCu > 0) td.layKhoiTui(ctx, NHAN_CU.id, nhanCu);
      // Lá phiên lỡ nằm ở chỗ "chờ cất" (bản trước khi vá conCho): bỏ ở đó, phát lại thẳng vào túi bên dưới
      const cho = ctx.run.nhanVat.choCat;
      if (cho?.[PHIEN.id]) { delete cho[PHIEN.id]; if (!Object.keys(cho).length) delete ctx.run.nhanVat.choCat; }
      const can = Object.values(chuan(h.data()).hon).some((x) => x.thu) ? 1 : 0;
      const co = tui[PHIEN.id] ?? 0;
      if (co < can) td.nhanVaoTui(ctx, PHIEN.id, can - co, 'mod');
      else if (co > can) td.layKhoiTui(ctx, PHIEN.id, co - can);
      if (nhanCu > 0) ghi(ctx, `${nhanCu} chiếc Dưỡng Hồn Giới cũ tan thành sương, các tàn hồn trong đó dời sang một lá ${PHIEN.ten}.`);
      return 'khong_tick';
    });
    // Không có chuỗi đang chạy mà còn hồn chờ: tự mở chuỗi cho người đầu tiên
    mod.addAction('tu_mo', (ctx, _args, h) => {
      if (ctx.run.chains?.[CHUOI]) return 'khong_tick';
      const d = chuan(h.data());
      const [id] = honCho(d, ctx.run.nam)[0] ?? [];
      if (id) moChuoi(ctx, d, id);
      return 'khong_tick';
    });
    // Game chỉ sinh điểm sự kiện của chuỗi ở nhịp thế giới (5 năm một lần). Bước tới hạn thì mod tự đặt điểm cho riêng chuỗi này,
    // theo đúng cách của game (karma.slotCuaBuoc + director.spawnNode). Ô định sẵn bị chiếm thì đổi sang ô gần nhất cùng địa hình.
    mod.addAction('sinh_nut', (ctx) => {
      const c = ctx.run.chains?.[CHUOI];
      const st = c && ctx.content.chains.get(CHUOI)?.steps[c.buoc];
      if (!st || ctx.run.nam < c.namMo || ctx.run.active || ctx.run.tran) return 'khong_tick';
      if (Object.values(ctx.run.nodes ?? {}).some((n) => n?.encounter === st.encounter)) { c.daSinh = true; return 'khong_tick'; }
      let slot = ham('slotCuaBuoc')(ctx, st, c);
      if (!slot && c.buoc !== '1') {
        // bước tìm vật liệu: ô gần nhất cùng địa hình; bước nặn thân / nhập hồn: ngay chỗ người chơi đang đứng
        const vl = VAT[BUOC_VAT[c.buoc]];
        const moi = vl ? ganNhat(ctx, vl.noi) : ctx.run.viTri;
        if (moi && moi !== c.slot) { c.slot = moi; slot = ham('slotCuaBuoc')(ctx, st, c); }
      }
      if (slot && ham('spawnNode')(ctx, slot, st.encounter, c.vars ? { vars: c.vars } : {})) c.daSinh = true;
      return 'khong_tick';
    });
    // Từ bỏ: để hồn siêu thoát, khép chuỗi
    mod.addAction('tu_bo', (ctx, _args, h) => {
      ranh(ctx);
      const id = nguoiChuoi(ctx.run);
      const d = chuan(h.data());
      if (id && d.hon[id]) {
        delete d.hon[id]; // lá phiên hết hồn thì bu_nhan cất đi
        delete d.than[id];
        danhDauXet(d, id);
        h.setData(d);
        ghi(ctx, `Ngươi để hồn phách ${ctx.run.npc[id]?.ten ?? 'đạo lữ'} siêu thoát.`);
      }
      dungChuoi(ctx);
      return 'khong_tick';
    });

    // ---- Hiệu ứng dùng trong sự kiện ----
    // Đặt chỗ cho bước kế của chuỗi: ô gần nhất đúng địa hình của vật liệu (rừng / núi, cốc / đầm, thác). Chạy sau advance_chain
    // vì advance_chain ghi slot = chỗ sự kiện vừa xong.
    mod.addEffect(`${MOD}_dat_noi`, (v, ctx) => {
      const c = ctx.run.chains?.[CHUOI];
      const vl = VAT[v];
      if (!c || !vl) return;
      // advance_chain gộp biến của sự kiện vừa xong (vd. {yeu}) vào chuỗi; bỏ đi để bước sau tự chọn yêu thú mới
      if (c.vars) c.vars = { doi_tuong: c.vars.doi_tuong };
      const slot = ganNhat(ctx, vl.noi);
      if (slot) c.slot = slot;
    }, { validate: (v) => (VAT[v] ? undefined : 'cần moc / nhuong / lien') });
    mod.addEffect(`${MOD}_cuu_xong`, (_v, ctx, _e, h) => {
      const d = chuan(h.data());
      const id = idSuKien(ctx, d.dangCuu);
      const n = ctx.run.npc[id];
      delete d.cauVien[id];
      delete d.dangCuu;
      h.setData(d);
      if (n) {
        n.haoCam = Math.min(100, (n.haoCam ?? 0) + 10);
        ghi(ctx, `Ngươi kịp tới. ${n.ten} dựa vào vai ngươi thở dốc, máu trên áo đã khô: "Biết ngay ngươi sẽ tới."`);
      }
    });
    mod.addEffect(`${MOD}_cuu_hong`, (_v, ctx, _e, h) => {
      const d = chuan(h.data());
      const id = idSuKien(ctx, d.dangCuu);
      const cv = d.cauVien[id] ?? { noi: ctx.run.viTri, cause: 'tu_nan' };
      const n = ctx.run.npc[id];
      chetThat(ctx, d, id, cv);
      delete d.dangCuu;
      h.setData(d);
      if (n) ghi(ctx, `${n.ten} ngã xuống trước mắt ngươi. Một luồng âm khí còn lởn vởn quanh chỗ đó, chưa chịu tan.`);
    });
    // Bước 1: hồn trú vào Dưỡng Hồn Phiên (chưa có lá phiên thì vào túi); người của chuỗi thì sang bước 2
    mod.addEffect(`${MOD}_thu_hon`, (_v, ctx, _e, h) => {
      const d = chuan(h.data());
      const id = idSuKien(ctx, d.dangThu);
      delete d.dangThu;
      if (d.hon[id] && !d.hon[id].thu) {
        d.hon[id] = { ...d.hon[id], thu: true };
        if ((ctx.run.nhanVat.tuiDo?.[PHIEN.id] ?? 0) < 1) tt.core['character/tui_do'].nhanVaoTui(ctx, PHIEN.id, 1, 'mod');
      }
      h.setData(d);
      if (nguoiChuoi(ctx.run) === id) {
        const slot = ganNhat(ctx, VAT.moc.noi);
        datBuoc(ctx, id, 2, slot);
        ghi(ctx, `Việc kế tiếp: tìm ${VAT.moc.ten} ở ${tenNoi(ctx.world, slot)}.`);
      }
    });
    mod.addEffect(`${MOD}_de_hon`, (_v, ctx, _e, h) => {
      const d = chuan(h.data());
      const id = idSuKien(ctx, d.dangThu);
      delete d.hon[id];
      delete d.dangThu;
      danhDauXet(d, id);
      h.setData(d);
      if (nguoiChuoi(ctx.run) === id) dungChuoi(ctx);
    });
    // Bước 5: nặn nhục thân (người chơi Kết Đan), dùng ba vật liệu; xong thì sang bước 6 ngay tại chỗ.
    // Giá trị là vật làm chủ (moc / nhuong / lien): quyết định hệ Thiên linh căn của thân mới.
    mod.addEffect(`${MOD}_nan_than`, (v, ctx, _e, h) => {
      const d = chuan(h.data());
      const id = idSuKien(ctx, nguoiChuoi(ctx.run));
      const nv = ctx.run.nhanVat;
      const noi = ctx.enc?.slot ?? ctx.run.viTri;
      const thieu = Object.values(VAT).filter((v) => (nv.tuiDo[v.id] ?? 0) < 1);
      if (!d.hon[id]?.thu || nv.canhGioi < CG_NAN || thieu.length) {
        datBuoc(ctx, id, 5, noi);
        ghi(ctx, thieu.length ? `Thiếu ${thieu.map((v) => v.ten).join(', ')}: chưa nặn được nhục thân.` : 'Chưa nặn được nhục thân.');
        return;
      }
      for (const x of Object.values(VAT)) tt.core['character/tui_do'].layKhoiTui(ctx, x.id, 1);
      const he = VAT[v]?.he ?? heMacDinh(id);
      d.than[id] = { nam: ctx.run.nam, noi, he };
      h.setData(d);
      datBuoc(ctx, id, 6, noi);
      ghi(ctx, `Một năm canh lửa, nhục thân ${ctx.run.npc[id]?.ten ?? 'đạo lữ'} đã thành hình, nằm yên như đang ngủ. Linh khí trong thân thuần một hệ ${HE_TEN[he]}, da thịt thơm mùi trăm thứ cỏ thuốc. Muốn đưa hồn vào, tu vi ngươi phải tới Nguyên Anh.`);
    }, { validate: (v) => (v === true || VAT[v] ? undefined : 'cần moc / nhuong / lien') });
    // Bước 6: đưa hồn vào nhục thân (người chơi Nguyên Anh): sống lại, tụt một đại cảnh giới
    mod.addEffect(`${MOD}_nhap_hon`, (_v, ctx, _e, h) => {
      const d = chuan(h.data());
      const id = idSuKien(ctx, nguoiChuoi(ctx.run));
      const n = ctx.run.npc[id];
      const noi = ctx.enc?.slot ?? ctx.run.viTri;
      const coHoa = (ctx.run.nhanVat.tuiDo?.[HOA.id] ?? 0) >= 1;
      if (!n || !d.hon[id]?.thu || !d.than[id] || ctx.run.nhanVat.canhGioi < CG_NHAP || !coHoa) {
        datBuoc(ctx, id, 6, noi);
        ghi(ctx, coHoa ? 'Hồn phách chưa nhập được vào nhục thân.' : `Thiếu ${HOA.ten}: hồn rời lá phiên sẽ lạc, chưa đưa vào thân được.`);
        return;
      }
      tt.core['character/tui_do'].layKhoiTui(ctx, HOA.id, 1); // lá phiên giữ lại, hết hồn thì bu_nhan cất đi
      const he = d.than[id].he ?? heMacDinh(id);
      const coNhan = d.hon[id].coNhan;
      hoiSinh(ctx, id, he);
      delete d.hon[id];
      delete d.than[id];
      if (d.daXetGhim?.[id]) { d.daXetGhim = { ...d.daXetGhim }; delete d.daXetGhim[id]; } // sống lại: mất lần nữa vẫn được báo
      // Báo đáp (1.6.0): khác giới thì xong sự kiện này ngỏ lời kết đạo lữ; còn lại (cùng giới, hoặc đã là đạo lữ / con cháu)
      // hẹn ba năm sau gửi một món quà ngẫu nhiên
      const ngoLoi = coTheNgoLoi(ctx.run, id, n);
      if (ngoLoi) d.ngoLoi = id;
      else d.dapLe = { ...(d.dapLe ?? {}), [id]: ctx.run.nam + HAN_DAP_LE };
      h.setData(d);
      if (ctx.run.chains) delete ctx.run.chains[CHUOI];
      ghi(ctx, coNhan
        ? `Dưỡng Hồn Phiên khẽ phất, một luồng hồn quang tách khỏi lá phiên, chui vào giữa trán nhục thân. ${n.ten} mở mắt, nhìn ngươi hồi lâu như cố nhớ một chuyện rất xa. Nhục thân còn non, tu vi tụt một đại cảnh giới, nhưng là Thiên linh căn hệ ${HE_TEN[he]}, Bách Thảo thể.`
        : `Dưỡng Hồn Phiên khẽ phất, một luồng hồn quang tách khỏi lá phiên, chui vào giữa trán nhục thân. ${n.ten} mở mắt, gọi tên ngươi. Nhục thân còn non, tu vi tụt một đại cảnh giới, nhưng là Thiên linh căn hệ ${HE_TEN[he]}, Bách Thảo thể.`);
      if (!ngoLoi) ghi(ctx, `${n.ten} chắp tay: "Ơn này ta ghi tạc. Ba năm nữa, ta sẽ có lễ đáp lại."`);
      try { tt.ui.toast(`${n.ten} đã sống lại`); } catch (e) { /* bỏ qua */ }
    });
    // Ngỏ lời kết đạo lữ: mở sau khi sự kiện hồn nhập nhục thân đã xong
    mod.addAction('mo_ngo_loi', (ctx, _args, h) => {
      const d = chuan(h.data());
      const id = d.ngoLoi;
      ranh(ctx);
      delete d.ngoLoi;
      h.setData(d);
      if (!coTheNgoLoi(ctx.run, id, ctx.run.npc?.[id])) return 'khong_tick';
      h.openEncounter(EV_NGO_LOI, { doi_tuong: id });
    });
    // Quà đáp lễ tới hạn: một món ít nhất Thiên phẩm vào túi (game / mod khác chặn món nào thì rút món khác, tối đa 8 lần)
    mod.addAction('dap_le', (ctx, args, h) => {
      const d = chuan(h.data());
      const id = args?.id;
      if (d.dapLe?.[id] == null || ctx.run.nam < d.dapLe[id]) return 'khong_tick';
      d.dapLe = { ...d.dapLe };
      delete d.dapLe[id];
      h.setData(d);
      const n = ctx.run.npc?.[id];
      if (!n?.song) { ghi(ctx, `Lời hẹn đáp lễ của ${n?.ten ?? 'cố nhân'} không còn ai giữ: người ấy đã khuất.`); return 'khong_tick'; }
      const theoPham = new Map();
      for (const it of ctx.content.items.values()) {
        if (!LOAI_QUA.has(it.loai) || !(it.pham_cap >= 5) || it.thuoc || it.theo_kiep || it.goi_y || !(it.gia > 0)) continue;
        if (String(it.id).startsWith(`item.${MOD}_`)) continue; // vật liệu / lá phiên của chính mod này
        if (!theoPham.has(it.pham_cap)) theoPham.set(it.pham_cap, []);
        theoPham.get(it.pham_cap).push(it);
      }
      const rng = ctx.rngFor ? ctx.rngFor(`${MOD}|dap_le|${id}|${ctx.run.nam}`) : { next: Math.random };
      const tui = ctx.run.nhanVat.tuiDo;
      for (let lan = 0; lan < 8; lan++) {
        const pham = PHAM_QUA.filter(([p]) => theoPham.get(p)?.length);
        if (!pham.length) break;
        let x = rng.next() * pham.reduce((s, [, w]) => s + w, 0);
        const [p] = pham.find(([, w]) => (x -= w) < 0) ?? pham[pham.length - 1];
        const ds = theoPham.get(p);
        const it = ds.splice(Math.floor(rng.next() * ds.length), 1)[0];
        const truoc = tui[it.id] ?? 0;
        try { tt.core['character/tui_do'].nhanVaoTui(ctx, it.id, 1, 'mod'); } catch (e) { continue; }
        if ((tui[it.id] ?? 0) <= truoc) continue; // bị móc nhận vật chặn
        ghi(ctx, `Người của ${n.ten} mang tới một hộp gỗ, trong có ${it.ten} cùng mảnh thư: "Lễ đáp ơn tái sinh, ba năm trước đã hẹn."`);
        try { tt.ui.toast(`${n.ten} gửi quà đáp lễ: ${it.ten}`); } catch (e) { /* bỏ qua */ }
        return 'khong_tick';
      }
      ghi(ctx, `${n.ten} gửi lời xin lỗi: món lễ định tặng chưa tìm được, ân tình xin ghi nhớ.`);
      return 'khong_tick';
    });
    // Nhận lời ngỏ: trao danh phận đạo lữ theo luật của game (sư môn cấm thì báo lý do, không ép)
    mod.addEffect(`${MOD}_ket_dao_lu`, (_v, ctx) => {
      const id = idSuKien(ctx);
      const n = ctx.run.npc?.[id];
      if (!n?.song) return;
      const NPC = TT.core['character/npc'];
      let chan;
      try { chan = NPC.bondBlock(ctx, id, 'dao_lu'); } catch (e) { /* bản game không có thì bỏ qua */ }
      let ok = false;
      if (!chan) { try { ok = NPC.datDanhPhan(ctx, id, 'dao_lu') !== false; } catch (e) { chan = String(e?.message || e); } }
      if (ok && n.danhPhan === 'dao_lu') {
        n.haoCam = 100;
        ghi(ctx, `Ngươi gật đầu. ${n.ten} nắm lấy tay ngươi, lần này không buông. Từ nay hai người là đạo lữ.`);
      } else {
        ghi(ctx, `Duyên này chưa thành: ${chan || 'luật lệ không cho kết thêm đạo lữ lúc này'}. ${n.ten} vẫn nhớ ơn ngươi.`);
      }
    });
  }

  function ready(tt, mod) {
    const world = () => tt.game.env.world;
    const daBao = new Set();
    let hen = false;
    let lanCuoi = 0;
    let lanNut = 0;
    let chuoiCu; // undefined: chưa xem lần nào (không báo chuỗi có sẵn lúc vào game)
    let lanQuetGhim = 0;
    const daBaoGhim = new Set(); // hồn của người được ghim đã báo (lần xem đầu chỉ ghi nhận, không báo lại hồn có sẵn)
    let daXemGhim = false;
    const goi = (ten, args) => { try { tt.game.modAction(MOD, ten, args); } catch (e) { mod.log(ten, e); } };

    // Bấm vào Dưỡng Hồn Phiên: khung chi tiết (modal ở màn hẹp, khung nổi ở màn rộng) chỉ để mô tả và tàn hồn, ẩn hàng nút
    // (Khóa / Mở khóa, Vứt…), giữ nút Đóng. Nhận khung theo tên vật ở đầu khung, như mod Tiên Duyên dò khung vật.
    try {
      const css = document.createElement('style');
      css.textContent = '.dlts-phien .ui-modal-footer{display:none!important}'
        + '.dlts-phien .bnv-the-noi-nut>:not(.bnv-the-noi-dong){display:none!important}';
      (document.head || document.body).append(css);
      let henDanh = 0;
      const danhDau = () => {
        henDanh = 0;
        for (const k of document.querySelectorAll('.bnv-vat-modal, .bnv-the-noi')) {
          const ten = k.querySelector('.bnv-tt-dau b')?.textContent?.trim();
          k.classList.toggle('dlts-phien', ten === PHIEN.ten);
        }
      };
      new MutationObserver(() => { if (!henDanh) henDanh = requestAnimationFrame(danhDau); }).observe(document.body, { childList: true, subtree: true });
    } catch (e) { mod.log('không ẩn được hàng nút của Dưỡng Hồn Phiên', e); }

    // Theo dõi: báo cầu viện mới, hết hạn, tới nơi thì mở trận cứu / thu hồn, tự mở chuỗi, đặt điểm sự kiện.
    // Nghỉ 1,5 giây giữa các lần gọi để không gọi dồn.
    const xem = () => {
      if (hen) return;
      const r = tt.state().run;
      if (!r || r.ketThuc) return;
      const d = dataOf(r);
      honTrongNhan = Object.entries(d.hon ?? {}).filter(([, x]) => x.thu).map(([id]) => r.npc?.[id]?.ten ?? id);
      // Báo khi chuỗi mở cho người mới
      const ai = nguoiChuoi(r) ?? null;
      if (ai !== chuoiCu) {
        if (ai && chuoiCu !== undefined) { try { tt.ui.toast(`Chuỗi Tái sinh ${r.npc[ai]?.ten ?? ''} đã mở, xem ở Ghi chú`); } catch (e) { /* bỏ qua */ } }
        chuoiCu = ai;
      }
      // Báo hồn mới của người được ghim
      for (const [id, x] of Object.entries(d.hon ?? {})) {
        if (!x.ghim || x.thu || daBaoGhim.has(id)) continue;
        daBaoGhim.add(id);
        if (daXemGhim) { try { tt.ui.toast(`${r.npc?.[id]?.ten ?? 'Người được ghim'} đã mất, hồn vương ở ${tenNoi(world(), x.noi)} ba năm: tới thu hồn.`); } catch (e) { /* bỏ qua */ } }
      }
      daXemGhim = true;
      if (r.tran || r.active) return;
      let viec = null;
      if (!d.daQuetCu) viec = ['quet_cu', {}];
      else if (d.phienBan !== PHIEN_BAN) viec = ['nang_cap', {}];
      else if (!d.daQuetNha) viec = ['quet_nha', {}];
      else if (d.ghimTu == null) viec = ['ghim_bat', {}];
      else if (d.ngoLoi) viec = ['mo_ngo_loi', {}];
      if (!viec) {
        const [idLe] = Object.entries(d.dapLe ?? {}).find(([, han]) => r.nam >= han) ?? [];
        if (idLe) viec = ['dap_le', { id: idLe }];
      }
      // Người được ghim vừa mất (quét thưa: 3 giây một lần)
      if (!viec && d.ghimTu != null && Date.now() - lanQuetGhim > 3000) {
        lanQuetGhim = Date.now();
        const ids = Object.entries(r.npc ?? {}).filter(([id, n]) => laGhimMoiMat(d, id, n)).map(([id]) => id);
        if (ids.length) viec = ['ghim_mat', { ids }];
      }
      for (const [id, cv] of Object.entries(d.cauVien ?? {})) {
        if (!daBao.has(id)) {
          daBao.add(id);
          try { tt.ui.toast(`${r.npc[id]?.ten ?? 'Đạo lữ'} gặp nạn ở ${tenNoi(world(), cv.noi)}: cầu viện! Còn 6 tháng.`); } catch (e) { /* bỏ qua */ }
        }
        if (!viec && (r.nam > cv.han || !r.npc[id]?.song)) viec = ['het_han', { id }];
        else if (!viec && cv.noi && r.viTri === cv.noi) viec = ['mo_cuu', { id }];
      }
      for (const [id, hon] of Object.entries(d.hon ?? {})) {
        if (viec || hon.thu) continue;
        if (hon.han != null && r.nam > hon.han) viec = ['hon_tan', { id }];
        else if (hon.noi && r.viTri === hon.noi) viec = ['mo_thu_hon', { id }];
      }
      const soHon = Object.values(d.hon ?? {}).filter((x) => x.thu).length;
      const tuiR = r.nhanVat?.tuiDo ?? {};
      if (!viec && ((tuiR[PHIEN.id] ?? 0) !== (soHon > 0 ? 1 : 0) || (tuiR[NHAN_CU.id] ?? 0) > 0 || r.nhanVat?.choCat?.[PHIEN.id])) viec = ['bu_nhan', {}];
      const ch = r.chains?.[CHUOI];
      if (!viec && !ch && honCho(d, r.nam).length) viec = ['tu_mo', {}];
      const evBuoc = ch && BUOC_EV[ch.buoc];
      if (!viec && evBuoc && r.nam >= ch.namMo && !Object.values(r.nodes ?? {}).some((n) => n?.encounter === evBuoc) && Date.now() - lanNut > 10000) {
        viec = ['sinh_nut', {}]; // không đặt được (hết ô trống) thì 10 giây sau mới thử lại
      }
      if (!viec || Date.now() - lanCuoi < 1500) return;
      hen = true;
      setTimeout(() => { hen = false; lanCuoi = Date.now(); if (viec[0] === 'sinh_nut') lanNut = lanCuoi; goi(viec[0], viec[1]); }, 0);
    };
    tt.subscribe(xem);
    setTimeout(xem, 0);
    setInterval(xem, 2000); // lần gọi bị bỏ qua lúc game bận thì thử lại

    // ---- Bảng Đạo Lữ Tái Sinh ----
    mod.ui.addPanel({
      id: 'dao_lu_tai_sinh',
      title: 'Đạo Lữ Tái Sinh',
      mount(el) {
        const kit = mod.ui.kit;
        const nd = document.createElement('div');
        el.append(nd);
        const chu = (text, css) => { const x = document.createElement('div'); x.textContent = text; if (css) x.style.cssText = css; return x; };
        const phu = (text) => { const x = chu(text, 'font-size:11px;margin:2px 0 6px'); x.className = 'hud-phu'; return x; };
        const the = () => { const x = document.createElement('div'); x.style.cssText = 'padding:6px 8px;margin-bottom:6px;border:1px solid var(--vien-hud,#c8beaa);border-radius:8px;background:rgba(244,239,228,.55)'; return x; };
        const hangNut = (...nut) => { const x = document.createElement('div'); x.style.cssText = 'display:flex;flex-wrap:wrap;gap:4px;margin-top:4px'; x.append(...nut); return x; };
        const thang = (nam) => Math.max(0, Math.round(nam * 12));
        const tenCG = (cg, tieu) => { try { return tt.core['kernel/realms'].tenCanhGioi(cg, tieu ?? 0); } catch (e) { return ''; } };
        const tenDaiCG = (cg) => tenCG(cg, 0).split(' ').slice(0, 2).join(' ');
        const diToi = (slot) => { try { tt.game.travelTo(slot); } catch (e) { tt.ui.toast(String(e?.message || e)); } };
        let xacNhan = 0; // bấm "Từ bỏ" lần 1 thì hỏi lại ngay trên nút (không dùng hộp thoại trình duyệt)
        const ve = () => {
          nd.innerHTML = '';
          const r = tt.state().run;
          if (!r) { nd.append(phu('Chưa vào kiếp.')); return; }
          const d = dataOf(r);
          const w = world();
          const ban = Boolean(r.active || r.tran); // đang có sự kiện / trận: khóa nút
          const cgNguoiChoi = r.nhanVat?.canhGioi ?? 0;
          nd.append(phu(`Đạo lữ hay người nhà (con cháu) gặp nạn (tử nạn, bị giết) sẽ cầu viện ngươi: tới đúng nơi trong 6 tháng để cứu. Không cứu được thì người mất và chuỗi nhiệm vụ Tái sinh tự mở: thu hồn vào ${PHIEN.ten}, tìm ba vật liệu, nặn nhục thân (cần ${tenDaiCG(CG_NAN)}), đưa hồn vào (cần ${tenDaiCG(CG_NHAP)} và 1 ${HOA.ten}). Người được ghim trong Nhân mạch (đạo lữ coi như luôn ghim) mất vì bất cứ lẽ gì, trừ bị ngươi giết, thì hồn vương ba năm ở chỗ người đó: tới thu hồn là vào chuỗi như đạo lữ. Sống lại xong, người khác giới ngỏ lời kết đạo lữ để báo đáp, còn lại hẹn ba năm sau gửi một món quà ít nhất Thiên phẩm. Cố nhân kiếp trước đã khuất cũng gọi hồn về được. Người sống lại có Thiên linh căn (hệ theo vật làm chủ khi nặn thân) và Bách Thảo thể.`));

          nd.append(kit.section({ title: 'Cầu viện' }));
          const cv = Object.entries(d.cauVien ?? {});
          if (!cv.length) nd.append(phu('Không có ai đang gặp nạn.'));
          for (const [id, x] of cv) {
            const t = the();
            t.append(chu(`${r.npc[id]?.ten ?? id} · gặp nạn ở ${tenNoi(w, x.noi)}`, 'font-weight:700'));
            t.append(phu(`Còn ${thang(x.han - r.nam)} tháng. Tới nơi là vào trận cứu người.`));
            if (x.noi && r.viTri !== x.noi) t.append(hangNut(kit.button({ text: `Đi tới ${tenNoi(w, x.noi)}`, kind: 'chinh', onClick: () => diToi(x.noi) })));
            nd.append(t);
          }

          // Chuỗi đang chạy
          const chuoi = r.chains?.[CHUOI];
          const ai = chuoi?.vars?.doi_tuong;
          nd.append(kit.section({ title: 'Chuỗi Tái sinh' }));
          if (!chuoi) nd.append(phu('Chưa có chuỗi nào.'));
          else {
            const b = Number(chuoi.buoc);
            const hon = d.hon?.[ai];
            const t = the();
            t.append(chu(`${r.npc[ai]?.ten ?? 'Đạo lữ'} · bước ${b}/${SO_BUOC}`, 'font-weight:700'));
            const ten = {
              1: `Thu hồn phách vào ${PHIEN.ten}${hon?.noi ? ` · ${tenNoi(w, hon.noi)}` : ''}`,
              2: `Tìm ${VAT.moc.ten} · ${VAT.moc.noiTen}`,
              3: `Tìm ${VAT.nhuong.ten} · ${VAT.nhuong.noiTen}`,
              4: `Tìm ${VAT.lien.ten} · ${VAT.lien.noiTen}`,
              5: `Nặn lại nhục thân, chọn hệ linh căn · cần ${tenDaiCG(CG_NAN)}`,
              6: `Đưa hồn phách vào nhục thân · cần ${tenDaiCG(CG_NHAP)}, 1 ${HOA.ten}`,
            };
            for (let i = 1; i <= SO_BUOC; i++) {
              const dau = i === b ? '▶' : i < b ? '✓' : '·';
              t.append(chu(`${dau} ${i}. ${ten[i]}`, `font-size:12px;${i === b ? 'font-weight:700;' : ''}${i < b ? 'color:#2f6b3a' : ''}`));
            }
            const nodeSlot = Object.entries(r.nodes ?? {}).find(([, nn]) => nn?.encounter === BUOC_EV[chuoi.buoc])?.[0];
            const noi = nodeSlot || chuoi.slot;
            let ghiChu;
            if (b === 1 && hon && !hon.thu) ghiChu = `${hon.han != null ? `Hồn còn ${thang(hon.han - r.nam)} tháng là tan. ` : ''}Tới ${tenNoi(w, hon.noi)} là tự mở sự kiện thu hồn.`;
            else if (b === 5 && cgNguoiChoi < CG_NAN) ghiChu = `Ngươi chưa tới ${tenDaiCG(CG_NAN)}: tới nơi vẫn chưa nặn được.`;
            else if (b === 6 && cgNguoiChoi < CG_NHAP) ghiChu = `Nhục thân đã nặn xong ở ${tenNoi(w, noi)}. Ngươi chưa tới ${tenDaiCG(CG_NHAP)}: chưa đưa hồn vào được.`;
            else if (b === 6 && !((r.nhanVat?.tuiDo?.[HOA.id] ?? 0) >= 1)) ghiChu = `Nhục thân đã nặn xong ở ${tenNoi(w, noi)}. Còn thiếu 1 ${HOA.ten} (mua ở đấu giá, hái ở yêu vực / di tích).`;
            else ghiChu = nodeSlot ? `Điểm sự kiện ở ${tenNoi(w, nodeSlot)}.` : `Điểm sự kiện sắp hiện${noi ? ` ở ${tenNoi(w, noi)}` : ''}.`;
            t.append(phu(ghiChu));
            const nut = [];
            // Có điểm sự kiện: enterNode (đi tới rồi mở, như bấm điểm trên bản đồ); chưa có: chỉ đi tới
            if (nodeSlot) nut.push(kit.button({ text: r.viTri === nodeSlot ? 'Làm ngay' : `Tới ${tenNoi(w, nodeSlot)}`, kind: 'chinh', disabled: ban, onClick: () => { try { tt.game.enterNode(nodeSlot); } catch (e) { tt.ui.toast(String(e?.message || e)); } } }));
            else if (noi && r.viTri !== noi) nut.push(kit.button({ text: `Đi tới ${tenNoi(w, noi)}`, kind: 'chinh', disabled: ban, onClick: () => diToi(noi) }));
            const hoi = Date.now() < xacNhan;
            nut.push(kit.button({
              text: hoi ? 'Bấm lần nữa: để hồn siêu thoát' : 'Từ bỏ',
              kind: 'phu',
              disabled: ban,
              onClick: () => {
                if (Date.now() < xacNhan) { xacNhan = 0; goi('tu_bo', {}); return; }
                xacNhan = Date.now() + 4000;
                ve();
                setTimeout(ve, 4100);
              },
            }));
            t.append(hangNut(...nut));
            nd.append(t);
          }

          // Hồn phách khác đang chờ
          const khac = Object.entries(d.hon ?? {}).filter(([id]) => id !== ai);
          if (khac.length) {
            nd.append(kit.section({ title: 'Hồn phách đang chờ' }));
            for (const [id, x] of khac) {
              const t = the();
              const n = r.npc[id];
              t.append(chu(`${n?.ten ?? id}${n?.canhGioi != null ? ' · ' + tenCG(n.canhGioi, n.tieuCanhGioi) : ''}`, 'font-weight:700'));
              if (x.thu) t.append(phu(`Hồn trú trong ${PHIEN.ten}${d.than?.[id] ? ', nhục thân đã nặn' : ''}. Chuỗi Tái sinh mở sau khi chuỗi hiện tại xong.`));
              else {
                t.append(phu(`Hồn vương ở ${tenNoi(w, x.noi)}${x.han != null ? `, còn ${thang(x.han - r.nam)} tháng là tan` : ''}. Tới nơi để thu hồn.`));
                if (x.noi && r.viTri !== x.noi) t.append(hangNut(kit.button({ text: `Đi tới ${tenNoi(w, x.noi)}`, kind: 'chinh', disabled: ban, onClick: () => diToi(x.noi) })));
              }
              nd.append(t);
            }
          }

          // Cố nhân kiếp trước đã khuất, chưa gọi hồn
          const ctxXem = { ...tt.game.env, run: r, meta: tt.state().meta };
          const coNhan = Object.entries(r.npc ?? {}).filter(([id, n]) => !d.hon?.[id] && laCoNhan(ctxXem, n));
          nd.append(kit.section({ title: 'Cố nhân kiếp trước' }));
          if (!coNhan.length) nd.append(phu('Không có cố nhân kiếp trước nào đã khuất.'));
          for (const [id, n] of coNhan) {
            const t = the();
            t.append(chu(`${n.ten}${n.canhGioi != null ? ' · ' + tenCG(n.canhGioi, n.tieuCanhGioi) : ''} · mất năm ${Math.floor(n.namMat ?? r.nam)}`, 'font-weight:700'));
            for (const x of kyUcKiepTruoc(ctxXem.meta, n).slice(0, 3)) t.append(phu(dongKyUc(x)));
            t.append(hangNut(kit.button({ text: 'Gọi hồn về', kind: 'chinh', disabled: ban, onClick: () => goi('goi_hon', { id }) })));
            nd.append(t);
          }
        };
        ve();
        let cho = 0;
        const huy = tt.subscribe(() => { if (cho) return; cho = setTimeout(() => { cho = 0; ve(); }, 300); });
        return () => { if (typeof huy === 'function') huy(); clearTimeout(cho); };
      },
    });
  }

  (window.tuTienMods ??= []).push({ id: MOD, boot, ready });
})();
