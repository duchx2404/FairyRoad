// Trùng Kết Hoàn Mỹ: "Phá cơ trùng kết" (phá đạo cơ / kim đan / nguyên anh… rồi kết lại) luôn ra Hoàn Mỹ, không tẩu hỏa,
// không thân tử đạo tiêu. Vẫn mất thời gian, tu vi về Sơ kỳ, thương thế nhẹ như game; điều kiện trùng kết của game giữ nguyên.
// Vá 4 hàm core/progress/grade qua globalThis.__tuTienPatch (reforgeDistribution: ba ô tỉ lệ ở màn trùng kết):
//   reforge        : trong lúc trùng kết, luồng ngẫu nhiên "reforge:<cảnh giới>" trả số không rơi vào tẩu hỏa;
//   changeGrade    : phẩm kết lại (nguồn "trung_ket") thành Hoàn Mỹ;
//   prepareReforge : màn trùng kết ghi đúng: 100% Hoàn Mỹ, tẩu hỏa 0%.
(() => {
  const MOD = 'trung_ket_hoan_my';
  const GR = 'core/progress/grade';
  const HOAN_MY = 'hoan_my';
  let dangTrungKet = 0;

  const va = (mod, ten, boc) => {
    const P = globalThis.__tuTienPatch?.[GR];
    const i = P ? P[0].split(',').indexOf(ten) : -1;
    const goc = i >= 0 ? P[1]()[i] : null;
    if (typeof goc !== 'function' || typeof P[2][i] !== 'function') { mod.log(`Bản game không cho vá ${GR}.${ten}`); return false; }
    P[2][i](boc(goc));
    return true;
  };

  function boot(tt, mod) {
    // Trùng kết: số ngẫu nhiên 0,99 cho luồng trùng kết (≥ mọi tỉ lệ tẩu hỏa của game), các luồng khác giữ nguyên
    va(mod, 'reforge', (goc) => function (e) {
      const rngGoc = e?.rngFor;
      if (typeof rngGoc !== 'function') return goc.apply(this, arguments);
      e.rngFor = function (k) { return String(k).startsWith('reforge:') ? { next: () => 0.99, state: 0 } : rngGoc.apply(this, arguments); };
      dangTrungKet++;
      try { return goc.apply(this, arguments); }
      finally { dangTrungKet--; e.rngFor = rngGoc; }
    });
    // Phẩm kết lại: Hoàn Mỹ
    va(mod, 'changeGrade', (goc) => function (e, pham, nguon, ...rest) {
      if (dangTrungKet > 0 && nguon === 'trung_ket') return goc.call(this, e, HOAN_MY, nguon, ...rest);
      return goc.apply(this, arguments);
    });
    // Ba ô tỉ lệ ở màn trùng kết: giao diện tự tính phân bố bằng reforgeDistribution → 100% Hoàn Mỹ
    va(mod, 'reforgeDistribution', (goc) => function () {
      const v = goc.apply(this, arguments);
      return Array.isArray(v) && v.some((x) => x?.pham === HOAN_MY) ? v.map((x) => ({ ...x, xs: x.pham === HOAN_MY ? 1 : 0 })) : v;
    });
    // Màn trùng kết: phẩm nền và phân bố theo kết quả thật của mod
    va(mod, 'prepareReforge', (goc) => function () {
      const v = goc.apply(this, arguments);
      if (!v || !Array.isArray(v.phanBo)) return v;
      try {
        const bac = v.phanBo.map((x) => x.pham);
        const iHm = bac.indexOf(HOAN_MY);
        if (iHm < 0) return v;
        const nguon = Array.isArray(v.nguon) ? [...v.nguon] : v.nguon;
        const thieu = iHm - Math.min(iHm, Math.max(0, Number(v.nen) || 0));
        if (Array.isArray(nguon) && thieu > 0) nguon.push({ ten: 'Trùng Kết Hoàn Mỹ', bac: thieu });
        return {
          ...v,
          tauHoa: 0,
          chet: 0,
          // Màn trùng kết (hud ManTrungKet) tự tính ba ô từ nen, nen ± 1 kẹp vào 0..3: nen ≥ 4 thì cả bậc trên lẫn bậc dưới đều
          // là Hoàn Mỹ → "Giữ nguyên 100% Hoàn Mỹ". Thước phẩm nền vẫn kẹp về Hoàn Mỹ.
          nen: iHm + 7,
          nguon,
          pham: [HOAN_MY, HOAN_MY],
          phanBo: v.phanBo.map((x) => ({ ...x, xs: x.pham === HOAN_MY ? 1 : 0 })),
        };
      } catch (err) { return v; }
    });
  }

  (window.tuTienMods ??= []).push({ id: MOD, boot });
})();
