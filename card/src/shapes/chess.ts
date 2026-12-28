import { disc, rounded } from './draw';
import type { Shape, XY } from './shape';

/** The knight, from the back of its foot over the ears and down to its chest. It looks to the left. */
const knight: XY[] = [
  [0.74, 0.21], [0.78, 0.36], [0.785, 0.52], [0.75, 0.67], [0.68, 0.79], [0.58, 0.87], [0.52, 0.97], [0.46, 0.87],
  [0.36, 0.81], [0.3, 0.71], [0.18, 0.55], [0.17, 0.46], [0.23, 0.4], [0.31, 0.43], [0.38, 0.49], [0.5, 0.51],
  [0.5, 0.43], [0.4, 0.34], [0.31, 0.27], [0.28, 0.21],
];

export const chess: Shape = {
  id: 'chess',
  label: 'Chess knight',
  family: 'home',
  keywords: ['chess', 'chess game', 'chess board', 'chessboard', 'checkmate', 'chess move', 'chess piece'],
  outline: [
    { line: knight, width: 0.045, weight: 1.3 },
    { line: rounded(0.18, 0.04, 0.84, 0.17, 0.04), width: 0.045 },
    { line: [[0.28, 0.21], [0.74, 0.21]], width: 0.03 },
    { fill: disc(0.42, 0.7, 0.032), weight: 2 },
    // The mane.
    { line: [[0.58, 0.78], [0.65, 0.67], [0.68, 0.53], [0.67, 0.38]], width: 0.026 },
  ],
  // Turns, to show both sides of its head.
  motion: { kind: 'sway', seconds: 5, degrees: 34 },
};
