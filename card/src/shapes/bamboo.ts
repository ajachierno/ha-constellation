import { rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

/** A pointed blade from `a` to `b` and back, `half` its length wide to each side. */
const blade = ([ax, ay]: XY, [bx, by]: XY, half: number): XY[] =>
  Array.from({ length: 21 }, (_, i): XY => {
    const t = i <= 10 ? i / 10 : 2 - i / 10;
    const off = half * Math.sin(Math.PI * t) * (i <= 10 ? 1 : -1);
    return [ax + (bx - ax) * t - (by - ay) * off, ay + (by - ay) * t + (bx - ax) * off];
  });

/** A cane made of joints, from the ground up. */
const cane = (x: number, half: number, joints: readonly number[]): Piece[] =>
  joints.slice(1).map((top, i) => ({
    line: rounded(x - half, joints[i]! + 0.008, x + half, top - 0.008, 0.02),
    width: 0.03,
  }));
const leaves = ([
  [[0.29, 0.75], [0.02, 0.83]], [[0.29, 0.75], [0.05, 0.62]],
  [[0.72, 0.55], [0.97, 0.66]], [[0.72, 0.55], [0.95, 0.42]],
  [[0.56, 0.93], [0.8, 0.96]], [[0.56, 0.93], [0.78, 0.79]],
] as const).map(([from, to]): Piece => ({ line: blade(from, to, 0.17), width: 0.028 }));

export const bamboo: Shape = {
  id: 'bamboo',
  label: 'Bamboo',
  family: 'home',
  keywords: ['bamboo', 'bamboo shoots', 'bamboo plant', 'lucky bamboo', 'bamboo forest'],
  outline: [
    ...cane(0.24, 0.05, [0.03, 0.27, 0.51, 0.75, 0.88]),
    ...cane(0.5, 0.06, [0.03, 0.2, 0.44, 0.69, 0.93]),
    ...cane(0.67, 0.045, [0.03, 0.3, 0.55, 0.7]),
    ...leaves,
  ],
  motion: { kind: 'rock', seconds: 4.6, degrees: 5 },
};
