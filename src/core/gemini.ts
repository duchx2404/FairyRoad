// Gemini API dùng tạm cho NPC trò chuyện và lệnh gõ (user 2026-12-07: "Tạm thời nối gemini bằng API key").
// API key KHÔNG nằm trong mã nguồn (repo công khai): người chơi dán vào ô cài đặt trong game, chỉ lưu ở localStorage của trình duyệt.
// Có key thì dùng Gemini, không có thì dùng Ollama trên máy như cũ.

const KHOA = 'fairyroad.gemini';
export const GEMINI_MAC_DINH = 'gemini-flash-latest';
const CHO = 60000;

export interface CaiGemini { key: string; model: string }

export function cauHinhGemini(): CaiGemini | undefined {
  try {
    const s = typeof localStorage === 'undefined' ? null : localStorage.getItem(KHOA);
    const o = s ? (JSON.parse(s) as Partial<CaiGemini>) : undefined;
    return o?.key ? { key: o.key, model: o.model?.trim() || GEMINI_MAC_DINH } : undefined;
  } catch {
    return undefined;
  }
}
export function luuGemini(c: CaiGemini | undefined): void {
  try {
    if (c?.key.trim()) localStorage.setItem(KHOA, JSON.stringify({ key: c.key.trim(), model: c.model.trim() || GEMINI_MAC_DINH }));
    else localStorage.removeItem(KHOA);
  } catch { /* không lưu được thì thôi */ }
}

/** Lược đồ JSON kiểu Ollama (type thường) → kiểu Gemini (type viết hoa, giữ thứ tự thuộc tính để "nghi" đứng đầu). */
type Schema = { type: string; properties?: Record<string, Schema>; items?: Schema; required?: string[]; enum?: string[] };
function doiLuocDo(s: Schema): Record<string, unknown> {
  return {
    type: s.type.toUpperCase(),
    ...(s.enum && { enum: s.enum }),
    ...(s.items && { items: doiLuocDo(s.items) }),
    ...(s.properties && {
      properties: Object.fromEntries(Object.entries(s.properties).map(([k, v]) => [k, doiLuocDo(v)])),
      propertyOrdering: Object.keys(s.properties),
    }),
    ...(s.required && { required: s.required }),
  };
}

export interface TinNhan { role: 'user' | 'assistant'; content: string }

/** Gọi Gemini: chữ trả về, hoặc lý do lỗi (đã viết sẵn cho người chơi đọc). */
export async function goiGemini(c: CaiGemini, he: string, tin: TinNhan[], o: { schema?: Schema; nhiet?: number } = {}): Promise<{ text: string } | { why: string }> {
  const ac = new AbortController(), t = setTimeout(() => ac.abort(), CHO);
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(c.model)}:generateContent`, {
      method: 'POST',
      // Key gửi qua header, không nằm trên URL (không lọt vào lịch sử, log).
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': c.key },
      signal: ac.signal,
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: he }] },
        contents: tin.map((m) => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] })),
        generationConfig: {
          temperature: o.nhiet ?? 0.8,
          ...(o.schema && { responseMimeType: 'application/json', responseSchema: doiLuocDo(o.schema) }),
        },
      }),
    });
    const d = (await r.json().catch(() => undefined)) as { candidates?: { content?: { parts?: { text?: string }[] }; finishReason?: string }[]; error?: { message?: string; status?: string } } | undefined;
    if (!r.ok) {
      const m = d?.error?.message ?? `HTTP ${r.status}`;
      if (r.status === 400 && /api key/i.test(m)) return { why: 'API key Gemini không hợp lệ. Kiểm tra lại ở ô cài đặt AI.' };
      if (r.status === 403) return { why: `Gemini từ chối (${m}). Kiểm tra API key đã bật Generative Language API chưa.` };
      if (r.status === 404) return { why: `Không có model Gemini "${c.model}". Đổi tên model ở ô cài đặt AI (mặc định ${GEMINI_MAC_DINH}).` };
      if (r.status === 429) return { why: 'Gemini báo hết hạn mức (quá nhiều lượt). Chờ một lúc rồi nói lại.' };
      return { why: `Gemini lỗi: ${m}` };
    }
    const text = d?.candidates?.[0]?.content?.parts?.map((p) => p.text ?? '').join('') ?? '';
    if (!text) return { why: `Gemini không trả lời${d?.candidates?.[0]?.finishReason ? ` (${d.candidates[0].finishReason})` : ''}. Thử nói lại.` };
    return { text };
  } catch {
    return { why: 'Không gọi được Gemini (mạng hoặc quá lâu). Thử lại.' };
  } finally {
    clearTimeout(t);
  }
}
