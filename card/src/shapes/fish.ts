import { disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const bubbles = ([[0.9, 0.56, 0.032], [0.84, 0.72, 0.042], [0.92, 0.88, 0.055]] as const).map(
  ([x, y, radius], i): Piece => ({ arc: [x, y, radius, 0, 360], width: 0.02, weight: 1.6, part: `bubble${i + 1}` }),
);
const TAIL: XY = [0.2, 0.42];
const swims = { kind: 'bob', seconds: 3.6, x: 0.05, y: 0.015 } as const;

export const fish: Shape = {
  id: 'fish',
  label: 'Fish',
  family: 'home',
  keywords: ['aquarium', 'fish tank', 'the fish', 'your fish'],
  weak: ['fish'],
  outline: [
    { arc: [0.5, 0.42, 0.31, 0, 360], ry: 0.21, width: 0.045, part: 'body' },
    { fill: disc(0.68, 0.48, 0.034), weight: 2.4, part: 'body' },
    { arc: [0.44, 0.42, 0.18, -48, 48], width: 0.026, part: 'body' },
    // The fins on its back and underneath.
    { line: [[0.36, 0.62], [0.42, 0.76], [0.6, 0.74], [0.58, 0.63]], width: 0.032, part: 'body' },
    { line: [[0.42, 0.21], [0.4, 0.1], [0.53, 0.2]], width: 0.032, part: 'body' },
    { line: [TAIL, [0.04, 0.62], [0.09, 0.42], [0.04, 0.22], TAIL], width: 0.042, part: 'tail' },
    ...bubbles,
  ],
  motion: [
    { kind: 'acts', seconds: 0.9, acts: { tail: { wide: [[0, 1], [0.45, 0.55], [0.9, 1]], pivot: TAIL } } },
    { ...swims, part: 'body' },
    { ...swims, part: 'tail' },
    { kind: 'fall', parts: ['bubble3', 'bubble2', 'bubble1'], seconds: 3, distance: -0.1 },
  ],
};
