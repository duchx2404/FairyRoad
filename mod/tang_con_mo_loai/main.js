// Tặng Con Mở Loại: game chỉ cho tặng con (ngự thú, linh trùng…) cho người nhà / đạo lữ khi người nhận đã "mở" loại con đó,
// tức tông môn của họ có pháp ngự linh loại ấy hoặc họ mang tâm pháp ngự linh loại ấy (core/familiar/owner.npcOwner →
// openKinds). Chưa mở thì báo "Người ấy chưa mở được loại con này". Mod: tặng là mở. Loại con được tặng ghi trên chính người
// nhận (npc.modLoaiCon, lưu theo save) và cộng vào openKinds, nên:
//   - lời xem trước lúc tặng (canGiftFamiliar) không chặn vì loại con nữa, chỉ còn các luật khác của game (thương nặng,
//     cảnh giới con cao hơn người nhận, đủ số con, ngự lực);
//   - game không thu hồi con đã tặng (onNpcSchoolChanged bỏ con thuộc loại chưa mở);
//   - con loại ấy có hệ số sức mạnh như loại mở sẵn (pieceFactor = enemyPieceFactor bậc "thường" theo cảnh giới người dắt).
// 1.1.0: con cảnh giới cao hơn người nhận vẫn tặng được (thú hộ đạo), ngự lực vẫn tính theo cảnh giới thật.
// Linh thú vẫn theo luật game (mỗi người một con). Vá 3 hàm qua globalThis.__tuTienPatch: owner.npcOwner,
// npc.canGiftFamiliar, npc.giftFamiliar.
(() => {
  const MOD = 'tang_con_mo_loai';
  const TRUONG = 'modLoaiCon'; // trên đối tượng NPC: các loại con mở nhờ được tặng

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
  const loaiTang = (npc) => (Array.isArray(npc?.[TRUONG]) ? npc[TRUONG].filter((k) => typeof k === 'string' && k !== 'linh_thu') : []);
  // Con người chơi định tặng: loại chưa mở ở người nhận (linh thú không tính, theo luật riêng của game)
  const loaiChuaMo = (e, npcId, conId) => {
    const npc = e?.run?.npc?.[npcId];
    const con = e?.run?.nhanVat?.familiars?.find((x) => x.id === conId);
    if (!npc || !con?.kind || con.kind === 'linh_thu') return null;
    try { if (ham('core/familiar/owner', 'npcOwner')(npc, e.content).openKinds.includes(con.kind)) return null; } catch (err) { return null; }
    return { npc, kind: con.kind };
  };
  const ghi = (e, msg) => { try { TT.core['kernel/context'].log(e, msg); } catch (err) { /* bỏ qua */ } };
  let TT = null;
  // > 0: đang trong các hàm game tự phát / tự tìm con cho NPC theo loại đã mở (ensureNpcFamiliars, wakeFamiliars,
  // catchUpNpcFamiliars). Loại mở nhờ được tặng không tính ở đó: chỉ dắt con người chơi tặng, game không sinh thêm con.
  let boQuaTang = 0;
  // 1.1.0: con cảnh giới cao hơn người nhận vẫn tặng được (thú hộ đạo). Trong lúc xét tặng, npcOwner của người nhận tạm
  // mang cảnh giới của con để qua dòng so cảnh giới; ngự lực xét lại riêng theo cảnh giới thật (con cao hơn tốn nhiều hơn).
  let nangCanh = null; // { npc, realm, stage }

  function boot(tt, mod) {
    TT = tt;
    // openKinds cộng các loại được tặng; pieceFactor của các loại đó như loại mở sẵn
    va(mod, 'core/familiar/owner', 'npcOwner', (goc) => function (npc, content) {
      const kq = goc.apply(this, arguments);
      const them = boQuaTang > 0 ? [] : loaiTang(npc);
      const nang = nangCanh && nangCanh.npc === npc ? nangCanh : null;
      if ((!them.length && !nang) || !kq) return kq;
      const out = Object.create(null);
      Object.defineProperties(out, Object.getOwnPropertyDescriptors(kq));
      if (them.length) {
        Object.defineProperty(out, 'openKinds', { get: () => [...new Set([...kq.openKinds, ...them])], enumerable: true, configurable: true });
        out.pieceFactor = (u) => {
          const v = kq.pieceFactor(u);
          if (v !== undefined || !them.includes(u)) return v;
          try { return ham('core/balance/combat', 'enemyPieceFactor')({ pieceFactor: 1 }, npc.canhGioi ?? 0); } catch (err) { return undefined; }
        };
      }
      if (nang) Object.defineProperties(out, { realm: { value: nang.realm, enumerable: true }, stage: { value: nang.stage, enumerable: true } });
      return out;
    });
    for (const ten of ['ensureNpcFamiliars', 'wakeFamiliars', 'catchUpNpcFamiliars']) {
      va(mod, 'core/familiar/npc', ten, (goc) => function () {
        boQuaTang++;
        try { return goc.apply(this, arguments); } finally { boQuaTang--; }
      });
    }
    // Xem trước lúc tặng (game cũng gọi trong giftFamiliar): loại chưa mở thì xét như đã mở (tặng là mở); con cảnh giới cao hơn
    // người nhận thì bỏ dòng so cảnh giới, ngự lực tính theo cảnh giới thật; các luật khác giữ nguyên
    const xetTang = (goc, self, args) => {
      const [e, npcId, conId] = args;
      const npc = e?.run?.npc?.[npcId];
      const con = e?.run?.nhanVat?.familiars?.find((x) => x.id === conId);
      let own = null;
      try { own = npc && con ? ham('core/familiar/owner', 'npcOwner')(npc, e.content) : null; } catch (err) { own = null; }
      const cao = own && (con.realm > own.realm || (con.realm === own.realm && (con.stage ?? 0) > (own.stage ?? 0)));
      if (!cao) return goc.apply(self, args);
      nangCanh = { npc, realm: con.realm, stage: con.stage ?? 0 };
      let kq;
      try { kq = goc.apply(self, args); } finally { nangCanh = null; }
      if (kq) return kq;
      const B = 'core/familiar/budget', N = 'core/familiar/npc';
      const ds = ham(N, 'ensureNpcFamiliars')(e, npcId) ?? [];
      return ham(B, 'checkFamiliarBudget')({ used: ham(N, 'usedBudget')(own, ds), budget: ham(B, 'ownerBudget')(own), count: ds.length, addCost: ham(B, 'ownerCost')(own, con) });
    };
    va(mod, 'core/familiar/npc', 'canGiftFamiliar', (goc) => function (e, npcId, conId) {
      const chua = loaiChuaMo(e, npcId, conId);
      if (!chua) return xetTang(goc, this, arguments);
      const { npc, kind } = chua;
      const cu = npc[TRUONG];
      npc[TRUONG] = [...loaiTang(npc), kind];
      try { return xetTang(goc, this, arguments); } finally { if (cu === undefined) delete npc[TRUONG]; else npc[TRUONG] = cu; }
    });
    // Tặng: ghi loại con lên người nhận rồi tặng; game từ chối vì luật khác thì gỡ lại
    va(mod, 'core/familiar/npc', 'giftFamiliar', (goc) => function (e, npcId, conId) {
      const chua = loaiChuaMo(e, npcId, conId);
      if (!chua) return goc.apply(this, arguments);
      const { npc, kind } = chua;
      const cu = npc[TRUONG];
      npc[TRUONG] = [...loaiTang(npc), kind];
      const kq = goc.apply(this, arguments);
      if (typeof kq === 'string') { if (cu === undefined) delete npc[TRUONG]; else npc[TRUONG] = cu; return kq; }
      ghi(e, `${npc.ten ?? 'Người ấy'} được ngươi chỉ cách dắt loại con này, từ nay dắt được.`);
      return kq;
    });
  }

  (window.tuTienMods ??= []).push({ id: MOD, boot });
})();
