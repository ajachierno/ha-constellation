import { disc } from './draw';
import type { Shape, XY } from './shape';

/** A curve from `a` to `d`, drawn towards `b` and `c` on the way. */
const curve = (a: XY, b: XY, c: XY, d: XY): XY[] =>
  Array.from({ length: 17 }, (_, i): XY => {
    const t = i / 16;
    const u = 1 - t;
    const at = (k: 0 | 1) => u ** 3 * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t ** 3 * d[k];
    return [at(0), at(1)];
  });
const LEFT: XY = [0.04, 0.42];
const LIP: XY = [0.96, 0.5];

export const diya: Shape = {
  id: 'diya',
  label: 'Diya',
  family: 'good news',
  keywords: ['diya', 'diyas', 'diwali', 'deepavali', 'happy diwali', 'clay lamp', 'clay lamps'],
  outline: [
    // The rim, drawn out to a lip where the wick lies.
    { line: curve(LEFT, [0.08, 0.6], [0.62, 0.52], LIP), width: 0.036 },
    { line: curve(LEFT, [0.1, 0.26], [0.7, 0.28], LIP), width: 0.036 },
    { line: curve(LEFT, [0.06, 0.02], [0.72, -0.04], LIP), width: 0.045 },
    { line: [[0.28, 0.09], [0.6, 0.09]], width: 0.045 },
    ...([[0.22, 0.24], [0.4, 0.2], [0.58, 0.215]] as const).map(([x, y]) => ({ fill: disc(x, y, 0.024), weight: 2 })),
    { line: [[0.45, 0.42], [0.66, 0.44], [0.78, 0.53]], width: 0.026 },
    // The flame, and the bright part inside it.
    { line: [...curve([0.78, 0.53], [0.58, 0.6], [0.72, 0.78], [0.79, 0.97]), ...curve([0.79, 0.97], [0.86, 0.8], [0.98, 0.62], [0.78, 0.53])], width: 0.036, weight: 1.3, part: 'flame' },
    { fill: [[0.78, 0.57], [0.74, 0.63], [0.755, 0.7], [0.785, 0.77], [0.815, 0.7], [0.825, 0.63]], weight: 1.6, part: 'flame' },
  ],
  motion: [
    { kind: 'pulse', part: 'flame', centre: [0.78, 0.53], seconds: 1.4, amount: 0.07 },
    { kind: 'bob', part: 'flame', seconds: 2.3, x: 0.008 },
  ],
};
