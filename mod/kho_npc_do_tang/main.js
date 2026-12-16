// Kho NPC Chỉ Tính Đồ Tặng: kho đồ của người nhà / đạo lữ (npc.stash) có trần STASH_MAX (10) tính chung mọi nguồn, nên đồ
// họ tự kiếm, tông phát… chiếm chỗ của đồ người chơi cho. Mod tách làm hai nhóm, mỗi nhóm trần riêng STASH_MAX:
//   - đồ người chơi cho / truyền (protectedSrc của game: player, teach): số "Kho" trên thẻ chỉ đếm nhóm này; đầy thì không
//     cho thêm được (như game chặn "hành trang đã đầy");
//   - đồ tự có (tự kiếm, tông phát, vốn có, đoạt được, thưởng): không tính vào Kho; đầy thì món mới đẩy món yếu nhất cùng
//     nhóm ra như luật game, để kho không phình mãi.
// Cho đồ không còn đẩy đồ tự kiếm ra ngoài. Vá 4 hàm của game qua globalThis.__tuTienPatch:
//   npc_items.stashAdd (thêm vào kho: game chỉ thấy nhóm cùng loại), stashBlocked (chặn tặng: chỉ xét nhóm đồ cho),
//   stashEvictee (món sẽ bỏ: chỉ khi đang thêm, để lời xem trước lúc tặng không báo "bỏ …" sai), nurture.stashView (số Kho).
(() => {
  const MOD = 'kho_npc_do_tang';
  const NI = 'core/character/npc_items';
  let dangThem = 0; // > 0: đang trong stashAdd (đã lọc kho theo nhóm)

  const hamHienHanh = (mo, ten) => {
    const P = globalThis.__tuTienPatch?.[mo];
    const i = P ? P[0].split(',').indexOf(ten) : -1;
    return i < 0 ? null : () => P[1]()[i];
  };
  const va = (mod, mo, ten, boc) => {
    const P = globalThis.__tuTienPatch?.[mo];
    const i = P ? P[0].split(',').indexOf(ten) : -1;
    const goc = i >= 0 ? P[1]()[i] : null;
    if (typeof goc !== 'function' || typeof P[2][i] !== 'function') { mod.log(`Bản game không cho vá ${mo}.${ten}`); return false; }
    P[2][i](boc(goc));
    return true;
  };

  function boot(tt, mod) {
    const protGame = hamHienHanh(NI, 'protectedSrc');
    const laSrcCho = (src) => { try { const f = protGame?.(); if (typeof f === 'function') return !!f(src); } catch (e) { /* dùng mặc định */ } return src === 'player' || src === 'teach'; };
    const laDoCho = (x) => laSrcCho(x?.src);

    // Thêm vào kho: đưa cho game xem riêng nhóm cùng loại với món mới (trần, chọn món bỏ đều tính trong nhóm), rồi ghép lại.
    va(mod, NI, 'stashAdd', (goc) => function (e, n, id, src) {
      const tatCa = n?.stash;
      if (!Array.isArray(tatCa)) return goc.apply(this, arguments);
      const cho = laSrcCho(src);
      const khac = tatCa.filter((x) => laDoCho(x) !== cho);
      n.stash = tatCa.filter((x) => laDoCho(x) === cho);
      dangThem++;
      try { return goc.apply(this, arguments); }
      finally { dangThem--; n.stash = [...khac, ...n.stash]; }
    });
    // Chặn tặng: game chặn khi kho đầy mà toàn đồ người chơi cho; chỉ đưa nhóm đồ cho vào để xét.
    va(mod, NI, 'stashBlocked', (goc) => function (t, item) {
      if (!Array.isArray(t?.stash)) return goc.apply(this, arguments);
      return goc.call(this, { ...t, stash: t.stash.filter(laDoCho) }, item);
    });
    // Món bị bỏ khi đầy: chỉ có nghĩa lúc đang thêm (kho đã lọc theo nhóm). Lời xem trước lúc tặng gọi khi tổng ≥ trần: tặng
    // không còn đẩy đồ tự kiếm ra nên không báo gì.
    va(mod, NI, 'stashEvictee', (goc) => function () { return dangThem > 0 ? goc.apply(this, arguments) : undefined; });
    // Số "Kho a / b" trên thẻ: chỉ đếm đồ người chơi cho / truyền.
    va(mod, 'core/character/nurture', 'stashView', (goc) => function (e, id) {
      const v = goc.apply(this, arguments);
      try {
        const st = e?.run?.npc?.[id]?.stash;
        if (v?.counts?.stash && Array.isArray(st)) v.counts = { ...v.counts, stash: [st.filter(laDoCho).length, v.counts.stash[1]] };
      } catch (err) { /* giữ số của game */ }
      return v;
    });
  }

  (window.tuTienMods ??= []).push({ id: MOD, boot });
})();
