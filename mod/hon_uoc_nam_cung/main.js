// Hôn Ước Nam Cung: nhiệm vụ giúp Nam Cung Linh trốn hôn ước với Mộ Dung Triệt; nàng đã kết hôn thì nhiệm vụ hòa ly.
//
// Trong game gốc, "hôn ước" chỉ là lời giới thiệu: mốc thành hôn trong mệnh đồ Mộ Dung Triệt (năm 18–24 của kiếp) chỉ bật
// cờ menh_do.npc.mo_dung_triet.thanh_hon và ghi tin đồn, không tạo quan hệ. "Đạo lữ" thật của NPC là quan hệ consort trong
// npc.bonds do đời sống NPC ghép ngẫu nhiên (nút Tỏ lòng mờ "Người này đã có đạo lữ" khi có consort còn sống).
// Vì vậy phu quân của nàng = consort còn sống; không có thì Mộ Dung Triệt nếu mốc thành hôn đã tới và hắn còn sống.
//
// Thẻ người của Nam Cung Linh (Nhân mạch / Người ở đây) có khối "Hôn ước": tình trạng, tiến độ, nút nghe nàng nhờ việc
// (gặp tận mặt, hảo cảm từ 20). Nhận lời thì mở chuỗi nhiệm vụ của game (bảng Ghi chú, điểm trên bản đồ):
//   Trốn hôn ước: 1 thành trấn gần nhất · 2 tông của nàng, đêm trốn núi · 3 chốn hoang dã gần nhất, Mộ Dung Triệt đuổi tới
//   Hòa ly: 1 Nam Cung gia · 2 chỗ phu quân đang ở
// Game chỉ sinh điểm của chuỗi ở nhịp thế giới, nên mod tự đặt điểm khi bước tới hạn (như mod Đạo Lữ Tái Sinh).
(() => {
  const MOD = 'hon_uoc_nam_cung';
  const NCL = 'npc.nam_cung_linh';
  const MDT = 'npc.mo_dung_triet';
  const TONG = 'tong_mon:ung:dai_tong_mon:1'; // Thanh Vân Kiếm Tông
  const GIA_TOC = 'tong_mon:ung:gia_toc:3'; // Nam Cung gia
  const CO_CUOI = `menh_do.${MDT}.thanh_hon`; // cờ game bật khi mốc thành hôn tới
  const CO_HUY = `${MOD}_huy`; // hôn ước đã hủy (trốn thành công)
  const CO_LY_MDT = `${MOD}_ly_mdt`; // đã hòa ly với Mộ Dung Triệt (khi hai người thành hôn theo mệnh đồ, không có consort)
  const HAO_CAM_CAN = 20;
  const HEN_LAI = 1; // năm: khuyên nàng nghĩ lại thì sau chừng này mới nhờ lại
  const HEN_THAT_BAI = 3; // năm: thua ở bước cuối chuỗi trốn
  const CHUOI = {
    tron_hon: {
      id: 'chain.hon_uoc_nam_cung_tron_hon', ten: 'Trốn hôn ước', ev: 'ev.hon_uoc_nam_cung_nho_tron',
      buoc: { 1: 'ev.hon_uoc_nam_cung_duong_lui', 2: 'ev.hon_uoc_nam_cung_dem_tron', '3a': 'ev.hon_uoc_nam_cung_kiem_duoi', '3b': 'ev.hon_uoc_nam_cung_ra_nui' },
      taiNoi: { 1: 'thanh_tri' }, // bước tai_noi của game: game tự chọn ô gần nhất (mod chỉ dự phòng khi ngoài tầm)
      // bước ở ô hoang dã: mod chọn ô rừng / núi / cốc / đầm / thác gần nhất. Bước 2 ở chân núi gần tông (1.0.1): đặt trong
      // tông thì sự kiện nằm sau cổng sơn môn (lệ phí, hay phải Kết Đan), người chơi bị chặn ngoài cổng
      dia: { 2: true, '3a': true, '3b': true },
      goiY: { 1: 'tới thành trấn gần nhất lo thuyền và chỗ trú', 2: 'tới chân núi gần tông của nàng, đêm trước ngày cưới đưa nàng qua hộ sơn đại trận', '3a': 'chặn Mộ Dung Triệt đuổi theo ở chốn hoang dã gần đó', '3b': 'đưa nàng tới chỗ trú' },
      soBuoc: 3,
    },
    ly_hon: {
      id: 'chain.hon_uoc_nam_cung_ly_hon', ten: 'Hòa ly', ev: 'ev.hon_uoc_nam_cung_nho_ly',
      buoc: { 1: 'ev.hon_uoc_nam_cung_gia_toc', 2: 'ev.hon_uoc_nam_cung_hoa_ly' },
      taiNoi: {},
      dia: {},
      goiY: { 1: 'tới Nam Cung gia thuyết phục gia chủ', 2: 'tìm phu quân của nàng, đưa tờ hòa ly' },
      soBuoc: 2,
    },
  };

  let TT = null;
  const dataOf = (run) => run?.modData?.[MOD] ?? {};
  const ghi = (ctx, msg) => { try { TT.core['kernel/context'].log(ctx, msg); } catch (e) { /* bỏ qua */ } };
  // Hàm nội bộ của game: lấy qua bảng vá __tuTienPatch (hàm hiện hành, kể cả bản mod khác đã vá)
  const daTim = {};
  const ham = (ten) => {
    if (daTim[ten]) return daTim[ten];
    for (const P of Object.values(globalThis.__tuTienPatch ?? {})) {
      const i = P?.[0]?.split(',').indexOf(ten) ?? -1;
      if (i < 0) continue;
      const f = P[1]()[i];
      if (typeof f === 'function') return (daTim[ten] = (...a) => P[1]()[i](...a));
    }
    throw new Error(`Bản game không có ${ten}`);
  };
  const tenNoi = (world, slot) => {
    if (!slot) return 'nơi xa';
    try { const i = world.info(slot); return i?.diaDanh?.ten || i?.ten || slot; } catch (e) { return slot; }
  };
  // Ô hoang dã: loại địa hình của địa danh (noi.hoang_da của game không khớp ô nào, ô hoang dã mang loại rừng, núi…)
  const HOANG_DA = ['rung', 'nui', 'coc', 'dam', 'thac'];
  const laHoangDa = (world, slot) => { try { return HOANG_DA.includes(world.info(slot)?.diaDanh?.loai); } catch (e) { return false; } };
  const oCua = (world, diaDanh) => world?.slots?.find((s) => s.dia_danh === diaDanh)?.id;
  // Nam Cung gia là nhà trong thành (factionPlace có tọa độ, không có ô riêng): ô gần tọa độ nhất; không được thì quê nàng
  const oGiaToc = (ctx) => {
    const ds = oCua(ctx.world, GIA_TOC);
    if (ds) return ds;
    try {
      const p = ham('factionPlace')(ctx, GIA_TOC);
      if (typeof p?.x === 'number') {
        let best = null;
        for (const s of ctx.world.slots) {
          if (s.an) continue;
          const dd = Math.hypot(s.x - p.x, s.y - p.y);
          if (!best || dd < best.dd) best = { id: s.id, dd };
        }
        if (best) return best.id;
      }
    } catch (e) { /* bỏ qua */ }
    return ctx.run.npc[NCL]?.que ?? noiCuaNguoi(ctx, ctx.run.npc[NCL]);
  };
  // Chỗ người đó đang ở; `duPhong` false thì lỗi trả undefined (giao diện không đoán bừa, để hành động xét lại)
  const noiCuaNguoi = (ctx, n, duPhong = true) => { try { return ham('npcLocation')(ctx, n); } catch (e) { return duPhong ? n?.home ?? n?.que : undefined; } };

  // ---- Tình trạng hôn sự của nàng ----
  // Phu quân: consort còn sống; không có thì Mộ Dung Triệt nếu đã thành hôn theo mệnh đồ (và chưa hòa ly), hắn còn sống
  function phuQuan(run) {
    const n = run?.npc?.[NCL];
    if (!n) return null;
    const b = (n.bonds ?? []).find((x) => x.kind === 'consort' && run.npc[x.id]?.song);
    if (b) return b.id;
    if (run.flags?.[CO_CUOI] && !run.flags?.[CO_LY_MDT] && run.npc[MDT]?.song) return MDT;
    return null;
  }
  // Hôn ước còn: chưa kết hôn, chưa hủy, Mộ Dung Triệt còn sống và mốc thành hôn còn chờ trong mệnh đồ của hắn
  const mocCuoi = (run) => run?.npc?.[MDT]?.menhDo?.find((m) => m.moc === 'thanh_hon');
  const honUocCon = (run) => !run.flags?.[CO_HUY] && !run.flags?.[CO_CUOI] && Boolean(run.npc?.[MDT]?.song) && Boolean(mocCuoi(run));
  const chuoiDang = (run) => Object.entries(CHUOI).find(([, c]) => run?.chains?.[c.id]);

  // Lý do không nhờ được (chuỗi rỗng = được); `ctx` có run, world (để biết nàng có ở đây không)
  function lyDoChan(ctx, d, giaoDien = false) {
    const run = ctx.run;
    const n = run.npc?.[NCL];
    if (!n || n.chuaGap) return 'Chưa gặp nàng';
    if (!n.song) return 'Nàng đã mất';
    if (n.danhPhan === 'dao_lu') return 'Nàng là đạo lữ của ngươi';
    if (chuoiDang(run)) return 'Đang giúp nàng, xem ở Ghi chú';
    if (!phuQuan(run) && !honUocCon(run)) return 'Nàng không còn ràng buộc nào';
    if (['ke_thu', 'tu_thu', 'hiem_khich', 'phan_boi'].includes(n.danhPhan)) return 'Nàng không tin ngươi';
    if ((n.haoCam ?? 0) < HAO_CAM_CAN) return `Nàng chưa đủ tin ngươi (cần hảo cảm ${HAO_CAM_CAN})`;
    if (d.henLai != null && run.nam < d.henLai) return 'Nàng chưa muốn nhắc lại chuyện ấy';
    const noi = noiCuaNguoi(ctx, n, !giaoDien);
    if (noi !== undefined && noi !== run.viTri) return 'Phải gặp tận mặt';
    return '';
  }

  // Ghi bước đầu của chuỗi như start_chain của game; điểm do sinh_nut đặt
  const moChuoi = (ctx, loai, vars, slot) => {
    ctx.run.chains ??= {};
    ctx.run.chains[CHUOI[loai].id] = { buoc: '1', namMo: ctx.run.nam + 0.01, daSinh: false, vars, ...(slot ? { slot } : {}) };
  };
  const donNut = (ctx, loai) => {
    const ds = new Set(Object.values(CHUOI[loai].buoc));
    for (const [slot, nd] of Object.entries(ctx.run.nodes ?? {})) {
      if (nd?.encounter && ds.has(nd.encounter) && ctx.run.active?.slot !== slot) {
        try { ham('clearEncounter')(ctx, slot); } catch (e) { delete ctx.run.nodes[slot]; }
      }
    }
  };
  const dungChuoi = (ctx, loai) => { if (ctx.run.chains?.[CHUOI[loai].id]) { delete ctx.run.chains[CHUOI[loai].id]; donNut(ctx, loai); } };
  // Bỏ mốc thành hôn trong mệnh đồ Mộ Dung Triệt (hôn ước hủy thì không còn cưới nữa)
  const xoaMocCuoi = (run) => {
    const m = run.npc?.[MDT];
    if (m?.menhDo) m.menhDo = m.menhDo.filter((x) => x.moc !== 'thanh_hon');
  };
  // Ô gần `goc` nhất chưa có điểm sự kiện (và không phải chỗ đang mở sự kiện), lọc theo `hop`
  // Chân núi gần tông của nàng: ô hoang dã gần tông nhất (ngoài cổng sơn môn), không phải chỗ đang đứng
  const oChanNui = (ctx) => {
    const nang = ctx.run.npc[NCL];
    const tong = (nang?.theLuc && oCua(ctx.world, nang.theLuc)) || oCua(ctx.world, TONG) || noiCuaNguoi(ctx, nang);
    return oTrongGan(ctx, tong, (id) => id !== tong && id !== ctx.run.viTri && laHoangDa(ctx.world, id)) ?? tong;
  };
  const oTrongGan = (ctx, goc, hop = () => true) => {
    const w = ctx.world;
    const g = w.slots.find((s) => s.id === goc) ?? w.slots.find((s) => s.id === ctx.run.viTri);
    if (!g) return null;
    let best = null;
    for (const s of w.slots) {
      if (s.an || ctx.run.nodes?.[s.id]?.encounter || ctx.run.active?.slot === s.id || !hop(s.id)) continue;
      const dd = Math.hypot(s.x - g.x, s.y - g.y);
      if (!best || dd < best.dd) best = { id: s.id, dd };
    }
    return best?.id ?? null;
  };

  function boot(tt, mod) {
    TT = tt;
    const can = (cond, msg) => { if (!cond) throw new tt.core['kernel/context'].LoiNguoiChoi(msg); };

    // Nghe nàng nhờ việc: mở sự kiện mở đầu của chuỗi hợp với tình trạng hôn sự
    mod.addAction('nghe_nho', (ctx, _args, h) => {
      can(!ctx.run.active && !ctx.run.tran, 'Đang có việc khác, xong rồi hãy làm');
      const d = h.data() ?? {};
      const ly = lyDoChan(ctx, d);
      can(!ly, ly);
      const chong = phuQuan(ctx.run);
      if (chong) h.openEncounter(CHUOI.ly_hon.ev, { doi_tuong: NCL, chong });
      else h.openEncounter(CHUOI.tron_hon.ev, { doi_tuong: NCL, dich: MDT });
      return 'khong_tick';
    });

    // Đặt điểm cho bước tới hạn theo cách của game (karma.slotCuaBuoc + director.spawnNode); ô định sẵn bị chiếm hay
    // ngoài tầm thì lấy ô trống gần nhất (đúng loại nơi với bước tai_noi)
    mod.addAction('sinh_nut', (ctx, args) => {
      const loai = args?.loai;
      const C = CHUOI[loai];
      const c = C && ctx.run.chains?.[C.id];
      const st = c && ctx.content.chains.get(C.id)?.steps[c.buoc];
      if (!st || ctx.run.nam < c.namMo || ctx.run.active || ctx.run.tran) return 'khong_tick';
      if (Object.values(ctx.run.nodes ?? {}).some((nd) => nd?.encounter === st.encounter)) { c.daSinh = true; return 'khong_tick'; }
      let slot = ham('slotCuaBuoc')(ctx, st, c);
      if (!slot) {
        const nhom = C.taiNoi[c.buoc];
        let hop;
        if (nhom) hop = (id) => { try { return id !== ctx.run.viTri && ham('placeMatches')(ctx, id, `noi.${nhom}`); } catch (e) { return false; } };
        else if (C.dia[c.buoc]) hop = (id) => laHoangDa(ctx.world, id);
        slot = oTrongGan(ctx, nhom ? ctx.run.viTri : (c.slot ?? ctx.run.viTri), hop);
      }
      if (slot && ham('spawnNode')(ctx, slot, st.encounter, c.vars ? { vars: c.vars } : {})) c.daSinh = true;
      return 'khong_tick';
    });

    // Save từ 1.0.0: bước 2 đặt ngay trong tông (sau cổng sơn môn). Dời ra chân núi, gỡ điểm cũ, mọc lại ngay
    mod.addAction('doi_chan_nui', (ctx) => {
      const c = ctx.run.chains?.[CHUOI.tron_hon.id];
      if (!c || c.buoc !== '2' || laHoangDa(ctx.world, c.slot) || ctx.run.active) return 'khong_tick';
      for (const [slot, nd] of Object.entries(ctx.run.nodes ?? {})) {
        if (nd?.encounter === CHUOI.tron_hon.buoc[2]) { try { ham('clearEncounter')(ctx, slot); } catch (e) { delete ctx.run.nodes[slot]; } }
      }
      c.slot = oChanNui(ctx);
      c.daSinh = false;
      c.namMo = Math.min(c.namMo, ctx.run.nam);
      ghi(ctx, `Nam Cung Linh nhắn: đêm trước ngày cưới, chờ nàng ở ${tenNoi(ctx.world, c.slot)} dưới chân núi, ngoài hộ sơn đại trận.`);
      return 'khong_tick';
    });
    // Đang lo trốn mà nàng đã bị gả (đời NPC tự ghép, hoặc tới ngày cưới): dứt chuỗi trốn, giờ phải hòa ly
    mod.addAction('bi_ga', (ctx) => {
      const chong = phuQuan(ctx.run);
      if (!chong || !ctx.run.chains?.[CHUOI.tron_hon.id] || ctx.run.active) return 'khong_tick';
      dungChuoi(ctx, 'tron_hon');
      ghi(ctx, `Không kịp nữa: ${ctx.run.npc[NCL].ten} đã thành đạo lữ của ${ctx.run.npc[chong]?.ten ?? 'người khác'}. Mối duyên «${CHUOI.tron_hon.ten}» đã dứt; muốn giúp nàng thì giờ phải tính chuyện hòa ly.`);
      return 'khong_tick';
    });
    // Đang lo hòa ly mà người kia không còn là phu quân (đã mất, hay đã đường ai nấy đi)
    mod.addAction('het_chong', (ctx) => {
      const c = ctx.run.chains?.[CHUOI.ly_hon.id];
      const chong = c?.vars?.chong;
      if (!c || ctx.run.active || (chong && phuQuan(ctx.run) === chong)) return 'khong_tick';
      dungChuoi(ctx, 'ly_hon');
      const n = chong ? ctx.run.npc[chong] : null;
      ghi(ctx, n && !n.song
        ? `${n.ten} đã mất. ${ctx.run.npc[NCL]?.ten ?? 'Nam Cung Linh'} không còn ràng buộc, mối duyên «${CHUOI.ly_hon.ten}» khép lại.`
        : `${ctx.run.npc[NCL]?.ten ?? 'Nam Cung Linh'} và ${n?.ten ?? 'phu quân'} đã đường ai nấy đi, mối duyên «${CHUOI.ly_hon.ten}» khép lại.`);
      return 'khong_tick';
    });

    // ---- Hiệu ứng dùng trong sự kiện ----
    mod.addEffect(`${MOD}_mo_chuoi`, (v, ctx, _e, h) => {
      const d = { ...(h.data() ?? {}) };
      delete d.henLai;
      h.setData(d);
      if (v === 'tron_hon') {
        moChuoi(ctx, 'tron_hon', { doi_tuong: NCL, dich: MDT }, ctx.run.viTri);
        ghi(ctx, `Ngươi nhận lời giúp ${ctx.run.npc[NCL]?.ten ?? 'nàng'} trốn hôn ước. Mối duyên «${CHUOI.tron_hon.ten}» đã mở, xem ở Ghi chú.`);
      } else {
        const chong = ctx.enc?.vars?.chong ?? phuQuan(ctx.run);
        const noi = oGiaToc(ctx);
        moChuoi(ctx, 'ly_hon', { doi_tuong: NCL, chong }, noi);
        ghi(ctx, `Ngươi nhận lời giúp ${ctx.run.npc[NCL]?.ten ?? 'nàng'} hòa ly với ${ctx.run.npc[chong]?.ten ?? 'phu quân'}. Mối duyên «${CHUOI.ly_hon.ten}» đã mở, xem ở Ghi chú.`);
      }
    }, { validate: (v) => (v === 'tron_hon' || v === 'ly_hon' ? undefined : 'cần tron_hon / ly_hon') });

    // Chỗ cho bước kế (chạy sau advance_chain, vì advance_chain ghi slot = chỗ sự kiện vừa xong):
    // tong = tông của nàng (Thanh Vân), hoang_da = ô hoang dã gần nhất (khác chỗ đang đứng), chong = chỗ phu quân đang ở
    mod.addEffect(`${MOD}_dat_noi`, (v, ctx) => {
      const loai = v === 'chong' ? 'ly_hon' : 'tron_hon';
      const c = ctx.run.chains?.[CHUOI[loai].id];
      if (!c) return;
      // advance_chain gộp biến của sự kiện vừa xong (vd. {tuan}) vào chuỗi; chỉ giữ người
      c.vars = loai === 'tron_hon' ? { doi_tuong: NCL, dich: MDT } : { doi_tuong: NCL, chong: c.vars?.chong };
      let slot;
      if (v === 'tong') slot = oChanNui(ctx);
      else if (v === 'hoang_da') slot = oTrongGan(ctx, ctx.run.viTri, (id) => id !== ctx.run.viTri && laHoangDa(ctx.world, id));
      else {
        const p = ctx.run.npc[c.vars.chong];
        slot = p?.song ? noiCuaNguoi(ctx, p) : c.slot;
      }
      if (slot) c.slot = slot;
    }, { validate: (v) => (['tong', 'hoang_da', 'chong'].includes(v) ? undefined : 'cần tong / hoang_da / chong') });

    // Đêm trốn núi: tung một lần xem có bị toán tuần núi bắt gặp không (v = tỉ lệ bị bắt gặp), ghi cờ của sự kiện
    // để mọi dòng sau đọc cùng một kết quả (điều kiện ngau_nhien của game rút số mới mỗi lần xét)
    mod.addEffect(`${MOD}_tuan_nui`, (v, ctx, _e, h) => {
      if (!ctx.enc) return;
      ctx.enc.nodeFlags ??= {};
      if (h.random() < v) ctx.enc.nodeFlags[`${MOD}_bi_bat`] = true;
      else delete ctx.enc.nodeFlags[`${MOD}_bi_bat`];
    }, { validate: (v) => (typeof v === 'number' && v >= 0 && v <= 1 ? undefined : 'cần tỉ lệ 0–1') });
    mod.addEffect(`${MOD}_hen_lai`, (_v, ctx, _e, h) => {
      h.setData({ ...(h.data() ?? {}), henLai: ctx.run.nam + HEN_LAI });
    });
    mod.addEffect(`${MOD}_that_bai`, (_v, ctx, _e, h) => {
      h.setData({ ...(h.data() ?? {}), henLai: ctx.run.nam + HEN_THAT_BAI });
      ghi(ctx, `Ba năm nữa ${ctx.run.npc[NCL]?.ten ?? 'nàng'} mới tìm được dịp nhờ ngươi lần nữa, nếu ngày cưới chưa tới.`);
    });

    // Xong chuỗi: trốn thì hôn ước hủy; hòa ly thì gỡ quan hệ đạo lữ hai phía
    mod.addEffect(`${MOD}_xong`, (v, ctx, _e, h) => {
      const run = ctx.run;
      run.flags ??= {};
      const d = { ...(h.data() ?? {}), xong: v };
      delete d.henLai;
      const ten = run.npc[NCL]?.ten ?? 'Nam Cung Linh';
      if (v === 'tron_hon') {
        run.flags[CO_HUY] = true;
        xoaMocCuoi(run);
        ghi(ctx, `Hôn ước giữa ${ten} và ${run.npc[MDT]?.ten ?? 'Mộ Dung Triệt'} đã hủy.`);
      } else {
        const chong = ctx.enc?.vars?.chong ?? run.chains?.[CHUOI.ly_hon.id]?.vars?.chong;
        const a = run.npc[NCL];
        const b = chong ? run.npc[chong] : null;
        if (a?.bonds) a.bonds = a.bonds.filter((x) => !(x.id === chong && x.kind === 'consort'));
        if (b?.bonds) b.bonds = b.bonds.filter((x) => !(x.id === NCL && x.kind === 'consort'));
        if (chong === MDT) { run.flags[CO_LY_MDT] = true; xoaMocCuoi(run); }
        d.chongCu = chong;
        ghi(ctx, `${ten} và ${b?.ten ?? 'phu quân'} đã hòa ly, từ nay không còn là đạo lữ.`);
      }
      h.setData(d);
    }, { validate: (v) => (v === 'tron_hon' || v === 'ly_hon' ? undefined : 'cần tron_hon / ly_hon') });

    // Bước 3 chuỗi trốn: Mộ Dung Triệt còn sống thì đuổi theo (3a), mất rồi thì ra núi êm (3b)
    mod.addCondition(`${MOD}_mdt_song`, (v, ctx) => Boolean(ctx.run.npc?.[MDT]?.song) === (v !== false), {
      describe: (v) => (v !== false ? 'Mộ Dung Triệt còn sống' : 'Mộ Dung Triệt đã mất'),
    });
  }

  function ready(tt, mod) {
    const world = () => tt.game.env.world;
    const ctxDoc = () => ({ run: tt.state().run, world: world(), content: tt.content });
    const goi = (ten, args) => { try { tt.game.modAction(MOD, ten, args); } catch (e) { mod.log(ten, e); } };

    // Theo dõi: đặt điểm cho bước tới hạn, dứt chuỗi khi tình trạng hôn sự đổi. Nghỉ 1,5 giây giữa các lần gọi.
    let hen = false;
    let lanCuoi = 0;
    const lanNut = {};
    const xem = () => {
      if (hen) return;
      const r = tt.state().run;
      if (!r || r.ketThuc || r.tran || r.active) return;
      let viec = null;
      if (r.chains?.[CHUOI.tron_hon.id] && phuQuan(r)) viec = ['bi_ga', {}];
      const ct = r.chains?.[CHUOI.tron_hon.id];
      if (!viec && ct?.buoc === '2' && ct.slot && !laHoangDa(world(), ct.slot)) viec = ['doi_chan_nui', {}];
      const cl = r.chains?.[CHUOI.ly_hon.id];
      if (!viec && cl && phuQuan(r) !== cl.vars?.chong) viec = ['het_chong', {}];
      if (!viec) {
        for (const [loai, C] of Object.entries(CHUOI)) {
          const c = r.chains?.[C.id];
          const ev = c && C.buoc[c.buoc];
          if (!ev || r.nam < c.namMo || Object.values(r.nodes ?? {}).some((nd) => nd?.encounter === ev)) continue;
          const k = `${loai}:${c.buoc}:${c.namMo}`;
          if (Date.now() - (lanNut[k] ?? 0) < 10000) continue; // không đặt được (hết ô trống) thì 10 giây sau thử lại
          lanNut[k] = Date.now();
          viec = ['sinh_nut', { loai }];
          break;
        }
      }
      if (!viec || Date.now() - lanCuoi < 1500) return;
      hen = true;
      setTimeout(() => { hen = false; lanCuoi = Date.now(); goi(viec[0], viec[1]); }, 0);
    };
    tt.subscribe(xem);
    setTimeout(xem, 0);
    setInterval(xem, 2000);

    // ---- Khối "Hôn ước" trên thẻ người của Nam Cung Linh ----
    // HUD vẽ nhãn mod cho mọi thẻ người: ở người khác thì ẩn cả khối của mod (và khung chung nếu không còn khối nào).
    const anKhoi = (el, an) => {
      const khoi = el.closest('.mod-khoi-npc');
      const cua = khoi ? [...khoi.children].find((x) => x.contains(el)) : null;
      if (cua) cua.style.display = an ? 'none' : '';
      if (khoi) khoi.style.display = an && [...khoi.children].every((x) => x.style.display === 'none') ? 'none' : '';
      return () => { if (cua) cua.style.display = ''; if (khoi) khoi.style.display = ''; };
    };
    mod.ui.addSlot('npcCard', {
      id: 'hon_uoc', title: 'Hôn ước',
      mount(el, tt2, npcId) {
        if (npcId !== NCL) {
          let tra = () => {};
          const h = requestAnimationFrame(() => { tra = anKhoi(el, true); });
          return () => { cancelAnimationFrame(h); tra(); };
        }
        const kit = mod.ui.kit;
        const ve = () => {
          el.replaceChildren();
          const r = tt.state().run;
          const n = r?.npc?.[NCL];
          if (!r || !n) return;
          const d = dataOf(r);
          const dong = (chu) => { const p = document.createElement('div'); p.className = 'hud-phu'; p.textContent = chu; el.append(p); };
          const chong = phuQuan(r);
          const dang = chuoiDang(r);
          if (!n.song) dong('Nàng đã mất.');
          else if (n.danhPhan === 'dao_lu') dong('Nàng là đạo lữ của ngươi.');
          else if (dang) {
            const [loai, C] = dang;
            const c = r.chains[C.id];
            const so = parseInt(c.buoc, 10);
            const noi = C.taiNoi[c.buoc] ? '' : ` (${tenNoi(world(), c.slot)})`;
            dong(`Đang giúp nàng ${loai === 'tron_hon' ? 'trốn hôn ước' : `hòa ly với ${r.npc[c.vars?.chong]?.ten ?? 'phu quân'}`}: bước ${so}/${C.soBuoc}, ${C.goiY[c.buoc] ?? ''}${noi}.`);
          } else if (chong) dong(`Đã thành đạo lữ của ${r.npc[chong]?.ten ?? 'người khác'}${d.xong === 'tron_hon' ? ' (sau khi hôn ước cũ đã hủy)' : ''}.`);
          else if (honUocCon(r)) {
            const moc = mocCuoi(r);
            dong(`Hôn ước với ${r.npc[MDT]?.ten ?? 'Mộ Dung Triệt'}${typeof moc?.nam === 'number' ? `, ngày cưới khoảng năm ${Math.round(moc.nam)}` : ''}.`);
          } else if (d.xong === 'tron_hon' || r.flags?.[CO_HUY]) dong('Hôn ước đã hủy nhờ ngươi.');
          else if (d.xong === 'ly_hon') dong(`Đã hòa ly với ${r.npc[d.chongCu]?.ten ?? 'phu quân cũ'} nhờ ngươi.`);
          else if (!r.npc[MDT]?.song && !r.flags?.[CO_CUOI]) dong('Mộ Dung Triệt đã mất, hôn ước tự tan.');
          else dong('Nàng không còn ràng buộc nào.');
          if (!n.song || n.danhPhan === 'dao_lu' || dang || (!chong && !honUocCon(r))) return;
          let ly = '';
          try { ly = lyDoChan(ctxDoc(), d, true); } catch (e) { /* để hành động tự xét */ }
          el.append(kit.button({
            text: chong ? 'Nghe nàng tâm sự chuyện hòa ly' : 'Nghe nàng nhờ việc',
            kind: 'nho',
            disabled: Boolean(ly),
            tip: ly || undefined,
            onClick: () => {
              // Bấm từ bảng Nhân mạch thì đóng bảng để thấy sự kiện vừa mở
              try { if (mod.ui.gamePanel('relations')) mod.ui.gamePanel('relations', false); } catch (e) { /* bỏ qua */ }
              goi('nghe_nho', {});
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
