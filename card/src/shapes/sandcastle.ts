import { disc, mirrored } from './draw';
import type { Piece, Shape, XY } from './shape';

/** Battlements along the top of a tower, from `left` to `right`. */
const teeth = (left: number, right: number, low: number, steps = 5): XY[] => {
  const step = (right - left) / steps;
  return Array.from({ length: steps }, (_, i) => i).flatMap((i): XY[] => {
    const y = low + (i % 2 ? 0 : 0.065);
    return [[left + i * step, y], [left + (i + 1) * step, y]];
  });
};

export const sandcastle: Shape = {
  id: 'sandcastle',
  label: 'Sandcastle',
  family: 'good news',
  keywords: ['sandcastle', 'sandcastles', 'sand castle', 'sand castles', 'bucket and spade', 'sandpit'],
  outline: [
    // The towers, shaped by a bucket: wider at the foot than at the top.
    { line: [[0.31, 0.16], [0.36, 0.62], ...teeth(0.36, 0.64, 0.62), [0.64, 0.62], [0.69, 0.16]], width: 0.042 },
    ...mirrored([[0.1, 0.16], [0.13, 0.4], ...teeth(0.13, 0.33, 0.4, 3)], { width: 0.04 }),
    // The way in.
    { line: [[0.43, 0.16], [0.43, 0.3]], width: 0.032 },
    { arc: [0.5, 0.3, 0.07, 0, 180], width: 0.032 },
    { line: [[0.57, 0.16], [0.57, 0.3]], width: 0.032 },
    // The flag.
    { line: [[0.5, 0.68], [0.5, 0.96]], width: 0.026 },
    { line: [[0.5, 0.96], [0.67, 0.9], [0.5, 0.84]], width: 0.03, part: 'flag' },
    // The mound, and grains of sand.
    { line: [[0.02, 0.05], [0.07, 0.12], [0.16, 0.16], [0.84, 0.16], [0.93, 0.12], [0.98, 0.05]], width: 0.042 },
    ...([[0.42, 0.5], [0.52, 0.55], [0.58, 0.46], [0.47, 0.43], [0.2, 0.3], [0.25, 0.23], [0.8, 0.3], [0.75, 0.23], [0.24, 0.08], [0.42, 0.07], [0.6, 0.08], [0.77, 0.07]] as const).map(
      ([x, y]): Piece => ({ fill: disc(x, y, 0.013), weight: 2 }),
    ),
  ],
  motion: { kind: 'bob', part: 'flag', seconds: 1.8, x: 0.012 },
};
