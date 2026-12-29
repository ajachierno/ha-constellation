import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const HUB: XY = [0.5, 0.31];

export const yoYo: Shape = {
  id: 'yo-yo',
  label: 'Yo yo',
  family: 'good news',
  keywords: ['yo-yo', 'yo-yos', 'yoyo', 'yoyos', 'yo-yo tricks'],
  except: ['yo-yo diet', 'yo-yo diets', 'yo-yo dieting', 'yo-yo ma'],
  outline: [
    { arc: [...HUB, 0.28, 0, 360], width: 0.05 },
    { arc: [...HUB, 0.21, 0, 360], width: 0.022 },
    // The pattern that shows it spin.
    ...[90, 210, 330].map((turn): Piece => ({ line: [around(HUB, 0.07, turn), around(HUB, 0.15, turn + 25), around(HUB, 0.2, turn + 65)], width: 0.032, part: 'spin' })),
    { fill: disc(...HUB, 0.045), weight: 1.5 },
    // The string, up to the loop for a finger.
    { line: [[0.5, 0.59], [0.5, 0.83]], width: 0.024 },
    { arc: [0.5, 0.9, 0.07, 0, 360], width: 0.03 },
  ],
  motion: [
    { kind: 'hands', pivot: HUB, turns: { spin: 1.6 } },
    { kind: 'bob', seconds: 2.2, y: 0.02 },
  ],
};
