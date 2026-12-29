import type { Piece, Shape, XY } from './shape';

const LEAN = (14 * Math.PI) / 180;
/** A place on the board: `up` from its tail, and `side` to the right of the stringer. */
const on = (up: number, side: number): XY => [
  0.4 + up * Math.sin(LEAN) + side * Math.cos(LEAN),
  0.06 + up * Math.cos(LEAN) - side * Math.sin(LEAN),
];
/** Half its width, from the tail to the pointed nose. */
const HALVES = [[0, 0.07], [0.06, 0.105], [0.18, 0.14], [0.34, 0.158], [0.5, 0.155], [0.64, 0.132], [0.76, 0.095], [0.85, 0.052], [0.92, 0]] as const;
const half = (up: number): number => {
  const i = HALVES.findIndex(([at]) => at >= up);
  const [[a, from], [b, to]] = [HALVES[i - 1]!, HALVES[i]!];
  return from + ((to - from) * (up - a)) / (b - a);
};
const band = (left: number, right: number): Piece => ({ line: [on(left, -half(left)), on(right, half(right))], width: 0.03 });
const swell = (y: number, from: number, to: number): XY[] =>
  Array.from({ length: 13 }, (_, i): XY => {
    const x = from + ((to - from) * i) / 12;
    return [x, y + 0.028 * Math.sin((x - from) * 21)];
  });

export const surfboard: Shape = {
  id: 'surfboard',
  label: 'Surfboard',
  family: 'good news',
  keywords: ['surfboard', 'surfboards', 'surfer', 'surfers', 'surf report', 'surf lesson', 'surf lessons', 'paddleboard', 'paddleboarding'],
  outline: [
    { line: [...HALVES.map(([up, side]) => on(up, -side)), ...HALVES.map(([up, side]) => on(up, side)).reverse().slice(1), on(0, -0.07)], width: 0.044 },
    { line: [on(0.02, 0), on(0.9, 0)], width: 0.02 },
    band(0.52, 0.62),
    band(0.6, 0.7),
    // Water on both sides.
    { line: swell(0.16, 0.03, 0.29), width: 0.034, part: 'water' },
    { line: swell(0.16, 0.65, 0.95), width: 0.034, part: 'water' },
    { line: swell(0.06, 0.08, 0.31), width: 0.026, part: 'water' },
    { line: swell(0.06, 0.6, 0.88), width: 0.026, part: 'water' },
  ],
  motion: [
    { kind: 'bob', part: 'water', seconds: 3.2, x: 0.025 },
    { kind: 'rock', seconds: 4, degrees: 5 },
  ],
};
