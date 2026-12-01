// Tám hệ và luật khắc.
import type { El } from '../core/battle-types.ts';

export const ELS: readonly El[] = ['kim', 'moc', 'thuy', 'hoa', 'tho', 'loi', 'phong', 'bang'];
export const EL_NAME: Record<El, string> = { kim: 'Kim', moc: 'Mộc', thuy: 'Thủy', hoa: 'Hỏa', tho: 'Thổ', loi: 'Lôi', phong: 'Phong', bang: 'Băng' };
export const BEATEN: Record<El, El[]> = { kim: ['moc'], moc: ['tho'], tho: ['thuy'], thuy: ['hoa'], hoa: ['kim', 'bang'], bang: ['thuy', 'phong'], phong: ['tho', 'loi'], loi: ['moc', 'bang'] };
/** Hệ số khắc: đánh hệ mình khắc ×1,5, đánh hệ khắc mình ×0,75. */
export function elMult(a?: El, d?: El): number {
  if (!a || !d) return 1;
  return BEATEN[a].includes(d) ? 1.5 : BEATEN[d].includes(a) ? 0.75 : 1;
}
export const clash = (a: El, b: El): boolean => BEATEN[a].includes(b) || BEATEN[b].includes(a);
