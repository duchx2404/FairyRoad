// Trận đánh theo hiệp. Toàn bộ trạng thái là JSON ở run.battle; ngẫu nhiên lấy từ ctx.rng nên tải lại giữa trận ra y hệt.
import { die, HON_DAN_HOI, hoiK } from './cultivation.ts';
import { applyEffects, fill, giveItem, type Choice, type Effect } from './events.ts';
import { addAffinity, meet } from './npc.ts';
import { addCong } from './sect.ts';
import { battleSkills, tamPower, wayOf } from './study.ts';
import type { BattleAct, BattleBeat, BattleCause, BattleEnd, BattleState, PathId, SkillDef, SkillKind, SkillState, StateId, Unit, UnitState } from './battle-types.ts';
import { addLog, age, lifespan, PlayerError, type ActiveEvent, type Ctx, type NpcState, type Player, type RunState } from './state.ts';
import type { PlaceDef, World } from './world.ts';
import { BEASTS, isRunner, ROOTED } from '../data/beasts.ts';
import { skillBook } from '../data/books.ts';
import { EL_NAME, elMult, ELS } from '../data/els.ts';
import { bestOf, gradeId, gradeOf, ITEM, ITEMS, potency } from '../data/items.ts';
import { CHINH, npcEl, npcPath, npcSkills, PATH_IDS } from '../data/paths.ts';
import { isHonSu, LAST_STAGE, REALMS, topStage, unitOf, WORLD_CAP } from '../data/realms.ts';
import { gapHonThu, gapLoai, hsHuntBlock, hsHuntHint, namToRealm, realmToNam, ringColor, vungOf, type HonThuGap } from './hon_su.ts';
import type { HonThuCoTen, HonThuDef, NhomThu } from '../data/hon_su/kieu.ts';
import { hoDao } from './ho_dao.ts';
import { voHon, type Ring } from './thuc_tinh.ts';
import { dinhVi, hsSkills, npcHonSu, npcHonSuOf, ringBody, rowOf } from './hon_ky.ts';
import { boneMods, boneName, coCanh, FLEE_CANH, markNamed, NAMED_CHANCE, namedGap, namedHere, npcCot, rollBone, tinhThan, ttlCanh, ttlThu, VI_TRI, type Cot } from './hon_cot.ts';
import { keyed, type Rng } from './rng.ts';
import { HON_DAN_K, honDanK } from './hon_dan.ts';
import { daiTaiSettle, VONG } from './hoc_vien.ts';
import { dangMac, fade, sungList, trangMods } from './cho.ts';
import { dauHonSettle } from './dau_hon.ts';
import { tongSettle } from './tong_hs.ts';
import { tienNote } from './tien.ts';
import { vlId, VL_PHAN } from '../data/hon_su/hang.ts';
import { HON_THU_CO_TEN } from '../data/hon_su/hon_thu.ts';
import { SKILLS } from '../data/skills.ts';
import { hinhNv, hinhTa, KET_SAN, ketSanAi, ketSau } from './truyen.ts';
import { ttMods } from './tien_thao.ts';
import { dongLoai, HOA_HINH_HP, phucKichSettle } from './hoa_hinh.ts';
import { khaoSettle, quang as haiQuang, songThanSettle } from './hai_than.ts';
import { hoGiaSettle, laSatSettle } from './la_sat.ts';
import { thanLucTa } from './than_cach.ts';

export const MAX_ROUNDS = 30;
export const MAX_BURNS = 3;
const MAX_BEATS = 400;

export { EL_NAME, elMult };
export const STATE_NAME: Record<StateId, string> = {
  doc: 'Trúng độc', chay_mau: 'Chảy máu', choang: 'Choáng', so: 'Hoảng sợ', cam: 'Câm lặng', cham: 'Chậm', me: 'Mê hoặc', pha_giap: 'Phá giáp', cuong: 'Cuồng', hoi: 'Hồi sinh khí', phan_than: 'Phân thân',
  giap: 'Hộ thể', toc: 'Tăng tốc', phan_don: 'Phản đòn', thon_luc: 'Thôn lực', tai_sinh: 'Tái sinh', ky_sinh: 'Ký sinh', thieu: 'Thiêu đốt',
};
/** Trạng thái xấu: gỡ được bằng chiêu tịnh hóa. */
export const BAD_STATES: readonly StateId[] = ['doc', 'chay_mau', 'choang', 'so', 'cam', 'cham', 'me', 'pha_giap', 'ky_sinh', 'thieu'];
const round1 = (x: number): number => Math.round(x * 10) / 10;
const clamp = (x: number, lo: number, hi: number): number => Math.max(lo, Math.min(hi, x));
const standing = (u: Unit): boolean => u.hp > 0 && !u.fled;
const stateOf = (u: Unit, id: StateId): UnitState | undefined => u.states.find((s) => s.id === id);
const label = (u: Unit): string => (u.player ? 'Ngươi' : u.name);
const you = (u: Unit): string => (u.player ? 'ngươi' : u.name);
const need = (run: RunState): BattleState => {
  if (!run.battle) throw new PlayerError('Không ở trong trận.');
  return run.battle;
};
export const me = (b: BattleState): Unit => b.units.find((u) => u.player)!;
export const foesOf = (b: BattleState): Unit[] => b.units.filter((u) => u.side === 'dich' && standing(u));
const byKey = (b: BattleState, key?: string): Unit | undefined => b.units.find((u) => u.key === key);
const beat = (b: BattleState, x: BattleBeat): void => {
  b.beats.push(x);
  const cut = b.beats.length - MAX_BEATS;
  if (cut > 0) { b.beats.splice(0, cut); b.base += cut; }
};

// ---------- Dựng người ----------

const PATH_SPEED: Partial<Record<PathId, number>> = { anh: 1.2, kiem: 1.05, the: 0.9 };
interface Base { can: number; ngo: number; speed: number; crit: number }
/** Chỉ số theo cảnh giới; k = hệ số mạnh. */
function build(u: Pick<Unit, 'key' | 'side' | 'kind' | 'name' | 'realm' | 'stage' | 'skills'> & Partial<Unit>, k: number, s: Base): Unit {
  // Đỉnh một cảnh giới mạnh hơn đầu cảnh giới 66% (tu tiên: 4 tiểu cảnh giới, mỗi bậc 22%; hồn sư: 10 cấp).
  const pow = REALMS[u.realm].pow * (1 + (0.66 * u.stage) / LAST_STAGE) * k;
  const maxHp = Math.max(1, Math.round(pow * 8 * (u.kind === 'thu' ? 1.25 : 1)));
  const maxMp = round1(10 + s.ngo * 0.6 + u.realm * 2);
  return {
    ...u, hp: maxHp, maxHp, mp: maxMp, maxMp, regen: round1(2.4 + s.ngo * 0.1 + u.realm * 0.35),
    atk: round1(pow * (1 + (s.can - 10) * 0.03)), def: round1(pow * 0.35), speed: round1((10 + u.realm * 2) * s.speed), crit: s.crit,
    shield: 0, states: [], cd: {},
  };
}

/** Tên thứ năng lượng ra chiêu: linh lực (tu tiên), hồn lực (hồn sư). */
export const MP = (): string => (isHonSu() ? 'hồn lực' : 'linh lực');
/** Tên chiêu với một người: hồn sư gọi theo hồn kỹ. */
export const skillName = (u: Pick<Unit, 'names'> | undefined, id: string): string => u?.names?.[id] ?? SKILLS[id]?.name ?? id;

export function playerUnit(run: RunState): Unit {
  const p = run.player, way = wayOf(p), tam = tamPower(p), pas = tam.book?.pas;
  // Hồn sư: chiêu là hồn kỹ từ hồn hoàn, không từ sách.
  // Thế giới hồn sư không có hệ ngũ hành: không mang hệ thì không khắc ai, không bị ai khắc.
  const tm = p.hs?.tienThao?.length ? ttMods(p) : undefined;
  const boost = tm && ((r: Ring) => 1 + tm.moi + (tm.huong[r.huong] ?? 0));
  const { skills, power, names, kyVong } = p.hs ? hsSkills(p.realm, p.hs.rings, p.hs.vh, 1, p.hs.vh2, p.hs.rings2, p.hs.cot, boost) : { ...battleSkills(p), names: undefined, kyVong: undefined };
  const u = build(
    { key: 'ta', side: 'ta', kind: 'nguoi', name: p.name, gender: p.gender, ...(way ? { path: way } : { look: p.path }), player: true, ...(hinhTa(p, run.year) && { hinh: hinhTa(p, run.year) }), realm: p.realm, stage: p.stage, ...(!p.hs && { el: p.el }), skills, power, ...(names && { names }),
      ...(p.hs && { row: rowOf(p.hs.vh, p.hs.rings), ...(!p.hs.chuaThuc && { vh: p.hs.vh }), vong: p.hs.rings.map((r) => r.nam), huong: dinhVi(p.hs.vh, p.hs.rings), kyVong }) }, 1,
    { can: p.stats.can, ngo: p.stats.ngo, speed: (way ? PATH_SPEED[way] ?? 1 : 1) * (1 + (p.stats.than - 10) * 0.02), crit: clamp(0.07 + (p.stats.khi - 10) * 0.008 + critOf(way), 0.01, 0.4) },
  );
  if (pas) {
    u.mp = u.maxMp = round1(u.maxMp + (pas.mp ?? 0) * tam.total);
    u.regen = round1(u.regen + (pas.regen ?? 0) * tam.total);
  }
  if (p.hs) withBody(u, ringBody(p.hs.rings, p.hs.rings2) * honDanK(p));
  u.regen = round1(u.regen * hoiK(p)); // có hồn đan: hồi hồn lực nhanh thêm 50%
  if (p.hs?.cot) withBones(u, p.hs.cot);
  if (p.hs) u.ttl = tinhThan(p).tong;
  // Trang bị hồn sư: vũ khí, giáp thường (nhạt dần theo cảnh giới), hồn đạo khí.
  if (p.hs?.trang) {
    const m = trangMods(p);
    u.atk = round1(u.atk * (1 + m.atk));
    u.def = round1(u.def * (1 + m.def));
    u.speed = round1(u.speed * (1 + m.speed));
  }
  // Tiên thảo đã ăn (tien_thao.ts): khí huyết, thủ, thân pháp, giảm sát thương, miễn trạng thái, hồi hồn lực.
  if (tm) {
    u.maxHp = Math.round(u.maxHp * (1 + tm.hp));
    u.def = round1(u.def * (1 + tm.def));
    u.speed = round1(u.speed * (1 + tm.speed));
    u.regen = round1(u.regen * tm.regen);
    if (tm.giam) u.giam = tm.giam;
    if (tm.mien.length) u.mien = tm.mien;
  }
  // Hồn thú hóa hình (hoa_hinh.ts): thân thể hồn thú, khí huyết dày hơn.
  if (p.hs?.hoaHinh) u.maxHp = Math.round(u.maxHp * HOA_HINH_HP);
  // Hải Thần chi quang (hai_than.ts): theo thân hòa Hải Thần, khi còn giữ truyền thừa.
  // Tự thành thần (than_cach.ts): thần lực theo cấp thần vị.
  const hq = haiQuang(run) + thanLucTa(run);
  if (hq) {
    u.maxHp = Math.round(u.maxHp * (1 + hq));
    u.atk = round1(u.atk * (1 + hq));
    u.def = round1(u.def * (1 + hq));
  }
  u.hp = Math.max(1, Math.round(u.maxHp * Math.max(0.1, 1 - p.injury / 100)));
  return u;
}
const critOf = (path?: PathId): number => (path === 'anh' ? 0.05 : path === 'kiem' ? 0.05 : 0);
/** Hồn cốt đã dung hợp: tăng chỉ số theo vị trí (người chơi và hồn sư khác như nhau). */
function withBones(u: Unit, cot: readonly (Cot | null)[]): Unit {
  const m = boneMods(cot);
  u.hp = u.maxHp = Math.round(u.maxHp * m.hp);
  u.def = round1(u.def * m.def);
  u.atk = round1(u.atk * m.atk);
  u.speed = round1(u.speed * m.speed);
  u.mp = u.maxMp = round1(u.maxMp + m.mp);
  u.regen = round1(u.regen + m.regen);
  return u;
}
/** Hồn hoàn từ 10 vạn năm cải tạo thân thể: khí huyết, công, thủ nhân k. */
function withBody(u: Unit, k: number): Unit {
  if (k === 1) return u;
  u.hp = u.maxHp = Math.round(u.maxHp * k);
  u.atk = round1(u.atk * k);
  u.def = round1(u.def * k);
  return u;
}
/** Hồn sư khác: hồn kỹ (kể cả từ hồn cốt), định vị, tinh thần lực, thân thể, hồn cốt trên người. */
function hsKit(rng: Rng, realm: number, { vh, rings }: { vh: string; rings: Ring[] }, gift: number, lost: readonly number[] = []) {
  // Khối đã bị cướp thì không còn trên người.
  const all = npcCot(rng, realm, rings)?.map((c, vi) => (lost.includes(vi) ? null : c));
  const cot = all?.some(Boolean) ? all : undefined;
  return { ...hsSkills(realm, rings, vh, HS_NPC_POWER, undefined, undefined, cot), row: rowOf(vh, rings), ttl: gift + ttlCanh(realm) + boneMods(cot).ttl, cot, body: ringBody(rings), vh, vong: rings.map((r) => r.nam), huong: dinhVi(vh, rings) };
}
const hsPart = (k: ReturnType<typeof hsKit>): Partial<Unit> => ({ names: k.names, row: k.row, ttl: k.ttl, vh: k.vh, vong: k.vong, huong: k.huong, kyVong: k.kyVong, ...(k.cot && { cot: k.cot }) });
const boned = (u: Unit, k?: ReturnType<typeof hsKit>): Unit => {
  if (k) withBody(u, k.body);
  return u.cot ? withBones(u, u.cot) : u;
};

/** Đông người thì mỗi kẻ yếu đi. */
const GROUP = [0, 1, 0.64, 0.5, 0.43];
/** Phàm nhân mỗi hiệp một đòn, không chiêu diện rộng, nên nhóm phải yếu hơn nữa. */
const GROUP_0 = [0, 1, 0.6, 0.44, 0.36];
/** Bù cho việc địch mỗi hiệp chỉ ra một chiêu; đo theo bộ sách bot sống từ 12 tuổi thật sự có được ở từng cảnh giới. */
const BEAST_K = [0.77, 1.15, 1.26, 1.28, 1.28, 1.29, 1.29, 1.36, 1.42];
const HUMAN_K = [1.01, 1.4, 1.46, 1.37, 1.33, 1.36, 1.34];
/** Chiêu người khác chỉ ở mức thường, để trận với tu sĩ không thành một đòn định đoạt. */
const NPC_POWER = 0.75;
/** Hồn sư khác ở thế giới hồn sư: hồn kỹ phát huy đủ 100% như người chơi (user chốt 2026-12-06; trước là 0,75 như tu tiên). */
const HS_NPC_POWER = 1;
const npcPower = (skills: readonly string[]): Record<string, number> => Object.fromEntries(skills.map((s) => [s, NPC_POWER]));
const tune = (table: number[], realm: number): number => table[Math.min(realm, table.length - 1)];
const group = (n: number, realm: number): number => (realm ? GROUP : GROUP_0)[n];

export interface FoeOpts {
  realm: number;
  stage: () => number;
  k: number;
  n: number;
  place: PlaceDef;
  beast?: string;
  path?: PathId;
  name?: string;
  gender?: 'nam' | 'nu';
  ma?: boolean; // chỉ lối ma đạo
  run?: boolean; // chỉ thú chạy thành đàn
}
const numbered = (name: string, i: number, n: number): string => (n > 1 ? `${name} ${i + 1}` : name);

/** Hồn sư cảnh giới cao có nhiều hồn kỹ (mỗi vòng một chiêu), nên hồn thú cảnh giới cao phải dày hơn để trận ngang sức còn khoảng 70–80% thắng. */
const hsBeastK = (realm: number): number => (realm < 2 ? 1 : 1.06 + HS_BEAST_STEP * (realm - 2));
const HS_BEAST_STEP = 0.07;
/** Hồn thú chưa có hình riêng: mượn hình và chiêu của yêu thú cùng dáng. */
const HINH: Record<NhomThu, string> = { thu: 'vien', dieu: 'tu_dieu', xa: 'thanh_mang', trung: 'ngo_cong', thuy: 'hai_giao', thuc: 'thu_yeu', linh: 'ma_anh' };
/** Hồn thú của thế giới hồn sư; sức theo niên hạn. */
export function honThuUnits(ctx: Ctx, gap: HonThuGap[], k: number): Unit[] {
  return gap.map((g, i) => {
    const def = BEASTS[HINH[g.loai.nhom]], { realm, stage } = namToRealm(g.nam);
    // Hồn thú có tên: hồn đan (mỗi viên ×1,3), sức đánh riêng (con không giỏi đánh thì thấp), tinh thần lực riêng.
    const t = g.named ? HON_THU_CO_TEN.find((x) => x.id === g.named) : undefined, rieng = (t?.chien ?? 1) * HON_DAN_K ** (t?.honDan ?? 0);
    const u = build(
      { key: `d${i + 1}`, side: 'dich', kind: 'thu', name: numbered(`${g.loai.ten} ${g.nam.toLocaleString('vi-VN')} năm`, i, gap.length), beast: def.id, realm, stage, skills: def.skills.slice(0, 3), hon: { loai: g.loai.id, ten: g.loai.ten, nam: g.nam, huong: g.huong, ...(g.named && { named: g.named }) }, ttl: ttlThu(realm + stage / 10, g.nam) + (t?.ttl ?? 0) },
      // Trên 10 vạn năm thì sức còn tăng tiếp (bảng cảnh giới chỉ tới Phong Hào): 79 vạn ≈ gấp 2. Con có hồn đan mạnh thêm (rieng).
      k * group(gap.length, realm) * tune(BEAST_K, realm) * hsBeastK(realm) * Math.max(1, g.nam / 100000) ** 0.35 * rieng, { can: 10, ngo: 10, speed: (def.speed ?? 1) * ctx.rng.range(0.95, 1.05), crit: 0.07 },
    );
    if (t?.honDan) u.regen = round1(u.regen * HON_DAN_HOI); // có hồn đan: hồi phục nhanh thêm 50%
    return u;
  });
}
/** Trận có thú mà không chọn con cụ thể (chặn đường, việc, sự kiện): hồn thú của vùng, niên hạn ngang cảnh giới đã định. */
function honThuFoes(ctx: Ctx, o: FoeOpts): Unit[] {
  const v = vungOf(o.place, ctx.world) ?? 'hoang';
  const gap = Array.from({ length: o.n }, () => {
    const g = gapHonThu(ctx.rng, v, o.place.danger);
    return g && { ...g, nam: realmToNam(o.realm + o.stage() / 10) };
  }).filter((g): g is HonThuGap => !!g);
  return honThuUnits(ctx, gap, o.k);
}

export function beastFoes(ctx: Ctx, o: FoeOpts): Unit[] {
  if (isHonSu()) return honThuFoes(ctx, o);
  const { rng } = ctx;
  const all = Object.values(BEASTS), fit = (b: (typeof all)[number]) => o.realm >= b.realm[0] && o.realm <= b.realm[1];
  const near = all.filter((b) => b.kinds.includes(o.place.kind));
  // Nơi không có loài riêng thì chỉ có loài đi tới được: cây yêu không rời chỗ.
  const roam = all.filter((b) => !ROOTED.includes(b.icon)), herd = roam.filter(isRunner);
  const pools = o.run ? [herd.filter(fit), herd.filter((b) => b.realm[1] >= 8)] : [near.filter(fit), roam.filter(fit), roam.filter((b) => b.realm[1] >= 8)];
  const def = (o.beast && BEASTS[o.beast]) || rng.pick(pools.find((l) => l.length)!)!;
  return Array.from({ length: o.n }, (_, i) => build(
    { key: `d${i + 1}`, side: 'dich', kind: 'thu', name: numbered(o.name ?? def.name, i, o.n), beast: def.id, el: def.el, realm: o.realm, stage: o.realm ? o.stage() : 0, skills: def.skills.slice(0, o.realm === 0 ? 1 : 3) },
    o.k * group(o.n, o.realm) * tune(BEAST_K, o.realm), { can: 10, ngo: 10, speed: (def.speed ?? 1) * rng.range(0.95, 1.05), crit: 0.07 },
  ));
}
export function humanFoes({ rng, world }: Ctx, o: FoeOpts): Unit[] {
  const { family, nam, nu } = world.def.names, paths = o.ma ? PATH_IDS.filter((p) => !CHINH.includes(p)) : PATH_IDS, taken = new Set<string>();
  return Array.from({ length: o.n }, (_, i) => {
    const gender = o.gender ?? (rng.chance(0.5) ? 'nam' : 'nu'), path = o.path ?? rng.pick(paths)!, stage = o.realm ? o.stage() : 0;
    const any = () => `${rng.pick(family) ?? 'Vô'} ${rng.pick(gender === 'nam' ? nam : nu) ?? 'Danh'}`;
    let name = o.name ? numbered(o.name, i, o.n) : any();
    for (let j = 0; j < 8 && taken.has(name); j++) name = any();
    if (taken.has(name)) name += ` ${i + 1}`;
    taken.add(name);
    const k = isHonSu() ? hsKit(rng, o.realm, npcHonSu(rng, o.realm), 10) : undefined;
    const skills = k?.skills ?? npcSkills(path, o.realm, stage);
    return boned(build({ key: `d${i + 1}`, side: 'dich', kind: 'nguoi', name, gender, path, ...(!k && { el: rng.pick(ELS)! }), realm: o.realm, stage, skills, power: k?.power ?? npcPower(skills), ...(k && hsPart(k)) },
      o.k * group(o.n, o.realm) * tune(HUMAN_K, o.realm), { can: 10, ngo: 10, speed: (PATH_SPEED[path] ?? 1) * rng.range(0.95, 1.05), crit: 0.07 + critOf(path) }), k);
  });
}
/** Người thật, đánh bằng đúng thực lực (đặt key, side khác nếu dùng làm đồng đội). */
export const npcUnit = (run: RunState, n: NpcState, world: World): Unit => npcFoe(run, n, world);
function npcFoe(run: RunState, n: NpcState, world: World): Unit {
  const path = npcPath(run.seed, n, world), gift = 8 + Math.round(n.talent * 4);
  // Người thật: hồn cốt cố định theo người (cùng hạt giống), đánh lại vẫn là những khối ấy.
  const k = isHonSu() ? hsKit(keyed(run.seed, 'hon_cot', n.id), n.realm, npcHonSuOf(run.seed, n.id, n.realm, n.vh), gift, n.matCot) : undefined;
  const skills = k?.skills ?? npcSkills(path, n.realm, n.stage), hinh = hinhNv(n, run.year);
  return boned(build({ key: 'd1', side: 'dich', kind: 'nguoi', name: n.name, gender: n.gender, path, npc: n.id, ...(hinh && { hinh }), ...(!k && { el: npcEl(run.seed, n, world) }), realm: n.realm, stage: n.stage, skills, power: k?.power ?? npcPower(skills), ...(k && hsPart(k)) },
    tune(HUMAN_K, n.realm), { can: gift, ngo: gift, speed: PATH_SPEED[path] ?? 1, crit: 0.07 + critOf(path) }), k);
}

// ---------- Nguồn trận ----------

export const HUNT_KINDS = ['hang', 'rung', 'nui', 'coc', 'dong', 'dam', 'samac', 'dao', 'khoang', 'linhmach', 'ditich', 'bicanh'];
/** Cùng cảnh giới thì tiểu cảnh giới quanh người chơi, khác thì bất kỳ. */
const stageNear = (ctx: Ctx, realm: number) => (): number => {
  const p = ctx.run.player;
  return realm === p.realm ? clamp(p.stage + ctx.rng.int(-1, 1), 0, topStage(realm)) : ctx.rng.int(0, topStage(realm));
};
/** Khoảng cảnh giới của địch hoang theo nơi hiểm và người chơi; top = được hơn người chơi mấy cảnh giới. */
function foeRange(r: number, danger: number, top: number): [number, number] {
  if (r === 0 && danger <= 1) return [0, 0];
  const cap = Math.min(r + top, WORLD_CAP);
  // Người tu cao: tuyệt địa và chốn rất hiểm vẫn có kẻ ngang sức; nơi hiền thì địch kém hẳn, uy áp là chạy.
  const high = r >= 5, low = Math.max(0, r - (high && danger <= 2 ? 2 : 1));
  const lo = high && danger >= 5 ? r : low, hi = high && danger >= 4 ? r : low;
  return [Math.min(Math.max(danger - 1, lo), cap), Math.min(Math.max(danger, hi), cap)];
}
/** Địch tự cân theo nơi và người chơi. */
function wildOpts(ctx: Ctx, n: number, top: number): FoeOpts {
  const place = ctx.world.place(ctx.run.place), realm = ctx.rng.int(...foeRange(ctx.run.player.realm, place.danger, top));
  return { realm, stage: stageNear(ctx, realm), k: 0.75 + place.danger * 0.06, n, place };
}

/** Săn yêu có thể gặp con hơn người chơi một cảnh giới. */
const HUNT_TOP = 1;
/** Đánh hồn thú có tên vừa gặp. */
/** Tinh thần lực của một hồn thú có tên. */
export const ttlTen = (t: HonThuCoTen): number => (({ realm, stage }) => ttlThu(realm + stage / 10, t.nam) + (t.ttl ?? 0))(namToRealm(t.nam));
/** Hồn thú giỏi lẩn trốn: xác suất nó mô phỏng khí tức mà lẩn mất khi ngươi định đánh; tinh thần lực ngươi càng cao càng khó lừa. */
export function tronChance(run: RunState, t: HonThuCoTen): number {
  return t.tron ? clamp(0.5 + 0.015 * (ttlTen(t) - tinhThan(run.player).tong), 0.15, 0.85) : 0;
}
/** Đánh hồn thú có tên. Con giỏi lẩn trốn có thể lẩn mất trước khi trận mở. */
export function startNamed(ctx: Ctx, id: string): void {
  const t = HON_THU_CO_TEN.find((x) => x.id === id);
  if (!t) throw new PlayerError('Không có hồn thú này.');
  if (t.tron && ctx.rng.chance(tronChance(ctx.run, t))) {
    // Nó lẩn mất chứ không phải ngươi rút lui: còn gặp lại được (user, 2026-12-05).
    delete ctx.run.flags[`thu_ten:${t.id}`];
    ctx.outcome = { title: t.ten, choice: 'Đánh', result: 'failure', text: [`Ngươi vừa động thủ, khí tức của ${t.ten} đã đổi hẳn: chỗ nó đứng chỉ còn một con hồn thú tầm thường, rồi cả con ấy cũng biến mất. Nó lẩn đi rồi, nhưng vẫn còn quanh vùng này.`], changes: [], items: [] };
    addLog(ctx, `${t.ten} mô phỏng khí tức, lẩn mất.`);
    return;
  }
  startBattle(ctx, { cause: { by: 'san' }, foes: honThuUnits(ctx, [namedGap(ctx.rng, t)], 1) });
}
/** cap: hồn sư tìm con không quá niên hạn này (để vừa vòng hồn hoàn kế tiếp); khi đó chỉ gặp một con. */
/** o.loai: lần theo đúng loài này (lệnh "săn hồn thú B"); o.allies: người đi săn cùng (lệnh "… cùng B, C"). */
export function startHunt(ctx: Ctx, cap?: number, o: { loai?: HonThuDef; allies?: Unit[] } = {}): void {
  if (isHonSu()) {
    const place = ctx.world.place(ctx.run.place), v = vungOf(place, ctx.world)!;
    const cung = (us: Unit[]) => us.map((u, i) => ({ ...u, key: `a${i + 1}`, side: 'ta' as const }));
    if (o.loai) {
      const g = gapLoai(ctx.rng, v, place.danger, o.loai, cap);
      if (!g) throw new PlayerError(`Ở đây không có ${o.loai.ten}${cap ? ' vừa sức ngươi' : ''}.`);
      if (g.loai.id === dongLoai(ctx.run)) throw new PlayerError(`${g.loai.ten} là đồng loại của ngươi, ngươi không ra tay.`);
      addLog(ctx, `Lần theo dấu ${g.loai.ten}, gặp một con ${g.nam.toLocaleString('vi-VN')} năm.`);
      startBattle(ctx, { cause: { by: 'san' }, foes: honThuUnits(ctx, [g], 0.75 + place.danger * 0.06), allies: cung(o.allies ?? []), lethal: v !== 'liep_hon' });
      return;
    }
    // Hồn thú lớn của truyện: thỉnh thoảng gặp ở đúng vùng, mỗi kiếp mỗi con một lần; gặp thì hỏi đánh hay rút (xem Game.meetNamed).
    const named = cap ? [] : namedHere(ctx.run, v);
    if (named.length && ctx.rng.chance(NAMED_CHANCE)) {
      const t = ctx.rng.pick(named)!;
      markNamed(ctx.run, t.id, 'gap');
      ctx.run.thuTen = t.id;
      addLog(ctx, `Gặp ${t.ten}.`, 'mark');
      return;
    }
    // Hồn thú phần lớn đi lẻ.
    const n = cap ? 1 : ctx.rng.weighted([1, 2, 3], (x) => [85, 12, 3][x - 1])!;
    const loai = dongLoai(ctx.run);
    const all = Array.from({ length: n }, () => gapHonThu(ctx.rng, v, place.danger, cap)).filter((g): g is HonThuGap => !!g);
    if (!all.length) throw new PlayerError('Nơi này không có hồn thú.');
    // Người chơi là hồn thú hóa hình: đồng loại nhận ra hơi thở, không đánh.
    const gap = all.filter((g) => g.loai.id !== loai);
    if (!gap.length) {
      ctx.outcome = { title: 'Săn hồn thú', choice: '', result: 'partial', text: [`Gặp ${all[0].loai.ten}, đồng loại của ngươi. Nó đánh hơi rồi lặng lẽ bỏ đi; ngươi cũng không ra tay.`], changes: [], items: [] };
      return;
    }
    // Cơ duyên (H6b): nhân vật truyện cùng lứa ở gần cũng đang săn, bị hồn thú vây; ngươi vào cùng đánh, thắng thì kết giao.
    const ket = cap ? [] : ketSanAi(ctx.run, ctx.world);
    const ban = ket.length && ctx.rng.chance(KET_SAN) ? ctx.rng.pick(ket)! : undefined;
    const foes = honThuUnits(ctx, gap, 0.75 + place.danger * 0.06);
    if (ban) {
      addLog(ctx, `Đi săn gặp ${ban.name} đang bị hồn thú vây, ngươi lao vào cùng đánh.`, 'mark');
      startBattle(ctx, { cause: { by: 'san', ket: ban.id }, foes, allies: cung([...(o.allies ?? []), npcUnit(ctx.run, ban, ctx.world)]), lethal: v !== 'liep_hon' });
      return;
    }
    // Liệp Hồn Sâm Lâm là bãi săn có quân canh: thua thì được cứu ra, chỉ mang thương.
    startBattle(ctx, { cause: { by: 'san' }, foes, allies: cung(o.allies ?? []), lethal: v !== 'liep_hon' });
    return;
  }
  const lair = ctx.world.place(ctx.run.place).kind === 'hang';
  const n = ctx.rng.weighted([1, 2, 3, 4], (x) => (lair ? [0, 50, 35, 15] : [50, 27, 15, 8])[x - 1])!;
  startBattle(ctx, { cause: { by: 'san' }, foes: beastFoes(ctx, wildOpts(ctx, n, HUNT_TOP)) });
}
/** Việc tông: săn quanh sơn môn, hoặc có kẻ lẻn vào lúc trực gác. Một kẻ, ngang cảnh giới nhưng non tay hơn; top = trần cỡ địch ở đây. */
export function startSectFight(ctx: Ctx, job: 'san' | 'gac', cong: number, top = WORLD_CAP): void {
  const { run } = ctx, realm = Math.min(run.player.realm, WORLD_CAP, top), place = ctx.world.place(run.place);
  const o: FoeOpts = { realm, stage: stageNear(ctx, realm), k: 0.7, n: 1, place };
  const foes = job === 'san' ? beastFoes(ctx, o) : humanFoes(ctx, { ...o, name: 'Kẻ lẻn vào' });
  startBattle(ctx, { cause: { by: 'tong', job, place: run.place, cong }, foes });
}
/** Xác suất bị chặn mỗi chặng cho một bậc nguy hiểm. */
export const AMBUSH = 0.03;
/** Bị chặn giữa đường: người mới không bị đẩy vào trận hơn hẳn mình, trừ chốn rất hiểm. */
export function startAmbush(ctx: Ctx): void {
  const place = ctx.world.place(ctx.run.place), o = wildOpts(ctx, ctx.rng.int(1, 3), place.danger >= 4 ? 1 : 0);
  const wild = HUNT_KINDS.includes(place.kind) ? 0.65 : 0.3;
  const foes = ctx.rng.chance(wild) ? beastFoes(ctx, o) : humanFoes(ctx, { ...o, n: Math.max(2, o.n), name: 'Kẻ cướp đường' });
  startBattle(ctx, { cause: { by: 'duong' }, foes });
}

/** Lời báo trước khi săn: yêu thú ở đây cỡ nào so với người chơi. */
export function huntHint(run: RunState, world: World): string {
  if (isHonSu()) return hsHuntHint(run, world);
  const r = run.player.realm, [lo, hi] = foeRange(r, world.place(run.place).danger, HUNT_TOP);
  return `yêu thú ${REALMS[lo].n}${hi > lo ? ` tới ${REALMS[hi].n}` : ''}, ${lo > r ? 'quá sức' : hi > r ? 'có con quá sức' : hi < r ? 'dưới sức' : 'ngang sức'}`;
}
/** Lý do không săn được ở đây. */
export function huntBlock(run: RunState, world: World): string | undefined {
  if (isHonSu()) return hsHuntBlock(run, world);
  const here = world.place(run.place);
  if (run.dead) return 'Kiếp này đã hết.';
  if (run.battle) return 'Đang giao chiến.';
  if (run.active) return 'Đang có việc dở.';
  if (here.danger < 1 || !HUNT_KINDS.includes(here.kind)) return 'Nơi này không có yêu thú để săn.';
  if (run.player.injury >= 80) return 'Thương thế quá nặng.';
  return undefined;
}
export function sparBlock(run: RunState, id: string): string | undefined {
  const n = run.npcs[id], last = run.flags[`luan:${id}`];
  if (run.dead) return 'Kiếp này đã hết.';
  if (run.battle) return 'Đang giao chiến.';
  if (run.active) return 'Đang có việc dở.';
  if (!n?.alive || n.an || n.place !== run.place) return 'Người này không ở đây.';
  if (n.giau) return 'Người này chỉ lắc đầu, không nhận lời luận bàn.';
  if (!n.known) return 'Chưa quen người này.';
  if (run.player.injury >= 60) return 'Thương thế quá nặng.';
  if (typeof last === 'number' && run.year - last < 1) return 'Mỗi năm chỉ luận bàn với một người một lần.';
  return undefined;
}
export function startSpar(ctx: Ctx, id: string): void {
  const n = meet(ctx, id);
  ctx.run.flags[`luan:${id}`] = ctx.run.year;
  startBattle(ctx, { cause: { by: 'luan', npc: id }, foes: [npcFoe(ctx.run, n, ctx.world)], lethal: false });
}

/** Độ khó của sự kiện thành hệ số mạnh: 10 = 0,75; 12 = 0,95; 14 = 1,15. */
/** Mỗi đồng đội gánh chừng này kẻ địch. */
const ALLY_SHARE = 0.5;
/** GROUP nội suy cho số kẻ lẻ. */
const groupAt = (x: number, realm: number): number => {
  const lo = Math.floor(x), hi = Math.min(4, lo + 1), f = x - lo;
  return group(lo, realm) * (1 - f) + group(hi, realm) * f;
};
const fightK = (c: Choice): number => 0.75 + ((c.check?.diff ?? 12) - 10) * 0.1;
const fightN = (c: Choice): number => c.foe?.n ?? (c.fight === 'cuop' ? 3 : 1);
export function startEventFight(ctx: Ctx, def: { id: string }, choice: number, c: Choice, act: Omit<ActiveEvent, 'id'>): void {
  const p = ctx.run.player, f = c.foe ?? {}, realm = Math.min(p.realm, WORLD_CAP);
  // Kẻ địch đông thì mỗi kẻ yếu đi để một người còn đánh nổi; có đồng đội thì mỗi đồng đội (hồn sư thường, yếu hơn người chơi)
  // gánh khoảng nửa kẻ địch, phần còn lại tính như đánh một mình (nội suy giữa các mức của GROUP).
  const n = fightN(c), ban = f.allies ?? 0, crowd = ban ? groupAt(Math.max(1, n - ban * ALLY_SHARE), realm) / group(n, realm) : 1;
  const o: FoeOpts = { realm, stage: stageNear(ctx, realm), k: fightK(c) * crowd, n, place: ctx.world.place(ctx.run.place), ...(f.beast && { beast: f.beast }), ...(f.path && { path: f.path }), ...(f.gender && { gender: f.gender }), ...(f.ma && { ma: true }), ...(f.run && { run: true }) };
  const name = f.name ?? (c.fight === 'cuop' ? 'Tên cướp' : undefined);
  if (name) o.name = name;
  const cause: BattleCause = { by: 'su_kien', event: def.id, choice, ...(act.npc && { npc: act.npc }), ...(act.npc2 && { npc2: act.npc2 }), ...(act.from && { from: act.from }) };
  const foes = c.fight === 'thu' ? beastFoes(ctx, o) : humanFoes(ctx, o);
  const allies = f.allies ? allyUnits(ctx, f.allies, realm, f.allyName ?? 'Đồng đội') : undefined;
  startBattle(ctx, { cause, foes, ...(allies && { allies }), lethal: !f.spare });
}
/** Lời báo trước của lựa chọn đánh nhau. */
export function fightPreview(run: RunState, c: Choice, _world: World): string {
  const n = fightN(c);
  // Đông địch khó hơn một chọi một dù mỗi kẻ đã yếu đi.
  const odds = (fightK(c) * [1, 1, 1.05, 1.15, 1.2][n]) / Math.sqrt(Math.max(0.1, 1 - run.player.injury / 100));
  const how = odds <= 0.8 ? 'dưới sức' : odds <= 1 ? 'ngang sức' : odds <= 1.2 ? 'hơi quá sức' : 'quá sức';
  const ban = c.foe?.allies ?? 0;
  if (ban) return `giao chiến cùng ${ban} ${c.foe?.allyName?.toLowerCase() ?? 'đồng đội'}, đối đầu ${n} kẻ${c.foe?.spare ? ', không mất mạng' : ''}`;
  return `giao chiến${n > 1 ? ` một chọi ${['', '', 'hai', 'ba', 'bốn'][n]}` : ''}, ${how}${c.foe?.spare ? ', không mất mạng' : ''}`;
}

export interface BattleOpts {
  cause: BattleCause;
  foes: Unit[];
  /** Người đánh cùng phe ngươi, máy điều khiển (vd hồn sư cả thành giữ thành trong thú triều). */
  allies?: Unit[];
  lethal?: boolean;
  noFlee?: boolean;
  /** Thua là chết chắc. */
  chet?: boolean;
  /** Trụ đủ số hiệp này là thắng. */
  tru?: number;
  /** Đặt sẵn chênh cảnh giới (vd thú đã bị thầy đánh trọng thương thì không còn uy áp). */
  uy?: number;
}
/** Đồng đội: người khác cùng đánh phe ta, sức ngang cảnh giới đã định, tên chung. */
export function allyUnits(ctx: Ctx, n: number, realm: number, name: string): Unit[] {
  const place = ctx.world.place(ctx.run.place), stage = stageNear(ctx, realm);
  return humanFoes(ctx, { realm, stage, k: 0.9, n, place, name }).map((u, i) => ({ ...u, key: `a${i + 1}`, side: 'ta' as const }));
}
export function startBattle(ctx: Ctx, o: BattleOpts): void {
  const { run } = ctx;
  if (run.battle) throw new PlayerError('Đang giao chiến.');
  const p = playerUnit(run);
  // Đạo lữ đi cùng (dao_lu.ts) vào trận cùng ngươi, trừ trận một chọi một, Đại tái, đấu hồn trường.
  const dl = isHonSu() && DL_CUNG.includes(o.cause.by) ? daoLuUnits(run, ctx.world, o.allies ?? []) : [];
  const allies = [...(o.allies ?? []), ...dl];
  o = { ...o, allies };
  if (dl.length && p.vh) {
    const ban = dl[0], ten = (id?: string) => (id ? voHon(id)?.ten : undefined) ?? 'Võ Hồn';
    p.skills = [...p.skills, 'dung_hop'];
    p.names = { ...p.names, dung_hop: `Dung Hợp: ${ten(p.vh)} – ${ten(ban.vh)}` };
    p.power = { ...p.power, dung_hop: Math.round((1 + 0.5 * Math.min(1.5, ban.realm / Math.max(1, p.realm))) * 100) / 100 };
  }
  const b: BattleState = {
    cause: o.cause, place: run.place, lethal: o.lethal ?? true, round: 0, units: [p, ...allies, ...o.foes], used: [], burns: 0, burnYears: 0,
    uy: o.uy ?? Math.max(...o.foes.map((f) => f.realm)) - p.realm, beats: [], base: 0, acted: [],
  };
  if (o.noFlee) b.noFlee = true;
  if (o.chet) b.chet = true;
  if (o.tru) b.tru = o.tru;
  // Mang lửa: võ hồn, hồn thú có lửa thì đòn gây thiêu đốt, bản thân không bị thiêu.
  if (isHonSu()) for (const u of b.units) {
    if (!coLua((u.vh ? voHon(u.vh)?.ten : undefined) ?? u.hon?.ten ?? '')) continue;
    u.lua = true;
    u.mien = [...(u.mien ?? []), 'thieu'];
  }
  run.battle = b;
  beat(b, { t: 'loi', text: `${o.foes.map((f) => f.name).join(', ')} ${{ luan: 'ôm quyền vào thế.', duong: 'chặn trước mặt ngươi.', san: 'ở ngay trước mặt ngươi.', su_kien: 'ở ngay trước mặt ngươi.', tong: 'ở ngay trước mặt ngươi.', thay: 'đã bị thầy đánh trọng thương, chờ ngươi ra tay.', dai_tai: 'bước lên đài.', dau_hon: 'bước lên đài, khán đài hò reo.', tong_hs: 'ở ngay trước mặt ngươi.', phuc_kich: 'vây kín khoảng rừng, uy áp Phong Hào đè xuống.', truy_sat: 'chặn đường, mặc áo chấp pháp của Võ Hồn Điện.', khao: 'hiện ra trong Hải Thần chi quang: khảo hạch bắt đầu.', song_than: 'chờ trên bầu trời Gia Lăng Quan, thần lực tỏa khắp chiến trường.', la_sat: 'cuộn lên giữa biển máu trong thức hải, sát khí ngập trời.', ho_gia: 'giương Hải Thần Tam Xoa Kích trên bầu trời Gia Lăng Quan.' }[o.cause.by]}` });
  if (o.allies?.length) beat(b, { t: 'loi', text: `Cùng ngươi có ${o.allies.length} người: ${o.allies.map((a) => a.name).join(', ')}.` });
  if (b.uy > 0) beat(b, { t: 'loi', text: `Uy áp ${REALMS[p.realm + b.uy].n} đè xuống, đòn của ngươi nhẹ đi.` });
  hsTrangDauTran(ctx, b);
  beginRound(ctx, b);
  if (!b.end && stateOf(p, 'choang')) endTurn(ctx, b);
}

// ---------- Sát thương, trạng thái ----------

const ATTACK: SkillKind[] = ['danh', 'lien', 'doc'];
const isAttack = (s: SkillDef): boolean => ATTACK.includes(s.kind);

const powerOf = (u: Unit, s: SkillDef): number => u.power?.[s.id] ?? 1;
/** Sát thương một đòn trước dao động, bạo kích, thủ và uy chiêu. Uy nhân sau khi trừ thủ: một nửa uy là đúng một nửa hiệu quả. */
function rawHit(b: BattleState, u: Unit, t: Unit, s: SkillDef): { d: number; em: number } {
  const em = elMult(s.el ?? u.el, t.el);
  let d = u.atk * s.mult * em * (1 + (stateOf(u, 'cuong')?.v ?? 0) / 100) * (1 - (stateOf(u, 'so')?.v ?? 0) / 100);
  if (u.player) d *= 0.8 ** Math.max(0, t.realm - u.realm) * 1.5 ** b.burns;
  else if (t.player) d *= (1 + 0.15 * Math.max(0, u.realm - t.realm)) * (b.guard ? 0.6 : 1);
  return { d, em };
}
const defOf = (t: Unit, s: SkillDef): number => t.def * (1 - (s.pierce ?? 0)) * (1 - (stateOf(t, 'pha_giap')?.v ?? 0) / 100) * (1 + (stateOf(t, 'giap')?.v ?? 0) / 100);
const pastDef = (d: number, def: number): number => Math.max(d * 0.15, d - def / 2);
/** Hồi và khiên tính theo khí huyết tối đa của người nhận t (mặc định chính người ra chiêu); m = hệ số, mặc định s.mult. */
const healOf = (u: Unit, s: SkillDef, t = u, m = s.mult): number => Math.round(t.maxHp * 0.18 * m * powerOf(u, s));
const shieldOf = (u: Unit, s: SkillDef, t = u, m = s.mult): number => Math.round((u.def * 2 + t.maxHp * 0.08) * m * powerOf(u, s));
const dodge = (u: Unit): number => (stateOf(u, 'cham') ? 0 : (u.path === 'anh' ? 0.08 : u.kind === 'thu' && (BEASTS[u.beast ?? '']?.speed ?? 1) > 1.2 ? 0.08 : 0.03) + Math.min(0.1, (stateOf(u, 'toc')?.v ?? 0) / 500));
/** Tốc độ đang có (kể tăng tốc). */
const spd = (u: Unit): number => u.speed * (1 + (stateOf(u, 'toc')?.v ?? 0) / 100);

function fall(b: BattleState, u: Unit): void {
  u.hp = 0;
  beat(b, { t: 'guc', to: u.key, text: `${label(u)} ${b.lethal ? 'gục xuống' : 'không trụ nổi nữa'}.` });
  // Tái sinh: đứng dậy ngay, trạng thái xấu tan hết.
  const rise = stateOf(u, 'tai_sinh');
  if (rise) {
    u.states = u.states.filter((x) => x !== rise && !BAD_STATES.includes(x.id));
    u.hp = Math.max(1, Math.round(u.maxHp * rise.v / 100));
    beat(b, { t: 'hoi', to: u.key, v: u.hp, text: `${label(u)} được sinh cơ nâng dậy, hồi ${u.hp} khí huyết.` });
    return;
  }
  delete u.intent;
}
/** Trừ máu sau khiên; trả lượng khí huyết thật sự mất. */
function hurt(b: BattleState, u: Unit | undefined, t: Unit, dmg: number, x: Partial<BattleBeat>): number {
  // Thôn lực: nuốt một phần sức đòn, mỗi đòn hứng vào thêm 10% công (tới 60%).
  const thon = u && u !== t ? stateOf(t, 'thon_luc') : undefined;
  if (thon) {
    dmg = Math.max(1, Math.round(dmg * (1 - thon.v / 100)));
    const c = stateOf(t, 'cuong');
    if (c) { c.v = Math.min(60, c.v + 10); c.turns = Math.max(c.turns, 2); } else t.states.push({ id: 'cuong', turns: 2, v: 10 });
    beat(b, { t: 'trang_thai', to: t.key, state: 'cuong', v: stateOf(t, 'cuong')!.v, text: `${label(t)} nuốt sức đòn, khí thế dâng lên.` });
  }
  // Kim cương bất hoại (tiên thảo): sát thương từ kẻ khác giảm.
  if (t.giam && u && u !== t) dmg = Math.max(1, Math.round(dmg * (1 - t.giam)));
  const block = Math.min(t.shield, dmg), loss = Math.min(t.hp, dmg - block);
  if (block > 0) {
    t.shield -= block;
    beat(b, { t: 'khien', ...(u && { who: u.key }), to: t.key, v: -block, text: `Khiên của ${you(t)} đỡ ${block}.` });
  }
  if (loss > 0) {
    t.hp -= loss;
    const em = x.em ?? 1;
    beat(b, { t: 'mat', ...(u && { who: u.key }), to: t.key, ...x, v: loss, text: `${label(t)} mất ${loss} khí huyết${em > 1 ? ', đòn khắc hệ nặng thêm' : em < 1 ? ', đòn bị khắc hệ nhẹ bớt' : ''}${x.crit ? ', bạo kích' : ''}.` });
  }
  if (t.hp <= 0) fall(b, t);
  // Thể Tu: còn khiên thì kẻ đánh cũng đau.
  else if (u && block > 0 && t.path === 'the' && standing(u)) {
    const back = Math.max(1, Math.round(block * 0.3)), lost = Math.min(u.hp, back);
    u.hp -= lost;
    beat(b, { t: 'mat', who: t.key, to: u.key, v: lost, text: `Kình lực dội lại, ${you(u)} mất ${lost} khí huyết.` });
    if (u.hp <= 0) fall(b, u);
  }
  // Phản đòn: dội lại một phần sức đòn (cả phần khiên đỡ) cho kẻ đánh.
  const ref = u && u !== t ? stateOf(t, 'phan_don') : undefined;
  if (u && ref && standing(u) && loss + block > 0) {
    const lost = Math.min(u.hp, Math.max(1, Math.round((loss + block) * ref.v / 100)));
    u.hp -= lost;
    beat(b, { t: 'mat', who: t.key, to: u.key, v: lost, text: `Gai nhọn dội lại, ${you(u)} mất ${lost} khí huyết.` });
    if (u.hp <= 0) fall(b, u);
  }
  return loss;
}
function heal(b: BattleState, u: Unit, v: number, who = u): void {
  // Đang bị thiêu đốt: khí huyết hồi chỉ được một nửa.
  const got = Math.min(Math.round(stateOf(u, 'thieu') ? v / 2 : v), u.maxHp - u.hp);
  if (got <= 0 || u.hp <= 0) return;
  u.hp += got;
  beat(b, { t: 'hoi', who: who.key, to: u.key, v: got, text: `${label(u)} hồi ${got} khí huyết.` });
}
function shield(b: BattleState, u: Unit, v: number, who = u): void {
  const got = Math.min(Math.round(v), Math.round(u.maxHp * 0.6) - u.shield);
  if (got <= 0) return;
  u.shield += got;
  beat(b, { t: 'khien', who: who.key, to: u.key, v: got, text: `${label(u)} dựng khiên ${got}.` });
}
/** Người phe mình nhận chiêu chăm sóc: chính mình, người yếu máu nhất, hoặc cả phe. */
function careTargets(b: BattleState, u: Unit, s: SkillDef): Unit[] {
  if (!s.target) return [u];
  const side = b.units.filter((x) => x.side === u.side && standing(x));
  return s.target === 'team' ? side : [side.sort((x, y) => x.hp / x.maxHp - y.hp / y.maxHp)[0] ?? u];
}
/** Đồng đội đã gục, còn cứu được (người chơi gục là thua luôn nên không tính). */
const downOf = (b: BattleState, u: Unit): Unit[] => b.units.filter((x) => x.side === u.side && x.hp <= 0 && !x.fled && !x.player);

/** Loại trận đạo lữ đi cùng được vào đánh chung. */
const DL_CUNG: BattleCause['by'][] = ['san', 'duong', 'su_kien', 'tong', 'tong_hs', 'thay', 'song_than', 'ho_gia'];
/** Đạo lữ đang đi cùng, ở cùng chỗ, chưa có trong trận: đánh bên ngươi bằng đúng thực lực. */
function daoLuUnits(run: RunState, world: World, co: readonly Unit[]): Unit[] {
  const da = new Set(co.map((u) => u.npc));
  return Object.values(run.npcs).filter((n) => n.alive && n.daoLu !== undefined && n.diCung && !n.an && n.place === run.place && !da.has(n.id))
    .map((n, i) => ({ ...npcFoe(run, n, world), key: `l${i + 1}`, side: 'ta' as const, daoLu: true }));
}
/** Thiêu đốt do đòn của người, thú mang lửa: 25% mỗi đòn trúng, 2 lượt, mỗi lượt 15% công. */
const THIEU: SkillState = { id: 'thieu', turns: 2, v: 0.15, chance: 0.25 };
/** Võ hồn, hồn thú mang lửa (tên có Hỏa, Phượng, Viêm, Diễm, Lửa): đòn trúng gây thiêu đốt, bản thân không bị thiêu. */
export const coLua = (ten: string): boolean => /Hỏa|Phượng|Viêm|Diễm|Lửa/.test(ten);
const STATE_TEXT: Record<StateId, string> = {
  thieu: 'bị lửa bén vào người',
  doc: 'trúng độc', chay_mau: 'chảy máu không ngừng', choang: 'choáng váng', so: 'hoảng sợ, đòn yếu đi', cam: 'bị phong ấn, không vận được chiêu', cham: 'chậm lại', me: 'rơi vào mê cảnh',
  pha_giap: 'bị phá hộ thể', cuong: 'khí thế bùng lên', hoi: 'được sinh khí nuôi dưỡng', phan_than: 'tách ra phân thân',
  giap: 'hộ thể vững thêm', toc: 'thân pháp nhanh hẳn', phan_don: 'mọc gai phản đòn', thon_luc: 'vào thế thôn lực', tai_sinh: 'được sinh cơ che chở', ky_sinh: 'bị dây ký sinh bám vào',
};
/** Chiêu đánh vào tinh thần: mê hoặc, hoảng sợ, phong ấn. Hồn sư giới: đọ tinh thần lực hai bên, mỗi điểm chênh 5%. */
const MIND: readonly StateId[] = ['me', 'so', 'cam'];
export const mindK = (u: Pick<Unit, 'ttl'>, t: Pick<Unit, 'ttl'>, id: StateId): number =>
  u.ttl === undefined || t.ttl === undefined || !MIND.includes(id) ? 1 : clamp(1 + 0.05 * (u.ttl - t.ttl), 0.4, 1.6);
/** Choáng và mê xong thì có hai hiệp không dính lại; nhớ trong cd. */
const IMMUNE = 'khong';
function addState(ctx: Ctx, b: BattleState, u: Unit, t: Unit, st: SkillState, pw: number, quiet = false): void {
  if (!standing(t)) return;
  const own = !!st.self, hard = st.id === 'choang' || st.id === 'me';
  // Tiên thảo: bách độc bất xâm, băng hỏa bất xâm.
  if (!own && t.mien?.includes(st.id)) {
    beat(b, { t: 'loi', to: t.key, text: `${label(t)} không hề hấn gì.` });
    return;
  }
  if (!own && !ctx.rng.chance(st.chance * clamp(1 - 0.2 * (t.realm - u.realm), 0.2, 1.2) * mindK(u, t, st.id))) return;
  if (hard && t.cd[IMMUNE]) {
    beat(b, { t: 'loi', to: t.key, text: `${label(t)} giữ vững tâm thần.` });
    return;
  }
  if (hard) t.cd[IMMUNE] = st.turns + 2;
  const v = st.id === 'doc' || st.id === 'chay_mau' || st.id === 'ky_sinh' || st.id === 'thieu' ? Math.max(1, Math.round(u.atk * st.v * pw)) : st.id === 'hoi' ? Math.max(1, Math.round(t.maxHp * st.v * pw)) : st.v;
  // Cuồng tự lên thân: lượt đang đánh không tính.
  const turns = st.turns + (own && st.id === 'cuong' ? 1 : 0);
  const old = stateOf(t, st.id);
  if (old) {
    old.turns = Math.max(old.turns, turns);
    old.v = Math.max(old.v, st.id === 'doc' ? Math.min(old.v + v, Math.round(u.atk * 1.5)) : v);
    if (st.id === 'ky_sinh') old.by = u.key;
    // Lĩnh vực gieo lại trạng thái còn trên người: chỉ nối hạn, không báo.
    if (quiet) return;
  } else t.states.push({ id: st.id, turns, v, ...(st.id === 'ky_sinh' && { by: u.key }) });
  beat(b, { t: 'trang_thai', who: u.key, to: t.key, state: st.id, v, text: `${label(t)} ${STATE_TEXT[st.id]}.` });
}

/** Ra một chiêu. Đã kiểm được phép ở ngoài. */
function cast(ctx: Ctx, b: BattleState, u: Unit, id: string, target?: Unit): void {
  const s = SKILLS[id], { rng } = ctx, pw = powerOf(u, s);
  if (id !== 'thuong') u.last = id;
  u.mp = s.allMp ? 0 : round1(Math.max(0, u.mp - s.cost));
  if (s.cooldown) u.cd[id] = s.cooldown + 1;
  const states = [s.state, s.state2].filter((x) => x !== undefined);
  // Không đánh, không gieo gì lên địch: chiêu lên phe mình (hồi, khiên, tăng phúc, hồi sinh, lĩnh vực).
  const self = !isAttack(s) && !states.some((x) => !x.self);
  beat(b,{ t: 'chieu', who: u.key, to: self ? u.key : target?.key ?? u.key, skill: id, text: self || !target ? `${label(u)} thi triển ${skillName(u, id)}.` : id === 'thuong' ? `${label(u)} đánh ${you(target)}.` : `${label(u)} thi triển ${skillName(u, id)}${s.aoe ? '' : ` về phía ${you(target)}`}.` });
  if (s.self?.pay) {
    const v = Math.min(u.hp - 1, Math.round(u.maxHp * s.self.pay));
    if (v > 0) { u.hp -= v; beat(b, { t: 'mat', who: u.key, to: u.key, v, text: `${label(u)} trả ${v} khí huyết.` }); }
  }
  if (!self && u.player && stateOf(u, 'me') && rng.chance(0.4)) {
    beat(b, { t: 'ne', who: u.key, to: target?.key ?? u.key, text: 'Trước mắt ngươi chỉ là ảo ảnh, chiêu rơi vào khoảng không.' });
    return;
  }
  let dealt = 0;
  if (!self && target) {
    const side = b.units.filter((x) => x.side === target.side && standing(x));
    for (const t of s.aoe ? [target, ...side.filter((x) => x !== target)] : [target]) {
      if (isAttack(s) && !stateOf(t, 'phan_than') && rng.chance(dodge(t))) {
        beat(b, { t: 'ne', who: u.key, to: t.key, skill: id, text: `${label(t)} né được.` });
        continue;
      }
      let landed = !isAttack(s);
      if (isAttack(s)) for (let i = 0; i < (s.hits ?? 1) && standing(t) && u.hp > 0; i++) {
        // Mỗi đòn phá một phân thân: chiêu nhiều đòn xuyên qua được.
        const clone = stateOf(t, 'phan_than');
        if (clone) {
          if (--clone.turns <= 0) t.states = t.states.filter((x) => x !== clone);
          beat(b, { t: 'ne', who: u.key, to: t.key, skill: id, text: `${label(u)} đánh trúng phân thân của ${you(t)}.` });
          continue;
        }
        landed = true;
        const { d, em } = rawHit(b, u, t, s), crit = rng.chance(u.crit);
        const dmg = Math.max(1, Math.round(pastDef(d * rng.range(0.85, 1.15) * (crit ? 1.6 : 1), defOf(t, s)) * pw));
        dealt += hurt(b, u, t, dmg, { skill: id, em, ...(crit && { crit }) });
      }
      if (landed && u.hp > 0) for (const st of states) if (!st.self) addState(ctx, b, u, t, st, pw);
      // Võ hồn, hồn thú mang lửa: đòn trúng có thể gây thiêu đốt.
      if (landed && u.hp > 0 && u.lua) addState(ctx, b, u, t, THIEU, pw);
    }
  }
  if (u.hp <= 0) return;
  if (s.leech && dealt) heal(b, u, dealt * s.leech);
  const mine = careTargets(b, u, s);
  if (s.kind === 'hoi') for (const t of mine) heal(b, t, healOf(u, s, t), u);
  if (s.kind === 'khien') for (const t of mine) shield(b, t, shieldOf(u, s, t), u);
  if (s.cleanse) for (const t of mine) {
    const bad = t.states.filter((x) => BAD_STATES.includes(x.id));
    if (!bad.length) continue;
    t.states = t.states.filter((x) => !bad.includes(x));
    beat(b, { t: 'loi', to: t.key, text: `${label(t)} được tịnh hóa, ${bad.map((x) => STATE_NAME[x.id].toLowerCase()).join(', ')} tan biến.` });
  }
  if (s.mp) for (const t of mine) {
    const got = round1(Math.min(t.maxMp - t.mp, t.maxMp * s.mp * pw));
    if (got <= 0) continue;
    t.mp = round1(t.mp + got);
    beat(b, { t: 'loi', to: t.key, text: `${label(t)} hồi ${got} ${MP()}.` });
  }
  if (s.self?.heal) heal(b, u, u.maxHp * s.self.heal * pw);
  if (s.self?.shield) shield(b, u, u.maxHp * s.self.shield * pw);
  for (const st of states) if (st.self) for (const t of mine) addState(ctx, b, u, t, st, pw);
  if (s.revive) {
    // Ưu tiên cứu đồng đội đã gục (người khỏe nhất); không ai gục thì che chở người yếu máu nhất.
    const down = downOf(b, u).sort((x, y) => y.maxHp - x.maxHp)[0];
    if (down) {
      down.hp = Math.max(1, Math.round(down.maxHp * s.revive));
      down.shield = 0;
      down.states = [];
      beat(b, { t: 'hoi', who: u.key, to: down.key, v: down.hp, text: `${label(down)} được hồi sinh, đứng dậy với ${down.hp} khí huyết.` });
    } else addState(ctx, b, u, careTargets(b, u, { ...s, target: 'ally' })[0], { id: 'tai_sinh', turns: 3, v: Math.round(s.revive * 100), chance: 1, self: true }, pw);
  }
  if (s.field) {
    b.fields = [...(b.fields ?? []).filter((f) => f.who !== u.key), { who: u.key, skill: id, turns: s.field.turns - 1 }];
    beat(b, { t: 'loi', who: u.key, text: `Lĩnh vực ${skillName(u, id)} mở ra.` });
    fieldPulse(ctx, b, u, s);
  }
}
/** Một nhịp lĩnh vực: gieo trạng thái lên từng bên, dựng khiên / hồi cho phe mình. */
function fieldPulse(ctx: Ctx, b: BattleState, u: Unit, s: SkillDef, quiet = false): void {
  const f = s.field!, pw = powerOf(u, s);
  for (const t of b.units.filter(standing)) {
    const own = t.side === u.side, list = t === u ? f.own ?? f.ally : own ? f.ally : f.foe;
    for (const st of list ?? []) addState(ctx, b, u, t, own ? { ...st, self: true } : st, pw, quiet);
    if (own && f.shield) shield(b, t, shieldOf(u, s, t, f.shield), u);
    if (own && f.heal) heal(b, t, healOf(u, s, t, f.heal), u);
  }
}
/** Đầu hiệp: lĩnh vực còn hạn thì đập thêm một nhịp; người mở gục hoặc hết hạn thì tan. */
function fieldsTick(ctx: Ctx, b: BattleState): void {
  if (!b.fields?.length) return;
  const gone = new Set<string>();
  for (const f of b.fields) {
    const u = byKey(b, f.who);
    if (!u || !standing(u) || f.turns <= 0) {
      gone.add(f.who);
      beat(b, { t: 'loi', text: `Lĩnh vực ${skillName(u, f.skill)} tan đi.` });
      continue;
    }
    f.turns--;
    fieldPulse(ctx, b, u, SKILLS[f.skill], true);
  }
  b.fields = b.fields.filter((f) => !gone.has(f.who));
  if (!b.fields.length) delete b.fields;
}

/** Cuối lượt: độc, chảy máu, hồi; trạng thái bớt một lượt. */
function tick(b: BattleState, u: Unit): void {
  for (const s of [...u.states]) {
    if (!standing(u)) return;
    if (s.id === 'doc' || s.id === 'chay_mau' || s.id === 'ky_sinh' || s.id === 'thieu') {
      const v = Math.min(u.hp, s.v);
      u.hp -= v;
      beat(b, { t: 'mat', to: u.key, v, state: s.id === 'ky_sinh' ? 'chay_mau' : s.id, text: `${label(u)} ${s.id === 'doc' ? 'bị độc ăn mòn' : s.id === 'ky_sinh' ? 'bị dây ký sinh hút' : s.id === 'thieu' ? 'bị lửa thiêu' : 'mất máu'}, mất ${v} khí huyết.` });
      const by = s.id === 'ky_sinh' ? byKey(b, s.by) : undefined;
      if (by && standing(by)) heal(b, by, v);
      if (u.hp <= 0) fall(b, u);
    } else if (s.id === 'hoi') heal(b, u, s.v);
    if (s.id !== 'phan_than') s.turns--;
  }
  u.states = u.states.filter((s) => s.turns > 0);
}

// ---------- Nhịp trận ----------

function checkEnd(ctx: Ctx, b: BattleState): boolean {
  if (!b.end) {
    if (me(b).hp <= 0) finish(ctx, b, 'thua');
    else if (!foesOf(b).length) finish(ctx, b, 'thang');
  }
  return !!b.end;
}
const END_TEXT: Record<BattleEnd, string> = { thang: 'Ngươi thắng.', thua: 'Ngươi thua.', thoat: 'Ngươi thoát thân.', hoa: 'Hai bên kiệt sức, đành bỏ dở.' };
function finish(ctx: Ctx, b: BattleState, end: BattleEnd): void {
  b.end = end;
  for (const u of b.units) delete u.intent;
  if (end === 'thang') b.spoils = spoilsOf(ctx, b);
  beat(b, { t: 'het', text: END_TEXT[end] });
}

/** Địch ra tay trước người chơi: nhanh hơn 1,5 lần, hoặc người chơi bị chậm. */
function early(b: BattleState): Unit[] {
  const p = me(b), slow = !!stateOf(p, 'cham');
  return foesOf(b).filter((f) => !stateOf(f, 'cham') && (slow || spd(f) > spd(p) * 1.5)).sort(faster);
}
const faster = (a: Unit, b: Unit): number => Number(!!stateOf(a, 'cham')) - Number(!!stateOf(b, 'cham')) || spd(b) - spd(a) || (a.key < b.key ? -1 : 1);

function beginRound(ctx: Ctx, b: BattleState): void {
  if (b.tru && b.round >= b.tru) { finish(ctx, b, 'thang'); return; } // trụ đủ số hiệp
  if (b.round >= MAX_ROUNDS) { finish(ctx, b, 'hoa'); return; }
  b.round++;
  b.used = [];
  b.acted = [];
  delete b.itemUsed;
  delete b.guard;
  for (const u of b.units) if (standing(u)) {
    if (b.round > 1) u.mp = round1(Math.min(u.maxMp, u.mp + u.regen));
    for (const k of Object.keys(u.cd)) if (--u.cd[k] <= 0) delete u.cd[k];
  }
  beat(b, { t: 'hiep', v: b.round, text: `Hiệp ${b.round}.` });
  fieldsTick(ctx, b);
  if (checkEnd(ctx, b)) return;
  for (const f of foesOf(b)) f.intent = pickIntent(ctx, b, f);
  for (const f of early(b)) {
    if (!standing(f)) continue;
    foeTurn(ctx, b, f);
    b.acted.push(f.key);
    if (checkEnd(ctx, b)) return;
  }
}
/** Người chơi hết lượt: địch còn lại đi, rồi sang hiệp. Đang choáng thì hiệp ấy mất luôn. */
function endTurn(ctx: Ctx, b: BattleState): void {
  const p = me(b);
  do {
    if (stateOf(p, 'choang')) beat(b, { t: 'loi', to: p.key, text: 'Ngươi choáng váng, không ra tay được.' });
    tick(b, p);
    if (checkEnd(ctx, b)) return;
    // Đồng đội ra tay ngay sau người chơi, rồi tới địch.
    for (const a of alliesOf(b).sort(faster)) {
      allyTurn(ctx, b, a);
      if (checkEnd(ctx, b)) return;
    }
    for (const f of foesOf(b).sort(faster)) {
      if (b.acted.includes(f.key) || !standing(f)) continue;
      foeTurn(ctx, b, f);
      if (checkEnd(ctx, b)) return;
    }
    beginRound(ctx, b);
  } while (!b.end && stateOf(p, 'choang'));
}

/** Đồng đội còn đứng (phe ta, không phải người chơi). */
const alliesOf = (b: BattleState): Unit[] => b.units.filter((u) => u.side === 'ta' && !u.player && standing(u));
/** Mục tiêu của địch theo định vị: hàng trước còn đứng hứng phần lớn đòn, hàng sau chỉ lộ ra khi hàng trên đã gục. */
function foeTarget(ctx: Ctx, b: BattleState): Unit {
  const list = b.units.filter((u) => u.side === 'ta' && standing(u)), top = Math.min(...list.map((u) => u.row ?? 1));
  return ctx.rng.weighted(list, (u) => [6, 2, 1][Math.min(2, (u.row ?? 1) - top)]) ?? me(b);
}
/** Lượt của đồng đội: chọn chiêu như địch, đánh kẻ địch yếu máu nhất. */
function allyTurn(ctx: Ctx, b: BattleState, u: Unit): void {
  if (stateOf(u, 'choang')) beat(b, { t: 'loi', to: u.key, text: `${u.name} choáng váng, không ra tay được.` });
  else {
    const t = [...foesOf(b)].sort((x, y) => x.hp / x.maxHp - y.hp / y.maxHp)[0];
    if (t) cast(ctx, b, u, pickSkill(ctx, b, u, t), t);
  }
  if (standing(u)) tick(b, u);
}

const foeCan = (u: Unit, id: string): boolean => id === 'thuong' || (u.mp >= SKILLS[id].cost && !u.cd[id] && !stateOf(u, 'cam') && !(SKILLS[id].self?.pay && u.hp <= u.maxHp * SKILLS[id].self!.pay! * 2));

/** Chọn chiêu cho người do máy điều khiển (địch, đồng đội) khi đánh mục tiêu t. */
function pickSkill(ctx: Ctx, b: BattleState, u: Unit, t: Unit): string {
  return ctx.rng.weighted(['thuong', ...u.skills.filter((x) => foeCan(u, x))], (x) => {
    const s = SKILLS[x], group = careTargets(b, u, s), low = Math.min(...group.map((g) => g.hp / g.maxHp));
    if (x === 'thuong') return 0.6;
    if (s.kind === 'hoi') return low < 0.5 ? 6 : 0;
    if (s.kind === 'khien') return group.every((g) => g.shield > 0) ? 0 : low < 0.6 ? 2.5 : 1;
    if (s.kind === 'linh_vuc') return b.fields?.some((f) => f.who === u.key) ? 0 : 3;
    if (s.kind === 'ho_tro') {
      if (s.revive) return downOf(b, u).length ? 8 : low < 0.4 && !group.some((g) => stateOf(g, 'tai_sinh')) ? 3 : 0;
      if (s.cleanse) return group.some((g) => g.states.some((y) => BAD_STATES.includes(y.id))) ? 3 : 0;
      return s.mp && u.mp < u.maxMp * 0.4 ? 2 : 0;
    }
    if (s.kind === 'trang_thai') return stateOf(s.state!.self ? u : t, s.state!.id) ? 0 : 1.2;
    return s.ult ? 4 : s.mult * (s.hits ?? 1) + (s.state && !stateOf(t, s.state.id) ? 0.4 : 0);
  })!;
}
function pickIntent(ctx: Ctx, b: BattleState, u: Unit): { skill: string; target: string } {
  // Không có đồng đội thì không gieo thêm: trận một người giữ đúng dãy ngẫu nhiên như trước.
  const t = alliesOf(b).length ? foeTarget(ctx, b) : me(b);
  return { skill: pickSkill(ctx, b, u, t), target: t.key };
}

function foeTurn(ctx: Ctx, b: BattleState, u: Unit): void {
  const { rng } = ctx, p = me(b);
  const intent = u.intent;
  delete u.intent;
  if (stateOf(u, 'choang')) beat(b, { t: 'loi', to: u.key, text: `${u.name} choáng váng, không ra tay được.` });
  else {
    const others = foesOf(b).filter((x) => x !== u);
    const lost = stateOf(u, 'me') ? rng.next() : 1;
    if (others.length && lost < 0.5) cast(ctx, b, u, 'thuong', rng.pick(others)!);
    else if (lost < 0.7) beat(b, { t: 'loi', to: u.key, text: `${u.name} lạc trong ảo cảnh, vung tay vào hư không.` });
    else {
      // Mục tiêu đã định mà gục rồi thì đổi sang người khác còn đứng bên phe ta.
      const t = byKey(b, intent?.target);
      cast(ctx, b, u, intent && foeCan(u, intent.skill) ? intent.skill : 'thuong', t && t.side === 'ta' && standing(t) ? t : alliesOf(b).length ? foeTarget(ctx, b) : p);
    }
  }
  if (standing(u)) tick(b, u);
}

// ---------- Thao tác của người chơi ----------

/** Lý do không dùng được chiêu. */
export function canUse(run: RunState, id: string): string | undefined {
  const b = run.battle, s = SKILLS[id];
  if (!b) return 'Không ở trong trận.';
  const p = me(b);
  if (b.end) return 'Trận đã kết thúc.';
  if (!s || (id !== 'thuong' && !p.skills.includes(id))) return 'Chưa học chiêu này.';
  if (b.used.includes(id)) return 'Đã dùng trong hiệp này.';
  if (id !== 'thuong' && stateOf(p, 'cam')) return 'Đang bị câm lặng.';
  if (p.cd[id]) return `Còn nghỉ ${p.cd[id]} hiệp.`;
  if (id === 'dung_hop' && !b.units.some((u) => u.daoLu && standing(u))) return 'Đạo lữ đã gục, không dung hợp được.';
  if (p.mp < s.cost) return `Không đủ ${MP()}.`;
  if (s.self?.pay && p.hp <= Math.round(p.maxHp * s.self.pay)) return 'Không đủ khí huyết.';
  return undefined;
}
export function burnCost(run: RunState): number {
  return Math.max(1, Math.round(REALMS[run.player.realm].life * 0.012 * ((run.battle?.burns ?? 0) + 1)));
}
/** Lý do không đốt thọ được. */
export function burnBlock(run: RunState): string | undefined {
  const b = run.battle;
  if (!b || b.end) return 'Trận đã kết thúc.';
  if (b.burns >= MAX_BURNS) return 'Đã đốt thọ ba lần.';
  if (lifespan(run.player) - age(run) - b.burnYears <= burnCost(run)) return 'Thọ nguyên không đủ.';
  return undefined;
}
export const canUy = (run: RunState): boolean => !!run.battle && !run.battle.end && run.battle.uy <= -2;
const mainFoe = (b: BattleState): Unit | undefined => foesOf(b).sort((x, y) => y.realm - x.realm || y.maxHp - x.maxHp)[0];
export function fleeChance(run: RunState): number {
  const b = need(run), f = mainFoe(b);
  if (b.noFlee) return 0;
  return clamp(0.45 + (run.player.stats.khi - 10) * 0.02 - 0.1 * ((f?.realm ?? 0) - run.player.realm) + (f && f.hp / f.maxHp < 0.3 ? 0.1 : 0) + (coCanh(run.player) ? FLEE_CANH : 0), 0.05, 0.95);
}
/** Công dụng trong trận, đã tính dược lực theo cảnh giới. Hồn đạo khí đang đeo bắn được thì coi như vật một phát mỗi trận. */
function fightUse(run: RunState, id: string): NonNullable<(typeof ITEMS)[number]['fight']> | undefined {
  const it = ITEM.get(id), sung = it?.trang?.dmg && dangMac(run.player, id) ? { dmg: it.trang.dmg, aoe: !!it.trang.aoe } : undefined;
  if (sung) return sung;
  const f = it?.fight, k = potency(id, run.player.realm);
  return f && { ...f, ...(f.heal && { heal: f.heal * k }), ...(f.shield && { shield: f.shield * k }), ...(f.mp && { mp: f.mp * k }) };
}
export function battleItems(run: RunState): { id: string; n: number }[] {
  const used = run.battle?.sung ?? [];
  return [
    ...ITEMS.filter((i) => i.fight && run.player.bag[i.id] > 0).map((i) => ({ id: i.id, n: run.player.bag[i.id] })),
    ...sungList(run.player).filter((i) => !used.includes(i.id)).map((i) => ({ id: i.id, n: 1 })),
  ];
}
/** Đầu trận: hồn đạo khí hộ thân dựng khiên; trận sinh tử thì Tụ Tiễn tự bắn một phát vào kẻ mạnh nhất. */
function hsTrangDauTran(ctx: Ctx, b: BattleState): void {
  const p = ctx.run.player, u = me(b);
  if (!p.hs) return;
  const m = p.hs.trang ? trangMods(p) : undefined;
  if (m?.shield) { beat(b, { t: 'loi', who: u.key, text: 'Hồn đạo khí hộ thân sáng lên.' }); shield(b, u, u.maxHp * m.shield); }
  const tt = ITEM.get('hs_tu_tien');
  if (b.lethal && tt?.truoc && p.bag[tt.id] > 0) {
    const t = foesOf(b).sort((x, y) => y.realm - x.realm || y.hp - x.hp)[0];
    if (!t) return;
    giveItem(ctx, tt.id, -1);
    beat(b, { t: 'loi', who: u.key, text: `Tụ Tiễn trong tay áo ngươi bắn ra trước khi ${t.name} kịp động.` });
    hurt(b, u, t, Math.max(1, Math.round(pastDef(u.atk * tt.truoc * fade(p.realm), t.def))), {});
  }
}
/** Ước lượng một chiêu lên MỘT mục tiêu (chưa kể dao động, bạo kích, khiên): sát thương, lượng hồi hoặc khiên. */
export function estimate(run: RunState, u: Unit, id: string, target?: Unit | string): { v: number; em: number; kind: SkillKind } {
  const b = need(run), s = SKILLS[id];
  const t = (typeof target === 'string' ? byKey(b, target) : target) ?? (u.side === 'ta' ? foesOf(b)[0] : me(b));
  if (s.kind === 'hoi') return { v: healOf(u, s), em: 1, kind: s.kind };
  if (s.kind === 'khien') return { v: shieldOf(u, s), em: 1, kind: s.kind };
  if (!t || !isAttack(s)) return { v: 0, em: 1, kind: s.kind };
  const { d, em } = rawHit(b, u, t, s);
  return { v: Math.max(1, Math.round(pastDef(d, defOf(t, s)) * powerOf(u, s))) * (s.hits ?? 1), em, kind: s.kind };
}
/** Thần thức thấy được gì của đòn sắp tới. Hơn hai cảnh giới thì mịt mờ; hơn một thì cần thần thức mới lường được sức. */
export function intentView(run: RunState, u: Unit, _world?: World): { known: boolean; name?: string; dmg?: number; kind?: string; target?: string } | undefined {
  if (!run.battle || run.battle.end || !u.intent || !standing(u) || stateOf(u, 'choang')) return undefined;
  const gap = u.realm - run.player.realm;
  if (gap >= 2) return { known: false };
  const id = foeCan(u, u.intent.skill) ? u.intent.skill : 'thuong', e = estimate(run, u, id);
  return { known: true, name: skillName(u, id), kind: e.kind, ...(u.intent.target && { target: u.intent.target }), ...(run.player.stats.than >= 9 + gap * 3 && isAttack(SKILLS[id]) && { dmg: e.v }) };
}
/** Thứ tự ra tay trong hiệp: địch đã đi trước, người chơi, địch còn lại. */
export function order(run: RunState): string[] {
  const b = need(run);
  return [...b.acted.filter((k) => standing(byKey(b, k)!)), me(b).key, ...foesOf(b).filter((f) => !b.acted.includes(f.key)).sort(faster).map((f) => f.key)];
}

export function battleAct(ctx: Ctx, act: BattleAct): void {
  const { run } = ctx, b = need(run), p = me(b);
  if (act.do === 'dong') {
    if (!b.end) throw new PlayerError('Trận chưa xong.');
    settle(ctx, b);
    return;
  }
  if (b.end) throw new PlayerError('Trận đã kết thúc.');
  switch (act.do) {
    case 'chieu': {
      const why = canUse(run, act.id);
      if (why) throw new PlayerError(why);
      const pick = byKey(b, act.target);
      cast(ctx, b, p, act.id, pick && pick.side === 'dich' && standing(pick) ? pick : foesOf(b)[0]);
      b.used.push(act.id);
      checkEnd(ctx, b);
      break;
    }
    case 'vat': {
      const use = fightUse(run, act.id);
      if (!use) throw new PlayerError('Vật này không dùng được trong trận.');
      if (b.itemUsed) throw new PlayerError('Mỗi hiệp chỉ dùng một vật.');
      if (!(run.player.bag[act.id] > 0)) throw new PlayerError('Không có vật này.');
      if (use.heal && !use.shield && !use.clear && !use.giai && p.hp >= p.maxHp) throw new PlayerError('Khí huyết đang đầy.');
      if (use.mp && !use.heal && p.mp >= p.maxMp) throw new PlayerError(`${MP()[0].toUpperCase()}${MP().slice(1)} đang đầy.`);
      // Hồn đạo khí đang đeo: mỗi trận một phát, không mất vật.
      const sung = !!ITEM.get(act.id)?.trang?.dmg;
      if (sung) {
        if ((b.sung ?? []).includes(act.id)) throw new PlayerError('Trận này đã bắn rồi.');
        (b.sung ??= []).push(act.id);
      } else giveItem(ctx, act.id, -1);
      b.itemUsed = true;
      beat(b, { t: 'loi', who: p.key, text: `Ngươi ${sung ? 'kích hoạt' : use.dmg ? 'ném' : 'dùng'} ${ITEM.get(act.id)!.name.toLowerCase()}.` });
      if (use.heal) heal(b, p, p.maxHp * use.heal);
      if (use.shield) shield(b, p, p.maxHp * use.shield);
      if (use.mp) p.mp = round1(Math.min(p.maxMp, p.mp + p.maxMp * use.mp));
      if (use.clear) p.states = p.states.filter((s) => !['so', 'me', 'cam'].includes(s.id));
      if (use.giai) p.states = p.states.filter((s) => s.id !== 'doc');
      if (use.dmg) {
        // Ám khí nhạt dần theo cảnh giới như vũ khí thường; hồn đạo khí thì không.
        const pick = byKey(b, act.target), k = use.dmg * (sung || use.nguyen ? 1 : fade(run.player.realm));
        const targets = use.aoe ? foesOf(b) : [pick && pick.side === 'dich' && standing(pick) ? pick : foesOf(b)[0]];
        for (const t of targets) {
          if (!t || !standing(t)) continue;
          hurt(b, p, t, Math.max(1, Math.round(pastDef(p.atk * k, t.def))), {});
          if (use.doc && standing(t)) addState(ctx, b, p, t, { id: 'doc', turns: 3, v: use.docV ?? 0.3, chance: 1 }, 1);
        }
        checkEnd(ctx, b);
      }
      break;
    }
    case 'dieu_tuc':
      if (b.used.length) throw new PlayerError('Đã ra chiêu, không điều tức được nữa.');
      p.mp = round1(Math.min(p.maxMp, p.mp + p.maxMp * 0.35));
      b.guard = true;
      beat(b, { t: 'loi', who: p.key, skill: 'dieu_tuc', text: `Ngươi thủ thế điều tức, ${MP()} dâng lại, đòn tới bớt nặng.` });
      endTurn(ctx, b);
      break;
    case 'dot_tho': {
      const why = burnBlock(run), y = burnCost(run);
      if (why) throw new PlayerError(why);
      b.burns++;
      b.burnYears += y;
      p.mp = p.maxMp;
      beat(b, { t: 'loi', who: p.key, v: y, text: `Ngươi thiêu đốt ${y} năm thọ nguyên, huyết khí bùng lên.` });
      break;
    }
    case 'uy_ap':
      if (!canUy(run)) throw new PlayerError('Cảnh giới chưa đủ để áp đảo.');
      beat(b, { t: 'loi', who: p.key, text: `Ngươi phóng uy áp ${REALMS[p.realm].n}.` });
      for (const f of foesOf(b)) { f.fled = true; beat(b, { t: 'chay', who: f.key, text: `${f.name} bỏ chạy.` }); }
      checkEnd(ctx, b);
      break;
    case 'thoat':
      if (b.noFlee) throw new PlayerError('Không có đường thoát.');
      if (ctx.rng.chance(fleeChance(run))) {
        beat(b, { t: 'chay', who: p.key, text: b.cause.by === 'luan' ? 'Ngươi nhảy khỏi vòng chiến, chịu thua.' : 'Ngươi tìm được kẽ hở, thoát ra ngoài.' });
        finish(ctx, b, 'thoat');
      } else {
        beat(b, { t: 'loi', who: p.key, text: 'Ngươi định thoát thân nhưng bị chặn lại.' });
        endTurn(ctx, b);
      }
      break;
    case 'het_luot': endTurn(ctx, b); break;
    case 'may': autoRound(ctx, b); break;
    case 'nhanh': while (!b.end) autoRound(ctx, b); break;
    default: act satisfies never;
  }
}

// ---------- Máy đánh giúp ----------

function autoRound(ctx: Ctx, b: BattleState): void {
  const at = b.round;
  for (let i = 0; !b.end && b.round === at; i++) battleAct(ctx, i < 20 ? autoAct(ctx.run) : { do: 'het_luot' });
}

/** Máu mất dần một chiêu gây ra. */
const dotOf = (u: Unit, s: SkillDef): number => [s.state, s.state2].reduce((a, st) => a + (st && (st.id === 'doc' || st.id === 'chay_mau') ? u.atk * st.v * st.turns * powerOf(u, s) : 0), 0);
/** Thao tác máy chọn; không rút ngẫu nhiên. */
export function autoAct(run: RunState): BattleAct {
  const b = need(run), p = me(b), foes = foesOf(b), low = p.hp / p.maxHp;
  // Đi săn thì không doạ con mồi chạy mất.
  if (canUy(run) && b.cause.by !== 'san' && b.cause.by !== 'thay') return { do: 'uy_ap' };
  const usable = p.skills.filter((id) => !canUse(run, id)), by = (kind: SkillKind) => usable.filter((id) => SKILLS[id].kind === kind);
  const hit = (id: string, t: Unit) => Math.min(estimate(run, p, id, t).v, t.hp + t.shield);
  const attacks = usable.filter((id) => isAttack(SKILLS[id]));
  const plain = !canUse(run, 'thuong');

  // Dồn hết sức hiệp này thì hạ được cả bọn không?
  let mp = p.mp, reach = plain ? estimate(run, p, 'thuong', foes[0]).v : 0;
  for (const id of [...attacks].sort((x, y) => estimate(run, p, y, foes[0]).v / SKILLS[y].cost - estimate(run, p, x, foes[0]).v / SKILLS[x].cost)) {
    if (SKILLS[id].cost > mp) continue;
    mp -= SKILLS[id].cost;
    reach += SKILLS[id].aoe ? foes.reduce((a, f) => a + hit(id, f), 0) : estimate(run, p, id, foes[0]).v;
  }
  const left = foes.reduce((a, f) => a + f.hp + f.shield, 0), winning = reach * 0.9 >= left;

  const coming = foes.reduce((a, f) => {
    if (b.acted.includes(f.key) || stateOf(f, 'choang') || !f.intent) return a;
    const id = foeCan(f, f.intent.skill) ? f.intent.skill : 'thuong';
    return a + (isAttack(SKILLS[id]) ? estimate(run, f, id).v * (stateOf(f, 'me') ? 0.4 : 1) : 0);
  }, 0) * (stateOf(p, 'phan_than') ? 0.4 : 1) + p.states.reduce((a, s) => a + (s.id === 'doc' || s.id === 'chay_mau' ? s.v : 0), 0);
  const net = Math.max(0, coming - p.shield), danger = net >= p.hp * 0.9;

  if (!winning) {
    // Rút: sắp gục mà địch còn khoẻ, hoặc nhìn là biết không phải đối thủ.
    const weak = low < 0.35 && (danger || left / foes.reduce((a, f) => a + f.maxHp, 0) > low + 0.3);
    const pace = estimate(run, p, 'thuong', foes[0]).v + (p.mp / 4 + p.regen) * Math.max(0, ...p.skills.filter((id) => isAttack(SKILLS[id])).map((id) => (estimate(run, p, id, foes[0]).v + dotOf(p, SKILLS[id])) / SKILLS[id].cost));
    const hopeless = net > 0 && (p.hp + p.shield) / net < 0.28 * left / pace;
    const free = b.lethal && !b.noFlee && !b.used.length;
    // Còn khoẻ mà đã thấy không lại thì chạy ngay, khỏi phí vật.
    if (free && hopeless && !danger && low > 0.5) return { do: 'thoat' };
    if (!b.itemUsed) {
      const own = (base: string) => bestOf(run.player.bag, base, p.realm), hoi = own('hoi'), bua = own('bua'), thao = own('thao'), tinh = own('tinh');
      if ((danger || low < 0.35) && hoi && p.hp + p.maxHp * fightUse(run, hoi)!.heal! * 0.6 <= p.maxHp) return { do: 'vat', id: hoi };
      if ((danger || net > p.maxHp * 0.3) && bua) return { do: 'vat', id: bua };
      if (low < 0.4 && thao) return { do: 'vat', id: thao };
      if (tinh && (stateOf(p, 'cam') || stateOf(p, 'me'))) return { do: 'vat', id: tinh };
    }
    const help = by('ho_tro'), mates = b.units.filter((x) => x.side === 'ta' && standing(x));
    const raise = help.find((id) => SKILLS[id].revive && (downOf(b, p).length || (low < 0.35 && danger && !stateOf(p, 'tai_sinh'))));
    if (raise) return { do: 'chieu', id: raise };
    const cure = by('hoi').find((id) => (p.hp + estimate(run, p, id).v * 0.8 <= p.maxHp && low < 0.65) || (SKILLS[id].target && mates.some((x) => x.hp / x.maxHp < 0.45)));
    if (cure) return { do: 'chieu', id: cure };
    const wall = by('khien').find((id) => net > p.maxHp * 0.1 && p.shield < estimate(run, p, id).v);
    if (wall) return { do: 'chieu', id: wall };
    const clean = help.find((id) => SKILLS[id].cleanse && mates.some((x) => x.states.some((y) => BAD_STATES.includes(y.id) && y.id !== 'cham')));
    if (clean) return { do: 'chieu', id: clean };
    const refill = help.find((id) => SKILLS[id].mp && p.mp < p.maxMp * 0.3);
    if (refill) return { do: 'chieu', id: refill };
    const field = by('linh_vuc').find(() => !b.fields?.some((f) => f.who === p.key));
    if (field) return { do: 'chieu', id: field };
    const clone = [...usable].sort((x, y) => +!!SKILLS[y].ult - +!!SKILLS[x].ult)
      .find((id) => [SKILLS[id].state, SKILLS[id].state2].some((x) => x?.id === 'phan_than') && (SKILLS[id].ult || !stateOf(p, 'phan_than')) && net > p.maxHp * 0.1);
    if (clone) return { do: 'chieu', id: clone, target: mainFoe(b)!.key };
    if (free && (weak || hopeless)) return { do: 'thoat' };
    if (!b.used.length && !attacks.length && p.skills.length && p.mp < p.maxMp * 0.35 && left > estimate(run, p, 'thuong', foes[0]).v * 1.5) return { do: 'dieu_tuc' };
    const boost = by('trang_thai').find((id) => {
      const s = SKILLS[id].state!, had = stateOf(s.self ? p : mainFoe(b)!, s.id);
      // Đã có trạng thái ấy nhưng chiêu này mạnh hơn hẳn, hoặc kèm khiên lúc khiên đã mỏng (chân thân), thì vẫn đáng dùng.
      const better = !had || (s.self && s.v >= had.v + 10) || (!!SKILLS[id].self?.shield && p.shield < p.maxHp * SKILLS[id].self!.shield! * 0.3);
      return s.id !== 'phan_than' && better && (!SKILLS[id].self?.pay || low > 0.35);
    });
    if (boost) return { do: 'chieu', id: boost, target: mainFoe(b)!.key };
  }
  // Đòn thường đủ kết liễu thì khỏi phí linh lực.
  const easy = plain && foes.find((f) => estimate(run, p, 'thuong', f).v * 0.85 >= f.hp + f.shield);
  if (easy) return { do: 'chieu', id: 'thuong', target: easy.key };
  let best: { id: string; t: Unit; v: number } | undefined;
  for (const id of attacks) {
    const s = SKILLS[id];
    if (s.self?.pay && low < 0.3 && !s.leech && !winning) continue;
    for (const t of foes) {
      let v = s.aoe ? foes.reduce((a, f) => a + hit(id, f), 0) : hit(id, t);
      for (const st of [s.state, s.state2]) if (st && !winning) {
        const n = s.aoe ? foes.length : 1;
        if (st.id === 'doc' || st.id === 'chay_mau') v += Math.min(p.atk * st.v * st.turns * powerOf(p, s), t.hp) * n * 0.8;
        else if (!stateOf(st.self ? p : t, st.id)) v += p.atk * 0.3 * st.chance * n;
      }
      v *= estimate(run, p, id, t).v >= t.hp + t.shield ? 1.4 : 1 + 0.2 * (1 - t.hp / t.maxHp);
      v /= s.cost + 3;
      if (!best || v > best.v) best = { id, t, v };
    }
  }
  // Phân thân của địch: lấy đòn thường mà phá.
  if (best && plain && stateOf(best.t, 'phan_than')) return { do: 'chieu', id: 'thuong', target: best.t.key };
  if (best) return { do: 'chieu', id: best.id, target: best.t.key };
  if (plain) return { do: 'chieu', id: 'thuong', target: [...foes].sort((x, y) => x.hp - y.hp)[0].key };
  return { do: 'het_luot' };
}

// ---------- Kết trận ----------

/** Tu vi khi hạ một kẻ hoang cùng cảnh giới; cân với huntYears trong game.ts để săn cùng sức lời ngang bế quan. */
const WILD_EXP = 0.0095;
/** Trần tu vi nhờ luận bàn trong mỗi nhịp cảnh giới (ít nhất một năm). */
export const SPAR_CAP = 0.02;
/** Luận bàn chỉ học được từ người ngang cảnh giới trở lên. */
function sparExp(run: RunState, d: number): number {
  const term = Math.floor(run.year / Math.max(1, REALMS[run.player.realm].turn));
  const had = run.flags.luanKy === term ? Number(run.flags.luanTv) : 0;
  const got = d < 0 ? 0 : round4(Math.max(0, Math.min(d > 0 ? 0.015 : 0.01, SPAR_CAP - had)));
  if (got) Object.assign(run.flags, { luanKy: term, luanTv: round4(had + got) });
  return got;
}
const round4 = (x: number): number => Math.round(x * 1e4) / 1e4;

/** Địch kém người chơi một cảnh giới thì của rơi chỉ còn chừng này, kém nữa thì bớt tiếp. */
export const LOW_LOOT = 0.2;
/** Tu sĩ bại trận rơi bản chép tay của đúng chiêu vừa dùng. */
export const BOOK_DROP = 0.12;
function spoilsOf(ctx: Ctx, b: BattleState): NonNullable<BattleState['spoils']> {
  const { rng, run } = ctx, foes = b.units.filter((u) => u.side === 'dich'), share = foes.length ** -0.35;
  const items: Record<string, number> = {}, drop = (id: string, p: number) => { if (rng.chance(p)) items[id] = (items[id] ?? 0) + 1; };
  const books = () => { for (const f of foes) { const book = f.kind === 'nguoi' && !f.fled && f.last ? skillBook(f.last) : undefined; if (book) drop(book.id, BOOK_DROP); } };
  if (b.cause.by === 'su_kien') {
    if (b.lethal) books();
    return { stones: 0, exp: 0.02, items: Object.entries(items) };
  }
  // Hồn thú chỉ để lại hồn hoàn (settle), không linh thạch, nguyên liệu, tu vi.
  if (foes.every((f) => f.hon)) return { stones: 0, exp: 0, items: [] };
  if (!b.lethal) return { stones: 0, exp: sparExp(run, foes[0].realm - run.player.realm), items: [] };
  const hunt = b.cause.by === 'san' || b.cause.by === 'tong';
  let stones = 0, exp = 0;
  for (const f of foes) {
    // Hồn thú không rơi linh thạch, nguyên liệu, tu vi: thứ quý là hồn hoàn (xem settle).
    if (f.fled || f.hon) continue;
    const d = f.realm - run.player.realm, gap = clamp(1 + d * 0.6, 0.2, 2), grade = gradeOf(f.realm), low = LOW_LOOT ** Math.max(0, -d);
    // Linh thạch theo cỡ kẻ địch, không theo cảnh giới người chơi.
    stones += (f.kind === 'thu' ? rng.range(4, 7) : rng.range(6, 11)) * unitOf(f.realm) * share * low;
    // Kẻ kém thì học được rất ít; bị kẻ kém chặn đường thì không được gì.
    if (d >= 0 || hunt) exp += WILD_EXP * (d >= 0 ? gap : d === -1 ? 0.15 : 0) * share;
    if (f.kind === 'thu') { drop(gradeId('thao', grade), 0.4 * low); drop(gradeId('khoang', grade), 0.35 * low); }
    else if (rng.chance(0.15 * low)) drop(gradeId(rng.pick(['hoi', 'bua', 'tinh'])!, grade), 1);
  }
  books();
  return { stones: Math.round(stones), exp: round4(exp), items: Object.entries(items) };
}

/** Nhánh thất bại còn áp gì khi trận không kết thúc bằng thất bại thật như truyện kể. */
function failEffects(b: BattleState, end: BattleEnd, c: Choice): Effect[] {
  const left = (c.failure ?? []).filter((e) => e.do !== 'injury');
  if (end === 'thua' && !b.lethal) return left;
  // Thoát, hoà, hoặc gục mà giữ được mạng: chỉ còn cái giá. Giữ được mạng thì đã mất linh thạch rồi, không trừ nữa. Cờ và hẹn có cả ở nhánh thành là phần lợi; riêng nhánh bại là hậu quả.
  const won = (x: Effect) => (c.success ?? []).some((e) => e.do === x.do && 'id' in e && 'id' in x && e.id === x.id);
  return left.filter((e) => {
    switch (e.do) {
      case 'say': case 'log': case 'reveal': case 'rare': case 'book': case 'scar': return false;
      case 'demon': return e.add > 0;
      case 'flag': case 'later': return !won(e);
      case 'time': case 'die': case 'boneRob': case 'boneGive': return true;
      case 'pay': return e.add < 0 && end !== 'thua';
      default: return e.add < 0;
    }
  });
}

/** Đóng trận: áp thương thế, phần thưởng, rồi nối lại chuyện đã gây ra nó. */
function settle(ctx: Ctx, b: BattleState): void {
  const { run } = ctx, p: Player = run.player, u = me(b), end = b.end!, cause = b.cause;
  const foe = b.units.find((x) => x.side === 'dich')!.name.replace(/ \d$/, ''), hp = u.hp / u.maxHp;
  delete run.battle;
  const def = cause.by === 'su_kien' ? ctx.events.get(cause.event) : undefined;
  const c = cause.by === 'su_kien' ? def?.choices[cause.choice] : undefined;
  const result = end === 'thang' ? (hp < 0.35 && c?.partial ? 'partial' : 'success') : 'failure';
  const act = cause.by === 'su_kien' ? { npc: cause.npc, npc2: cause.npc2, from: cause.from } : {};
  ctx.outcome = {
    title: def ? fill(ctx, def.title, act) : { san: p.hs ? 'Săn hồn thú' : 'Săn yêu', duong: 'Bị chặn đường', luan: 'Luận bàn', su_kien: 'Giao chiến', tong: 'Việc tông', thay: 'Thầy dẫn đi săn', dai_tai: `Đại tái: ${VONG[cause.by === 'dai_tai' ? cause.vong : 0]}`, dau_hon: 'Đấu hồn trường', tong_hs: cause.by === 'tong_hs' && cause.viec === 'khao' ? 'Khảo hạch' : 'Việc tông', phuc_kich: 'Phục kích ở Tinh Đấu', truy_sat: 'Võ Hồn Điện truy sát', khao: `Khảo thứ ${cause.by === 'khao' ? cause.so : 0} của Hải Thần`, song_than: `Song Thần Chi Chiến, trận ${cause.by === 'song_than' ? cause.tran : 1}`, la_sat: 'Thức hải của Giáo Hoàng', ho_gia: 'Song Thần Chi Chiến' }[cause.by],
    choice: c?.text ?? foe, result, text: [], changes: [...(b.paid?.changes ?? [])], items: [...(b.paid?.items ?? [])],
  };
  const note = (s: string) => ctx.outcome!.changes.push(s);
  if (b.burnYears) {
    p.lifeBonus -= b.burnYears;
    note(`Thọ nguyên -${b.burnYears}`);
    addLog(ctx, `Thiêu đốt ${b.burnYears} năm thọ nguyên trong trận với ${foe}.`, 'bad');
  }
  const before = p.injury;
  p.injury = Math.max(p.injury, Math.round((1 - hp) * (b.lethal ? 75 : 35)));
  if (end === 'thua') {
    if (!b.lethal) {
      p.injury = Math.max(p.injury, 35);
      if (cause.by === 'san') ctx.outcome.text.push('Ngươi gục xuống. Quân canh bãi săn kịp kéo ngươi ra, nhặt lại được cái mạng.');
      if (cause.by === 'thay') ctx.outcome.text.push(`Ngươi gục xuống. ${cause.thay} ra tay kéo ngươi ra, con hồn thú bỏ chạy.`);
      if (cause.by === 'dau_hon') ctx.outcome.text.push('Ngươi gục trên đài. Quản sự đấu hồn trường hô dừng trận, người khiêng cáng chạy lên.');
    } else if (!b.chet && hoDao(run, ctx.world)) {
      // Hộ đạo giả (ho_dao.ts) ra tay giữ mạng: chỉ mang thương nặng, không mất tiền.
      p.injury = Math.max(p.injury, 70);
      ctx.outcome.text.push(`Ngươi gục xuống. Hộ đạo giả của ngươi, ${hoDao(run, ctx.world)}, từ trong bóng tối bước ra, uy áp Phong Hào trùm xuống; ${foe} không dám ra tay thêm. Ngươi được đưa về dưỡng thương.`);
      addLog(ctx, `Thua ${foe}; hộ đạo giả ra tay giữ mạng.`, 'mark');
    } else if (!b.chet && ctx.rng.chance(0.35 + (p.stats.khi - 10) * 0.02)) {
      const lost = Math.floor(p.stones * 0.4);
      p.injury = Math.max(p.injury, 92);
      p.stones -= lost;
      if (lost) note(tienNote(-lost));
      ctx.outcome.text.push('Ngươi ngã xuống, đối phương tưởng ngươi đã chết. Rất lâu sau ngươi mới lết dậy được.');
      addLog(ctx, `Thua ${foe}, giữ được một hơi thở.`, 'bad');
    } else {
      ctx.outcome.text.push('Ngươi ngã xuống và không dậy nữa.');
      die(ctx, `bỏ mạng dưới tay ${foe}`);
      return;
    }
  } else if (cause.by !== 'su_kien') addLog(ctx, { thang: `Thắng ${foe}.`, thoat: `Thoát khỏi ${foe}.`, hoa: `Giao đấu với ${foe}, bất phân thắng bại.` }[end], end === 'thang' ? 'good' : undefined);
  if (p.injury > before) note(`Thương thế +${Math.round(p.injury - before)}`);
  if (b.spoils) {
    if (b.spoils.stones) { p.stones += b.spoils.stones; note(tienNote(b.spoils.stones)); }
    if (b.spoils.exp) applyEffects(ctx, [{ do: 'exp', add: b.spoils.exp }]);
    for (const [id, n] of b.spoils.items) giveItem(ctx, id, n);
  }
  if (cause.by === 'tong' && end === 'thang') addCong(ctx, cause.place, cause.cong);
  if (cause.by === 'san' && cause.ket && !run.dead) ketSau(ctx, cause.ket, end === 'thang');
  if (cause.by === 'dai_tai') daiTaiSettle(ctx, end, cause.vong);
  if (cause.by === 'dau_hon') dauHonSettle(ctx, end, cause);
  if (cause.by === 'tong_hs') tongSettle(ctx, end, cause);
  if (cause.by === 'phuc_kich') phucKichSettle(ctx, end);
  if (cause.by === 'khao') khaoSettle(ctx, end, cause.so);
  if (cause.by === 'song_than') songThanSettle(ctx, end, cause.tran);
  if (cause.by === 'la_sat') laSatSettle(ctx, end);
  if (cause.by === 'ho_gia') hoGiaSettle(ctx, end);
  // Hồn thú gục thì để lại hồn hoàn: con niên hạn cao nhất trong những con đã hạ. Phải hấp thu ngay, không thì tan.
  const slain = b.units.filter((x) => x.side === 'dich' && x.hon && x.hp <= 0).sort((x, y) => y.hon!.nam - x.hon!.nam)[0];
  if (end === 'thang' && slain && p.hs) {
    const h = slain.hon!;
    run.vong = { loai: h.loai, ten: h.ten, nam: h.nam, huong: h.huong as Ring['huong'] };
    ctx.outcome.text.push(`${h.ten} gục xuống. Một vòng hồn hoàn ${ringColor(h.nam)} ${h.nam.toLocaleString('vi-VN')} năm bay lên từ xác nó.`);
  }
  // Vật liệu hồn thú (H5a): mỗi con đã hạ để lại một món theo niên hạn, chỉ để bán.
  if (end === 'thang' && p.hs) for (const x of b.units) {
    if (x.side === 'dich' && x.hon && x.hp <= 0) giveItem(ctx, vlId(ctx.rng.pick(VL_PHAN)![0], x.hon.nam), 1);
  }
  // Hồn cốt: mỗi con đã hạ có thể để lại một khối, theo niên hạn (từ 10 vạn năm thì chắc chắn). Cất vào túi, dung hợp lúc nào cũng được.
  if (end === 'thang' && p.hs) for (const x of b.units) {
    if (x.side !== 'dich' || !x.hon || x.hp > 0) continue;
    const ring: Ring = { loai: x.hon.loai, ten: x.hon.ten, nam: x.hon.nam, huong: x.hon.huong as Ring['huong'] };
    if (x.hon.named) markNamed(run, x.hon.named, 'chet');
    const bone = rollBone(ctx.rng, ring);
    if (!bone) continue;
    (p.hs.cotTui ??= []).push(bone);
    ctx.outcome.text.push(`Trong xác ${x.hon.ten} còn lại một khối hồn cốt: ${boneName(bone)}.`);
    addLog(ctx, `Được hồn cốt: ${boneName(bone)}.`, 'mark');
  }
  // Hạ chết hồn sư thì thu được mọi khối hồn cốt người ấy đã hấp thu.
  if (end === 'thang' && b.lethal && p.hs) for (const x of b.units) {
    if (x.side !== 'dich' || !x.cot || x.hp > 0) continue;
    for (const c of x.cot) {
      if (!c) continue;
      (p.hs.cotTui ??= []).push(c);
      ctx.outcome.text.push(`Trên thi thể ${x.name} có ${VI_TRI[c.vi].toLowerCase()}: ${boneName(c)}.`);
      addLog(ctx, `Lấy hồn cốt của ${x.name}: ${boneName(c)}.`, 'mark');
    }
  }
  // Trận không sinh tử: kẻ thua còn sống, hồn cốt vẫn trên người; hỏi cướp hay thôi.
  if (end === 'thang' && !b.lethal && p.hs) {
    const list = b.units.filter((x) => x.side === 'dich' && x.cot).flatMap((x) => x.cot!.filter((c): c is Cot => !!c).map((c) => ({ ten: x.name, ...(x.npc && { npc: x.npc }), cot: c })));
    if (list.length) run.cuopCot = list;
  }
  if (cause.by === 'luan') {
    const n = run.npcs[cause.npc];
    if (n && end !== 'thoat') {
      const got = addAffinity(run, n, ctx.rng.int(2, 4), 'luan', 8, 10);
      if (got) note(`${n.name}: hảo cảm +${got}`);
    }
    // Đã thắng người này trong luận bàn (vd Độc Cô Bác chịu phục, cho vào mắt suối Băng Hỏa: tien_thao.ts).
    if (end === 'thang') run.flags[`thang_luan:${cause.npc}`] = run.year;
    ctx.outcome.text.push({ thang: `Ngươi thắng nửa chiêu. ${foe} chắp tay nhận thua.`, thua: `${foe} thu tay, đỡ ngươi dậy.`, thoat: `Ngươi nhận thua trước. ${foe} không ép.`, hoa: 'Hai bên cùng thu tay, bất phân thắng bại.' }[end]);
  }
  if (c && (end === 'thoat' || end === 'hoa')) applyEffects(ctx, [{ do: 'say', text: end === 'thoat' ? 'Ngươi rút được khỏi vòng chiến, việc đành bỏ dở.' : 'Đánh mãi không phân thắng bại, hai bên cùng lui.' }]);
  // Trận thật đã gây thương, nhánh không thành và nhánh trả giá không cộng thương thế lần nữa.
  if (c) applyEffects(ctx, result === 'success' ? c.success : result === 'partial' ? c.partial!.filter((e) => e.do !== 'injury') : failEffects(b, end, c), act);
  else if (end !== 'thua' && cause.by !== 'luan') ctx.outcome.text.push(ctx.run.log.at(-1)!.text);
}
