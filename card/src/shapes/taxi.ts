import { mirrored, rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

/** TAXI, each letter as strokes. */
const LETTERS: readonly (readonly XY[])[] = [
  [[0.29, 0.92], [0.39, 0.92]], [[0.34, 0.92], [0.34, 0.81]],
  [[0.42, 0.81], [0.47, 0.92], [0.52, 0.81]], [[0.44, 0.845], [0.5, 0.845]],
  [[0.55, 0.92], [0.64, 0.81]], [[0.64, 0.92], [0.55, 0.81]],
  [[0.7, 0.92], [0.7, 0.81]],
];

export const taxi: Shape = {
  id: 'taxi',
  label: 'Taxi',
  family: 'travel',
  keywords: ['taxi', 'taxis', 'cab ride', 'uber', 'lyft', 'rideshare', 'ride share'],
  // From the front, under its sign.
  outline: [
    { line: rounded(0.23, 0.755, 0.77, 0.975, 0.03), width: 0.028, part: 'sign' },
    ...LETTERS.map((line): Piece => ({ line, width: 0.022, weight: 1.5, part: 'sign' })),
    { line: [[0.17, 0.46], [0.27, 0.7], [0.73, 0.7], [0.83, 0.46]], width: 0.042 },
    { line: rounded(0.07, 0.17, 0.93, 0.46, 0.07), width: 0.045 },
    ...[0.22, 0.78].map((x): Piece => ({ arc: [x, 0.33, 0.06, 0, 360], width: 0.032, weight: 1.2 })),
    ...[0.37, 0.3].map((y): Piece => ({ line: [[0.38, y], [0.62, y]], width: 0.024 })),
    ...mirrored([[0.13, 0.17], [0.13, 0.05], [0.28, 0.05], [0.28, 0.17]], { width: 0.04 }),
    ...mirrored([[0.2, 0.54], [0.07, 0.56], [0.07, 0.63], [0.17, 0.63]], { width: 0.026 }),
  ],
  motion: [
    { kind: 'signal', parts: ['sign'], seconds: 2.4, low: 0.35 },
    { kind: 'bob', seconds: 1.8, y: 0.012 },
  ],
};
