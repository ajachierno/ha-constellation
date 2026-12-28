import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const SUN: XY = [0.18, 0.83];
/** A place on the panel, which leans back: across from 0 to 1, then up from 0 to 1. */
const on = (across: number, up: number): XY => [0.05 + across * 0.68 + up * 0.22, 0.2 + up * 0.44];
const rays = Array.from({ length: 8 }, (_, i): Piece => ({
  line: [around(SUN, 0.115, i * 45), around(SUN, 0.16, i * 45)],
  width: 0.024,
  part: 'sun',
}));

export const solarPanel: Shape = {
  id: 'solar-panel',
  label: 'Solar panel',
  family: 'home',
  keywords: ['solar', 'solar panel', 'solar panels', 'solar power', 'solar production', 'solar energy', 'inverter'],
  outline: [
    { line: [on(0, 0), on(1, 0), on(1, 1), on(0, 1), on(0, 0)], width: 0.042 },
    ...[0.25, 0.5, 0.75].map((across): Piece => ({ line: [on(across, 0), on(across, 1)], width: 0.022 })),
    ...[1 / 3, 2 / 3].map((up): Piece => ({ line: [on(0, up), on(1, up)], width: 0.022 })),
    { line: [[0.42, 0.2], [0.42, 0.05]], width: 0.045 },
    { line: [[0.26, 0.05], [0.58, 0.05]], width: 0.04 },
    { arc: [...SUN, 0.075, 0, 360], width: 0.035, part: 'sun' },
    ...rays,
  ],
  motion: { kind: 'pulse', part: 'sun', centre: SUN, seconds: 2.2, amount: 0.12 },
};
