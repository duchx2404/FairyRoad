// Xuất Thân: chọn linh căn (phẩm + hệ chính), thể chất, quốc gia quê quán cho kiếp mới.
//
// Cách làm (đọc từ mã game, createRun / newRun):
// - Quê: bọc tuTien.game.newRun. Có chọn nước và người chơi chưa tự chọn chỗ (opts.slot) thì bốc xuất thân
//   (nếu chưa chọn) trong các xuất thân có điểm xuất phát ở nước đó, rồi bốc một điểm xuất phát trong nước,
//   truyền vào newRun như chế độ Tự chọn. Kiếp tạo đúng chỗ ngay từ đầu (họ hàng, lời kể, hoàng tộc theo nước).
// - Linh căn, thể chất: createRun bốc trong hàm, không nhận tham số, nên ngay sau newRun chạy hành động `dat_than`
//   dựng lại linh căn (rollElements), lưới kinh mạch (taoKinhMach) và phần thọ nguyên theo thể chất, như createRun.
//   Chạy đồng bộ trước khi màn giới thiệu kiếp đọc state.
const MOD_ID = 'xuat_than';
const KHOA_LUU = `mod:${MOD_ID}:chon`;
const NAM_HE = ['kim', 'moc', 'thuy', 'hoa', 'tho'];

const docChon = () => {
  try {
    return JSON.parse(localStorage.getItem(KHOA_LUU) || '{}') || {};
  } catch {
    return {};
  }
};
const ghiChon = (c) => {
  try {
    localStorage.setItem(KHOA_LUU, JSON.stringify(c));
  } catch {
    /* trình duyệt chặn lưu: chỉ giữ trong phiên */
  }
};

(window.tuTienMods ??= []).push({
  id: MOD_ID,
  boot(tt, mod) {
    mod.addAction('dat_than', (ctx, args) => {
      const content = ctx.content;
      const nv = ctx.run.nhanVat;
      const lcMod = tt.core['character/linh_can'];
      const km = tt.core['character/kinh_mach'];
      const rng = ctx.rngFor(`${MOD_ID}:than`);
      const doi = [];

      // Linh căn: phẩm đã chọn (hoặc phẩm vừa bốc) + hệ chính đã chọn
      const pham = args.linhCan && content.linhCan.has(`linh_can.${args.linhCan}`) ? args.linhCan : nv.linhCan.pham;
      const doiLinhCan = pham !== nv.linhCan.pham || !!args.he;
      if (doiLinhCan) {
        nv.linhCan = lcMod.rollElements(rng, lcMod.linhCanDef(content, pham), args.he || undefined);
        const tenHe = tt.core['kernel/labels'].TEN_HE;
        const he = nv.linhCan.he.map((h) => tenHe[h] ?? h).join(' – ');
        doi.push(`linh căn ${lcMod.linhCanDef(content, pham).ten}${he ? ` (${he})` : ''}`);
      }

      // Thể chất: thọ nguyên phàm nhân riêng của thể chất (tho_pham_nhan) đổi theo, như createRun
      const tcMoi = args.theChat && content.theChat.get(args.theChat);
      const doiTheChat = !!tcMoi && tcMoi.id !== nv.theChat;
      if (doiTheChat) {
        const goc = tt.core['kernel/realms'].canhGioi(0).thoNguyen;
        const phan = (id) => {
          const c = content.theChat.get(id)?.dac_tinh?.tho_pham_nhan;
          return c ? c - goc : 0;
        };
        nv.thoNguyenThem += phan(tcMoi.id) - phan(nv.theChat);
        nv.theChat = tcMoi.id;
        doi.push(`thể chất ${tcMoi.ten}`);
      }

      // Lưới kinh mạch theo thể chất + linh căn mới; giữ lĩnh ngộ, đặt lại các mảnh đang đặt (vật vẫn trong túi)
      if (doiLinhCan || doiTheChat) {
        const cu = nv.kinhMach;
        const moi = km.taoKinhMach(content.theChat.get(nv.theChat), nv.linhCan, rng, lcMod.linhCanDef(content, nv.linhCan.pham));
        for (const k of ['daLinhNgo', 'mastery', 'wornYears', 'daTay']) if (cu[k] !== undefined) moi[k] = cu[k];
        nv.kinhMach = moi;
        for (const m of cu.manh ?? []) km.tuDatManh(nv, content, m.item);
        tt.core['character/path'].settlePath(nv, content);
      }

      if (args.que) doi.push(`quê ${args.que}`);
      if (doi.length) tt.core['kernel/context'].log(ctx, `Thiên mệnh tự định: ${doi.join(', ')}.`);
      return 'khong_tick';
    });
  },

  ready(tt, mod) {
    const game = tt.game;
    const run = () => tt.core['kernel/run'];
    const env = () => game.env;
    const meta = () => game.state.meta;
    const tenNuoc = (id) => env().world.data.quocGia.find((q) => q.id === id)?.ten ?? id;
    const nuocCua = (slotId) => env().world.info(slotId).quocGia;
    const xuatThanDef = (x) => env().content.origins.get(`origin.${x}`);

    /** Điểm xuất phát trong nước `nuoc` cho từng xuất thân được phép. */
    const choTrongNuoc = (nuoc, xuatThan) => {
      const ds = xuatThan ? [xuatThan] : run().xuatThanCoThe(env(), meta());
      const kq = [];
      for (const x of ds) {
        const slots = run().startCandidates(env(), x, meta()).filter((s) => nuocCua(s.id) === nuoc);
        if (slots.length) kq.push({ x, slots });
      }
      return kq;
    };

    const bocTrongSo = (ds, w) => {
      const tong = ds.reduce((a, d) => a + w(d), 0);
      let r = Math.random() * tong;
      for (const d of ds) if ((r -= w(d)) < 0) return d;
      return ds[ds.length - 1];
    };
    const boc = (ds) => ds[Math.floor(Math.random() * ds.length)];

    // Bọc newRun một lần cho đối tượng game hiện tại
    if (!game.__xuatThanBoc) {
      const goc = game.newRun;
      game.newRun = function (opts = {}) {
        const c = docChon();
        let o = opts;
        let que;
        if (c.nuoc && !opts.slot) {
          const ung = choTrongNuoc(c.nuoc, opts.xuatThan);
          if (ung.length) {
            const chon = bocTrongSo(ung, (u) => xuatThanDef(u.x)?.trong_so ?? 1);
            const ganDay = meta().xuatPhatGanDay ?? [];
            const moi = chon.slots.filter((s) => !ganDay.includes(s.id));
            const slot = boc(moi.length ? moi : chon.slots).id;
            o = { ...opts, xuatThan: chon.x, slot };
            que = `${env().world.info(slot).ten}, nước ${tenNuoc(c.nuoc)}`;
          } else {
            tt.ui.toast(`Nước ${tenNuoc(c.nuoc)} không có điểm xuất phát cho xuất thân này, quê bốc ngẫu nhiên.`);
          }
        }
        goc.call(this, o);
        if (c.linhCan || c.he || c.theChat || que) {
          try {
            game.modAction(MOD_ID, 'dat_than', { linhCan: c.linhCan, he: c.he, theChat: c.theChat, que });
          } catch (e) {
            mod.log('không áp được xuất thân', e);
          }
        }
      };
      game.__xuatThanBoc = true;
    }

    mod.ui.addPanel({ id: 'chon', title: 'Xuất thân', mount: veBang });

    function veBang(el) {
      const kit = mod.ui.kit;
      const content = env().content;
      const c = docChon();
      const luu = (khoa, v) => {
        const moi = { ...docChon(), [khoa]: v || undefined };
        if (khoa === 'linhCan') moi.he = undefined; // hệ chọn được tùy phẩm
        ghiChon(moi);
        el.replaceChildren();
        veBang(el);
      };
      const dong = (nhan, phanTu, goiY) => {
        const d = document.createElement('div');
        d.style.cssText = 'display:flex;flex-direction:column;gap:4px;margin:6px 0';
        const t = document.createElement('div');
        t.textContent = nhan;
        t.style.fontWeight = '600';
        d.append(t, phanTu);
        if (goiY) {
          const g = document.createElement('div');
          g.textContent = goiY;
          g.style.cssText = 'opacity:.75;font-size:.9em';
          d.append(g);
        }
        return d;
      };
      const NN = { value: '', label: 'Ngẫu nhiên' };

      // Ô chọn thả xuống vẽ ngay trong khung (kit.select bật danh sách ra lớp nổi ngoài khung mod và không mở được).
      // Dùng class ui-select / ui-option của game cho cùng kiểu; mỗi lúc chỉ mở một danh sách.
      let dangMo = null;
      const chonGon = ({ options, value, onChange }) => {
        const vo = document.createElement('div');
        vo.style.cssText = 'display:flex;flex-direction:column;align-items:flex-start;max-width:100%';
        const nut = document.createElement('button');
        nut.type = 'button';
        nut.className = 'ui-select';
        nut.setAttribute('aria-haspopup', 'listbox');
        nut.setAttribute('aria-expanded', 'false');
        const nhan = document.createElement('span');
        nhan.className = 'ui-select-label';
        nhan.textContent = (options.find((o) => o.value === value) ?? options[0]).label;
        const mui = document.createElement('span');
        mui.className = 'ui-select-arrow';
        mui.setAttribute('aria-hidden', 'true');
        mui.append(kit.icon('chevron-down'));
        nut.append(nhan, mui);

        const ds = document.createElement('div');
        ds.className = 'ui-option-list has-selection';
        ds.setAttribute('role', 'listbox');
        ds.hidden = true;
        ds.style.cssText =
          'align-self:stretch;margin-top:2px;max-height:240px;overflow-y:auto;scrollbar-width:thin;padding:2px;' +
          'background:var(--giay);border:1px solid var(--vien-muc);box-shadow:0 4px 14px #2b2b2b33;' +
          'font-size:calc(12px * var(--co-chu, 1));line-height:1.45';
        for (const o of options) {
          const dong = document.createElement('div');
          dong.setAttribute('role', 'option');
          dong.setAttribute('aria-selected', String(o.value === value));
          dong.className = `ui-option${o.value === value ? ' selected' : ''}`;
          dong.textContent = o.label;
          dong.addEventListener('mouseenter', () => dong.classList.add('active'));
          dong.addEventListener('mouseleave', () => dong.classList.remove('active'));
          dong.addEventListener('click', () => {
            dongLai();
            if (o.value !== value) onChange(o.value);
          });
          ds.append(dong);
        }
        const dongLai = () => {
          ds.hidden = true;
          nut.setAttribute('aria-expanded', 'false');
          if (dangMo === dongLai) dangMo = null;
        };
        nut.addEventListener('click', () => {
          if (!ds.hidden) return dongLai();
          if (dangMo) dangMo();
          ds.hidden = false;
          nut.setAttribute('aria-expanded', 'true');
          dangMo = dongLai;
          ds.querySelector('.selected')?.scrollIntoView({ block: 'nearest' });
        });
        vo.append(nut, ds);
        return vo;
      };

      // Linh căn
      const dsLinhCan = [...content.linhCan.values()];
      const lc = c.linhCan && content.linhCan.get(`linh_can.${c.linhCan}`);
      el.append(
        dong(
          'Linh căn',
          chonGon({ options: [NN, ...dsLinhCan.map((d) => ({ value: d.id.slice(9), label: d.ten }))], value: c.linhCan ?? '', onChange: (v) => luu('linhCan', v) }),
          lc?.mo_ta,
        ),
      );

      // Hệ chính: theo phẩm đã chọn (biến dị thì hệ biến dị, có hệ ngũ hành thì 5 hệ); chưa chọn phẩm thì 5 hệ
      const tenHe = tt.core['kernel/labels'].TEN_HE;
      const dsHe = lc ? (lc.he_bien_di?.length ? lc.he_bien_di : (lc.so_he?.[1] ?? 0) > 0 ? NAM_HE : []) : NAM_HE;
      if (dsHe.length) {
        el.append(
          dong(
            'Hệ chính',
            chonGon({ options: [NN, ...dsHe.map((h) => ({ value: h, label: tenHe[h] ?? h }))], value: c.he ?? '', onChange: (v) => luu('he', v) }),
            'Hệ đứng đầu linh căn; các hệ còn lại vẫn bốc theo phẩm.',
          ),
        );
      }

      // Thể chất (bỏ thể chất huyết mạch bán yêu: game không cho bốc đầu kiếp)
      const dsTheChat = [...content.theChat.values()].filter((d) => !d.huyet_mach);
      const tc = c.theChat && content.theChat.get(c.theChat);
      el.append(
        dong(
          'Thể chất',
          chonGon({ options: [NN, ...dsTheChat.map((d) => ({ value: d.id, label: d.ten }))], value: c.theChat ?? '', onChange: (v) => luu('theChat', v) }),
          tc?.mo_ta,
        ),
      );

      // Quê quán: nước có ít nhất một điểm xuất phát
      const dsNuoc = env().world.data.quocGia.filter((q) => choTrongNuoc(q.id).length);
      el.append(
        dong(
          'Quê quán (quốc gia)',
          chonGon({ options: [NN, ...dsNuoc.map((q) => ({ value: q.id, label: q.ten }))], value: c.nuoc ?? '', onChange: (v) => luu('nuoc', v) }),
          'Quê là một điểm xuất phát ngẫu nhiên trong nước đã chọn, hợp với xuất thân.',
        ),
      );

      const ghi = document.createElement('div');
      ghi.style.cssText = 'margin-top:10px;opacity:.85';
      ghi.textContent = 'Áp cho kiếp mới tạo sau khi chọn (Luân hồi). Kiếp đang chơi không đổi. Đã tự chọn chỗ ở màn tạo kiếp thì giữ chỗ đó.';
      el.append(ghi);
    }
  },
});
