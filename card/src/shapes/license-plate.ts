import { disc, rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

/** Letters and figures as strokes in a box one wide and one high. */
const SIGNS: readonly (readonly (readonly XY[])[])[] = [
  [[[0, 0], [0.5, 1], [1, 0]], [[0.2, 0.36], [0.8, 0.36]]],
  [[[0, 0.52], [0.75, 0.55], [0.95, 0.75], [0.75, 1], [0, 1], [0, 0], [0.8, 0], [1, 0.27], [0.75, 0.52]]],
  [[[1, 0.82], [0.75, 1], [0.25, 1], [0, 0.75], [0, 0.25], [0.25, 0], [0.75, 0], [1, 0.18]]],
  [[[0.15, 0.8], [0.55, 1], [0.55, 0]], [[0.15, 0], [0.95, 0]]],
  [[[0, 0.78], [0.25, 1], [0.75, 1], [1, 0.75], [0.9, 0.5], [0, 0], [1, 0]]],
  [[[0, 0.9], [0.3, 1], [0.8, 1], [1, 0.76], [0.8, 0.54], [0.4, 0.54]], [[0.8, 0.54], [1, 0.27], [0.8, 0], [0.3, 0], [0, 0.1]]],
];
const LEFTS = [0.1, 0.23, 0.36, 0.55, 0.68, 0.81];
const signs = SIGNS.flatMap((strokes, i) =>
  strokes.map((line): Piece => ({ line: line.map(([x, y]): XY => [LEFTS[i]! + x * 0.09, 0.35 + y * 0.24]), width: 0.03, weight: 1.3 })),
);

export const licensePlate: Shape = {
  id: 'license-plate',
  label: 'License plate',
  family: 'travel',
  keywords: ['license plate', 'license plates', 'licence plate', 'licence plates', 'number plate', 'number plates', 'plate number', 'car registration', 'vehicle registration'],
  outline: [
    { line: rounded(0.02, 0.24, 0.98, 0.76, 0.06), width: 0.045 },
    ...signs,
    { line: [[0.36, 0.68], [0.64, 0.68]], width: 0.025 },
    { fill: disc(0.15, 0.68, 0.024), weight: 1.5 },
    { fill: disc(0.85, 0.68, 0.024), weight: 1.5 },
  ],
  motion: { kind: 'sway', seconds: 4, degrees: 18 },
};
