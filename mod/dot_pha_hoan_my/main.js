// Đột Phá Hoàn Mỹ: đột phá thành công ở Trúc Cơ, Kết Đan, Nguyên Anh, Hóa Thần luôn thành Hoàn Mỹ.
//
// Vì sao không dùng balance: game quay phẩm bằng ngưỡng viết cứng (r < 0,2 → +1 bậc, r < 0,4 → −1, còn lại 0)
// rồi kẹp bậc gốc (1 + bac_dot_pha linh căn + đan − phạt) về Hạ…Hoàn Mỹ. Hằng breakthrough.GRADE_ROLL chỉ dùng
// để tính phần cộng Cầu phẩm, đổi nó không đổi phẩm ra; bac_dot_pha bị kiểm chỉ nhận −1 / 0 / 1.
//
// Cách làm:
// 1. Móc breakthroughSummary: dòng "Đột phá thành công! …" ghi luôn phẩm Hoàn Mỹ.
// 2. Nghe sự kiện breakthrough: phẩm chưa Hoàn Mỹ thì chờ khung thông báo / sự kiện / trận đóng
//    (hành động mod xóa run.thongBao), rồi chạy hành động nang_pham nâng lên Hoàn Mỹ
//    giống changeGrade của game (kim đan, dị tượng, khai thông thêm kinh mạch) nhưng không ghi câu "trùng kết".
const MOD_ID = 'dot_pha_hoan_my';

(window.tuTienMods ??= []).push({
  id: MOD_ID,
  boot(tt, mod) {
    const dp = () => tt.core['progress/dot_pha'];
    const gradeRealms = () => tt.core['balance/breakthrough'].GRADE_REALMS;

    // Tên phẩm Hoàn Mỹ của cảnh giới cg, cùng công thức tenPhamChat của game.
    const tenHoanMy = (nv, cg) => {
      const gia = { ...nv, kimDan: tt.core['balance/breakthrough'].SO_KIM_DAN.hoan_my[0] };
      if (cg === 4) gia.diTuong = tt.core['progress/intent'].pickDiTuong(nv);
      return dp().tenPhamChat(gia, cg, 'hoan_my');
    };

    mod.modify('breakthroughSummary', ({ realmTo, grade, value }) => {
      if (!grade || grade === 'hoan_my' || !gradeRealms().includes(realmTo)) return value;
      const nv = tt.state().run?.nhanVat;
      if (!nv) return value;
      let ten;
      try {
        ten = tenHoanMy(nv, realmTo);
      } catch {
        return value;
      }
      const thuong = ten.charAt(0).toLowerCase() + ten.slice(1);
      // "Đột phá thành công! Bước vào <cảnh giới>, <phẩm>. Thọ nguyên …": chỉ thay phần <phẩm>
      return value.map((dong) => dong.replace(/^(Đột phá thành công! Bước vào [^,.]+), .+?(\. Thọ nguyên)/, `$1, ${thuong}$2`));
    });

    mod.addAction('nang_pham', (ctx, args) => {
      const nv = ctx.run.nhanVat;
      const cg = nv.canhGioi;
      const from = nv.phamChat?.[cg];
      if (cg !== args?.realm || !gradeRealms().includes(cg) || !from || from === 'hoan_my') return 'khong_tick';
      const rng = ctx.rngFor(`${MOD_ID}:${cg}`);
      const truoc = dp().tenPhamChat(nv, cg);
      nv.phamChat[cg] = 'hoan_my';
      if (cg === 3) nv.kimDan = rng.int(...tt.core['balance/breakthrough'].SO_KIM_DAN.hoan_my);
      if (cg === 4) nv.diTuong = tt.core['progress/intent'].pickDiTuong(nv);
      tt.core['character/kinh_mach'].topUpRegion(nv, ctx.content, cg, from, 'hoan_my', rng);
      tt.core['kernel/context'].log(ctx, `Thiên đạo ưu ái: ${truoc} hóa thành ${dp().tenPhamChat(nv, cg)}.`);
      return 'khong_tick';
    });
  },

  ready(tt, mod) {
    let cho = null; // cảnh giới vừa đột phá còn chờ nâng phẩm

    const ranh = (run) => run && !run.ketThuc && !run.tran && !run.active && !run.thongBao;
    const thu = () => {
      if (cho === null || !ranh(tt.state().run)) return;
      const realm = cho;
      cho = null;
      setTimeout(() => {
        try {
          tt.game.modAction(MOD_ID, 'nang_pham', { realm });
        } catch (e) {
          mod.log('không nâng được phẩm', e);
        }
      }, 0);
    };

    tt.on('breakthrough', (e) => {
      if (!e.success || !e.grade || e.grade === 'hoan_my') return;
      cho = e.realm;
      setTimeout(thu, 0);
    });
    tt.subscribe(thu);
  },
});
