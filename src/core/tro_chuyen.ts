// Trò chuyện với NPC (user 2026-12-07, làm theo TextGame): người chơi gõ lời, Ollama trên máy đóng vai NPC trả lời theo hồ sơ thật
// trong game (tuổi, cấp, võ hồn, thế lực, quan hệ, hảo cảm, tính cách nguyên tác, điều đang giấu). Phần này chỉ dựng hồ sơ, xét điều
// kiện và ghi kết quả; lời gọi Ollama ở tro_chuyen_ai.ts (giao diện gọi, xong mới đưa vào Game.troChuyen).
// Hảo cảm qua trò chuyện có trần: mỗi lượt từ -10 tới +3, cộng dồn không quá +6 mỗi năm với một người, để không cày hảo cảm
// (đạo lữ cần 80, cảm hóa Bỉ Bỉ Đông cần 100) chỉ bằng nói chuyện.
import { addAffinity } from './npc.ts';
import { keyed } from './rng.ts';
import { PlayerError, type Ctx, type NpcState, type RunState } from './state.ts';
import { voHon, xuatThanName } from './thuc_tinh.ts';
import { nvOf } from './truyen.ts';
import type { World } from './world.ts';
import { TINH_CACH } from '../data/hon_su/tinh_cach.ts';
import { ORIGINS } from '../data/origins.ts';
import { isHonSu, realmName } from '../data/realms.ts';

/** Số câu giữ lại với mỗi người (cả hai bên). */
export const GIU_CAU = 24;
/** Mỗi lượt: hảo cảm đổi trong khoảng này; cộng dồn trong năm không quá TRAN_NAM. */
export const HC_LUOT: [number, number] = [-10, 3];
export const TRAN_NAM = 6;
/** Lời người chơi dài nhất một lượt. */
export const DAI_NHAT = 300;

const BAC: [number, string][] = [[-80, 'kẻ thù sinh tử'], [-50, 'thù địch'], [-20, 'ác cảm'], [19, 'trung lập'], [49, 'thiện cảm'], [79, 'thân thiết'], [100, 'tri kỷ']];
export const bacHaoCam = (v: number, gioi: 'nam' | 'nu', gioiTa: 'nam' | 'nu'): string => {
  const b = BAC.find(([m]) => v <= m)?.[1] ?? 'tri kỷ';
  return b === 'tri kỷ' && gioi === gioiTa ? 'huynh đệ / tỷ muội sinh tử' : b;
};

/** Tính cách của người không có trong truyện: gieo theo seed, cố định cả kiếp. */
const TINH_THUONG = [
  'thật thà, chất phác, nói năng mộc mạc', 'lanh lợi, hoạt ngôn, thích chuyện phiếm', 'kiệm lời, cẩn trọng, khó gần', 'nóng nảy, thẳng tính, dễ cáu',
  'hiền lành, nhút nhát, hay ngại', 'kiêu ngạo, tự cao về võ hồn của mình', 'tham lợi, hay tính toán thiệt hơn', 'hào sảng, trọng nghĩa khí',
  'đa nghi, ít tin người lạ', 'vui vẻ, hay cười, dễ kết bạn', 'nghiêm túc, chăm chỉ tu luyện, ít để ý chuyện khác', 'tò mò, thích hỏi han chuyện thiên hạ',
];

/** Có trò chuyện được không; lý do nếu không. */
export function troChuyenBlock(run: RunState, id: string): string | undefined {
  const n = run.npcs[id];
  if (run.dead) return 'Kiếp này đã hết.';
  if (run.battle) return 'Đang giao chiến.';
  if (!n || !n.alive) return 'Người này không còn.';
  if (n.an) return 'Không gặp được người này.';
  if (!n.known) return 'Chưa quen người này: làm quen trước đã.';
  if (n.place !== run.place && !n.theo && !n.diCung) return `${n.name} không ở đây.`;
  return undefined;
}

const tuoi = (run: RunState, born: number): number => Math.max(0, Math.floor(run.year - born));

/** Quan hệ với người chơi, kể ra để NPC cư xử cho đúng. */
function quanHe(n: NpcState): string[] {
  const q: string[] = [];
  if (n.daoLu !== undefined) q.push('là đạo lữ (bạn đời) của người chơi');
  if (n.con) q.push('là con của người chơi');
  if (n.theo) q.push('đang ở trong chiến đội của người chơi');
  if (n.diCung) q.push('đang đi cùng người chơi');
  if (n.ket) q.push('đã kết giao với người chơi (từng cùng vượt hiểm)');
  if (n.kyTuc) q.push('đang ở ký túc xá riêng của người chơi');
  return q;
}

/** Hồ sơ NPC và người chơi + luật đóng vai: system prompt cho Ollama. */
export function heThongNv(run: RunState, world: World, n: NpcState): string {
  const p = run.player, hs = isHonSu(), d = nvOf(n), tc = d ? TINH_CACH[d.id] : undefined;
  const fac = n.faction ? world.factions.get(n.faction)?.name : undefined;
  const vh = hs && n.vh ? voHon(n.vh)?.ten : undefined;
  const tinh = tc?.tinh ?? (d ? 'Giữ đúng tính cách của nhân vật này trong nguyên tác Đấu La Đại Lục nếu biết; không chắc thì cư xử hợp thân phận.' : keyed(run.seed, 'tinh_cach', n.id).pick(TINH_THUONG)!);
  const xt = p.origin.startsWith('hs:') ? xuatThanName(p.origin.slice(3), p.hs?.toc) : ORIGINS[p.origin]?.name;
  const vhTa = p.hs && !p.hs.chuaThuc ? voHon(p.hs.vh)?.ten : undefined;
  const hc = Math.round(n.affinity), qh = quanHe(n);
  return [
    `Ngươi đóng vai ${n.name} trong một game nhập vai ${hs ? 'thế giới Đấu La Đại Lục (hồn sư, võ hồn, hồn hoàn)' : 'tu tiên'}. Chỉ nói và làm như ${n.name}; không bao giờ nhận mình là AI, không bình luận ngoài vai.`,
    '',
    `HỒ SƠ ${n.name.toUpperCase()}:`,
    `- ${n.gender === 'nu' ? 'Nữ' : 'Nam'}, ${tuoi(run, n.born)} tuổi; ${hs ? `hồn lực ${realmName(n.realm, n.stage)}` : `cảnh giới ${realmName(n.realm, n.stage)}`}${vh ? `; võ hồn ${vh}` : ''}${fac ? `; thuộc ${fac}` : ''}.`,
    `- Đang ở ${world.place(n.place).name}.`,
    d ? `- Là nhân vật trong truyện Đấu La Đại Lục.` : '',
    `- Tính cách: ${tinh}`,
    tc?.noi ? `- Cách nói: ${tc.noi}` : '',
    n.giau ? `- Người ngoài đang thấy ${n.name} là: ${n.giau}. Phải giữ đúng vỏ bọc này.` : '',
    tc?.kin ? `- ĐIỀU GIỮ KÍN (biết nhưng tuyệt đối không nói ra, không ám chỉ, kể cả khi bị hỏi thẳng; chỉ chối hoặc lảng đi): ${tc.kin}` : '',
    '',
    'NGƯỜI ĐANG NÓI CHUYỆN VỚI NGƯƠI (người chơi):',
    `- ${p.name}, ${p.gender === 'nu' ? 'nữ' : 'nam'}, ${tuoi(run, p.born)} tuổi; ${hs ? (p.hs?.chuaThuc ? 'chưa thức tỉnh võ hồn' : `hồn lực ${realmName(p.realm, p.stage)}${vhTa ? `, võ hồn ${vhTa}` : ''}`) : `cảnh giới ${realmName(p.realm, p.stage)}`}${xt ? `; xuất thân: ${xt.toLowerCase()}` : ''}.`,
    `- Hảo cảm của ${n.name} với người này: ${hc} trên thang -100..100 (${bacHaoCam(hc, n.gender, p.gender)}).${qh.length ? ` ${n.name} ${qh.join(', ')}.` : ''}`,
    '',
    'LUẬT:',
    `- Thái độ đúng mức hảo cảm: thù địch thì lạnh, gay gắt, có thể đuổi đi; trung lập thì xã giao, dè dặt; thiện cảm, thân thiết thì cởi mở, quan tâm. Hảo cảm không nhảy vọt vì một câu nói.`,
    '- Xưng hô kiểu truyện kiếm hiệp, tiên hiệp, hợp tuổi và vai vế: ta – ngươi, huynh – đệ, tỷ – muội, ca, tiền bối – vãn bối, lão phu, bản tọa, sư phụ – đồ nhi… Tuyệt đối không dùng "mình", "tớ", "cậu", "bạn", "tôi", "anh", "em".',
    '- Trả lời ngắn như nói chuyện thật: 1 đến 4 câu. Chỉ viết tiếng Việt chữ Quốc ngữ, tên riêng âm Hán Việt; không chữ Hán, không bính âm.',
    '- Chỉ nói điều nhân vật này có thể biết ở thời điểm hiện tại; không đoán trước chuyện tương lai trong truyện.',
    '- Không hứa tặng đồ, tiền, sách, hồn cốt, không nhận dạy hay dẫn đi săn ngay trong lời nói, không tự đi theo người chơi: những việc ấy chỉ xảy ra qua hành động trong game. Có thể nói là sẽ cân nhắc.',
    '',
    'TRẢ VỀ JSON: {"cu_chi": lời kể ngắn ngôi thứ ba về nét mặt hay cử chỉ của nhân vật (có thể rỗng), "loi": câu nói của nhân vật, "hao_cam": số nguyên từ -10 đến 3 là hảo cảm thay đổi sau câu của người chơi (lễ độ, chân thành, quan tâm, hợp ý: +1 đến +3; bình thường: 0; vô lễ, xúc phạm, đe dọa, nhắc điều nhân vật ghét: âm)}.',
  ].filter((s) => s !== '').join('\n');
}

/** Lịch sử gần đây dưới dạng tin nhắn chat cho Ollama. */
export function lichSuNv(run: RunState, id: string): { role: 'user' | 'assistant'; content: string }[] {
  return (run.troChuyen?.[id] ?? []).map((c) => (c.ai === 'ta'
    ? { role: 'user' as const, content: c.loi }
    : { role: 'assistant' as const, content: JSON.stringify({ cu_chi: c.cu ?? '', loi: c.loi, hao_cam: 0 }) }));
}

/** Lệnh gõ "trò chuyện với Tiểu Vũ: …", "nói chuyện với Đường Tam", "hỏi Đại Sư …": người được gọi và lời muốn nói (nếu có).
 *  Không phải lệnh trò chuyện thì undefined; tên không khớp ai đã quen thì id rỗng. */
export function lenhTroChuyen(run: RunState, cau: string): { id: string; ten: string; loi: string } | undefined {
  // Nhận cả câu gõ không dấu: tìm động từ trên bản bỏ dấu, rồi cắt cùng số chữ trên câu gốc (bỏ dấu không đổi số chữ).
  const bo = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[đĐ]/g, 'd').toLowerCase().trim();
  const chu = cau.trim().split(/\s+/), m = /^((?:tro chuyen|noi chuyen|tan gau|chuyen tro|hoi chuyen|noi)(?: voi)?) (.+)$/.exec(bo(chu.join(' ')));
  if (!m) return undefined;
  const sau = chu.slice(m[1].split(' ').length).join(' '), cat = sau.search(/[:,–]| - /);
  const ten = (cat < 0 ? sau : sau.slice(0, cat)).trim(), loi = cat < 0 ? '' : sau.slice(cat + 1).replace(/^-\s*/, '').trim(), k = bo(ten);
  if (!ten) return undefined;
  const ds = Object.values(run.npcs).filter((n) => n.alive && n.known && bo(n.name) === k);
  const n = ds.find((x) => !troChuyenBlock(run, x.id)) ?? ds[0];
  return { id: n?.id ?? '', ten, loi };
}

/** Ghi một lượt trò chuyện và đổi hảo cảm (có trần). Trả về hảo cảm thật sự đổi. */
export function ghiTroChuyen(ctx: Ctx, id: string, ta: string, nv: { loi: string; cu?: string; haoCam: number }): number {
  const run = ctx.run, why = troChuyenBlock(run, id);
  if (why) throw new PlayerError(why);
  const cau = ta.replace(/\s+/g, ' ').trim().slice(0, DAI_NHAT), loi = nv.loi.replace(/\s+/g, ' ').trim();
  if (!cau) throw new PlayerError('Chưa nói gì.');
  if (!loi) throw new PlayerError('Không nghe được câu trả lời.');
  const n = run.npcs[id], ds = ((run.troChuyen ??= {})[id] ??= []);
  ds.push({ ai: 'ta', loi: cau, nam: run.year });
  const cu = nv.cu?.replace(/\s+/g, ' ').trim();
  ds.push({ ai: 'nv', loi, ...(cu && { cu }), nam: run.year });
  if (ds.length > GIU_CAU) ds.splice(0, ds.length - GIU_CAU);
  const d = Math.max(HC_LUOT[0], Math.min(HC_LUOT[1], Math.round(Number.isFinite(nv.haoCam) ? nv.haoCam : 0)));
  return d ? addAffinity(run, n, d, 'tro_chuyen', TRAN_NAM, 1) : 0;
}
