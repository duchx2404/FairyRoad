// Trận đánh theo hiệp. Toàn bộ trạng thái là JSON ở run.battle; ngẫu nhiên lấy từ ctx.rng nên tải lại giữa trận ra y hệt.
import { die } from './cultivation.ts';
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
import { LAST_STAGE, REALMS, unitOf, WORLD_CAP } from '../data/realms.ts';
import { SKILLS } from '../data/skills.ts';

export const MAX_ROUNDS = 30;
export const MAX_BURNS = 3;
const MAX_BEATS = 400;

export { EL_NAME, elMult };
export const STATE_NAME: Record<StateId, string> = {
  doc: 'Trúng độc', chay_mau: 'Chảy máu', choang: 'Choáng', so: 'Hoảng sợ', cam: 'Câm lặng', cham: 'Chậm', me: 'Mê hoặc', pha_giap: 'Phá giáp', cuong: 'Cuồng', hoi: 'Hồi sinh khí', phan_than: 'Phân thân',
};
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
  const pow = REALMS[u.realm].pow * (1 + 0.22 * u.stage) * k;
  const maxHp = Math.max(1, Math.round(pow * 8 * (u.kind === 'thu' ? 1.25 : 1)));
  const maxMp = round1(10 + s.ngo * 0.6 + u.realm * 2);
  return {
    ...u, hp: maxHp, maxHp, mp: maxMp, maxMp, regen: round1(2.4 + s.ngo * 0.1 + u.realm * 0.35),
    atk: round1(pow * (1 + (s.can - 10) * 0.03)), def: round1(pow * 0.35), speed: round1((10 + u.realm * 2) * s.speed), crit: s.crit,
    shield: 0, states: [], cd: {},
  };
}

export function playerUnit(run: RunState): Unit {
  const p = run.player, way = wayOf(p), { skills, power } = battleSkills(p), tam = tamPower(p), pas = tam.book?.pas;
  const u = build(
    { key: 'ta', side: 'ta', kind: 'nguoi', name: p.name, gender: p.gender, ...(way ? { path: way } : { look: p.path }), player: true, realm: p.realm, stage: p.stage, el: p.el, skills, power }, 1,
    { can: p.stats.can, ngo: p.stats.ngo, speed: (way ? PATH_SPEED[way] ?? 1 : 1) * (1 + (p.stats.than - 10) * 0.02), crit: clamp(0.07 + (p.stats.khi - 10) * 0.008 + critOf(way), 0.01, 0.4) },
  );
  if (pas) {
    u.mp = u.maxMp = round1(u.maxMp + (pas.mp ?? 0) * tam.total);
    u.regen = round1(u.regen + (pas.regen ?? 0) * tam.total);
  }
  u.hp = Math.max(1, Math.round(u.maxHp * Math.max(0.1, 1 - p.injury / 100)));
  return u;
}
const critOf = (path?: PathId): number => (path === 'anh' ? 0.05 : path === 'kiem' ? 0.05 : 0);

/** Đông người thì mỗi kẻ yếu đi. */
const GROUP = [0, 1, 0.64, 0.5, 0.43];
/** Phàm nhân mỗi hiệp một đòn, không chiêu diện rộng, nên nhóm phải yếu hơn nữa. */
const GROUP_0 = [0, 1, 0.6, 0.44, 0.36];
/** Bù cho việc địch mỗi hiệp chỉ ra một chiêu; đo theo bộ sách bot sống từ 12 tuổi thật sự có được ở từng cảnh giới. */
const BEAST_K = [0.77, 1.15, 1.26, 1.28, 1.28, 1.29, 1.29, 1.36, 1.42];
const HUMAN_K = [1.01, 1.4, 1.46, 1.37, 1.33, 1.36, 1.34];
/** Chiêu người khác chỉ ở mức thường, để trận với tu sĩ không thành một đòn định đoạt. */
const NPC_POWER = 0.75;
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

export function beastFoes({ rng }: Ctx, o: FoeOpts): Unit[] {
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
    const skills = npcSkills(path, o.realm, stage);
    return build({ key: `d${i + 1}`, side: 'dich', kind: 'nguoi', name, gender, path, el: rng.pick(ELS)!, realm: o.realm, stage, skills, power: npcPower(skills) },
      o.k * group(o.n, o.realm) * tune(HUMAN_K, o.realm), { can: 10, ngo: 10, speed: (PATH_SPEED[path] ?? 1) * rng.range(0.95, 1.05), crit: 0.07 + critOf(path) });
  });
}
/** Người thật, đánh bằng đúng thực lực. */
function npcFoe(run: RunState, n: NpcState, world: World): Unit {
  const path = npcPath(run.seed, n, world), gift = 8 + Math.round(n.talent * 4), skills = npcSkills(path, n.realm, n.stage);
  return build({ key: 'd1', side: 'dich', kind: 'nguoi', name: n.name, gender: n.gender, path, npc: n.id, el: npcEl(run.seed, n, world), realm: n.realm, stage: n.stage, skills, power: npcPower(skills) },
    tune(HUMAN_K, n.realm), { can: gift, ngo: gift, speed: PATH_SPEED[path] ?? 1, crit: 0.07 + critOf(path) });
}

// ---------- Nguồn trận ----------

export const HUNT_KINDS = ['hang', 'rung', 'nui', 'coc', 'dong', 'dam', 'samac', 'dao', 'khoang', 'linhmach', 'ditich', 'bicanh'];
/** Cùng cảnh giới thì tiểu cảnh giới quanh người chơi, khác thì bất kỳ. */
const stageNear = (ctx: Ctx, realm: number) => (): number => {
  const p = ctx.run.player;
  return realm === p.realm ? clamp(p.stage + ctx.rng.int(-1, 1), 0, LAST_STAGE) : ctx.rng.int(0, LAST_STAGE);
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
export function startHunt(ctx: Ctx): void {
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
  const r = run.player.realm, [lo, hi] = foeRange(r, world.place(run.place).danger, HUNT_TOP);
  return `yêu thú ${REALMS[lo].n}${hi > lo ? ` tới ${REALMS[hi].n}` : ''}, ${lo > r ? 'quá sức' : hi > r ? 'có con quá sức' : hi < r ? 'dưới sức' : 'ngang sức'}`;
}
/** Lý do không săn được ở đây. */
export function huntBlock(run: RunState, world: World): string | undefined {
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
  if (!n?.alive || n.place !== run.place) return 'Người này không ở đây.';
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
const fightK = (c: Choice): number => 0.75 + ((c.check?.diff ?? 12) - 10) * 0.1;
const fightN = (c: Choice): number => c.foe?.n ?? (c.fight === 'cuop' ? 3 : 1);
export function startEventFight(ctx: Ctx, def: { id: string }, choice: number, c: Choice, act: Omit<ActiveEvent, 'id'>): void {
  const p = ctx.run.player, f = c.foe ?? {}, realm = Math.min(p.realm, WORLD_CAP);
  const o: FoeOpts = { realm, stage: stageNear(ctx, realm), k: fightK(c), n: fightN(c), place: ctx.world.place(ctx.run.place), ...(f.beast && { beast: f.beast }), ...(f.path && { path: f.path }), ...(f.gender && { gender: f.gender }), ...(f.ma && { ma: true }), ...(f.run && { run: true }) };
  const name = f.name ?? (c.fight === 'cuop' ? 'Tên cướp' : undefined);
  if (name) o.name = name;
  const cause: BattleCause = { by: 'su_kien', event: def.id, choice, ...(act.npc && { npc: act.npc }), ...(act.npc2 && { npc2: act.npc2 }), ...(act.from && { from: act.from }) };
  startBattle(ctx, { cause, foes: c.fight === 'thu' ? beastFoes(ctx, o) : humanFoes(ctx, o), lethal: !f.spare });
}
/** Lời báo trước của lựa chọn đánh nhau. */
export function fightPreview(run: RunState, c: Choice, _world: World): string {
  const n = fightN(c);
  // Đông địch khó hơn một chọi một dù mỗi kẻ đã yếu đi.
  const odds = (fightK(c) * [1, 1, 1.05, 1.15, 1.2][n]) / Math.sqrt(Math.max(0.1, 1 - run.player.injury / 100));
  const how = odds <= 0.8 ? 'dưới sức' : odds <= 1 ? 'ngang sức' : odds <= 1.2 ? 'hơi quá sức' : 'quá sức';
  return `giao chiến${n > 1 ? ` một chọi ${['', '', 'hai', 'ba', 'bốn'][n]}` : ''}, ${how}${c.foe?.spare ? ', không mất mạng' : ''}`;
}

export interface BattleOpts {
  cause: BattleCause;
  foes: Unit[];
  lethal?: boolean;
  noFlee?: boolean;
}
export function startBattle(ctx: Ctx, o: BattleOpts): void {
  const { run } = ctx;
  if (run.battle) throw new PlayerError('Đang giao chiến.');
  const p = playerUnit(run);
  const b: BattleState = {
    cause: o.cause, place: run.place, lethal: o.lethal ?? true, round: 0, units: [p, ...o.foes], used: [], burns: 0, burnYears: 0,
    uy: Math.max(...o.foes.map((f) => f.realm)) - p.realm, beats: [], base: 0, acted: [],
  };
  if (o.noFlee) b.noFlee = true;
  run.battle = b;
  beat(b, { t: 'loi', text: `${o.foes.map((f) => f.name).join(', ')} ${{ luan: 'ôm quyền vào thế.', duong: 'chặn trước mặt ngươi.', san: 'ở ngay trước mặt ngươi.', su_kien: 'ở ngay trước mặt ngươi.', tong: 'ở ngay trước mặt ngươi.' }[o.cause.by]}` });
  if (b.uy > 0) beat(b, { t: 'loi', text: `Uy áp ${REALMS[p.realm + b.uy].n} đè xuống, đòn của ngươi nhẹ đi.` });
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
const defOf = (t: Unit, s: SkillDef): number => t.def * (1 - (s.pierce ?? 0)) * (1 - (stateOf(t, 'pha_giap')?.v ?? 0) / 100);
const pastDef = (d: number, def: number): number => Math.max(d * 0.15, d - def / 2);
const healOf = (u: Unit, s: SkillDef): number => Math.round(u.maxHp * 0.18 * s.mult * powerOf(u, s));
const shieldOf = (u: Unit, s: SkillDef): number => Math.round((u.def * 2 + u.maxHp * 0.08) * s.mult * powerOf(u, s));
const dodge = (u: Unit): number => (stateOf(u, 'cham') ? 0 : u.path === 'anh' ? 0.08 : u.kind === 'thu' && (BEASTS[u.beast ?? '']?.speed ?? 1) > 1.2 ? 0.08 : 0.03);

function fall(b: BattleState, u: Unit): void {
  u.hp = 0;
  delete u.intent;
  beat(b, { t: 'guc', to: u.key, text: `${label(u)} ${b.lethal ? 'gục xuống' : 'không trụ nổi nữa'}.` });
}
/** Trừ máu sau khiên; trả lượng khí huyết thật sự mất. */
function hurt(b: BattleState, u: Unit | undefined, t: Unit, dmg: number, x: Partial<BattleBeat>): number {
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
  return loss;
}
function heal(b: BattleState, u: Unit, v: number, who = u): void {
  const got = Math.min(Math.round(v), u.maxHp - u.hp);
  if (got <= 0 || u.hp <= 0) return;
  u.hp += got;
  beat(b, { t: 'hoi', who: who.key, to: u.key, v: got, text: `${label(u)} hồi ${got} khí huyết.` });
}
function shield(b: BattleState, u: Unit, v: number): void {
  const got = Math.min(Math.round(v), Math.round(u.maxHp * 0.6) - u.shield);
  if (got <= 0) return;
  u.shield += got;
  beat(b, { t: 'khien', who: u.key, to: u.key, v: got, text: `${label(u)} dựng khiên ${got}.` });
}

const STATE_TEXT: Record<StateId, string> = {
  doc: 'trúng độc', chay_mau: 'chảy máu không ngừng', choang: 'choáng váng', so: 'hoảng sợ, đòn yếu đi', cam: 'bị phong ấn, không vận được chiêu', cham: 'chậm lại', me: 'rơi vào mê cảnh',
  pha_giap: 'bị phá hộ thể', cuong: 'khí thế bùng lên', hoi: 'được sinh khí nuôi dưỡng', phan_than: 'tách ra phân thân',
};
/** Choáng và mê xong thì có hai hiệp không dính lại; nhớ trong cd. */
const IMMUNE = 'khong';
function addState(ctx: Ctx, b: BattleState, u: Unit, t: Unit, st: SkillState, pw: number): void {
  if (!standing(t)) return;
  const own = !!st.self, hard = st.id === 'choang' || st.id === 'me';
  if (!own && !ctx.rng.chance(st.chance * clamp(1 - 0.2 * (t.realm - u.realm), 0.2, 1.2))) return;
  if (hard && t.cd[IMMUNE]) {
    beat(b, { t: 'loi', to: t.key, text: `${label(t)} giữ vững tâm thần.` });
    return;
  }
  if (hard) t.cd[IMMUNE] = st.turns + 2;
  const v = st.id === 'doc' || st.id === 'chay_mau' ? Math.max(1, Math.round(u.atk * st.v * pw)) : st.id === 'hoi' ? Math.max(1, Math.round(t.maxHp * st.v * pw)) : st.v;
  // Cuồng tự lên thân: lượt đang đánh không tính.
  const turns = st.turns + (own && st.id === 'cuong' ? 1 : 0);
  const old = stateOf(t, st.id);
  if (old) {
    old.turns = Math.max(old.turns, turns);
    old.v = Math.max(old.v, st.id === 'doc' ? Math.min(old.v + v, Math.round(u.atk * 1.5)) : v);
  } else t.states.push({ id: st.id, turns, v });
  beat(b, { t: 'trang_thai', who: u.key, to: t.key, state: st.id, v, text: `${label(t)} ${STATE_TEXT[st.id]}.` });
}

/** Ra một chiêu. Đã kiểm được phép ở ngoài. */
function cast(ctx: Ctx, b: BattleState, u: Unit, id: string, target?: Unit): void {
  const s = SKILLS[id], { rng } = ctx, pw = powerOf(u, s);
  if (id !== 'thuong') u.last = id;
  u.mp = round1(Math.max(0, u.mp - s.cost));
  if (s.cooldown) u.cd[id] = s.cooldown + 1;
  const self = s.kind === 'hoi' || s.kind === 'khien' || (s.kind === 'trang_thai' && s.state?.self);
  beat(b, { t: 'chieu', who: u.key, to: self ? u.key : target?.key ?? u.key, skill: id, text: self || !target ? `${label(u)} thi triển ${s.name}.` : id === 'thuong' ? `${label(u)} đánh ${you(target)}.` : `${label(u)} thi triển ${s.name}${s.aoe ? '' : ` về phía ${you(target)}`}.` });
  if (s.self?.pay) {
    const v = Math.min(u.hp - 1, Math.round(u.maxHp * s.self.pay));
    if (v > 0) { u.hp -= v; beat(b, { t: 'mat', who: u.key, to: u.key, v, text: `${label(u)} trả ${v} khí huyết.` }); }
  }
  if (!self && u.player && stateOf(u, 'me') && rng.chance(0.4)) {
    beat(b, { t: 'ne', who: u.key, to: target?.key ?? u.key, text: 'Trước mắt ngươi chỉ là ảo ảnh, chiêu rơi vào khoảng không.' });
    return;
  }
  const states = [s.state, s.state2].filter((x) => x !== undefined);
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
    }
  }
  if (u.hp <= 0) return;
  if (s.leech && dealt) heal(b, u, dealt * s.leech);
  if (s.kind === 'hoi') heal(b, u, healOf(u, s));
  if (s.kind === 'khien') shield(b, u, shieldOf(u, s));
  if (s.self?.heal) heal(b, u, u.maxHp * s.self.heal * pw);
  if (s.self?.shield) shield(b, u, u.maxHp * s.self.shield * pw);
  for (const st of states) if (st.self) addState(ctx, b, u, u, st, pw);
}

/** Cuối lượt: độc, chảy máu, hồi; trạng thái bớt một lượt. */
function tick(b: BattleState, u: Unit): void {
  for (const s of [...u.states]) {
    if (!standing(u)) return;
    if (s.id === 'doc' || s.id === 'chay_mau') {
      const v = Math.min(u.hp, s.v);
      u.hp -= v;
      beat(b, { t: 'mat', to: u.key, v, state: s.id, text: `${label(u)} ${s.id === 'doc' ? 'bị độc ăn mòn' : 'mất máu'}, mất ${v} khí huyết.` });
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
  return foesOf(b).filter((f) => !stateOf(f, 'cham') && (slow || f.speed > p.speed * 1.5)).sort(faster);
}
const faster = (a: Unit, b: Unit): number => Number(!!stateOf(a, 'cham')) - Number(!!stateOf(b, 'cham')) || b.speed - a.speed || (a.key < b.key ? -1 : 1);

function beginRound(ctx: Ctx, b: BattleState): void {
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
    for (const f of foesOf(b).sort(faster)) {
      if (b.acted.includes(f.key) || !standing(f)) continue;
      foeTurn(ctx, b, f);
      if (checkEnd(ctx, b)) return;
    }
    beginRound(ctx, b);
  } while (!b.end && stateOf(p, 'choang'));
}

const foeCan = (u: Unit, id: string): boolean => id === 'thuong' || (u.mp >= SKILLS[id].cost && !u.cd[id] && !stateOf(u, 'cam') && !(SKILLS[id].self?.pay && u.hp <= u.maxHp * SKILLS[id].self!.pay! * 2));

function pickIntent(ctx: Ctx, b: BattleState, u: Unit): { skill: string; target: string } {
  const p = me(b), low = u.hp / u.maxHp;
  const id = ctx.rng.weighted(['thuong', ...u.skills.filter((x) => foeCan(u, x))], (x) => {
    const s = SKILLS[x];
    if (x === 'thuong') return 0.6;
    if (s.kind === 'hoi') return low < 0.5 ? 6 : 0;
    if (s.kind === 'khien') return u.shield > 0 ? 0 : low < 0.6 ? 2.5 : 1;
    if (s.kind === 'trang_thai') return stateOf(s.state!.self ? u : p, s.state!.id) ? 0 : 1.2;
    return s.ult ? 4 : s.mult * (s.hits ?? 1) + (s.state && !stateOf(p, s.state.id) ? 0.4 : 0);
  })!;
  return { skill: id, target: p.key };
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
    else cast(ctx, b, u, intent && foeCan(u, intent.skill) ? intent.skill : 'thuong', p);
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
  if (p.mp < s.cost) return 'Không đủ linh lực.';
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
  return clamp(0.45 + (run.player.stats.khi - 10) * 0.02 - 0.1 * ((f?.realm ?? 0) - run.player.realm) + (f && f.hp / f.maxHp < 0.3 ? 0.1 : 0), 0.05, 0.95);
}
/** Công dụng trong trận, đã tính dược lực theo cảnh giới. */
function fightUse(run: RunState, id: string): NonNullable<(typeof ITEMS)[number]['fight']> | undefined {
  const f = ITEM.get(id)?.fight, k = potency(id, run.player.realm);
  return f && { ...f, ...(f.heal && { heal: f.heal * k }), ...(f.shield && { shield: f.shield * k }) };
}
export function battleItems(run: RunState): { id: string; n: number }[] {
  return ITEMS.filter((i) => i.fight && run.player.bag[i.id] > 0).map((i) => ({ id: i.id, n: run.player.bag[i.id] }));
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
  return { known: true, name: SKILLS[id].name, kind: e.kind, ...(u.intent.target && { target: u.intent.target }), ...(run.player.stats.than >= 9 + gap * 3 && isAttack(SKILLS[id]) && { dmg: e.v }) };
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
      if (use.heal && !use.shield && !use.clear && p.hp >= p.maxHp) throw new PlayerError('Khí huyết đang đầy.');
      giveItem(ctx, act.id, -1);
      b.itemUsed = true;
      beat(b, { t: 'loi', who: p.key, text: `Ngươi dùng ${ITEM.get(act.id)!.name.toLowerCase()}.` });
      if (use.heal) heal(b, p, p.maxHp * use.heal);
      if (use.shield) shield(b, p, p.maxHp * use.shield);
      if (use.clear) p.states = p.states.filter((s) => !['so', 'me', 'cam'].includes(s.id));
      break;
    }
    case 'dieu_tuc':
      if (b.used.length) throw new PlayerError('Đã ra chiêu, không điều tức được nữa.');
      p.mp = round1(Math.min(p.maxMp, p.mp + p.maxMp * 0.35));
      b.guard = true;
      beat(b, { t: 'loi', who: p.key, skill: 'dieu_tuc', text: 'Ngươi thủ thế điều tức, linh lực dâng lại, đòn tới bớt nặng.' });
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
  if (canUy(run) && b.cause.by !== 'san') return { do: 'uy_ap' };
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
    const cure = by('hoi').find((id) => p.hp + estimate(run, p, id).v * 0.8 <= p.maxHp && low < 0.65);
    if (cure) return { do: 'chieu', id: cure };
    const wall = by('khien').find((id) => net > p.maxHp * 0.1 && p.shield < estimate(run, p, id).v);
    if (wall) return { do: 'chieu', id: wall };
    const clone = [...usable].sort((x, y) => +!!SKILLS[y].ult - +!!SKILLS[x].ult)
      .find((id) => [SKILLS[id].state, SKILLS[id].state2].some((x) => x?.id === 'phan_than') && (SKILLS[id].ult || !stateOf(p, 'phan_than')) && net > p.maxHp * 0.1);
    if (clone) return { do: 'chieu', id: clone, target: mainFoe(b)!.key };
    if (free && (weak || hopeless)) return { do: 'thoat' };
    if (!b.used.length && !attacks.length && p.skills.length && p.mp < p.maxMp * 0.35 && left > estimate(run, p, 'thuong', foes[0]).v * 1.5) return { do: 'dieu_tuc' };
    const boost = by('trang_thai').find((id) => {
      const s = SKILLS[id].state!;
      return s.id !== 'phan_than' && !stateOf(s.self ? p : mainFoe(b)!, s.id) && (!SKILLS[id].self?.pay || low > 0.35);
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
  if (!b.lethal) return { stones: 0, exp: sparExp(run, foes[0].realm - run.player.realm), items: [] };
  const hunt = b.cause.by === 'san' || b.cause.by === 'tong';
  let stones = 0, exp = 0;
  for (const f of foes) {
    if (f.fled) continue;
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
      case 'time': case 'die': return true;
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
    title: def ? fill(ctx, def.title, act) : { san: 'Săn yêu', duong: 'Bị chặn đường', luan: 'Luận bàn', su_kien: 'Giao chiến', tong: 'Việc tông' }[cause.by],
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
    if (!b.lethal) p.injury = Math.max(p.injury, 35);
    else if (ctx.rng.chance(0.35 + (p.stats.khi - 10) * 0.02)) {
      const lost = Math.floor(p.stones * 0.4);
      p.injury = Math.max(p.injury, 92);
      p.stones -= lost;
      if (lost) note(`Linh thạch -${lost}`);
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
    if (b.spoils.stones) { p.stones += b.spoils.stones; note(`Linh thạch +${b.spoils.stones}`); }
    if (b.spoils.exp) applyEffects(ctx, [{ do: 'exp', add: b.spoils.exp }]);
    for (const [id, n] of b.spoils.items) giveItem(ctx, id, n);
  }
  if (cause.by === 'tong' && end === 'thang') addCong(ctx, cause.place, cause.cong);
  if (cause.by === 'luan') {
    const n = run.npcs[cause.npc];
    if (n && end !== 'thoat') {
      const got = addAffinity(run, n, ctx.rng.int(2, 4), 'luan', 8, 10);
      if (got) note(`${n.name}: hảo cảm +${got}`);
    }
    ctx.outcome.text.push({ thang: `Ngươi thắng nửa chiêu. ${foe} chắp tay nhận thua.`, thua: `${foe} thu tay, đỡ ngươi dậy.`, thoat: `Ngươi nhận thua trước. ${foe} không ép.`, hoa: 'Hai bên cùng thu tay, bất phân thắng bại.' }[end]);
  }
  if (c && (end === 'thoat' || end === 'hoa')) applyEffects(ctx, [{ do: 'say', text: end === 'thoat' ? 'Ngươi rút được khỏi vòng chiến, việc đành bỏ dở.' : 'Đánh mãi không phân thắng bại, hai bên cùng lui.' }]);
  // Trận thật đã gây thương, nhánh không thành và nhánh trả giá không cộng thương thế lần nữa.
  if (c) applyEffects(ctx, result === 'success' ? c.success : result === 'partial' ? c.partial!.filter((e) => e.do !== 'injury') : failEffects(b, end, c), act);
  else if (end !== 'thua' && cause.by !== 'luan') ctx.outcome.text.push(ctx.run.log.at(-1)!.text);
}
