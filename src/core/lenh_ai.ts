// Hỏi Ollama trên máy người chơi khi bộ hiểu lệnh (lenh.ts) không hiểu câu gõ: nhờ viết lại thành các câu lệnh mẫu, rồi hiểu lại.
// Không có Ollama (hoặc trình duyệt bị chặn CORS) thì thôi, game gợi ý câu mẫu. Chạy từ link GitHub Pages thì Ollama phải cho phép
// nguồn ấy: đặt biến môi trường OLLAMA_ORIGINS=https://duchx2404.github.io (hoặc *) rồi khởi động lại Ollama.
import { cauHinhGemini, goiGemini } from './gemini.ts';
import type { RunState } from './state.ts';
import type { World } from './world.ts';

export const OLLAMA = 'http://localhost:11434';
/** Chờ: danh sách model; câu trả lời (model 12B trên máy thường mất 40–60 giây, lần đầu còn phải nạp model). */
const CHO_TAGS = 1500, CHO_TRA_LOI = 90000;

export async function goi(url: string, ms: number, init?: RequestInit): Promise<Response | undefined> {
  const ac = new AbortController(), t = setTimeout(() => ac.abort(), ms);
  try {
    const r = await fetch(url, { ...init, signal: ac.signal });
    return r.ok ? r : undefined;
  } catch {
    return undefined;
  } finally {
    clearTimeout(t);
  }
}
/** Model đang có; ưu tiên Qwen. */
export async function chonModel(): Promise<string | undefined> {
  const r = await goi(`${OLLAMA}/api/tags`, CHO_TAGS);
  const ds = ((await r?.json().catch(() => undefined)) as { models?: { name: string }[] } | undefined)?.models?.map((m) => m.name) ?? [];
  return ds.find((n) => /qwen/i.test(n)) ?? ds[0];
}
/** Tên nơi, người để Ollama chép đúng: nơi đã biết, người đã quen, nhân vật truyện đang lộ diện. */
export function tenGoiY(run: RunState, world: World): { noi: string[]; nguoi: string[] } {
  const noi = Object.keys(run.map).map((id) => world.place(id).name);
  const fac = (world.def.factions ?? []).filter((f) => run.map[f.seat] && !world.diet.has(f.id)).map((f) => f.name);
  const nguoi = Object.values(run.npcs).filter((n) => n.alive && !n.an && (n.known || n.truyen)).map((n) => n.name);
  return { noi: [...new Set([...fac, ...noi])].slice(0, 80), nguoi: [...new Set(nguoi)].slice(0, 80) };
}
const MAU_LENH = [
  'Đi đến <nơi>', 'Đi đến <loại nơi> gần nhất (loại nơi: thôn, trấn, thành, tông môn, rừng, núi)', 'Đi đến <nơi> tìm <người>', 'Đi đến <loại nơi> gần nhất tìm <người>',
  'Tìm <người> ở đây', 'Tìm <người>', 'Làm quen <người>', 'Luận bàn với <người>', 'Tặng quà <người>', 'Mời <người> vào chiến đội', 'Kết đạo lữ với <người>',
  'Giải độc cho <người>', 'Tu luyện <số> năm', 'Tĩnh dưỡng <số> tháng', 'Săn hồn thú', 'Săn hồn thú vừa vòng', 'Săn hồn thú <loài>',
  'Săn hồn thú <loài> cùng <người>, <người>', 'Nhờ thầy <người> giúp săn hồn thú <loài>', 'Nhờ trưởng lão dẫn đi săn <loài>', 'Dò xét quanh đây', 'Nhập học ở <nơi>',
  'Gia nhập <nơi>', 'Hấp thu hồn hoàn', 'Để hồn hoàn tan', 'Mua <số> <vật>', 'Dùng <vật>',
];
/** Viết lại câu người chơi thành các câu lệnh mẫu (mỗi dòng một việc). undefined: không có Ollama hoặc không làm được. */
export async function hoiOllama(cau: string, goiY: { noi: string[]; nguoi: string[] }): Promise<string[] | undefined> {
  const gem = cauHinhGemini();
  const model = gem ? undefined : await chonModel();
  if (!gem && !model) return undefined;
  const prompt = [
    'Bạn chuyển câu của người chơi game nhập vai thành các câu lệnh theo mẫu, mỗi dòng một lệnh, theo đúng thứ tự người chơi muốn làm.',
    `Mẫu lệnh: ${MAU_LENH.join(' | ')}.`,
    `Tên nơi dùng được (chép đúng nguyên văn): ${goiY.noi.join(', ') || 'không có'}.`,
    `Tên người dùng được (chép đúng nguyên văn): ${goiY.nguoi.join(', ') || 'không có'}.`,
    'Giữ đúng ý người chơi: nói nơi theo vị trí (thôn bên cạnh, trấn gần đây) thì viết "<loại nơi> gần nhất", không thay bằng tên nơi khác;',
    'muốn tìm người ở một nơi cụ thể thì giữ nơi ấy ("Đi đến <nơi> tìm <người>"), không viết "Tìm <người>" trơn vì lệnh ấy là đi thẳng tới chỗ người ấy đang ở.',
    'Chỉ trả các dòng lệnh, không giải thích, không đánh số. Không chuyển được thì trả đúng một chữ: KHONG.',
    `Câu của người chơi: ${cau}`,
  ].join('\n');
  let text: string | undefined;
  // Có API key Gemini (gemini.ts) thì nhờ Gemini, không thì Ollama trên máy.
  const kq = gem ? await goiGemini(gem, 'Ngươi chuyển câu người chơi thành câu lệnh game theo mẫu.', [{ role: 'user', content: prompt }], { nhiet: 0 }) : undefined;
  if (kq && 'text' in kq) text = kq.text;
  else {
    // Không có Gemini, hoặc Gemini lỗi tạm thời (quá tải, mạng): dùng Ollama trên máy nếu có.
    const m = model ?? (kq?.tam ? await chonModel() : undefined);
    if (m) {
      const r = await goi(`${OLLAMA}/api/generate`, CHO_TRA_LOI, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: m, prompt, stream: false, think: false, keep_alive: '15m', options: { temperature: 0 } }),
      });
      text = ((await r?.json().catch(() => undefined)) as { response?: string } | undefined)?.response;
    }
  }
  if (!text) return undefined;
  const dong = text.replace(/<think>[\s\S]*?<\/think>/g, '').split('\n').map((s) => s.replace(/^[\s\-*•\d.)]+/, '').trim()).filter(Boolean);
  if (!dong.length || /^KHONG$/i.test(dong[0])) return undefined;
  return dong.slice(0, 6);
}
