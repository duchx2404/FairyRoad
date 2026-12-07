// Màn trận. Luật nằm ở core/battle.ts; ở đây chỉ hiện trạng thái và phát lại từng BattleBeat mới theo thứ tự.
// Khung dựng một lần lúc vào trận; sau đó chỉ vá đúng phần đổi.
import { battleItems, burnBlock, burnCost, canUse, canUy, EL_NAME, estimate, fleeChance, intentView, me as meOf, MP, order, skillName, STATE_NAME } from '../core/battle.ts';
import { describe } from '../core/hon_ky.ts';
import type { BattleAct, BattleBeat, BattleState, SkillDef, StateId, Unit, UnitState } from '../core/battle-types.ts';
import type { Game } from '../core/game.ts';
import type { RunState } from '../core/state.ts';
import { tienNote } from '../core/tien.ts';
import { FX, PORTRAITS, SPRITES, type Fx, type LookId, type PoseId, type Sprite } from '../data/art.ts';
import { HINH_HS } from '../data/art_hon_su.ts';
import { VO_HON_HINH, type VoHonHinh } from '../data/vo_hon_hinh.ts';
import { isHonSu, realmName } from '../data/realms.ts';
import { BEAST_IMG } from '../data/beast-img.ts';
import { SKILLS } from '../data/skills.ts';
import { paintBackdrop } from './backdrop.ts';
import { beastSvg, EL, elSvg } from './beast-art.ts';
import { drawFx, FX_MS } from './fx.ts';
import { itemPath } from './vat.ts';

type Pose = PoseId;
interface Shown { hp: number; shield: number; states: UnitState[]; down: boolean; gone: boolean }
interface Spot { x: number; y: number; k: number; h: number } // chân (px), cỡ sprite, chiều cao người

const PX = 3; // một điểm ảnh hiệu ứng = 3 px màn
const BODY = [44, 72] as const; // cỡ thân người trong khung sprite pixel
/** Cỡ thân trong khung: hình anime tự mang, hình pixel dùng BODY. */
const bodyOf = (sp: Sprite): readonly [number, number] => ('body' in sp ? (sp as { body: [number, number] }).body : BODY);
const KEY = 'tienlo2.tran';
const HIT = ['mat', 'ne', 'khien', 'trang_thai', 'hoi', 'guc'];
const MELEE = ['chem', 'kim', 'tho', 'no'];
const esc = (s: unknown) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const num = (v: number): string => (v >= 1e9 ? `${(v / 1e9).toFixed(1)} tỉ` : v >= 1e6 ? `${(v / 1e6).toFixed(1)} triệu` : Math.round(v).toLocaleString('vi-VN')).replace(/(\d)\.(\d (?:tỉ|triệu))/, '$1,$2');
/** Số trên thẻ chiêu: chỗ hẹp nên rút gọn sớm hơn; màn hẹp thì từ năm chữ số. */
const short = (v: number): string => (v >= 1e6 && v < 1e9 ? `${(v / 1e6).toFixed(1).replace('.', ',')}tr` : v < 1e6 && v >= (innerWidth <= 720 ? 1e4 : 1e5) ? `${Math.round(v / 1000)}k` : num(v));
const SHIELD = '<svg class="ikh" viewBox="0 0 16 16" width="12" height="12" role="img" aria-label="khiên"><path d="M8 1l6 2v5c0 3.500-2.500 6-6 7-3.500-1-6-3.500-6-7V3z" fill="currentColor"/></svg>';
const calm = (): boolean => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Ký hiệu trạng thái trên lưới 16; xấu nền đỏ, tốt nền xanh. */
const STATE_D: Record<StateId, string> = {
  thieu: 'M8 1c1 2.500 4.500 4 4.500 8a4.500 4.500 0 0 1-9 0c0-1.800.8-3 1.800-4 0 1.300.6 2.200 1.400 2.500C6.200 5.500 6.800 3 8 1zm0 8.500c-.9 1-1.500 1.800-1.500 2.800a1.500 1.500 0 0 0 3 0c0-1-.6-1.800-1.500-2.800z',
  doc: 'M8 1.500c3 4 4.500 6 4.500 8.500a4.500 4.500 0 0 1-9 0C3.500 7.500 5 5.500 8 1.500zM6 9.500a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm3.500 1.500a1 1 0 1 0 0 2 1 1 0 0 0 0-2z',
  chay_mau: 'M5 1c1.800 2.500 2.700 3.800 2.700 5.200a2.700 2.700 0 0 1-5.400 0C2.300 4.800 3.200 3.500 5 1zm6 5c2 2.800 3 4.200 3 5.800a3 3 0 0 1-6 0C8 10.200 9 8.800 11 6z',
  choang: 'M8 1l1.600 4.200L14 4l-2.300 3.800L15 11l-4.500.2L8 15l-2.500-3.800L1 11l3.300-3.200L2 4l4.400 1.200z',
  so: 'M8 2c4 0 6 2.500 6 6v6l-2-1.500L10 14l-2-1.500L6 14l-2-1.500L2 14V8c0-3.500 2-6 6-6zM5.500 6.500a1.300 1.300 0 1 0 0 2.600 1.300 1.300 0 0 0 0-2.600zm5 0a1.300 1.300 0 1 0 0 2.600 1.300 1.300 0 0 0 0-2.600z',
  cam: 'M8 1a7 7 0 1 1 0 14A7 7 0 0 1 8 1zM3.800 5.200a5 5 0 0 0 7 7zM5.200 3.800l7 7a5 5 0 0 0-7-7z',
  cham: 'M3 1h10v2l-3.500 5 3.500 5v2H3v-2l3.500-5L3 3zM6 12l2-2.500L10 12z',
  me: 'M8 8c0-1.200 1.800-1 1.800.5C9.800 10.500 6 10.800 5.800 8 5.600 4.800 10 3.800 12 6.500c1.800 3-.8 7-4.500 6.800C2.500 13 .8 7.500 3.500 4l1.500 1.200C3.200 7.800 4.300 11.200 7.600 11.400c2.400.1 4-2.400 2.800-4.200C9.200 5.600 7.300 6.500 7.500 8c.1.800.5.5.5 0z',
  pha_giap: 'M8 1l6 2v5c0 3.500-2.500 6-6 7l.5-4-2-2 2-2-1.500-3zM6.500 2L5 5l1.500 2-2 2 2 2.200L6 14.300C3.500 13 2 11 2 8V3z',
  cuong: 'M8.500 1c.5 3 4 4.500 4 8.500a4.500 4.500 0 0 1-9 0C3.500 7 5 6 6 4.500c.3 1.500 1 2 1.500 2.200C7 4.500 7.500 2.500 8.500 1z',
  hoi: 'M6 2h4v4h4v4h-4v4H6v-4H2V6h4z',
  phan_than: 'M5 2a2.300 2.300 0 1 1 0 4.600A2.300 2.300 0 0 1 5 2zM1.500 14c0-4 1-6.500 3.500-6.500S8.500 10 8.500 14zM11 2a2.300 2.300 0 1 1 0 4.600A2.300 2.300 0 0 1 11 2zM9.800 14c0-2.500-.3-4.500-1-6 .6-.4 1.300-.5 2.200-.5 2.500 0 3.500 2.500 3.500 6.500z',
  giap: 'M8 1l6 2.200V8c0 3.600-2.600 6.100-6 7-3.400-.9-6-3.400-6-7V3.200zm0 2.300L4 4.800V8c0 2.400 1.600 4.200 4 5z',
  toc: 'M9 1L3 9h4l-1 6 7-9H9z',
  phan_don: 'M8 1l1.500 3.500L13 2l-1 4 3 1.500-3 1.500 1 4-3.500-2.500L8 15l-1.500-3.500L3 14l1-4-3-1.500L4 7 3 3l3.500 2.500zm0 4.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5z',
  thon_luc: 'M8 1a7 7 0 1 1 0 14A7 7 0 0 1 8 1zm0 2.500a4.500 4.500 0 1 0 0 9 4.500 4.500 0 0 0 0-9zM8 6a2 2 0 1 1 0 4 2 2 0 0 1 0-4z',
  tai_sinh: 'M8 15c-.5-3-3.500-3.500-5-6.500C1.800 6 3.200 3 6 3.500 7 3.700 7.700 4.500 8 5.500 8.300 4.500 9 3.700 10 3.500c2.800-.5 4.200 2.500 3 5C11.500 11.500 8.500 12 8 15zM8 1v2.500',
  ky_sinh: 'M3 14c0-5 2-8 6-9.500C7.500 6 7 8 7.200 10 8.500 7.500 11 6 14 6c-2 1.500-3.500 3.500-4 6.500-1.800-.5-3.300.2-4.200 1.500z',
};
const GOOD: StateId[] = ['cuong', 'hoi', 'phan_than', 'giap', 'toc', 'phan_don', 'thon_luc', 'tai_sinh'];
const chip = (s: UnitState): string => `<i class="chip ${GOOD.includes(s.id) ? 'tot' : ''}" title="${STATE_NAME[s.id]}, còn ${s.turns} lượt"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="${STATE_D[s.id]}" fill-rule="evenodd"/></svg>${s.turns}</i>`;
const kindName = (s: SkillDef): string => ({ danh: 'một đòn', lien: `${s.hits ?? 1} đòn liên tiếp`, doc: 'độc', hoi: 'hồi khí huyết', khien: 'dựng khiên', trang_thai: 'gây trạng thái', ho_tro: 'hỗ trợ', linh_vuc: 'lĩnh vực' })[s.kind];

/** Màu hồn hoàn trong trận: trắng (10 năm), vàng (trăm), tím (nghìn), đen (vạn), đỏ (10 vạn trở lên). */
const VONG_MAU = ['#f6f1e1', '#f2c232', '#9a4fd8', '#1e1726', '#d9302a'];
const vongMau = (nam: number): string => VONG_MAU[nam >= 1e5 ? 4 : nam >= 1e4 ? 3 : nam >= 1e3 ? 2 : nam >= 100 ? 1 : 0];
/** Vòng hồn hoàn quanh thân, xếp từ chân lên đầu; nửa sau (sau lưng người) và nửa trước (đè lên người) vẽ ở hai lớp. */
/** Hồn hoàn dưới chân (user 2026-12-07, như thẻ Trang bị): các elip đồng tâm nằm phẳng dưới chân, vòng 1 nhỏ nhất, mỗi vòng sau
 *  rộng hơn; nửa xa vẽ sau thân (svg .sau), nửa gần đè lên trước (svg .truoc). */
function vongSvg(svg: SVGSVGElement, list: readonly number[], h: number, front: boolean): void {
  const n = list.length, rx0 = h * 0.26, buoc = h * 0.06, sw = Math.max(2, h * 0.02);
  const rxMax = rx0 + (n - 1) * buoc, ryMax = rxMax * 0.22, W = rxMax * 2 + sw * 4, H = ryMax * 2 + sw * 4, cx = W / 2, cy = H / 2;
  svg.setAttribute('viewBox', `0 0 ${W.toFixed(1)} ${H.toFixed(1)}`);
  svg.setAttribute('width', W.toFixed(1));
  svg.setAttribute('height', H.toFixed(1));
  svg.innerHTML = list.map((nam, i) => {
    const rx = rx0 + i * buoc, ry = rx * 0.22, c = vongMau(nam);
    const d = `M${(cx - rx).toFixed(1)} ${cy.toFixed(1)} A${rx.toFixed(1)} ${ry.toFixed(1)} 0 0 ${front ? 0 : 1} ${(cx + rx).toFixed(1)} ${cy.toFixed(1)}`;
    return `<g data-n="${i + 1}" style="--i:${i};color:${c}"><path d="${d}" class="hao"/><path d="${d}" stroke="${c}" stroke-width="${sw.toFixed(1)}"/></g>`;
  }).join('');
}

/** Hình võ hồn theo hướng phát triển và bậc (1–3 vòng, 4–6, 7–9); hướng chưa có hình thì mượn hướng khác của cùng võ hồn. */
const VH_CAO = [0.85, 1.15, 1.5]; // cao so với người theo bậc
function vhHinh(u: Pick<Unit, 'vh' | 'vong' | 'huong'>): { img: VoHonHinh; bac: number } | undefined {
  const n = u.vong?.length ?? 0, bo = u.vh ? VO_HON_HINH[u.vh] : undefined;
  if (!n || !bo) return undefined;
  const bac = Math.min(3, Math.ceil(n / 3)), list = (u.huong && bo[u.huong]) || Object.values(bo)[0];
  const img = list?.[bac - 1];
  return img && { img, bac };
}

/** Hình yêu thú nét mực; thiếu ảnh thì dùng ấn SVG. */
function beastHtml(id = ''): string {
  return BEAST_IMG[id] ? `<img class="muc" src="thu/${id}.webp" data-thu="${id}" alt="" draggable="false">` : beastSvg(id);
}
/** Mặt người hoặc yêu thú, cho cột nhịp trận. */
export function faceHtml(u: Pick<Unit, 'kind' | 'beast' | 'path' | 'look' | 'gender' | 'realm' | 'hinh'>): string {
  if (u.kind === 'thu') return beastHtml(u.beast);
  const a = u.hinh ? HINH_HS[u.hinh] : undefined;
  if (a) return `<span class="mat anime" style="background-image:url(${a.mat})"></span>`;
  return portraitHtml(u.path ?? u.look, u.gender, u.realm) || '<span class="mat"></span>';
}
/** Ảnh nữ của dáng thể tu tóc ngắn, vạm vỡ, trông như con trai: ở thế giới hồn sư, nữ mang dáng ấy (NPC như Tiểu Vũ, người chơi
 *  có võ hồn thú) vẽ bằng ảnh nữ dáng đan (user 2026-12-07). Chỉ đổi ảnh; dáng (tốc độ, chí mạng trong trận) giữ nguyên. */
const anhDang = (path: string | undefined, gender?: string): string | undefined => (isHonSu() && gender === 'nu' && path === 'the' ? 'dan' : path);
export function portraitHtml(dang?: string, gender = 'nam', realm = 0): string {
  const path = anhDang(dang, gender), p = path && PORTRAITS[`${path}_${gender}` as LookId];
  if (!p) return '';
  const [x, y, w] = p.heads[Math.min(realm + 1, p.heads.length - 1)];
  return `<span class="mat" style="background-image:url(${p.src});--w:${w};background-position:calc(${-x}px*var(--z)) calc(${-y}px*var(--z));background-size:calc(${p.w}px*var(--z)) auto"></span>`;
}
/** Mặt vuông của bộ hình anime (art_hon_su.ts). */
export function matAnimeHtml(id: string | undefined): string {
  const a = id ? HINH_HS[id] : undefined;
  return a ? `<span class="mat anime" style="background-image:url(${a.mat})"></span>` : '';
}
/** Một dáng hình anime đứng riêng, cao h px (Trang bị, hộp tạo kiếp). */
export function animeHtml(id: string, pose: Pose, h: number): string {
  const a = HINH_HS[id];
  if (!a) return '';
  const [x, y, w, hh] = a.poses[pose], s = h / hh;
  return `<span class="hinh anime" style="width:${Math.round(w * s)}px;height:${h}px;background:url(${a.src}) ${-x * s}px ${-y * s}px/${a.w * s}px auto no-repeat"></span>`;
}
/** Một dáng sprite đứng riêng (hộp tạo nhân vật). */
export function spriteHtml(path: string, gender: string, pose: Pose, k: number): string {
  const s = SPRITES[`${anhDang(path, gender)}_${gender}` as LookId];
  if (!s) return '';
  const [x, y] = s.poses[pose], w = 60, h = 82, x0 = x + s.foot[0] - w / 2, y0 = y + s.foot[1] + 3 - h;
  return `<span class="hinh" style="width:${w * k}px;height:${h * k}px;background:url(${s.src}) ${-x0 * k}px ${-y0 * k}px/${s.w * k}px auto no-repeat"></span>`;
}

export class BattleView {
  private readonly root: HTMLElement;
  private readonly game: Game;
  private on = false;
  private idle = false; // lần vẽ trước không có trận: trận mở sau đó là trận mới, được diễn từ đầu
  private seen = 0; // số beat đã nhận, kể cả phần đã cắt
  private queue: BattleBeat[] = [];
  private shown = new Map<string, Shown>();
  private spots = new Map<string, Spot>();
  private target = '';
  private playing = false;
  private gen = 0;
  private wake: (() => void)[] = [];
  private away = '';
  private guarding = false; // đang thủ thế, theo nhịp đang diễn chứ không theo trạng thái cuối
  private flee = 0; // tỉ lệ thoát trước khi trận kết thúc
  private cur?: { who: string; skill: SkillDef };
  private speed = 1;
  private auto = false;
  private timer = 0;
  private rush = false;
  private fx: { id: string; x: number; y: number; s: number; t0: number; ms: number; k: number }[] = [];
  private raf = 0;
  private reels: { img: HTMLImageElement; f: Fx; x: number; y: number; k: number; t0: number; ms: number; done?: () => void }[] = [];
  private size = '';
  private tip = '';
  private bgPlace = '';
  private last = new Map<HTMLElement, string>();

  constructor(root: HTMLElement, game: Game) {
    this.root = root;
    this.game = game;
    try {
      const s = JSON.parse(localStorage.getItem(KEY) ?? '{}');
      if ([1, 2, 4].includes(s.speed)) this.speed = s.speed;
    } catch { /* không có thì dùng mặc định */ }
    root.addEventListener('click', (e) => this.click(e));
    root.addEventListener('error', (e) => { // ảnh yêu thú không tải được: thay bằng ấn
      const img = e.target as HTMLElement;
      if (img.dataset?.thu) img.outerHTML = beastSvg(img.dataset.thu);
    }, true);
    root.addEventListener('pointerover', (e) => this.hover(e.target as HTMLElement));
    root.addEventListener('focusin', (e) => this.hover(e.target as HTMLElement));
    root.addEventListener('pointerleave', () => this.hover());
    document.addEventListener('keydown', (e) => this.key(e));
  }

  private get run(): RunState { return this.game.run!; }
  private get b(): BattleState { return this.run.battle!; }
  private get me(): Unit { return meOf(this.b); }
  private el<T extends HTMLElement = HTMLElement>(sel: string): T { return this.root.querySelector<T>(sel)!; }
  private unitEl(key: string): HTMLElement | null { return this.root.querySelector(`.bu[data-key="${key}"]`); }
  /** Vá nội dung chỉ khi đổi; giữ tiêu điểm bàn phím ở đúng nút. */
  private set(el: HTMLElement, html: string): void {
    if (this.last.get(el) === html) return;
    this.last.set(el, html);
    const a = document.activeElement as HTMLElement | null, id = a && el.contains(a) ? a.dataset.id : undefined;
    el.innerHTML = html;
    if (id) el.querySelector<HTMLElement>(`[data-id="${id}"]`)?.focus();
  }

  render(): void {
    const b = this.game.run?.battle;
    if (!b) {
      if (this.on) this.close();
      this.idle = true;
      return;
    }
    const fresh = this.idle;
    this.idle = false;
    const total = b.base + b.beats.length;
    if (!this.on) this.open(b, fresh);
    const add = b.beats.slice(Math.max(0, this.seen - b.base));
    this.seen = total;
    this.queue.push(...add);
    if (fresh) this.rewind(add);
    if (this.rush) this.flush();
    else if (this.queue.length) { this.tray(); void this.play(); } else this.settle();
  }

  // ---------- mở, đóng ----------
  private open(b: BattleState, fresh: boolean): void {
    this.on = true;
    this.auto = this.rush = this.guarding = false;
    this.queue = [];
    this.target = '';
    this.seen = fresh ? b.base : b.base + b.beats.length;
    this.shown.clear();
    for (const u of b.units) this.shown.set(u.key, { hp: u.hp, shield: u.shield, states: u.states, down: u.hp <= 0, gone: !!u.fled || (!!u.player && b.end === 'thoat') });
    this.last.clear();
    this.root.hidden = false;
    this.root.className = b.lethal ? 'tu' : 'luan';
    this.root.innerHTML = `<div class="bt-stage"><canvas class="bt-bg"></canvas><div class="bt-units"></div><canvas class="bt-fx"></canvas><canvas class="bt-art"></canvas>
      <i class="bt-rod trai"></i><i class="bt-rod phai"></i>
      <div class="bt-silk"><b></b><span>${b.lethal ? 'Sinh tử' : b.cause.by === 'luan' ? 'Luận bàn' : 'Không mất mạng'}</span></div>
      <ol class="bt-order" aria-label="Nhịp trận: thứ tự ra tay"></ol>
      <details class="bt-log"><summary>Nhật ký</summary><div></div></details>
      <div class="bt-cut" aria-hidden="true"></div><p class="bt-say" role="status"></p></div>
      <div class="bt-tray"><div class="bt-me"></div><div class="bt-mid"><p class="bt-tip"></p><div class="bt-hand"></div></div><div class="bt-acts"></div></div>
      <div class="bt-end" hidden></div>`;
    this.el('.bt-units').innerHTML = b.units.map((u) => `<${u.side === 'dich' ? 'button type="button"' : 'div'} class="bu ${u.side} ${u.kind}" data-key="${u.key}" ${u.side === 'dich' ? `data-id="t${u.key}"` : ''}>
      <span class="bu-top"><span class="bu-bong"></span><span class="bu-chips"></span><span class="bu-ten">${u.el ? elSvg(u.el, 13) : ''}${esc(u.name).replace(/^(.*?)( \d+)?$/, '<span class="t">$1</span><span class="so">$2</span>')}</span><span class="bu-hp"><i class="sau"></i><i class="nay"></i><i class="khien"></i></span></span>
      <span class="bu-hinh"><span class="bu-bongto"></span>${((v) => (v ? `<img class="bu-vh bac${v.bac}" src="${v.img.src}" alt="" draggable="false">` : ''))(vhHinh(u))}${u.vong?.length ? '<svg class="bu-vong sau" aria-hidden="true"></svg>' : ''}<span class="bu-nguoi">${u.kind === 'thu' ? beastHtml(u.beast) : '<span class="bu-sp"></span>'}</span>${u.vong?.length ? '<svg class="bu-vong truoc" aria-hidden="true"></svg>' : ''}</span></${u.side === 'dich' ? 'button' : 'div'}>`).join('');
    if (!fresh) for (const x of b.beats) this.log(x, false);
    for (const el of document.querySelectorAll<HTMLElement>('main')) el.inert = true;
    this.watch ??= new ResizeObserver(() => this.layout());
    this.watch.observe(this.el('.bt-stage'));
    this.size = '';
    this.flee = 0;
    this.tray(); // khay có chữ rồi thì sân mới đúng cỡ
    this.layout();
    for (const u of b.units) { this.paintUnit(u.key); this.pose(u.key, 'dung'); }
  }
  private watch?: ResizeObserver;
  private close(): void {
    this.gen++;
    this.halt();
    this.on = this.playing = this.auto = false;
    this.watch?.disconnect();
    this.root.hidden = true;
    this.root.innerHTML = '';
    for (const el of document.querySelectorAll<HTMLElement>('main')) el.inert = false;
  }
  /** Trận mới: lùi trạng thái về trước những việc sắp diễn. */
  private rewind(list: readonly BattleBeat[]): void {
    for (const x of list) {
      const s = this.shown.get(x.to ?? x.who ?? '');
      if (!s) continue;
      if (x.t === 'mat') s.hp += x.v ?? 0;
      else if (x.t === 'hoi') s.hp -= x.v ?? 0;
      else if (x.t === 'khien') s.shield -= x.v ?? 0;
      if (x.t === 'trang_thai') s.states = s.states.filter((q) => q.id !== x.state);
      s.down = s.gone = false;
    }
    for (const k of this.shown.keys()) this.paintUnit(k);
  }

  // ---------- bố cục ----------
  private layout(): void {
    if (!this.on) return;
    const st = this.el('.bt-stage'), w = st.clientWidth, h = st.clientHeight, dpr = window.devicePixelRatio || 1, size = `${w}x${h}x${dpr}`;
    if (!w || !h || size === this.size) return;
    this.size = size;
    this.root.style.setProperty('--san', `${h}px`);
    this.bgPlace = this.b.place;
    paintBackdrop(this.el<HTMLCanvasElement>('.bt-bg'), this.game.world, this.bgPlace, w, h, dpr);
    const fx = this.el<HTMLCanvasElement>('.bt-fx'), art = this.el<HTMLCanvasElement>('.bt-art');
    fx.width = Math.ceil(w / PX); fx.height = Math.ceil(h / PX);
    art.width = Math.round(w * dpr); art.height = Math.round(h * dpr);
    const foes = this.b.units.filter((u) => u.side === 'dich'), slim = w < 620;
    const table: [number, number][][] = slim
      ? [[[0.7, 0.66]], [[0.52, 0.56], [0.8, 0.84]], [[0.45, 0.54], [0.83, 0.57], [0.66, 0.91]], [[0.43, 0.54], [0.82, 0.54], [0.52, 0.83], [0.84, 0.92]]]
      : [[[0.71, 0.84]], [[0.6, 0.62], [0.79, 0.88]], [[0.56, 0.58], [0.83, 0.64], [0.69, 0.91]], [[0.58, 0.56], [0.79, 0.58], [0.67, 0.87], [0.89, 0.89]]];
    const want = Math.min(h * 0.37, w * (slim ? 0.36 : 0.2)), step = Math.min(dpr, 2), snap = (k: number) => Math.max(1, Math.floor(k * step + 0.6) / step);
    // Có đồng đội thì phe ta đứng theo định vị: hàng trước (cường công, phòng ngự) gần địch nhất, hàng sau (phụ trợ, trị liệu) xa nhất.
    // Người chơi cũng đứng theo định vị của mình. Trong một hàng, người xếp dọc từ sau ra trước.
    const mine = this.b.units.filter((u) => u.side === 'ta'), ours = new Map<string, [number, number]>();
    if (mine.length > 1) {
      const COL = slim ? [0.36, 0.24, 0.12] : [0.4, 0.28, 0.16], YS = [[0.82], [0.66, 0.9], [0.6, 0.76, 0.92], [0.58, 0.7, 0.82, 0.94]];
      for (const r of [0, 1, 2]) {
        const row = mine.filter((u) => (u.row ?? 1) === r);
        // So le trong cùng hàng cho tên khỏi đè nhau.
        row.forEach((u, n) => ours.set(u.key, [COL[r] + (n % 2 ? 0.05 : 0), YS[Math.min(3, row.length - 1)][Math.min(n, 3)]]));
      }
    }
    for (const u of this.b.units) {
      const i = foes.indexOf(u), mineAt = ours.get(u.key);
      const [fx2, at] = mineAt ?? (i < 0 ? (slim ? [0.22, 0.9] : [0.27, 0.86]) : table[Math.min(3, foes.length - 1)][i % 4]);
      const fy = at + (!slim && h < 420 && at < 0.7 ? 0.04 : 0); // sân thấp: hạ hàng sau cho bong bóng khỏi chạm mép trên
      const many = mineAt ? mine.length : foes.length;
      const far = i < 0 && !mineAt ? 1 : (0.62 + 0.38 * Math.min(1, Math.max(0, (fy - 0.48) / 0.36))) * (slim ? [1, 1, 1, 0.8, 0.72][Math.min(4, many)] : 1);
      const sp = this.sheet(u), el = this.unitEl(u.key)!, body = el.querySelector<HTMLElement>('.bu-hinh')!;
      let bw: number, bh: number, k = 1;
      if (sp) {
        // Hình pixel phóng theo bậc cho nét khỏi nhoè; hình anime phóng liên tục.
        const bd = bodyOf(sp);
        k = 'body' in sp ? (want * far) / bd[1] : snap((want * far) / bd[1]);
        bw = bd[0] * k; bh = bd[1] * k;
      } else if (BEAST_IMG[u.beast ?? '']) {
        // Cùng cỡ thân dù dáng cao hay dài: giữ diện tích, chặn bề cao và bề ngang.
        const [iw, ih] = BEAST_IMG[u.beast!], s = Math.min((want * far * 1.02) / Math.sqrt(iw * ih), (want * far * 1.2) / ih, (want * far * 1.45) / iw);
        bw = Math.round(iw * s); bh = Math.round(ih * s);
      } else bw = bh = Math.round(want * far * 0.7);
      const x = Math.max(bw / 2 + (slim ? 10 : 24), Math.min(w * fx2, w - bw / 2 - (slim ? 10 : 24))); // không lấn ra ngoài trục gỗ hai bên
      this.spots.set(u.key, { x, y: h * fy, k, h: bh });
      el.style.left = `${x}px`;
      el.style.top = `${h * fy}px`;
      el.style.zIndex = String(Math.round(fy * 100));
      body.style.width = `${bw}px`; body.style.height = `${bh}px`;
      if (u.vong?.length) for (const svg of el.querySelectorAll<SVGSVGElement>('.bu-vong')) vongSvg(svg, u.vong, bh, svg.classList.contains('truoc'));
      const vh = vhHinh(u), img = el.querySelector<HTMLElement>('.bu-vh');
      // Canh theo cạnh dài nhất: hình nằm ngang (dây thòng lọng) không bị kéo rộng quá người.
      if (vh && img) { const s = (bh * VH_CAO[vh.bac - 1]) / Math.max(vh.img.w, vh.img.h); img.style.width = `${Math.round(vh.img.w * s)}px`; img.style.height = `${Math.round(vh.img.h * s)}px`; }
      if (sp) this.pose(u.key, (el.dataset.pose as Pose) || 'dung');
    }
    this.place();
  }
  private sheet(u: Unit): Sprite | undefined {
    if (u.kind !== 'nguoi') return undefined;
    return (u.hinh && HINH_HS[u.hinh]) || SPRITES[`${anhDang(u.path ?? u.look ?? 'kiem', u.gender)}_${u.gender ?? 'nam'}` as LookId];
  }
  private unit(key: string): Unit | undefined { return this.b.units.find((u) => u.key === key); }
  private pose(key: string, p: Pose): void {
    const u = this.unit(key), el = this.unitEl(key), sp = u && this.sheet(u);
    if (!sp || !el) return;
    el.dataset.pose = p;
    const k = this.spots.get(key)!.k, [x, y, w, h] = sp.poses[p], n = el.querySelector<HTMLElement>('.bu-sp')!;
    n.classList.toggle('anime', 'body' in sp);
    n.style.cssText = `width:${w * k}px;height:${h * k}px;left:${(bodyOf(sp)[0] / 2 - sp.foot[0]) * k}px;bottom:${(sp.foot[1] - h) * k}px;background:url(${sp.src}) ${-x * k}px ${-y * k}px/${sp.w * k}px auto no-repeat`;
  }
  /** Điểm giữa thân một người. */
  private mid(key: string): [number, number] {
    const s = this.spots.get(key);
    return s ? [s.x, s.y - s.h * 0.5] : [0, 0];
  }

  // ---------- vá từng phần ----------
  private paintUnit(key: string): void {
    const u = this.unit(key), el = this.unitEl(key), s = this.shown.get(key);
    if (!u || !el || !s) return;
    const p = Math.max(0, Math.min(1, s.hp / u.maxHp)), hp = el.querySelector<HTMLElement>('.bu-hp')!;
    hp.style.setProperty('--p', String(p));
    hp.style.setProperty('--k', String(Math.min(1, s.shield / u.maxHp)));
    this.set(el.querySelector('.bu-chips')!, s.states.map(chip).join(''));
    el.classList.toggle('guc', s.down);
    el.classList.toggle('chay', s.gone);
    el.classList.toggle('nham', u.side === 'dich' && key === this.target && !s.down && !s.gone);
    el.classList.toggle('manh', u.realm > this.me.realm);
    if (el instanceof HTMLButtonElement) {
      el.disabled = s.down || s.gone;
      el.setAttribute('aria-label', `${u.name}, ${realmName(u.realm, u.stage)}${u.el ? `, hệ ${EL_NAME[u.el]}` : ''}, khí huyết ${Math.round(p * 100)}%${key === this.target ? ', đang nhắm' : ''}`);
      el.setAttribute('aria-pressed', String(key === this.target));
    }
    if (key === this.me.key) this.mine();
  }
  /** Dải khí huyết và chuỗi ngọc linh lực của ta. */
  private mine(): void {
    const u = this.me, s = this.shown.get(u.key)!, n = Math.min(20, Math.ceil(u.maxMp)), each = u.maxMp / n;
    const beads = Array.from({ length: n }, (_, i) => { const f = Math.max(0, Math.min(1, u.mp / each - i)); return `<i style="--f:${f.toFixed(2)}" class="${f > 0.95 ? 'day' : f > 0 ? 'lung' : ''}"></i>`; }).join('');
    this.set(this.el('.bt-me'), `<div class="bt-id"><span class="bt-face">${faceHtml(u)}</span><span><b>${esc(u.name)}</b><small>${realmName(u.realm, u.stage)}${u.el ? ` · ${elSvg(u.el, 14)} ${EL_NAME[u.el]}` : ''}</small></span></div>
      <div class="bt-hp" role="img" aria-label="Khí huyết ${Math.round(s.hp)} trên ${u.maxHp}${s.shield ? `, khiên ${s.shield}` : ''}"><i class="lua" style="width:${Math.max(0, Math.min(100, (s.hp / u.maxHp) * 100))}%"></i>${s.shield ? `<i class="khien" style="width:${Math.min(100, (s.shield / u.maxHp) * 100)}%"></i>` : ''}<span>${s.shield ? '' : 'Khí huyết '}<b>${num(Math.max(0, s.hp))}</b> / ${num(u.maxHp)}${s.shield ? ` <em>+${num(s.shield)}</em>` : ''}</span></div>
      <div class="bt-mp" role="img" aria-label="Linh lực ${u.mp} trên ${u.maxMp}"><span class="soi"></span>${beads}<span class="so">${String(u.mp).replace('.', ',')}<small> / ${String(u.maxMp).replace('.', ',')}</small></span></div>
      <div class="bt-st">${s.states.map((x) => `<span class="${GOOD.includes(x.id) ? 'tot' : ''}">${chip(x)}${STATE_NAME[x.id]}</span>`).join('')}${this.guarding ? '<span class="tot">Đang thủ thế</span>' : ''}${this.b.burns ? `<span>Đã đốt ${this.b.burnYears} năm thọ</span>` : ''}</div>`);
  }

  /** Khay thẻ và nút. */
  private tray(): void {
    const { run, b, me } = this, lock = !!b.end && !this.playing && !this.queue.length, ids = ['thuong', ...me.skills.filter((x) => x !== 'thuong')], mid = (ids.length - 1) / 2;
    this.mine();
    const live = this.playing || this.queue.length > 0; // còn diễn thì lụa theo nhịp 'hiep'
    if (!live) this.el('.bt-silk b').textContent = `Hiệp ${Math.max(1, b.round)}`;
    if (!b.end) this.flee = fleeChance(run);
    this.set(this.el('.bt-hand'), ids.map((id, i) => {
      const s = SKILLS[id], el = isHonSu() ? undefined : s.el ?? me.el, why = b.end && !lock ? undefined : canUse(run, id), used = b.used.includes(id), poor = me.mp < s.cost, cd = me.cd[id] ?? 0;
      const e = lock ? undefined : estimate(run, me, id, this.target || undefined);
      const what = !e || !e.v ? (s.state ? STATE_NAME[s.state.id] : '') : e.kind === 'hoi' ? `+${short(e.v)}` : short(e.v);
      const cls = ['the', s.ult ? 'tk' : '', used ? 'xong' : poor && !lock ? 'up' : why ? 'nghi' : ''].join(' ');
      return `<button type="button" class="${cls}" data-id="s${id}" data-skill="${id}" aria-disabled="${!!why}" style="--a:${((i - mid) * Math.min(3.2, 6 / Math.max(1, mid))).toFixed(1)}deg;--y:${((i - mid) ** 2 * Math.min(2, 9 / Math.max(1, mid * mid))).toFixed(1)}px;--he:${el ? EL[el].color : '#6a5a43'}">
        <span class="nan"><kbd>${i + 1}</kbd><b>${esc(skillName(me, id))}</b><span class="luc${e?.v ? '' : ' chu'}">${!e?.v || e.kind === 'hoi' ? '' : e.kind === 'khien' ? SHIELD : '<small>ước</small> '}${esc(what)}</span>
        <span class="nhan">${used ? '<i>đã ra</i>' : cd ? `<i class="bk">nghỉ ${cd}<span class="dai"> hiệp</span></i>` : `${e && e.em > 1 ? '<i class="kh">khắc</i>' : e && e.em < 1 ? '<i class="bk">bị khắc</i>' : ''}${s.aoe ? '<i>cả bọn</i>' : s.hits ? `<i>${s.hits} đòn</i>` : ''}`}</span>
        <span class="chan">${el ? elSvg(el, 17) : ''}<span class="gia"><u></u>${s.cost}</span></span></span></button>`;
    }).join(''));
    const burn = b.end && !lock ? undefined : burnBlock(run), items = battleItems(run);
    const go = (id: string, text: string, sub: string, k: string, off = false, cls = '') => `<button type="button" class="${cls}" data-id="${id}" data-do="${id}" ${off || lock ? 'disabled' : ''}><b>${text}</b>${sub ? `<small>${sub}</small>` : ''}<kbd>${k}</kbd></button>`;
    this.set(this.el('.bt-acts'), `<div class="bt-go">${go('het_luot', 'Hết lượt', 'hoặc phím cách', 'Enter', false, 'chinh')}
      ${go('dieu_tuc', 'Điều tức', b.used.length ? 'đã ra chiêu' : `hồi 35% ${MP()}, đỡ đòn`, 'T', b.used.length > 0)}
      ${go('dot_tho', 'Đốt thọ', burn && !b.end ? esc(burn) : `mất ${burnCost(run)} năm, công ×1,5`, 'D', !!burn, 'mau')}
      ${go('thoat', 'Thoát thân', b.noFlee ? 'không có đường' : b.end && !this.flee ? 'trận đã xong' : `${Math.round(this.flee * 100)}% thành`, 'R', !!b.noFlee, canUy(run) ? '' : 'rong')}
      ${canUy(run) ? go('uy_ap', 'Uy áp', 'địch bỏ chạy hết', 'U') : ''}</div>
      <div class="bt-vat" aria-label="Vật phẩm">${items.length ? items.map((i) => `<button type="button" data-id="v${i.id}" data-vat="${i.id}" ${b.itemUsed || lock ? 'disabled' : ''}><svg viewBox="0 0 16 16" width="17" height="17" aria-hidden="true"><path d="${itemPath(i.id)}" fill="currentColor" fill-rule="evenodd"/></svg>${esc(this.game.items.get(i.id)?.name ?? i.id)} ×${i.n}</button>`).join('') : '<span class="sub">Không có vật dùng trong trận</span>'}</div>
      <div class="bt-may"><button type="button" data-id="may" data-do="may" aria-pressed="${this.auto}" ${lock ? 'disabled' : ''}>Máy đánh <kbd>M</kbd></button><button type="button" data-id="nhanh" data-do="nhanh" ${lock ? 'disabled' : ''}>Đánh nhanh <kbd>N</kbd></button><span class="toc" role="group" aria-label="Tốc độ diễn">${[1, 2, 4].map((v) => `<button type="button" data-id="x${v}" data-toc="${v}" aria-pressed="${v === this.speed}">×${v}</button>`).join('')}</span></div>`);
    this.hint();
  }
  private bubbles(): void {
    const many = this.b.units.filter((u) => u.side === 'dich' && u.hp > 0 && !u.fled).length > 2;
    for (const u of this.b.units) {
      if (u.side !== 'dich') continue;
      const v = this.playing ? undefined : intentView(this.run, u, this.game.world), el = this.unitEl(u.key)!.querySelector<HTMLElement>('.bu-bong')!;
      const heal = v?.kind === 'hoi' || v?.kind === 'khien' || v?.kind === 'trang_thai' || v?.kind === 'ho_tro' || v?.kind === 'linh_vuc';
      this.set(el, !v ? '' : !v.known ? '<b>Không dò được</b><small class="tat">?</small>' : `<b>${esc(v.name ?? '')}</b>${v.dmg ? `<i>${num(v.dmg)}</i>` : heal ? `<small>${v.kind === 'hoi' ? 'hồi máu' : v.kind === 'khien' ? 'dựng khiên' : 'thi thuật'}</small>` : '<small class="tat">đánh</small>'}`);
      el.classList.toggle('co', !!v);
      el.classList.toggle('gon', many && u.key !== this.target);
      el.classList.toggle('hiem', !!v?.dmg && v.dmg >= this.me.hp + this.me.shield);
    }
    this.place();
  }
  /** Bảng tên và bong bóng không tràn mép sân, không chui dưới lụa, nút Nhật ký, cột nhịp trận, không đè nhau. Tính theo chỗ đứng, không theo hình đang chuyển động. */
  private place(): void {
    if (!this.spots.size) return;
    type Box = [number, number, number, number];
    const st = this.el('.bt-stage'), w = st.clientWidth, edge = w < 620 ? 12 : 24, silk = this.el('.bt-silk'), log = this.el('.bt-log summary'), lr = log.getBoundingClientRect(), sr = st.getBoundingClientRect(), ord = this.el('.bt-order');
    const fixed: Box[] = [
      [silk.offsetLeft - silk.offsetWidth / 2 - 6, 0, silk.offsetLeft + silk.offsetWidth / 2 + 6, silk.offsetHeight],
      [lr.left - sr.left - 6, 0, w, lr.bottom - sr.top + 2],
      [0, ord.offsetTop, ord.offsetLeft + ([...ord.querySelectorAll('span')][0]?.offsetWidth ?? 0) + 4, ord.offsetTop + ord.offsetHeight + 2],
    ];
    const list = this.b.units.filter((u) => { const s = this.shown.get(u.key); return s && !s.down && !s.gone; }).sort((a, b) => Number(!!b.player) - Number(!!a.player) || this.spots.get(a.key)!.y - this.spots.get(b.key)!.y);
    this.root.classList.toggle('dong', list.length > 3 && (w < 620 || st.clientHeight < 420)); // chật thì thu gọn bảng tên
    // Hai lượt: lượt sau ai cũng né theo chỗ người khác vừa chọn.
    const own = new Map<string, Box>();
    for (const u of [...list, ...list]) {
      const taken = [...fixed, ...[...own].filter(([k]) => k !== u.key).map(([, b]) => b)];
      const top = this.unitEl(u.key)!.querySelector<HTMLElement>('.bu-top')!, s = this.spots.get(u.key)!, tw = top.offsetWidth, th = top.offsetHeight, x0 = s.x - tw / 2, y0 = s.y - s.h - 5 - th;
      let best: [number, number] | undefined, low = Infinity;
      for (const dy of [0, 8, -8, 16, -16, 24, -24, 32, -32, 42, 54, 66]) for (let i = 0; i <= 20; i++) for (const dx of i ? [i * 5, -i * 5] : [0]) {
        const b: Box = [x0 + dx, y0 + dy, x0 + dx + tw, y0 + dy + th];
        let cost = Math.abs(dx) + Math.abs(dy) * 1.4;
        if (cost >= low || b[0] < edge || b[2] > w - edge || b[1] < 2) continue;
        for (const q of taken) if (b[0] < q[2] && b[2] > q[0] && b[1] < q[3] && b[3] > q[1]) cost += 400 + (Math.min(b[2], q[2]) - Math.max(b[0], q[0])) * (Math.min(b[3], q[3]) - Math.max(b[1], q[1]));
        if (cost < low) { best = [dx, dy]; low = cost; }
      }
      const [dx, dy] = best ?? [Math.max(edge - x0, Math.min(0, w - edge - x0 - tw)), Math.max(0, 2 - y0)];
      top.style.translate = `${Math.round(dx)}px ${Math.round(dy)}px`;
      own.set(u.key, [x0 + dx, y0 + dy, x0 + dx + tw, y0 + dy + th]);
    }
  }
  private hint(): void {
    const t = this.unit(this.target);
    const def = t ? `Nhắm <b>${esc(t.name)}</b>, ${realmName(t.realm, t.stage)}${t.el ? `, hệ ${EL_NAME[t.el]}` : ''}${this.b.units.filter((u) => u.side === 'dich').length > 1 ? '<span class="phim">. Tab hoặc bấm vào địch để đổi</span>' : ''}.` : '';
    this.set(this.el('.bt-tip'), this.game.message ? `<span class="loi">${esc(this.game.message)}</span>` : this.tip || def);
  }
  private hover(el?: HTMLElement): void {
    if (!this.on) return;
    const id = el?.closest<HTMLElement>('[data-skill]')?.dataset.skill, vat = el?.closest<HTMLElement>('[data-vat]')?.dataset.vat;
    const s = id ? SKILLS[id] : undefined, why = id && !(this.b.end && this.playing) ? canUse(this.run, id) : undefined;
    // Hồn sư: hồn kỹ không có lời tả riêng, tả theo tác dụng thật của chiêu.
    const tip = s ? `<b>${esc(skillName(this.me, s.id))}</b>: ${esc(this.me.names?.[s.id] ? describe(s) : s.about)} <span class="sub">${kindName(s)}${s.aoe ? ', mọi kẻ địch' : ''}${s.cooldown ? `, nghỉ ${s.cooldown} hiệp` : ''}${s.cost ? `, ${s.cost} ${MP()}` : ''}${(this.me.power?.[s.id] ?? 1) !== 1 ? `, uy ×${String(Math.round(this.me.power![s.id] * 100) / 100).replace('.', ',')}` : ''}.</span>${why ? ` <span class="loi">${esc(why)}</span>` : ''}` : vat ? `<b>${esc(this.game.items.get(vat)?.name ?? '')}</b>: mỗi hiệp dùng một vật. ${esc(this.game.items.get(vat)?.about ?? '')}` : '';
    if (tip !== this.tip) { this.tip = tip; this.hint(); }
    const cost = s && !why ? s.cost : 0, beads = this.root.querySelectorAll<HTMLElement>('.bt-mp > i'), each = this.me.maxMp / (beads.length || 1), lo = this.me.mp - cost;
    beads.forEach((x, i) => x.classList.toggle('mat', cost > 0 && (i + 0.5) * each > lo && (i + 0.1) * each < this.me.mp));
  }
  private orderList(now: string): void {
    if (this.playing && this.el('.bt-order').childElementCount) {
      for (const li of this.root.querySelectorAll<HTMLElement>('.bt-order li')) li.classList.toggle('nay', li.dataset.u === now);
      this.last.delete(this.el('.bt-order'));
      return;
    }
    const keys = order(this.run), acted = this.b.acted;
    this.set(this.el('.bt-order'), keys.map((k) => { const u = this.unit(k)!; return `<li data-u="${k}" class="${u.side}${k === now ? ' nay' : ''}${acted.includes(k) ? ' roi' : ''}" title="${esc(u.name)}"><span>${faceHtml(u)}</span><small>${esc(u.player ? 'Ngươi' : u.name)}</small></li>`; }).join(''));
  }

  /** Hết hàng đợi: mọi thứ khớp trạng thái thật. */
  private settle(): void {
    if (!this.on) return;
    const { b } = this;
    this.root.classList.remove('dien');
    for (const u of b.units) {
      this.shown.set(u.key, { hp: u.hp, shield: u.shield, states: u.states, down: u.hp <= 0, gone: !!u.fled || (!!u.player && b.end === 'thoat') });
      const el = this.unitEl(u.key)!;
      el.style.removeProperty('--dx'); el.style.removeProperty('--dy');
      this.pose(u.key, b.end === 'thang' && u.player ? 'phep' : 'dung');
    }
    this.away = '';
    this.guarding = false;
    this.cur = undefined;
    const foes = b.units.filter((u) => u.side === 'dich' && u.hp > 0 && !u.fled);
    if (!foes.some((u) => u.key === this.target)) this.target = foes[0]?.key ?? '';
    for (const u of b.units) this.paintUnit(u.key);
    this.tray();
    this.orderList(this.me.key);
    this.bubbles(); // sau cột nhịp trận: bảng tên phải tránh cột ấy
    this.ending();
    clearTimeout(this.timer);
    if (this.auto && !b.end) this.timer = window.setTimeout(() => this.auto && this.on && this.act({ do: 'may' }), 420 / this.speed);
  }
  private ending(): void {
    const { b } = this, box = this.el('.bt-end');
    if (!b.end) { box.hidden = true; return; }
    if (!box.hidden) return;
    const s = b.spoils, u = this.me, lost = Math.round((1 - u.hp / u.maxHp) * 100);
    const spar = b.cause.by === 'luan', name = { thang: spar ? 'Thắng nửa chiêu' : 'Thắng trận', thua: spar ? 'Nhận thua' : 'Ngã xuống', thoat: 'Thoát thân', hoa: 'Bất phân thắng bại' }[b.end];
    const gain = s ? [...(s.stones ? [tienNote(s.stones)] : []), ...(s.exp ? [`${this.run.player.hs ? 'Hồn lực' : 'Tu vi'} +${String(Math.round(s.exp * 1000) / 10).replace('.', ',')}%`] : []), ...(b.end === 'thang' && b.cause.by === 'tong' ? [`Công đóng góp +${num(b.cause.cong)}`] : []), ...s.items.map(([id, n]) => `${this.game.items.get(id)?.name ?? id} +${n}`)] : [];
    box.innerHTML = `<div class="cuon ${b.end}" role="dialog" aria-label="${name}"><h2>${name}</h2><p>${{ thang: `Sau ${b.round} hiệp, sân đấu lặng đi.`, thua: b.lethal ? 'Sống chết giờ nhờ khí vận.' : spar ? 'Đối phương dừng tay đúng lúc.' : 'Ngươi không đứng dậy nổi, nhưng giữ được mạng.', thoat: 'Tiếng gió rít bên tai, phía sau không còn ai đuổi.', hoa: 'Hai bên kiệt sức, không ai hạ được ai.' }[b.end]}</p>
      ${gain.length ? `<ul>${gain.map((g) => `<li>${esc(g)}</li>`).join('')}</ul>` : ''}
      <p class="sub">${lost > 0 ? `Mất ${lost}% khí huyết.` : 'Không hề hấn gì.'}${b.burnYears ? ` Đã đốt ${b.burnYears} năm thọ nguyên.` : ''}</p><button type="button" class="chinh" data-id="dong" data-do="dong"><b>Tiếp tục</b><kbd>Enter</kbd></button></div>`;
    box.hidden = false;
    this.el('.bt-end button').focus({ preventScroll: true });
  }

  // ---------- thao tác ----------
  private act(a: BattleAct): void {
    clearTimeout(this.timer);
    this.rush = a.do === 'nhanh';
    this.tip = '';
    const ok = this.game.battle(a);
    this.rush = false;
    if (!ok) { this.auto = false; if (this.on) { this.tray(); this.hint(); } }
  }
  private doAct(id: string): void {
    if (id === 'may') {
      this.auto = !this.auto;
      if (this.playing) { this.tray(); return; }
      if (this.auto) this.act({ do: 'may' }); else this.tray();
      return;
    }
    if (this.playing) { this.flush(); if (id !== 'nhanh') return; }
    if (this.b.end ? id === 'dong' : true) this.act({ do: id } as BattleAct);
  }
  private skill(id: string): void {
    // Đang diễn mà đã sang hiệp thì chỉ bỏ qua, để không ra chiêu khi chưa thấy chuyện gì vừa xảy ra.
    if (this.playing) { const turned = this.queue.some((x) => x.t === 'hiep'); this.flush(); if (turned) return; }
    if (this.b.end) return;
    const why = canUse(this.run, id);
    if (why) { this.tip = `<span class="loi">${esc(why)}</span>`; this.hint(); return; }
    this.act({ do: 'chieu', id, ...(this.target && { target: this.target }) });
  }
  private pick(key: string): void {
    if (this.playing) this.flush();
    const s = this.shown.get(key);
    if (!s || s.down || s.gone) return;
    this.target = key;
    for (const u of this.b.units) this.paintUnit(u.key);
    this.tray();
    this.bubbles();
  }
  private click(e: MouseEvent): void {
    const t = (e.target as HTMLElement).closest<HTMLElement>('button, summary');
    if (!t) { if (this.playing && (e.target as HTMLElement).closest('.bt-stage')) this.flush(); return; }
    const d = t.dataset;
    // Bấm chuột xong thì nhả tiêu điểm, để phím cách không bấm lại nút ấy.
    if (e.detail > 0) t.blur();
    if (d.toc) { this.speed = Number(d.toc); try { localStorage.setItem(KEY, JSON.stringify({ speed: this.speed })); } catch { /* không lưu được thì thôi */ } this.tray(); }
    else if (d.key) this.pick(d.key);
    else if (d.skill) this.skill(d.skill);
    else if (d.vat) { if (this.playing) this.flush(); this.act({ do: 'vat', id: d.vat, ...(this.target && { target: this.target }) }); }
    else if (d.do) this.doAct(d.do);
  }
  private key(e: KeyboardEvent): void {
    if (!this.on || e.ctrlKey || e.altKey || e.metaKey || document.querySelector('dialog[open]')) return;
    const a = document.activeElement as HTMLElement | null, onBtn = !!a && this.root.contains(a) && a.matches('button, summary'), k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    const stop = () => e.preventDefault();
    if (k === ' ' || k === 'Enter') {
      if (e.repeat) { stop(); return; }
      if (this.playing) { stop(); this.flush(); } else if (!onBtn) { stop(); this.doAct(this.b.end ? 'dong' : 'het_luot'); }
      return;
    }
    if (e.repeat) return;
    if (this.b.end && !this.playing) return;
    if (k === 'Tab') {
      const list = this.b.units.filter((u) => u.side === 'dich' && u.hp > 0 && !u.fled);
      if (list.length < 2) return;
      stop();
      const i = list.findIndex((u) => u.key === this.target);
      this.pick(list[(i + (e.shiftKey ? -1 : 1) + list.length) % list.length].key);
    } else if (/^[1-9]$/.test(k)) {
      const c = this.root.querySelectorAll<HTMLElement>('.bt-hand .the')[Number(k) - 1];
      if (c) { stop(); this.skill(c.dataset.skill!); }
    } else if (k === 'ArrowLeft' || k === 'ArrowRight') {
      // Đi qua lại giữa các nút bằng phím mũi tên, vì Tab dùng để đổi mục tiêu.
      const all = [...this.root.querySelectorAll<HTMLElement>('.bt-tray button:not(:disabled), .bt-log summary')], i = a ? all.indexOf(a) : -1;
      stop();
      all[i < 0 ? 0 : (i + (k === 'ArrowRight' ? 1 : -1) + all.length) % all.length]?.focus();
    } else {
      const go = ({ t: 'dieu_tuc', d: 'dot_tho', r: 'thoat', u: 'uy_ap', m: 'may', n: 'nhanh' } as Record<string, string>)[k];
      const bt = go && this.root.querySelector<HTMLButtonElement>(`.bt-acts [data-do="${go}"]`);
      if (bt && !bt.disabled) { stop(); this.doAct(go); } else if (k === 'l') this.el<HTMLDetailsElement>('.bt-log').open = !this.el<HTMLDetailsElement>('.bt-log').open;
    }
  }

  // ---------- diễn ----------
  private sleep(ms: number): Promise<void> {
    return new Promise((ok) => { const t = setTimeout(ok, (ms * (calm() ? 0.6 : 1)) / this.speed); this.wake.push(() => { clearTimeout(t); ok(); }); });
  }
  private halt(): void {
    for (const f of this.wake.splice(0)) f();
    for (const x of this.root.getAnimations?.({ subtree: true }) ?? []) if (!(x instanceof CSSTransition) && !(x instanceof CSSAnimation)) x.cancel();
    this.fx = [];
    this.reels = [];
    if (!this.raf && this.on) this.raf = requestAnimationFrame(() => this.frame());
    this.root.querySelectorAll('.so-bay').forEach((x) => x.remove());
    this.root.querySelector('.bt-cut')?.replaceChildren();
    this.root.classList.remove('toi');
    this.root.querySelectorAll('.bu.vao').forEach((x) => x.classList.remove('vao'));
  }
  /** Bỏ qua phần còn lại: mọi beat vẫn vào nhật ký, màn hiện trạng thái cuối. */
  private flush(): void {
    this.gen++;
    const rest = this.queue.splice(0);
    for (const x of rest) this.log(x, false);
    this.halt();
    this.playing = false;
    if (rest.length) this.el('.bt-say').textContent = rest.at(-1)!.text;
    this.settle();
  }
  private async play(): Promise<void> {
    if (this.playing) return;
    this.playing = true;
    const gen = this.gen;
    this.root.classList.add('dien');
    while (this.queue.length) {
      const x = this.queue.shift()!;
      await this.perform(x);
      if (gen !== this.gen) return;
    }
    await this.home();
    if (gen !== this.gen) return;
    this.playing = false;
    this.settle();
  }
  private log(x: BattleBeat, say = true): void {
    const box = this.el('.bt-log > div'), p = document.createElement('p'), mine = x.to === this.me.key;
    p.className = x.t === 'hiep' ? 'hiep' : x.t === 'mat' ? (mine ? 'bad' : '') : x.t === 'hoi' ? 'good' : x.t === 'het' || x.t === 'guc' ? 'mark' : '';
    p.textContent = x.text;
    box.append(p);
    while (box.childElementCount > 220) box.firstElementChild!.remove();
    box.scrollTop = box.scrollHeight;
    if (say) this.el('.bt-say').textContent = x.text;
  }
  private async home(): Promise<void> {
    if (!this.away) return;
    const el = this.unitEl(this.away);
    this.pose(this.away, 'dung');
    el?.style.removeProperty('--dx'); el?.style.removeProperty('--dy');
    this.away = '';
    await this.sleep(150);
  }
  private async perform(x: BattleBeat): Promise<void> {
    const gen = this.gen, s = this.shown.get(x.to ?? x.who ?? ''), next = this.queue[0];
    if (!HIT.includes(x.t)) await this.home();
    if (gen !== this.gen) return;
    this.log(x);
    switch (x.t) {
      case 'hiep':
        for (const u of this.b.units) this.pose(u.key, 'dung');
        this.guarding = false;
        this.mine();
        this.el('.bt-silk b').textContent = `Hiệp ${x.v ?? this.b.round}`;
        if (!calm()) this.el('.bt-silk').animate([{ transform: 'translateX(-50%) scaleY(.2)' }, { transform: 'translateX(-50%) scaleY(1.06)' }, { transform: 'translateX(-50%)' }], { duration: 380 / this.speed, easing: 'ease-out' });
        await this.sleep(520);
        break;
      case 'chieu': await this.cast(x); break;
      case 'mat': {
        if (s) s.hp = Math.max(0, s.hp - (x.v ?? 0));
        const tick = x.state === 'doc' || x.state === 'chay_mau' || x.state === 'thieu';
        if (x.to) {
          this.fly(x.to, `−${num(x.v ?? 0)}`, `${x.crit ? 'bao' : ''} ${tick ? 'doc' : ''}`, (x.em ?? 1) > 1 ? 'đòn nặng' : (x.em ?? 1) < 1 ? 'đòn nhẹ' : x.crit ? 'bạo kích' : '');
          this.hit(x.to, !!x.crit);
          if (tick) this.spark(x.to, x.state === 'doc' ? 'doc' : 'chem');
          else if (x.who !== x.to) this.spark(x.to, this.cur && !this.cur.skill.ult ? this.cur.skill.fx : 'no');
        }
        this.paintUnit(x.to ?? '');
        await this.sleep(next && HIT.includes(next.t) ? (next.to === x.to ? 190 : 130) : 420);
        break;
      }
      case 'hoi': if (s) { s.hp += x.v ?? 0; if (s.down && s.hp > 0) s.down = false; } this.fly(x.to!, `+${num(x.v ?? 0)}`, 'hoi'); this.spark(x.to!, 'hoi'); this.paintUnit(x.to!); await this.sleep(420); break;
      case 'khien':
        if (s) s.shield = Math.max(0, s.shield + (x.v ?? 0));
        this.fly(x.to!, (x.v ?? 0) < 0 ? `đỡ ${num(-x.v!)}` : `khiên ${num(x.v ?? 0)}`, 'khien');
        this.spark(x.to!, 'khien');
        this.paintUnit(x.to!);
        await this.sleep((x.v ?? 0) < 0 ? 200 : 420);
        break;
      case 'trang_thai':
        if (s && x.state) { s.states = [...s.states.filter((q) => q.id !== x.state), { id: x.state, turns: 1, v: x.v ?? 0 }]; this.fly(x.to!, STATE_NAME[x.state], GOOD.includes(x.state) ? 'hoi nho' : 'trang nho'); }
        this.paintUnit(x.to!);
        await this.sleep(300);
        break;
      case 'ne':
        this.fly(x.to!, 'né', 'ne');
        if (x.to && !calm()) this.unitEl(x.to)?.querySelector('.bu-hinh')!.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateX(26px)', opacity: 0.4 }, { transform: 'none', opacity: 1 }], { duration: 320 / this.speed });
        await this.sleep(300);
        break;
      case 'guc': if (s) s.down = true; this.paintUnit(x.to!); await this.sleep(520); break;
      case 'chay': { const q = this.shown.get(x.who ?? ''); if (q) q.gone = true; this.paintUnit(x.who!); await this.sleep(next?.t === 'chay' ? 160 : 520); break; }
      case 'loi':
        if (x.who && x.v) { this.spark(x.who, 'hoa'); this.pose(x.who, 'phep'); this.mine(); }
        else if (x.who === this.me.key) {
          this.pose(x.who, x.skill === 'dieu_tuc' ? 'thien' : 'phep');
          if (x.skill === 'dieu_tuc') { this.guarding = true; this.mine(); }
        }
        await this.sleep(620);
        break;
      case 'het': await this.sleep(500); break;
    }
  }
  /** Những người sẽ chịu chiêu vừa tung, nhìn trước trong hàng đợi. */
  private victims(x: BattleBeat): string[] {
    const out = new Set<string>();
    for (const q of this.queue) {
      if (q.t === 'chieu' || q.t === 'hiep') break;
      if (q.to && q.to !== x.who) out.add(q.to);
    }
    return out.size ? [...out] : x.to ? [x.to] : [];
  }
  private async cast(x: BattleBeat): Promise<void> {
    const gen = this.gen, s = SKILLS[x.skill ?? 'thuong'] ?? SKILLS.thuong, who = x.who!, u = this.unit(who), el = this.unitEl(who);
    this.cur = { who, skill: s };
    this.orderList(who);
    el?.querySelector('.bu-bong')?.classList.remove('co');
    if (!u || !el) return;
    // Hồn kỹ: vòng hồn hoàn của chiêu ấy bừng sáng.
    const n = x.skill ? u.kyVong?.[x.skill] : undefined;
    if (n) {
      const gs = el.querySelectorAll(`.bu-vong g[data-n="${n}"]`);
      gs.forEach((g) => g.classList.add('sang'));
      setTimeout(() => gs.forEach((g) => g.classList.remove('sang')), 1100 / this.speed);
    }
    if (s.ult) { await this.ultimate(x, s, u); return; }
    const aim = x.to && x.to !== who ? x.to : '';
    if (aim && MELEE.includes(s.fx)) {
      const a = this.spots.get(who)!, b = this.spots.get(aim)!, side = a.x < b.x ? -1 : 1, gap = 34 + (a.h + b.h) * 0.2;
      el.style.setProperty('--dx', `${b.x + side * gap - a.x}px`);
      el.style.setProperty('--dy', `${b.y + 2 - a.y}px`);
      this.away = who;
      for (const p of ['di1', 'di2', 'di1'] as const) { this.pose(who, p); await this.sleep(75); if (gen !== this.gen) return; }
      this.pose(who, 'thu');
      await this.sleep(70);
      if (gen !== this.gen) return;
      this.pose(who, 'danh');
      this.lunge(el, u);
      await this.sleep(90);
      return;
    }
    this.pose(who, 'thu');
    await this.sleep(120);
    if (gen !== this.gen) return;
    this.pose(who, 'phep');
    this.lunge(el, u);
    this.away = who; // để hồi dáng khi xong chiêu
    if (aim && s.kind === 'trang_thai') for (const k of this.victims(x)) this.spark(k, s.fx);
    else if (!aim) this.spark(who, s.fx);
    await this.sleep(240);
  }
  private lunge(el: HTMLElement, u: Unit): void {
    if (calm()) return;
    const dir = u.side === 'ta' ? 1 : -1, flip = u.kind === 'nguoi' && u.side === 'dich' ? 'scaleX(-1)' : '', rest = flip || 'none';
    const tilt = u.kind === 'thu' ? ` rotate(${dir * 14}deg) scale(1.12)` : '';
    el.querySelector('.bu-nguoi')!.animate([{ transform: rest }, { transform: `translateX(${dir * 14}px) ${flip}${tilt}` }, { transform: rest }], { duration: 260 / this.speed, easing: 'ease-out' });
  }
  private hit(key: string, hard: boolean): void {
    const el = this.unitEl(key)?.querySelector('.bu-hinh');
    if (!el || calm()) return;
    const d = key === this.me.key ? -1 : 1, k = hard ? 12 : 7;
    el.animate([{ transform: 'none', filter: 'none' }, { transform: `translateX(${d * k}px)`, filter: 'brightness(1.9) saturate(.4)' }, { transform: `translateX(${-d * k * 0.5}px)`, filter: 'none' }, { transform: 'none' }], { duration: 260 / this.speed });
    if (hard) this.el('.bt-stage').animate([{ transform: 'none' }, { transform: 'translate(4px,-3px)' }, { transform: 'translate(-4px,2px)' }, { transform: 'none' }], { duration: 220 / this.speed });
  }
  /** Số bay. */
  private fly(key: string, text: string, cls: string, note = ''): void {
    const [x, y] = this.mid(key), s = this.spots.get(key);
    if (!s) return;
    const st = this.el('.bt-stage'), w = st.clientWidth, slim = w < 620, nho = cls.includes('nho');
    const live = this.root.querySelectorAll(`.so-bay[data-k="${key}"]${nho ? '.nho' : ':not(.nho)'}`).length, n = document.createElement('span');
    n.className = `so-bay ${cls}`;
    n.dataset.k = key;
    n.innerHTML = `${esc(text)}${note ? `<small>${note}</small>` : ''}`;
    st.append(n);
    // Chữ trạng thái ở ngang thân. Số xếp từng nấc: giữa, rồi hai bên cùng nấc trên, rồi lại giữa.
    const half = n.offsetWidth / 2 + 12, dx = nho ? 0 : [0, 1, -1][live % 3] * (slim ? 44 : 52), step = [0, 1, 1, 2, 3, 3][live % 6] * (slim ? 46 : 54);
    n.style.left = `${Math.max(half, Math.min(w - half, x + dx))}px`;
    n.style.top = `${nho ? y + s.h * 0.16 + (live % 3) * 22 : Math.max(56, y - s.h * 0.2 - step)}px`;
    const a = n.animate(calm() ? [{ opacity: 1 }, { opacity: 1, offset: 0.8 }, { opacity: 0 }] : [{ transform: 'translate(-50%,-20%) scale(.5)', opacity: 0 }, { transform: 'translate(-50%,-70%) scale(1.15)', opacity: 1, offset: 0.2 }, { transform: 'translate(-50%,-110%) scale(1)', opacity: 1, offset: 0.7 }, { transform: 'translate(-50%,-170%) scale(1)', opacity: 0 }], { duration: 1000 / this.speed ** 0.6, fill: 'forwards' });
    a.onfinish = () => n.remove();
  }
  private spark(key: string, id: string): void {
    if (calm()) return;
    const [x, y] = this.mid(key), s = this.spots.get(key);
    if (!s) return;
    const art = FX[id];
    if (art && !id.startsWith('tk_')) this.roll(art, x, y, s.k * 1.15);
    this.fx.push({ id, x: x / PX, y: y / PX, s: (s.h * 0.5) / PX, t0: performance.now(), ms: (FX_MS[id] ?? 480) / this.speed ** 0.7, k: (this.fx.length + Math.round(x)) % 97 });
    this.tick();
  }
  private tick(): void {
    if (!this.raf) this.raf = requestAnimationFrame(() => this.frame());
  }
  private frame(): void {
    this.raf = 0;
    const el = this.root.querySelector<HTMLCanvasElement>('.bt-fx'), art = this.root.querySelector<HTMLCanvasElement>('.bt-art');
    if (!el || !art) { this.fx = []; this.reels = []; return; }
    const c = el.getContext('2d')!, a = art.getContext('2d')!, now = performance.now(), dpr = window.devicePixelRatio || 1;
    c.clearRect(0, 0, el.width, el.height);
    this.fx = this.fx.filter((f) => now - f.t0 < f.ms);
    for (const f of this.fx) if (!FX[f.id] || f.id === 'hoi' || f.id === 'doc') drawFx(c, f.id, Math.max(0, now - f.t0) / f.ms, f.x, f.y, f.s, f.k);
    a.setTransform(1, 0, 0, 1, 0, 0);
    a.clearRect(0, 0, art.width, art.height);
    a.setTransform(dpr, 0, 0, dpr, 0, 0);
    a.imageSmoothingEnabled = false;
    const over = this.reels.filter((r) => now - r.t0 >= r.ms * r.f.frames.length);
    this.reels = this.reels.filter((r) => !over.includes(r));
    for (const r of this.reels) {
      const t = (now - r.t0) / r.ms, [x, y, w, h] = r.f.frames[Math.max(0, Math.min(r.f.frames.length - 1, Math.floor(t)))], left = r.f.frames.length - t;
      a.globalCompositeOperation = (r.f.blend as GlobalCompositeOperation) || 'source-over';
      a.globalAlpha = Math.min(1, left * 1.4);
      a.drawImage(r.img, x, y, w, h, Math.round(r.x - (w * r.k) / 2), Math.round(r.y - (h * r.k) / 2), w * r.k, h * r.k);
    }
    a.globalAlpha = 1;
    a.globalCompositeOperation = 'source-over';
    for (const r of over) r.done?.();
    if (this.fx.length || this.reels.length) this.tick();
  }
  /** Chạy một chuỗi khung tranh; ảnh hỏng thì bỏ qua. */
  private roll(f: Fx, x: number, y: number, k: number, done?: () => void): void {
    const img = new Image(), gen = this.gen;
    img.onload = () => { if (gen === this.gen && this.on) { this.reels.push({ img, f, x, y, k, t0: performance.now(), ms: f.ms / this.speed ** 0.7, ...(done && { done }) }); this.tick(); } };
    if (done) img.onerror = done;
    img.src = f.src;
  }
  /** Tuyệt kỹ: sân tối lại, nêu tên chiêu, rồi chuỗi khung hình. */
  private async ultimate(x: BattleBeat, s: SkillDef, u: Unit): Promise<void> {
    const gen = this.gen, cut = this.el('.bt-cut'), el = this.unitEl(u.key)!;
    this.pose(u.key, 'phep');
    this.away = u.key;
    this.root.classList.add('toi');
    el.classList.add('vao');
    cut.innerHTML = `<div class="phuong ${u.side}" style="--he:${u.el ? EL[u.el].deep : '#5a1712'}"><small>${esc(u.player ? 'Ngươi thi triển' : u.name)}</small><b>${skillName(u, s.id).split(' ').map((w) => `<span>${esc(w)}</span>`).join(' ')}</b></div>`;
    await this.sleep(760);
    if (gen !== this.gen) return;
    const keys = this.victims(x);
    if (!calm()) await this.reel(s.fx, u.key, keys);
    else await this.sleep(400);
    if (gen !== this.gen) return;
    cut.replaceChildren();
    el.classList.remove('vao');
    this.root.classList.remove('toi');
    await this.sleep(120);
  }
  /** Chuỗi khung của tuyệt kỹ. Chờ xong, hoặc bị bỏ qua, hoặc quá lâu không tải được ảnh. */
  private async reel(id: string, who: string, keys: readonly string[]): Promise<void> {
    const f = FX[id], st = this.el('.bt-stage'), w = st.clientWidth, h = st.clientHeight;
    if (!f) { for (const k of keys) this.spark(k, 'no'); await this.sleep(500); return; }
    const mids = (f.anchor === 'ta' || !keys.length ? [who] : keys).map((k) => this.mid(k)), mean = (n: 0 | 1) => mids.reduce((a, m) => a + m[n], 0) / mids.length;
    const [, , fw, fh] = f.frames[0], k = Math.min((this.spots.get(this.me.key)?.k ?? 2) * (f.scale ?? 1), (h * 1.1) / fh, (w * 1.05) / fw), hw = (fw * k) / 2, hh = (fh * k) / 2;
    const into = (v: number, half: number, max: number) => (half * 2 >= max ? max / 2 : Math.max(half * 0.9, Math.min(max - half * 0.9, v)));
    let ok = () => {};
    const ended = new Promise<void>((r) => { ok = r; });
    this.roll(f, into(f.anchor === 'san' ? w * (this.unit(who)?.side === 'ta' ? 0.62 : 0.38) : mean(0), hw, w), into(f.anchor === 'san' ? h * 0.62 : mean(1), hh, h), k, () => ok());
    await Promise.race([ended, this.sleep(f.ms * f.frames.length * 1.6 + 700)]);
  }
}
