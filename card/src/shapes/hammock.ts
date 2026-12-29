import { mirrored } from './draw';
import type { Piece, Shape, XY } from './shape';

const part = 'bed';
/** The height of the hammock's upper and lower edge at `x`, which hangs from 0.24 to 0.76. */
const sag = (x: number, deep: number) => 0.6 - deep * (1 - ((x - 0.5) / 0.28) ** 2);
const edge = (deep: number): XY[] => Array.from({ length: 21 }, (_, i): XY => [0.22 + i * 0.028, sag(0.22 + i * 0.028, deep)]);

export const hammock: Shape = {
  id: 'hammock',
  label: 'Hammock',
  family: 'home',
  keywords: ['hammock', 'hammocks', 'in the hammock', 'hammock stand'],
  outline: [
    // The posts and the ground.
    ...mirrored([[0.07, 0.08], [0.07, 0.92]], { width: 0.055 }),
    { line: [[0.02, 0.08], [0.98, 0.08]], width: 0.034 },
    // The ropes, from each post to the corners.
    ...mirrored([[0.07, 0.8], [0.22, 0.6]], { width: 0.026, part }),
    ...mirrored([[0.07, 0.8], [0.29, 0.51]], { width: 0.018, part }),
    // The cloth.
    { line: edge(0.16), width: 0.042, part },
    { line: edge(0.36), width: 0.046, part },
    ...[0.31, 0.4, 0.5, 0.6, 0.69].map((x): Piece => ({ line: [[x, sag(x, 0.16)], [x + (x - 0.5) * -0.12, sag(x, 0.36)]], width: 0.024, part })),
  ],
  motion: { kind: 'bob', part, seconds: 3.4, x: 0.02, y: 0.01 },
};
