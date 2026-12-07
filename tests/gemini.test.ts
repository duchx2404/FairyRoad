// Gemini quá tải (503): tự thử lại rồi đổi sang model dự phòng; lỗi key thì báo ngay, không thử lại (user 2026-12-07).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { goiGemini } from '../src/core/gemini.ts';

const tra = (status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
const QUA_TAI = { error: { code: 503, message: 'This model is currently experiencing high demand.', status: 'UNAVAILABLE' } };
const OK = { candidates: [{ content: { parts: [{ text: '{"loi":"chào"}' }] } }] };

test('quá tải: thử lại model chính 3 lần rồi dùng gemini-flash-lite-latest', async () => {
  const goc = globalThis.fetch, da: string[] = [];
  globalThis.fetch = (async (url: string) => {
    da.push(String(url).split('/models/')[1].split(':')[0]);
    return da.length <= 3 ? tra(503, QUA_TAI) : tra(200, OK);
  }) as typeof fetch;
  try {
    const kq = await goiGemini({ key: 'k', model: 'gemini-flash-latest' }, 'he', [{ role: 'user', content: 'chào' }]);
    assert.deepEqual(da, ['gemini-flash-latest', 'gemini-flash-latest', 'gemini-flash-latest', 'gemini-flash-lite-latest']);
    assert.ok('text' in kq && kq.model === 'gemini-flash-lite-latest');
  } finally {
    globalThis.fetch = goc;
  }
});

test('quá tải mãi: báo tiếng Việt, đánh dấu lỗi tạm (để dùng Ollama thay); key sai thì báo ngay, gọi một lần', async () => {
  const goc = globalThis.fetch;
  let lan = 0;
  globalThis.fetch = (async () => { lan++; return tra(503, QUA_TAI); }) as typeof fetch;
  try {
    const kq = await goiGemini({ key: 'k', model: 'gemini-flash-latest' }, 'he', [{ role: 'user', content: 'chào' }]);
    assert.ok('why' in kq && kq.tam && /quá tải/.test(kq.why), JSON.stringify(kq));
    lan = 0;
    globalThis.fetch = (async () => { lan++; return tra(400, { error: { message: 'API key not valid. Please pass a valid API key.' } }); }) as typeof fetch;
    const sai = await goiGemini({ key: 'k', model: 'gemini-flash-latest' }, 'he', [{ role: 'user', content: 'chào' }]);
    assert.equal(lan, 1);
    assert.ok('why' in sai && !sai.tam && /không hợp lệ/.test(sai.why));
  } finally {
    globalThis.fetch = goc;
  }
});
