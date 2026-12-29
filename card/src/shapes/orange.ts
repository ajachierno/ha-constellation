import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const CUT: XY = [0.64, 0.36];
/** The whole fruit, left open where the cut half lies over it. */
const whole = Array.from({ length: 121 }, (_, i) => around([0.38, 0.52], 0.33, i * 3 - 28)).filter(
  ([x, y]) => y > CUT[1] + 0.035 || Math.hypot(x - CUT[0], y - CUT[1]) > 0.35,
);
const segments = [216, 252, 288, 324].map((angle): Piece => ({ line: [around(CUT, 0.03, angle), around(CUT, 0.23, angle)], width: 0.024 }));

export const orange: Shape = {
  id: 'orange',
  label: 'Orange',
  family: 'home',
  // The word alone is nearly always the colour.
  keywords: ['oranges', 'orange juice', 'orange slice', 'orange slices', 'orange peel', 'orange zest', 'orange tree', 'tangerine', 'tangerines', 'clementines', 'mandarin orange', 'mandarin oranges'],
  outline: [
    { line: whole, width: 0.045 },
    { line: [[0.38, 0.83], [0.39, 0.92]], width: 0.034 },
    { line: [[0.39, 0.86], [0.46, 0.94], [0.57, 0.97], [0.69, 0.94], [0.61, 0.86], [0.5, 0.83], [0.39, 0.86]], width: 0.032 },
    // The cut half, with its segments.
    { arc: [...CUT, 0.31, 180, 360], width: 0.045 },
    { line: [[0.33, 0.36], [0.95, 0.36]], width: 0.042 },
    { arc: [...CUT, 0.24, 184, 356], width: 0.022 },
    ...segments,
    { arc: [0.38, 0.52, 0.23, 120, 170], width: 0.026 },
  ],
  motion: { kind: 'rock', seconds: 3.4, degrees: 10 },
};
