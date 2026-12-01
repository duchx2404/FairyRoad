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

export interface Loaded {
  run?: RunState;
  warning?: string;
}

export function load(store: Store): Loaded {
  const main = store.getItem(KEY);
  if (!main) return {};
  try {
    return { run: unpack(main) };
  } catch (e) {
    // Chỉ cất lần hỏng đầu: đó là bản quý nhất.
    try {
      if (!store.getItem(LOST)) store.setItem(LOST, main);
    } catch { /* hết chỗ thì vẫn thử bản dự phòng */ }
    const why = e instanceof Error ? e.message : String(e);
    try {
      const b = store.getItem(BACKUP);
      if (b) return { run: unpack(b), warning: `${why} Đã dùng bản dự phòng.` };
    } catch { /* dự phòng cũng hỏng */ }
    return { warning: `${why} Bản gốc được giữ ở ${LOST}.` };
  }
}
