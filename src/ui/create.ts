// Hộp tạo nhân vật: tên, nam nữ, lối tu.
import type { PathId } from '../core/battle-types.ts';
import type { NewRun } from '../core/state.ts';
import type { World } from '../core/world.ts';
import { PATH_IDS, PATHS } from '../data/paths.ts';
import { realmName } from '../data/realms.ts';
import { SKILLS } from '../data/skills.ts';
import { spriteHtml } from './battle.ts';

const KEY = 'tienlo2.tao';
type Pick = Pick1 & { path: PathId };
interface Pick1 { name: string; gender: 'nam' | 'nu' }
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export class CreateBox {
  private readonly box: HTMLDialogElement;
  private readonly world: World;
  private readonly done: (o: Omit<NewRun, 'seed'>) => void;
  private at: Pick = { name: '', gender: 'nam', path: 'kiem' };

  constructor(box: HTMLDialogElement, world: World, done: (o: Omit<NewRun, 'seed'>) => void) {
    this.box = box;
    this.world = world;
    this.done = done;
    try {
      const s = JSON.parse(localStorage.getItem(KEY) ?? '{}') as Partial<Pick>;
      if (s.gender === 'nu') this.at.gender = 'nu';
      if (s.path && PATHS[s.path]) this.at.path = s.path;
    } catch { /* lựa chọn cũ chỉ để tiện */ }
    box.addEventListener('change', (e) => this.change(e.target as HTMLInputElement));
    box.addEventListener('click', (e) => {
      const id = (e.target as HTMLElement).closest<HTMLElement>('[data-cr]')?.dataset.cr;
      if (id === 'thoi') box.close();
      else if (id === 'rut') { const i = this.box.querySelector<HTMLInputElement>('[name=ten]')!; i.value = this.anyName(); i.focus(); }
    });
    box.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = this.box.querySelector<HTMLInputElement>('[name=ten]')!.value.trim().replace(/\s+/g, ' ').slice(0, 24) || this.anyName();
      this.at.name = name;
      try { localStorage.setItem(KEY, JSON.stringify(this.at)); } catch { /* không lưu được thì thôi */ }
      box.close();
      this.done({ ...this.at });
    });
  }

  private anyName(): string {
    const n = this.world.def.names, any = (l: string[]) => l[Math.floor(Math.random() * l.length)] ?? '';
    return `${any(n.family)} ${any(this.at.gender === 'nam' ? n.nam : n.nu)}`.trim() || 'Vô Danh';
  }
  private change(i: HTMLInputElement): void {
    if (i.name === 'gioi') { this.at.gender = i.value as 'nam' | 'nu'; this.paths(); }
    if (i.name === 'loi') this.at.path = i.value as PathId;
    if (i.name !== 'ten') this.info();
  }
  private paths(): void {
    for (const el of this.box.querySelectorAll<HTMLElement>('[data-hinh]')) el.innerHTML = spriteHtml(el.dataset.hinh!, this.at.gender, 'dung', 1);
  }
  private info(): void {
    const p = PATHS[this.at.path];
    this.box.querySelector('.cr-info')!.innerHTML = `<span class="big">${spriteHtml(this.at.path, this.at.gender, 'danh', 2)}</span><div><b>${p.name}</b>. ${esc(p.about)}<ol>${p.skills.map((s) => `<li><b>${esc(SKILLS[s.id].name)}</b> <span class="sub">${realmName(s.realm, s.stage)}${SKILLS[s.id].ult ? ', tuyệt kỹ' : ''}</span></li>`).join('')}</ol></div>`;
  }

  /** drop: đang có kiếp sống, bắt đầu là bỏ. */
  open(drop: boolean): void {
    const { at } = this;
    this.box.innerHTML = `<form><h2 id="crt">Bắt đầu một kiếp</h2>${drop ? '<p class="msg">Kiếp đang chơi sẽ bị bỏ hẳn.</p>' : ''}
      <div class="cr-top"><label>Tên<input type="text" name="ten" maxlength="24" autocomplete="off" placeholder="Để trống thì trời đặt" value="${esc(at.name)}"></label>
        <button type="button" data-cr="rut">Rút tên</button>
        <div class="cr-sex" role="radiogroup" aria-label="Nam nữ">${([['nam', 'Nam'], ['nu', 'Nữ']] as const).map(([v, t]) => `<label><input type="radio" name="gioi" value="${v}" ${v === at.gender ? 'checked' : ''}>${t}</label>`).join('')}</div></div>
      <fieldset><legend>Lối tu</legend><div class="cr-path">${PATH_IDS.map((id) => `<label><input type="radio" name="loi" value="${id}" ${id === at.path ? 'checked' : ''}><span data-hinh="${id}"></span><b>${PATHS[id].name}</b></label>`).join('')}</div></fieldset>
      <div class="cr-info" aria-live="polite"></div>
      <div class="cr-go"><button type="button" data-cr="thoi">Thôi</button><button class="main">${drop ? 'Bỏ kiếp cũ, bắt đầu' : 'Bắt đầu'}</button></div></form>`;
    this.paths();
    this.info();
    this.box.showModal();
  }
}
