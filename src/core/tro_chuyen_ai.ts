// Gọi AI để NPC trả lời (tro_chuyen.ts dựng hồ sơ và luật): Gemini nếu người chơi đã dán API key (gemini.ts), không thì Ollama
// trên máy. Không có cả hai thì báo, game vẫn chơi được.
import { cauHinhGemini, goiGemini } from './gemini.ts';
import { chonModel, goi, OLLAMA } from './lenh_ai.ts';
import type { RunState } from './state.ts';
import { heThong, lichSuNv, locCuChi, tenNguoiNoi } from './tro_chuyen.ts';
import type { World } from './world.ts';

/** Model 12B trên máy thường trả lời trong 5–40 giây; lần đầu còn phải nạp model. */
const CHO = 120000;

export interface TraLoiNv { loi: string; cu?: string; haoCam: number; /** Suy nghĩ thầm (chỉ để soi lỗi, không hiện). */ nghi?: string }

/** "nghi" đứng đầu: model nghĩ xem người chơi nói gì, tin hay không rồi mới nói (user 2026-12-07 chê trả lời mù quáng). */
const LUOC_DO = { type: 'object', properties: { nghi: { type: 'string' }, cu_chi: { type: 'string' }, loi: { type: 'string' }, hao_cam: { type: 'integer' } }, required: ['nghi', 'cu_chi', 'loi', 'hao_cam'] };

/** Câu trả lời của NPC, hoặc lý do không có (không có AI, quá lâu, trả lời hỏng). Có API key Gemini thì dùng Gemini, không thì Ollama. */
export async function hoiNv(run: RunState, world: World, id: string, cau: string): Promise<TraLoiNv | { loi?: undefined; why: string }> {
  const he = heThong(run, world, id), ten = tenNguoiNoi(run, id);
  if (!he) return { why: 'Không thấy người này.' };
  // Lời mới đánh dấu rõ: model nhỏ hay lẫn ý của câu trước vào câu vừa nói.
  const moi = `LỜI NGƯỜI CHƠI VỪA NÓI (chỉ xét lời này): «${cau}»`, tin = [...lichSuNv(run, id), { role: 'user' as const, content: moi }];
  let text: string, ai: string;
  const gem = cauHinhGemini();
  if (gem) {
    const kq = await goiGemini(gem, he, tin, { schema: LUOC_DO, nhiet: 0.8 });
    if ('why' in kq) return { why: kq.why };
    text = kq.text;
    ai = 'Gemini';
  } else {
    const model = await chonModel();
    if (!model) return { why: 'Chưa có AI để NPC nói: mở Ollama trên máy (chơi từ link web thì Ollama phải đặt OLLAMA_ORIGINS cho phép trang này), hoặc dán API key Gemini ở mục Cài AI.' };
    const r = await goi(`${OLLAMA}/api/chat`, CHO, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model, stream: false, think: false, keep_alive: '15m',
        messages: [{ role: 'system', content: he }, ...tin],
        format: LUOC_DO,
        options: { temperature: 0.6, top_p: 0.9, num_predict: 900, num_ctx: 8192 },
      }),
    });
    if (!r) return { why: `${ten} im lặng hồi lâu (Ollama không trả lời kịp). Thử nói lại.` };
    text = ((await r.json().catch(() => undefined)) as { message?: { content?: string } } | undefined)?.message?.content ?? '';
    ai = 'Ollama';
  }
  try {
    const o = JSON.parse(text.match(/\{[\s\S]*\}/)?.[0] ?? text) as { nghi?: unknown; cu_chi?: unknown; loi?: unknown; hao_cam?: unknown };
    const nghi = typeof o.nghi === 'string' ? o.nghi : '';
    const loi = typeof o.loi === 'string' ? sach(o.loi) : '';
    if (!loi) throw new Error('rỗng');
    const cu = typeof o.cu_chi === 'string' ? locCuChi(run, id, sach(o.cu_chi)) : '';
    return { loi, ...(cu && { cu }), haoCam: Number(o.hao_cam) || 0, ...(nghi && { nghi }) };
  } catch {
    return { why: `${ten} ấp úng không thành lời (câu trả lời của ${ai} hỏng). Thử nói lại.` };
  }
}

/** Bỏ chữ Hán (khoảng mã 3400–9FFF, dựng từ số để mã nguồn không chứa chữ Hán), ngoặc kép bao ngoài, dấu ** của model. */
const HAN = new RegExp(`[${String.fromCharCode(0x3400)}-${String.fromCharCode(0x9fff)}]`, 'g');
const sach = (s: string): string => s.replace(HAN, '').replace(/\*\*/g, '').replace(/^["“'\s]+|["”'\s]+$/g, '').replace(/\s+/g, ' ').trim();
