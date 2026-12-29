import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const MIDDLE: XY = [0.5, 0.5];
const RADIUS = 0.45;

/** A seam from `from` to `to`, bent to its right by `bend`. */
const seam = (from: XY, to: XY, bend: number): XY[] => {
  const mid: XY = [(from[0] + to[0]) / 2 + (to[1] - from[1]) * bend, (from[1] + to[1]) / 2 - (to[0] - from[0]) * bend];
  return Array.from({ length: 13 }, (_, i): XY => {
    const t = i / 12;
    const on = (k: 0 | 1) => (1 - t) ** 2 * from[k] + 2 * t * (1 - t) * mid[k] + t * t * to[k];
    return [on(0), on(1)];
  });
};

/** One third of the ball: the seam from the middle, and two beside it that start on the next third's seam. */
const third = (turn: number): Piece[] => {
  const main = seam(MIDDLE, around(MIDDLE, RADIUS, turn), 0.35);
  const next = seam(MIDDLE, around(MIDDLE, RADIUS, turn + 120), 0.35);
  return [
    { line: main, width: 0.034 },
    { line: seam(next[4]!, around(MIDDLE, RADIUS, turn + 36), 0.3), width: 0.026 },
    { line: seam(next[8]!, around(MIDDLE, RADIUS, turn + 74), 0.25), width: 0.026 },
  ];
};

export const volleyball: Shape = {
  id: 'volleyball',
  label: 'Volleyball',
  family: 'good news',
  keywords: ['volleyball', 'volleyballs', 'volleyball game', 'volleyball practice', 'beach volleyball', 'volleyball net'],
  outline: [{ arc: [...MIDDLE, RADIUS, 0, 360], width: 0.045 }, ...[60, 180, 300].flatMap(third)],
  motion: [
    { kind: 'hands', pivot: MIDDLE, turns: { '': 9 } },
    { kind: 'bob', seconds: 1.8, y: 0.03 },
  ],
};
