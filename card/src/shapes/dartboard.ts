import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const MIDDLE: XY = [0.5, 0.5];
const WEDGES = 12;
const STEP = 360 / WEDGES;
const [OUTER, DOUBLE, BULL] = [0.46, 0.35, 0.09];

/** Every other wedge is dark, between two rings. */
const dark = (from: number, to: number, first: number, weight: number): Piece[] =>
  Array.from({ length: WEDGES / 2 }, (_, i): Piece => {
    const turn = STEP * (i * 2 + first) - STEP / 2;
    const sweep = [0, 1 / 3, 2 / 3, 1].map((t) => turn + t * STEP);
    return { fill: [...sweep.map((a) => around(MIDDLE, to, a)), ...sweep.reverse().map((a) => around(MIDDLE, from, a))], weight };
  });

export const dartboard: Shape = {
  id: 'dartboard',
  label: 'Dartboard',
  family: 'good news',
  keywords: ['dartboard', 'dart board', 'darts', 'dart', 'game of darts', 'triple twenty'],
  outline: [
    { arc: [...MIDDLE, OUTER, 0, 360], width: 0.04 },
    { arc: [...MIDDLE, DOUBLE, 0, 360], width: 0.026 },
    ...Array.from({ length: WEDGES }, (_, i): Piece => ({
      line: [around(MIDDLE, BULL, STEP * (i + 0.5)), around(MIDDLE, OUTER, STEP * (i + 0.5))],
      width: 0.018,
    })),
    ...dark(BULL + 0.02, DOUBLE, 0, 0.5),
    ...dark(DOUBLE, OUTER, 1, 0.5),
    { arc: [...MIDDLE, BULL, 0, 360], width: 0.028, weight: 1.4 },
    { fill: disc(0.5, 0.5, 0.035), weight: 3 },
  ],
  motion: { kind: 'pulse', seconds: 2.4, amount: 0.05 },
};
