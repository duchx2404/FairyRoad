// Gọi Ollama trên máy người chơi để NPC trả lời (tro_chuyen.ts dựng hồ sơ và luật). Không có Ollama thì báo, game vẫn chơi được.
import { chonModel, goi, OLLAMA } from './lenh_ai.ts';
import type { RunState } from './state.ts';
import { heThong, lichSuNv, tenNguoiNoi } from './tro_chuyen.ts';
import type { World } from './world.ts';

/** Model 12B trên máy thường trả lời trong 5–40 giây; lần đầu còn phải nạp model. */
const CHO = 120000;

export interface TraLoiNv { loi: string; cu?: string; haoCam: number }

/** Câu trả lời của NPC, hoặc lý do không có (không thấy Ollama, quá lâu, trả lời hỏng). */
export async function hoiNv(run: RunState, world: World, id: string, cau: string): Promise<TraLoiNv | { loi?: undefined; why: string }> {
  const he = heThong(run, world, id), ten = tenNguoiNoi(run, id);
  if (!he) return { why: 'Không thấy người này.' };
  const model = await chonModel();
  if (!model) return { why: 'Chưa kết nối được Ollama trên máy này, nên NPC chưa nói được. Mở Ollama rồi thử lại (chơi từ link web thì Ollama phải đặt OLLAMA_ORIGINS cho phép trang này).' };
  const r = await goi(`${OLLAMA}/api/chat`, CHO, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model, stream: false, think: false, keep_alive: '15m',
      messages: [{ role: 'system', content: he }, ...lichSuNv(run, id), { role: 'user', content: cau }],
      format: { type: 'object', properties: { cu_chi: { type: 'string' }, loi: { type: 'string' }, hao_cam: { type: 'integer' } }, required: ['cu_chi', 'loi', 'hao_cam'] },
      options: { temperature: 0.7, top_p: 0.9, num_predict: 400, num_ctx: 8192 },
    }),
  });
  if (!r) return { why: `${ten} im lặng hồi lâu (Ollama không trả lời kịp). Thử nói lại.` };
  const text = ((await r.json().catch(() => undefined)) as { message?: { content?: string } } | undefined)?.message?.content ?? '';
  try {
    const o = JSON.parse(text.match(/\{[\s\S]*\}/)?.[0] ?? text) as { cu_chi?: unknown; loi?: unknown; hao_cam?: unknown };
    const loi = typeof o.loi === 'string' ? sach(o.loi) : '';
    if (!loi) throw new Error('rỗng');
    const cu = typeof o.cu_chi === 'string' ? sach(o.cu_chi) : '';
    return { loi, ...(cu && { cu }), haoCam: Number(o.hao_cam) || 0 };
  } catch {
    return { why: `${ten} ấp úng không thành lời (câu trả lời của Ollama hỏng). Thử nói lại.` };
  }
}

/** Bỏ chữ Hán (khoảng mã 3400–9FFF, dựng từ số để mã nguồn không chứa chữ Hán), ngoặc kép bao ngoài, dấu ** của model. */
const HAN = new RegExp(`[${String.fromCharCode(0x3400)}-${String.fromCharCode(0x9fff)}]`, 'g');
const sach = (s: string): string => s.replace(HAN, '').replace(/\*\*/g, '').replace(/^["“'\s]+|["”'\s]+$/g, '').replace(/\s+/g, ' ').trim();
