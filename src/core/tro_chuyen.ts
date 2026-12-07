// Trò chuyện với NPC (user 2026-12-07, làm theo TextGame): người chơi gõ lời, Ollama trên máy đóng vai NPC trả lời theo hồ sơ thật
// trong game (tuổi, cấp, võ hồn, thế lực, quan hệ, hảo cảm, tính cách nguyên tác, điều đang giấu). Phần này chỉ dựng hồ sơ, xét điều
// kiện và ghi kết quả; lời gọi Ollama ở tro_chuyen_ai.ts (giao diện gọi, xong mới đưa vào Game.troChuyen).
// Hảo cảm qua trò chuyện có trần: mỗi lượt từ -10 tới +3, cộng dồn không quá +6 mỗi năm với một người, để không cày hảo cảm
// (đạo lữ cần 80, cảm hóa Bỉ Bỉ Đông cần 100) chỉ bằng nói chuyện.
import { addAffinity } from './npc.ts';
import { keyed } from './rng.ts';
import { PlayerError, type Ctx, type NpcState, type RunState } from './state.ts';
import { voHon, xuatThanName } from './thuc_tinh.ts';
import { chuyenDaQua, chuyenDaXem, nvOf } from './truyen.ts';
import type { World } from './world.ts';
import { suAt, TIEU_SU, TINH_CACH } from '../data/hon_su/tinh_cach.ts';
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

/** Hồn A Ngân trong bản thể Lam Ngân Hoàng (hoa_hinh.ts) chưa là NPC mà vẫn nói chuyện được bằng thần niệm (user 2026-12-07):
 *  đã tìm thấy nàng và đang đứng ở hang sau thác (coc21), đang mang bản thể theo người, hoặc tới Băng Hỏa (bicanh32) nơi ngươi
 *  gửi nàng. Hồi sinh rồi thì là NPC "a_ngan", nói như mọi người; lời đã nói giữ chung một mã. */
export const A_NGAN = 'a_ngan';
export type HonANgan = 'hang' | 'theo' | 'bh';
export function honANgan(run: RunState): HonANgan | undefined {
  const t = run.truyen;
  if (!t?.aNganGap || run.npcs[A_NGAN]) return undefined;
  if (!t.aNgan && run.place === 'coc21') return 'hang';
  if (t.aNgan === 'ta') return 'theo';
  if (t.aNgan === 'bh' && t.aNganBoi === 'ta' && run.place === 'bicanh32') return 'bh';
  return undefined;
}
const CANH_HON: Record<HonANgan, string> = {
  hang: 'Hồn nàng nương trong một khóm Lam Ngân Thảo ánh vàng nhạt mọc trong hang đá khô sau màn thác nước gần Thánh Hồn Thôn; sinh khí yếu như ngọn đèn sắp tắt.',
  theo: 'Người chơi đã nhổ khóm Lam Ngân Thảo bản thể của nàng mang theo người, để tìm chỗ cho nàng hồi phục (Băng Hỏa Lưỡng Nghi Nhãn hoặc Lam Ngân Sâm Lâm).',
  bh: 'Bản thể nàng được người chơi gửi ở mắt suối Băng Hỏa Lưỡng Nghi Nhãn để hồi phục; sinh khí đang khá dần.',
};
/** Tên người đang nói chuyện (NPC hoặc hồn A Ngân). */
export const tenNguoiNoi = (run: RunState, id: string): string => run.npcs[id]?.name ?? (id === A_NGAN ? 'A Ngân' : id);

/** Có trò chuyện được không; lý do nếu không. */
export function troChuyenBlock(run: RunState, id: string): string | undefined {
  const n = run.npcs[id];
  if (run.dead) return 'Kiếp này đã hết.';
  if (run.battle) return 'Đang giao chiến.';
  if (!n && id === A_NGAN) return honANgan(run) ? undefined : 'Không cảm nhận được hồn A Ngân ở đây.';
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

/** Những gì người chơi đã biết về người này, ngoài lời trong cuộc trò chuyện (user 2026-12-07: người chơi nói ra điều chưa ai kể
 *  thì NPC phải bất ngờ hỏi sao biết). */
function biet(run: RunState, n: NpcState, hon?: HonANgan): string[] {
  if (hon) return ['Lúc người chơi tìm thấy khóm cỏ sau màn thác, A Ngân đã dùng thần niệm nói đúng câu: «Ta là A Ngân, Lam Ngân Hoàng. Ta đang chờ chồng con ta… Nếu có ngày gặp họ, nói giúp rằng ta vẫn còn đây.» Ngoài ra nàng chưa kể gì (chưa nói tên chồng, tên con, chuyện cũ).'];
  const k = n.known, out: string[] = [];
  if (k?.via === 'gap') out.push(`Đã gặp, làm quen với ${n.name} từ năm ${Math.floor(k.year)}: biết tên ${n.name}${n.giau ? ` (cái tên, bề ngoài người ngoài thấy: ${n.giau})` : ''}, thấy bề ngoài, cảnh giới hiện ra bên ngoài.`);
  else if (k) out.push(`Chỉ nghe tin đồn về ${n.name}, chưa gặp tận mặt trước lần này.`);
  const d = nvOf(n), xem = d && run.truyen ? chuyenDaXem(run, d.id) : [];
  if (xem.length) out.push(`Người chơi tận mắt chứng kiến các chuyện có ${n.name}: ${xem.join(' ')}`);
  return out;
}

/** Hồ sơ NPC và người chơi + luật đóng vai: system prompt cho Ollama. */
export function heThongNv(run: RunState, world: World, n: NpcState, hon?: HonANgan): string {
  const p = run.player, hs = isHonSu(), d = nvOf(n), tc = TINH_CACH[d?.id ?? n.id];
  const fac = n.faction ? world.factions.get(n.faction)?.name : undefined;
  const vh = hs && n.vh ? voHon(n.vh)?.ten : undefined;
  const tinh = tc?.tinh ?? (d ? 'Giữ đúng tính cách của nhân vật này trong nguyên tác Đấu La Đại Lục nếu biết; không chắc thì cư xử hợp thân phận.' : keyed(run.seed, 'tinh_cach', n.id).pick(TINH_THUONG)!);
  const xt = p.origin.startsWith('hs:') ? xuatThanName(p.origin.slice(3), p.hs?.toc) : ORIGINS[p.origin]?.name;
  const vhTa = p.hs && !p.hs.chuaThuc ? voHon(p.hs.vh)?.ten : undefined;
  const hc = Math.round(n.affinity), qh = quanHe(n);
  // Đời mình theo nguyên tác (tới năm hiện tại) và chuyện trong game đã xảy ra có mình dự.
  const ma = d?.id ?? n.id, su = (TIEU_SU[ma] ?? []).map((x) => suAt(x, run.year)).filter((x): x is string => !!x);
  const da = chuyenDaQua(run, ma);
  return [
    `Ngươi đóng vai ${n.name} trong một game nhập vai ${hs ? 'thế giới Đấu La Đại Lục (hồn sư, võ hồn, hồn hoàn)' : 'tu tiên'}. Chỉ nói và làm như ${n.name}; không bao giờ nhận mình là AI, không bình luận ngoài vai.`,
    '',
    `HỒ SƠ ${n.name.toUpperCase()}:`,
    hon
      ? `- Hồn của Lam Ngân Hoàng mười vạn năm, không có thân thể, không cử động được; chỉ nói bằng thần niệm vang lên trong đầu người nghe, mỗi lần nói là hao sức. ${CANH_HON[hon]}`
      : `- ${n.gender === 'nu' ? 'Nữ' : 'Nam'}, ${tuoi(run, n.born)} tuổi; ${hs ? `hồn lực ${realmName(n.realm, n.stage)}` : `cảnh giới ${realmName(n.realm, n.stage)}`}${vh ? `; võ hồn ${vh}` : ''}${fac ? `; thuộc ${fac}` : ''}.`,
    // Chỗ đang đứng không phải quê (user 2026-12-07: Tiểu Vũ đang ở Nặc Đinh thì nhận là người bản địa, mời về nhà).
    hon ? '' : `- Lúc này đang đứng ở ${world.place(n.place).name} (chỉ là chỗ đang có mặt, không phải quê nhà). Nhà cửa, quê quán, người thân chỉ có những gì ĐỜI MÌNH ghi; ĐỜI MÌNH không ghi thì không bịa ra.`,
    d || tc ? `- Là nhân vật trong truyện Đấu La Đại Lục.` : '',
    `- Tính cách: ${tinh}`,
    tc?.noi ? `- Cách nói: ${tc.noi}` : '',
    `- Năm hiện tại: ${Math.floor(run.year)} (lịch game; Đường Tam sinh năm 994).`,
    su.length ? `- ĐỜI MÌNH (${n.name} biết rõ, trả lời đúng theo đây khi được hỏi, không bịa khác): ${su.join(' ')}` : '',
    da.length ? `- CHUYỆN ĐÃ QUA CÓ ${n.name.toUpperCase()} DỰ: ${da.join(' ')}` : '',
    n.giau ? `- Người ngoài đang thấy ${n.name} là: ${n.giau}. Phải giữ đúng vỏ bọc này.` : '',
    tc?.kin ? '- "cu_chi" chỉ tả những gì người ngoài nhìn thấy được; không tả dấu vết của điều đang giấu (tai thỏ, khí tức hồn thú, võ hồn thứ hai…), lời nói cũng không dùng chữ lộ ra điều ấy (như "thế giới loài người" với hồn thú hóa hình).' : '',
    tc?.kin ? `- ĐIỀU GIỮ KÍN (biết nhưng không nói ra với người ngoài, kể cả khi bị hỏi thẳng; chỉ chối, lảng đi, hoặc nói tránh như hướng dẫn): ${tc.kin}. Những phần khác của đời mình thì kể được.` : '',
    '',
    'NGƯỜI ĐANG NÓI CHUYỆN VỚI NGƯƠI (người chơi):',
    `- ${p.name}, ${p.gender === 'nu' ? 'nữ' : 'nam'}, ${tuoi(run, p.born)} tuổi; ${hs ? (p.hs?.chuaThuc ? 'chưa thức tỉnh võ hồn' : `hồn lực ${realmName(p.realm, p.stage)}${vhTa ? `, võ hồn ${vhTa}` : ''}`) : `cảnh giới ${realmName(p.realm, p.stage)}`}${xt ? `; xuất thân: ${xt.toLowerCase()}` : ''}.`,
    hon
      ? `- Người này đã tìm thấy nàng sau màn thác${hon === 'hang' ? '' : ' và đang giúp nàng hồi phục'}; nàng cảm kích, dịu dàng với họ.`
      : `- Hảo cảm của ${n.name} với người này: ${hc} trên thang -100..100 (${bacHaoCam(hc, n.gender, p.gender)}).${qh.length ? ` ${n.name} ${qh.join(', ')}.` : ''}`,
    '',
    `NGƯỜI CHƠI ĐÃ BIẾT GÌ VỀ ${n.name.toUpperCase()} (ngoài phần này và những gì ${n.name} đã nói trong cuộc trò chuyện, họ không biết gì thêm):`,
    ...biet(run, n, hon).map((s) => `- ${s}`),
    `- Người chơi nói ra điều mà theo phần trên họ không thể biết (tên người thân, thân phận thật, bí mật, chuyện riêng chưa từng kể) thì ${n.name} bất ngờ, cảnh giác, hỏi lại họ biết từ đâu, chưa xác nhận ngay. Điều chính mình đã nói rồi mà họ hỏi lại thì nhắc là mình đã nói.`,
    hon ? '- "cu_chi" thì tả khóm Lam Ngân Thảo (ánh vàng lam chập chờn, lá khẽ rung) thay cho nét mặt.' : '',
    '',
    'CÁCH NÓI CHUYỆN (quan trọng nhất):',
    `- ${n.name} là một con người thật, có ký ức, cảm xúc, chính kiến và tự trọng; không phải người hầu chiều ý. Nghe kỹ TỪNG Ý người chơi vừa nói và đáp thẳng vào đúng ý ấy.`,
    '- Không đồng ý thì nói rõ là không, phản bác bằng lý lẽ và chuyện mình đã trải qua. Bị nói xấu người mình thương, bị chạm nỗi đau thì có thể phật ý, buồn, im lặng một lúc, hỏi vặn lại, hoặc thừa nhận một phần nếu điều người kia nói có lý. Đồng ý thì nói vì sao.',
    '- Không trả lời chung chung, không lặp lại ý câu trước, không tự mâu thuẫn (không nói "ngươi nói đúng" rồi lại nói ngược). Không nói những câu sáo rỗng về tình yêu, thiên nhiên khi không ai hỏi.',
    '- Mọi chi tiết về đời mình phải khớp ĐỜI MÌNH ở trên; không bịa thêm sự kiện.',
    '- Điều ĐỜI MÌNH không nói tới (vì sao người khác làm vậy, người chơi kể một chuyện mình chưa biết…): suy xét như một người bình thường ở hoàn cảnh ấy. Lời người chơi có hợp lý không, họ lấy đâu ra mà biết, nói vậy để làm gì, có hợp với những gì mình từng thấy về người kia không; rồi quyết tin, không tin hay còn ngờ. Được nói "ta không biết", "ta chưa từng nghĩ tới", "có lẽ ngươi đúng", "ta không tin". Đoán lý do thì nói rõ là mình đoán.',
    '',
    'LUẬT:',
    `- Thái độ đúng mức hảo cảm: thù địch thì lạnh, gay gắt, có thể đuổi đi; trung lập thì xã giao, dè dặt; thiện cảm, thân thiết thì cởi mở, quan tâm. Hảo cảm không nhảy vọt vì một câu nói.`,
    '- Xưng hô kiểu truyện kiếm hiệp, tiên hiệp, hợp tuổi và vai vế: ta – ngươi, huynh – đệ, tỷ – muội, ca, tiền bối – vãn bối, lão phu, bản tọa, sư phụ – đồ nhi… Tuyệt đối không dùng "mình", "tớ", "cậu", "bạn", "tôi", "anh", "em".',
    '- Dài ngắn như nói chuyện thật: thường 1 đến 4 câu; khi tranh luận, giải thích hay kể chuyện đời mình thì tới 6 câu. Chỉ viết tiếng Việt chữ Quốc ngữ, tên riêng âm Hán Việt; không chữ Hán, không bính âm.',
    '- Chỉ nói điều nhân vật này có thể biết ở thời điểm hiện tại; không đoán trước chuyện tương lai trong truyện.',
    '- Câu trả lời cũ trong cuộc trò chuyện mà trái với ĐỜI MÌNH thì lần này nói lại cho đúng (có thể bảo lúc trước nói chưa rõ).',
    '- Không hứa tặng đồ, tiền, sách, hồn cốt, không nhận dạy hay dẫn đi săn ngay trong lời nói, không tự đi theo người chơi: những việc ấy chỉ xảy ra qua hành động trong game. Có thể nói là sẽ cân nhắc.',
    '',
    'TRẢ VỀ JSON, viết theo đúng thứ tự: {"nghi": suy nghĩ thầm của nhân vật, không ai nghe, 3 đến 5 câu: người chơi vừa nói những ý gì (kể từng ý, chú ý câu "Nếu X thì đã Y" là người nói cho rằng X không đúng), mỗi ý ĐỜI MÌNH có nói tới không, nếu không thì suy xét như người thường mà quyết tin, không tin hay còn ngờ, mình thấy thế nào, "cu_chi": lời kể ngắn ngôi thứ ba về nét mặt hay cử chỉ của nhân vật (có thể rỗng), "loi": câu nói của nhân vật, đáp vào các ý theo đúng điều đã nghĩ (không tin thì cãi lại, tin thì nhận, còn ngờ thì nói ngờ; điều ĐỜI MÌNH không nói thì chỉ được đoán ("có lẽ", "ta đoán", "ta không biết"), không khẳng định như chuyện có thật; chỉ mở đầu bằng "ngươi nói đúng" khi tin mọi ý), "hao_cam": số nguyên từ -10 đến 3 là hảo cảm thay đổi sau câu của người chơi (lễ độ, chân thành, quan tâm, hợp ý: +1 đến +3; bình thường: 0; vô lễ, xúc phạm, đe dọa, nhắc điều nhân vật ghét: âm)}.',
  ].filter((s) => s !== '').join('\n');
}

/** Bỏ các vế lời kể cử chỉ có chữ làm lộ điều người ấy đang giấu (TinhCach.lo). */
export function locCuChi(run: RunState, id: string, cu: string): string {
  const n = run.npcs[id], ma = (n && nvOf(n)?.id) ?? id, lo = TINH_CACH[ma]?.lo;
  if (!lo?.length || !cu) return cu;
  const ve = cu.split(/(?<=[,.;])\s+/).filter((s) => !lo.some((w) => s.toLowerCase().includes(w)));
  return ve.join(' ').replace(/[,;]\s*$/, '.').trim();
}

/** System prompt cho người mang mã này: NPC, hoặc hồn A Ngân chưa hồi sinh. */
export function heThong(run: RunState, world: World, id: string): string | undefined {
  const n = run.npcs[id];
  if (n) return heThongNv(run, world, n);
  const hon = id === A_NGAN ? honANgan(run) : undefined;
  if (!hon) return undefined;
  const gia: NpcState = { id, name: 'A Ngân', gender: 'nu', born: run.year - 30, talent: 1, realm: 0, stage: 0, home: run.place, place: run.place, alive: true, affinity: 60, nextAt: 0, ticks: 0, since: 0, caps: {} };
  return heThongNv(run, world, gia, hon);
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
  if (!n && ['a ngan', 'lam ngan hoang'].includes(k) && honANgan(run)) return { id: A_NGAN, ten, loi };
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
  // Hồn A Ngân chưa là NPC: chưa có hảo cảm để đổi (hồi sinh nhờ người chơi thì hảo cảm 90, hoa_hinh.ts).
  return d && n ? addAffinity(run, n, d, 'tro_chuyen', TRAN_NAM, 1) : 0;
}
