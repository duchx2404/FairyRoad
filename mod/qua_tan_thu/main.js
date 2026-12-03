(() => {
  const MOD = 'qua_tan_thu';
  const KIEM = 'item.qua_tan_thu_kiem';
  const QUYET = 'item.qua_tan_thu_kiem_quyet';
  const TAM_KINH = 'item.qua_tan_thu_tam_kinh';
  const QUA = [KIEM, QUYET, TAM_KINH];

  // ---- Sức thêm khi món nằm trên kinh mạch ----
  const SAT_THUONG = 100; // kiếm: nhân sát thương mọi chiêu của ngươi
  const CON_NHAN = 0.4; // kiếm quyết: chỉ nhận 40% sát thương
  const THO_NGUYEN = 1000000; // mỗi kiếp một lần
  const BAN_QUA = 2; // tăng khi quà có thêm phần phải cấp cho kiếp đang chơi

  let trangThai; // tt.state, chỉ có từ pha ready
  const dangDeo = (id) => !!trangThai?.().run?.nhanVat.kinhMach.manh.some((m) => m.item === id);

  const MO_TA = {
    [KIEM]: [`Sát thương mọi chiêu của ngươi ×${SAT_THUONG}`],
    [QUYET]: [`Sát thương nhận vào giảm ${Math.round((1 - CON_NHAN) * 100)}%`],
    [TAM_KINH]: ['Linh lực hồi đầy mỗi lượt', `Thọ nguyên +${THO_NGUYEN.toLocaleString('vi-VN')} năm (nhận một lần mỗi kiếp)`],
  };

  function sucManh(mod) {
    mod.modify('damage', ({ attacker, target, value }) => {
      if (attacker.ma === 'ta' && target.ma !== 'ta' && dangDeo(KIEM)) return value * SAT_THUONG;
      if (target.ma === 'ta' && attacker.ma !== 'ta' && dangDeo(QUYET)) return value * CON_NHAN;
      return value;
    });
    mod.modify('playerSheet', ({ value }) => (dangDeo(TAM_KINH) ? { ...value, spiritPerTurn: value.spiritMax } : value));
    mod.modify('itemTooltip', ({ item, value }) => (MO_TA[item] ? [...value, ...MO_TA[item]] : value));
  }

  // Game chặn đặt món khi cảnh giới < PHAM[phẩm].canhGioi, phẩm Nghịch Thiên đòi Trúc Cơ và không có móc mod cho chỗ này.
  // Game luôn đọc vat.pham_cap rồi mới đọc PHAM[..].canhGioi, nên ghi nhớ vật vừa đọc là quà hay không:
  // quà thì mọi cảnh giới dùng được, món Nghịch Thiên khác vẫn giữ luật gốc.
  function boGioiHan(tt, mod) {
    const pham = tt.core['character/pham']?.PHAM?.[7];
    const goc = pham?.canhGioi;
    if (typeof goc !== 'number') {
      mod.log('Bản game đổi bảng phẩm, quà chỉ dùng được theo luật gốc');
      return;
    }
    let laQua = false;
    // Đọc xong thì quên, để lần đọc sau của món khác không dính
    const docCo = () => {
      const r = laQua;
      laQua = false;
      return r;
    };
    for (const vat of tt.content.items.values()) {
      if (vat.pham_cap !== 8) continue;
      const qua = QUA.includes(vat.id);
      Object.defineProperty(vat, 'pham_cap', { configurable: true, enumerable: true, get: () => ((laQua = qua), 8) });
    }
    Object.defineProperty(pham, 'canhGioi', {
      configurable: true,
      enumerable: true,
      get: () => (docCo() ? 0 : goc),
    });

    // Phẩm 8 còn bị nhân 0,6 khi cảnh giới thấp (HEAVEN_DEFYING_MULT): quà không bị phạt, vẫn được thưởng từ Nguyên Anh
    const heSo = tt.core['balance/cultivation']?.HEAVEN_DEFYING_MULT;
    if (!Array.isArray(heSo)) return;
    heSo.forEach((v, i) => {
      let x = v;
      Object.defineProperty(heSo, i, {
        configurable: true,
        enumerable: true,
        get: () => (docCo() ? Math.max(1, x) : x),
        set: (y) => (x = y),
      });
    });
    // Giao diện có thể đã tính và nhớ kinh mạch trước khi mod sẵn sàng, còn dính hệ số 0,6
    tt.core['character/kinh_mach'].meridianCache?.delete?.(tt.content);
  }

  // ---- Đột phá Hoàn Mỹ ----
  // Game quay phẩm trong lõi, không có móc. Nghe sự kiện breakthrough (báo sau khi đã ghi), phẩm chưa Hoàn Mỹ thì
  // gọi changeGrade của game: kim đan, dị anh, ô kinh mạch thông thêm đều chỉnh như lần lên phẩm thật.
  function hoanMyBoot(tt, mod) {
    mod.addAction('hoan_my', (ctx) => {
      const nv = ctx.run.nhanVat;
      const grade = tt.core['progress/grade'];
      const dotPha = tt.core['progress/dot_pha'];
      if (!grade?.GRADE_REALMS?.includes(nv.canhGioi)) return 'khong_tick';
      if (dotPha.phamDotPha(nv) === 'hoan_my') return 'khong_tick';
      grade.changeGrade(ctx, 'hoan_my', 'duong_pham');
      return 'khong_tick';
    });
  }

  function hoanMyReady(tt, mod) {
    tt.on('breakthrough', ({ success, grade }) => {
      if (!success || !grade || grade === 'hoan_my') return;
      setTimeout(() => {
        tt.game.modAction(MOD, 'hoan_my');
        tt.ui.toast('Quà tân thủ: phẩm chất đột phá nâng lên Hoàn Mỹ');
      }, 0);
    });
  }

  // ---- Thiên Lý Nhãn ----
  const VONG_SUONG = 100000; // một vòng phủ cả thế giới; vòng game mở sau nằm gọn bên trong nên không ghi thêm
  const THAN_THUC = 40; // từ 40 game hiện tỉ lệ bằng số, dưới 15 là "phó mặc vận may"
  const DO_THUC_LUC = 200; // đủ dò mọi địch: chênh tối đa 23 bậc × 4 cộng ẩn tức

  function thienLyNhanBoot(tt, mod) {
    mod.addAction('mo_suong', (ctx) => {
      tt.core['world/suong'].moSuong(ctx.run, 0, 0, VONG_SUONG, 'item');
      return 'khong_tick';
    });
    mod.modify('meridians', ({ owner, value }) => {
      // Thể chất trừ khí huyết làm bodyHp hơi âm mà game bắt móc phải trả ≥ 0, không kẹp thì cả mod bị tắt
      const bodyHp = Math.max(0, value.bodyHp);
      if (owner !== 'player') return { ...value, bodyHp };
      const chiSo = value.biDong.chi_so;
      return { ...value, bodyHp, biDong: { ...value.biDong, chi_so: { ...chiSo, than_thuc: (chiSo.than_thuc ?? 0) + THAN_THUC } } };
    });
    mod.modify('playerSheet', ({ value }) => ({ ...value, sense: value.sense + DO_THUC_LUC }));
  }

  // Thử thách thần thức trong sự kiện: chắc chắn thành công
  function thuThachThanThuc(goc) {
    const daXem = new Set();
    const xem = (v) => {
      if (!v || typeof v !== 'object' || daXem.has(v)) return;
      daXem.add(v);
      if (v.check?.chi_so === 'than_thuc') Object.assign(v.check, { do_kho: -1000, ti_le_toi_da: 1 });
      for (const x of Object.values(v)) xem(x);
    };
    for (const ev of goc.values()) xem(ev);
  }

  // Thẻ bản đồ hỏi run.daKhamPha / meta.daGhe. Chỉ đổi trên danh sách giao diện đang đọc: thuộc tính ẩn không vào bản lưu,
  // không theo bản sao của lõi, nên truyền tống và thành tựu vẫn tính nơi đã tới thật.
  function bietMoiNoi(tt) {
    const tatCa = () => true;
    const gan = (ds) => {
      if (Array.isArray(ds) && ds.includes !== tatCa && Object.isExtensible(ds)) {
        Object.defineProperty(ds, 'includes', { value: tatCa, configurable: true, writable: true, enumerable: false });
      }
    };
    const lam = () => {
      const s = tt.state();
      gan(s.run?.daKhamPha);
      gan(s.meta?.daGhe);
    };
    lam();
    tt.subscribe(lam);
  }

  function thienLyNhanReady(tt, mod) {
    thuThachThanThuc(tt.content.encounters);
    bietMoiNoi(tt);

    const moSuong = () => {
      const vong = tt.state().run?.vungDaMo;
      if (vong && !vong.some(([, , r]) => r >= VONG_SUONG)) tt.game.modAction(MOD, 'mo_suong');
    };
    tt.on('runStart', () => setTimeout(moSuong, 0));
    setTimeout(moSuong, 0);

    // Người cao hơn hai đại cảnh giới game luôn giấu "khí tức thâm sâu": hiện cảnh giới thật ở cuối thẻ người
    mod.ui.addSlot('npcCard', {
      id: 'canh_gioi',
      title: 'Thiên Lý Nhãn',
      mount(el, tt2, npcId) {
        const n = tt2.state().run?.npc[npcId];
        if (n) el.textContent = `Cảnh giới: ${tt2.core['kernel/realms'].tenCanhGioi(n.canhGioi, n.tieuCanhGioi ?? 0)}`;
      },
    });
  }

  (window.tuTienMods ??= []).push({
    id: MOD,
    boot(tt, mod) {
      if (mod.options.thien_ly_nhan) thienLyNhanBoot(tt, mod);
      if (mod.options.hoan_my) hoanMyBoot(tt, mod);
      sucManh(mod);
      mod.addAction('nhan', (ctx, _args, h) => {
        const cu = h.data() ?? {};
        if ((cu.ban ?? 0) >= BAN_QUA) throw new tt.core['kernel/context'].LoiNguoiChoi('Kiếp này đã nhận quà tân thủ');
        const nv = ctx.run.nhanVat;
        if (!cu.daNhan) {
          // Nhận món phẩm cao lúc phàm nhân bị ghi "lộ của" (kẻ tham rình 5 năm); quà thì không tính
          const loCua = ctx.run.namLoCua;
          for (const id of QUA) if (!nv.tuiDo[id]) tt.core['character/tui_do'].nhanVaoTui(ctx, id, 1, 'mod');
          if (loCua === undefined) delete ctx.run.namLoCua;
          else ctx.run.namLoCua = loCua;
        }
        // Coi như đã lĩnh ngộ, không có bản ghi thuần thục = Đại thành (100%)
        const km = nv.kinhMach;
        for (const id of QUA) {
          if (!km.daLinhNgo.includes(id)) km.daLinhNgo.push(id);
          if (km.mastery) delete km.mastery[id];
        }
        nv.thoNguyenThem = (nv.thoNguyenThem ?? 0) + THO_NGUYEN;
        h.setData({ ...cu, daNhan: true, ban: BAN_QUA });
        return 'khong_tick';
      });
    },
    ready(tt, mod) {
      trangThai = tt.state;
      boGioiHan(tt, mod);
      if (mod.options.thien_ly_nhan) thienLyNhanReady(tt, mod);
      if (mod.options.hoan_my) hoanMyReady(tt, mod);

      const daNhan = () => (tt.state().run?.modData?.[MOD]?.ban ?? 0) >= BAN_QUA;
      const nhan = () => {
        if (!tt.state().run || tt.state().run.ketThuc || daNhan()) return;
        tt.game.modAction(MOD, 'nhan');
        if (daNhan()) tt.ui.toast('Đã nhận quà tân thủ: ba món bất diệt trong túi');
      };

      mod.ui.addDock({
        id: 'qua',
        title: 'Quà tân thủ',
        mount(el, tt2) {
          const nut = mod.ui.kit.button({ text: 'Nhận quà', kind: 'chinh', onClick: nhan });
          el.append(nut);
          const ve = () => nut.update({ text: daNhan() ? 'Đã nhận' : 'Nhận quà', disabled: daNhan() || !tt2.state().run });
          ve();
          return tt2.subscribe(ve);
        },
      });

      if (!mod.options.tu_tang) return;
      tt.on('runStart', () => setTimeout(nhan, 0));
      setTimeout(nhan, 0); // kiếp đang chơi dở
    },
  });
})();
