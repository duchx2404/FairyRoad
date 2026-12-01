// Hình sách và vật phẩm, vẽ bằng mã. Sách: bìa theo hệ, ấn bản đổi dáng bìa, dấu giữa bìa theo lối hoặc tâm pháp.
import type { PathId } from '../core/battle-types.ts';
import type { BookDef } from '../data/books.ts';
import { BOOKS } from '../data/books.ts';
import { ITEM } from '../data/items.ts';
import { EL } from './beast-art.ts';

/** Dấu của từng lối, lưới 24. */
const WAY_D: Record<PathId, string> = {
  kiem: 'M12 1.500l1.800 3v11h3.700v2h-4v3.200l1 1.800h-5l1-1.800v-3.200h-4v-2h3.700v-11z',
  the: 'M5 9c0-1.700 1.300-2.500 2.600-2.200C7.900 5 9 4.400 10.300 4.800c.6-1.200 2.300-1.500 3.200-.3 1.400-.5 2.700.3 2.800 1.800 1.600-.1 2.700 1 2.700 2.600v4.600c0 3.500-2 5.500-3 6.500v1.500H8.500V20C6.500 18.800 5 17 5 14.500zM8.500 10v2.500H10V10zm3.500-.8v3.300h1.500V9.200z',
  phu: 'M6.500 2h11v20L12 19.500 6.500 22zM11 5v2H8.500v1.600H11v2H9v1.600h2V16h2v-3.800h2v-1.600h-2v-2h2.500V7H13V5z',
  dan: 'M12 1.500c2 0 3.300 1.600 3.300 3.500 0 1.400-.6 2.200-1.200 3 3.600.9 5.900 3.700 5.900 7 0 4-3.500 7-8 7s-8-3-8-7c0-3.300 2.300-6.100 5.900-7-.6-.8-1.200-1.600-1.200-3 0-1.900 1.300-3.500 3.300-3.500zM8 14c-.4 2.500 1 4.500 3.200 5-1.300-1.200-1.900-2.800-1.700-5z',
  huyet: 'M12 2c4.500 6.500 6.500 9.800 6.500 13.300a6.500 6.500 0 0 1-13 0C5.500 11.800 7.500 8.500 12 2zm-3.200 13c0 2.300 1.500 3.800 3.600 4-1.400-.9-2.100-2.200-2.100-4z',
  quy: 'M12 2c4.600 0 7 3.500 7 8v12l-2.500-2-2.300 2-2.200-2-2.200 2-2.300-2L5 22V10c0-4.500 2.400-8 7-8zM9 8.500a1.700 1.700 0 1 0 0 3.400 1.700 1.700 0 0 0 0-3.400zm6 0a1.700 1.700 0 1 0 0 3.400 1.700 1.700 0 0 0 0-3.400z',
  doc: 'M9 2h6v2h-1v5l5 9.500c.8 1.600-.3 3.500-2 3.500H7c-1.700 0-2.800-1.900-2-3.500L10 9V4H9zm1.300 11L8 17.500h8L13.700 13zm2.200-3.500a1 1 0 1 0 0 2 1 1 0 0 0 0-2z',
  anh: 'M15.500 2.500A10 10 0 1 0 21.500 16 9 9 0 0 1 15.500 2.500zM19 3l.8 2.200L22 6l-2.200.8L19 9l-.8-2.200L16 6l2.200-.8z',
};
/** Tâm pháp: người ngồi trong vòng khí. */
const TAM_D = 'M12 1.500a10.500 10.500 0 1 1 0 21 10.500 10.500 0 0 1 0-21zm0 2a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17zm0 2.300a2.300 2.300 0 1 1 0 4.600 2.300 2.300 0 0 1 0-4.600zM8.500 12c1.800-1.200 5.200-1.200 7 0l1.300 3.500c1.500.8.700 2.500-.8 2.500H8c-1.500 0-2.300-1.700-.8-2.500z';
const wayD = (b: BookDef): string => (b.kind === 'chieu' && b.school !== 'chung' ? WAY_D[b.school] : TAM_D);
export const waySvg = (p: PathId, px = 18): string => `<svg class="el" width="${px}" height="${px}" viewBox="0 0 24 24" aria-hidden="true"><path d="${WAY_D[p]}" fill="currentColor" fill-rule="evenodd"/></svg>`;

/** Bìa sách. Chép tay: xấp giấy buộc dây. Toàn bản: sách khâu gáy. Chân bản: sách bìa gấm viền vàng có ấn. */
export function bookSvg(b: BookDef, px = 40): string {
  const el = b.el ? EL[b.el] : undefined, deep = el?.deep ?? '#4d4233', mid = el?.color ?? '#8a7a5e';
  const mark = (fill: string, x: number, y: number, s: number) => `<path transform="translate(${x} ${y}) scale(${s})" d="${wayD(b)}" fill="${fill}" fill-rule="evenodd"/>`;
  const body = b.edition === 1
    ? `<path d="M7 5l22-1.500 3 3L34 39 11 41 6 38z" fill="#cdb682"/><path d="M6 4l21-1 5 5 1 30-26 1z" fill="#f3e6c2" stroke="#7d6338" stroke-width="1.200"/><path d="M27 3l.3 5.200L32 8z" fill="#d9c493" stroke="#7d6338" stroke-width=".8"/>
      <path d="M11 33h17M11 36h11" stroke="#a8916a" stroke-width="1.200"/><path d="M6.300 12l26 .5M6.600 28l25.500-.500" stroke="${mid}" stroke-width="1.600"/>${mark(deep, 11.500, 12, 0.66)}`
    : b.edition === 2
      ? `<path d="M9 5h24v36H9z" fill="#e9d9ad" stroke="#7d6338"/><path d="M6 3h24l1 36H6z" fill="${mid}" stroke="${deep}" stroke-width="1.400"/><path d="M10.500 3v36" stroke="${deep}" stroke-width="1.400"/><path d="M6 8.500h4.500M6 16h4.500M6 24h4.500M6 32h4.500" stroke="#f7ecce" stroke-width="1.400"/>
      <path d="M13.500 8h14v23h-14z" fill="#f6ebcd" stroke="${deep}" stroke-width=".8"/>${mark(deep, 14.300, 13, 0.52)}`
      : `<path d="M9 5h24v36H9z" fill="#e6c878" stroke="#7a5410"/><path d="M6 3h25v36H6z" fill="${deep}" stroke="#d9b14a" stroke-width="1.800"/><path d="M9.500 6.500h18v29h-18z" fill="none" stroke="#d9b14a" stroke-width=".9"/><path d="M9.500 10.500l4-4M27.500 10.500l-4-4M9.500 31.500l4 4M27.500 31.500l-4 4" stroke="#d9b14a" stroke-width=".9"/>
      ${mark('#f3d98c', 10.500, 12, 0.66)}<path d="M24 31h5v5h-5z" fill="#b3201a"/><path d="M25.300 32.500h2.400M25.300 34.500h2.400" stroke="#fbeecb" stroke-width=".8"/>`;
  return `<svg class="hs" width="${px * 0.9}" height="${px}" viewBox="2 0 36 43" aria-hidden="true">${body}</svg>`;
}

/** Hình vật, lưới 16. */
const ITEM_D: Record<string, string> = {
  hoi: 'M6 1h4v2l1.500 1.500V14a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1V4.500L6 3zm1.200 5.500v2H5.500v1.600h1.700v2h1.600v-2h1.700V8.500H8.800v-2z',
  bua: 'M4 1h8v14l-4-2-4 2zm2 3v1.500h4V4zm1.200 2.800V8H6v1.400h1.200V11h1.600V9.400H10V8H8.800V6.800z',
  tinh: 'M8 2c1.500 1.700 2.200 3.300 2.200 5 .9-1 2-1.600 3.300-1.800-.1 2-.7 3.500-1.800 4.600 1 0 2 .2 2.800.7C13 12.500 10.700 13.500 8 13.500S3 12.500 1.500 10.500c.8-.5 1.800-.7 2.800-.7C3.200 8.700 2.600 7.200 2.500 5.200c1.300.2 2.400.8 3.300 1.800C5.800 5.300 6.500 3.700 8 2z',
  thao: 'M8.700 15H7.300V9C4 9 2 7 2 3.500 5 3.500 7 5 7.600 7 8 3.500 10 1.500 14 1.500c0 4-2 6.500-5.300 6.700z',
  khoang: 'M8 1l3 4-1 9.500H6L5 5zM2 7.500L4.200 6l.9 8.500H3zM14 7.500L11.800 6l-.9 8.500H13z',
  tu: 'M8 1a7 7 0 1 1 0 14A7 7 0 0 1 8 1zm0 2.200A4.800 4.800 0 0 0 3.200 8c0 1 .3 1.900.8 2.700C5.300 12 9.500 11.600 11 8.900c.8-1.500-.1-3.300-1.900-3.500-1.500-.1-2.700 1.100-2.500 2.400.1.900 1 1.500 1.900 1.200.6-.2.8-.8.6-1.300.6.6.4 1.700-.5 2.100C7 10.500 5.300 9.300 5.200 7.600 5.100 5.800 6.400 4.300 8.200 4.200c.8 0 1.500.2 2.100.5C9.600 3.800 8.900 3.200 8 3.200z',
  pha: 'M8 1l4.500 5H10v4.500H6V6H3.500zM1.500 12h13v1.200h-13zM3 14h10v1.200H3z',
  tho: 'M8 4C9 2 10.800 1.200 12.600 1.300c-.4 1.600-1.300 2.500-2.700 2.900 2.700.3 4.600 2.800 4.100 5.600-.6 3.200-3.500 5.200-6 5.200s-5.400-2-6-5.200C1.500 6.800 3.600 4.200 8 4zm0 2c-1.300 1.900-1.300 4.200-.4 6.600-.1-2.400.1-4.500 1.400-6.500z',
};
/** Nét hình một vật, cho màn trận. */
export const itemPath = (id: string): string => ITEM_D[id.split('.')[0]] ?? ITEM_D.hoi;
const GRADE = ['', '#7b6746', '#2c6b52', '#4b3a8f', '#a3700f'];
/** Hình một vật bất kỳ: sách ra bìa sách, còn lại ra ấn tròn viền theo phẩm. */
export function itemSvg(id: string, px = 40): string {
  const b = BOOKS[id];
  if (b) return bookSvg(b, px);
  const it = ITEM.get(id), c = GRADE[it?.grade ?? 1] ?? GRADE[1];
  return `<svg class="hs" width="${px * 0.9}" height="${px * 0.9}" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14.500" fill="#fbf4df" stroke="${c}" stroke-width="2"/><circle cx="16" cy="16" r="12" fill="none" stroke="${c}" stroke-width=".7" stroke-dasharray="${it && it.grade && it.grade > 2 ? '2 1.500' : 'none'}"/><path transform="translate(7.500 7.500) scale(1.060)" d="${itemPath(id)}" fill="${c}" fill-rule="evenodd"/></svg>`;
}
