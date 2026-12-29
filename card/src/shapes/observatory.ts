import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const DOME: XY = [0.46, 0.4];
const LEAN = 52;
/** A point `out` from the middle of the dome the way the telescope looks, and `off` to its left. */
const at = (out: number, off: number): XY => {
  const [x, y] = around(DOME, out, LEAN);
  const [dx, dy] = around([0, 0], off, LEAN + 90);
  return [x + dx, y + dy];
};
const star = (x: number, y: number, size: number, part: string): Piece => ({
  line: Array.from({ length: 9 }, (_, i) => around([x, y], i % 2 ? size * 0.35 : size, 90 + i * 45)),
  width: 0.02,
  weight: 1.4,
  part,
});

export const observatory: Shape = {
  id: 'observatory',
  label: 'Observatory',
  family: 'data',
  keywords: ['observatories', 'planetarium', 'planetariums', 'observatory dome', 'griffith observatory', 'royal observatory', 'astronomy night', 'star party'],
  outline: [
    // The dome, open where the telescope looks out.
    { arc: [...DOME, 0.36, 180, LEAN + 18], width: 0.048 },
    { arc: [...DOME, 0.36, LEAN - 18, 0], width: 0.048 },
    { line: [at(0.342, 0.111), at(0.12, 0.111)], width: 0.028 },
    { line: [at(0.342, -0.111), at(0.12, -0.111)], width: 0.028 },
    // The telescope.
    { line: [at(0.14, 0.05), at(0.52, 0.05), at(0.52, -0.05), at(0.14, -0.05), at(0.14, 0.05)], width: 0.036 },
    // The walls and the door.
    { line: [[0.05, 0.4], [0.87, 0.4]], width: 0.05 },
    { line: [[0.13, 0.4], [0.13, 0.05], [0.79, 0.05], [0.79, 0.4]], width: 0.046 },
    { line: [[0.38, 0.05], [0.38, 0.25], [0.54, 0.25], [0.54, 0.05]], width: 0.032 },
    star(0.14, 0.86, 0.075, 'star1'),
    star(0.93, 0.62, 0.06, 'star2'),
    star(0.48, 0.92, 0.055, 'star3'),
  ],
  motion: { kind: 'signal', parts: ['star1', 'star3', 'star2'], seconds: 2.8, low: 0.2 },
};
