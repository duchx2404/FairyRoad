// Vẽ bản đồ lên canvas: nền địa hình dựng một lần, sương mù theo nơi đã tới, dấu và tên theo mức phóng.
import type { RunState } from '../core/state.ts';
import type { PlaceDef, World } from '../core/world.ts';
import { badge, badgeSize, drawPlayer, KIND } from './badges.ts';
import { Terrain } from './terrain.ts';

type Box = [number, number, number, number];
const FONT = 'Cambria, "Noto Serif", "Times New Roman", serif';

export class MapView {
  selected?: string;
  /** Các nơi trên lộ trình đang xem, vẽ nổi. */
  route: readonly string[] = [];
  private readonly ctx: CanvasRenderingContext2D;
  private readonly terrain: Terrain;
  private readonly regionAt = new Map<string, { x: number; y: number }>();
  private readonly fog: HTMLCanvasElement;
  private fogKey = '';
  private x = 0; // toạ độ thế giới ở giữa màn
  private y = 0;
  private zoom = 1;
  private run?: RunState;
  private queued = false;
  /** Vùng bấm được của lần vẽ gần nhất, ưu tiên cao trước. */
  private hits: { id: string; x: number; y: number; r: number }[] = [];
  /** Nơi đang đứng và các nơi kề: luôn hiện ấn. */
  private near = new Set<string>();
  private readonly canvas: HTMLCanvasElement;
  private readonly world: World;
  private readonly onPick: (id: string) => void;

  constructor(canvas: HTMLCanvasElement, world: World, onPick: (id: string) => void) {
    this.canvas = canvas;
    this.world = world;
    this.onPick = onPick;
    this.ctx = canvas.getContext('2d')!;
    const m = world.def.map!;
    this.terrain = new Terrain(m, world.def.places);
    this.findRegionCentres();
    this.fog = document.createElement('canvas');
    this.fog.width = m.w * 2;
    this.fog.height = m.h * 2;
    this.bind();
    new ResizeObserver(() => this.resize()).observe(canvas);
    this.resize();
  }

  private get span(): [number, number] {
    const m = this.world.def.map!;
    return [m.w * m.cell, m.h * m.cell];
  }
  private minZoom(): number {
    const [w, h] = this.span;
    return Math.min(this.canvas.clientWidth / w, this.canvas.clientHeight / h) || 0.1;
  }

  private resize(): void {
    const d = window.devicePixelRatio || 1;
    this.canvas.width = Math.round(this.canvas.clientWidth * d);
    this.canvas.height = Math.round(this.canvas.clientHeight * d);
    this.zoomTo(this.zoom);
  }

  /** Phần bản đồ bị khung nổi che (px): bên phải (khung Nơi chốn trên máy tính), bên dưới (tấm Nơi chốn trên điện thoại).
   *  centre() đặt nơi vào giữa phần còn trống. */
  che = { phai: 0, duoi: 0 };
  centre(id: string, zoom = 2.6): void {
    const p = this.world.place(id);
    this.x = p.x; this.y = p.y;
    this.zoomTo(zoom);
    if (this.che.phai || this.che.duoi) {
      this.x = p.x + this.che.phai / 2 / this.zoom;
      this.y = p.y + this.che.duoi / 2 / this.zoom;
      this.clampView();
      this.draw();
    }
  }
  private zoomTo(z: number, sx = this.canvas.clientWidth / 2, sy = this.canvas.clientHeight / 2): void {
    const cx = sx - this.canvas.clientWidth / 2, cy = sy - this.canvas.clientHeight / 2;
    const wx = this.x + cx / this.zoom, wy = this.y + cy / this.zoom;
    this.zoom = Math.max(this.minZoom(), Math.min(9, z));
    this.x = wx - cx / this.zoom;
    this.y = wy - cy / this.zoom;
    this.clampView();
    this.draw();
  }
  zoomBy(f: number): void {
    this.zoomTo(this.zoom * f);
  }
  private clampView(): void {
    const [w, h] = this.span;
    // Khi cả bản đồ lọt trong màn thì đặt giữa; còn không thì không cho kéo ra ngoài mép.
    const hw = this.canvas.clientWidth / 2 / this.zoom, hh = this.canvas.clientHeight / 2 / this.zoom;
    this.x = 2 * hw >= w ? w / 2 : Math.max(hw, Math.min(w - hw, this.x));
    this.y = 2 * hh >= h ? h / 2 : Math.max(hh, Math.min(h - hh, this.y));
  }

  show(run: RunState): void {
    this.run = run;
    this.near = new Set([run.place, ...this.world.next(run.place).map((n) => n.id)]);
    this.draw();
  }

  private bind(): void {
    const el = this.canvas, pts = new Map<number, { x: number; y: number }>();
    let moved = 0, pinch = 0;
    const at = (e: PointerEvent | WheelEvent) => { const r = el.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    el.addEventListener('pointerdown', (e) => { el.setPointerCapture(e.pointerId); pts.set(e.pointerId, at(e)); if (pts.size === 1) moved = 0; pinch = 0; });
    el.addEventListener('pointermove', (e) => {
      const old = pts.get(e.pointerId);
      if (!old) return;
      const now = at(e);
      pts.set(e.pointerId, now);
      if (pts.size === 1) {
        moved += Math.hypot(now.x - old.x, now.y - old.y);
        this.x -= (now.x - old.x) / this.zoom;
        this.y -= (now.y - old.y) / this.zoom;
        this.clampView();
        this.draw();
      } else {
        const [a, b] = [...pts.values()], d = Math.hypot(a.x - b.x, a.y - b.y);
        moved = 99;
        if (pinch) this.zoomTo((this.zoom * d) / pinch, (a.x + b.x) / 2, (a.y + b.y) / 2);
        pinch = d;
      }
    });
    const up = (e: PointerEvent) => {
      const single = pts.size === 1 && e.type === 'pointerup' && moved < 6;
      pts.delete(e.pointerId);
      pinch = 0;
      if (single) { const id = this.hit(at(e)); if (id) this.onPick(id); }
    };
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('wheel', (e) => { e.preventDefault(); const p = at(e); this.zoomTo(this.zoom * Math.exp(-e.deltaY * 0.0015), p.x, p.y); }, { passive: false });
  }

  private screen(p: { x: number; y: number }): [number, number] {
    return [(p.x - this.x) * this.zoom + this.canvas.clientWidth / 2, (p.y - this.y) * this.zoom + this.canvas.clientHeight / 2];
  }
  private visible(p: PlaceDef): boolean {
    if (!this.run?.map[p.id] || !KIND[p.kind]) return false;
    return this.zoom >= KIND[p.kind].dot || p.id === this.run.place || p.id === this.selected || (this.zoom > 1.2 && this.near.has(p.id));
  }
  private hit(s: { x: number; y: number }): string | undefined {
    let best: string | undefined, bd = Infinity;
    for (const h of this.hits) {
      const d = Math.hypot(h.x - s.x, h.y - s.y);
      if (d < h.r && d < bd) { bd = d; best = h.id; }
    }
    return best;
  }

  private paintFog(run: RunState): void {
    const been = Object.keys(run.map).filter((id) => run.map[id] === 'den');
    const key = been.join();
    if (key === this.fogKey) return;
    this.fogKey = key;
    const c = this.fog.getContext('2d')!, [w] = this.span, k = this.fog.width / w;
    c.globalCompositeOperation = 'source-over';
    c.clearRect(0, 0, this.fog.width, this.fog.height);
    c.fillStyle = 'rgba(238,231,214,.86)';
    c.fillRect(0, 0, this.fog.width, this.fog.height);
    // Mây loang: vị trí cố định theo số thứ tự nên không nhấp nháy khi vẽ lại.
    for (let i = 0; i < 160; i++) {
      const a = Math.sin(i * 127.1) * 43758.5453, b = Math.sin(i * 311.7) * 24634.6345, q = Math.sin(i * 74.7) * 9631.17;
      const x = (a - Math.floor(a)) * this.fog.width, y = (b - Math.floor(b)) * this.fog.height, r = 22 + (q - Math.floor(q)) * 60;
      const g = c.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, i % 3 ? 'rgba(250,246,234,.34)' : 'rgba(196,186,158,.26)');
      g.addColorStop(1, 'rgba(250,246,234,0)');
      c.fillStyle = g;
      c.fillRect(x - r, y - r, 2 * r, 2 * r);
    }
    c.globalCompositeOperation = 'destination-out';
    for (const id of been) {
      const p = this.world.place(id), r = 85 * k;
      const g = c.createRadialGradient(p.x * k, p.y * k, r * 0.45, p.x * k, p.y * k, r);
      g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = g;
      c.fillRect(p.x * k - r, p.y * k - r, 2 * r, 2 * r);
    }
  }

  private draw(): void {
    if (this.queued) return;
    this.queued = true;
    requestAnimationFrame(() => { this.queued = false; this.paint(); });
  }

  /** Tâm phần đất mỗi nước, để đặt tên nước. */
  private findRegionCentres(): void {
    const m = this.world.def.map!;
    this.world.def.regions?.forEach((r, k) => {
      let x = 0, y = 0, n = 0;
      for (let i = 0; i < m.state.length; i++) if (m.state[i] === String(k) && m.terrain[i] !== '~' && m.terrain[i] !== '-') { x += i % m.w; y += Math.floor(i / m.w); n++; }
      if (n) this.regionAt.set(r.id, { x: (x / n + 0.5) * m.cell, y: (y / n + 0.5) * m.cell });
    });
  }

  private paintRegionNames(run: RunState): void {
    if (this.zoom > 2.2) return;
    const c = this.ctx, been = new Set(Object.keys(run.map).filter((id) => run.map[id] === 'den').map((id) => this.world.place(id).region));
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = 'rgba(96,52,40,.5)';
    c.font = `600 ${Math.round(Math.max(18, Math.min(38, 34 * this.zoom)))}px ${FONT}`;
    for (const r of this.world.def.regions ?? []) {
      const p = this.regionAt.get(r.id);
      if (!p || !been.has(r.id)) continue;
      const [x, y] = this.screen(p);
      c.fillText([...(this.world.regionName(r.id) ?? r.name).normalize('NFC')].join('\u2009\u2009'), x, y - 52 * Math.max(0.6, this.zoom));
    }
  }

  private paint(): void {
    const { ctx: c, run } = this, d = window.devicePixelRatio || 1;
    const cw = this.canvas.clientWidth, ch = this.canvas.clientHeight;
    c.setTransform(d, 0, 0, d, 0, 0);
    c.fillStyle = '#e6dfcd'; // giấy trống ngoài rìa bản đồ, cùng màu sương
    c.fillRect(0, 0, cw, ch);
    if (!run) return;
    const [w, h] = this.span, [x0, y0] = this.screen({ x: 0, y: 0 });
    if (this.terrain.paint(c, d, this.zoom, x0, y0, cw, ch)) this.draw();
    this.paintFog(run);
    c.drawImage(this.fog, x0, y0, w * this.zoom, h * this.zoom);

    this.paintRegionNames(run);
    const inView = (x: number, y: number) => x > -40 && y > -40 && x < cw + 40 && y < ch + 40;
    this.paintRoads(run, inView);
    this.paintPlaces(run, d, inView);
  }

  /** Chỉ vẽ đường từ nơi đang đứng và lộ trình đang xem, cho đỡ rối. */
  private paintRoads(run: RunState, inView: (x: number, y: number) => boolean): void {
    const c = this.ctx;
    if (this.zoom > 1.2) {
      c.lineWidth = 1.5;
      for (const { id, road } of this.world.next(run.place)) {
        const [ax, ay] = this.screen(this.world.place(run.place)), [bx, by] = this.screen(this.world.place(id));
        c.strokeStyle = road.boat ? 'rgba(30,70,110,.75)' : road.minRealm ? 'rgba(150,30,25,.7)' : 'rgba(80,60,40,.65)';
        c.setLineDash(road.boat ? [7, 5] : road.minRealm ? [3, 4] : []);
        if (inView(ax, ay) || inView(bx, by)) { c.beginPath(); c.moveTo(ax, ay); c.lineTo(bx, by); c.stroke(); }
      }
    }
    if (this.route.length > 1) {
      c.setLineDash([9, 5]);
      for (const [w, col] of [[5, 'rgba(250,244,228,.85)'], [2.6, '#b3201a']] as const) {
        c.lineWidth = w; c.strokeStyle = col;
        c.beginPath();
        this.route.forEach((id, i) => { const [x, y] = this.screen(this.world.place(id)); if (i) c.lineTo(x, y); else c.moveTo(x, y); });
        c.stroke();
      }
    }
    c.setLineDash([]);
  }

  private paintPlaces(run: RunState, dpr: number, inView: (x: number, y: number) => boolean): void {
    const c = this.ctx, taken: Box[] = [], clash = (b: Box) => taken.some((q) => b[0] < q[2] && b[2] > q[0] && b[1] < q[3] && b[3] > q[1]);
    const great = new Set((this.world.def.factions ?? []).filter((f) => f.kind === 'tong' && f.tier === 3 && !this.world.diet.has(f.id)).map((f) => f.seat));
    const focus = (p: PlaceDef) => p.id === run.place || p.id === this.selected;
    const prio = (p: PlaceDef) => (p.id === run.place ? -4 : p.id === this.selected ? -3 : great.has(p.id) ? 0.05 : this.near.has(p.id) && this.zoom > 1.2 ? -2 : KIND[p.kind].badge);
    // world.place: tên, loại đổi theo biến cố của kiếp (bien_co.ts).
    const list = this.world.def.places.filter((p) => this.visible(p)).map((x) => this.world.place(x.id)).map((p) => ({ p, at: this.screen(p), n: prio(p) })).filter((e) => inView(...e.at)).sort((x, y) => x.n - y.n);

    // Xếp ấn theo thứ tự ưu tiên; chen nhau thì nơi kém quan trọng thu thành chấm.
    const items = list.map((e) => {
      const { p, at: [x, y] } = e, k = KIND[p.kind], big = great.has(p.id);
      const want = focus(p) || (big && this.zoom >= 0.4) || (this.near.has(p.id) && this.zoom > 1.2) || this.zoom >= k.badge;
      const s = badgeSize(p.kind) * (big ? 1.18 : 1), box: Box = [x - s / 2 + 2, y - s / 2 + 2, x + s / 2 - 2, y + s / 2 - 2];
      const full = want && (focus(p) || !clash(box));
      if (full) taken.push(box);
      return { ...e, full, s, big };
    });

    // Vẽ từ kém tới quan trọng để dấu quan trọng nằm trên.
    for (const { p, at: [x, y], full, s } of [...items].reverse()) {
      const been = run.map[p.id] === 'den', k = KIND[p.kind];
      if (full) {
        c.drawImage(badge(p.kind, been ? p.danger : -1, been, dpr), x - s / 2, y - s / 2, s, s);
      } else {
        c.beginPath(); c.arc(x, y, 3.6, 0, 7);
        c.fillStyle = been ? k.color : '#f6efdd'; c.strokeStyle = been ? '#fbf4e2' : k.color; c.lineWidth = 1.5;
        c.fill(); c.stroke();
      }
      if (p.id === this.selected && p.id !== run.place) {
        c.strokeStyle = '#1b4f9c'; c.lineWidth = 2.5;
        c.strokeRect(x - s / 2 - 3, y - s / 2 - 3, s + 6, s + 6);
      }
    }

    const here = items.find((e) => e.p.id === run.place), cw = this.canvas.clientWidth;
    /** Ghi chữ ở vị trí đầu tiên còn trống trong danh sách (tâm chữ); always: không còn chỗ thì vẫn ghi ở vị trí đầu. */
    const text = (t: string, spots: ((half: number) => [number, number])[], font: string, color: string, always = false) => {
      c.font = font;
      const half = c.measureText(t).width / 2;
      const boxOf = ([x, y]: [number, number]): Box => [x - half - 2, y - 8, x + half + 2, y + 8];
      // Tên phải hiện trọn (người chơi, nơi đang chọn): né mép như né ấn.
      const fit = ([x, y]: [number, number]): [number, number] => (always ? [Math.max(half + 5, Math.min(cw - half - 5, x)), y] : [x, y]);
      const all = spots.map((f) => fit(f(half))), over = (b: Box) => taken.reduce((a, q) => a + Math.max(0, Math.min(b[2], q[2]) - Math.max(b[0], q[0])) * Math.max(0, Math.min(b[3], q[3]) - Math.max(b[1], q[1])), 0);
      let at = all.find((q) => !clash(boxOf(q)));
      if (!at) { if (!always) return; at = all.map((q) => [q, over(boxOf(q))] as const).sort((a, b) => a[1] - b[1])[0][0]; } // hết chỗ trống: chỗ đè ít nhất
      taken.push(boxOf(at));
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.lineJoin = 'round';
      c.lineWidth = 3.4; c.strokeStyle = 'rgba(250,245,232,.92)'; c.strokeText(t, at[0], at[1]);
      c.fillStyle = color; c.fillText(t, at[0], at[1]);
    };
    /** Dưới, trên, phải, trái. */
    const around = (x: number, y: number, r: number): ((half: number) => [number, number])[] => [() => [x, y + r + 9], () => [x, y - r - 9], (h) => [x + r + h + 4, y], (h) => [x - r - h - 4, y]];
    if (here) {
      const [x, y] = here.at, top = y - here.s / 2 + 2;
      drawPlayer(c, x, top);
      taken.push([x - 15, top - 40, x + 15, top]);
      // Trên ghim, rồi hai bên ghim, rồi xa dần: tên không được đè ấn nơi bên cạnh.
      const seats: ((half: number) => [number, number])[] = [() => [x, top - 48], (h) => [x + 19 + h, top - 26], (h) => [x - 19 - h, top - 26]];
      for (const up of [66, 84, 102]) seats.push(() => [x, top - up], (h) => [x + h, top - up], (h) => [x - h, top - up]);
      seats.push((h) => [x + 19 + h, top - 8], (h) => [x - 19 - h, top - 8]);
      text(run.player.name, seats, `700 15px ${FONT}`, '#9c1d18', true);
    }
    // Nơi quan trọng ghi tên trước; chấm nhỏ không được chiếm chỗ của chúng.
    const major = (e: (typeof items)[number]) => e.big || e.p.kind === 'kinh' || focus(e.p);
    const wide = (x: number, y: number, r: number): ((half: number) => [number, number])[] => [...around(x, y, r), (h) => [x + h, y + r + 9], (h) => [x - h, y + r + 9], () => [x, y + r + 26], (h) => [x + h, y + r + 26], (h) => [x - h, y + r + 26]];
    for (const e of items) if (major(e)) text(e.p.name, (focus(e.p) ? wide : around)(e.at[0], e.at[1], e.full ? e.s / 2 : 4), `700 15px ${FONT}`, '#5a1712', focus(e.p));
    for (const e of items) if (!e.full) { const [x, y] = e.at; taken.push([x - 3, y - 3, x + 3, y + 3]); }
    for (const e of items) {
      const { p, at: [x, y], full, s } = e, dot = KIND[p.kind].dot;
      if (major(e) || (!full && dot > 0.5 && this.zoom < dot + 0.5)) continue;
      text(p.name, full ? around(x, y, s / 2) : [() => [x, y + 13]], `500 ${full ? 14 : 13}px ${FONT}`, '#2f271d');
    }
    for (const l of this.world.def.map!.labels) {
      if (this.zoom < (l.kind === 'bien' ? 0.3 : 1.6)) continue;
      const [x, y] = this.screen(l);
      if (!inView(x, y)) continue;
      const near = Object.keys(run.map).some((id) => run.map[id] === 'den' && Math.hypot(this.world.place(id).x - l.x, this.world.place(id).y - l.y) < 85);
      if (near) text(l.name, [() => [x, y]], `italic 14px ${FONT}`, '#2c5872');
    }
    this.hits = items.map((e) => ({ id: e.p.id, x: e.at[0], y: e.at[1], r: e.full ? e.s / 2 + 5 : 13 }));
  }
}
