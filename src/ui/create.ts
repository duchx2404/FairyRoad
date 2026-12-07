// Hộp tạo nhân vật: chọn tên, nam nữ, xuất thân (hoặc để trời gieo), chỉnh tư chất tự do 1–20.
// Hồn sư được gieo lại thân phận trước khi bắt đầu; võ hồn sáu tuổi thức tỉnh trong game.
import { createRun, TU_CHAT, type NewRun, type Player, type RunState, type Stat } from '../core/state.ts';
import { TOC, XUAT_THAN, type GieoVoHon } from '../core/thuc_tinh.ts';
import type { World } from '../core/world.ts';
import { BOOKS, bookLine } from '../data/books.ts';
import { EL_NAME } from '../data/els.ts';
import { ITEM } from '../data/items.ts';
import { ORIGIN_IDS, ORIGINS, rootName } from '../data/origins.ts';
import { isHonSu, REALMS } from '../data/realms.ts';
import { awakenHtml } from './hon_su.ts';
import { LOAI_HOA_HINH } from '../core/thuc_tinh.ts';
import { elSvg } from './beast-art.ts';
import { animeHtml, matAnimeHtml, portraitHtml, spriteHtml } from './battle.ts';
import { boHinhTa, hinhTa } from '../core/truyen.ts';
import { esc, num } from './html.ts';
import { fitTag } from './so_hoc.ts';
import { bookSvg } from './vat.ts';

const KEY = 'tienlo2.tao', SEED = 'tienlo2.gieo', SEED_VH = 'tienlo2.gieo_vh';
const STATS: [Stat, string, string][] = [['can', 'Căn cốt', 'đột phá'], ['ngo', 'Ngộ tính', 'tu luyện, luyện sách'], ['than', 'Thần thức', 'dò xét'], ['khi', 'Khí vận', 'gặp may']];

export class CreateBox {
  private readonly box: HTMLDialogElement;
  private readonly world: World;
  private readonly done: (o: NewRun) => void;
  private name = '';
  private gender: 'nam' | 'nu' = 'nam';
  private seed = '';
  /** Loài hồn thú hóa hình (thế giới hồn sư); rỗng = làm người. */
  private hoaHinh = '';
  /** Hồn sư: võ hồn gieo riêng (Đổi võ hồn) hoặc giữ nguyên khi Đổi thân phận; rỗng = gieo chung với seed. */
  private vh: GieoVoHon = {};
  /** Xuất thân tự chọn (user 2026-12-07); rỗng = trời gieo. Hồn sư gia tộc kèm tộc: "dich_he:duong". */
  private xuatThan = '';
  /** Tư chất tự chỉnh; không có = trời gieo. */
  private tuChat?: Record<Stat, number>;
  /** Mẫu hình anime (hồn sư): mã bộ pc_nam1…, "-" = hình điểm ảnh, rỗng = mẫu 1. */
  private mau = '';

  constructor(box: HTMLDialogElement, world: World, done: (o: NewRun) => void) {
    this.box = box;
    this.world = world;
    this.done = done;
    try {
      const s = JSON.parse(localStorage.getItem(KEY) ?? '{}') as { gender?: string; xuatThan?: string; tuChat?: Record<Stat, number>; mau?: string };
      if (s.gender === 'nu') this.gender = 'nu';
      if (s.mau) this.mau = s.mau;
      // Lựa chọn của thế giới này (mã xuất thân hai thế giới khác nhau, không lẫn).
      if (s.xuatThan && this.xuatThanList().some(([v]) => v === s.xuatThan)) this.xuatThan = s.xuatThan;
      if (s.tuChat) this.tuChat = s.tuChat;
      this.seed = localStorage.getItem(SEED) ?? '';
      if (this.seed) this.vh = JSON.parse(localStorage.getItem(SEED_VH) ?? '{}') as GieoVoHon;
    } catch { /* lựa chọn cũ chỉ để tiện */ }
    box.addEventListener('change', (e) => {
      const i = e.target as HTMLInputElement;
      if (i.name === 'gioi') { this.gender = i.value as 'nam' | 'nu'; this.look(); }
      if (i.name === 'xuat_than') { this.xuatThan = i.value; this.redraw(); }
      // Tư chất: đọc cả bốn ô, chỉ vẽ lại thanh của ô vừa đổi (vẽ lại cả khung thì mất chỗ con trỏ).
      if (i.name.startsWith('tc_')) {
        const doc = (s: Stat) => Number(this.box.querySelector<HTMLInputElement>(`[name=tc_${s}]`)!.value);
        this.tuChat = { can: doc('can'), ngo: doc('ngo'), than: doc('than'), khi: doc('khi') };
        const x = Math.max(TU_CHAT[0], Math.min(TU_CHAT[1], Math.round(Number(i.value) || 0)));
        i.value = String(x);
        this.tuChat[i.name.slice(3) as Stat] = x;
        const bar = i.closest('dd')?.querySelector<HTMLElement>('i');
        if (bar) bar.style.width = `${Math.min(100, ((x - 6) / 10) * 100)}%`;
        if (!this.box.querySelector('[data-cr=tc_goc]')) this.box.querySelector('.cr-so')?.previousElementSibling?.insertAdjacentHTML('beforeend', ' <button type="button" data-cr="tc_goc">Theo trời gieo</button>');
      }
      // Thế giới hồn sư: đầu thai làm hồn thú mười vạn năm hóa hình (hoa_hinh.ts).
      if (i.name === 'hoa_hinh') {
        this.hoaHinh = i.value;
        // Hóa hình thì võ hồn là bản thể đã chọn ở ô Đầu thai.
        this.redraw();
      }
      // Đổi thế giới: tải lại trang ở thế giới kia rồi mở lại hộp này. Mỗi thế giới giữ kiếp riêng.
      if (i.name === 'the_gioi') {
        const q = new URLSearchParams(location.search);
        if (i.value === 'hon_su') q.set('the_gioi', 'hon_su'); else q.delete('the_gioi');
        q.set('tao', '1');
        location.search = q.toString();
      }
    });
    box.addEventListener('click', (e) => {
      const id = (e.target as HTMLElement).closest<HTMLElement>('[data-cr]')?.dataset.cr;
      if (id === 'thoi') box.close();
      else if (id === 'rut') { const i = this.input(); i.value = this.anyName(); i.focus(); }
      else if (id === 'doi_tp') this.doiThanPhan();
      else if (id === 'tc_goc') { this.tuChat = undefined; this.redraw(); }
      else if (id === 'mau') { this.mau = (e.target as HTMLElement).closest<HTMLElement>('[data-mau]')!.dataset.mau ?? ''; this.look(); }
    });
    box.addEventListener('submit', (e) => {
      e.preventDefault();
      this.name = this.input().value.trim().replace(/\s+/g, ' ').slice(0, 24) || this.anyName();
      const seed = this.seed, vh = this.vh;
      this.seed = '';
      this.vh = {};
      try {
        localStorage.setItem(KEY, JSON.stringify({ gender: this.gender, xuatThan: this.xuatThan, mau: this.mau, ...(this.tuChat && { tuChat: this.tuChat }) }));
        localStorage.removeItem(SEED);
        localStorage.removeItem(SEED_VH);
      } catch { /* không lưu được thì thôi */ }
      box.close();
      this.done({ seed, name: this.name, gender: this.gender, ...this.honSuOf(vh), ...this.chon() });
    });
  }

  /** Phần riêng của kiếp hồn sư trong NewRun: hóa hình; người thường thì bắt đầu 5 tuổi, sáu tuổi thức tỉnh trong game
   *  (user 2026-12-07: đầu kiếp không chọn võ hồn nữa). vh giữ cho bản lưu cũ của hộp, không dùng nữa. */
  private honSuOf(_vh: GieoVoHon): Partial<NewRun> {
    if (!isHonSu()) return {};
    if (this.hoaHinh) return { hoaHinh: this.hoaHinh };
    return { nho: true };
  }
  /** Xuất thân, tư chất người chơi tự chọn (hóa hình thì không có xuất thân). */
  private chon(): Partial<NewRun> {
    const bo = this.hinhBo();
    return { ...(bo && { hinhBo: bo }), ...(this.xuatThan && !(isHonSu() && this.hoaHinh) && { xuatThan: this.xuatThan }), ...(this.tuChat && { tuChat: this.tuChat }) };
  }
  /** Danh sách xuất thân chọn được của thế giới đang chơi: [mã, tên]. */
  private xuatThanList(): [string, string][] {
    if (!isHonSu()) return ORIGIN_IDS.map((id) => [id, ORIGINS[id].name]);
    const thuong = Object.values(XUAT_THAN).filter((x) => !x.ke && x.w > 0).map((x): [string, string] => [x.id, x.ten]);
    const toc = (['chi_thu', 'dich_he'] as const).flatMap((xt) => Object.entries(TOC).map(([id, t]): [string, string] => [`${xt}:${id}`, `${XUAT_THAN[xt].ten} ${t.ten}`]));
    return [...thuong, ...toc];
  }
  private keep(): void {
    try {
      localStorage.setItem(SEED, this.seed);
      localStorage.setItem(SEED_VH, JSON.stringify(this.vh));
    } catch { /* chỉ nhớ trong phiên này */ }
  }
  private redraw(): void {
    this.box.querySelector('.cr-info')!.innerHTML = this.fate();
    this.look();
  }
  /** Gieo lại xuất thân, nơi sinh, tiền, bốn chỉ số. Võ hồn không chọn ở đây nữa: sáu tuổi thức tỉnh trong game. */
  private doiThanPhan(): void {
    this.seed = crypto.randomUUID();
    this.vh = {};
    this.keep();
    this.redraw();
  }

  private input(): HTMLInputElement { return this.box.querySelector<HTMLInputElement>('[name=ten]')!; }
  private anyName(): string {
    const n = this.world.def.names, any = (l: string[]) => l[Math.floor(Math.random() * l.length)] ?? '';
    return `${any(n.family)} ${any(this.gender === 'nam' ? n.nam : n.nu)}`.trim() || 'Vô Danh';
  }
  private look(): void {
    const run = this.preview(), p = run.player, anime = hinhTa(p, run.year);
    // Hồn sư: chọn mẫu hình anime (giới nào đã có hình thì mới hiện), mặc định mẫu 1.
    const mau = isHonSu() ? boHinhTa(this.gender) : [];
    const chon = mau.length ? `<div class="cr-mau" role="group" aria-label="Mẫu hình">${mau.map((b, i) =>
      `<button type="button" data-cr="mau" data-mau="${b}" aria-pressed="${p.hinhBo === b}" title="Mẫu ${i + 1}">${matAnimeHtml(hinhTa({ hinhBo: b, born: p.born }, run.year))}</button>`).join('')}<button type="button" data-cr="mau" data-mau="-" aria-pressed="${!p.hinhBo}" title="Hình điểm ảnh">${portraitHtml(p.path, p.gender, 0)}</button></div>` : '';
    this.box.querySelector('.cr-hinh')!.innerHTML = (anime ? animeHtml(anime, 'dung', 170) : spriteHtml(p.path, this.gender, 'dung', 2)) + chon;
  }
  /** Mẫu hình đang chọn: chưa chọn thì mẫu 1; "-" = hình điểm ảnh. */
  private hinhBo(): string | undefined {
    if (this.mau === '-') return undefined;
    const ds = isHonSu() ? boHinhTa(this.gender) : [];
    return ds.includes(this.mau) ? this.mau : ds[0];
  }
  private preview(): RunState {
    return createRun({ seed: this.seed, name: '', gender: this.gender, ...this.honSuOf(this.vh), ...this.chon() }, this.world);
  }

  /** Ô chọn xuất thân: "Trời gieo" hoặc một xuất thân cụ thể (hồn sư có gia tộc theo tộc). */
  private xuatThanHtml(): string {
    if (isHonSu() && this.hoaHinh) return '';
    return `<label class="cr-xt">Xuất thân<select name="xuat_than"><option value="">Trời gieo</option>${this.xuatThanList().map(([v, t]) => `<option value="${v}" ${v === this.xuatThan ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`;
  }
  /** Bốn tư chất, mỗi cái một ô số chỉnh tự do trong TU_CHAT; nút trả về số trời gieo. */
  private soHtml(p: Player, hs: boolean): string {
    const [lo, hi] = TU_CHAT;
    return `<h3 class="cr-h">Tư chất <span class="sub">tự chỉnh ${lo}–${hi}</span>${this.tuChat ? ' <button type="button" data-cr="tc_goc">Theo trời gieo</button>' : ''}</h3>
      <dl class="cr-so">${STATS.map(([id, name, use]) => {
        const ten = hs && id === 'than' ? 'Tinh thần lực' : name, dung = hs ? (id === 'ngo' ? 'tu luyện' : id === 'can' ? 'sức đánh' : use) : use;
        return `<div><dt>${ten} <span class="sub">${dung}</span></dt><dd><i style="width:${Math.min(100, ((p.stats[id] - 6) / 10) * 100)}%"></i><input type="number" name="tc_${id}" min="${lo}" max="${hi}" step="1" value="${p.stats[id]}" aria-label="${ten}"></dd></div>`;
      }).join('')}</dl>`;
  }

  private fate(): string {
    if (isHonSu()) {
      const run = this.preview(), p = run.player;
      return `<div class="cr-hinh"></div><div class="cr-menh">${this.xuatThanHtml()}${awakenHtml(run, this.world)}
        ${this.soHtml(p, true)}</div>`;
    }
    const run = this.preview(), p = run.player, from = ORIGINS[p.origin], book = Object.keys(p.bag).map((id) => BOOKS[id]).find((b) => b !== undefined);
    const bag = Object.entries(p.bag).filter(([id]) => !BOOKS[id]).map(([id, n]) => `${n} ${(ITEM.get(id)?.name ?? id).toLowerCase()}`);
    const shop = from.gift === 'duong' ? Object.keys(run.map).find((id) => run.map[id] === 'nghe') : undefined, home = this.world.place(run.place);
    const gift = book
      ? `<div class="cr-sach">${bookSvg(book, 54)}<span><b>${esc(book.name)}</b>${fitTag(p, book)}<br><span class="sub">${esc(bookLine(book))}. ${esc(book.about)}</span><br><span class="sub mark">${book.need ? `Học được từ ${REALMS[book.need].n}.` : 'Học được ngay.'}</span></span></div>`
      : `<p class="cr-sach">Không mang sách${shop ? `, nhưng biết đường tới ${esc(this.world.place(shop).name)}, nơi có bán sách` : ''}.</p>`;
    return `<div class="cr-hinh"></div><div class="cr-menh">${this.xuatThanHtml()}
      <p><b class="cr-ten">${esc(from.name)}</b><br>${esc(from.about)}</p>
      <p>Sinh ở <b>${esc(home.name)}</b>. Trong túi có ${[`${p.stones} linh thạch`, ...bag].map(esc).join(', ')}.</p>
      <p class="cr-can">${elSvg(p.el, 26)}<span>Linh căn <b>${EL_NAME[p.el]} ${rootName(p.root)}</b> <span class="sub">tốc độ tu ×${num(p.root, 2)}</span></span></p>
      ${this.soHtml(p, false)}
      ${gift}</div>`;
  }

  /** drop: đang có kiếp sống, bắt đầu là bỏ. */
  open(drop: boolean): void {
    // Kiếp chờ sẵn một lần gieo: đóng hộp mở lại vẫn vận mệnh ấy.
    if (!this.seed) {
      this.seed = crypto.randomUUID();
      this.vh = {};
      this.keep();
    }
    const hs = isHonSu();
    this.box.innerHTML = `<form><h2 id="crt">Bắt đầu một kiếp</h2>${drop ? '<p class="msg">Kiếp đang chơi ở thế giới này sẽ bị bỏ hẳn.</p>' : ''}
      <div class="cr-sex" role="radiogroup" aria-label="Thế giới">${([['tu_tien', 'Tu Tiên Nội Hải'], ['hon_su', 'Hồn Sư']] as const).map(([v, t]) => `<label><input type="radio" name="the_gioi" value="${v}" ${(v === 'hon_su') === hs ? 'checked' : ''}>${t}</label>`).join('')}</div>
      <div class="cr-top"><label>Tên<input type="text" name="ten" maxlength="24" autocomplete="off" placeholder="Để trống thì trời đặt" value="${esc(this.name)}"></label>
        <button type="button" data-cr="rut">Rút tên</button>
        <div class="cr-sex" role="radiogroup" aria-label="Nam nữ">${([['nam', 'Nam'], ['nu', 'Nữ']] as const).map(([v, t]) => `<label><input type="radio" name="gioi" value="${v}" ${v === this.gender ? 'checked' : ''}>${t}</label>`).join('')}</div></div>
      ${hs ? `<label class="cr-hh">Đầu thai<select name="hoa_hinh"><option value="">Làm người</option>${LOAI_HOA_HINH.map((v) => `<option value="${v.id}" ${v.id === this.hoaHinh ? 'selected' : ''}>Hồn thú mười vạn năm hóa hình: ${esc(v.ten)}</option>`).join('')}</select></label>
      <p class="sub">Hồn thú hóa hình: khí huyết dày hơn, đồng loại không đánh; gặp Phong Hào Đấu La Võ Hồn Điện là lộ, bị truy sát ở thành, kinh đô.</p>` : ''}
      ${hs ? `<div class="cr-gieo"><h3 class="cr-h">Trời gieo <span class="sub">chưa ưng thì đổi thân phận; võ hồn sáu tuổi mới thức tỉnh</span></h3>
        <button type="button" data-cr="doi_tp">Đổi thân phận</button></div>`
        : '<h3 class="cr-h">Trời gieo <span class="sub">phần không tự chọn thì trời định, không gieo lại</span></h3>'}
      <div class="cr-info">${this.fate()}</div>
      <p class="sub">${hs ? 'Hồn lực đầy cấp 10, 20, 30… là chạm bình cảnh: phải săn hồn thú, hấp thu hồn hoàn mới lên tiếp.' : 'Lối tu không chọn trước: luyện sách gì thì thành lối ấy. Chiêu chỉ có từ sách.'}</p>
      <div class="cr-go"><button type="button" data-cr="thoi">Thôi</button><button class="main">${drop ? 'Bỏ kiếp cũ, bắt đầu' : 'Bắt đầu'}</button></div></form>`;
    this.look();
    this.box.showModal();
  }
}
