import { around } from './draw';
import type { Shape } from './shape';

const points = Array.from({ length: 11 }, (_, i) => around([0.5, 0.47], i % 2 ? 0.2 : 0.5, 90 + i * 36));

export const star: Shape = {
  id: 'star',
  label: 'Star',
  family: 'good news',
  keywords: ['reviews', 'rating', 'ratings', 'stars', 'ranking', 'rankings'],
  weak: ['review', 'rank'],
  outline: [
    { line: points, width: 0.055 },
    { fill: points, weight: 0.1 },
  ],
  // In the plane of the screen, so it never goes edge on.
  motion: { kind: 'hands', pivot: [0.5, 0.47], turns: { '': 16 } },
};
