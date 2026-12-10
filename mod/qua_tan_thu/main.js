(() => {
  const MOD = 'qua_tan_thu';
  const KIEM = 'item.qua_tan_thu_kiem';
  const QUYET = 'item.qua_tan_thu_kiem_quyet';
  const TAM_KINH = 'item.qua_tan_thu_tam_kinh';
  const GIOI = 'item.qua_tan_thu_gioi_chi'; // trữ vật Bất diệt, thêm ở bản quà 4
  const QUA = [KIEM, QUYET, TAM_KINH, GIOI];
  const LINH_NGO = [KIEM, QUYET, TAM_KINH]; // món đặt lên kinh mạch

  // ---- Sức thêm khi món nằm trên kinh mạch ----
  const SAT_THUONG = 10; // kiếm: nhân sát thương mọi đòn của ngươi
  const PHA_GIAP = 0.5; // kiếm: bỏ qua 50% hộ thể của địch
  const HAP_HUYET = 1; // kiếm: hồi 100% sát thương gây ra (cả phần đánh lan)
  const CON_NHAN = 0.4; // kiếm quyết: chỉ nhận 40% sát thương
  const THO_NGUYEN = 1000000; // mỗi kiếp một lần
  const LINH_THACH = 100000000; // mỗi kiếp một lần (thêm ở bản quà 3)
  const BAN_QUA = 4; // tăng khi quà có thêm phần phải cấp cho kiếp đang chơi: 2 thọ nguyên, 3 linh thạch, 4 Khởi Nguyên Giới

  let trangThai; // tt.state, chỉ có từ pha ready
  // Món đã có ở túi, trang bị, kinh mạch hay bản mệnh (món theo kiếp mang sang kiếp sau): không đưa thêm
  const coSan = (nv, id) =>
    !!nv.tuiDo?.[id] || Object.values(nv.trangBi ?? {}).includes(id) || !!nv.kinhMach?.manh?.some((m) => m.item === id) || nv.natal?.item === id;
  // Đeo Khởi Nguyên Giới vào ô Trữ vật nếu đang nằm trong túi (món trữ vật cũ về túi); game chỉ tự đeo khi ô trống
  let tuiDo; // tt.core['character/tui_do'], gán ở boot
  function deoGioi(ctx) {
    const nv = ctx.run.nhanVat;
    if (!nv.tuiDo?.[GIOI] || nv.trangBi?.tru_vat === GIOI) return;
    const loi = tuiDo?.deoTrangBi?.(ctx, GIOI);
    if (loi) console.warn('[qua_tan_thu] chưa đeo được Khởi Nguyên Giới:', loi);
  }
  // Nằm trên kinh mạch, hoặc đã tế luyện làm bản mệnh (rời kinh mạch vào đan điền) vẫn tính là đang dùng
  const dangDeo = (id) => {
    const nv = trangThai?.().run?.nhanVat;
    return !!nv && (nv.natal?.item === id || nv.kinhMach.manh.some((m) => m.item === id));
  };

  const MO_TA = {
    [KIEM]: [
      `Bị động: sát thương mọi đòn của ngươi ×${SAT_THUONG}`,
      `Phá giáp: bỏ qua ${Math.round(PHA_GIAP * 100)}% hộ thể của địch`,
      `Hấp huyết toàn đội: ngươi và mọi đồng minh còn đứng đều hồi ${Math.round(HAP_HUYET * 100)}% sát thương gây ra; phần vượt khí huyết tối đa thành Huyết giáp`,
      'Huyết giáp: giáp ảo trừ trước khí huyết khi bị đánh, giữ tới hết trận, tối đa bằng trần hộ thuẫn của game',
      'Đánh lan: mọi đòn trúng địch, kể cả đánh thường, lan ra mọi kẻ địch còn lại với cùng lượng sát thương',
    ],
    [QUYET]: [`Sát thương nhận vào giảm ${Math.round((1 - CON_NHAN) * 100)}%`],
    [TAM_KINH]: ['Linh lực hồi đầy mỗi lượt', `Thọ nguyên +${THO_NGUYEN.toLocaleString('vi-VN')} năm (nhận một lần mỗi kiếp)`],
  };

  // Phá giáp: game nhân sát thương với (1 − hộ thể hiệu dụng); bỏ qua PHA_GIAP phần hộ thể thì nhân thêm
  // (1 − g × (1 − PHA_GIAP)) / (1 − g). Hộ thể đọc từ trận đang hiện (móc damage không kèm đơn vị).
  let lopTran; // tt.core['combat/combat_status'], gán ở ready
  function phaGiap(ma) {
    const don = trangThai?.().run?.tran?.dich?.find((d) => d.ma === ma);
    if (!don || !lopTran) return 1;
    const g = lopTran.effectiveGuard(don);
    if (!(g > 0) || g >= 0.999) return 1;
    return (1 - g * (1 - PHA_GIAP)) / (1 - g);
  }

  function sucManh(mod) {
    mod.modify('damage', ({ attacker, target, value }) => {
      if (attacker.ma === 'ta' && target.ma !== 'ta' && dangDeo(KIEM)) return value * SAT_THUONG * phaGiap(target.ma);
      if (target.ma === 'ta' && attacker.ma !== 'ta' && dangDeo(QUYET)) return value * CON_NHAN;
      return value;
    });
    mod.modify('playerSheet', ({ value }) => (dangDeo(TAM_KINH) ? { ...value, spiritPerTurn: value.spiritMax } : value));
    mod.modify('itemTooltip', ({ item, value }) => (MO_TA[item] ? [...value, ...MO_TA[item]] : value));
  }

  // Game chặn đặt món (và tế luyện bản mệnh) khi cảnh giới < PHAM[phẩm].canhGioi: Nghịch Thiên đòi Trúc Cơ, Thiên phẩm
  // đòi Kết Đan; không có móc mod cho chỗ này. Game luôn đọc vat.pham_cap rồi mới đọc PHAM[..].canhGioi, nên ghi nhớ vật
  // vừa đọc là quà hay không: quà thì mọi cảnh giới dùng được, món khác cùng phẩm vẫn giữ luật gốc.
  function boGioiHan(tt, mod) {
    const bang = tt.core['character/pham']?.PHAM;
    // Các phẩm đang có quà (kiếm Thiên phẩm 5, hai món Nghịch Thiên 8)
    const phamQua = new Set(QUA.map((id) => tt.content.items.get(id)?.pham_cap).filter((p) => Number.isInteger(p)));
    if (!Array.isArray(bang) || [...phamQua].some((p) => typeof bang[p - 1]?.canhGioi !== 'number')) {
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
      const p = vat.pham_cap;
      if (!phamQua.has(p)) continue;
      const qua = QUA.includes(vat.id);
      Object.defineProperty(vat, 'pham_cap', { configurable: true, enumerable: true, get: () => ((laQua = qua), p) });
    }
    for (const p of phamQua) {
      const goc = bang[p - 1].canhGioi;
      Object.defineProperty(bang[p - 1], 'canhGioi', {
        configurable: true,
        enumerable: true,
        get: () => (docCo() ? 0 : goc),
      });
    }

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

  // ---- Đánh lan + hấp huyết của Khởi Nguyên Kiếm ----
  // Game không có móc đổi phạm vi đòn, và đánh thường (Quyền cước) dựng mới mỗi lần nên không gắn scope được.
  // Thay vào đó: nghe afterSkill (mỗi đòn của ta trong trận đánh tay), rồi chạy hành động trừ cùng lượng khí huyết
  // lên mọi địch còn đứng mà đòn chưa trúng; kiemTraKetThuc của game xử lý địch gục (rơi đồ, ghi nhận) và thắng trận.
  // Tốc chiến không phát afterSkill nên không lan.
  function danhLanBoot(tt, mod) {
    mod.addAction('danh_lan', (ctx, args) => {
      const tran = ctx.run.tran;
      const nv = ctx.run.nhanVat;
      const deo = nv.natal?.item === KIEM || nv.kinhMach.manh.some((m) => m.item === KIEM);
      if (!tran || tran.ketThuc || tran.pvp || !deo) return 'khong_tick';
      const T = tt.core['combat/tran'];
      for (const don of Array.isArray(args?.ds) ? args.ds : []) {
        if (tran.ketThuc) break;
        const dmg = Math.round(Number(don.dmg));
        if (!(dmg > 0)) continue;
        let tong = Math.max(0, Math.round(Number(don.tong) || 0)); // sát thương đòn gốc đã gây
        // Đánh lan: địch còn đứng mà đòn chưa trúng
        const bi = tran.dich.filter((d) => d.khiHuyet > 0 && !d.nga && !don.trung.includes(d.ma));
        for (const d of bi) {
          const mat = Math.min(d.khiHuyet, dmg);
          d.khiHuyet -= mat;
          tong += mat;
        }
        if (bi.length) T.ghi(tran, `Kiếm khí Khởi Nguyên lan ra: ${bi.map((d) => d.ten).join(', ')} mất ${dmg} khí huyết.`);
        // Hấp huyết toàn đội: mỗi thành viên phe ta còn đứng (người chơi + đồng minh, linh thú) hồi bằng
        // HAP_HUYET × tổng sát thương của đòn (gốc + lan). Phần vượt khí huyết tối đa của từng người thành Huyết giáp
        // của người đó, tức hộ thuẫn của game: đòn đánh trừ hộ thuẫn trước rồi mới trừ khí huyết. Giữ tới hết trận
        // (shieldTurns lớn; hộ thuẫn từ nguồn khác trong trận cũng được giữ theo). Trần theo SHIELD_CAP_RATIO của game
        // (người chơi trừ thêm phù thuẫn) để chiêu dựng thuẫn khác không cắt mất giáp.
        const hut = Math.round(tong * HAP_HUYET);
        const doi = [tran.ta, ...(tran.dongMinh ?? [])].filter((u) => u && u.khiHuyet > 0 && !u.nga);
        const ghiDoi = [];
        if (hut > 0) {
          for (const u of doi) {
            const toiDa = u.khiHuyetToiDa ?? u.khiHuyet;
            const hoi = Math.min(hut, Math.max(0, toiDa - u.khiHuyet));
            u.khiHuyet += hoi;
            const phu = u === tran.ta ? (u.thuanPhu ?? 0) : 0;
            const tranThuan = Math.max(0, Math.round(toiDa * tt.core['balance/combat'].SHIELD_CAP_RATIO) - phu);
            const giap = Math.min(hut - hoi, Math.max(0, tranThuan - (u.hoThuan ?? 0)));
            if (giap > 0) {
              u.hoThuan = (u.hoThuan ?? 0) + giap;
              u.shieldTurns = Math.max(u.shieldTurns ?? 0, 9999);
            }
            if (hoi > 0 || giap > 0) {
              const ten = u === tran.ta ? 'ngươi' : u.ten;
              ghiDoi.push(`${ten} ${[hoi > 0 && `hồi ${hoi}`, giap > 0 && `Huyết giáp +${giap}`].filter(Boolean).join(', ')}`);
            }
          }
        }
        if (ghiDoi.length) T.ghi(tran, `Khởi Nguyên Kiếm hấp huyết toàn đội: ${ghiDoi.join('; ')}.`);
        if (bi.length) T.kiemTraKetThuc(tran);
      }
      return 'khong_tick';
    });
  }

  function danhLanReady(tt, mod) {
    lopTran = tt.core['combat/combat_status'];
    const hang = [];
    let hen = false;
    tt.on('afterSkill', (e) => {
      if (e.attacker?.ma !== 'ta' || !dangDeo(KIEM)) return;
      const trung = (e.targets ?? []).filter((t) => t.ma !== 'ta' && Math.abs(t.damage ?? 0) > 0);
      if (!trung.length) return;
      const ds = trung.map((t) => Math.abs(t.damage));
      hang.push({ dmg: Math.max(...ds), tong: ds.reduce((a, b) => a + b, 0), trung: e.targets.map((t) => t.ma) });
      if (hen) return;
      hen = true;
      setTimeout(() => {
        hen = false;
        const ds = hang.splice(0);
        try {
          tt.game.modAction(MOD, 'danh_lan', { ds });
        } catch (err) {
          mod.log('đánh lan lỗi', err);
        }
      }, 0);
    });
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
      // Hình kiếm: dùng lại icon gốc của Thanh Vân Tổ Kiếm trong game, không chép file vào gói
      tt.assets.set('item', KIEM, '/img/vat/phap_khi/thanh_van_to_kiem.webp');
      tt.assets.set('item', GIOI, '/img/vat/tru_vat/can_khon_gioi.webp'); // hình Càn Khôn Giới của game
      tuiDo = tt.core['character/tui_do'];
      if (mod.options.thien_ly_nhan) thienLyNhanBoot(tt, mod);
      if (mod.options.hoan_my) hoanMyBoot(tt, mod);
      sucManh(mod);
      danhLanBoot(tt, mod);
      mod.addAction('nhan', (ctx, _args, h) => {
        const cu = h.data() ?? {};
        if ((cu.ban ?? 0) >= BAN_QUA) throw new tt.core['kernel/context'].LoiNguoiChoi('Kiếp này đã nhận quà tân thủ');
        const nv = ctx.run.nhanVat;
        if (!cu.daNhan) {
          // Nhận món phẩm cao lúc phàm nhân bị ghi "lộ của" (kẻ tham rình 5 năm); quà thì không tính
          const loCua = ctx.run.namLoCua;
          for (const id of QUA) if (!coSan(nv, id)) tt.core['character/tui_do'].nhanVaoTui(ctx, id, 1, 'mod');
          if (loCua === undefined) delete ctx.run.namLoCua;
          else ctx.run.namLoCua = loCua;
        }
        // Coi như đã lĩnh ngộ, không có bản ghi thuần thục = Đại thành (100%)
        const km = nv.kinhMach;
        for (const id of LINH_NGO) {
          if (!km.daLinhNgo.includes(id)) km.daLinhNgo.push(id);
          if (km.mastery) delete km.mastery[id];
        }
        // Phần thêm theo bản quà: kiếp đã nhận bản cũ chỉ được cấp phần còn thiếu, không cấp lại phần đã có
        const ban = cu.ban ?? 0;
        if (ban < 2) nv.thoNguyenThem = (nv.thoNguyenThem ?? 0) + THO_NGUYEN;
        if (ban < 3) nv.linhThach = (nv.linhThach ?? 0) + LINH_THACH;
        if (ban < 4 && cu.daNhan) {
          // Kiếp đã nhận bản cũ: chỉ đưa thêm Khởi Nguyên Giới
          const loCua = ctx.run.namLoCua;
          if (!coSan(nv, GIOI)) tt.core['character/tui_do'].nhanVaoTui(ctx, GIOI, 1, 'mod');
          if (loCua === undefined) delete ctx.run.namLoCua;
          else ctx.run.namLoCua = loCua;
        }
        deoGioi(ctx);
        h.setData({ ...cu, daNhan: true, ban: BAN_QUA });
        return 'khong_tick';
      });
    },
    ready(tt, mod) {
      trangThai = tt.state;
      boGioiHan(tt, mod);
      danhLanReady(tt, mod);
      if (mod.options.thien_ly_nhan) thienLyNhanReady(tt, mod);
      if (mod.options.hoan_my) hoanMyReady(tt, mod);

      const daNhan = () => (tt.state().run?.modData?.[MOD]?.ban ?? 0) >= BAN_QUA;
      const nhan = () => {
        if (!tt.state().run || tt.state().run.ketThuc || daNhan()) return;
        tt.game.modAction(MOD, 'nhan');
        if (daNhan()) tt.ui.toast(`Đã nhận quà tân thủ: Khởi Nguyên Kiếm, Kiếm Quyết, Tâm Kinh, Khởi Nguyên Giới (đã đeo), ${LINH_THACH.toLocaleString('vi-VN')} linh thạch`);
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
