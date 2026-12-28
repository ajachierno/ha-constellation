import { disc, rounded } from './draw';
import type { Piece, Shape } from './shape';

export const suitcase: Shape = {
  id: 'suitcase',
  label: 'Suitcase',
  family: 'travel',
  keywords: ['suitcase', 'suitcases', 'luggage', 'baggage', 'vacations', 'pack your bags', 'packing list', 'carry-on'],
  weak: ['trip', 'travel', 'packing'],
  outline: [
    { line: rounded(0.19, 0.11, 0.81, 0.7, 0.07), width: 0.045 },
    { line: [[0.36, 0.7], [0.36, 0.95], [0.64, 0.95], [0.64, 0.7]], width: 0.036 },
    ...[0.34, 0.5, 0.66].map((x): Piece => ({ line: [[x, 0.21], [x, 0.6]], width: 0.028 })),
    ...[0.3, 0.7].map((x): Piece => ({ fill: disc(x, 0.055, 0.042), weight: 1.6 })),
 ],
  motion: { kind: 'rock', seconds: 2.8, degrees: 9 },
};
