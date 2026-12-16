// Động Phủ Hộ Đạo: game cấm nhập định (bế quan, đột phá, song tu nhập định) ở nơi "tử địa" (vùng hiểm hơn cảnh giới người
// chơi quá xa), kể cả trong động phủ của chính mình có đạo lữ canh phủ và trận phòng hộ. Mod: ở động phủ của người chơi có
// người canh phủ (caveGuard của game: đạo lữ ở nhà / đi cùng) hoặc trận phòng hộ (formationPower "phong_ho") thì tử địa tính
// như "nơi hiểm": nhập định được, chịu hệ số quấy nhiễu nơi hiểm của game, rồi được canh phủ / phòng hộ giảm như luật game.
// Vá core/progress/be_quan.chuanBiBeQuan (đặt cờ khi đúng động phủ có hộ đạo) và core/encounter/do_hiem.mucHiem (khi có cờ,
// bậc tử địa hạ xuống bậc ngay dưới).
(() => {
  const MOD = 'dong_phu_ho_dao';
  let hoDao = 0;

  const ham = (mo, ten) => {
    const P = globalThis.__tuTienPatch?.[mo];
    const i = P ? P[0].split(',').indexOf(ten) : -1;
    return i < 0 ? null : P[1]()[i];
  };
  const va = (mod, mo, ten, boc) => {
    const P = globalThis.__tuTienPatch?.[mo];
    const i = P ? P[0].split(',').indexOf(ten) : -1;
    const goc = i >= 0 ? P[1]()[i] : null;
    if (typeof goc !== 'function' || typeof P[2][i] !== 'function') { mod.log(`Bản game không cho vá ${mo}.${ten}`); return false; }
    P[2][i](boc(goc));
    return true;
  };
  // Động phủ của người chơi ở chỗ đang đứng, có người canh phủ hoặc trận phòng hộ
  const dongPhuCoHoDao = (e, slot, t) => {
    const r = e?.run;
    if (!r || !slot || r.noiChon?.[slot]?.chuNhan !== 'nguoi_choi') return false;
    if (ham('core/progress/be_quan', 'loaiChoBeQuan')?.(e, slot) !== 'dong_phu') return false;
    let canh = null;
    try { canh = ham('core/character/npc_place', 'caveGuard')?.(e, slot); } catch (err) { /* bỏ qua */ }
    if (canh) return true;
    try {
      const f = ham('core/progress/formation', 'formationsAt')?.(e, slot, t);
      return Number(ham('core/progress/formation', 'formationPower')?.(f, 'phong_ho')) > 0;
    } catch (err) { return false; }
  };

  function boot(tt, mod) {
    va(mod, 'core/progress/be_quan', 'chuanBiBeQuan', (goc) => function (e, n, t) {
      let co = false;
      try { co = dongPhuCoHoDao(e, e?.run?.viTri, t); } catch (err) { co = false; }
      if (!co) return goc.apply(this, arguments);
      hoDao++;
      try { return goc.apply(this, arguments); } finally { hoDao--; }
    });
    va(mod, 'core/encounter/do_hiem', 'mucHiem', (goc) => function (x) {
      const v = goc.apply(this, arguments);
      if (hoDao <= 0 || v?.id !== 'tu_dia' || typeof x !== 'number') return v;
      let y = x;
      for (let k = 0; k < 200 && goc.call(this, y)?.id === 'tu_dia'; k++) y -= 1;
      const duoi = goc.call(this, y);
      return duoi && duoi.id !== 'tu_dia' ? duoi : v;
    });

    // 1.1.0: bị đánh trong động phủ của mình thì đạo lữ ở nhà có cảnh giới cao hơn người chơi vào trận đánh cùng. Dùng móc
    // dongMinhThem của game (combat): trả id NPC, game dựng thành đồng minh và tự giới hạn số người.
    const dongMinhThem = tt.core?.['combat/combat']?.dongMinhThem;
    if (Array.isArray(dongMinhThem)) dongMinhThem.push((e, keDich) => { const ds = daoLuHoPhu(e, keDich); hoPhu = new Set(ds); return ds; });
    else mod.log('Bản game không có dongMinhThem: đạo lữ không vào trận ở động phủ');
    // Game chỉ nhận đồng minh chênh cảnh giới dưới 2 đại cảnh giới (nhan_vat.dongMinhTu). Đạo lữ hộ phủ thì bỏ giới hạn ấy:
    // dựng đồng minh bằng hàm của game (dongMinhNpc), người khác vẫn theo luật cũ.
    va(mod, 'core/character/nhan_vat', 'dongMinhTu', (goc) => function (e, id) {
      try {
        const n = e?.run?.npc?.[id];
        if (hoPhu.has(id) && n?.song) { const v = ham('core/character/nhan_vat', 'dongMinhNpc')?.(e, n, id); if (v) return v; }
      } catch (err) { /* để game xử */ }
      return goc.apply(this, arguments);
    });
  }
  let hoPhu = new Set(); // đạo lữ hộ phủ vừa đưa vào trận gần nhất
  const TI_THI = ['ev.nguoi_o_ti_thi'];
  function daoLuHoPhu(e, keDich) {
    try {
      const r = e?.run, slot = r?.viTri;
      if (!r || !slot || r.noiChon?.[slot]?.chuNhan !== 'nguoi_choi') return [];
      if (ham('core/progress/be_quan', 'loaiChoBeQuan')?.(e, slot) !== 'dong_phu') return [];
      if (TI_THI.includes(e.enc?.id) || r.realmTrip) return [];
      const k = keDich ? r.npc?.[keDich] : null;
      if (k && (k.danhPhan === 'dao_lu' || r.family?.members?.includes(keDich))) return [];
      const cg = r.nhanVat?.canhGioi ?? 0;
      const viTri = ham('core/character/npc_place', 'npcLocation');
      return Object.entries(r.npc ?? {}).filter(([id, n]) => id !== keDich && n?.song && n.danhPhan === 'dao_lu' && (n.canhGioi ?? 0) > cg
        && !(n.injuredUntil !== undefined && n.injuredUntil > r.nam) && (() => { try { return viTri(e, n) === slot; } catch (err) { return false; } })())
        .sort(([, a], [, b]) => (b.canhGioi ?? 0) - (a.canhGioi ?? 0) || (b.tieuCanhGioi ?? 0) - (a.tieuCanhGioi ?? 0))
        .map(([id]) => id);
    } catch (err) { return []; }
  }

  (window.tuTienMods ??= []).push({ id: MOD, boot });
})();
