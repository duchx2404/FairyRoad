// Ninh Tam Sinh: gặp ở Tiên Phủ, chuỗi nhiệm vụ "Mở Thiên Môn".
//
// Ninh Tam Sinh (npc.ninh_tam_sinh, người xuyên kiếp, có từ kiếp thứ hai) chỉ gặp được khi game rút ngẫu nhiên sự kiện
// "Người nhớ ngươi" (ev.gap_ninh_tam_sinh). 1.1.0: chỗ gặp cố định là Tiên Phủ (bí cảnh gần Thanh Vân Kiếm Tông): cô còn sống
// mà chưa gặp thì mod đặt một điểm sự kiện của game ở Tiên Phủ (màn nơi chốn có việc "Người nhớ ngươi"), nhà của cô đặt ở
// Tiên Phủ. Thẻ người của cô có khối "Thiên Môn": nhận nhiệm vụ cần gặp tận mặt ở Tiên Phủ, hảo cảm từ 30 và người chơi
// Hóa Thần Đại viên mãn trở lên. Chuỗi của game (Ghi chú, điểm trên bản đồ):
//   1 ấn Hồn (mộ cổ, chốn hoang dã gần Tiên Phủ) · 2 ấn Huyết (huyết trì, hoang dã kế tiếp) · 3 ấn Tâm (tâm ma chín kiếp)
//   4 Thiên Môn (Tiên Phủ): tiễn cô thoát luân hồi (cô rời thế gian, các kiếp sau không còn; quà Tiên phẩm)
//     hoặc giữ cô lại (hảo cảm tối đa; quà Thiên phẩm).
// 1.2.0: cô không chết trước khi người chơi Hóa Thần Đại viên mãn (vá npc.npcChet); người chơi đạt Hóa Thần Đại viên mãn
// thì cô cũng lên Hóa Thần Đại viên mãn.
(() => {
  const MOD = 'ninh_tam_sinh_xuat_hien';
  const NTS = 'npc.ninh_tam_sinh';
  const EV_GAP = 'ev.gap_ninh_tam_sinh';
  const EV_MO = `ev.${MOD}_tm_mo`;
  const CHUOI = `chain.${MOD}_thien_mon`;
  const BUOC = { 1: `ev.${MOD}_tm_hon`, 2: `ev.${MOD}_tm_huyet`, 3: `ev.${MOD}_tm_tam`, 4: `ev.${MOD}_tm_mon` };
  const GOI_Y = { 1: 'lấy ấn Hồn trong mộ cổ', 2: 'lấy ấn Huyết dưới huyết trì', 3: 'hóa giải tâm ma chín kiếp, lấy ấn Tâm', 4: 'về Tiên Phủ hợp ba ấn, mở Thiên Môn' };
  const AN = [
    { id: `item.${MOD}_hon_an`, hinh: '/img/vat/nguyen_lieu/u_minh_hon_tinh.webp' },
    { id: `item.${MOD}_huyet_an`, hinh: '/img/vat/nguyen_lieu/huyet_ngoc_quan.webp' },
    { id: `item.${MOD}_tam_an`, hinh: '/img/vat/nguyen_lieu/u_thanh_an_tam.webp' },
  ];
  const TONG_THANH_VAN = 'tong_mon:ung:dai_tong_mon:1';
  const CG_NHAN = 5; // Hóa Thần
  const HAO_CAM_CAN = 30;
  const HEN_LAI = 1;
  const HOANG_DA = ['rung', 'nui', 'coc', 'dam', 'thac'];
  const HE_SO_TU_LUYEN = 2; // tu vi mỗi năm của cô so với tư chất của cô
  const THEM_DOT_PHA = 0.3; // cộng vào tỉ lệ đột phá mỗi lần cô xung kích
  const SAT_THO = 3; // năm: còn chừng này năm là hết thọ thì đột phá kịp
  const LOAI_QUA = new Set(['cong_phap', 'phap_khi', 'dan_duoc', 'linh_duoc']);

  let TT = null;
  const dataOf = (run) => run?.modData?.[MOD] ?? {};
  const ghi = (ctx, msg) => { try { TT.core['kernel/context'].log(ctx, msg); } catch (e) { /* bỏ qua */ } };
  const ham = (mo, ten) => {
    const P = globalThis.__tuTienPatch?.[mo];
    const i = P ? P[0].split(',').indexOf(ten) : -1;
    return i < 0 ? null : P[1]()[i];
  };
  const tieuMax = () => TT?.core?.['kernel/realms']?.TIEU_MAX ?? 3;
  const tenNoi = (world, slot) => { try { const i = world.info(slot); return i?.diaDanh?.ten || i?.ten || slot; } catch (e) { return slot; } };
  const laHoangDa = (world, slot) => { try { return HOANG_DA.includes(world.info(slot)?.diaDanh?.loai); } catch (e) { return false; } };
  // Tiên Phủ: bí cảnh tên "Tiên Phủ", lấy cái gần Thanh Vân Kiếm Tông nhất
  const tpCache = new WeakMap();
  const tienPhu = (world) => {
    if (!world?.slots) return null;
    if (tpCache.has(world)) return tpCache.get(world);
    const ds = world.slots.filter((s) => { try { return world.info(s.id)?.diaDanh?.ten === 'Tiên Phủ'; } catch (e) { return false; } });
    const tong = world.slots.find((s) => s.dia_danh === TONG_THANH_VAN);
    if (tong) ds.sort((a, b) => Math.hypot(a.x - tong.x, a.y - tong.y) - Math.hypot(b.x - tong.x, b.y - tong.y));
    const id = ds[0]?.id ?? null;
    tpCache.set(world, id);
    return id;
  };
  const oTrongGan = (ctx, goc, hop) => {
    const w = ctx.world, g = w.slots.find((s) => s.id === goc);
    if (!g) return null;
    let best = null;
    for (const s of w.slots) {
      if (s.an || ctx.run.nodes?.[s.id]?.encounter || ctx.run.active?.slot === s.id || !hop(s.id)) continue;
      const dd = Math.hypot(s.x - g.x, s.y - g.y);
      if (!best || dd < best.dd) best = { id: s.id, dd };
    }
    return best?.id ?? null;
  };
  const noiCuaNguoi = (ctx, n) => { try { return ham('core/character/npc_place', 'npcLocation')(ctx, n); } catch (e) { return undefined; } };
  const nang = (run) => run?.npc?.[NTS];
  const daThoat = (meta) => !!meta?.modData?.[MOD]?.thoat;
  const duCanhGioi = (nv) => (nv?.canhGioi ?? 0) > CG_NHAN || ((nv?.canhGioi ?? 0) === CG_NHAN && (nv?.tieuCanhGioi ?? 0) >= tieuMax());

  // Lý do chưa nhận được nhiệm vụ (rỗng = được). giaoDien: không đoán chỗ ở khi tính lỗi
  function lyDoChan(ctx, giaoDien = false) {
    const run = ctx.run, n = nang(run), d = dataOf(run);
    if (!n || n.chuaGap) return 'Chưa gặp cô';
    if (!n.song) return 'Cô đã không còn';
    if (d.xong) return 'Đã xong';
    if (run.chains?.[CHUOI]) return 'Đang giúp cô, xem ở Ghi chú';
    if (!duCanhGioi(run.nhanVat)) return 'Cần Hóa Thần Đại viên mãn';
    if ((n.haoCam ?? 0) < HAO_CAM_CAN) return `Cô chưa đủ tin ngươi (cần hảo cảm ${HAO_CAM_CAN})`;
    if (d.henLai != null && run.nam < d.henLai) return 'Cô chưa muốn nhắc lại chuyện ấy';
    const tp = tienPhu(ctx.world);
    if (tp && run.viTri !== tp) return 'Phải gặp cô ở Tiên Phủ';
    const noi = noiCuaNguoi(ctx, n);
    if (noi !== undefined && noi !== run.viTri && !giaoDien) return 'Phải gặp tận mặt';
    return '';
  }
  const donNut = (ctx, ds) => {
    for (const [slot, nd] of Object.entries(ctx.run.nodes ?? {})) {
      if (nd?.encounter && ds.includes(nd.encounter) && ctx.run.active?.slot !== slot) {
        try { ham('core/encounter/director', 'clearEncounter')(ctx, slot); } catch (e) { delete ctx.run.nodes[slot]; }
      }
    }
  };
  // Quà: một món ngẫu nhiên đúng phẩm (công pháp, pháp khí, đan, linh dược; bỏ đồ theo kiếp, đồ không giá, đồ của mod)
  const tangQua = (ctx, h, pham) => {
    const ds = [...ctx.content.items.values()].filter((x) => LOAI_QUA.has(x.loai) && x.pham_cap === pham && !x.theo_kiep && (x.gia ?? 0) > 0
      && !x.goi_y && !String(x.id).startsWith(`item.${MOD}_`) && !(x.tag ?? []).includes('chi_khai_bao')).sort((a, b) => a.id.localeCompare(b.id));
    for (let k = 0; k < 8 && ds.length; k++) {
      const it = ds[Math.floor(h.random() * ds.length)];
      const truoc = ctx.run.nhanVat.tuiDo?.[it.id] ?? 0;
      try { ham('core/character/tui_do', 'nhanVaoTui')(ctx, it.id, 1, 'mod'); } catch (e) { continue; }
      if ((ctx.run.nhanVat.tuiDo?.[it.id] ?? 0) > truoc || ctx.run.nhanVat.choCat?.[it.id]) return it;
    }
    return null;
  };

  // Chân dung cố định (1.1.3): ảnh riêng của game cho cô. Game chọn mặt theo faceKey của người (nếu có) rồi tới mã người;
  // faceKey bị gán hay mod giao diện đổi cách chọn mặt thì ra ảnh khác. Vá appearance.npcFaceKey (luôn là mã người) và
  // combatArt.npcFace (mã của cô luôn ra ảnh riêng).
  const ANH_RIENG = '/img/nguoi/rieng.ninh_tam_sinh.webp';
  const vaHam = (mod, mo, ten, boc) => {
    const P = globalThis.__tuTienPatch?.[mo];
    const i = P ? P[0].split(',').indexOf(ten) : -1;
    const goc = i >= 0 ? P[1]()[i] : null;
    if (typeof goc !== 'function' || typeof P[2][i] !== 'function') { mod.log(`Bản game không cho vá ${mo}.${ten}`); return false; }
    P[2][i](boc(goc));
    return true;
  };

  function boot(tt, mod) {
    TT = tt;
    for (const a of AN) tt.assets.set('item', a.id, a.hinh);
    vaHam(mod, 'core/character/appearance', 'npcFaceKey', (goc) => function (id, n) {
      return id === NTS || n?.goc === NTS ? NTS : goc.apply(this, arguments);
    });
    vaHam(mod, 'hud/art/combatArt', 'npcFace', (goc) => function (faceId) {
      return faceId === NTS ? ANH_RIENG : goc.apply(this, arguments);
    });
    // 1.2.0: tu luyện nhanh hơn mọi NPC. Tu vi mỗi năm: game nhân các móc cultivateMultHooks (npc_life) → cô ×2 (thiên tài ×6
    // thành ×12, hơn thiên kiêu ×8 là bậc cao nhất của NPC). Đột phá: npc_life.attemptBreak cộng thêm tỉ lệ.
    let mocTuLuyen = null;
    for (const m of Object.values(tt.core ?? {})) {
      try { const h = m?.cultivateMultHooks ?? m?.__modPrivate?.cultivateMultHooks; if (Array.isArray(h)) { mocTuLuyen = h; break; } } catch (e) { /* bỏ qua */ }
    }
    if (mocTuLuyen) mocTuLuyen.push((e, id) => (id === NTS ? HE_SO_TU_LUYEN : 1));
    else mod.log('Bản game không có cultivateMultHooks: tốc độ tu luyện của Ninh Tam Sinh như thường');
    vaHam(mod, 'core/character/npc_life', 'attemptBreak', (goc) => function (e, id, t, nam, rng, tin, opts) {
      if (id !== NTS) return goc.apply(this, arguments);
      return goc.call(this, e, id, t, nam, rng, tin, { ...(opts ?? {}), bonus: (opts?.bonus ?? 0) + THEM_DOT_PHA });
    });
    // 1.2.0: cô nhớ mọi kiếp nên không chết trước khi người chơi đạt Hóa Thần Đại viên mãn (mọi lẽ: hết thọ, gặp nạn, bị giết…).
    // Vá npc.npcChet (đường qua đời của game); đã tiễn qua Thiên Môn ở kiếp trước thì thôi.
    vaHam(mod, 'core/character/npc', 'npcChet', (goc) => function (ctx, id) {
      try {
        const r = ctx?.run;
        const n = r?.npc?.[NTS];
        if (id === NTS && r && !r.ketThuc && !duCanhGioi(r.nhanVat) && !daThoat(ctx.meta) && n?.song) return undefined;
      } catch (e) { /* để game xử */ }
      return goc.apply(this, arguments);
    });
    const can = (cond, msg) => { if (!cond) throw new tt.core['kernel/context'].LoiNguoiChoi(msg); };

    // Gặp ở Tiên Phủ: đặt điểm sự kiện "Người nhớ ngươi" của game ở Tiên Phủ, nhà cô ở Tiên Phủ, báo tin một lần mỗi kiếp
    mod.addAction('dat_gap', (ctx, _a, h) => {
      const r = ctx.run, n = nang(r), tp = tienPhu(ctx.world);
      if (!n || !n.song || !n.chuaGap || !tp || r.active) return 'khong_tick';
      n.home = tp;
      if (!Object.values(r.nodes ?? {}).some((x) => x?.encounter === EV_GAP) && !r.nodes?.[tp]?.encounter) {
        try { ham('core/encounter/director', 'spawnNode')(ctx, tp, EV_GAP, { vars: { doi_tuong: NTS } }); } catch (e) { /* thử lại sau */ }
      }
      const d = h.data() ?? {};
      if (!d.baoTin) {
        h.setData({ ...d, baoTin: true });
        ghi(ctx, `Nghe đồn ở ${tenNoi(ctx.world, tp)} có một nữ tu đứng dưới gốc hòe, ngày này qua ngày khác, như đang đợi ai.`);
      }
      return 'khong_tick';
    });
    // 1.1.2: cô mất khi người chơi chưa gặp (chết già, gặp nạn… trước khi tới Tiên Phủ): chuyển kiếp về Tiên Phủ. Tạo lại bằng
    // hàm tạo người cố định của game (nhan_vat.taoCoDinh: chưa gặp, còn sống, 16–18 tuổi, hảo cảm theo ký ức xuyên kiếp của game)
    mod.addAction('chuyen_kiep', (ctx, _a, h) => {
      const r = ctx.run, n = nang(r), tp = tienPhu(ctx.world), def = ctx.content.npc.get(NTS);
      if (!n || n.song || !n.chuaGap || !tp || !def || daThoat(ctx.meta) || r.active) return 'khong_tick';
      const moi = ham('core/character/nhan_vat', 'taoCoDinh')?.(ctx, def, tp, 'npc_ninh');
      if (!moi) return 'khong_tick';
      moi.home = tp;
      h.setData({ ...(h.data() ?? {}), baoTin: true });
      ghi(ctx, `Nghe đồn ở ${tenNoi(ctx.world, tp)} có một thiếu nữ lạ vừa tới, ngày ngày đứng dưới gốc hòe như đã đợi ai từ kiếp trước.`);
      return 'khong_tick';
    });
    // 1.2.1: đột phá kịp trước khi hết thọ (lên đại cảnh giới thì thọ tăng). Tuổi chạm gần thọ mà chưa tới Hóa Thần: đột phá
    // bằng hàm của game (npc_life.attemptBreak, chắc thành), game tự ghi tin và mốc đời. Lặp tới khi thọ đủ dài hoặc tới Hóa Thần.
    mod.addAction('dot_pha_kip', (ctx) => {
      const r = ctx.run, n = nang(r);
      if (!n?.song || duCanhGioi(r.nhanVat) || daThoat(ctx.meta)) return 'khong_tick';
      const tho = () => Number(ham('core/character/npc_items', 'npcLifespan')?.(n)) || 0;
      const ab = ham('core/character/npc_life', 'attemptBreak');
      for (let k = 0; k < 6 && ab && n.canhGioi < CG_NHAN && tho() > 0 && r.nam - (n.namSinh ?? r.nam) >= tho() - SAT_THO; k++) {
        const cg = n.canhGioi;
        n.tieuCanhGioi = tieuMax();
        n.tuVi = Number.MAX_SAFE_INTEGER / 4;
        delete n.breakAid;
        try { ab(ctx, NTS, n, r.nam, ctx.rngFor('npc_ninh'), !n.chuaGap, { bonus: 1 }); } catch (e) { /* bỏ qua */ }
        n.tuVi = 0;
        if (n.canhGioi === cg) break; // game chặn (breakthroughBlock): thôi
      }
      return 'khong_tick';
    });
    // 1.2.0: người chơi đạt Hóa Thần Đại viên mãn thì cô cũng Hóa Thần Đại viên mãn (thấp hơn thì nâng lên)
    mod.addAction('len_hoa_than', (ctx) => {
      const r = ctx.run, n = nang(r);
      if (!n?.song || !duCanhGioi(r.nhanVat) || duCanhGioi(n)) return 'khong_tick';
      n.canhGioi = CG_NHAN;
      n.tieuCanhGioi = tieuMax();
      n.tuVi = 0;
      if (!n.chuaGap) ghi(ctx, `${n.ten} nhớ lại tu vi chín kiếp, một bước lên Hóa Thần Đại viên mãn. "Kiếp này ta chờ ngươi đủ lâu rồi."`);
      return 'khong_tick';
    });
    // 1.1.1: ô Tiên Phủ đã có điểm sự kiện khác (không đặt được điểm gặp) mà người chơi đang đứng ở Tiên Phủ: mở thẳng sự kiện
    mod.addAction('gap_ngay', (ctx, _a, h) => {
      const r = ctx.run, n = nang(r), tp = tienPhu(ctx.world);
      if (!n?.song || !n.chuaGap || !tp || r.viTri !== tp || r.active || r.tran || r.nodes?.[tp]?.encounter === EV_GAP) return 'khong_tick';
      n.home = tp;
      h.openEncounter(EV_GAP, { doi_tuong: NTS });
      return 'khong_tick';
    });
    // Gặp rồi: nhà cô vẫn ở Tiên Phủ (trừ khi đã là đạo lữ hay giữ chức trong tông)
    mod.addAction('dat_nha', (ctx) => {
      const n = nang(ctx.run), tp = tienPhu(ctx.world);
      if (n?.song && tp && n.danhPhan !== 'dao_lu' && !n.seat) n.home = tp;
      return 'khong_tick';
    });
    // Kiếp sau khi đã tiễn cô qua Thiên Môn: cô không còn luân hồi (chưa gặp nên không hiện ở đâu)
    mod.addAction('da_thoat', (ctx) => {
      const n = nang(ctx.run);
      if (n?.song && n.chuaGap) { n.song = false; n.namMat = ctx.run.nam; }
      donNut(ctx, [EV_GAP]);
      return 'khong_tick';
    });
    mod.addAction('mo_ke', (ctx, _a, h) => {
      can(!ctx.run.active && !ctx.run.tran, 'Đang có việc khác, xong rồi hãy làm');
      const ly = lyDoChan(ctx);
      can(!ly, ly);
      h.openEncounter(EV_MO, { doi_tuong: NTS });
      return 'khong_tick';
    });
    // Đặt điểm cho bước tới hạn (game chỉ sinh điểm của chuỗi ở nhịp thế giới); ô định sẵn bị chiếm thì lấy ô gần nhất
    mod.addAction('sinh_nut', (ctx) => {
      const c = ctx.run.chains?.[CHUOI];
      const st = c && ctx.content.chains.get(CHUOI)?.steps[c.buoc];
      if (!st || ctx.run.nam < c.namMo || ctx.run.active || ctx.run.tran) return 'khong_tick';
      if (Object.values(ctx.run.nodes ?? {}).some((nd) => nd?.encounter === st.encounter)) { c.daSinh = true; return 'khong_tick'; }
      let slot = ham('core/encounter/karma', 'slotCuaBuoc')(ctx, st, c);
      if (!slot) slot = oTrongGan(ctx, c.slot ?? ctx.run.viTri, (id) => c.buoc === '4' || laHoangDa(ctx.world, id));
      if (slot && ham('core/encounter/director', 'spawnNode')(ctx, slot, st.encounter, c.vars ? { vars: c.vars } : {})) c.daSinh = true;
      return 'khong_tick';
    });

    // ---- Hiệu ứng ----
    mod.addEffect(`${MOD}_mo_chuoi`, (_v, ctx, _e, h) => {
      const d = { ...(h.data() ?? {}) };
      delete d.henLai;
      h.setData(d);
      const tp = tienPhu(ctx.world) ?? ctx.run.viTri;
      const slot = oTrongGan(ctx, tp, (id) => id !== tp && laHoangDa(ctx.world, id)) ?? tp;
      ctx.run.chains ??= {};
      ctx.run.chains[CHUOI] = { buoc: '1', namMo: ctx.run.nam + 0.01, daSinh: false, vars: { doi_tuong: NTS }, slot };
      ghi(ctx, `Ngươi nhận lời giúp ${nang(ctx.run)?.ten ?? 'Ninh Tam Sinh'} gom ba ấn mở Thiên Môn. Mối duyên «Mở Thiên Môn» đã mở, xem ở Ghi chú.`);
    });
    // Chỗ cho bước kế (sau advance_chain): hoang_da = hoang dã gần nhất khác chỗ đang đứng, tien_phu = Tiên Phủ, tai_cho = giữ chỗ
    mod.addEffect(`${MOD}_dat_noi`, (v, ctx) => {
      const c = ctx.run.chains?.[CHUOI];
      if (!c) return;
      c.vars = { doi_tuong: NTS };
      let slot;
      if (v === 'hoang_da') slot = oTrongGan(ctx, ctx.run.viTri, (id) => id !== ctx.run.viTri && laHoangDa(ctx.world, id));
      else if (v === 'tien_phu') slot = tienPhu(ctx.world);
      if (slot) c.slot = slot;
    }, { validate: (v) => (['hoang_da', 'tien_phu', 'tai_cho'].includes(v) ? undefined : 'cần hoang_da / tien_phu / tai_cho') });
    mod.addEffect(`${MOD}_hen_lai`, (_v, ctx, _e, h) => { h.setData({ ...(h.data() ?? {}), henLai: ctx.run.nam + HEN_LAI }); });
    // Kết cục: tien = tiễn qua Thiên Môn, o_lai = giữ cô lại
    mod.addEffect(`${MOD}_xong`, (v, ctx, _e, h) => {
      const r = ctx.run, n = nang(r), ten = n?.ten ?? 'Ninh Tam Sinh';
      for (const a of AN) { try { while ((r.nhanVat.tuiDo?.[a.id] ?? 0) > 0) ham('core/character/tui_do', 'layKhoiTui')(ctx, a.id, 1); } catch (e) { /* bỏ qua */ } }
      if (r.chains?.[CHUOI]) delete r.chains[CHUOI];
      h.setData({ ...(h.data() ?? {}), xong: v, namXong: r.nam });
      if (v === 'tien') {
        const qua = tangQua(ctx, h, 6);
        ghi(ctx, `${ten} cúi đầu trước ngươi một lần, rồi bước qua Thiên Môn. Ánh sáng khép lại, gốc hòe ở Tiên Phủ trút hết lá.${qua ? ` Trên bậc cửa còn để lại ${qua.ten}.` : ''}`);
        h.setMetaData({ ...(h.metaData() ?? {}), thoat: true, namThoat: r.nam });
        try { if (n?.song) TT.core['character/npc'].npcChet(ctx, NTS, 'het_tho'); } catch (e) { if (n) { n.song = false; n.namMat = r.nam; } }
        ghi(ctx, `${ten} đã thoát khỏi vòng luân hồi. Các kiếp sau sẽ không còn gặp lại cô.`);
      } else {
        if (n) n.haoCam = 100;
        const qua = tangQua(ctx, h, 5);
        ghi(ctx, `Ngươi khép cửa lại. ${ten} nhìn cánh cửa tan vào vách đá, rồi bật cười: "Chín kiếp đứng trước cửa này, chưa kiếp nào có người giữ ta lại."${qua ? ` Cô đưa ngươi ${qua.ten}.` : ''}`);
      }
    }, { validate: (v) => (v === 'tien' || v === 'o_lai' ? undefined : 'cần tien / o_lai') });

    // Tooltip bản đồ ở Tiên Phủ khi chưa gặp
    mod.modify('mapTooltip', ({ slot, value }) => {
      try {
        const r = tt.state()?.run, n = nang(r);
        if (slot && n?.song && n.chuaGap && slot === tienPhu(tt.game.env.world)) return [...value, 'Một nữ tu đứng dưới gốc hòe, như đang đợi ai.'];
      } catch (e) { /* bỏ qua */ }
      return value;
    });
  }

  function ready(tt, mod) {
    const world = () => tt.game.env.world;
    const ctxDoc = () => ({ run: tt.state().run, world: world(), content: tt.content });
    const goi = (ten, args) => { try { tt.game.modAction(MOD, ten, args); } catch (e) { mod.log(ten, e); } };
    let hen = false, lanCuoi = 0;
    const lanNut = {};
    const xem = () => {
      if (hen) return;
      const s = tt.state(), r = s?.run;
      if (!r || r.ketThuc || r.tran || r.active || r.realmTrip) return;
      const n = nang(r), tp = tienPhu(world());
      let viec = null;
      if (daThoat(s.meta) && n?.song && n.chuaGap) viec = ['da_thoat', {}];
      else if (n && !n.song && n.chuaGap && tp && !daThoat(s.meta)) viec = ['chuyen_kiep', {}];
      else if (n?.song && duCanhGioi(r.nhanVat) && !duCanhGioi(n)) viec = ['len_hoa_than', {}];
      else if (n?.song && !duCanhGioi(r.nhanVat) && !daThoat(s.meta)) {
        let tho = 0;
        try { tho = Number(ham('core/character/npc_items', 'npcLifespan')?.(n)) || 0; } catch (e) { tho = 0; }
        if (tho > 1 && n.canhGioi < CG_NHAN && r.nam - (n.namSinh ?? r.nam) >= tho - SAT_THO) viec = ['dot_pha_kip', {}];
      }
      else if (n?.song && n.chuaGap && tp && r.viTri === tp && r.nodes?.[tp]?.encounter && r.nodes[tp].encounter !== EV_GAP) {
        const k = `ngay:${Math.floor(r.nam * 10)}`;
        if (Date.now() - (lanNut[k] ?? 0) > 10000) { lanNut[k] = Date.now(); viec = ['gap_ngay', {}]; }
      } else if (n?.song && n.chuaGap && tp && (!Object.values(r.nodes ?? {}).some((x) => x?.encounter === EV_GAP) || n.home !== tp || !dataOf(r).baoTin)) {
        const k = `gap:${Math.floor(r.nam * 10)}`;
        if (Date.now() - (lanNut[k] ?? 0) > 10000) { lanNut[k] = Date.now(); viec = ['dat_gap', {}]; }
      } else if (n?.song && !n.chuaGap && tp && n.home !== tp && n.danhPhan !== 'dao_lu' && !n.seat) viec = ['dat_nha', {}];
      const c = r.chains?.[CHUOI], ev = c && BUOC[c.buoc];
      if (!viec && ev && r.nam >= c.namMo && !Object.values(r.nodes ?? {}).some((x) => x?.encounter === ev)) {
        const k = `${c.buoc}:${c.namMo}`;
        if (Date.now() - (lanNut[k] ?? 0) > 10000) { lanNut[k] = Date.now(); viec = ['sinh_nut', {}]; }
      }
      if (!viec || Date.now() - lanCuoi < 1500) return;
      hen = true;
      setTimeout(() => { hen = false; lanCuoi = Date.now(); goi(viec[0], viec[1]); }, 0);
    };
    tt.subscribe(xem);
    setTimeout(xem, 1500);
    setInterval(xem, 3000);

    // ---- Khối "Thiên Môn" trên thẻ người của Ninh Tam Sinh (ẩn ở người khác) ----
    const anKhoi = (el, an) => {
      const khoi = el.closest('.mod-khoi-npc');
      const cua = khoi ? [...khoi.children].find((x) => x.contains(el)) : null;
      if (cua) cua.style.display = an ? 'none' : '';
      if (khoi) khoi.style.display = an && [...khoi.children].every((x) => x.style.display === 'none') ? 'none' : '';
      return () => { if (cua) cua.style.display = ''; if (khoi) khoi.style.display = ''; };
    };
    mod.ui.addSlot('npcCard', {
      id: 'thien_mon', title: 'Thiên Môn',
      mount(el, _tt, npcId) {
        if (npcId !== NTS) {
          let tra = () => {};
          const hf = requestAnimationFrame(() => { tra = anKhoi(el, true); });
          return () => { cancelAnimationFrame(hf); tra(); };
        }
        const kit = mod.ui.kit;
        const ve = () => {
          el.replaceChildren();
          const r = tt.state().run, n = nang(r);
          if (!r || !n) return;
          const d = dataOf(r);
          const dong = (chu) => { const p = document.createElement('div'); p.className = 'hud-phu'; p.textContent = chu; el.append(p); };
          const c = r.chains?.[CHUOI];
          if (d.xong === 'tien') { dong('Cô đã bước qua Thiên Môn.'); return; }
          if (d.xong === 'o_lai') { dong('Ngươi đã giữ cô lại kiếp này. Thiên Môn khép rồi.'); return; }
          if (!n.song) { dong('Cô đã không còn.'); return; }
          if (c) {
            const noi = c.slot ? ` (${tenNoi(world(), c.slot)})` : '';
            dong(`Đang giúp cô mở Thiên Môn: bước ${c.buoc}/4, ${GOI_Y[c.buoc] ?? ''}${noi}.`);
            return;
          }
          dong('Cô muốn thoát khỏi vòng luân hồi, dù phải mở Thiên Môn.');
          let ly = '';
          try { ly = lyDoChan(ctxDoc(), true); } catch (e) { /* để hành động xét */ }
          el.append(kit.button({
            text: 'Nghe cô kể về Thiên Môn', kind: 'nho', disabled: Boolean(ly), tip: ly || undefined,
            onClick: () => {
              try { if (mod.ui.gamePanel('relations')) mod.ui.gamePanel('relations', false); } catch (e) { /* bỏ qua */ }
              goi('mo_ke', {});
            },
          }));
          if (ly) dong(ly);
        };
        ve();
        let cho = 0;
        const huy = tt.subscribe(() => { if (cho) return; cho = setTimeout(() => { cho = 0; ve(); }, 300); });
        return () => { clearTimeout(cho); huy?.(); };
      },
    });
  }

  (window.tuTienMods ??= []).push({ id: MOD, boot, ready });
})();
