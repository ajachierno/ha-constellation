import { disc } from './draw';
import type { Piece, Shape } from './shape';

export const catapult: Shape = {
  id: 'catapult',
  label: 'Catapult',
  family: 'travel',
  keywords: ['catapult', 'catapults', 'trebuchet', 'trebuchets', 'siege engine', 'under siege', 'middle ages'],
  outline: [
    // The frame on its wheels.
    { line: [[0.05, 0.25], [0.95, 0.25], [0.95, 0.33], [0.05, 0.33], [0.05, 0.25]], width: 0.036 },
    ...[0.22, 0.78].flatMap((x): Piece[] => [
      { arc: [x, 0.14, 0.095, 0, 360], width: 0.038 },
      { fill: disc(x, 0.14, 0.025), weight: 1.6 },
    ]),
    { line: [[0.5, 0.33], [0.62, 0.74], [0.74, 0.33]], width: 0.04 },
    // The arm, with a stone in its cup.
    { line: [[0.84, 0.36], [0.26, 0.7]], width: 0.055, weight: 1.4 },
    { line: [[0.05, 0.84], [0.07, 0.74], [0.14, 0.67], [0.24, 0.67], [0.32, 0.73], [0.35, 0.82]], width: 0.042 },
    { arc: [0.2, 0.84, 0.095, 0, 360], width: 0.04, part: 'stone' },
    { line: [[0.34, 0.33], [0.4, 0.61]], width: 0.022 },
  ],
  motion: [
    { kind: 'bob', part: 'stone', seconds: 1.8, y: 0.025 },
    { kind: 'rock', seconds: 3.6, degrees: 5 },
  ],
};
