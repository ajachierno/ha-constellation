import { around, rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

const MIDDLE: XY = [0.5, 0.5];

export const wristwatch: Shape = {
  id: 'wristwatch',
  label: 'Wristwatch',
  family: 'time',
  keywords: ['wristwatch', 'wristwatches', 'wrist watch', 'analog watch', 'watch strap', 'watch band', 'watch battery'],
  outline: [
    { arc: [...MIDDLE, 0.27, 0, 360], width: 0.045 },
    // The hours.
    ...[0, 90, 180, 270].map((turn): Piece => ({ line: [around(MIDDLE, 0.18, turn), around(MIDDLE, 0.225, turn)], width: 0.026 })),
    { line: [[0.775, 0.5], [0.83, 0.5]], width: 0.055, weight: 1.4 },
    // The strap, with its buckle and holes.
    { line: [[0.36, 0.75], [0.39, 0.91], [0.61, 0.91], [0.64, 0.75]], width: 0.042 },
    { line: rounded(0.37, 0.89, 0.63, 0.97, 0.02), width: 0.03 },
    { line: [[0.36, 0.25], [0.39, 0.07], [0.45, 0.03], [0.55, 0.03], [0.61, 0.07], [0.64, 0.25]], width: 0.042 },
    ...[0.09, 0.15].map((y): Piece => ({ arc: [0.5, y, 0.012, 0, 360], width: 0.016, weight: 1.4 })),
    { line: [MIDDLE, [0.42, 0.59]], width: 0.036, weight: 1.6, part: 'hour' },
    { line: [MIDDLE, [0.62, 0.62]], width: 0.028, weight: 1.6, part: 'minute' },
  ],
  motion: { kind: 'hands', pivot: MIDDLE, turns: { minute: 5, hour: 60 } },
};
