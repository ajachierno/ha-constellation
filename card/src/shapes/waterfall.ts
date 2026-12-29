import { mirrored } from './draw';
import type { Piece, Shape } from './shape';

/** Broken strokes of falling water, in three sets that fall one after another. */
const falling = [0.43, 0.5, 0.57].flatMap((x, i): Piece[] =>
  [0.74, 0.55, 0.36].map((top, row) => {
    const y = top + (i % 2 ? 0.07 : 0);
    return { line: [[x, y], [x, y - 0.12]], width: 0.03, weight: 1.2, part: `set${((row + i) % 3) + 1}` };
  }),
);

export const waterfall: Shape = {
  id: 'waterfall',
  label: 'Waterfall',
  family: 'travel',
  keywords: ['waterfall', 'waterfalls', 'niagara', 'niagara falls', 'river rapids'],
  outline: [
    // The cliffs, which step down to each side.
    ...mirrored([[0.29, 0.92], [0.14, 0.92], [0.14, 0.7], [0.06, 0.7], [0.06, 0.4], [0.02, 0.4], [0.02, 0.2]], { width: 0.042 }),
    ...mirrored([[0.29, 0.92], [0.29, 0.22]], { width: 0.034 }),
    ...mirrored([[0.14, 0.56], [0.22, 0.56]], { width: 0.024 }),
    ...mirrored([[0.11, 0.33], [0.2, 0.33]], { width: 0.024 }),
    // The water comes over the edge.
    { arc: [0.5, 0.92, 0.21, 180, 360], ry: 0.05, width: 0.034 },
    ...mirrored([[0.36, 0.84], [0.36, 0.24]], { width: 0.032 }),
    ...falling,
    // The spray and the pool.
    { arc: [0.29, 0.14, 0.09, 20, 190], width: 0.036 },
    { arc: [0.5, 0.15, 0.13, 10, 170], ry: 0.1, width: 0.036 },
    { arc: [0.71, 0.14, 0.09, -10, 160], width: 0.036 },
    { line: [[0.04, 0.1], [0.96, 0.1]], width: 0.036 },
    { line: [[0.22, 0.03], [0.78, 0.03]], width: 0.028 },
  ],
  motion: { kind: 'fall', parts: ['set1', 'set2', 'set3'], seconds: 1.8, distance: 0.08 },
};
