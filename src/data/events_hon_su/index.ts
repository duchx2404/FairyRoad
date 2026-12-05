// Sự kiện của thế giới hồn sư (sự kiện tu tiên ở src/data/events/ không dùng ở đây).
// Lô 1, lô 2: user duyệt tiền đề trước; lô 3, lô 4: user duyệt cả bộ sau khi viết (2026-12-05).
import type { EventDef } from '../../core/events.ts';
import { LO1 } from './lo1.ts';
import { LO2A } from './lo2a.ts';
import { LO2B } from './lo2b.ts';
import { LO3 } from './lo3.ts';
import { LO4 } from './lo4.ts';
import { LO5 } from './lo5.ts';
import { LO6 } from './lo6.ts';

export const HS_EVENTS: readonly EventDef[] = [LO1, LO2A, LO2B, LO3, LO4, LO5, LO6].flat();
