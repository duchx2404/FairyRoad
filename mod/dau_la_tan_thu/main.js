// Quà Tân Thủ Đấu La.
// - Xóa sương mù: mở một vòng sương phủ cả thế giới (core['world/suong'].moSuong), như Thiên Lý Nhãn của Quà Tân Thủ.
// - Quà thần tứ: gọi hành động `qua_than_tu` của mod Đấu La (dau_la) để trao quyền nhận một hồn hoàn và một hồn cốt
//   100.000 năm. Mod Đấu La mở hộp cho người chơi chọn loại hồn thú (quyết định hướng hồn kỹ), hồn cốt chọn thêm vị trí,
//   rồi mới gắn vào. Mod Đấu La giữ cờ đã nhận trong dữ liệu kiếp (mỗi kiếp một lần), mod này chỉ gọi.
const MOD_ID = 'dau_la_tan_thu';
const MOD_DAU_LA = 'dau_la';
const VONG_SUONG = 100000; // một vòng phủ cả thế giới
const NIEN_HAN = 100000;

(window.tuTienMods ??= []).push({
  id: MOD_ID,
  boot(tt, mod) {
    mod.addAction('mo_suong', (ctx) => {
      tt.core['world/suong'].moSuong(ctx.run, 0, 0, VONG_SUONG, 'item');
      return 'khong_tick';
    });
  },

  ready(tt, mod) {
    const game = tt.game;
    const ranh = (run) => run && !run.ketThuc && !run.tran && !run.active && !run.thongBao;
    let dang = false;
    let hongQua = false; // mod Đấu La từ chối (chưa có / bản cũ): thôi gọi trong phiên này, khỏi lặp
    const goi = (mid, ten, args) => {
      try {
        game.modAction(mid, ten, args);
        return true;
      } catch (e) {
        mod.log(`không chạy được ${mid}.${ten}: ${e?.message ?? e}`);
        return false;
      }
    };

    const thu = () => {
      const run = tt.state().run;
      if (dang || !ranh(run)) return;
      const vong = run.vungDaMo;
      const canSuong = mod.options.xoa_suong !== false && Array.isArray(vong) && !vong.some(([, , r]) => r >= VONG_SUONG);
      const dl = run.modData?.[MOD_DAU_LA];
      const canHoan = mod.options.tang_qua !== false && !hongQua && dl?.voHon && !dl.qua?.hoan;
      const canCot = mod.options.tang_qua !== false && !hongQua && dl?.voHon && !dl.qua?.cot;
      if (!canSuong && !canHoan && !canCot) return;
      dang = true;
      setTimeout(() => {
        if (canSuong) goi(MOD_ID, 'mo_suong', {});
        if (canHoan && !goi(MOD_DAU_LA, 'qua_than_tu', { loai: 'hoan', nam: NIEN_HAN })) hongQua = true;
        if (canCot && !hongQua && !goi(MOD_DAU_LA, 'qua_than_tu', { loai: 'cot', nam: NIEN_HAN })) hongQua = true;
        if ((canHoan || canCot) && !hongQua) tt.ui.toast('Quà tân thủ: Hồn hoàn và Hồn cốt thần tứ 100.000 năm đã vào túi. Dùng từng món để chọn loại hồn thú.');
        dang = false;
      }, 0);
    };
    tt.subscribe(thu);
    tt.on('runStart', () => setTimeout(thu, 0));
    setTimeout(thu, 0);
  },
});
