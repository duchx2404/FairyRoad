// Cầu Tự Mọi Đạo Lữ: sự kiện Song tu của game (ev.song_tu) chỉ khai 3 biến c1–c3 = 3 đạo lữ đầu (xếp theo ai thành đạo lữ
// trước) đang ở cùng chỗ, nên đạo lữ thứ 4 trở đi không có nút "Cầu tự cùng …". Mod thêm c4…c12 cùng cách khai, chèn nút
// ngay sau "Cầu tự cùng {c3}". Dựng từ bản gốc của game (mod.original), nút chép y hệt nút c3 nên điều kiện, lời, hiệu ứng
// cầu tự đều là của game. Người không có thì nút không hiện (hien_khi co_bien như nút gốc).
(() => {
  const MOD = 'cau_tu_moi_dao_lu';
  const EV = 'ev.song_tu';
  const TOI_DA = 12; // số đạo lữ cầu tự được ở một chỗ

  function boot(tt, mod) {
    const goc = mod.original(EV);
    const ds = goc?.choices;
    const i3 = Array.isArray(ds) ? ds.findIndex((c) => typeof c?.text === 'string' && c.text.includes('{c3}')) : -1;
    if (i3 < 0 || !goc.vars?.c3) { mod.log('Bản game không có nút cầu tự c3 trong ev.song_tu: mod không đổi gì'); return; }
    const mau = JSON.stringify(ds[i3]);
    const vars = {};
    const them = [];
    for (let k = 4; k <= TOI_DA; k++) {
      vars[`c${k}`] = { ...goc.vars.c3, thu: k - 1 };
      them.push(JSON.parse(mau.replaceAll('{c3}', `{c${k}}`).replaceAll('"c3"', `"c${k}"`)));
    }
    mod.patchContent({ [EV]: { vars, choices: [...ds.slice(0, i3 + 1), ...them, ...ds.slice(i3 + 1)] } });
  }

  (window.tuTienMods ??= []).push({ id: MOD, boot });
})();
