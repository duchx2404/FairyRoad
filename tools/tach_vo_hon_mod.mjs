// Tách bảng VO_HON của mod Đấu La (mod/dau_la/main.js) thành src/data/hon_su/vo_hon_mod.ts.
// Chạy: node tools/tach_vo_hon_mod.mjs. Chỉ chạy lại khi bảng của mod đổi.
import { readFileSync, writeFileSync } from 'node:fs';

const src = readFileSync(new URL('../mod/dau_la/main.js', import.meta.url), 'utf8');
const a = src.indexOf('const VO_HON = [');
const b = src.indexOf('\n];', a);
if (a < 0 || b < 0) throw new Error('Không thấy bảng VO_HON trong mod');
const body = src.slice(a + 'const VO_HON = '.length, b + 3);
const list = Function(`return ${body}`)();
// Id mod giữ vì bản lưu cũ; game riêng dùng id theo tên bản thể (Tuyết Đế là danh hiệu, bản thể Băng Thiên Tuyết Nữ).
// "Vương" là danh hiệu (user chốt 2026-12-04): id bỏ đuôi _vuong như tên đã bỏ chữ Vương.
const DOI_ID = { tuyet_de: 'bang_thien_tuyet_nu' };
for (const v of list) v.id = DOI_ID[v.id] ?? v.id.replace(/_vuong$/, '');
if (list.some((v) => / Vương$/.test(v.ten))) throw new Error('Còn võ hồn mang danh hiệu Vương trong bảng của mod');
if (new Set(list.map((v) => v.id)).size !== list.length) throw new Error('Trùng id võ hồn sau khi bỏ _vuong');
const line = (v) => `  { id: '${v.id}', ten: '${v.ten}', nhom: '${v.nhom}', pham: ${v.pham}, hop: [${v.hop.map((h) => `'${h}'`).join(', ')}]${v.tt20 ? ', tt20: true' : ''} },`;
const out = `// Sinh bằng tools/tach_vo_hon_mod.mjs từ mod Đấu La (bảng VO_HON). Không sửa tay.
import type { VoHonGoc } from './kieu.ts';

export const VO_HON_MOD: VoHonGoc[] = [
${list.map(line).join('\n')}
];
`;
writeFileSync(new URL('../src/data/hon_su/vo_hon_mod.ts', import.meta.url), out, 'utf8');
console.log('võ hồn của mod:', list.length);
