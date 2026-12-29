import { rounded } from './draw';
import type { Piece, Shape } from './shape';

/** A roller across the sheet at height `y`, with a knob at each end. */
const roller = (y: number): Piece[] => [
  { line: rounded(0.11, y - 0.065, 0.89, y + 0.065, 0.05), width: 0.04 },
  { line: [[0.03, y], [0.11, y]], width: 0.055 },
  { line: [[0.89, y], [0.97, y]], width: 0.055 },
];

/** An old document, unrolled. */
export const scroll: Shape = {
  id: 'scroll',
  label: 'Scroll',
  family: 'data',
  keywords: ['scrolls', 'parchment', 'ancient history', 'ancient times', 'constitution', 'declaration of independence', 'bill of rights', 'treaty', 'this day in history', 'history lesson', 'historians'],
  weak: ['history', 'historical', 'ancient'],
  except: ['browsing history', 'watch history', 'search history'],
  outline: [
    ...roller(0.88),
    ...roller(0.12),
    { line: [[0.2, 0.81], [0.2, 0.19]], width: 0.04 },
    { line: [[0.8, 0.81], [0.8, 0.19]], width: 0.04 },
    ...[0.69, 0.58, 0.47].map((y): Piece => ({ line: [[0.31, y], [0.69, y]], width: 0.028 })),
    // The last line is short, and signed.
    { line: [[0.31, 0.36], [0.5, 0.36]], width: 0.028 },
    { line: [[0.54, 0.28], [0.58, 0.34], [0.61, 0.27], [0.65, 0.33], [0.7, 0.29]], width: 0.022 },
  ],
  motion: { kind: 'sway', seconds: 5.5, degrees: 28 },
};
