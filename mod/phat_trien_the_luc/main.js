// Phát triển thế lực — lập tông, lập thành.
// Lập ngay tại chỗ đứng (đất trống, động phủ của mình hoặc phế tích tông cũ), không cần mở động phủ trước;
// nơi lập đổi theo tên người chơi đặt. Trúc Cơ khai sơn lập tông được, Luyện Khí lập thôn được.
// Tông môn: tông của game (Tông vụ, Tàng Kinh Các, Bảo khố... gốc), nâng tầng môn phái → tông môn → đại tông môn
//   theo luật game. Mod xếp sẵn người thật vào các chức cần để mở đủ điện, gán hệ theo linh căn tổ sư.
// Thành: thôn = một Nhà của game đặt tại đó; bậc đi theo hạng nhà: hào tộc = Thôn, tiểu gia tộc = Trấn,
//   gia tộc / thế gia = Thành, hoàng tộc = Vương Thành (là kinh đô). Game coi đây là thôn trấn thật: vào phủ, Gia vụ
//   gốc; mọi đặc trưng phố thị của bậc đó (phường thị, lò rèn, trạm dịch...) nên đủ tiện ích như thôn trấn gốc.
// Vương Thành: thêm bậc thế gia → hoàng tộc riêng cho nhà này, có Hoàng cung; chức danh hoàng tộc gốc của game.
(() => {
const ID = 'phat_trien_the_luc', VERSION = '1.4.9';
// Bậc Vương Thành: game không có luật thế gia → hoàng tộc, đặt theo khuôn các bậc của game.
const VT_RULE = { to: 'hoang_toc', min: { power: 80, prestige: 70, defense: 60 }, hold: 3 };
const VT_CANH = 5, VT_CANH_TEN = 'Hóa Thần';
const TONG_CANH = 2, TONG_CANH_TEN = 'Trúc Cơ';   // khai sơn lập tông
const THON_CANH = 1, THON_CANH_TEN = 'Luyện Khí'; // lập thôn
const BAC_TONG = [['mon_phai', 'Môn phái'], ['tong_mon', 'Tông môn'], ['dai_tong_mon', 'Đại tông môn']];
const BAC_THANH = [['Thôn', ['hao_toc']], ['Trấn', ['tieu_gia_toc']], ['Thành', ['gia_toc', 'the_gia']], ['Vương Thành', ['hoang_toc']]];
const KIND_BAC = { hao_toc: 'thon', tieu_gia_toc: 'tran', gia_toc: 'thanh', the_gia: 'thanh', hoang_toc: 'kinh_do' };
const TANG_TEN = { mon_phai: 'môn phái', tong_mon: 'tông môn', dai_tong_mon: 'đại tông môn', hao_toc: 'hào tộc', tieu_gia_toc: 'tiểu gia tộc', gia_toc: 'gia tộc', the_gia: 'thế gia', hoang_toc: 'hoàng tộc' };
const HE_OK = ['kim', 'moc', 'thuy', 'hoa', 'tho'];
// Địa danh không lập đè lên được.
const DD_CHAN = { thon: 'thôn', tran: 'trấn', thanh: 'thành', kinh_do: 'kinh đô', tong_mon: 'sơn môn', gia_toc: 'phủ đệ' };
const thanhTen = (tier) => (BAC_THANH.find(([, ts]) => ts.includes(tier)) || ['Thôn'])[0];

const headOf = (run, kind) => {
  for (const [key, st] of Object.entries(run?.admin || {}))
    if (st?.kind === kind && st.role === 'head' && run.factionLive?.[key]?.fallen === undefined) return key;
  return null;
};
const tierOf = (run, key) => run?.factionLive?.[key]?.tier || run?.factionOverlay?.[key]?.tier;
// Thành của người chơi: Nhà người chơi đứng đầu, lập bằng mod (modData.thon) hoặc đặt trong động phủ của mình
// (thôn khai từ động phủ của mod Tiên Duyên).
const myTown = (run) => {
  const key = headOf(run, 'clan');
  if (!key) return null;
  const slot = run.factionOverlay?.[key]?.slot;
  if (!slot) return null;
  if (run.modData?.[ID]?.thon?.[key] !== slot && run.noiChon?.[slot]?.chuNhan !== 'nguoi_choi') return null;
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
const datTenNoi = (run, slot, ten) => { const n = run.noiChon || (run.noiChon = {}); n[slot] = { ...(n[slot] || {}), tenMoi: ten }; };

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
const wrapGame = (mod, name, make) => {
  const e = globalThis.__tuTienPatch?.[mod]; const i = e ? e[0].split(',').indexOf(name) : -1;
  if (i < 0) return false;
  const goc = e[1]()[i]; e[2][i](make(goc)); return true;
};
// Lấy hàm (kể cả hàm riêng) của một module game.
const hamGame = (mod, name) => { const e = globalThis.__tuTienPatch?.[mod]; const i = e ? e[0].split(',').indexOf(name) : -1; return i < 0 ? null : e[1]()[i]; };
// Gọi hàm game với cảnh giới nhân vật tạm nâng (để bỏ điều kiện cảnh giới của game, giữ các điều kiện khác).
const voiCanh = (e, c, fn) => { const nv = e.run.nhanVat, c0 = nv.canhGioi; nv.canhGioi = Math.max(c0, c); try { return fn(); } finally { nv.canhGioi = c0; } };

// Chỗ đứng có lập được không (chung cho tông và thôn).
const choBlock = (env) => {
  const r = env?.run;
  if (!r || r.ketThuc) return 'Chưa vào kiếp';
  if (r.tran) return 'Đang giao chiến';
  const s = r.viTri, w = env.world;
  let sl, info;
  try { sl = w.slot(s); info = w.info(s); } catch (_) { return 'Không rõ chỗ này'; }
  if (!sl || sl.an) return 'Chỗ này không lập được';
  const dd = info?.diaDanh;
  if (dd && DD_CHAN[dd.loai]) return 'Đây là ' + DD_CHAN[dd.loai] + ' ' + (dd.ten || '') + ', không lập đè lên được';
  if (Object.entries(r.factionOverlay || {}).some(([k, o]) => o?.slot === s && r.factionLive?.[k]?.fallen === undefined)) return 'Nơi này đã có thế lực';
  const nc = r.noiChon?.[s];
  if (nc?.chuNhan && nc.chuNhan !== 'nguoi_choi') return 'Nơi này đã có chủ';
  return null;
};

// ---- Lập thôn: lập Nhà của game tại chỗ đứng, giá như mua phủ đệ ở một thôn ----
const thonGia = (e, goc) => {
  const w = e.world; const s = w.slots.find((x) => w.info(x.id)?.diaDanh?.loai === 'thon');
  return s ? goc.call(null, e, s.id) : undefined;
};
const LOOSE_THON = (slot) => [
  ['core/admin/manor', 'manorCost', (goc) => function (e, s) { return s === slot ? thonGia(e, goc) : goc.apply(this, arguments); }],
  ['core/world/faction_new', 'townHasRoom', (goc) => function (e, s) { return s === slot ? true : goc.apply(this, arguments); }],
  ['core/admin/manor', 'manorBlock', (goc) => function (e, s, ...rest) {
    if ((s ?? e.run.viTri) !== slot) return goc.call(this, e, s, ...rest);
    if ((e.run.nhanVat?.canhGioi ?? 0) < THON_CANH) return 'Cần ' + THON_CANH_TEN;
    return voiCanh(e, 4, () => goc.call(this, e, s, ...rest));
  }],
];
const lapThonBlock = (env) => {
  const why = choBlock(env);
  if (why) return why;
  const M = T.core['admin/manor'];
  if (typeof M?.manorBlock !== 'function' || typeof M.foundPlayerClan !== 'function') return 'Bản game này chưa có lập nhà';
  const s = env.run.viTri;
  return smSwap(LOOSE_THON(s), () => M.manorBlock(env, s)) || null;
};
const thonPhi = (env) => { try { return smSwap(LOOSE_THON(env.run.viTri), () => T.core['admin/manor'].manorCost(env, env.run.viTri)); } catch (_) { return undefined; } };

// ---- Khai sơn: đường lập tông của game, ngay tại chỗ đứng ----
const tongRoute = (env) => {
  const r = env.run, nc = r.noiChon?.[r.viTri];
  if (nc?.chuNhan === 'nguoi_choi' && nc.dongPhu) return 'cave';
  try { if (T.core['admin/found'].ruinAt?.(env, r.viTri)) return 'ruin'; } catch (_) {}
  return 'wild';
};
const LOOSE_TONG = (slot) => [
  ['core/admin/found', 'isMountain', (goc) => function (e, s) { return s === slot ? true : goc.apply(this, arguments); }],
  ['core/admin/found', 'isOpenGround', (goc) => function (e, s) { return s === slot ? true : goc.apply(this, arguments); }],
  ['core/world/noi', 'isWild', (goc) => function (e, s) { return s === slot ? true : goc.apply(this, arguments); }],
  ['core/world/noi', 'basePlaceKind', (goc) => function (e, s) { return s === slot ? undefined : goc.apply(this, arguments); }],
  ['core/world/faction_new', 'nearestSectGap', () => () => undefined],
];
const lapTongBlock = (env) => {
  const why = choBlock(env);
  if (why) return why;
  const F = T.core['admin/found'];
  if (typeof F?.foundBlock !== 'function' || typeof F.foundPlayerSect !== 'function') return 'Bản game này chưa có lập tông';
  try { return smSwap(LOOSE_TONG(env.run.viTri), () => F.foundBlock(env, tongRoute(env))) || null; } catch (e) { return String(e?.message || e); }
};
const schoolsOf = (env) => {
  try {
    const ds = T.core['admin/found'].foundSchools(env) || [];
    return ds.map((x) => { const id = typeof x === 'string' ? x : x?.id; const sc = T.content?.schools?.get?.('school.' + id) || T.content?.schools?.get?.(id); return id && { id, ten: sc?.ten || id }; }).filter(Boolean);
  } catch (_) { return []; }
};
// Đặc trưng phố thị cho thành của người chơi: mọi đặc trưng game cho loại nơi đó; Vương Thành (kinh đô) có cả
// đặc trưng của thành lẫn của kinh đô.
const dacTrungCho = (content, kind) => {
  const loai = kind === 'kinh_do' ? ['thanh', 'kinh_do'] : [kind];
  const out = [];
  for (const y of content?.dacTrung?.values?.() || []) {
    if ((y.noi || []).some((k) => loai.includes(k)) || (kind === 'kinh_do' && y.kinh_do)) out.push(String(y.id).replace(/^dac_trung\./, ''));
  }
  return out;
};

// ---- Vương Thành: Đại hội đấu giá định kỳ, Chợ linh thú ----
const DAU_GIA = 'world.dai_hoi_dau_gia';
const EV_CHO = 'ev.' + ID + '_cho_linh_thu';
// Ngẫu nhiên theo chuỗi (hàng chợ mỗi năm cố định theo kiếp): FNV-1a + trộn fmix32 + mulberry32.
const rngOf = (s) => {
  let h = 2166136261 >>> 0;
  for (const ch of String(s)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; }
  h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); h ^= h >>> 16;
  let a = h >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
};
const chonN = (ds, n, rnd) => { const a = [...ds], out = []; while (a.length && out.length < n) out.push(a.splice(Math.floor(rnd() * a.length), 1)[0]); return out; };
const GIA_LT_CANH = [150, 600, 2500, 8000, 25000, 80000, 200000];
const giaMua = (env, id) => { try { return T.core['world/phong_tho'].giaMuaLo(env, id, 1); } catch (_) { return env.content.items.get(id)?.gia; } };
const giaLinhThu = (env, tpl) => {
  const trung = [...env.content.items.values()].find((i) => i.loai === 'trung_thu' && i.khuon === tpl.id);
  const theoTrung = trung ? (giaMua(env, trung.id) || 0) * 5 : 0;
  return Math.max(theoTrung, GIA_LT_CANH[Math.min(GIA_LT_CANH.length - 1, Math.max(0, tpl.canh_gioi ?? 0))]);
};
// Hàng chợ năm nay: 8 trứng ngự thú (tới Thiên phẩm), 3 linh thú non hợp cảnh giới người chơi.
const hangCho = (env) => {
  const r = env.run, rnd = rngOf(r.seed + '|' + ID + '|cho|' + Math.floor(r.nam));
  const trung = [...env.content.items.values()].filter((i) => i.loai === 'trung_thu' && (i.pham_cap ?? 1) <= 6 && !(i.tag || []).includes('chi_khai_bao')).sort((a, b) => String(a.id).localeCompare(String(b.id)));
  const cg = r.nhanVat?.canhGioi ?? 0;
  const thu = [...env.content.enemies.values()].filter((e) => [].concat(e.ngu_linh?.loai ?? []).includes('linh_thu') && (e.canh_gioi ?? 0) <= Math.max(1, cg)).sort((a, b) => String(a.id).localeCompare(String(b.id)));
  return { trung: chonN(trung, 8, rnd).sort((a, b) => (a.pham_cap ?? 0) - (b.pham_cap ?? 0)), thu: chonN(thu, 3, rnd) };
};

// ---- Hoàng thất (1.4.0): lập trữ, tranh trữ, thoái vị, cung biến, kế vị, lập vương phủ ----
// Người chơi sinh trong cung (run.royalBirth = { faction, seat, year }) giữ một ghế để trống của game (resumeYear rất xa);
// game chỉ xét NPC khi lập trữ / kế vị nên mod lo phần người chơi.
const EV_TRIEU = 'ev.' + ID + '_trieu_dinh', EV_TRANH = 'ev.' + ID + '_tranh_tru', EV_CUNG = 'ev.' + ID + '_cung_bien', EV_VPHU = 'ev.' + ID + '_lap_vuong_phu';
const LAP_TRU_NAM = 10, DANG_LE = 1000, BE_CANH = 3000;
const hoangTocTa = (run) => { const rb = run?.royalBirth; return rb?.faction && run.factionLive?.[rb.faction]?.fallen === undefined ? rb : null; };
const laThaiTu = (run) => String(hoangTocTa(run)?.seat || '').startsWith('vice_leader');
const FAc = () => T.core['world/faction'];
const RYc = () => T.core['world/royal'];
// Thành viên hoàng tộc (game: members): { seat, rank, npcId? | virtual: { name, realm, stage } }. Phần lớn là người ảo.
let loiThanhVien = '';
const thanhVien = (env, f) => {
  try { return RYc().members(env, f, env.run.nam) || []; }
  catch (e) { const s = String(e?.message || e); if (s !== loiThanhVien) { loiThanhVien = s; console.warn('[phat_trien_the_luc] liệt kê hoàng tộc lỗi:', e); } }
  try { return hamGame('core/world/royal', 'members')?.(env, f, env.run.nam) || []; } catch (_) { return []; }
};
// Hoàng đế khi danh sách trên không ra: ghế leader.0 có NPC sống, rồi tới danh sách màn Hoàng thành của game.
const vuaDuPhong = (env, f) => {
  const r = env.run, id = r.factionSeats?.[f]?.['leader.0'];
  if (typeof id === 'string' && r.npc?.[id]?.song) return { seat: 'leader.0', rank: 'leader', npcId: id };
  try {
    const m = (hamGame('core/encounter/manor', 'membersOf')?.(env, f) || []).find((x) => x.rank === 'leader' && !x.self);
    if (m?.npcId) return { seat: m.seat, rank: 'leader', npcId: m.npcId };
    if (m) return { seat: m.seat, rank: 'leader', virtual: { name: m.name, realm: m.realm, stage: 0, gender: m.gender } };
  } catch (e) { console.warn('[phat_trien_the_luc] tìm Hoàng đế lỗi:', e); }
  return null;
};
const ghe = (env, f, rank) => thanhVien(env, f).filter((x) => x.rank === rank);
const tenTv = (env, x) => (x?.npcId ? env.run.npc[x.npcId]?.ten : x?.virtual?.name) || '';
const canhTv = (env, x) => { const n = x?.npcId ? env.run.npc[x.npcId] : null; return n ? { cg: n.canhGioi ?? 0, tcg: n.tieuCanhGioi ?? 0 } : { cg: x?.virtual?.realm ?? 0, tcg: x?.virtual?.stage ?? 0 }; };
const diemCanh = (n) => (n?.canhGioi ?? n?.cg ?? 0) * 10 + (n?.tieuCanhGioi ?? n?.tcg ?? 0) * 2;
// NPC thật của một thành viên (người ảo thì game tạo NPC): chỉ gọi trong hiệu ứng / lệnh (đổi save).
const thatTv = (env, f, x) => { if (!x) return null; if (x.npcId) return env.run.npc[x.npcId]?.song ? x.npcId : null; try { const id = RYc().real(env, f, x); return id && env.run.npc[id]?.song ? id : null; } catch (_) { return null; } };
const vuaTv = (env, f) => ghe(env, f, 'leader')[0] || vuaDuPhong(env, f);
const vuaId = (env, f) => thatTv(env, f, vuaTv(env, f));            // đổi save: chỉ trong hiệu ứng
const vuaHc = (env, f) => { const x = vuaTv(env, f); return x?.npcId ? Number(env.run.npc[x.npcId]?.haoCam) || 0 : 0; };
// Hoàng tử đang có ghế (Thái tử được cộng 5 vì đang ở ngôi).
const hoangTuNpc = (env, f) => [...ghe(env, f, 'vice_leader'), ...ghe(env, f, 'core_disciple')]
  .map((x) => ({ x, ten: tenTv(env, x), diem: diemCanh(canhTv(env, x)) + (x.rank === 'vice_leader' ? 5 : 0) }));
// Điểm của người chơi: cảnh giới + hảo cảm của Hoàng đế / 5 + công trạng.
const diemTa = (env, f, d) => diemCanh(env.run.nhanVat) + Math.floor(vuaHc(env, f) / 5) + (d?.congTrang?.[f] || 0);
const baoTa = (env, s) => { try { T.core['kernel/context'].baoNguoiChoi(env, s); } catch (_) {} };
const phongThaiTu = (env, f) => {
  const r = env.run, FA = FAc(), rb = r.royalBirth, vt = 'vice_leader.0', cu = rb.seat;
  if (cu === vt) return;
  const xt = ghe(env, f, 'vice_leader')[0], ten = tenTv(env, xt), cuThaiTu = thatTv(env, f, xt);
  if (cuThaiTu) FA.seatNpc(env, f, cu, cuThaiTu); else FA.setSeat(env, f, cu, { resumeYear: r.nam + 3 });
  FA.setSeat(env, f, vt, { resumeYear: r.nam + 10000 });
  r.royalBirth = { ...rb, seat: vt };
  return ten;
};
// Lên ngôi: ghế Hoàng đế = người chơi, tạo quyền quản lý nhà gốc (bảng quản lý của game) cho hoàng tộc.
const lenNgoi = (env, f, how) => {
  const r = env.run, FA = FAc(), v = vuaId(env, f), rb = r.royalBirth;
  // 1.4.5: ghi năm lên ngôi và ghế cũ để bổng trước khi lên ngôi tính mức cũ, sau đó tính ngự bổng Hoàng đế
  const md = r.modData || (r.modData = {}), dm = md[ID] || {};
  md[ID] = { ...dm, lenNgoi: { ...(dm.lenNgoi || {}), [f]: { nam: r.nam, seat: rb?.seat || '' } } };
  if (v) { const n = r.npc[v]; delete n.seat; delete n.factionRank; if (how === 'cung_bien') { n.formerCourt = f; delete n.theLuc; } }
  if (rb?.seat && rb.seat !== 'leader.0') FA.setSeat(env, f, rb.seat, { resumeYear: r.nam + 2 });
  FA.setSeat(env, f, 'leader.0', 'player');
  delete r.royalBirth;
  const live = r.factionLive?.[f]; if (live) delete live.head;
  try { T.core['admin/succession'].createAdmin(env, f, 'head', 'clan'); } catch (e) { baoTa(env, 'Chưa mở được triều chính: ' + (e?.message || e)); }
  doiTrieu(env, f, r.nam);
  return v;
};
// 1.4.8: người chơi khác họ lên ngôi thì lập triều mới theo họ mình (tên triều, năm thứ, tên hoàng tộc, quốc sử).
// Không dùng changeDynasty của game: hàm đó đuổi người trong cung và để lại "tiền triều" mưu phục ngôi.
const hoTa = (r) => String(r?.nhanVat?.ten || '').trim().split(/\s+/)[0] || '';
const canDoiTrieu = (r, f) => { const ds = r?.factionLive?.[f]?.dynasty, ho = hoTa(r); return !!(ds && ho && ds.surname !== ho); };
const doiTrieu = (env, f, nam) => {
  const r = env.run; if (!canDoiTrieu(r, f)) return null;
  const live = r.factionLive[f], cu = live.dynasty.surname, ho = hoTa(r), ov = r.factionOverlay?.[f];
  live.dynasty = { surname: ho, since: nam };
  if (ov) { r.factionOverlay[f] = { ...ov, name: 'Hoàng tộc ' + ho, surname: ho }; try { T.core['world/faction_state'].invalidateOverlayIndex(r); } catch (_) {} }
  try { T.core['world/faction_annals'].noteFactionAnnal(r, f, 'dynasty', cu + '>' + ho, nam); } catch (_) {}
  return cu;
};
// Nhà hoàng tộc người chơi đang làm Hoàng đế (lên ngôi trong cung; không tính Vương Thành tự lập của mod).
const vuaTa = (run) => {
  const tw = myTown(run);
  for (const [k, st] of Object.entries(run?.admin || {})) {
    if (st?.kind !== 'clan' || st.role !== 'head' || tw?.key === k) continue;
    const live = run.factionLive?.[k];
    if (live?.tier === 'hoang_toc' && live.fallen === undefined) return k;
  }
  return null;
};
// Vương phủ người chơi còn đứng đầu (chưa gộp vào hoàng cung).
const vuongPhuTa = (run, vua) => Object.entries(run?.factionOverlay || {}).filter(([k, ov]) => ov?.vuongPhu && k !== vua
  && run.admin?.[k]?.role === 'head' && run.factionLive?.[k]?.fallen === undefined).map(([k]) => k);
// Game chỉ quản một nhà: Gia vụ, "Lên điện nghị sự" mở nhà đầu tiên trong run.admin (clanAdmin). Đưa hoàng tộc lên đầu.
const hoangTocDauTien = (run, vua) => Object.entries(run?.admin || {}).find(([, st]) => st?.kind === 'clan')?.[0] === vua;
const datHoangTocDau = (r, vua) => {
  const a = r.admin; if (!a?.[vua] || hoangTocDauTien(r, vua)) return;
  r.admin = { [vua]: a[vua], ...Object.fromEntries(Object.entries(a).filter(([k]) => k !== vua)) };
};
// ---- Gộp vương phủ vào hoàng cung khi lên ngôi (1.4.5) ----
// Kho phủ về quốc khố, sản nghiệp về triều đình (tới trần sản nghiệp của hoàng tộc, còn lại bỏ), thôi quản phủ (dropAdmin
// của game), phủ đóng như game đóng chi nhánh (fallen) nên biến khỏi danh sách Phủ đệ; người giữ ghế trong phủ ra khỏi phủ.
const gopVuongPhu = (env) => {
  const r = env.run, vua = vuaTa(r); if (!vua) return null;
  const ra = r.admin[vua], of = hamGame('core/world/holdings', 'holdingsOf'), set = hamGame('core/world/holdings', 'setHoldingOwner');
  const cap = hamGame('core/world/holdings', 'holdingCap'), drop = hamGame('core/admin/succession', 'dropAdmin');
  const thaHet = hamGame('core/world/holdings', 'releaseAll');
  const kq = { ten: [], lt: 0, sn: 0, bo: 0 };
  for (const k of vuongPhuTa(r, vua)) {
    const st = r.admin[k];
    kq.ten.push(nameOf(env, k));
    const lt = Math.max(0, Math.floor(Number(st?.treasury) || 0));
    if (st) st.treasury = 0;
    ra.treasury = (Number(ra.treasury) || 0) + lt;
    kq.lt += lt;
    for (const slot of [...(of?.(env, k) || [])]) {
      const tran = cap ? cap(env, vua) : Infinity;
      if ((of(env, vua) || []).length < tran && set?.(env, slot, vua, 'player')) kq.sn++; else kq.bo++;
    }
    if (drop) drop(env, k); else delete r.admin[k];
    try { thaHet?.(env, k); } catch (_) {}
    for (const id of Object.values(r.factionSeats?.[k] || {})) {
      const n = typeof id === 'string' ? r.npc?.[id] : null;
      if (n && n.theLuc === k) { delete n.seat; delete n.factionRank; delete n.theLuc; }
    }
    if (r.factionLive?.[k]) r.factionLive[k].fallen = r.nam;
  }
  datHoangTocDau(r, vua);
  try { hamGame('core/world/faction_state', 'invalidateOverlayIndex')(r); } catch (_) {}
  return kq;
};
// ---- Người nhà ra ở riêng (1.4.6): sự kiện "Xin ra ở riêng" của game (phan_gia) lập nhà mới kiểu "split", game coi như tách
// nhà bất hòa nên đặt nhà mới làm kẻ thù của nhà người chơi; nhà mới yếu, không chủ, về sau thần phục nhà mạnh ở thành đó.
// Ở đây nhà mới thành chư hầu của nhà người chơi (Hoàng tộc khi người chơi là Hoàng đế): addVassal của game, gỡ quan hệ
// thù với nhà cũ và quan hệ chư hầu với chủ khác.
const LONG_TRUNG_NGUOI_NHA = 70; // game cho chư hầu mới 60; người nhà trung hơn
const laNhaTa = (r, key) => r?.admin?.[key]?.role === 'head' || !!r?.factionOverlay?.[key]?.vuongPhu || r?.factionOverlay?.[key]?.founder === 'player';
const chuHauLord = (r, from) => vuaTa(r) || (r?.admin?.[from]?.role === 'head' ? from : null);
const nhanChuHau = (env, g, from) => {
  const r = env.run, lord = chuHauLord(r, from), st = lord ? r.admin?.[lord] : null;
  const setRel = hamGame('core/world/faction_rel', 'setRel'), lordOf = hamGame('core/world/faction_rel', 'lordOf');
  const add = hamGame('core/admin/vassal', 'addVassal');
  if (!lord || lord === g || !st || !setRel || !add) return null;
  const cu = lordOf?.(r, g);
  if (cu && cu !== lord) setRel(r, g, cu, undefined, { note: true });
  if (from && from !== lord) setRel(r, g, from, undefined, { note: true });
  add(env, lord, st, g, LONG_TRUNG_NGUOI_NHA, 1);
  return lord;
};
// Nhà người nhà đã tách từ trước bản 1.4.6 (còn là thù / chư hầu nhà khác), chưa xét lần nào
const nhaTachCanNhan = (r) => {
  const xet = r?.modData?.[ID]?.chuHau || {};
  let lordOf; try { lordOf = hamGame('core/world/faction_rel', 'lordOf'); } catch (_) { return []; }
  return Object.entries(r?.factionOverlay || {}).filter(([k, ov]) => ov?.origin === 'split' && ov.from && !xet[k]
    && r.factionLive?.[k]?.fallen === undefined && laNhaTa(r, ov.from) && chuHauLord(r, ov.from)
    && lordOf?.(r, k) !== chuHauLord(r, ov.from)).map(([k]) => k);
};
const ghiDaXetChuHau = (r, k) => {
  const md = r.modData || (r.modData = {}), dm = md[ID] || {};
  md[ID] = { ...dm, chuHau: { ...(dm.chuHau || {}), [k]: r.nam } };
};
const giaiNgoi = (env, f) => {
  const r = env.run, rb = r.royalBirth;
  if (rb?.seat) FAc().setSeat(env, f, rb.seat, { resumeYear: r.nam + 2 });
  delete r.royalBirth;
};
// ---- Vương phủ (1.4.2): game tự lập "<họ> gia trang" khi con cháu người chơi đủ đông, đặt ở thành gần động phủ hay quê
// con cả. Hoàng thân thì lập Vương phủ ở kinh đô (hoặc thành gần kinh đô nhất còn chỗ); gia trang đã lập thì đổi tên, dời về.
const tenVuongPhu = (env) => {
  const ten = String(env.run.nhanVat?.ten || '').trim(); let ho = '';
  try { ho = hamGame('core/character/person_name', 'surnameOf')(env, ten) || ''; } catch (_) {}
  const rieng = (ho && ten.startsWith(ho) ? ten.slice(ho.length).trim() : '') || ten.split(/\s+/).slice(-1)[0] || ten;
  return { ho: ho || ten.split(/\s+/)[0] || ten, ten: tenNhaVuong(rieng) };
};
// Tên nhà của vương phủ (1.4.4): "<tên> Vương" như "<họ> gia" của nhà thường; game tự ghép "Phủ {tên}" → "Phủ Hàn Vương".
// Trước 1.4.4 tên là "Vương phủ <tên>" nên game ghép thành "Phủ Vương phủ <tên>".
const tenNhaVuong = (rieng) => String(rieng || '').trim() + ' Vương';
const tenVuongCu = (name) => (typeof name === 'string' && name.startsWith('Vương phủ ') ? tenNhaVuong(name.slice('Vương phủ '.length)) : null);
const noiVuongPhu = (env, f) => {
  const home = FAc().sectInfo(env, f)?.home; if (!home) return null;
  const quoc = env.world.info(home)?.quocGia, pick = hamGame('core/world/faction_new', 'pickTown');
  try { return pick?.(env, home, quoc) ?? pick?.(env, home) ?? null; } catch (_) { return null; }
};
// Nhà người chơi đứng đầu do game tự lập từ con cháu, chưa thành vương phủ.
const giaTrangTa = (run) => Object.entries(run?.factionOverlay || {}).find(([k, ov]) => ov?.kind === 'clan' && ov.founder === 'player'
  && ov.origin === 'family' && !ov.vuongPhu && run.admin?.[k]?.role === 'head')?.[0] || null;
const thanhVuongPhu = (env, key, f) => {
  const r = env.run, ov = r.factionOverlay?.[key]; if (!ov) return null;
  const { ten } = tenVuongPhu(env), cu = ov.slot, moi = noiVuongPhu(env, f) || cu;
  r.factionOverlay[key] = { ...ov, name: ten, vuongPhu: true, slot: moi };
  if (moi !== cu) for (const id of Object.values(r.factionSeats?.[key] || {})) { const n = typeof id === 'string' ? r.npc?.[id] : null; if (n && n.home === cu) n.home = moi; }
  try { hamGame('core/world/faction_state', 'invalidateOverlayIndex')(r); } catch (_) {}
  return { ten, noi: env.world.info(moi)?.ten || moi, doi: moi !== cu };
};

(window.tuTienMods = window.tuTienMods || []).push({
  id: ID, name: 'Phát triển thế lực', version: VERSION, apiVersion: 1,
  boot(t, api) {
    T = t;
    const O = ID + '_o_thanh';
    api.addContent({ '/content/encounters/phat_trien_the_luc.yaml': [
      { id: 'ev.' + ID + '_hoang_cung', kind: 'su_kien', tien_ich: true, mo_thang: true, nhom: 'su_vu', ten: 'Hoàng cung',
        tags: { noi: ['kinh_do'] }, requires: { dung_dau: 'gia', any: [{ [O]: 'vuong' }, { [ID + '_vua_o_day']: true }] },
        text: 'Qua ba lớp cửa son là chính điện {dia_danh}. Cấm vệ đứng dọc hành lang, tấu chương các phủ chất thành chồng trên án.',
        choices: [{ text: 'Lên điện nghị sự', effects: [{ mo_quan_ly: 'gia' }] }, { text: 'Lui ra', effects: [] }] },
      { id: 'ev.' + ID + '_noi_vu', kind: 'su_kien', tien_ich: true, nhom: 'su_vu', ten: 'Nội vụ phủ',
        tags: { noi: ['kinh_do'] }, requires: { [ID + '_hoang_than']: true },
        text: 'Quan nội vụ lật sổ bổng của hoàng tộc, dò tên ngươi bằng đầu bút lông rồi gọi người mở kho.',
        choices: [{ text: 'Nhận bổng bù các tháng đã lĩnh', requires: { [ID + '_co_bu']: true }, effects: [{ [ID + '_bu_bong']: true }, { repeat_choices: true }] },
          { text: 'Lĩnh bổng hoàng thất', requires: { [ID + '_co_bong']: true }, effects: [{ [ID + '_linh_bong']: true }, { repeat_choices: true }] },
          { text: 'Lui ra', effects: [] }] },
      { id: EV_TRIEU, kind: 'su_kien', tien_ich: true, nhom: 'su_vu', ten: 'Triều đình',
        tags: { noi: ['kinh_do'] }, requires: { [ID + '_hoang_than']: true },
        text: 'Ngoài điện, quan lại xếp hàng chờ dâng tấu. Thái giám đầu cung đứng ở bậc thềm, liếc ngươi một cái rồi cúi đầu.',
        choices: [
          { text: 'Dâng lễ lên Hoàng đế (' + DANG_LE + ' linh thạch)', requires: { [ID + '_du_lt']: DANG_LE }, effects: [{ [ID + '_dang_le']: DANG_LE }, { repeat_choices: true }] },
          { text: 'Xin Hoàng đế lập trữ', requires: { [ID + '_lap_tru']: true }, effects: [{ [ID + '_lap_tru']: true }] },
          { text: 'Thỉnh Hoàng đế nhường ngôi', requires: { [ID + '_thoai_vi']: true }, effects: [{ [ID + '_thoai_vi']: true }] },
          { text: 'Phát động cung biến', requires: { [ID + '_cung_bien']: true },
            xac_nhan: { tieu_de: 'Cung biến', noi_dung: 'Đánh vào điện giành ngôi. Thắng thì lên ngôi Hoàng đế, danh vọng trong nước giảm mạnh. Thua thì bị phế làm thứ dân, mất thân phận hoàng thất.', dong_y: 'Phát động' },
            effects: [{ [ID + '_mo']: 'cung_bien' }] },
          { text: 'Lui ra', effects: [] }] },
      { id: EV_TRANH, nhan_mach: ['ban'], kind: 'chien_dau', weight: 0, ten: 'Tranh trữ',
        text: 'Kỳ lập trữ, Hoàng đế còn phân vân giữa ngươi và {doi_tuong}. Triều thần chia hai phe, mỗi phe dâng một xấp tấu.',
        choices: [
          { text: 'Xin luận võ với {doi_tuong} trước điện', effects: [{ npc_gap: '{doi_tuong}' }, { combat: '{doi_tuong}', co_luat: true, xu_tri: false },
            { [ID + '_phong']: true, if: 'won' }, { log: '{doi_tuong} ngã khỏi đài. Hoàng đế gật đầu, hạ chiếu lập ngươi làm Thái tử.', if: 'won' },
            { log: 'Ngươi thua trận luận võ. Hoàng đế phẩy tay cho lui, kỳ lập trữ khép lại.', if: 'lost' }] },
          { text: 'Kết bè cánh trong triều (' + BE_CANH + ' linh thạch)', requires: { [ID + '_du_lt']: BE_CANH }, effects: [{ [ID + '_be_canh']: BE_CANH }] },
          { text: 'Nhường {doi_tuong}', effects: [{ log: 'Ngươi lui một bước. Kỳ lập trữ này Hoàng đế không chọn ngươi.' }] }] },
      { id: EV_CUNG, nhan_mach: ['ban'], kind: 'chien_dau', weight: 0, ten: 'Cung biến',
        text: 'Canh tư, cửa cung bị phá. Người của ngươi chiếm được hành lang ngoài, nhưng {doi_tuong} đã đứng chắn trước chính điện.',
        choices: [
          { text: 'Đánh vào chính điện', effects: [{ npc_gap: '{doi_tuong}' }, { combat: '{doi_tuong}', co_luat: true, xu_tri: false },
            { [ID + '_len_ngoi']: 'cung_bien', if: 'won' }, { danh_vong: { nuoc: -20 }, if: 'won' },
            { [ID + '_mat_ngoi']: true, if: 'lost' }] },
          { text: 'Rút lui trước khi trời sáng', effects: [{ log: 'Ngươi cho người rút khỏi cung. Chuyện đêm nay không ai dám nhắc tới.' }] }] },
      { id: EV_VPHU, kind: 'su_kien', tien_ich: true, nhom: 'khac', ten: 'Lập vương phủ',
        tags: { noi: ['thon', 'tran', 'thanh', 'kinh_do'] }, requires: { [ID + '_hoang_toc_ta']: true, mua_phu_duoc: true },
        text: 'Một tòa phủ cũ ở {dia_danh} đang để trống. Ra ở riêng thì có phủ đệ, người hầu, sản nghiệp của mình; thân phận và quyền kế vị trong cung vẫn giữ.',
        choices: [{ text: 'Lập vương phủ', effects: [{ [ID + '_vuong_phu']: true }] }, { text: 'Thôi', effects: [] }] },
      // Hàng bày đổi theo năm: main.js dựng lại lựa chọn (ready → capNhatCho).
      { id: EV_CHO, kind: 'su_kien', tien_ich: true, nhom: 'mua_ban', ten: 'Chợ linh thú',
        tags: { noi: ['kinh_do'] }, requires: { [O]: 'vuong' },
        text: 'Dãy sạp sau phố chính {dia_danh}. Trứng thú ủ trong thúng trấu ấm, linh thú non buộc dây bạc dưới mái hiên. Hàng mỗi năm mỗi khác.',
        choices: [{ text: 'Rời chợ', effects: [] }] },
    ] });
    api.addCondition(O, (v, env) => {
      const r = env.run, tw = myTown(r), at = !!tw && r.viTri === tw.slot;
      if (v === false) return !at;
      if (!at) return false;
      if (v === 'vuong') return tw.tier === 'hoang_toc';
      if (v === 'chua_vuong') return tw.tier !== 'hoang_toc';
      return true;
    }, { describe: (v) => v === false ? 'không phải thành của ngươi' : v === 'vuong' ? 'cần ở Vương Thành của ngươi' : 'cần ở thành của ngươi' });

    api.addAction('lap_thon', (env, arg, ctx) => {
      const r = env.run;
      if (env.readOnly) return;
      const why = lapThonBlock(env);
      if (why) fail(why);
      const ten = cutName(arg?.name);
      if (!ten) fail('Chưa đặt tên thôn');
      const slot = r.viTri;
      const out = smSwap(LOOSE_THON(slot), () => T.core['admin/manor'].foundPlayerClan(env, {}));
      if (!out?.key) fail(out?.why || 'Không lập được thôn');
      datTenNoi(r, slot, ten);
      const d = ctx.data() || {};
      ctx.setData({ ...d, thon: { ...(d.thon || {}), [out.key]: slot } });
    });
    api.addAction('lap_tong', (env, arg, ctx) => {
      const r = env.run;
      if (env.readOnly) return;
      const why = lapTongBlock(env);
      if (why) fail(why);
      const ten = cutName(arg?.name);
      if (!ten) fail('Chưa đặt tên tông');
      const slot = r.viTri, F = T.core['admin/found'];
      const school = schoolsOf(env).some((s) => s.id === arg?.school) ? arg.school : undefined;
      const out = smSwap(LOOSE_TONG(slot), () => F.foundPlayerSect(env, tongRoute(env), { name: ten, ...(school ? { school } : {}) }));
      if (!out?.key) fail(out?.why || 'Không lập được tông');
      hoanTatTong(env, ctx, out.key);
    });
    // Tông của người chơi (lập ở bảng hay bằng tiện ích gốc): đổi tên nơi theo tên tông, gán hệ, xếp người thật.
    const hoanTatTong = (env, ctx, key) => {
      const r = env.run, ov = r.factionOverlay?.[key];
      const xong = () => { const d = ctx.data() || {}; ctx.setData({ ...d, tong: { ...(d.tong || {}), [key]: r.nam } }); };
      if (!ov || ov.origin !== 'player') { xong(); return; } // tông kế vị của game: để nguyên
      if (ov.slot && ov.name) datTenNoi(r, ov.slot, ov.name);
      if (!ov.he?.length) {
        const he = ((r.nhanVat?.linhCan || r.nhanVat?.spiritRoot)?.he || []).filter((h) => HE_OK.includes(h)).slice(0, 2);
        if (he.length) r.factionOverlay[key] = { ...ov, he };
      }
      try { xepNguoi(env, key); } catch (e) { api.log('xếp người', e); }
      xong();
    };
    // Tông tự lập chỉ có trưởng lão / đệ tử là người ảo: Bảo khố cần đệ tử nội môn giữ kho, Chấp sự đường / Đan phòng /
    // Chấp pháp đường cần trưởng lão. Xếp sẵn mỗi chức một người thật (tên không trùng người đang sống).
    const xepNguoi = (env, key) => {
      const FA = T.core['world/faction'], st = T.core['admin/core']?.adminOf?.(env, key);
      const term = st ? T.core['admin/policy']?.termStartOf?.(st) : undefined;
      let n = 0;
      for (const rank of ['elder', 'inner_disciple']) {
        const seats = FA.seatList(env, key);
        if (seats.some((x) => x.rank === rank && FA.seatHolder(env, key, x.seat))) continue;
        const seat = seats.find((x) => x.rank === rank && !FA.isPlayerSeat(env, key, x.seat))?.seat;
        if (!seat) continue;
        const daCo = new Set(Object.values(env.run.npc || {}).filter((x) => x?.song).map((x) => x.ten));
        let cand;
        for (let k = 0; k < 8; k++) { cand = FA.seatCandidate(env, key, seat, term ?? Math.floor(env.run.nam), n + k); if (cand && !daCo.has(cand.name)) break; }
        if (cand && FA.recruitVirtual(env, key, seat, cand)) n++;
      }
    };
    api.addAction('hoan_tat_tong', (env, _arg, ctx) => {
      if (env.readOnly) return;
      const key = headOf(env.run, 'sect');
      if (key && ctx.data()?.tong?.[key] === undefined) hoanTatTong(env, ctx, key);
    });
    api.addAction('doi_ten', (env, arg) => {
      const r = env.run;
      if (env.readOnly) return;
      const ten = cutName(arg?.name);
      if (!ten) fail('Chưa đặt tên');
      if (arg?.kind === 'sect') {
        const key = headOf(r, 'sect'), ov = key && r.factionOverlay?.[key];
        if (!ov) fail('Ngươi chưa đứng đầu tông nào');
        r.factionOverlay[key] = { ...ov, name: ten };
        if (ov.slot) datTenNoi(r, ov.slot, ten);
        return;
      }
      const tw = myTown(r);
      if (!tw) fail('Ngươi chưa có thành');
      datTenNoi(r, tw.slot, ten);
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

    // ---- Bổng lộc hoàng thất (1.3.0): hoàng tử / công chúa sinh trong cung (run.royalBirth) không có tên trong sổ bổng
    // của game (rể, dâu, nghĩa tử nhập nhà thì có). Sổ riêng: tích theo tháng, lĩnh ở Nội vụ phủ tại kinh đô của hoàng tộc.
    // Mức: bảng BONG_CANH theo cảnh giới (dưới);
    // Cộng dồn không giới hạn từ năm sinh trong cung: chưa lĩnh thì còn nguyên.
    // 1.4.5: lên ngôi rồi vẫn lĩnh (ngự bổng Hoàng đế). cu = { nam, rank }: tháng trước năm lên ngôi tính theo ghế cũ.
    const hoangThan = (env) => {
      const r = env.run, rb = r?.royalBirth;
      let key, rank, tu, cu;
      if (rb?.faction && r.factionLive?.[rb.faction]?.fallen === undefined) {
        key = rb.faction; rank = String(rb.seat || '').split('.')[0] || 'core_disciple'; tu = rb.year;
      } else {
        key = vuaTa(r); if (!key) return null;
        const ln = r.modData?.[ID]?.lenNgoi?.[key];
        rank = 'leader'; tu = ln?.nam ?? r.nam;
        if (ln) cu = { nam: ln.nam, rank: String(ln.seat || '').split('.')[0] || 'core_disciple' };
      }
      let home; try { home = T.core['world/faction'].sectInfo(env, key)?.home; } catch (_) {}
      return home ? { key, home, rank, tu, cu } : null;
    };
    // 1.3.1: bổng khách khanh của game quá thấp (vài linh thạch / năm) nên bỏ; bảng riêng theo cảnh giới người chơi
    // (linh thạch / tháng cho Hoàng tử, Công chúa; Thái tử gấp đôi).
    const BONG_CANH = [20, 30, 60, 150, 400, 1000];
    // Hệ số theo ghế: Hoàng tử / Công chúa 1, Thái tử 2, Hoàng đế 4 (ngự bổng, 1.4.5).
    const HE_SO_BONG = { vice_leader: 2, leader: 4 };
    const bongThang = (env, hb, rank = hb.rank) => {
      const cg = Math.max(0, env.run.nhanVat?.canhGioi ?? 0);
      return BONG_CANH[Math.min(BONG_CANH.length - 1, cg)] * (HE_SO_BONG[rank] || 1);
    };
    const bongCho = (env, hb, d) => {
      const r = env.run, moc = d?.bong?.[hb.key] ?? (hb.tu ?? r.nam);
      const thang = Math.max(0, Math.floor((r.nam - moc) * 12 + 1e-6));
      // Tháng chưa lĩnh từ trước khi lên ngôi: mức ghế cũ; từ năm lên ngôi: ngự bổng
      const cu = hb.cu && moc < hb.cu.nam ? Math.min(thang, Math.max(0, Math.floor((hb.cu.nam - moc) * 12 + 1e-6))) : 0;
      return { thang, lt: Math.round(cu * bongThang(env, hb, hb.cu?.rank) + (thang - cu) * bongThang(env, hb)) };
    };
    // Bù bổng (1.3.2): các tháng đã lĩnh theo mức cũ (1.3.0: bổng khách khanh ×5, Thái tử ×8, quá thấp) tính lại theo
    // bảng mới, trả phần chênh một lần. Mốc cũ = mốc lĩnh trước lần lĩnh đầu tiên ở bản mới (ghi ở bongMoc).
    const bongCuThang = (env, hb) => {
      let ky = 0; try { ky = Number(T.core['character/guest'].payAmount(env, hb.key)) || 0; } catch (_) {}
      return Math.max(1, (ky / 24) * (hb.rank === 'vice_leader' ? 8 : 5));
    };
    const bongBu = (env, hb, d) => {
      if (!hb || d?.buBong?.[hb.key] !== undefined) return { thang: 0, lt: 0 };
      const tu = hb.tu ?? env.run.nam, moc = d?.bongMoc?.[hb.key] ?? d?.bong?.[hb.key];
      if (moc === undefined) return { thang: 0, lt: 0 };
      const thang = Math.max(0, Math.round((moc - tu) * 12));
      const lt = Math.round(thang * bongThang(env, hb)) - Math.round(thang * bongCuThang(env, hb));
      return { thang, lt: Math.max(0, lt) };
    };
    api.addCondition(ID + '_co_bu', (v, env, h) => { const hb = hoangThan(env); const ok = !!hb && bongBu(env, hb, h?.data?.() ?? env.run.modData?.[ID]).lt > 0; return ok === (v !== false); }, { describe: () => 'không còn bổng bù' });
    api.addEffect(ID + '_bu_bong', (_v, env, _e, ctx) => {
      const r = env.run, hb = hoangThan(env);
      if (!hb) return;
      const d = ctx.data() || {}, b = bongBu(env, hb, d);
      if (b.lt <= 0) return;
      r.nhanVat.linhThach = (r.nhanVat.linhThach || 0) + b.lt;
      ctx.setData({ ...d, buBong: { ...(d.buBong || {}), [hb.key]: r.nam } });
      try { T.core['kernel/context'].baoNguoiChoi(env, 'Bù bổng hoàng thất ' + b.thang + ' tháng đã lĩnh theo mức cũ: +' + b.lt + ' linh thạch.'); } catch (_) {}
    });
    api.addCondition(ID + '_hoang_than', (v, env) => { const hb = hoangThan(env); return (!!hb && env.run.viTri === hb.home) === (v !== false); }, { describe: () => 'chỉ người trong hoàng tộc nơi này' });
    api.addCondition(ID + '_co_bong', (v, env, h) => { const hb = hoangThan(env); const ok = !!hb && bongCho(env, hb, h?.data?.() ?? env.run.modData?.[ID]).thang >= 1; return ok === (v !== false); }, { describe: () => 'chưa tới kỳ lĩnh bổng' });
    api.addEffect(ID + '_linh_bong', (_v, env, _e, ctx) => {
      const r = env.run, hb = hoangThan(env);
      if (!hb) return;
      const d = ctx.data() || {}, c = bongCho(env, hb, d);
      const bao = (s) => { try { T.core['kernel/context'].baoNguoiChoi(env, s); } catch (_) {} };
      if (c.thang < 1) { bao('Chưa tới kỳ lĩnh bổng.'); return; }
      const moc = d.bong?.[hb.key] ?? (hb.tu ?? r.nam);
      r.nhanVat.linhThach = (r.nhanVat.linhThach || 0) + c.lt;
      // Mốc trước lần lĩnh đầu ở bảng mới: phần trước mốc này mới được bù.
      const bongMoc = d.bongMoc?.[hb.key] !== undefined ? d.bongMoc : { ...(d.bongMoc || {}), [hb.key]: moc };
      ctx.setData({ ...d, bongMoc, bong: { ...(d.bong || {}), [hb.key]: moc + c.thang / 12 } });
      bao('Lĩnh bổng hoàng thất ' + c.thang + ' tháng: +' + c.lt + ' linh thạch.');
    });

    // ---- Hoàng thất 1.4.0 ----
    const dataOf = (env, h) => h?.data?.() ?? env.run.modData?.[ID] ?? {};
    api.addCondition(ID + '_du_lt', (v, env) => (env.run?.nhanVat?.linhThach ?? 0) >= Number(v), { describe: (v) => 'cần ' + v + ' linh thạch' });
    api.addCondition(ID + '_hoang_toc_ta', (v, env) => !!hoangTocTa(env.run) === (v !== false), { describe: () => 'chỉ hoàng thân' });
    api.addCondition(ID + '_vua_o_day', (v, env) => {
      const r = env.run; let ok = false;
      for (const [k, st] of Object.entries(r.admin || {})) if (st?.kind === 'clan' && st.role === 'head' && r.factionLive?.[k]?.tier === 'hoang_toc' && !myTown(r)) {
        try { if (FAc().sectInfo(env, k)?.home === r.viTri) ok = true; } catch (_) {}
      }
      return ok === (v !== false);
    }, { describe: () => 'chỉ Hoàng đế nơi này' });
    // 1.4.7: người chơi là Hoàng đế của hoàng tộc ở kinh đô đang đứng (kể cả Vương Thành tự lập)
    api.addCondition(ID + '_hoang_de_noi_nay', (v, env) => {
      const r = env.run; let ok = false;
      for (const [k, st] of Object.entries(r?.admin || {})) {
        if (st?.kind !== 'clan' || st.role !== 'head' || r.factionLive?.[k]?.tier !== 'hoang_toc' || r.factionLive[k].fallen !== undefined) continue;
        try { if (FAc().sectInfo(env, k)?.home === r.viTri) ok = true; } catch (_) {}
      }
      return ok === (v !== false);
    }, { describe: (v) => (v === false ? 'không phải Hoàng đế nơi này' : 'chỉ Hoàng đế nơi này') });
    // Sự kiện gốc "Hoàng tử chiêu mộ" (hoàng tử mời làm môn khách tranh Đông cung): không xảy ra khi chính ngươi là Hoàng đế
    api.patchContent({ 'ev.hoang_thanh_hoang_tu_chieu_mo': { requires: { [ID + '_hoang_de_noi_nay']: false } } });
    // 1.4.9: "Tông cử quốc sư" (tông hộ quốc trao ấn) và "Vua mời quốc sư" không xảy ra ở triều mà chính ngươi là Hoàng đế
    api.patchContent({
      'ev.ho_quoc_cu_quoc_su': { requires: { [ID + '_hoang_de_noi_nay']: false } },
      'ev.hoang_thanh_vua_moi_quoc_su': { requires: { [ID + '_hoang_de_noi_nay']: false } },
    });
    api.addCondition(ID + '_lap_tru', (v, env, h) => {
      const r = env.run, rb = hoangTocTa(r); let ok = false;
      if (rb && !laThaiTu(r) && vuaTv(env, rb.faction)) {
        const coThaiTu = ghe(env, rb.faction, 'vice_leader').length > 0, cu = dataOf(env, h).lapTru?.[rb.faction];
        ok = !coThaiTu ? (cu === undefined || r.nam - cu >= 1) : (cu === undefined || r.nam - cu >= LAP_TRU_NAM);
      }
      return ok === (v !== false);
    }, { describe: () => 'chưa tới kỳ lập trữ (' + LAP_TRU_NAM + ' năm một kỳ khi đã có Thái tử)' });
    api.addCondition(ID + '_thoai_vi', (v, env, h) => {
      const r = env.run, rb = hoangTocTa(r); let ok = false;
      if (rb && laThaiTu(r)) { const vu = vuaTv(env, rb.faction), cu = dataOf(env, h).thoaiVi?.[rb.faction]; ok = !!vu && diemCanh(r.nhanVat) > diemCanh(canhTv(env, vu)) && (cu === undefined || r.nam - cu >= LAP_TRU_NAM); }
      return ok === (v !== false);
    }, { describe: () => 'cần là Thái tử, cảnh giới cao hơn Hoàng đế, mỗi ' + LAP_TRU_NAM + ' năm thỉnh một lần' });
    api.addCondition(ID + '_cung_bien', (v, env) => { const rb = hoangTocTa(env.run); return (!!rb && !!vuaTv(env, rb.faction)) === (v !== false); }, { describe: () => 'chỉ hoàng thân khi có Hoàng đế' });
    api.addEffect(ID + '_dang_le', (v, env) => {
      const r = env.run, rb = hoangTocTa(r), vu = rb && vuaId(env, rb.faction), gia = Number(v) || DANG_LE;
      if (!vu) { baoTa(env, 'Thái giám đầu cung trả lễ về: không tìm thấy Hoàng đế, linh thạch còn nguyên.'); return; }
      if ((r.nhanVat.linhThach ?? 0) < gia) return;
      r.nhanVat.linhThach -= gia;
      const n = r.npc[vu]; n.haoCam = Math.min(100, (Number(n.haoCam) || 0) + 8);
      baoTa(env, 'Dâng lễ lên Hoàng đế ' + (n.ten || '') + ': −' + gia + ' linh thạch, hảo cảm +8 (' + n.haoCam + ').');
    });
    api.addEffect(ID + '_lap_tru', (_v, env, _e, ctx) => {
      const r = env.run, rb = hoangTocTa(r); if (!rb) return;
      const f = rb.faction, d = ctx.data() || {};
      const nv = hoangTuNpc(env, f).sort((a, b) => b.diem - a.diem), top = nv[0], ta = diemTa(env, f, d);
      ctx.setData({ ...d, lapTru: { ...(d.lapTru || {}), [f]: r.nam } });
      if (!top || ta >= top.diem + 5) { const cu = phongThaiTu(env, f); baoTa(env, 'Hoàng đế hạ chiếu lập ngươi làm Thái tử' + (cu ? '; ' + cu + ' lui về làm hoàng tử.' : '.')); return; }
      if (ta > top.diem - 5) {
        const id = thatTv(env, f, top.x), d2 = ctx.data() || {};
        if (id) { ctx.setData({ ...d2, mo: { ev: EV_TRANH, doi_tuong: id } }); baoTa(env, 'Hoàng đế còn phân vân giữa ngươi và ' + top.ten + ' (điểm ' + ta + ' / ' + top.diem + ').'); return; }
      }
      baoTa(env, 'Hoàng đế chưa chọn ngươi: điểm của ngươi ' + ta + ', ' + top.ten + ' ' + top.diem + ' (cảnh giới, hảo cảm của Hoàng đế / 5, công trạng).');
    });
    api.addEffect(ID + '_phong', (_v, env) => { const rb = hoangTocTa(env.run); if (rb) phongThaiTu(env, rb.faction); });
    api.addEffect(ID + '_be_canh', (v, env, _e, ctx) => {
      const r = env.run, rb = hoangTocTa(r), gia = Number(v) || BE_CANH; if (!rb || (r.nhanVat.linhThach ?? 0) < gia) return;
      r.nhanVat.linhThach -= gia;
      if (ctx.random() < 0.6) { phongThaiTu(env, rb.faction); baoTa(env, 'Bè cánh trong triều dâng tấu liên danh. Hoàng đế hạ chiếu lập ngươi làm Thái tử (−' + gia + ' linh thạch).'); }
      else baoTa(env, 'Tiền đã rải nhưng triều thần vẫn chia đôi. Kỳ lập trữ này không thành (−' + gia + ' linh thạch).');
    });
    api.addEffect(ID + '_thoai_vi', (_v, env, _e, ctx) => {
      const r = env.run, rb = hoangTocTa(r); if (!rb) return;
      const f = rb.faction, vu = vuaId(env, f), d = ctx.data() || {};
      ctx.setData({ ...d, thoaiVi: { ...(d.thoaiVi || {}), [f]: r.nam } });
      if (!vu) return;
      const n = r.npc[vu];
      if ((Number(n.haoCam) || 0) >= 60) { const ten = n.ten || ''; lenNgoi(env, f, 'thoai_vi'); baoTa(env, ten + ' nhường ngôi, lui làm thái thượng hoàng. Ngươi lên ngôi Hoàng đế.'); return; }
      n.haoCam = (Number(n.haoCam) || 0) - 10;
      baoTa(env, 'Hoàng đế ' + (n.ten || '') + ' không nhường ngôi (cần hảo cảm từ 60, hiện ' + n.haoCam + '). Hảo cảm −10.');
    });
    api.addEffect(ID + '_mo', (v, env, _e, ctx) => {
      const r = env.run, rb = hoangTocTa(r); if (!rb || v !== 'cung_bien') return;
      const f = rb.faction, gx = ghe(env, f, 'guardian')[0] || ghe(env, f, 'elder')[0] || ghe(env, f, 'inner_disciple')[0] || vuaTv(env, f);
      const gac = thatTv(env, f, gx);
      if (!gac) return;
      const d = ctx.data() || {}; ctx.setData({ ...d, mo: { ev: EV_CUNG, doi_tuong: gac } });
    });
    api.addEffect(ID + '_len_ngoi', (v, env) => { const rb = hoangTocTa(env.run); if (!rb) return; const vu = vuaId(env, rb.faction), ten = vu ? env.run.npc[vu]?.ten || '' : ''; lenNgoi(env, rb.faction, String(v || 'ke_vi')); baoTa(env, v === 'cung_bien' ? 'Cung biến thành. ' + (ten ? ten + ' bị phế, đuổi khỏi cung. ' : '') + 'Ngươi lên ngôi Hoàng đế.' : 'Ngươi lên ngôi Hoàng đế.'); });
    api.addEffect(ID + '_mat_ngoi', (_v, env) => { const rb = hoangTocTa(env.run); if (!rb) return; giaiNgoi(env, rb.faction); baoTa(env, 'Cung biến thất bại. Ngươi bị phế làm thứ dân, đuổi khỏi cung, mất thân phận hoàng thất.'); });
    api.addEffect(ID + '_vuong_phu', (_v, env) => {
      const r = env.run; if (!hoangTocTa(r)) return;
      const M = T.core['admin/manor'], out = M?.foundPlayerClan?.(env, {});
      if (!out?.key) { baoTa(env, 'Không lập được vương phủ: ' + (out?.why || 'không rõ lý do') + '.'); return; }
      const ov = r.factionOverlay?.[out.key], ten = String(r.nhanVat?.ten || '').trim().split(/\s+/).slice(-1)[0] || '';
      if (ov) r.factionOverlay[out.key] = { ...ov, name: tenNhaVuong(ten), vuongPhu: true };
      baoTa(env, 'Lập phủ ' + tenNhaVuong(ten) + '.');
    });
    // Lên ngôi (1.4.5): vương phủ nhập vào hoàng cung; hoàng tộc thành nhà người chơi quản (Gia vụ ở Hoàng thành)
    api.addAction('gop_vuong_phu', (env) => {
      const r = env.run; if (env.readOnly || r.active || r.tran) return 'khong_tick';
      const kq = gopVuongPhu(env);
      if (kq?.ten.length) {
        baoTa(env, 'Ngươi đã ngồi trên long ỷ: ' + kq.ten.join(', ') + ' nhập vào hoàng cung. Kho phủ ' + kq.lt + ' linh thạch về quốc khố'
          + (kq.sn ? ', ' + kq.sn + ' sản nghiệp về triều đình' : '') + (kq.bo ? ', ' + kq.bo + ' sản nghiệp vượt trần của hoàng tộc phải bỏ' : '')
          + '. Gia vụ giờ ở Hoàng thành.');
      }
      return 'khong_tick';
    });
    // Nhà người nhà đã tách trước 1.4.6 → chư hầu của nhà người chơi
    api.addAction('nhan_chu_hau', (env) => {
      const r = env.run; if (env.readOnly || r.active || r.tran) return 'khong_tick';
      for (const k of nhaTachCanNhan(r)) {
        const lord = nhanChuHau(env, k, r.factionOverlay[k].from);
        ghiDaXetChuHau(r, k);
        if (lord) baoTa(env, nameOf(env, k) + ' do người nhà ra ở riêng lập nên, nay về làm chư hầu của ' + nameOf(env, lord) + '.');
      }
      return 'khong_tick';
    });
    // Save lên ngôi trước 1.4.8: triều vẫn mang họ nhà cũ → đổi theo họ người chơi, năm thứ tính từ năm lên ngôi
    api.addAction('doi_trieu', (env) => {
      const r = env.run, vua = vuaTa(r); if (env.readOnly || !vua) return 'khong_tick';
      const nam = r.modData?.[ID]?.lenNgoi?.[vua]?.nam ?? r.nam;
      const cu = doiTrieu(env, vua, nam);
      if (cu) baoTa(env, 'Triều ' + cu + ' đã hết, họ ' + hoTa(r) + ' lên ngôi: nay là Triều ' + hoTa(r) + '.');
      return 'khong_tick';
    });
    // Save trước 1.4.4: vương phủ tên "Vương phủ <tên>" → "<tên> Vương"
    api.addAction('doi_ten_vuong_phu', (env) => {
      const r = env.run; if (env.readOnly) return 'khong_tick';
      let doi = false;
      for (const ov of Object.values(r.factionOverlay || {})) {
        const moi = ov?.vuongPhu ? tenVuongCu(ov.name) : null;
        if (moi) { ov.name = moi; doi = true; }
      }
      if (doi) { try { hamGame('core/world/faction_state', 'invalidateOverlayIndex')(r); } catch (_) {} }
      return 'khong_tick';
    });
    // Gia trang game đã tự lập cho hoàng thân → Vương phủ ở kinh đô.
    api.addAction('doi_vuong_phu', (env) => {
      const r = env.run, rb = hoangTocTa(r); if (env.readOnly || !rb) return 'khong_tick';
      const key = giaTrangTa(r); if (!key) return 'khong_tick';
      const cuTen = nameOf(env, key), kq = thanhVuongPhu(env, key, rb.faction);
      if (kq) baoTa(env, cuTen + ' đổi thành phủ ' + kq.ten + (kq.doi ? ', dời về ' + kq.noi : '') + '. Hoàng thân lập phủ thì là vương phủ.');
      return 'khong_tick';
    });
    api.addAction('mo_su_kien', (env, _arg, ctx) => {
      const r = env.run, d = ctx.data() || {}, mo = d.mo;
      if (env.readOnly || !mo || r.active || r.tran || r.ketThuc) return 'khong_tick';
      ctx.setData({ ...d, mo: undefined });
      if (mo.doi_tuong && !r.npc?.[mo.doi_tuong]?.song) return 'khong_tick';
      ctx.openEncounter(mo.ev, mo.doi_tuong ? { doi_tuong: mo.doi_tuong } : {});
      return 'khong_tick';
    });

    // Mua linh thú non ở Chợ linh thú (game giữ một linh thú bên người).
    api.addEffect(ID + '_linh_thu', (v, env) => {
      const r = env.run, n = r.nhanVat, tpl = env.content.enemies.get(String(v));
      const bao = (s) => { try { T.core['kernel/context'].baoNguoiChoi(env, s); } catch (_) {} };
      if (!tpl) return;
      if ((n.familiars || []).some((f) => f.kind === 'linh_thu')) { bao('Ngươi đã có linh thú theo bên người, không nuôi thêm được.'); return; }
      const gia = giaLinhThu(env, tpl);
      if ((n.linhThach ?? 0) < gia) { bao('Không đủ linh thạch mua ' + tpl.ten + ' (cần ' + gia + ').'); return; }
      T.core['familiar/familiar'].createFamiliar(env, { template: tpl.id, kind: 'linh_thu' });
      n.linhThach -= gia;
      bao('Mua linh thú ' + tpl.ten + ': −' + gia + ' linh thạch.');
    });
    // Đại hội đấu giá ở Vương Thành: thế cục gốc của game (đấu giá, tin đồn, Đấu giá lâu tạm đóng), mở tại Vương Thành
    // theo chu kỳ của thế cục (15–30 năm); lần đầu 2–5 năm sau khi lên Vương Thành.
    api.addAction('dau_gia_hoi', (env, _arg, ctx) => {
      const r = env.run, tw = myTown(r);
      if (env.readOnly || !tw || tw.tier !== 'hoang_toc') return;
      const d = ctx.data() || {}, lich = d.dauGia?.[tw.key];
      const hen = (nam) => ctx.setData({ ...d, dauGia: { ...(d.dauGia || {}), [tw.key]: nam } });
      if (lich === undefined) { hen(r.nam + 2 + ctx.random() * 3); return; }
      if (r.nam < lich) return;
      const def = env.content.theCuc?.get?.(DAU_GIA), TG = T.core['world/the_gioi'];
      if (!def || typeof TG?.startFactionInstance !== 'function') return;
      const dangCo = (r.theGioi?.dangDien || []).some((x) => x.slot === tw.slot && x.id === DAU_GIA && x.denNam > r.nam);
      if (!dangCo) { const [a, b] = def.keo_dai_nam || [0.3, 0.8]; TG.startFactionInstance(env, def, tw.slot, {}, a + ctx.random() * (b - a)); }
      const [c1, c2] = def.chu_ky_nam || [15, 30];
      hen(r.nam + c1 + ctx.random() * (c2 - c1));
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
      const ghi = (p, txt, mau = '#85745e') => { const s = el('small', txt, p); s.style.cssText = 'display:block;color:' + mau; return s; };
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
      const nhapTen = (p, val, goi = 'Tên') => { const i = el('input', null, p); i.value = val || ''; i.maxLength = 24; i.placeholder = goi; i.style.cssText = 'margin:4px 6px 0 0;padding:3px 6px;border:1px solid #b9a78a;border-radius:5px;background:#fffaf0;color:#493a2a;width:11em'; return i; };

      // Tông môn
      {
        const b = khung('Tông môn'), key = headOf(r, 'sect');
        if (key) {
          const tier = tierOf(r, key) || 'mon_phai';
          el('div', nameOf(env, key) + ' · ' + (TANG_TEN[tier] || tier) + ' · Chưởng môn: ngươi', b);
          thang(b, BAC_TONG.map((x) => x[1]), BAC_TONG.findIndex((x) => x[0] === tier));
          if (dieuKien(b, key)) { const why = chan(key); bam(b, 'Nâng tầng', () => t.game.modAction(ID, 'thang_tang', { kind: 'sect' }), !!why); if (why) el('small', why, b); }
          const row = el('div', '', b); const i = nhapTen(row, nameOf(env, key));
          bam(row, 'Đổi tên tông', () => t.game.modAction(ID, 'doi_ten', { kind: 'sect', name: i.value }), false);
          ghi(b, 'Tông vụ, Tàng Kinh Các, Bảo khố... là tiện ích gốc của game ở sơn môn.');
        } else {
          thang(b, BAC_TONG.map((x) => x[1]), -1);
          const why = lapTongBlock(env);
          el('div', why ? 'Khai sơn ở đây: chưa được — ' + why + '.' : 'Khai sơn ở đây: được.', b);
          const row = el('div', '', b); const i = nhapTen(row, '', 'Tên tông');
          const sel = el('select', null, row); sel.style.cssText = 'margin:4px 6px 0 0;padding:3px 4px;border:1px solid #b9a78a;border-radius:5px;background:#fffaf0;color:#493a2a;max-width:12em';
          const o0 = el('option', 'Phái: game chọn', sel); o0.value = '';
          for (const s of schoolsOf(env)) { const o = el('option', 'Phái ' + s.ten, sel); o.value = s.id; }
          bam(row, 'Khai sơn', () => t.game.modAction(ID, 'lap_tong', { name: i.value, school: sel.value }), !!why);
          ghi(b, 'Khai sơn ngay chỗ đang đứng (đất trống, động phủ của ngươi hoặc phế tích tông cũ), từ ' + TONG_CANH_TEN + '; tốn linh thạch và thời gian dựng như game. Nơi đó mang tên tông. Lên Tông môn cần Nguyên Anh, lên Đại tông môn cần Hóa Thần.');
        }
      }
      // Thành
      {
        const b = khung('Thành'), tw = myTown(r), names = BAC_THANH.map((x) => x[0]);
        if (tw) {
          const ten = r.noiChon?.[tw.slot]?.tenMoi || '';
          el('div', ten + ' · ' + thanhTen(tw.tier) + ' · nhà ' + nameOf(env, tw.key) + ' (' + (TANG_TEN[tw.tier] || tw.tier) + ')', b);
          thang(b, names, BAC_THANH.findIndex((x) => x[1].includes(tw.tier)));
          if (tw.tier === 'gia_toc') ghi(b, 'Thành lên Vương Thành phải qua hai bậc nhà: thế gia, rồi hoàng tộc.');
          if (dieuKien(b, tw.key)) { const why = chan(tw.key); bam(b, 'Nâng tầng', () => t.game.modAction(ID, 'thang_tang', { kind: 'clan' }), !!why); if (why) el('small', why, b); }
          const row = el('div', '', b); const i = nhapTen(row, ten);
          bam(row, 'Đổi tên thành', () => t.game.modAction(ID, 'doi_ten', { kind: 'town', name: i.value }), false);
          ghi(b, 'Gia vụ gốc: vào phủ nhà ngươi trong mục phủ đệ của nơi này.');
        } else {
          thang(b, names, -1);
          const why = lapThonBlock(env), phi = thonPhi(env);
          el('div', why ? 'Lập thôn ở đây: chưa được — ' + why + '.' : 'Lập thôn ở đây: được' + (phi ? ' (' + phi + ' linh thạch)' : '') + '.', b);
          const row = el('div', '', b); const i = nhapTen(row, '', 'Tên thôn');
          bam(row, 'Lập thôn', () => t.game.modAction(ID, 'lap_thon', { name: i.value }), !!why);
          ghi(b, 'Lập ngay chỗ đang đứng, từ ' + THON_CANH_TEN + ', giá như mua phủ đệ ở thôn. Nơi đó mang tên thôn. Nhà lớn thì thôn lớn: tiểu gia tộc = Trấn, gia tộc = Thành, hoàng tộc = Vương Thành.');
          if (headOf(r, 'clan')) ghi(b, 'Ngươi đang đứng đầu một nhà ở thôn trấn khác nên không lập thêm được.', '#9a3a2a');
        }
      }
      el('small', 'Phát triển thế lực · v' + VERSION).style.color = '#a0907a';
    }
    const dau = () => {
      const r = t.state()?.run;
      if (!r) return '';
      const keys = Object.entries(r.admin || {}).filter(([, st]) => st?.role === 'head');
      return JSON.stringify([r.ketThuc, !!r.tran, !!r.active, r.nam, r.viTri, r.nhanVat?.canhGioi, r.nhanVat?.linhThach, r.flags?.mon_phai,
        keys.map(([k, st]) => [k, st.kind, st.power, st.prestige, st.defense, st.treasury, st.ascendStreak, r.factionLive?.[k]?.tier, r.factionOverlay?.[k]?.name]),
        r.noiChon?.[r.viTri]?.tenMoi]);
    };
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
          if (a && host.contains(a) && (a.tagName === 'INPUT' || a.tagName === 'SELECT')) return;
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
      const kindOf = (e, tw) => e?.content?.noiChon?.get?.('noi.' + (KIND_BAC[tw.tier] || 'thon'));
      // Loại nơi của thành người chơi theo hạng nhà. Cài sau cùng để bọc ngoài bản vá của mod khác.
      setTimeout(() => {
        wrapGame('core/world/noi', 'placeKind', (goc) => function (e, run, slot) {
          try { const tw = myTown(run); if (tw && tw.slot === slot) { const k = kindOf(e, tw); if (k) return k; } } catch (_) {}
          return goc.apply(this, arguments);
        }) || api.log('Không đổi được loại nơi cho thành');
      }, 0);
      // Loại nơi "gốc" cũng là thôn trấn: tiện ích cần đặc trưng phố thị chỉ mở ở nơi mà loại nơi = loại gốc.
      wrapGame('core/world/noi', 'basePlaceKind', (goc) => function (e, slot) {
        try { const tw = myTown(e?.run); if (tw && tw.slot === slot) { const k = kindOf(e, tw); if (k) return k; } } catch (_) {}
        return goc.apply(this, arguments);
      });
      // Đủ đặc trưng phố thị của bậc (phường thị, lò rèn, trạm dịch, sòng bạc, y quán...).
      wrapGame('core/world/dac_trung', 'dacTrungTai', (goc) => function (e, slot) {
        try { const tw = myTown(e?.run); if (tw && tw.slot === slot) return dacTrungCho(e.content, KIND_BAC[tw.tier] || 'thon'); } catch (_) {}
        return goc.apply(this, arguments);
      }) || api.log('Không gắn được đặc trưng phố thị');
      // Game coi là thôn trấn: hiện phủ đệ các nhà ở đây, vào phủ nhà mình dùng Gia vụ gốc.
      wrapGame('core/encounter/manor', 'isTown', (goc) => function (e, slot) {
        try { const tw = myTown(e?.run); if (tw && tw.slot === slot) return true; } catch (_) {}
        return goc.apply(this, arguments);
      }) || api.log('Không mở được phủ đệ');
      // Khai sơn từ Trúc Cơ (mọi đường khai sơn của game); các điều kiện khác giữ của game.
      wrapGame('core/admin/found', 'foundBlock', (goc) => function (e, route, ...rest) {
        if ((e?.run?.nhanVat?.canhGioi ?? 0) < TONG_CANH) return 'Cần ' + TONG_CANH_TEN;
        return voiCanh(e, 4, () => goc.call(this, e, route, ...rest));
      }) || api.log('Không hạ được cảnh giới khai sơn');
      // Tông tự lập: game dựng thông tin nơi không có hệ; thêm hệ đã gán (Tàng Kinh Các bày theo phái + hệ).
      wrapGame('core/world/faction_state', 'overlayPlace', (goc) => function (w, key, ov, tier) {
        const place = goc.apply(this, arguments);
        if (place && ov?.he?.length && !place.he) place.he = [...ov.he];
        return place;
      });
      // Hoàng thất: người chơi là Thái tử thì game không tự lập Thái tử NPC khác, và khi vua băng hà thì người chơi lên ngôi
      // (game chỉ đưa NPC lên ngôi; ghế của người chơi là ghế để trống nên trước đây ngôi bị bỏ trống).
      wrapGame('core/world/royal', 'ensureHeir', (goc) => function (e, f) {
        try { const rb = hoangTocTa(e?.run); if (rb && rb.faction === f && laThaiTu(e.run)) return true; } catch (_) {}
        return goc.apply(this, arguments);
      }) || api.log('Không vá được lập trữ');
      wrapGame('core/world/royal', 'succeed', (goc) => function (e, f) {
        try {
          const rb = hoangTocTa(e?.run);
          if (rb && rb.faction === f && laThaiTu(e.run)) { lenNgoi(e, f, 'ke_vi'); baoTa(e, 'Vua băng hà, Thái tử ' + (e.run.nhanVat?.ten || '') + ' (ngươi) lên ngôi Hoàng đế.'); return; }
        } catch (err) { api.log('kế vị', err); }
        return goc.apply(this, arguments);
      }) || api.log('Không vá được kế vị');
      // Hoàng thân trong màn Hoàng thành: game không coi xuất thân hoàng thất là người trong phủ nên vẫn bày
      // "Xin làm cung phụng" và "Đánh vào hoàng thành". Bỏ hai dòng đó (đoạt ngôi thì dùng Cung biến ở Triều đình).
      wrapGame('core/encounter/manor', 'actionsOf', (goc) => function (e, f) {
        const out = goc.apply(this, arguments);
        try {
          const rb = hoangTocTa(e?.run);
          if (rb && rb.faction === f && Array.isArray(out)) return out.filter((a) => a.id !== 'guest:apply' && a.id !== 'siege');
        } catch (_) {}
        return out;
      }) || api.log('Không ẩn được việc cung phụng của hoàng thân');
      // Hoàng thân gặp người trong cung nhà mình: game coi là khách lạ ("Bệ hạ không tiếp khách lạ") → bỏ.
      wrapGame('core/character/house_reception', 'memberRefusal', (goc) => function (e, f) {
        try { const rb = hoangTocTa(e?.run); if (rb && rb.faction === f) return undefined; } catch (_) {}
        return goc.apply(this, arguments);
      });
      // Con cháu đủ đông: hoàng thân lập Vương phủ ở kinh đô thay cho gia trang ở nơi khác.
      wrapGame('core/admin/clan', 'foundFamilyClan', (goc) => function (e) {
        try {
          const rb = hoangTocTa(e?.run), can = hamGame('core/admin/clan', 'canFoundFamilyClan'), start = hamGame('core/admin/clan', 'startClan');
          if (rb && can && start) {
            if (!can(e)) return;
            const noi = noiVuongPhu(e, rb.faction);
            if (noi) {
              const { ho, ten } = tenVuongPhu(e), key = start(e, { slot: noi, name: ten, surname: ho, origin: 'family' });
              if (e.run.factionOverlay?.[key]) e.run.factionOverlay[key].vuongPhu = true;
              baoTa(e, 'Con cháu đủ đông, lập phủ ' + ten + ' ở ' + (e.world.info(noi)?.ten || noi) + '. Ngươi là chủ phủ.');
              return key;
            }
          }
        } catch (err) { api.log('vương phủ', err); }
        return goc.apply(this, arguments);
      }) || api.log('Không vá được lập phủ của hoàng thân');
      // Người nhà ra ở riêng (1.4.6): nhà mới thành chư hầu của nhà người chơi thay vì kẻ thù (xem nhanChuHau).
      wrapGame('core/world/faction_new', 'foundFaction', (goc) => function (e, n) {
        const g = goc.apply(this, arguments);
        try {
          if (g && n?.origin === 'split' && n.from && laNhaTa(e?.run, n.from) && !e.readOnly) {
            const lord = nhanChuHau(e, g, n.from);
            ghiDaXetChuHau(e.run, g);
            if (lord) baoTa(e, nameOf(e, g) + ' về làm chư hầu của ' + nameOf(e, lord) + ', giữ họ cũ, hằng năm nộp cống.');
          }
        } catch (err) { api.log('nhận chư hầu', err); }
        return g;
      }) || api.log('Không vá được lập nhà của người nhà ra ở riêng');
      // Gia vụ ở Hoàng thành (1.4.5): game bỏ tiện ích phủ đệ chung (phu_de: true) khỏi phủ hoàng tộc; Hoàng đế là người
      // chơi thì cho Gia vụ hiện trong Hoàng thành của chính nhà mình (điều kiện dung_dau / o_phu_nha của game vẫn xét).
      wrapGame('core/encounter/manor', 'phuDeFits', (goc) => function (e, ev, f) {
        try { if (ev?.id === 'ev.gia_vu' && f && vuaTa(e?.run) === f) return true; } catch (_) {}
        return goc.apply(this, arguments);
      }) || api.log('Không vá được Gia vụ ở Hoàng thành');
      // Người đứng đầu vương phủ: Vương gia / Công chúa (game gọi chủ hào tộc là Trang chủ).
      wrapGame('core/world/faction', 'rankTitle', (goc) => function (e, f, rank, gioi) {
        try { if (rank === 'leader' && e?.run?.factionOverlay?.[f]?.vuongPhu) return gioi === 'nu' ? 'Công chúa' : 'Vương gia'; } catch (_) {}
        return goc.apply(this, arguments);
      });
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
    try {
      const m = t.content?.encounters, dp = m?.get?.('ev.dong_phu');
      // Thôn khai từ động phủ: Động phủ (bế quan, kho, linh điền) vẫn hiện khi đã thành thôn / trấn / thành / kinh đô.
      if (dp?.tags?.noi) dp.tags = { ...dp.tags, noi: [...new Set([...dp.tags.noi, 'thon', 'tran', 'thanh', 'kinh_do'])] };
      for (const c of dp?.choices || []) if (c?.requires?.lap_tong_duoc) c.requires = { ...c.requires, [O]: false };
      // Điện nhiệm vụ: game ẩn với Chưởng môn / Lão tổ; mở lại để người đứng đầu tông vẫn nhận việc kiếm cống hiến.
      const nv = m?.get?.('ev.nhiem_vu_tong_mon');
      if (nv?.requires?.not) { const { not, ...rest } = nv.requires; nv.requires = rest; }
      const mp = m?.get?.('ev.mua_phu_de');
      // Hoàng thân không mua phủ như dân thường: thay bằng Lập vương phủ.
      if (mp) mp.requires = { ...(mp.requires || {}), [O]: false, [ID + '_hoang_toc_ta']: false };
      // Mod Tiên Duyên có Gia vụ riêng ở động phủ: ở thành của mình dùng Gia vụ gốc trong phủ.
      const tdg = m?.get?.('ev.gia_vu_dong_phu');
      if (tdg) tdg.requires = { ...(tdg.requires || {}), [O]: false };
    } catch (e) { api.log('Không chỉnh được tiện ích:', e); }
    // Chợ linh thú: dựng lại lựa chọn theo hàng năm nay (giá theo game) khi đứng ở Vương Thành.
    let khoaCho = '';
    const capNhatCho = (r) => {
      const env = envOf(), ev = t.content?.encounters?.get?.(EV_CHO);
      if (!env || !ev) return;
      const k = r.seed + '|' + Math.floor(r.nam) + '|' + (r.nhanVat?.canhGioi ?? 0) + '|' + (r.difficulty || '');
      if (k === khoaCho) return;
      khoaCho = k;
      const h = hangCho(env);
      const lai = ev.choices?.at?.(-1) || { text: 'Rời chợ', effects: [] };
      ev.choices = [
        // Giá trứng game tự hiện cạnh lựa chọn mua.
        ...h.trung.map((i) => ({ text: 'Mua ' + i.ten, effects: [{ mua: { id: i.id } }, { repeat_choices: true }] })),
        ...h.thu.map((e) => ({ text: 'Mua linh thú ' + e.ten + ' · ' + giaLinhThu(env, e) + ' linh thạch', effects: [{ [ID + '_linh_thu']: e.id }, { repeat_choices: true }] })),
        lai,
      ];
    };
    let khoa = '';
    t.subscribe((st) => {
      try {
        const r = st?.run;
        if (!r || r.ketThuc || r.tran || r.active) return;
        const d = r.modData?.[ID] || {};
        const viec = [];
        const tw = myTown(r);
        if (tw && tw.tier === 'hoang_toc' && d.vuong?.[tw.key] === undefined) viec.push('len_vuong');
        if (tw && tw.tier === 'hoang_toc') {
          if (r.viTri === tw.slot) { try { capNhatCho(r); } catch (e) { api.log('chợ linh thú', e); } }
          const lich = d.dauGia?.[tw.key];
          if (lich === undefined || r.nam >= lich) viec.push('dau_gia_hoi');
        }
        if (d.mo) viec.push('mo_su_kien');
        if (hoangTocTa(r) && giaTrangTa(r)) viec.push('doi_vuong_phu');
        if (Object.values(r.factionOverlay || {}).some((ov) => ov?.vuongPhu && tenVuongCu(ov.name))) viec.push('doi_ten_vuong_phu');
        const vua = vuaTa(r);
        if (vua && (vuongPhuTa(r, vua).length || !hoangTocDauTien(r, vua))) viec.push('gop_vuong_phu');
        else if (nhaTachCanNhan(r).length) viec.push('nhan_chu_hau');
        if (vua && canDoiTrieu(r, vua)) viec.push('doi_trieu');
        const sk = headOf(r, 'sect');
        if (sk && d.tong?.[sk] === undefined) viec.push('hoan_tat_tong');
        if (!viec.length) return;
        const k = viec.join(',') + '|' + (tw?.key || '') + '|' + (sk || '') + '|' + r.nam;
        if (k === khoa) return;
        khoa = k;
        setTimeout(() => { for (const v of viec) { try { t.game.modAction(ID, v, {}); } catch (e) { api.log(v, e); } } }, 0);
      } catch (e) { api.log('theo dõi thế lực', e); }
    });
    api.log('Phát triển thế lực ' + VERSION + '; game ' + t.gameVersion);
  },
});
})();
