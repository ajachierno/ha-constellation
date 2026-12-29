import { mirrored } from './draw';
import type { Shape } from './shape';

export const trafficCone: Shape = {
  id: 'traffic-cone',
  label: 'Traffic cone',
  family: 'warning',
  keywords: ['traffic cone', 'traffic cones', 'safety cone', 'safety cones', 'roadwork', 'roadworks', 'road work', 'road works', 'construction zone', 'lane closure', 'lane closures'],
  outline: [
    { line: [[0.08, 0.06], [0.92, 0.06], [0.92, 0.16], [0.08, 0.16], [0.08, 0.06]], width: 0.045 },
    ...mirrored([[0.22, 0.17], [0.44, 0.94], [0.5, 0.95]], { width: 0.05 }),
    // The two bands.
    { line: [[0.29, 0.38], [0.71, 0.38]], width: 0.035 },
    { line: [[0.33, 0.52], [0.67, 0.52]], width: 0.035 },
    { line: [[0.36, 0.65], [0.64, 0.65]], width: 0.035 },
    { line: [[0.4, 0.78], [0.6, 0.78]], width: 0.035 },
    ...[0.34, 0.42, 0.5, 0.58].map((x) => ({ line: [[x, 0.4], [x + 0.06, 0.5]] as const, width: 0.018 })),
    ...[0.4, 0.47, 0.54].map((x) => ({ line: [[x, 0.67], [x + 0.05, 0.76]] as const, width: 0.018 })),
  ],
  motion: { kind: 'rock', seconds: 2.6, degrees: 7 },
};
