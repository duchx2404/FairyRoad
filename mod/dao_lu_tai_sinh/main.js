// Đạo Lữ Tái Sinh: đạo lữ gặp nạn thì cầu viện người chơi; không cứu kịp thì thu hồn phách, tìm ba vật liệu và nặn lại nhục thân.
//
// Cầu viện: vá npcChet của game (globalThis.__tuTienPatch['core/character/npc'], game cho mod thay hàm nội bộ qua đây).
// Đạo lữ sắp chết vì tử nạn hay bị NPC giết thì không chết ngay mà ghi một lần cầu viện tại chỗ người đó đang ở
// (npcLocation: chặng hành trình, hoang dã, động phủ…). Tới nơi trong 6 tháng thì mở trận cứu; thua, bỏ chạy hay hết hạn
// thì người mất thật (gọi npcChet gốc), hồn phách vương lại nơi đó 3 năm để thu.
// Hồi sinh: chuỗi nhiệm vụ của game chain.dao_lu_tai_sinh_nhuc_than (bảng Ghi chú, điểm trên bản đồ): ba vật liệu ở rừng /
// núi, cốc / đầm, thác gần nhất rồi nặn lại nhục thân một năm; người sống lại tụt
// một đại cảnh giới (Luyện Khí thì về Luyện Khí sơ kỳ).
(() => {
  const MOD = 'dao_lu_tai_sinh';
  const HAN_CUU = 0.5; // năm: thời hạn tới cứu
  const HAN_HON = 3; // năm: hồn phách vương lại nơi mất
  const BAT_CHAN = ['tu_nan', 'npc']; // chết vì hết thọ, đột phá hay bị người chơi giết thì không cầu viện
  const VAT = {
    moc: { id: 'item.dao_lu_tai_sinh_duong_hon_moc', ten: 'Thiên Niên Dưỡng Hồn Mộc', ev: 'ev.dao_lu_tai_sinh_tim_moc', noi: ['rung'], noiTen: 'rừng', hinh: '/img/vat/phap_khi/duong_hon_moc.webp' },
    nhuong: { id: 'item.dao_lu_tai_sinh_tuc_nhuong', ten: 'Cửu U Tức Nhưỡng', ev: 'ev.dao_lu_tai_sinh_tim_nhuong', noi: ['nui', 'coc'], noiTen: 'núi / cốc', hinh: '/img/vat/phap_khi/tuc_nhuong.webp' },
    lien: { id: 'item.dao_lu_tai_sinh_thanh_lien', ten: 'Tạo Hóa Thanh Liên', ev: 'ev.dao_lu_tai_sinh_tim_lien', noi: ['dam', 'thac'], noiTen: 'đầm / thác', hinh: '/img/vat/linh_duoc/bang_tam_thanh_lien.webp' },
  };

  let TT = null; // tt, gán ở boot
  let npcChetGoc = null; // npcChet gốc của game
  const dataOf = (run) => run?.modData?.[MOD] ?? {};
  const chuan = (d) => ({ ...d, cauVien: { ...(d?.cauVien ?? {}) }, hon: { ...(d?.hon ?? {}) } });
  const ghi = (ctx, msg) => { try { TT.core['kernel/context'].log(ctx, msg); } catch (e) { /* bỏ qua */ } };
  const tenNoi = (world, slot) => {
    if (!slot) return 'nơi xa';
    try { const i = world.info(slot); return i?.diaDanh?.ten || i?.ten || slot; } catch (e) { return slot; }
  };
  const loaiNoi = (world, slot) => { try { return world.info(slot)?.diaDanh?.loai; } catch (e) { return undefined; } };
  const CHUOI = 'chain.dao_lu_tai_sinh_nhuc_than';
  // Sự kiện của từng bước chuỗi (khớp steps trong content/encounters/dao_lu_tai_sinh.yaml)
  const BUOC_EV = { 1: VAT.moc.ev, 2: VAT.nhuong.ev, 3: VAT.lien.ev, 4: 'ev.dao_lu_tai_sinh_nan_than' };
  const BUOC_VAT = { 1: 'moc', 2: 'nhuong', 3: 'lien' };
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

  // ---- Chặn cái chết của đạo lữ, đổi thành cầu viện ----
  function chanChet(ctx, id, cause) {
    const run = ctx?.run;
    const n = run?.npc?.[id];
    if (!n || !n.song || n.danhPhan !== 'dao_lu' || n.biGiet || !BAT_CHAN.includes(cause) || run.ketThuc) return false;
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
      mod.log('Bản game không cho vá npcChet: tắt phần cầu viện, phần hồi sinh vẫn dùng được');
      return;
    }
    npcChetGoc = goc;
    dat(function (ctx, id, cause, year) {
      try { if (chanChet(ctx, id, cause)) return undefined; } catch (e) { mod.log('lỗi cầu viện', e); }
      return goc.call(this, ctx, id, cause, year);
    });
  }
  // Người mất thật (hết hạn / thua / bỏ chạy): gọi npcChet gốc, hồn vương lại nơi đó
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
  function hoiSinh(ctx, id) {
    const n = ctx.run.npc[id];
    if (!n) return;
    n.song = true;
    delete n.namMat;
    delete n.deathCause;
    delete n.killedBy;
    const TM = TT.core['kernel/realms']?.TIEU_MAX ?? 3;
    if (n.canhGioi > 1) { n.canhGioi -= 1; n.tieuCanhGioi = TM; } else { n.canhGioi = 1; n.tieuCanhGioi = 0; }
    n.tuVi = 0;
    n.home = ctx.run.viTri;
    n.namCapNhat = ctx.run.nam;
    n.haoCam = Math.max(n.haoCam ?? 0, 80);
  }

  function boot(tt, mod) {
    TT = tt;
    for (const v of Object.values(VAT)) tt.assets.set('item', v.id, v.hinh);
    vaNpcChet(mod);

    const can = (cond, msg) => { if (!cond) throw new tt.core['kernel/context'].LoiNguoiChoi(msg); };
    // openEncounter lúc đang có sự kiện / trận thì game ném lỗi và tắt mod: chặn trước bằng lỗi người chơi
    const ranh = (ctx) => can(!ctx.run.active && !ctx.run.tran, 'Đang có việc khác, xong rồi hãy làm');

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
      h.setData(d);
      ghi(ctx, `Hồn phách ${ctx.run.npc[args.id]?.ten ?? 'đạo lữ'} ở ${tenNoi(ctx.world, hon.noi)} đã tan theo gió.`);
      return 'khong_tick';
    });
    mod.addAction('mo_thu_hon', (ctx, args, h) => {
      const d = chuan(h.data());
      ranh(ctx);
      can(d.hon[args?.id] && !d.hon[args.id].thu, 'Không còn hồn phách để thu');
      h.setData({ ...d, dangThu: args.id });
      h.openEncounter('ev.dao_lu_tai_sinh_thu_hon', { doi_tuong: args.id });
    });
    // Đạo lữ đã mất trước khi cài mod: coi như đã thu hồn (theo yêu cầu người chơi)
    mod.addAction('quet_cu', (ctx, _args, h) => {
      const d = chuan(h.data());
      if (d.daQuetCu) return 'khong_tick';
      for (const [id, n] of Object.entries(ctx.run.npc ?? {})) {
        if (n?.danhPhan === 'dao_lu' && n.song === false && !n.biGiet && !d.hon[id]) d.hon[id] = { noi: null, han: null, thu: true, cu: true };
      }
      d.daQuetCu = true;
      h.setData(d);
      return 'khong_tick';
    });
    // Bắt đầu chuỗi nhiệm vụ "Nặn lại nhục thân" của game (bảng Ghi chú, điểm sự kiện trên bản đồ): ghi thẳng trạng thái chuỗi
    // như hiệu ứng start_chain, kèm đạo lữ (vars.doi_tuong) và ô rừng gần nhất cho bước 1 (bước khai tai: truoc).
    mod.addAction('bat_dau', (ctx, args, h) => {
      const d = chuan(h.data());
      ranh(ctx);
      can(d.hon[args?.id]?.thu, 'Chưa thu hồn phách người này');
      ctx.run.chains ??= {};
      can(!ctx.run.chains[CHUOI], 'Đang nặn nhục thân cho một người khác, xong mới làm tiếp được');
      const slot = ganNhat(ctx, VAT.moc.noi);
      can(slot, 'Không tìm được khu rừng nào trong tầm đi lại');
      ctx.run.chains[CHUOI] = { buoc: '1', namMo: ctx.run.nam + 0.01, daSinh: false, vars: { doi_tuong: args.id }, slot };
      h.setData({ ...d, dangNan: args.id });
      ghi(ctx, `Ngươi quyết nặn lại nhục thân cho ${ctx.run.npc[args.id]?.ten ?? 'đạo lữ'}. Việc đầu tiên: tìm Thiên Niên Dưỡng Hồn Mộc ở ${tenNoi(ctx.world, slot)}.`);
      return 'khong_tick';
    });
    // Game chỉ sinh điểm sự kiện của chuỗi ở nhịp thế giới (5 năm một lần). Bước tới hạn thì mod tự đặt điểm cho riêng chuỗi này,
    // theo đúng cách của game (karma.slotCuaBuoc + director.spawnNode). Ô định sẵn bị chiếm thì đổi sang ô gần nhất cùng địa hình.
    mod.addAction('sinh_nut', (ctx) => {
      const c = ctx.run.chains?.[CHUOI];
      const st = c && ctx.content.chains.get(CHUOI)?.steps[c.buoc];
      if (!st || ctx.run.nam < c.namMo || ctx.run.active || ctx.run.tran) return 'khong_tick';
      if (Object.values(ctx.run.nodes ?? {}).some((n) => n?.encounter === st.encounter)) { c.daSinh = true; return 'khong_tick'; }
      const k = tt.core['encounter/karma'];
      let slot = k.slotCuaBuoc(ctx, st, c);
      const vl = VAT[BUOC_VAT[c.buoc]];
      if (!slot) {
        // bước tìm vật liệu: ô gần nhất cùng địa hình; bước nặn thân: ngay chỗ người chơi đang đứng
        const moi = vl ? ganNhat(ctx, vl.noi) : ctx.run.viTri;
        if (moi && moi !== c.slot) { c.slot = moi; slot = k.slotCuaBuoc(ctx, st, c); }
      }
      if (slot && tt.core['encounter/director'].spawnNode(ctx, slot, st.encounter, c.vars ? { vars: c.vars } : {})) c.daSinh = true;
      return 'khong_tick';
    });
    mod.addAction('huy_chuoi', (ctx, _args, h) => {
      ranh(ctx);
      if (ctx.run.chains) delete ctx.run.chains[CHUOI];
      const d = chuan(h.data());
      delete d.dangNan;
      h.setData(d);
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
      const id = d.dangCuu;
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
      const id = d.dangCuu;
      const cv = d.cauVien[id] ?? { noi: ctx.run.viTri, cause: 'tu_nan' };
      const n = ctx.run.npc[id];
      chetThat(ctx, d, id, cv);
      delete d.dangCuu;
      h.setData(d);
      if (n) ghi(ctx, `${n.ten} ngã xuống trước mắt ngươi. Một luồng âm khí còn lởn vởn quanh chỗ đó, chưa chịu tan.`);
    });
    mod.addEffect(`${MOD}_thu_hon`, (_v, _ctx, _e, h) => {
      const d = chuan(h.data());
      const id = d.dangThu;
      if (d.hon[id]) d.hon[id] = { ...d.hon[id], thu: true };
      delete d.dangThu;
      h.setData(d);
    });
    mod.addEffect(`${MOD}_de_hon`, (_v, _ctx, _e, h) => {
      const d = chuan(h.data());
      delete d.hon[d.dangThu];
      delete d.dangThu;
      h.setData(d);
    });
    mod.addEffect(`${MOD}_hoi_sinh`, (_v, ctx, _e, h) => {
      const d = chuan(h.data());
      const id = d.dangNan;
      const n = ctx.run.npc[id];
      const nv = ctx.run.nhanVat;
      const du = Object.values(VAT).every((v) => (nv.tuiDo[v.id] ?? 0) >= 1);
      // Bước cuối của chuỗi: xong (hay hỏng) đều khép chuỗi; hỏng thì bắt đầu lại từ bảng của mod
      if (ctx.run.chains) delete ctx.run.chains[CHUOI];
      if (!n || !d.hon[id]?.thu || !du) {
        delete d.dangNan;
        h.setData(d);
        ghi(ctx, 'Nghi thức không thành: thiếu vật liệu hoặc hồn phách. Gom đủ rồi bắt đầu lại ở bảng Đạo Lữ Tái Sinh.');
        return;
      }
      for (const v of Object.values(VAT)) tt.core['character/tui_do'].layKhoiTui(ctx, v.id, 1);
      hoiSinh(ctx, id);
      delete d.hon[id];
      delete d.dangNan;
      h.setData(d);
      ghi(ctx, `Một năm canh lửa, nhục thân mới thành hình. ${n.ten} mở mắt, gọi tên ngươi. Nhục thân còn non, tu vi tụt một đại cảnh giới.`);
      try { tt.ui.toast(`${n.ten} đã sống lại`); } catch (e) { /* bỏ qua */ }
    });
  }

  function ready(tt, mod) {
    const world = () => tt.game.env.world;
    const daBao = new Set();
    let hen = false;
    let lanCuoi = 0;
    let lanNut = 0;
    const goi = (ten, args) => { try { tt.game.modAction(MOD, ten, args); } catch (e) { mod.log(ten, e); } };

    // Theo dõi: báo cầu viện mới, hết hạn, tới nơi thì mở trận cứu / thu hồn. Nghỉ 1,5 giây giữa các lần gọi để không gọi dồn.
    const xem = () => {
      if (hen) return;
      const r = tt.state().run;
      if (!r || r.ketThuc || r.tran || r.active) return;
      const d = dataOf(r);
      let viec = null;
      if (!d.daQuetCu) viec = ['quet_cu', {}];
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
      const ch = r.chains?.[CHUOI];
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
        const diToi = (slot) => { try { tt.game.travelTo(slot); } catch (e) { tt.ui.toast(String(e?.message || e)); } };
        const ve = () => {
          nd.innerHTML = '';
          const r = tt.state().run;
          if (!r) { nd.append(phu('Chưa vào kiếp.')); return; }
          const d = dataOf(r);
          const w = world();
          const ban = Boolean(r.active || r.tran); // đang có sự kiện / trận: khóa nút mở sự kiện
          nd.append(phu('Đạo lữ gặp nạn (tử nạn, bị giết) sẽ cầu viện ngươi: tới đúng nơi trong 6 tháng để cứu. Không cứu được thì hồn phách vương lại nơi mất 3 năm; thu hồn rồi tìm đủ ba vật liệu để nặn lại nhục thân.'));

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

          nd.append(kit.section({ title: 'Hồn phách' }));
          const hon = Object.entries(d.hon ?? {});
          if (!hon.length) nd.append(phu('Chưa có hồn phách nào.'));
          const daThu = [];
          for (const [id, x] of hon) {
            const t = the();
            const n = r.npc[id];
            t.append(chu(`${n?.ten ?? id}${n?.canhGioi != null ? ' · ' + (tt.core['kernel/realms']?.tenCanhGioi?.(n.canhGioi, n.tieuCanhGioi ?? 0) ?? '') : ''}`, 'font-weight:700'));
            if (x.thu) { t.append(phu('Hồn phách đã thu vào ngọc bội, chờ nhục thân mới.')); daThu.push(id); }
            else {
              t.append(phu(`Hồn vương ở ${tenNoi(w, x.noi)}, còn ${thang(x.han - r.nam)} tháng là tan. Tới nơi để thu hồn.`));
              if (x.noi && r.viTri !== x.noi) t.append(hangNut(kit.button({ text: `Đi tới ${tenNoi(w, x.noi)}`, kind: 'chinh', onClick: () => diToi(x.noi) })));
            }
            nd.append(t);
          }

          if (!daThu.length) return;
          nd.append(kit.section({ title: 'Nặn lại nhục thân' }));
          nd.append(phu('Chuỗi nhiệm vụ 4 bước (hiện cả ở bảng Ghi chú của game, có điểm sự kiện trên bản đồ): tìm ba vật liệu, mỗi món ở rừng / núi, cốc / đầm, thác gần nhất (đánh yêu thú tinh anh canh giữ), rồi canh lửa một năm. Người sống lại tụt một đại cảnh giới.'));
          const tui = r.nhanVat?.tuiDo ?? {};
          const chuoi = r.chains?.[CHUOI];
          // Vật liệu đang có
          const vl = the();
          for (const v of Object.values(VAT)) {
            const co = (tui[v.id] ?? 0) >= 1;
            vl.append(chu(`${co ? '✓' : '✗'} ${v.ten} · ${v.noiTen}`, `font-size:12px;font-weight:700;color:${co ? '#2f6b3a' : 'inherit'}`));
          }
          nd.append(vl);
          if (chuoi) {
            const BUOC = { 1: `Tìm ${VAT.moc.ten}`, 2: `Tìm ${VAT.nhuong.ten}`, 3: `Tìm ${VAT.lien.ten}`, 4: 'Canh lửa nặn nhục thân' };
            const ai = chuoi.vars?.doi_tuong;
            const nodeSlot = Object.entries(r.nodes ?? {}).find(([, nn]) => nn?.encounter === BUOC_EV[chuoi.buoc])?.[0];
            const noi = nodeSlot || chuoi.slot;
            const t = the();
            t.append(chu(`Đang nặn nhục thân cho ${r.npc[ai]?.ten ?? 'đạo lữ'} · bước ${chuoi.buoc}/4`, 'font-weight:700'));
            t.append(phu(`${BUOC[chuoi.buoc] ?? ''}${noi ? ` ở ${tenNoi(w, noi)}` : ''}. ${nodeSlot ? 'Điểm sự kiện đã hiện trên bản đồ, tới nơi để làm.' : 'Điểm sự kiện sẽ hiện trên bản đồ khi thời gian trôi (đi đường, bế quan…).'}`));
            const nut = [];
            // Có điểm sự kiện: enterNode (đi tới rồi mở, như bấm điểm trên bản đồ); chưa có: chỉ đi tới
            if (nodeSlot) nut.push(kit.button({ text: r.viTri === nodeSlot ? 'Làm ngay' : `Tới ${tenNoi(w, nodeSlot)} làm`, kind: 'chinh', disabled: ban, onClick: () => { try { tt.game.enterNode(nodeSlot); } catch (e) { tt.ui.toast(String(e?.message || e)); } } }));
            else if (noi && r.viTri !== noi) nut.push(kit.button({ text: `Đi tới ${tenNoi(w, noi)}`, kind: 'chinh', disabled: ban, onClick: () => diToi(noi) }));
            nut.push(kit.button({ text: 'Bỏ chuỗi', kind: 'phu', disabled: ban, onClick: () => goi('huy_chuoi', {}) }));
            t.append(hangNut(...nut));
            nd.append(t);
          } else {
            for (const id of daThu) {
              nd.append(hangNut(kit.button({
                text: `Bắt đầu nặn lại nhục thân cho ${r.npc[id]?.ten ?? id}`,
                kind: 'chinh',
                disabled: ban,
                onClick: () => goi('bat_dau', { id }),
              })));
            }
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
