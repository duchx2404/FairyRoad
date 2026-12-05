// Cú pháp gọn để viết sự kiện. Mỗi kết quả là 'Lời kể. | hiệu ứng hiệu ứng'.
// Hiệu ứng: lt linh thạch (theo cỡ cảnh giới), th thương thế, tm tâm ma, tv tu vi (phần tiểu cảnh giới), tho % thọ,
// nam thời gian, hc / hc2 hảo cảm, can ngo than khi chỉ số, nghe nơi mới, vat.<id>±n, hiem.<id>:<tỉ lệ>, co.<cờ>, sau.<id>:<năm>-<năm>,
// sach.<lọc>[.tam|.chieu][:<ấn bản>] cho sách (lọc: hop, noi, nguoi hoặc mã sách), ngo.<như sach> lĩnh ngộ trọn ngay.
import type { CheckStat, Choice, Cond, Effect, EventDef, Where, Who } from '../../core/events.ts';
import { BEASTS } from '../beasts.ts';
import type { BookKind, Edition } from '../books.ts';
import { PATHS } from '../paths.ts';
import type { PathId } from '../../core/battle-types.ts';
import type { LifeKind, Stat } from '../../core/state.ts';

interface Opt {
  k?: string; // loại địa điểm, cách nhau dấu cách
  w?: number;
  dg?: [number, number];
  r?: [number, number];
  age?: [number, number];
  fac?: 'tong' | 'toc';
  el?: string;
  flag?: string;
  notFlag?: string;
  inj?: number;
  dem?: number;
  /** Hồn sư: số khối hồn cốt đã dung hợp ít nhất. */
  cot?: number;
  one?: boolean;
  cd?: number;
  on?: Where;
  who?: Who;
  life?: LifeKind[];
  chain?: boolean;
  direct?: boolean;
  back?: boolean;
  alive?: boolean;
}

function effect(t: string): Effect {
  let m = /^(lt|th|tm|tv|tho|nam|hc2|hc|can|ngo|than|khi|nghe)([+-]\d+(?:\.\d+)?)$/.exec(t);
  if (m) {
    const add = Number(m[2]);
    switch (m[1]) {
      case 'lt': return { do: 'pay', add };
      case 'th': return { do: 'injury', add };
      case 'tm': return { do: 'demon', add };
      case 'tv': return { do: 'exp', add };
      case 'tho': return { do: 'life', add };
      case 'nam': return { do: 'time', years: add };
      case 'hc': return { do: 'affinity', add };
      case 'hc2': return { do: 'affinity', add, who: 2 };
      case 'nghe': return { do: 'reveal', n: add };
      default: return { do: 'stat', id: m[1] as Stat, add };
    }
  }
  if (t === 'cuopcot') return { do: 'boneRob' };
  if (t === 'nopcot' || t === 'bancot') return { do: 'boneGive', pick: t === 'nopcot' ? 'kem' : 'quy' };
  if ((m = /^vat\.(\w+)([+-]\d+)$/.exec(t))) return { do: 'item', id: m[1], add: Number(m[2]) };
  if ((m = /^hiem\.(\w+):([\d.]+)$/.exec(t))) return { do: 'rare', id: m[1], chance: Number(m[2]), group: m[1] };
  if ((m = /^co\.(\w+)(?:=(.+))?$/.exec(t))) return { do: 'flag', id: m[1], value: m[2] ?? true };
  if ((m = /^sau\.(\w+):([\d.]+)-([\d.]+)$/.exec(t))) return { do: 'later', id: m[1], years: [Number(m[2]), Number(m[3])] };
  if ((m = /^(sach|ngo)\.(\w+)(?:\.(tam|chieu))?(?::([12]))?$/.exec(t)))
    return { do: 'book', by: m[2], ...(m[3] && { kind: m[3] as BookKind }), ...(m[4] && { edition: Number(m[4]) as Edition }), ...(m[1] === 'ngo' && { learn: true }) };
  throw new Error(`Hiệu ứng lạ: ${t}`);
}
const effects = (s: string): Effect[] => s.split(/\s+/).filter(Boolean).map(effect);
function out(s: string): Effect[] {
  const [text, eff = ''] = s.split('|');
  return [{ do: 'say', text: text.trim() }, ...effects(eff)];
}

/** Lựa chọn chắc chắn. */
export const c = (text: string, res: string, cost = '', need?: Cond): Choice => ({ text, success: out(res), ...(cost && { effects: effects(cost) }), ...(need && { need }) });

/** Đánh thật: 'luc 12 thu' (yêu thú), 'tu' (tu sĩ), 'cuop' (bọn cướp); sau đó tùy ý: x3 số kẻ địch, ban3 = ba người đánh cùng phe ngươi, tha = thua không mất mạng, nam / nu = giới tính, ma = lối ma đạo, chay = thú chạy thành đàn, =Tên_gọi, id loài hoặc lối tu. */
function fight(kind: string, rest: string[]): Pick<Choice, 'fight' | 'foe'> {
  const foe: NonNullable<Choice['foe']> = {};
  for (const w of rest) {
    if (/^x[1-4]$/.test(w)) foe.n = Number(w[1]);
    else if (/^ban[1-4]$/.test(w)) foe.allies = Number(w[3]);
    else if (w[0] === '+') foe.allyName = w.slice(1).replaceAll('_', ' ');
    else if (w === 'tha') foe.spare = true;
    else if (w === 'nam' || w === 'nu') foe.gender = w;
    else if (w === 'ma') foe.ma = true;
    else if (w === 'chay') foe.run = true;
    else if (w[0] === '=') foe.name = w.slice(1).replaceAll('_', ' ');
    else if (BEASTS[w]) foe.beast = w;
    else if (w in PATHS) foe.path = w as PathId;
    else throw new Error(`Kẻ địch lạ: ${w}`);
  }
  if (!['thu', 'tu', 'cuop'].includes(kind)) throw new Error(`Trận lạ: ${kind}`);
  return { fight: kind as Choice['fight'], ...(rest.length && { foe }) };
}

/** Lựa chọn có thử thách: 'than 11', kết quả thành, bại, và (nếu có) được nhưng phải trả giá. */
export function k(text: string, check: string, ok: string, fail: string, part = '', cost = '', need?: Cond): Choice {
  const [stat, diff, kind, ...rest] = check.split(' ');
  if (!['can', 'ngo', 'than', 'khi', 'luc'].includes(stat) || !(Number(diff) > 0)) throw new Error(`Kiểm lạ: ${check}`);
  return { text, check: { stat: stat as CheckStat, diff: Number(diff) }, ...(kind && fight(kind, rest)), success: out(ok), failure: out(fail), ...(part && { partial: out(part) }), ...(cost && { effects: effects(cost) }), ...(need && { need }) };
}

export function E(id: string, title: string, o: Opt, text: string, ...choices: Choice[]): EventDef {
  const when: Cond = {};
  if (o.k) when.kind = o.k.split(' ');
  if (o.dg) when.danger = o.dg;
  if (o.r) when.realm = o.r;
  if (o.age) when.age = o.age;
  if (o.fac) when.fac = o.fac;
  if (o.el) when.el = o.el.split(' ');
  if (o.flag) when.flag = o.flag;
  if (o.notFlag) when.notFlag = o.notFlag;
  if (o.inj) when.injury = o.inj;
  if (o.dem) when.demon = o.dem;
  if (o.cot) when.cot = o.cot;
  const d: EventDef = { id, title, text, weight: o.w ?? 10, choices };
  if (Object.keys(when).length) d.when = when;
  if (o.on) d.on = o.on;
  if (o.who) d.who = o.who;
  if (o.life) d.life = o.life;
  if (o.chain) d.chain = true;
  if (o.direct) d.direct = true;
  if (o.back) d.back = true;
  if (o.alive) d.alive = true;
  if (o.one) d.max = 1;
  if (!o.chain) d.cooldown = o.cd ?? 30;
  return d;
}
