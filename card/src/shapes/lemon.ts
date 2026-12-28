import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const SLICE: XY = [0.71, 0.28];
const TILT = (28 * Math.PI) / 180;
/** The whole fruit behind the slice, with a nub at each end. It starts where the slice covers it. */
const whole = Array.from({ length: 91 }, (_, i): XY => {
  const angle = ((i * 4 - 60) * Math.PI) / 180;
  const nub = 0.085 * Math.abs(Math.cos(angle)) ** 40;
  const x = (0.34 + nub) * Math.cos(angle);
  const y = 0.26 * Math.sin(angle);
  return [0.44 + x * Math.cos(TILT) - y * Math.sin(TILT), 0.62 + x * Math.sin(TILT) + y * Math.cos(TILT)];
}).filter(([x, y]) => Math.hypot(x - SLICE[0], y - SLICE[1]) > 0.29);
const segments = Array.from({ length: 8 }, (_, i): Piece => ({ line: [around(SLICE, 0.03, i * 45 + 22), around(SLICE, 0.18, i * 45 + 22)], width: 0.024 }));

export const lemon: Shape = {
  id: 'lemon',
  label: 'Lemon',
  family: 'home',
  keywords: ['lemon', 'lemons', 'lemonade', 'lime', 'limes', 'citrus'],
  outline: [
    { line: whole, width: 0.045 },
    { arc: [...SLICE, 0.25, 0, 360], width: 0.042, part: 'slice' },
    { arc: [...SLICE, 0.185, 0, 360], width: 0.022, part: 'slice' },
    ...segments.map((piece): Piece => ({ ...piece, part: 'slice' })),
  ],
  motion: { kind: 'hands', pivot: SLICE, turns: { slice: 9 } },
};
