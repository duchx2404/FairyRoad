// Hồn kỹ của thế giới hồn sư (đợt H3, thiết kế docs/THE_GIOI_HON_SU.md mục 3.4–3.5).
// Mỗi hồn hoàn cho một hồn kỹ: loại chiêu theo hướng của hồn hoàn, bậc theo vòng thứ mấy, sức theo niên hạn (màu)
// và có hợp võ hồn không. Vòng thứ bảy là Võ Hồn Chân Thân. Hồn kỹ mượn bộ máy chiêu sẵn có (data/skills.ts);
// tên gọi theo thứ tự vòng (Đệ nhất hồn kỹ…), lời tả sinh từ tác dụng thật.
import { keyed, type Rng } from './rng.ts';
import type { Ring } from './thuc_tinh.ts';
import { voHon } from './thuc_tinh.ts';
import type { SkillDef, SkillState } from './battle-types.ts';
import { TEN_HUONG, type Huong, type VoHonDef } from '../data/hon_su/kieu.ts';
import { VO_HON_DU } from '../data/hon_su/tong_hop.ts';
import { BANG_LNT } from '../data/hon_su/ky_lam_ngan_thao.ts';
import { COT_RIENG } from '../data/hon_su/cot_rieng.ts';
import { SKILLS } from '../data/skills.ts';
import { boneTier, VI_TRI, type Cot } from './hon_cot.ts';

/** Chiêu theo hướng, từ yếu tới mạnh (chiêu cuối thường là tuyệt kỹ). */
const POOL: Record<Huong, string[]> = {
  cuong_cong: ['ngu_kiem', 'canh_kim', 'that_thuong', 'pha_thien', 'van_kiem'],
  man_cong: ['u_anh', 'phong_nhan', 'luu_thuy', 'phong_loi', 'kinh_hoa'],
  khong_che: ['han_bang', 'loi_phu', 'ngu_hanh', 'thai_cuc', 'van_van'],
  doc: ['dang_la', 'thuc_cot', 'doc_vu', 'van_moc', 'cuu_u'],
  phong_ngu: ['kim_chung', 'dia_chan', 'kim_than', 'ba_son'],
  tu_cuong: ['nhien_huyet', 'huyet_sat', 'huyet_vu', 'cau_hon', 'huyet_nguyet'],
  phu_tro: ['phu_van', 'phe_hon', 'hac_vu', 'thai_cuc', 'bach_quy'],
  tri_lieu: ['hoi_xuan', 'hoa_cau', 'thuy_man', 'tich_huyet', 'phap_luan'],
};
/** Tên tác dụng của từng chiêu, ghép sau tên võ hồn thành tên hồn kỹ riêng (vd Bích Lân Xà + dang_la = Bích Lân Triền Nhiễu). */
const ACT: Record<string, string> = {
  ngu_kiem: 'Đột Kích', canh_kim: 'Phá Giáp', that_thuong: 'Trọng Kích', pha_thien: 'Phá Thiên', van_kiem: 'Vạn Ảnh',
  u_anh: 'Ảnh Thích', phong_nhan: 'Liên Trảm', luu_thuy: 'Lưu Kích', phong_loi: 'Song Kích', kinh_hoa: 'Huyễn Ảnh',
  han_bang: 'Ngưng Trệ', loi_phu: 'Chấn Hồn', ngu_hanh: 'Phá Phòng', thai_cuc: 'Uy Áp', van_van: 'Phong Tỏa',
  dang_la: 'Triền Nhiễu', thuc_cot: 'Độc Châm', doc_vu: 'Độc Vụ', van_moc: 'Thôn Phệ', cuu_u: 'Độc Vực',
  kim_chung: 'Hộ Thể', dia_chan: 'Chấn Địa', kim_than: 'Bất Hoại', ba_son: 'Trấn Sơn',
  nhien_huyet: 'Cuồng Hóa', huyet_sat: 'Huyết Trảo', huyet_vu: 'Huyết Vũ', cau_hon: 'Hấp Huyết', huyet_nguyet: 'Huyết Nguyệt',
  phu_van: 'Phân Thân', phe_hon: 'Nhiếp Hồn', hac_vu: 'Mê Vụ', bach_quy: 'Loạn Hồn',
  hoi_xuan: 'Hồi Xuân', hoa_cau: 'Phản Chấn', thuy_man: 'Tẩm Nhuận', tich_huyet: 'Tái Sinh', phap_luan: 'Luân Hồi',
};
/** Hồn kỹ riêng theo võ hồn × hướng phát triển (user chốt): từng vòng [bộ 1, bộ 2], tên lấy theo chiêu; vòng 7 bộ 1 là chân thân.
 *  Hướng không có trong bảng thì dùng bộ chung. */
const KY_RIENG: Record<string, Partial<Record<Huong, [string, string][]>>> = { lam_ngan_thao: BANG_LNT };
/** Phần đầu tên võ hồn dùng để ghép: hai chữ đầu (Lam Điện Bá Vương Long → Lam Điện). */
const coreName = (ten: string): string => ten.split(' ').slice(0, 2).join(' ');

/** Bậc chiêu theo vòng 1..9 (vòng 7 là Võ Hồn Chân Thân). */
const TIER = [0, 1, 1, 2, 3, 3, -1, 4, 4];
const ORD = ['nhất', 'nhị', 'tam', 'tứ', 'ngũ', 'lục', 'thất', 'bát', 'cửu'];
export const CHAN_THAN = 'vo_hon_chan_than';
/** Chân thân của võ hồn thứ hai (song sinh): cùng tác dụng, khác id để hai dãy không trùng chiêu. */
export const CHAN_THAN_2 = 'vo_hon_chan_than_2';
/** Đòn của Hồn Sĩ chưa có hồn hoàn: mượn chiêu nhập môn của tu tiên, gọi theo hồn sư. */
export const DON_VO_HON = 'chuong_phong';
/** Đòn võ hồn mạnh bằng ngần này lần đòn thường (user 2026-12-07: trước chỉ 0,75 lần mà còn tốn hồn lực). Giữa đòn thường và hồn kỹ
 *  vòng đầu (khoảng 1,6 tới 1,9 lần). Đề xuất, đo lại bằng bot. */
export const DON_VO_HON_LAN = 1.3;

/** Sức theo màu hồn hoàn: trắng, vàng, tím, đen, đỏ. */
const COLOR_K = [0.65, 0.75, 0.85, 1, 1.25];
/** Võ hồn hợp hướng của hồn hoàn thì hồn kỹ mạnh thêm 15%. */
const HOP_K = 1.15;

export interface HonKy {
  id: string; // id chiêu
  thu: string; // Đệ nhất hồn kỹ… (vòng 7: Võ Hồn Chân Thân)
  ten: string; // tên riêng theo võ hồn: Bích Lân Triền Nhiễu, Bích Lân Xà Chân Thân…
  vong: number; // vòng thứ mấy (1..9)
  power: number;
  ring: Ring;
}

const powerOf = (ring: Ring, vh?: VoHonDef): number => {
  // Trong một màu, già hơn thì mạnh thêm tới 10%; màu đỏ (từ 10 vạn năm) tính liền tới trăm vạn năm và hơn.
  const x = Math.log10(Math.max(10, ring.nam)), c = Math.min(4, Math.floor(x) - 1), f = c === 4 ? x - 5 : x - Math.floor(x);
  return Math.round(COLOR_K[c] * (1 + 0.1 * f) * (vh?.hop.includes(ring.huong) ? HOP_K : 1) * 1000) / 1000;
};

/** Hồn hoàn từ 10 vạn năm cải tạo thân thể: mỗi vòng nặng 1 + log10(niên hạn / 10 vạn); thân thể mạnh thêm A × (tổng)^P. */
export const THAN_A = 0.3, THAN_P = 0.55;
export function ringBody(...lists: (readonly Ring[] | undefined)[]): number {
  const w = lists.flatMap((l) => l ?? []).filter((r) => r.nam >= 100000).reduce((a, r) => a + 1 + Math.log10(r.nam / 100000), 0);
  return w ? 1 + THAN_A * w ** THAN_P : 1;
}

/** Hồn kỹ của một dãy hồn hoàn, không trùng chiêu (used: chiêu đã có ở dãy kia của song sinh). */
export function honKyOf(rings: readonly Ring[], vhId: string, used = new Set<string>()): HonKy[] {
  const vh = voHon(vhId), core = coreName(vh?.ten ?? 'Võ Hồn'), riengVh = KY_RIENG[vhId];
  return rings.flatMap((ring, i) => {
    // Bảng riêng của võ hồn: vòng i theo hướng của chính hồn hoàn ấy; đã dùng (song sinh trùng) thì về bộ chung.
    const row = i < 9 ? riengVh?.[ring.huong]?.[i] : undefined, power = powerOf(ring, vh);
    const rieng = (id: string | undefined, thu: string): HonKy | undefined =>
      id && !used.has(id) ? (used.add(id), { id, thu, ten: SKILLS[id].name, vong: i + 1, power, ring }) : undefined;
    const one = rieng(row?.[0], i === 6 ? 'Võ Hồn Chân Thân' : `Đệ ${ORD[i]} hồn kỹ`) ?? motKy(ring, i);
    // Hồn hoàn từ 10 vạn năm cho hai hồn kỹ (user 2026-12-05): bộ chung thì thêm một chiêu cùng hướng, cao hơn một bậc, không trùng.
    if (ring.nam < HAI_KY_NAM) return [one];
    const thu2 = `Đệ ${ORD[i]} hồn kỹ thứ hai`, p2 = Math.round(one.power * HAI_KY_K * 1000) / 1000;
    const two = rieng(row?.[1], thu2);
    if (two) return [one, { ...two, power: p2 }];
    const t = TIER[Math.min(i, TIER.length - 1)], id2 = skillFor(ring.huong, (t < 0 ? 4 : t) + 1, used);
    used.add(id2);
    return [one, { id: id2, thu: thu2, ten: `${core} ${ACT[id2] ?? 'Hồn Kỹ'}`, vong: i + 1, power: p2, ring }];
  });
  function motKy(ring: Ring, i: number): HonKy {
    const vong = i + 1, t0 = TIER[Math.min(i, TIER.length - 1)];
    let id = used.has(CHAN_THAN) ? CHAN_THAN_2 : CHAN_THAN;
    if (t0 >= 0) {
      const pool = POOL[ring.huong] ?? POOL.cuong_cong, tier = Math.min(t0, pool.length - 1);
      const order = [tier, ...pool.map((_, j) => j).filter((j) => j > tier), ...pool.map((_, j) => j).filter((j) => j < tier).reverse()];
      id = pool[order.find((j) => !used.has(pool[j])) ?? tier];
      // Hết chiêu cùng hướng thì mượn hướng khác của võ hồn.
      if (used.has(id)) id = Object.values(POOL).flat().find((x) => !used.has(x)) ?? id;
    }
    used.add(id);
    const chan = id === CHAN_THAN || id === CHAN_THAN_2;
    return { id, thu: chan ? 'Võ Hồn Chân Thân' : `Đệ ${ORD[i]} hồn kỹ`, ten: chan ? `${vh?.ten ?? 'Võ Hồn'} Chân Thân` : `${core} ${ACT[id] ?? 'Hồn Kỹ'}`, vong, power: powerOf(ring, vh), ring };
  }
}
/** Niên hạn hồn hoàn từ đó trở lên cho hai hồn kỹ. */
export const HAI_KY_NAM = 100000;
/** Sức hồn kỹ thứ hai so với hồn kỹ thứ nhất của cùng vòng: bằng nhau (user 2026-12-05). Đo (cấp 95, 3 vòng đỏ, 60 trận):
 *  79 vạn 0 đan 45/60, 40 vạn 1 đan 46/60, 40 vạn 2 đan 12/60 — user chấp nhận thỉnh thoảng thắng con 2 hồn đan.
 *  Đo lại sau khi máy đánh giúp biết dùng chân thân lúc đã có cuồng (2026-12-05): 51/60, 49/60, 13/60. */
export const HAI_KY_K = 1;
/** Hồn kỹ của cả hai dãy: dãy chính trước, dãy song sinh sau, không trùng chiêu. */
export function honKyAll(hs: { vh: string; rings: readonly Ring[]; vh2?: string; rings2?: readonly Ring[] }): { chinh: HonKy[]; song: HonKy[] } {
  const used = new Set<string>(), chinh = honKyOf(hs.rings, hs.vh, used);
  return { chinh, song: hs.vh2 && hs.rings2?.length ? honKyOf(hs.rings2, hs.vh2, used) : [] };
}

/** Chiêu mới nhất chưa dùng trong hướng, từ bậc cho trước trở lên rồi lùi xuống. */
function skillFor(huong: Huong, tier: number, used: Set<string>): string {
  const pool = POOL[huong] ?? POOL.cuong_cong, t = Math.min(tier, pool.length - 1);
  const order = [t, ...pool.map((_, j) => j).filter((j) => j > t), ...pool.map((_, j) => j).filter((j) => j < t).reverse()];
  const id = pool[order.find((j) => !used.has(pool[j])) ?? t];
  return used.has(id) ? Object.values(POOL).flat().find((x) => !used.has(x)) ?? id : id;
}
/** Hồn kỹ từ hồn cốt: bậc theo niên hạn (ngoại phụ cao hơn một bậc), từ 10 vạn năm thêm một hồn kỹ nữa. */
export function boneKy(cot: readonly (Cot | null)[] | undefined, used: Set<string>): HonKy[] {
  const out: HonKy[] = [];
  for (const c of cot ?? []) {
    if (!c) continue;
    const tier = Math.round(boneTier(c.nam)) - 1 + (c.vi === 6 ? 1 : 0), core = coreName(c.ten);
    // Hồn cốt riêng của truyện: hồn kỹ đặt sẵn; chiêu đã có ở hồn hoàn thì lùi sang chiêu khác cùng hướng.
    const rieng = c.rieng ? COT_RIENG[c.rieng] : undefined;
    if (rieng) {
      for (const [want, ten] of rieng.ky) {
        const id = used.has(want) ? skillFor(c.huong, tier, used) : want;
        used.add(id);
        out.push({ id, thu: VI_TRI[c.vi], ten: id === want ? ten : `${core} ${ACT[id] ?? 'Hồn Kỹ'}`, vong: 0, power: powerOf(c), ring: c });
      }
      continue;
    }
    for (let n = 0; n < (c.nam >= 100000 ? 2 : 1); n++) {
      const id = skillFor(c.huong, tier + n * 2, used);
      used.add(id);
      out.push({ id, thu: VI_TRI[c.vi], ten: `${core} ${ACT[id] ?? 'Hồn Kỹ'}`, vong: 0, power: powerOf(c), ring: c });
    }
  }
  return out;
}

/** Chiêu trong trận của một hồn sư: đòn võ hồn (từ cấp 1), hồn kỹ của cả hai dãy hồn hoàn và của hồn cốt. */
export function hsSkills(realm: number, rings: readonly Ring[], vhId: string, scale = 1, vh2?: string, rings2?: readonly Ring[], cot?: readonly (Cot | null)[], boost?: (r: Ring) => number): { skills: string[]; power: Record<string, number>; names: Record<string, string>; kyVong: Record<string, number> } {
  const skills: string[] = realm >= 1 ? [DON_VO_HON] : [], names: Record<string, string> = { [DON_VO_HON]: 'Đòn võ hồn' };
  // Chiêu mượn của tu tiên chỉ có hệ số 0,75: bù bằng uy để đòn võ hồn bằng DON_VO_HON_LAN lần đòn thường.
  const power: Record<string, number> = realm >= 1 ? { [DON_VO_HON]: Math.round((DON_VO_HON_LAN / SKILLS[DON_VO_HON].mult) * scale * 1000) / 1000 } : {};
  const { chinh, song } = honKyAll({ vh: vhId, rings, vh2, rings2 });
  const used = new Set([...chinh, ...song].map((k) => k.id));
  for (const k of [...chinh, ...song, ...boneKy(cot, used)]) {
    skills.push(k.id);
    // boost: tiên thảo làm mạnh hồn kỹ theo hướng của hồn hoàn (tien_thao.ts).
    power[k.id] = Math.round(k.power * scale * (boost && k.ring ? boost(k.ring) : 1) * 1000) / 1000;
    names[k.id] = k.ten;
  }
  // Hồn kỹ của dãy chính thuộc vòng nào (để vòng ấy sáng lên khi ra chiêu).
  const kyVong: Record<string, number> = Object.fromEntries(chinh.map((k) => [k.id, k.vong]));
  return { skills, power, names, kyVong };
}

// ---------- Định vị ----------

/** Hàng của từng hướng: 0 trước (chịu đòn), 1 giữa, 2 sau. */
export const ROW: Record<Huong, 0 | 1 | 2> = { cuong_cong: 0, phong_ngu: 0, tu_cuong: 0, man_cong: 1, khong_che: 1, doc: 1, phu_tro: 2, tri_lieu: 2 };
export const ROW_NAME = ['hàng trước', 'hàng giữa', 'hàng sau'] as const;
/** Định vị của một hồn sư: hướng chiếm nhiều nhất trong các hồn hoàn (vòng sau nặng hơn); chưa có vòng thì theo hướng hợp đầu tiên của võ hồn. */
export function dinhVi(vhId: string, rings: readonly Ring[]): Huong {
  const w: Partial<Record<Huong, number>> = {};
  rings.forEach((r, i) => { w[r.huong] = (w[r.huong] ?? 0) + 1 + i * 0.1; });
  const best = (Object.entries(w) as [Huong, number][]).sort((a, b) => b[1] - a[1])[0]?.[0];
  return best ?? voHon(vhId)?.hop[0] ?? 'cuong_cong';
}
export const rowOf = (vhId: string, rings: readonly Ring[]): 0 | 1 | 2 => ROW[dinhVi(vhId, rings)];

// ---------- Người khác ----------

/** Niên hạn hồn hoàn thường thấy ở vòng thứ k của một hồn sư bình thường. */
const NAM_VONG = [200, 500, 1200, 3000, 8000, 15000, 30000, 60000, 90000];
const POOL_NPC = VO_HON_DU.filter((v) => !v.tt20);
/** Võ hồn và hồn hoàn của người khác: tất định theo khóa; số vòng theo cảnh giới (Hồn Sư có một vòng). */
export function npcHonSu(rng: Rng, realm: number, vhId?: string): { vh: string; rings: Ring[] } {
  // Nhân vật truyện mang võ hồn cố định; hồn hoàn vẫn gieo ngẫu nhiên hướng và niên hạn (user chốt 2026-12-06).
  const vh = (vhId ? voHon(vhId) : undefined) ?? rng.pick(POOL_NPC)!;
  const rings = Array.from({ length: Math.max(0, Math.min(9, realm - 1)) }, (_, i): Ring => {
    const huong = rng.pick(rng.chance(0.7) ? vh.hop : (Object.keys(POOL) as Huong[]))!;
    return { loai: '', ten: '', nam: Math.round(NAM_VONG[i] * rng.range(0.5, 1.2)), huong };
  });
  return { vh: vh.id, rings };
}
export const npcHonSuOf = (seed: string, npcId: string, realm: number, vhId?: string) => npcHonSu(keyed(seed, 'vo_hon', npcId), realm, vhId);

// ---------- Lời tả ----------

const STATE: Record<string, string> = {
  thieu: 'thiêu đốt', doc: 'trúng độc', chay_mau: 'chảy máu', choang: 'choáng', so: 'hoảng sợ', cam: 'câm lặng', cham: 'chậm', me: 'mê hoặc', pha_giap: 'phá giáp', cuong: 'công tăng', hoi: 'hồi khí huyết', phan_than: 'né đòn kế',
  giap: 'thủ tăng', toc: 'tốc tăng', phan_don: 'phản đòn', thon_luc: 'thôn lực (đỡ đòn, đòn hứng vào hóa thành công)', tai_sinh: 'gục thì đứng dậy', ky_sinh: 'bị ký sinh hút máu',
};
const pct = (x: number) => `${Math.round(x * 100)}%`;
/** Lời tả hồn kỹ theo tác dụng thật của chiêu. */
export function describe(s: SkillDef): string {
  const out: string[] = [];
  const who = s.aoe ? 'mọi kẻ địch' : 'một kẻ', mine = s.target === 'team' ? 'cả đội' : s.target === 'ally' ? 'người yếu nhất phe mình' : 'bản thân';
  if (s.kind === 'danh' || s.kind === 'lien' || s.kind === 'doc') out.push(`đánh ${who}${s.hits ? `, ${s.hits} đòn liền` : ''}`);
  if (s.kind === 'hoi') out.push(`hồi khí huyết cho ${mine}`);
  if (s.kind === 'khien') out.push(`dựng khiên cho ${mine}`);
  if (s.pierce) out.push(`bỏ qua ${pct(s.pierce)} thủ`);
  if (s.leech) out.push(`hút lại ${pct(s.leech)} sát thương`);
  for (const st of [s.state, s.state2]) if (st) out.push(`${st.self ? `${mine} ` : s.aoe ? 'mọi kẻ địch ' : ''}${STATE[st.id]}${st.chance < 1 ? ` (${pct(st.chance)})` : ''} ${st.turns} lượt`);
  if (s.cleanse) out.push(`gỡ trạng thái xấu cho ${mine}`);
  if (s.mp) out.push(`hồi ${pct(s.mp)} hồn lực cho ${mine}`);
  if (s.revive) out.push(`hồi sinh một đồng đội đã gục với ${pct(s.revive)} khí huyết; không ai gục thì người yếu nhất gục trong 3 lượt tới sẽ đứng dậy`);
  if (s.allMp) out.push('dồn hết hồn lực còn lại');
  if (s.field) {
    const f = s.field, part = (l?: SkillState[]) => l?.map((x) => `${STATE[x.id]}${x.v && !['doc', 'chay_mau'].includes(x.id) ? ` ${x.v}%` : ''}`).join(', ');
    out.push(`mở lĩnh vực ${f.turns} hiệp: ${[f.own && `bản thân ${part(f.own)}`, f.ally && `đồng đội ${part(f.ally)}`, f.foe && `kẻ địch ${part(f.foe)}`, f.shield && 'cả đội được dựng khiên mỗi hiệp', f.heal && 'cả đội hồi máu mỗi hiệp'].filter(Boolean).join('; ')}`);
  }
  if (s.self?.shield) out.push(`dựng khiên ${pct(s.self.shield)} khí huyết`);
  if (s.self?.heal) out.push(`hồi ${pct(s.self.heal)} khí huyết`);
  if (s.self?.pay) out.push(`trả ${pct(s.self.pay)} khí huyết`);
  const t = out.join(', ');
  return t.charAt(0).toUpperCase() + t.slice(1) + '.';
}
export const huongName = (h: Huong): string => TEN_HUONG[h];
