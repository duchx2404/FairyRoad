// Phát triển thế lực — lập tông, lập thành theo luật game.
// Tông môn: đường gốc của game (khai sơn ở động phủ / đất hoang / phế tích, nâng tầng môn phái → tông môn → đại tông môn).
// Thành: thôn lập trong động phủ của người chơi = một Nhà của game đặt tại đó (điều kiện như mua phủ đệ ở thôn);
//   bậc thôn đi theo hạng nhà: hào tộc = Thôn, tiểu gia tộc = Trấn, gia tộc / thế gia = Thành, hoàng tộc = Vương Thành.
// Vương Thành: thêm bậc thế gia → hoàng tộc cho riêng nhà này (game chỉ có hoàng tộc của các nước), có Hoàng cung;
//   chức danh Hoàng thất là chức danh hoàng tộc gốc của game.
(() => {
const ID = 'phat_trien_the_luc', VERSION = '1.0.0';
// Bậc Vương Thành: game không có luật thế gia → hoàng tộc, đặt theo khuôn các bậc nhà / tông của game
// (bậc cao nhất của tông, đại tông môn, đòi Hóa Thần).
const VT_RULE = { to: 'hoang_toc', min: { power: 80, prestige: 70, defense: 60 }, hold: 3 };
const VT_CANH = 5, VT_CANH_TEN = 'Hóa Thần';
const BAC_TONG = [['mon_phai', 'Môn phái'], ['tong_mon', 'Tông môn'], ['dai_tong_mon', 'Đại tông môn']];
const BAC_THANH = [['Thôn', ['hao_toc']], ['Trấn', ['tieu_gia_toc']], ['Thành', ['gia_toc', 'the_gia']], ['Vương Thành', ['hoang_toc']]];
const NOI_BAC = { hao_toc: 'noi.thon', tieu_gia_toc: 'noi.tran', gia_toc: 'noi.thanh', the_gia: 'noi.thanh', hoang_toc: 'noi.thanh' };
const TANG_TEN = { mon_phai: 'môn phái', tong_mon: 'tông môn', dai_tong_mon: 'đại tông môn', hao_toc: 'hào tộc', tieu_gia_toc: 'tiểu gia tộc', gia_toc: 'gia tộc', the_gia: 'thế gia', hoang_toc: 'hoàng tộc' };
const thanhTen = (tier) => (BAC_THANH.find(([, ts]) => ts.includes(tier)) || ['Thôn'])[0];

// Thế lực mà người chơi đứng đầu (kind: 'sect' | 'clan'), bỏ qua thế lực đã diệt.
const headOf = (run, kind) => {
  for (const [key, st] of Object.entries(run?.admin || {}))
    if (st?.kind === kind && st.role === 'head' && run.factionLive?.[key]?.fallen === undefined) return key;
  return null;
};
const tierOf = (run, key) => run?.factionLive?.[key]?.tier || run?.factionOverlay?.[key]?.tier;
// Thành của người chơi: Nhà người chơi đứng đầu, đặt ở ô có động phủ của người chơi.
const myTown = (run) => {
  const key = headOf(run, 'clan');
  if (!key) return null;
  const slot = run.factionOverlay?.[key]?.slot;
  if (!slot || run.noiChon?.[slot]?.chuNhan !== 'nguoi_choi') return null;
  return { key, slot, tier: tierOf(run, key) || 'hao_toc' };
};

let T = null; // tuTien, gán ở boot
const fail = (m) => { const E = T?.core?.['kernel/context']?.LoiNguoiChoi; throw E ? new E(m) : new Error(m); };
const envOf = () => { const s = T.state(); return s?.run ? { ...T.game.env, run: s.run, meta: s.meta } : null; };
const cutName = (name) => {
  const max = Number(T.core?.['admin/found']?.FOUND_NAME_MAX) || 12;
  return [...String(name || '').normalize('NFC').trim()].slice(0, max).join('').trim() || undefined;
};
const nameOf = (env, key) => {
  try { return T.core['world/faction'].sectInfo(env, key)?.place?.ten || env.run.factionOverlay?.[key]?.name || key; }
  catch (_) { return env.run.factionOverlay?.[key]?.name || key; }
};

// Thay tạm hàm của game trong lúc chạy fn (bản game gộp một khối: đổi qua __tuTienPatch là đổi cho cả game).
const smSwap = (list, fn) => {
  const P = globalThis.__tuTienPatch || {}, undo = [];
  try {
    for (const [k, name, make] of list) {
      const e = P[k]; const i = e ? e[0].split(',').indexOf(name) : -1;
      if (i < 0) continue;
      const orig = e[1]()[i]; e[2][i](make(orig)); undo.push(() => e[2][i](orig));
    }
    return fn();
  } finally { undo.reverse().forEach((u) => u()); }
};
// Thay hẳn (bọc) một hàm của game; trả false nếu bản game không có hàm đó.
const wrapGame = (mod, name, make) => {
  const e = globalThis.__tuTienPatch?.[mod]; const i = e ? e[0].split(',').indexOf(name) : -1;
  if (i < 0) return false;
  const goc = e[1]()[i]; e[2][i](make(goc)); return true;
};

// Lập thôn = lập Nhà của game tại động phủ. Giá như mua phủ đệ ở một thôn; bỏ hai điều kiện chỉ đúng với phủ trong
// thôn trấn có sẵn (ô phải là thôn trấn, thôn trấn còn chỗ). Cảnh giới, linh thạch, chưa đứng đầu nhà nào: giữ của game.
const thonGia = (e, goc) => {
  const w = e.world; const s = w.slots.find((x) => w.info(x.id)?.diaDanh?.loai === 'thon');
  return s ? goc.call(null, e, s.id) : undefined;
};
const LOOSE = (slot) => [
  ['core/admin/manor', 'manorCost', (goc) => function (e, s) { return s === slot ? thonGia(e, goc) : goc.apply(this, arguments); }],
  ['core/world/faction_new', 'townHasRoom', (goc) => function (e, s) { return s === slot ? true : goc.apply(this, arguments); }],
];
const lapThonBlock = (env) => {
  const r = env?.run;
  if (!r || r.ketThuc) return 'Chưa vào kiếp';
  const s = r.viTri, nc = r.noiChon?.[s];
  if (nc?.chuNhan !== 'nguoi_choi' || !nc.dongPhu) return 'Cần đứng trong động phủ của ngươi';
  if (Object.entries(r.factionOverlay || {}).some(([k, o]) => o?.slot === s && r.factionLive?.[k]?.fallen === undefined)) return 'Nơi này đã có thế lực';
  const M = T.core['admin/manor'];
  if (typeof M?.manorBlock !== 'function' || typeof M.foundPlayerClan !== 'function') return 'Bản game này chưa có lập nhà';
  return smSwap(LOOSE(s), () => M.manorBlock(env, s)) || null;
};
const thonPhi = (env) => {
  try {
    const M = T.core['admin/manor'];
    return smSwap(LOOSE(env.run.viTri), () => M.manorCost(env, env.run.viTri));
  } catch (_) { return undefined; }
};

(window.tuTienMods = window.tuTienMods || []).push({
  id: ID, name: 'Phát triển thế lực', version: VERSION, apiVersion: 1,
  boot(t, api) {
    T = t;
    const O = ID + '_o_thanh';
    api.addContent({ '/content/encounters/phat_trien_the_luc.yaml': [
      { id: 'ev.' + ID + '_phu', kind: 'su_kien', tien_ich: true, mo_thang: true, nhom: 'su_vu', ten: 'Gia vụ',
        tags: { noi: ['thon', 'tran', 'thanh'] }, requires: { dung_dau: 'gia', [O]: 'chua_vuong' },
        text: 'Sổ sách, người trong nhà và việc chờ xử.',
        choices: [{ text: 'Mở sổ gia vụ', effects: [{ mo_quan_ly: 'gia' }] }, { text: 'Cáo lui', effects: [] }] },
      { id: 'ev.' + ID + '_hoang_cung', kind: 'su_kien', tien_ich: true, mo_thang: true, nhom: 'su_vu', ten: 'Hoàng cung',
        tags: { noi: ['thanh'] }, requires: { dung_dau: 'gia', [O]: 'vuong' },
        text: 'Qua ba lớp cửa son là chính điện {dia_danh}. Cấm vệ đứng dọc hành lang, tấu chương các phủ chất thành chồng trên án.',
        choices: [{ text: 'Lên điện nghị sự', effects: [{ mo_quan_ly: 'gia' }] }, { text: 'Lui ra', effects: [] }] },
    ] });
    // true: đang ở thành của mình · false: không ở đó · 'vuong' / 'chua_vuong': ở đó và đã / chưa lên Vương Thành.
    api.addCondition(O, (v, env) => {
      const r = env.run, tw = myTown(r), at = !!tw && r.viTri === tw.slot;
      if (v === false) return !at;
      if (!at) return false;
      if (v === 'vuong') return tw.tier === 'hoang_toc';
      if (v === 'chua_vuong') return tw.tier !== 'hoang_toc';
      return true;
    });

    api.addAction('lap_thon', (env, arg) => {
      const r = env.run;
      if (env.readOnly) return;
      const why = lapThonBlock(env);
      if (why) fail(why);
      const ten = cutName(arg?.name);
      if (!ten) fail('Chưa đặt tên thôn');
      const slot = r.viTri;
      const out = smSwap(LOOSE(slot), () => T.core['admin/manor'].foundPlayerClan(env, {}));
      if (!out?.key) fail(out?.why || 'Không lập được thôn');
      r.noiChon[slot].tenMoi = ten;
    });
    api.addAction('doi_ten', (env, arg) => {
      const r = env.run, tw = myTown(r);
      if (env.readOnly || !tw) return;
      const ten = cutName(arg?.name);
      if (!ten) fail('Chưa đặt tên');
      r.noiChon[tw.slot].tenMoi = ten;
    });
    api.addAction('thang_tang', (env, arg) => {
      const r = env.run;
      if (env.readOnly) return;
      const kind = arg?.kind === 'clan' ? 'clan' : 'sect';
      const key = headOf(r, kind);
      if (!key) fail(kind === 'clan' ? 'Ngươi chưa đứng đầu nhà nào' : 'Ngươi chưa đứng đầu tông nào');
      const why = T.core['admin/ascend'].ascendTier(env, key, r.admin[key]);
      if (typeof why === 'string' && why) fail(why);
    });
    // Nhà vừa lên hoàng tộc: đổi tên thành Hoàng thất <họ> (một lần cho mỗi nhà).
    api.addAction('len_vuong', (env, _arg, ctx) => {
      const r = env.run, tw = myTown(r);
      if (env.readOnly || !tw || tw.tier !== 'hoang_toc') return;
      const d = ctx.data() || {};
      if (d.vuong?.[tw.key] !== undefined) return;
      const ov = r.factionOverlay?.[tw.key];
      const ho = ov?.surname || String(r.nhanVat?.ten || '').trim().split(/\s+/)[0] || '';
      if (ov && ho) r.factionOverlay[tw.key] = { ...ov, name: 'Hoàng thất ' + ho };
      ctx.setData({ ...d, vuong: { ...(d.vuong || {}), [tw.key]: r.nam } });
    });

    api.modify('mapTooltip', ({ slot, value }) => {
      try {
        const r = t.state()?.run, tw = myTown(r);
        if (!tw || tw.slot !== slot) return value;
        const env = envOf();
        const lines = [thanhTen(tw.tier) + ' · ' + nameOf(env, tw.key) + ' (' + (TANG_TEN[tw.tier] || tw.tier) + ')',
          tw.tier === 'hoang_toc' ? 'Hoàng đế: ngươi' : 'Gia chủ: ngươi'];
        return [...(Array.isArray(value) ? value : []), ...lines];
      } catch (_) { return value; }
    });

    // ===== Bảng Thế lực =====
    function ve(host) {
      const doc = host.ownerDocument;
      host.replaceChildren();
      host.style.cssText = 'padding:10px 12px;max-height:72dvh;overflow:auto;box-sizing:border-box;font-size:14px;line-height:1.45;background:#f5efdf;color:#493a2a';
      const el = (tag, txt, p = host) => { const e = doc.createElement(tag); if (txt != null) e.textContent = txt; p.appendChild(e); return e; };
      const env = envOf(), r = env?.run;
      if (!r || r.ketThuc) { el('p', 'Hãy vào kiếp để xem thế lực.'); return; }
      const A = t.core['admin/ascend'];
      const bam = (p, txt, fn, dis) => {
        const b = el('button', txt, p); b.type = 'button'; b.disabled = !!dis;
        b.style.cssText = 'margin:4px 6px 0 0;padding:4px 12px;border:1px solid #9c742d;border-radius:6px;background:' + (dis ? '#eee5d1' : '#a66a22') + ';color:' + (dis ? '#9a8a72' : '#fff7e5') + ';cursor:' + (dis ? 'default' : 'pointer');
        b.onclick = () => { try { fn(); } catch (e) { (t.ui?.toast || api.ui?.toast)?.(String(e?.message || e)); } setTimeout(() => ve(host), 60); };
        return b;
      };
      const khung = (title) => {
        const b = el('section', ''); b.style.cssText = 'border:1px solid #b9a78a;border-radius:8px;padding:8px 10px;margin:0 0 10px;background:#fbf6ea';
        el('h3', title, b).style.cssText = 'margin:0 0 4px;font-size:15px;color:#7a4a1c'; return b;
      };
      const thang = (p, names, cur) => {
        const d = el('div', '', p); d.style.cssText = 'display:flex;flex-wrap:wrap;align-items:center;gap:4px;margin:4px 0 6px';
        names.forEach((n, i) => {
          const s = el('span', n, d);
          s.style.cssText = 'padding:1px 8px;border-radius:10px;border:1px solid #b9a78a;' + (i === cur ? 'background:#a66a22;color:#fff7e5' : i < cur ? 'background:#e2d3b3' : 'opacity:.6');
          if (i < names.length - 1) el('span', '›', d);
        });
      };
      const dieuKien = (p, key) => {
        let ds = [];
        try { ds = A.ascendLines(env, key, r.admin[key]) || []; } catch (_) {}
        if (!ds.length) { el('p', 'Đã ở bậc cao nhất.', p).style.margin = '2px 0'; return false; }
        const m = /^Tầng kế \(([^)]*)\)/.exec(ds[0].label || '');
        el('div', 'Lên ' + (m ? m[1] : 'bậc kế') + ' cần:', p);
        const ul = el('ul', '', p); ul.style.cssText = 'margin:2px 0;padding-left:18px';
        for (const x of ds) { const li = el('li', (x.ok ? '✓ ' : '✗ ') + String(x.label || '').replace(/^Tầng kế \([^)]*\): /, ''), ul); li.style.color = x.ok ? '#3f6b3a' : '#9a3a2a'; }
        return true;
      };
      const chan = (key) => { try { return A.ascendTierBlock(env, key, r.admin[key]) || ''; } catch (e) { return String(e?.message || e); } };
      const nhapTen = (p, val) => { const i = el('input', null, p); i.value = val || ''; i.maxLength = 24; i.placeholder = 'Tên'; i.style.cssText = 'margin:4px 6px 0 0;padding:3px 6px;border:1px solid #b9a78a;border-radius:5px;background:#fffaf0;color:#493a2a;width:11em'; return i; };

      // Tông môn
      {
        const b = khung('Tông môn'), key = headOf(r, 'sect');
        if (key) {
          const tier = tierOf(r, key) || 'mon_phai';
          el('div', nameOf(env, key) + ' · ' + (TANG_TEN[tier] || tier) + ' · Chưởng môn: ngươi', b);
          thang(b, BAC_TONG.map((x) => x[1]), BAC_TONG.findIndex((x) => x[0] === tier));
          if (dieuKien(b, key)) { const why = chan(key); bam(b, 'Nâng tầng', () => t.game.modAction(ID, 'thang_tang', { kind: 'sect' }), !!why); if (why) el('small', why, b); }
        } else {
          thang(b, BAC_TONG.map((x) => x[1]), -1);
          const F = t.core['admin/found'], nc = r.noiChon?.[r.viTri];
          let route = 'wild';
          try { if (nc?.chuNhan === 'nguoi_choi' && nc.dongPhu) route = 'cave'; else if (F.ruinAt?.(env, r.viTri)) route = 'ruin'; } catch (_) {}
          let why = '';
          try { why = F.foundBlock(env, route) || ''; } catch (e) { why = String(e?.message || e); }
          if (route === 'cave' && myTown(r)?.slot === r.viTri) why = 'động phủ này đã là thành của ngươi';
          const noi = { cave: 'trong động phủ này', ruin: 'ở phế tích này', wild: 'ở đây' }[route];
          el('div', why ? 'Khai sơn ' + noi + ': chưa được — ' + why + '.' : 'Khai sơn ' + noi + ': được.', b);
          el('small', 'Khai sơn bằng tiện ích của game: "Khai sơn tại đây" trong Động phủ của ngươi, tiện ích Khai sơn ở đất hoang có núi / cốc linh mạch, hoặc dựng lại ở phế tích tông cũ. Lên Tông môn cần Nguyên Anh, lên Đại tông môn cần Hóa Thần.', b).style.color = '#85745e';
        }
      }
      // Thành
      {
        const b = khung('Thành'), tw = myTown(r), names = BAC_THANH.map((x) => x[0]);
        if (tw) {
          const ten = r.noiChon?.[tw.slot]?.tenMoi || '';
          el('div', ten + ' · ' + thanhTen(tw.tier) + ' · nhà ' + nameOf(env, tw.key) + ' (' + (TANG_TEN[tw.tier] || tw.tier) + ')', b);
          thang(b, names, BAC_THANH.findIndex((x) => x[1].includes(tw.tier)));
          if (tw.tier === 'gia_toc') el('small', 'Thành lên Vương Thành phải qua hai bậc nhà: thế gia, rồi hoàng tộc.', b).style.cssText = 'display:block;color:#85745e';
          if (dieuKien(b, tw.key)) { const why = chan(tw.key); bam(b, 'Nâng tầng', () => t.game.modAction(ID, 'thang_tang', { kind: 'clan' }), !!why); if (why) el('small', why, b); }
          const row = el('div', '', b); const i = nhapTen(row, ten);
          bam(row, 'Đổi tên', () => t.game.modAction(ID, 'doi_ten', { name: i.value }), false);
        } else {
          thang(b, names, -1);
          const why = lapThonBlock(env), phi = thonPhi(env);
          el('div', why ? 'Lập thôn ở đây: chưa được — ' + why + '.' : 'Lập thôn ở đây: được' + (phi ? ' (' + phi + ' linh thạch)' : '') + '.', b);
          const row = el('div', '', b); const i = nhapTen(row, '');
          bam(row, 'Lập thôn', () => t.game.modAction(ID, 'lap_thon', { name: i.value }), !!why);
          el('small', 'Lập trong động phủ của ngươi, điều kiện như mua phủ đệ ở thôn. Động phủ vẫn giữ bế quan, kho, linh điền. Nhà lớn thì thôn lớn: tiểu gia tộc = Trấn, gia tộc = Thành, hoàng tộc = Vương Thành.', b).style.cssText = 'display:block;color:#85745e';
          if (headOf(r, 'clan')) el('small', 'Nhà ngươi đang đứng đầu không đặt trong động phủ nên không có thôn riêng.', b).style.cssText = 'display:block;color:#9a3a2a';
        }
      }
      el('small', 'Phát triển thế lực · v' + VERSION).style.color = '#a0907a';
    }
    // Dấu số liệu bảng dùng: chỉ vẽ lại khi dấu đổi (vẽ lại giữa lúc nhấn và nhả chuột làm mất cú bấm).
    const dau = () => {
      const r = t.state()?.run;
      if (!r) return '';
      const keys = Object.entries(r.admin || {}).filter(([, st]) => st?.role === 'head');
      return JSON.stringify([r.ketThuc, r.nam, r.viTri, r.nhanVat?.canhGioi, r.nhanVat?.linhThach, r.flags?.mon_phai,
        keys.map(([k, st]) => [k, st.kind, st.power, st.prestige, st.defense, st.treasury, st.ascendStreak, r.factionLive?.[k]?.tier, r.factionOverlay?.[k]?.name]),
        r.noiChon?.[r.viTri]?.tenMoi, !!r.noiChon?.[r.viTri]?.dongPhu]);
    };
    // Nút trong khung mod giữ con trỏ từ lúc nhấn, để lúc nhả vẫn tính là bấm đúng nút.
    if (!window.__ptlGiuConTro) {
      window.__ptlGiuConTro = true;
      document.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        const btn = e.composedPath?.()[0]?.closest?.('button');
        if (btn && !btn.disabled && btn.closest('.mod-mount')) { try { btn.setPointerCapture(e.pointerId); } catch (_) {} }
      }, true);
    }
    api.ui.addPanel({ id: 'the_luc', title: 'Phát triển thế lực', mount(host) {
      let cu = dau(), hen = 0, nhan = false;
      ve(host);
      const xuong = () => { nhan = true; }, len = () => { nhan = false; };
      host.addEventListener('pointerdown', xuong, true);
      host.ownerDocument.addEventListener('pointerup', len, true);
      const huy = t.subscribe(() => {
        if (!host.isConnected) return;
        clearTimeout(hen);
        hen = setTimeout(() => {
          if (!host.isConnected || nhan) return;
          const a = host.ownerDocument.activeElement;
          if (a && host.contains(a) && a.tagName === 'INPUT') return;
          const moi = dau();
          if (moi !== cu) { cu = moi; ve(host); }
        }, 150);
      });
      return () => { clearTimeout(hen); huy?.(); host.ownerDocument.removeEventListener('pointerup', len, true); };
    } });
    api.ui.addDock({ id: 'the_luc_dock', title: 'Thế lực', mount(host) {
      const b = host.ownerDocument.createElement('button'); b.textContent = 'Thế lực'; b.onclick = () => api.ui.openPanel('the_luc'); host.appendChild(b);
    } });
  },

  ready(t, api) {
    const O = ID + '_o_thanh';
    if (!globalThis.__ptlVa) {
      globalThis.__ptlVa = true;
      // Ô thành của người chơi được game coi là thôn / trấn / thành theo hạng nhà (tiện ích thôn trấn hiện theo).
      // Cài sau cùng (setTimeout) để bọc ngoài bản vá loại nơi của mod khác.
      setTimeout(() => {
        const ok = wrapGame('core/world/noi', 'placeKind', (goc) => function (e, run, slot) {
          const out = goc.apply(this, arguments);
          try {
            const tw = myTown(run);
            if (tw && tw.slot === slot) return e?.content?.noiChon?.get?.(NOI_BAC[tw.tier] || 'noi.thon') ?? out;
          } catch (_) { /* giữ loại gốc */ }
          return out;
        });
        if (!ok) api.log('Không đổi được loại nơi cho thành');
      }, 0);
      // Thang nhà của thành người chơi có thêm bậc hoàng tộc.
      wrapGame('core/world/faction_life', 'tierLadder', (goc) => function (info) {
        const out = goc.apply(this, arguments);
        try {
          if (info?.clan && !info.guild && Array.isArray(out) && !out.includes('hoang_toc')) {
            const tw = myTown(T.state()?.run);
            if (tw && info.home === tw.slot) return [...out, 'hoang_toc'];
          }
        } catch (_) {}
        return out;
      }) || api.log('Không thêm được bậc hoàng tộc');
      wrapGame('core/admin/ascend', 'ascendRule', (goc) => function (e, key) {
        try {
          const tw = myTown(e?.run);
          if (tw && tw.key === key) { if (tw.tier === 'the_gia') return VT_RULE; if (tw.tier === 'hoang_toc') return undefined; }
        } catch (_) {}
        return goc.apply(this, arguments);
      }) || api.log('Không đặt được luật Vương Thành');
      wrapGame('core/admin/ascend', 'realmOk', (goc) => function (e, key, to) {
        if (to === 'hoang_toc') { const tw = myTown(e?.run); if (tw && tw.key === key) return (e.run.nhanVat?.canhGioi ?? 0) >= VT_CANH; }
        return goc.apply(this, arguments);
      });
      // Game ghi cảnh giới bậc kế theo bảng của nó (hoàng tộc = phàm nhân): sửa chữ cho bậc Vương Thành.
      wrapGame('core/admin/ascend', 'ascendTierBlock', (goc) => function (e, key) {
        const out = goc.apply(this, arguments);
        try {
          const tw = myTown(e?.run);
          if (typeof out === 'string' && tw && tw.key === key && tw.tier === 'the_gia' && /^Cần /.test(out) && !/^Cần giữ/.test(out)
            && (e.run.nhanVat?.canhGioi ?? 0) < VT_CANH) return 'Cần ' + VT_CANH_TEN;
        } catch (_) {}
        return out;
      });
      wrapGame('core/admin/ascend', 'ascendLines', (goc) => function (e, key) {
        const out = goc.apply(this, arguments);
        try {
          const tw = myTown(e?.run);
          if (Array.isArray(out) && tw && tw.key === key && tw.tier === 'the_gia')
            return out.map((x) => /người đứng đầu/.test(x?.label || '') ? { ...x, label: x.label.replace(/người đứng đầu .*$/, 'người đứng đầu ' + VT_CANH_TEN) } : x);
        } catch (_) {}
        return out;
      });
    }
    // Nội dung gốc: Động phủ vẫn hiện khi động phủ đã thành thôn / trấn / thành; không khai sơn chồng lên thành của mình.
    try {
      const m = t.content?.encounters, dp = m?.get?.('ev.dong_phu');
      if (dp?.tags?.noi) dp.tags = { ...dp.tags, noi: [...new Set([...dp.tags.noi, 'thon', 'tran', 'thanh'])] };
      for (const c of dp?.choices || []) if (c?.requires?.lap_tong_duoc) c.requires = { ...c.requires, [O]: false };
      // Mua phủ đệ của game hiện khoá ("đã đứng đầu một nhà") ở thành của mình: ẩn đi.
      const mp = m?.get?.('ev.mua_phu_de');
      if (mp) mp.requires = { ...(mp.requires || {}), [O]: false };
      // Mod Tiên Duyên có Gia vụ riêng ở động phủ: nhường cho Gia vụ / Hoàng cung của mod này ở thành của mình.
      const tdg = m?.get?.('ev.gia_vu_dong_phu');
      if (tdg) tdg.requires = { ...(tdg.requires || {}), [O]: false };
    } catch (e) { api.log('Không chỉnh được tiện ích động phủ:', e); }
    let khoa = '';
    t.subscribe((st) => {
      try {
        const r = st?.run;
        if (!r || r.ketThuc || r.tran) return;
        const tw = myTown(r);
        if (!tw || tw.tier !== 'hoang_toc' || r.modData?.[ID]?.vuong?.[tw.key] !== undefined) return;
        const k = tw.key + '|' + r.nam;
        if (k === khoa) return;
        khoa = k;
        setTimeout(() => { try { t.game.modAction(ID, 'len_vuong', {}); } catch (e) { api.log('len_vuong', e); } }, 0);
      } catch (e) { api.log('theo dõi Vương Thành', e); }
    });
    api.log('Phát triển thế lực ' + VERSION + '; game ' + t.gameVersion);
  },
});
})();
