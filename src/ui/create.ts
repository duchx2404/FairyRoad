// Hộp tạo nhân vật: chọn tên, nam nữ; còn lại trời gieo. Tu tiên chỉ xem, không gieo lại;
// hồn sư được gieo lại riêng thân phận hoặc riêng võ hồn trước khi bắt đầu.
import { createRun, type NewRun, type RunState, type Stat } from '../core/state.ts';
import { thucTinh, tocCuaVoHon, type GieoVoHon } from '../core/thuc_tinh.ts';
import type { World } from '../core/world.ts';
import { BOOKS, bookLine } from '../data/books.ts';
import { EL_NAME } from '../data/els.ts';
import { ITEM } from '../data/items.ts';
import { ORIGINS, rootName } from '../data/origins.ts';
import { isHonSu, REALMS } from '../data/realms.ts';
import { awakenHtml } from './hon_su.ts';
import { LOAI_HOA_HINH } from '../core/thuc_tinh.ts';
import { elSvg } from './beast-art.ts';
import { spriteHtml } from './battle.ts';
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

  constructor(box: HTMLDialogElement, world: World, done: (o: NewRun) => void) {
    this.box = box;
    this.world = world;
    this.done = done;
    try {
      const s = JSON.parse(localStorage.getItem(KEY) ?? '{}') as { gender?: string };
      if (s.gender === 'nu') this.gender = 'nu';
      this.seed = localStorage.getItem(SEED) ?? '';
      if (this.seed) this.vh = JSON.parse(localStorage.getItem(SEED_VH) ?? '{}') as GieoVoHon;
    } catch { /* lựa chọn cũ chỉ để tiện */ }
    box.addEventListener('change', (e) => {
      const i = e.target as HTMLInputElement;
      if (i.name === 'gioi') { this.gender = i.value as 'nam' | 'nu'; this.look(); }
      // Thế giới hồn sư: đầu thai làm hồn thú mười vạn năm hóa hình (hoa_hinh.ts).
      if (i.name === 'hoa_hinh') {
        this.hoaHinh = i.value;
        // Hóa hình thì võ hồn là bản thể đã chọn ở ô Đầu thai, không gieo.
        this.box.querySelector<HTMLButtonElement>('[data-cr=doi_vh]')!.hidden = !!this.hoaHinh;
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
      else if (id === 'doi_vh') this.doiVoHon();
    });
    box.addEventListener('submit', (e) => {
      e.preventDefault();
      this.name = this.input().value.trim().replace(/\s+/g, ' ').slice(0, 24) || this.anyName();
      const seed = this.seed, vh = this.vh;
      this.seed = '';
      this.vh = {};
      try {
        localStorage.setItem(KEY, JSON.stringify({ gender: this.gender }));
        localStorage.removeItem(SEED);
        localStorage.removeItem(SEED_VH);
      } catch { /* không lưu được thì thôi */ }
      box.close();
      this.done({ seed, name: this.name, gender: this.gender, ...this.honSuOf(vh) });
    });
  }

  /** Phần riêng của kiếp hồn sư trong NewRun: hóa hình, hoặc võ hồn gieo riêng. */
  private honSuOf(vh: GieoVoHon): Partial<NewRun> {
    if (!isHonSu()) return {};
    if (this.hoaHinh) return { hoaHinh: this.hoaHinh };
    return vh.seed || vh.giu ? { voHon: vh } : {};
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
  /** Gieo lại xuất thân, nơi sinh, tiền, bốn chỉ số; võ hồn đang hiện giữ nguyên. */
  private doiThanPhan(): void {
    const hs = this.preview().player.hs;
    if (!this.hoaHinh && hs) {
      const giu: NonNullable<GieoVoHon['giu']> = { vh: hs.vh, tt: hs.tt, ...(hs.vh2 && { vh2: hs.vh2 }) };
      // Võ hồn truyền thừa của một tộc thì thân phận mới vẫn phải là người tộc ấy.
      const toc = tocCuaVoHon(hs.vh);
      let seed = crypto.randomUUID();
      for (let i = 0; toc && thucTinh(seed, this.world, { giu }).hs.toc !== toc && i < 5000; i++) seed = crypto.randomUUID();
      this.seed = seed;
      this.vh = { giu };
    } else this.seed = crypto.randomUUID();
    this.keep();
    this.redraw();
  }
  /** Gieo lại võ hồn (kèm tiên thiên, song sinh); thân phận giữ nguyên. Luôn ra võ hồn khác cái đang hiện. */
  private doiVoHon(): void {
    const cu = this.preview().player.hs?.vh;
    let vh: GieoVoHon = { seed: crypto.randomUUID() };
    for (let i = 0; thucTinh(this.seed, this.world, vh).hs.vh === cu && i < 50; i++) vh = { seed: crypto.randomUUID() };
    this.vh = vh;
    this.keep();
    this.redraw();
  }

  private input(): HTMLInputElement { return this.box.querySelector<HTMLInputElement>('[name=ten]')!; }
  private anyName(): string {
    const n = this.world.def.names, any = (l: string[]) => l[Math.floor(Math.random() * l.length)] ?? '';
    return `${any(n.family)} ${any(this.gender === 'nam' ? n.nam : n.nu)}`.trim() || 'Vô Danh';
  }
  private look(): void {
    const run = this.preview();
    this.box.querySelector('.cr-hinh')!.innerHTML = spriteHtml(run.player.path, this.gender, 'dung', 2);
  }
  private preview(): RunState {
    return createRun({ seed: this.seed, name: '', gender: this.gender, ...this.honSuOf(this.vh) }, this.world);
  }

  private fate(): string {
    if (isHonSu()) {
      const run = this.preview(), p = run.player;
      return `<div class="cr-hinh"></div><div class="cr-menh">${awakenHtml(run, this.world)}
        <dl class="cr-so">${STATS.map(([id, name, use]) => `<div><dt>${id === 'than' ? 'Tinh thần lực' : name} <span class="sub">${id === 'ngo' ? 'tu luyện' : id === 'can' ? 'sức đánh' : use}</span></dt><dd><i style="width:${Math.min(100, ((p.stats[id] - 6) / 10) * 100)}%"></i><b>${p.stats[id]}</b></dd></div>`).join('')}</dl></div>`;
    }
    const run = this.preview(), p = run.player, from = ORIGINS[p.origin], book = Object.keys(p.bag).map((id) => BOOKS[id]).find((b) => b !== undefined);
    const bag = Object.entries(p.bag).filter(([id]) => !BOOKS[id]).map(([id, n]) => `${n} ${(ITEM.get(id)?.name ?? id).toLowerCase()}`);
    const shop = from.gift === 'duong' ? Object.keys(run.map).find((id) => run.map[id] === 'nghe') : undefined, home = this.world.place(run.place);
    const gift = book
      ? `<div class="cr-sach">${bookSvg(book, 54)}<span><b>${esc(book.name)}</b>${fitTag(p, book)}<br><span class="sub">${esc(bookLine(book))}. ${esc(book.about)}</span><br><span class="sub mark">${book.need ? `Học được từ ${REALMS[book.need].n}.` : 'Học được ngay.'}</span></span></div>`
      : `<p class="cr-sach">Không mang sách${shop ? `, nhưng biết đường tới ${esc(this.world.place(shop).name)}, nơi có bán sách` : ''}.</p>`;
    return `<div class="cr-hinh"></div><div class="cr-menh">
      <p><b class="cr-ten">${esc(from.name)}</b><br>${esc(from.about)}</p>
      <p>Sinh ở <b>${esc(home.name)}</b>. Trong túi có ${[`${p.stones} linh thạch`, ...bag].map(esc).join(', ')}.</p>
      <p class="cr-can">${elSvg(p.el, 26)}<span>Linh căn <b>${EL_NAME[p.el]} ${rootName(p.root)}</b> <span class="sub">tốc độ tu ×${num(p.root, 2)}</span></span></p>
      <dl class="cr-so">${STATS.map(([id, name, use]) => `<div><dt>${name} <span class="sub">${use}</span></dt><dd><i style="width:${Math.min(100, ((p.stats[id] - 6) / 10) * 100)}%"></i><b>${p.stats[id]}</b></dd></div>`).join('')}</dl>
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
      ${hs ? `<label class="cr-hh">Đầu thai<select name="hoa_hinh"><option value="">Làm người, trời gieo xuất thân</option>${LOAI_HOA_HINH.map((v) => `<option value="${v.id}" ${v.id === this.hoaHinh ? 'selected' : ''}>Hồn thú mười vạn năm hóa hình: ${esc(v.ten)}</option>`).join('')}</select></label>
      <p class="sub">Hồn thú hóa hình: khí huyết dày hơn, đồng loại không đánh; gặp Phong Hào Đấu La Võ Hồn Điện là lộ, bị truy sát ở thành, kinh đô.</p>` : ''}
      ${hs ? `<div class="cr-gieo"><h3 class="cr-h">Trời gieo <span class="sub">chưa ưng thì gieo lại từng phần</span></h3>
        <button type="button" data-cr="doi_tp">Đổi thân phận</button><button type="button" data-cr="doi_vh" ${this.hoaHinh ? 'hidden' : ''}>Đổi võ hồn</button></div>`
        : '<h3 class="cr-h">Trời gieo <span class="sub">mỗi kiếp một lần, không gieo lại</span></h3>'}
      <div class="cr-info">${this.fate()}</div>
      <p class="sub">${hs ? 'Hồn lực đầy cấp 10, 20, 30… là chạm bình cảnh: phải săn hồn thú, hấp thu hồn hoàn mới lên tiếp.' : 'Lối tu không chọn trước: luyện sách gì thì thành lối ấy. Chiêu chỉ có từ sách.'}</p>
      <div class="cr-go"><button type="button" data-cr="thoi">Thôi</button><button class="main">${drop ? 'Bỏ kiếp cũ, bắt đầu' : 'Bắt đầu'}</button></div></form>`;
    this.look();
    this.box.showModal();
  }
}
