import type { EventDef } from '../../core/events.ts';
import { DONG, NUI } from './hoang.ts';
import { HANG, MACH, NUOC } from './hiem.ts';
import { DUONG, QUEN, THAN } from './nguoi.ts';
import { THON } from './thon.ts';
import { CHO, THANH } from './thanh.ts';
import { QUAN, TONG } from './tong.ts';

export const EVENTS: readonly EventDef[] = [THON, THANH, CHO, TONG, QUAN, NUI, DONG, MACH, HANG, NUOC, DUONG, QUEN, THAN].flat();
