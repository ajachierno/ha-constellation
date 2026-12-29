import { rounded } from './draw';
import type { Piece, Shape } from './shape';

const ring = (x: number): Piece[] => [
  { line: [[x - 0.03, 0.95], [x - 0.03, 0.46]], width: 0.022 },
  { line: [[x + 0.03, 0.95], [x + 0.03, 0.46]], width: 0.022 },
  { line: rounded(x - 0.055, 0.62, x + 0.055, 0.7, 0.02), width: 0.024 },
  { arc: [x, 0.25, 0.185, 0, 360], width: 0.055, weight: 1.3 },
];

export const gymnasticsRings: Shape = {
  id: 'gymnastics-rings',
  label: 'Gymnastics rings',
  family: 'good news',
  keywords: ['gymnastics', 'gymnastics rings', 'gymnast', 'gymnasts', 'gymnastics class', 'gymnastics practice', 'gym rings'],
  outline: [
    { line: [[0.06, 0.95], [0.94, 0.95]], width: 0.05 },
    ...ring(0.27),
    ...ring(0.73),
  ],
  motion: { kind: 'rock', seconds: 3, degrees: 7 },
};
