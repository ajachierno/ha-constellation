import type { Piece, Shape, XY } from './shape';

/** One curtain, tied back to its side, and the folds in it. */
const drape: { line: XY[]; width: number }[] = [
  { line: [[0.47, 0.88], [0.45, 0.72], [0.38, 0.56], [0.27, 0.44], [0.18, 0.38]], width: 0.04 },
  { line: [[0.18, 0.38], [0.28, 0.26], [0.33, 0.05], [0.07, 0.05], [0.07, 0.88]], width: 0.04 },
  { line: [[0.34, 0.88], [0.32, 0.7], [0.25, 0.54], [0.16, 0.42]], width: 0.024 },
  { line: [[0.21, 0.88], [0.2, 0.7], [0.15, 0.54]], width: 0.024 },
  { line: [[0.15, 0.33], [0.2, 0.2], [0.21, 0.05]], width: 0.024 },
  // The tie.
  { line: [[0.06, 0.41], [0.19, 0.36]], width: 0.055 },
];

export const curtain: Shape = {
  id: 'curtain',
  label: 'Curtains',
  family: 'home',
  keywords: ['curtain', 'drapes', 'curtain rod', 'curtains open', 'curtains closed', 'open the curtains', 'close the curtains', 'curtains are open', 'curtains are closed'],
  outline: [
    { line: [[0.04, 0.92], [0.96, 0.92]], width: 0.045 },
    { arc: [0.03, 0.92, 0.025, 0, 360], width: 0.03 },
    { arc: [0.97, 0.92, 0.025, 0, 360], width: 0.03 },
    ...drape.map((piece): Piece => ({ ...piece, part: 'left' })),
    ...drape.map(({ line, width }): Piece => ({ line: line.map(([x, y]): XY => [1 - x, y]), width, part: 'right' })),
  ],
  motion: [
    { kind: 'bob', part: 'left', seconds: 3.6, x: 0.018 },
    { kind: 'bob', part: 'right', seconds: 3.6, x: -0.018 },
  ],
};
