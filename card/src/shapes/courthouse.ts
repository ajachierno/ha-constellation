import { disc, mirrored } from './draw';
import type { Piece, Shape } from './shape';

/** One side of the scales, hung from the beam at `x`. */
const pan = (x: number, part: string): Piece[] => [
  { line: [[x - 0.12, 0.66], [x, 0.87], [x + 0.12, 0.66]], width: 0.022, part },
  { arc: [x, 0.66, 0.13, 180, 360], ry: 0.09, width: 0.034, part },
  { line: [[x - 0.13, 0.66], [x + 0.13, 0.66]], width: 0.03, part },
];

/** The scales of justice, standing on a building with columns and steps. */
export const courthouse: Shape = {
  id: 'courthouse',
  label: 'Courthouse',
  family: 'travel',
  keywords: ['courthouse', 'supreme court', 'court case', 'court ruling', 'in court', 'federal court', 'judge', 'judges', 'lawsuit', 'lawsuits', 'jury', 'jury duty', 'attorney', 'lawyer', 'lawyers'],
  outline: [
    { fill: disc(0.5, 0.945, 0.035), weight: 1.6 },
    { line: [[0.5, 0.93], [0.5, 0.49]], width: 0.042 },
    { line: [[0.2, 0.87], [0.8, 0.87]], width: 0.038 },
    ...pan(0.2, 'left'),
    ...pan(0.8, 'right'),
    { line: [[0.14, 0.41], [0.14, 0.49], [0.86, 0.49], [0.86, 0.41], [0.14, 0.41]], width: 0.036 },
    ...mirrored([[0.21, 0.41], [0.21, 0.21]], { width: 0.045 }),
    ...mirrored([[0.4, 0.41], [0.4, 0.21]], { width: 0.045 }),
    // The steps.
    { line: [[0.14, 0.2], [0.86, 0.2]], width: 0.034 },
    { line: [[0.08, 0.125], [0.92, 0.125]], width: 0.034 },
    { line: [[0.02, 0.05], [0.98, 0.05]], width: 0.034 },
  ],
  motion: [
    { kind: 'bob', part: 'left', seconds: 3, y: 0.02 },
    { kind: 'bob', part: 'right', seconds: 3, y: -0.02 },
  ],
};
