import { mirrored } from './draw';
import type { Piece, Shape, XY } from './shape';

/** What hangs over it, by where each string ends. */
const toys = ([[0.36, 0.77], [0.52, 0.71], [0.68, 0.77]] as const).flatMap(([x, y]): Piece[] => [
  { line: [[x, 0.9], [x, y]], width: 0.018, part: 'mobile' },
  { arc: [x, y - 0.035, 0.035, 0, 360], width: 0.026, weight: 1.4, part: 'mobile' },
]);
const slats = [0.23, 0.365, 0.5, 0.635, 0.77].map((x): Piece => ({ line: [[x, 0.51], [x, 0.2]], width: 0.032 }));

export const crib: Shape = {
  id: 'crib',
  label: 'Crib',
  family: 'home',
  keywords: ['crib', 'cribs', 'nursery', 'baby monitors', 'cradle', 'bassinet'],
  outline: [
    // The two ends, a little taller than the sides.
    ...mirrored([[0.08, 0.06], [0.08, 0.62]], { width: 0.055 }),
    { line: [[0.08, 0.51], [0.92, 0.51]], width: 0.05 },
    { line: [[0.08, 0.2], [0.92, 0.2]], width: 0.05 },
    ...slats,
    // The mobile, on an arm from one end.
    { line: [[0.08, 0.62], [0.08, 0.84], [0.11, 0.92], [0.18, 0.95], [0.52, 0.95], [0.52, 0.9]] satisfies XY[], width: 0.03 },
    { line: [[0.36, 0.9], [0.68, 0.9]], width: 0.028, part: 'mobile' },
    ...toys,
 ],
  motion: { kind: 'bob', part: 'mobile', seconds: 3.4, x: 0.05 },
};
