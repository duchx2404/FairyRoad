// Xuất bảng võ hồn, hồn thú của thế giới hồn sư ra chỗ để user duyệt:
//   docs/VO_HON_HON_THU.md và phần dữ liệu trong docs/trang_xem_dau_la.html (trang xem đăng lên Claude).
// Chạy: node --experimental-strip-types tools/xuat_bang_hon_su.ts
import { readFileSync, writeFileSync } from 'node:fs';
import { HON_THU, HON_THU_CO_TEN } from '../src/data/hon_su/hon_thu.ts';
import { TEN_HUONG, TEN_NHOM, TEN_NHOM_THU, TEN_PHAM, TEN_VUNG, TIEN_THIEN, type VoHonDef } from '../src/data/hon_su/kieu.ts';
import { TIEN_THAO } from '../src/data/hon_su/tien_thao.ts';
import { VO_HON_DU } from '../src/data/hon_su/tong_hop.ts';
import type { Effect, EventDef } from '../src/core/events.ts';
import { HS_EVENTS } from '../src/data/events_hon_su/index.ts';
import { LO1 } from '../src/data/events_hon_su/lo1.ts';
import { LO2A } from '../src/data/events_hon_su/lo2a.ts';
import { LO2B } from '../src/data/events_hon_su/lo2b.ts';
import { LO3 } from '../src/data/events_hon_su/lo3.ts';
import { LO4 } from '../src/data/events_hon_su/lo4.ts';
import { LO5 } from '../src/data/events_hon_su/lo5.ts';
import { LO6 } from '../src/data/events_hon_su/lo6.ts';

const NGUON_VH: Record<VoHonDef['nguon'], string> = { mod: 'mod', nhan_vat: 'nhân vật', hon_thu: 'hồn thú', moi: 'mới' };
const phamTen = (v: VoHonDef) => (v.tt20 ? 'Đỉnh cấp · Cấp thần' : TEN_PHAM[v.pham]);
const nam = (n: number) => (n >= 10000 ? `${(n / 10000).toLocaleString('vi-VN')} vạn` : n.toLocaleString('vi-VN'));

// ---- sự kiện: đổi sang chữ để duyệt ----
const KIND: Record<string, string> = { kinh: 'kinh đô', thanh: 'thành', tran: 'trấn', thon: 'thôn', cho: 'chợ', tong: 'tông môn', quan: 'cửa ải', rung: 'rừng', nui: 'núi', coc: 'cốc', dong: 'động', dam: 'đầm', samac: 'sa mạc, tuyết', dao: 'đảo, biển', khoang: 'mỏ', ditich: 'di tích', bicanh: 'bí cảnh', hang: 'hang' };
const CANH = ['Phàm Nhân', 'Hồn Sĩ', 'Hồn Sư', 'Đại Hồn Sư', 'Hồn Tôn', 'Hồn Tông', 'Hồn Vương', 'Hồn Đế', 'Hồn Thánh', 'Hồn Đấu La', 'Phong Hào', 'Thần'];
const STAT: Record<string, string> = { can: 'căn cốt', ngo: 'ngộ tính', than: 'tinh thần lực', khi: 'khí vận', luc: 'lực' };
const sgn = (n: number) => (n > 0 ? `+${n}` : `${n}`);
const titleOf = (id: string) => HS_EVENTS.find((e) => e.id === id)?.title ?? id;
function effText(e: Effect): string | undefined {
  switch (e.do) {
    case 'say': case 'log': return undefined;
    case 'pay': return `kim hồn tệ ${sgn(e.add)}`;
    case 'injury': return `thương thế ${sgn(e.add)}`;
    case 'exp': return `hồn lực ${sgn(Math.round(e.add * 100))}% một cấp`;
    case 'life': return `thọ ${sgn(e.add)}%`;
    case 'time': return `mất ${String(e.years).replace('.', ',')} năm`;
    case 'affinity': return `hảo cảm ${e.who === 2 ? 'người thứ hai ' : ''}${sgn(e.add)}`;
    case 'stat': return `${STAT[e.id]} ${sgn(e.add)}`;
    case 'reveal': return `nghe thêm ${e.n} nơi`;
    case 'flag': return `cờ ${e.id}`;
    case 'later': return `về sau (${e.years.join('–')} năm): ${titleOf(e.id)}`;
    case 'die': return `chết: ${e.cause}`;
    default: return e.do;
  }
}
const say = (l?: Effect[]) => l?.filter((e) => e.do === 'say').map((e) => (e as { text: string }).text).join(' ') ?? '';
const tags = (l?: Effect[]) => (l ?? []).map(effText).filter(Boolean).join(', ');
function condText(e: EventDef): string {
  const w = e.when ?? {}, out: string[] = [];
  out.push(e.on === 'duong' ? 'giữa đường' : e.on === 'tu' ? 'lúc bế quan' : e.chain ? 'chuyện về sau' : 'dò xét');
  if (w.kind) out.push(w.kind.map((k) => KIND[k] ?? k).join(', '));
  if (w.realm) out.push(`${CANH[w.realm[0]]} tới ${CANH[Math.min(w.realm[1], 11)]}`);
  if (w.age) out.push(`tuổi ${w.age[0]}–${w.age[1]}`);
  if (w.danger) out.push(`hiểm ${w.danger[0]}–${w.danger[1]}`);
  if (w.fac) out.push(w.fac === 'tong' ? 'có tông môn' : 'có gia tộc');
  if (w.flag) out.push(`cần cờ ${w.flag}`);
  if (w.notFlag) out.push(`chưa có cờ ${w.notFlag}`);
  if (e.who) out.push(e.who.quen ? 'người quen' : 'người ở đây');
  if (e.life) out.push(`khi người quen ${e.life.map((l) => ({ qua_doi: 'qua đời', dot_pha: 'lên cảnh giới', that_bai: 'gặp nạn' })[l]).join(', ')}`);
  if (e.max === 1) out.push('mỗi kiếp một lần');
  return out.join(' · ');
}
const FIGHT = { thu: 'hồn thú', tu: 'người', cuop: 'cướp' };
const evView = (e: EventDef) => ({
  id: e.id, ten: e.title, mo: e.text, dk: condText(e),
  chon: e.choices.map((c) => ({
    ten: c.text,
    kiem: c.fight ? `trận ${FIGHT[c.fight]}${c.foe?.n ? ` ×${c.foe.n}` : ''}${c.foe?.spare ? ', thua không chết' : ''}, độ khó ${c.check?.diff}` : c.check ? `kiểm ${STAT[c.check.stat]} ${c.check.diff}` : '',
    gia: tags(c.effects), can: c.need?.flag ? `cần cờ ${c.need.flag}` : '',
    thanh: say(c.success), thanhHq: tags(c.success), bai: say(c.failure), baiHq: tags(c.failure), mot: say(c.partial), motHq: tags(c.partial),
  })),
});
const suKien = [['Lô 1', LO1], ['Lô 2 (phần A)', LO2A], ['Lô 2 (phần B)', LO2B], ['Lô 3', LO3], ['Lô 4', LO4], ['Thú triều', LO5], ['Nhòm ngó hồn cốt', LO6]].map(([lo, l]) => ({ lo, list: (l as EventDef[]).map(evView) }));

// ---- trang xem ----
const data = {
  suKien,
  voHon: VO_HON_DU, honThu: HON_THU, coTen: HON_THU_CO_TEN, tienThao: TIEN_THAO,
  huong: TEN_HUONG, nhom: TEN_NHOM, nhomThu: TEN_NHOM_THU, vung: TEN_VUNG, pham: TEN_PHAM, tienThien: TIEN_THIEN,
};
const page = new URL('../docs/trang_xem_dau_la.html', import.meta.url);
const html = readFileSync(page, 'utf8');
const A = '/*DU_LIEU_HON_SU*/', B = '/*HET_DU_LIEU_HON_SU*/';
const a = html.indexOf(A), b = html.indexOf(B);
if (a < 0 || b < a) throw new Error('Trang xem thiếu chỗ đổ dữ liệu');
writeFileSync(page, html.slice(0, a + A.length) + JSON.stringify(data).replaceAll('</', '<\\/') + html.slice(b), 'utf8');

// ---- file md ----
const md: string[] = [
  '# Võ hồn và hồn thú của thế giới hồn sư (CHỜ DUYỆT)', '',
  'Sinh bằng `tools/xuat_bang_hon_su.ts` từ `src/data/hon_su/`. Đừng sửa tay file này: sửa dữ liệu rồi chạy lại.', '',
  `Tổng ${VO_HON_DU.length} võ hồn, ${HON_THU.length} loài hồn thú, ${HON_THU_CO_TEN.length} hồn thú có tên.`, '',
  '## Võ hồn', '',
  '| Võ hồn | Phẩm | Loại | Hướng hợp | Tiên thiên | Nguồn | Người mang |', '|---|---|---|---|---|---|---|',
  ...[...VO_HON_DU].sort((x, y) => Number(!!y.tt20) - Number(!!x.tt20) || y.pham - x.pham || x.ten.localeCompare(y.ten, 'vi'))
    .map((v) => `| ${v.ten} | ${phamTen(v)} | ${TEN_NHOM[v.nhom]} | ${v.hop.map((h) => TEN_HUONG[h]).join(', ')} | ${v.tt20 ? '20' : v.ttCo != null ? String(v.ttCo).replace('.', ',') : TIEN_THIEN[v.pham]} | ${NGUON_VH[v.nguon]} | ${v.ai ?? ''} |`),
  '', '## Loài hồn thú', '',
  'Cột "Kiểm chứng": chắc = có nguồn; cần tra = tên Hán dịch ngược hoặc chi tiết chưa đối chiếu được với truyện. Vùng, niên hạn, hướng là đề xuất cho game.', '',
  '| Loài | Kiểm chứng | Bộ | Nhóm | Nơi theo truyện | Vùng trong game | Niên hạn | Hướng hồn hoàn | Ghi chú |', '|---|---|---|---|---|---|---|---|---|',
  ...HON_THU.map((t) => `| ${t.ten} | ${t.chac ? 'chắc' : 'cần tra'} | ${t.bo} | ${TEN_NHOM_THU[t.nhom]} | ${t.noi} | ${t.vung.map((v) => TEN_VUNG[v]).join(', ')} | ${nam(t.nam[0])} – ${nam(t.nam[1])} | ${t.huong.map((h) => TEN_HUONG[h]).join(', ')} | ${t.ghi} |`),
  '', '## Hồn thú có tên (mỗi kiếp gặp một lần)', '',
  '| Tên | Loài | Niên hạn thời Đấu La 1 | Nơi | Ghi chú |', '|---|---|---|---|---|',
  ...HON_THU_CO_TEN.map((t) => `| ${t.ten} | ${VO_HON_DU.find((v) => v.id === t.loai)?.ten ?? t.loai} | ${nam(t.nam)} | ${t.vung} | ${t.ghi} |`),
  '', '## Tiên thảo ở Băng Hỏa Lưỡng Nghi Nhãn', '',
  '| Tiên thảo | Người dùng trong truyện | Theo truyện | Đề xuất trong game | Ghi chú |', '|---|---|---|---|---|',
  ...TIEN_THAO.map((t) => `| ${t.ten} | ${t.ai} | ${t.truyen} | ${t.deXuat} | ${t.ghi ?? ''} |`),
  '',
];
writeFileSync(new URL('../docs/VO_HON_HON_THU.md', import.meta.url), md.join('\n'), 'utf8');
console.log(`võ hồn ${VO_HON_DU.length}, loài hồn thú ${HON_THU.length}, có tên ${HON_THU_CO_TEN.length}, sự kiện ${HS_EVENTS.length}`);
