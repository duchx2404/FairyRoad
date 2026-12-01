// Lưu game: có phiên bản, mã kiểm, bản dự phòng; bản hỏng được CẤT RIÊNG chứ không xoá.
// Khoá mới (tienlo2.*) để không đụng bản lưu của TienLo bản 1 trên cùng địa chỉ.
import { playerEl } from '../data/paths.ts';
import { hash } from './rng.ts';
import { SAVE_VERSION, type RunState } from './state.ts';

export interface Store {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export const KEY = 'tienlo2.run';
export const BACKUP = 'tienlo2.run.backup';
export const LOST = 'tienlo2.run.lost';
/** Nguyên bản trước khi đổi luật học chiêu, cất một lần. */
export const OLD3 = 'tienlo2.run.v3';

/** Bảng mốc mở chiêu của bản 3, đóng băng: không phụ thuộc dữ liệu hiện hành. */
const V3_SKILLS: Record<string, string> = {
  kiem: 'luu_thuy ngu_kiem canh_kim van_kiem pha_thien', the: 'dia_chan kim_chung that_thuong ba_son kim_than', phu: 'han_bang loi_phu ngu_hanh van_van thai_cuc', dan: 'hoa_cau hoi_xuan dia_hoa phap_luan thuy_man',
  huyet: 'huyet_sat nhien_huyet huyet_vu huyet_nguyet tich_huyet', quy: 'phe_hon hac_vu cau_hon bach_quy van_ma', doc: 'doc_vu dang_la thuc_cot cuu_u van_moc', anh: 'u_anh phu_van phong_nhan kinh_hoa phong_loi',
};
const V3_OPEN = [[1, 0], [1, 2], [2, 0], [3, 0], [4, 0]];
const V4_SLOTS = [1, 2, 3, 4, 5, 5, 6, 6, 6, 6];
const V4_BASES = ['thao', 'khoang', 'hoi', 'tinh', 'tu', 'pha', 'tho', 'bua'];

const sum = (body: string): string => hash(body).map((x) => x.toString(36)).join('-');

export function pack(run: RunState): string {
  const body = JSON.stringify(run);
  return JSON.stringify({ app: 'tienlo2', sum: sum(body), body });
}

/** Nâng cấp từng bước: steps[n] đưa bản n lên n+1. Đổi cấu trúc thì tăng SAVE_VERSION và thêm bước ở đây. */
const steps: Record<number, (data: Record<string, unknown>) => void> = {
  // 1 → 2: thêm bản đồ và cư dân. Kiếp bản 1 chưa có thế giới nên worldId trống, Game sẽ cất riêng.
  1: (d) => {
    d.worldId = '';
    d.began = 1000;
    d.map = {};
    d.slots = {};
    for (const n of Object.values(d.npcs as Record<string, { home?: string; place: string }>)) n.home ??= n.place;
  },
  // 2 → 3: lối tu và hệ. Kiếp cũ chưa từng chọn nên vào Kiếm Tu.
  2: (d) => {
    const p = d.player as { path?: string; el?: string };
    p.path ??= 'kiem';
    p.el ??= playerEl(String(d.seed));
  },
  // 3 → 4: chiêu nằm trong sách. Chiêu đã mở thành sách toàn bản đã thuần; tâm pháp nhập môn đúng hệ; đan dược có phẩm.
  3: (d) => {
    const p = d.player as { path: string; el: string; realm: number; stage: number; bag: Record<string, number>; fails?: number; origin?: string; scar?: number; books?: Record<string, number>; mach?: { tam?: string; chieu: string[] } };
    const grade = p.realm <= 1 ? 1 : p.realm <= 3 ? 2 : p.realm <= 5 ? 3 : 4;
    if (grade > 1) for (const id of V4_BASES) if (p.bag[id] > 0) {
      p.bag[`${id}.${grade}`] = p.bag[id];
      delete p.bag[id];
    }
    const own = (V3_SKILLS[p.path] ?? V3_SKILLS.kiem).split(' ').filter((_, i) => p.realm > V3_OPEN[i][0] || (p.realm === V3_OPEN[i][0] && p.stage >= V3_OPEN[i][1])).map((id) => `s_${id}_2`);
    p.books = {};
    for (const id of [`t_${p.el}`, ...own]) { p.bag[id] = 1; p.books[id] = 1; }
    // Nhập môn chỉ theo tới Trúc Cơ: kiếp đã cao hơn thì có thêm tâm pháp bậc giữa cùng hệ để nhịp tu không tụt.
    const mid = p.realm >= 3 ? `t2_${p.el}_${p.realm <= 4 ? 1 : p.realm <= 6 ? 2 : 3}` : undefined;
    if (mid) { p.bag[mid] = 1; p.books[mid] = 1; }
    p.mach = { tam: mid ?? `t_${p.el}`, chieu: own.slice(0, V4_SLOTS[Math.min(p.realm, 9)]) };
    p.origin = 'cu';
    p.scar = 0;
    delete p.fails;
    for (const k of ['bought', 'bids', 'cong', 'jobs', 'lent']) d[k] ??= {};
    (d.log as { year: number; text: string; tone?: string }[] | undefined)?.push({ year: Number(d.year), text: 'Chiêu cũ nay nằm trong sách, xem thẻ Công pháp.', tone: 'mark' });
  },
  // 4 → 5: khảo hạch theo kỳ. Toàn bản theo kịp ít hơn một cảnh giới: kiếp cũ chuyển sang được đổi bản đã quá trần lấy chân bản để sức không tụt.
  4: (d) => {
    const p = d.player as { realm: number; origin?: string; bag: Record<string, number>; books: Record<string, number>; mach: { chieu: string[] } };
    d.exams ??= {};
    if (p.origin !== 'cu') return;
    for (const ids of Object.values(V3_SKILLS)) for (const [i, s] of ids.split(' ').entries()) {
      const old = `s_${s}_2`, now = `s_${s}_3`;
      if (p.books[old] !== 1 || p.realm <= V3_OPEN[i][0] + 2) continue;
      p.bag[now] = (p.bag[now] ?? 0) + (p.bag[old] ?? 0);
      p.books[now] = 1;
      delete p.bag[old]; delete p.books[old];
      if (!p.bag[now]) delete p.bag[now];
      p.mach.chieu = [...new Set(p.mach.chieu.map((x) => (x === old ? now : x)))];
    }
  },
};

export function unpack(text: string): RunState {
  const box = JSON.parse(text) as { app?: string; sum?: string; body?: string };
  if (box?.app !== 'tienlo2' || typeof box.body !== 'string') throw new Error('Không phải bản lưu TienLo 2.');
  if (sum(box.body) !== box.sum) throw new Error('Bản lưu hỏng (sai mã kiểm).');
  const data = JSON.parse(box.body) as Record<string, unknown>;
  let v = Number(data.version);
  if (!(v >= 1) || v > SAVE_VERSION) throw new Error(`Bản lưu phiên bản ${data.version} không dùng được ở bản game này.`);
  for (; v < SAVE_VERSION; v++) {
    steps[v]?.(data);
    data.version = v + 1;
  }
  return data as unknown as RunState;
}

export function save(store: Store, run: RunState): boolean {
  try {
    const old = store.getItem(KEY);
    if (old) store.setItem(BACKUP, old);
    store.setItem(KEY, pack(run));
    return true;
  } catch {
    return false; // đầy bộ nhớ / bị chặn: người gọi phải báo người chơi
  }
}

const version = (text: string): number => Number((JSON.parse((JSON.parse(text) as { body: string }).body) as { version?: number }).version);
/** Bản lưu đời trước: cất nguyên bản trước khi nâng, chỉ một lần. */
function keepOld(store: Store, text: string): void {
  try {
    const v = version(text);
    if (v >= 1 && v < 4 && !store.getItem(OLD3)) store.setItem(OLD3, text);
  } catch { /* bản hỏng hoặc hết chỗ: việc nạp phía dưới sẽ báo */ }
}

export interface Loaded {
  run?: RunState;
  warning?: string;
}
const MOVED = 'Chiêu cũ nay nằm trong sách, xem thẻ Công pháp.';
/** Đọc một bản lưu; bản đời 3 trở về trước thì kèm lời báo. */
export function openSave(text: string): Loaded {
  const run = unpack(text);
  return run.player.origin === 'cu' && version(text) < 4 ? { run, warning: MOVED } : { run };
}

export function load(store: Store): Loaded {
  const main = store.getItem(KEY);
  if (!main) return {};
  keepOld(store, main);
  try {
    return openSave(main);
  } catch (e) {
    // Chỉ cất lần hỏng đầu: đó là bản quý nhất.
    try {
      if (!store.getItem(LOST)) store.setItem(LOST, main);
    } catch { /* hết chỗ thì vẫn thử bản dự phòng */ }
    const why = e instanceof Error ? e.message : String(e);
    try {
      const b = store.getItem(BACKUP);
      if (b) {
        keepOld(store, b);
        return { run: unpack(b), warning: `${why} Đã dùng bản dự phòng.` };
      }
    } catch { /* dự phòng cũng hỏng */ }
    return { warning: `${why} Bản gốc được giữ ở ${LOST}.` };
  }
}
