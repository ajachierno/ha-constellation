import { rounded } from './draw';
import type { Piece, Shape } from './shape';

export const belt: Shape = {
  id: 'belt',
  label: 'Belt',
  family: 'home',
  keywords: ['leather belt', 'leather belts', 'belt buckle', 'belt buckles', 'belt loops', 'wear a belt', 'loosen your belt'],
  weak: ['belt'],
  except: ['conveyor belt', 'drive belt', 'fan belt'],
  outline: [
    // The buckle and its prong.
    { line: rounded(0.26, 0.26, 0.62, 0.74, 0.07), width: 0.05, weight: 1.2 },
    { line: [[0.27, 0.5], [0.66, 0.5]], width: 0.042, weight: 1.3 },
    // The strap on the left, and the end through the buckle.
    { line: [[0.25, 0.64], [0.03, 0.64], [0.03, 0.36], [0.25, 0.36]], width: 0.04 },
    { line: [[0.34, 0.64], [0.55, 0.64]], width: 0.036 },
    { line: [[0.34, 0.36], [0.55, 0.36]], width: 0.036 },
    { line: [[0.63, 0.64], [0.88, 0.64], [0.97, 0.5], [0.88, 0.36], [0.63, 0.36]], width: 0.04 },
    // The loop and the holes.
    { line: rounded(0.11, 0.31, 0.18, 0.69, 0.02), width: 0.03 },
    ...[0.73, 0.8, 0.87].map((x): Piece => ({ arc: [x, 0.5, 0.013, 0, 360], width: 0.018, weight: 1.6 })),
  ],
  motion: { kind: 'sway', seconds: 4, degrees: 32 },
};
