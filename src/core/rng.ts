// Ngẫu nhiên có seed. Luật chơi KHÔNG dùng Math.random(): tải lại bản lưu phải ra đúng kết quả cũ.
//  - Dòng chính: ctx.rng, trạng thái nằm trong bản lưu.
//  - Dòng theo khoá: keyed(seed, 'npc', id, n): không có trạng thái, hệ này rút thêm không làm lệch hệ khác.

export type RngState = [number, number, number, number];

/** Băm chuỗi ra 4 số 32 bit (cyrb128). */
export function hash(text: string): RngState {
  let a = 1779033703, b = 3144134277, c = 1013904242, d = 2773480762;
  for (let i = 0; i < text.length; i++) {
    const k = text.charCodeAt(i);
    a = b ^ Math.imul(a ^ k, 597399067);
    b = c ^ Math.imul(b ^ k, 2869860233);
    c = d ^ Math.imul(c ^ k, 951274213);
    d = a ^ Math.imul(d ^ k, 2716044179);
  }
  a = Math.imul(c ^ (a >>> 18), 597399067);
  b = Math.imul(d ^ (b >>> 22), 2869860233);
  c = Math.imul(a ^ (c >>> 17), 951274213);
  d = Math.imul(b ^ (d >>> 19), 2716044179);
  a ^= b ^ c ^ d;
  return [a >>> 0, (b ^ a) >>> 0, (c ^ a) >>> 0, (d ^ a) >>> 0];
}

/** Bộ sinh sfc32. Sửa thẳng mảng trạng thái được truyền vào. */
export class Rng {
  readonly state: RngState;
  constructor(state: RngState) {
    this.state = state;
  }

  /** [0, 1) */
  next(): number {
    const s = this.state;
    const t = (((s[0] + s[1]) | 0) + s[3]) | 0;
    s[3] = (s[3] + 1) | 0;
    s[0] = s[1] ^ (s[1] >>> 9);
    s[1] = (s[2] + (s[2] << 3)) | 0;
    s[2] = (s[2] << 21) | (s[2] >>> 11);
    s[2] = (s[2] + t) | 0;
    return (t >>> 0) / 4294967296;
  }
  /** Số nguyên trong [min, max], gồm cả hai đầu. */
  int(min: number, max: number): number {
    return min + Math.floor(this.next() * (max - min + 1));
  }
  range(min: number, max: number): number {
    return min + this.next() * (max - min);
  }
  chance(p: number): boolean {
    return this.next() < p;
  }
  pick<T>(list: readonly T[]): T | undefined {
    return list[Math.floor(this.next() * list.length)];
  }
  /** Chọn theo trọng số; trọng số ≤ 0 không bao giờ trúng. */
  weighted<T>(list: readonly T[], weight: (t: T) => number): T | undefined {
    const w = list.map((t) => Math.max(0, weight(t)));
    let r = this.next() * w.reduce((x, y) => x + y, 0);
    let last: T | undefined;
    for (let i = 0; i < list.length; i++) {
      if (w[i] <= 0) continue;
      last = list[i];
      r -= w[i];
      if (r < 0) return last;
    }
    return last;
  }
}

export function fromSeed(seed: string): Rng {
  const r = new Rng(hash(seed));
  for (let i = 0; i < 12; i++) r.next();
  return r;
}

/** Dòng riêng theo khoá. JSON để ('a','b1') không trùng ('ab','1'). */
export const keyed = (seed: string, ...key: (string | number)[]): Rng => fromSeed(JSON.stringify([seed, ...key]));
