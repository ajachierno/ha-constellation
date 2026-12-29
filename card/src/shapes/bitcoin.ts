import type { Shape } from './shape';

export const bitcoin: Shape = {
  id: 'bitcoin',
  label: 'Bitcoin',
  family: 'money',
  keywords: ['bitcoin', 'bitcoins', 'crypto', 'cryptocurrency', 'cryptocurrencies', 'ethereum', 'blockchain', 'dogecoin', 'price of bitcoin'],
  outline: [
    { arc: [0.5, 0.5, 0.46, 0, 360], width: 0.05 },
    // The letter, then the two strokes above it and below.
    { line: [[0.32, 0.7], [0.54, 0.7]], width: 0.05, weight: 1.3 },
    { arc: [0.54, 0.605, 0.095, 90, -90], width: 0.05, weight: 1.3 },
    { line: [[0.39, 0.51], [0.56, 0.51]], width: 0.05, weight: 1.3 },
    { arc: [0.56, 0.405, 0.105, 90, -90], width: 0.05, weight: 1.3 },
    { line: [[0.56, 0.3], [0.32, 0.3]], width: 0.05, weight: 1.3 },
    { line: [[0.39, 0.7], [0.39, 0.3]], width: 0.05, weight: 1.3 },
    ...[0.44, 0.54].flatMap((x) => [
      { line: [[x, 0.71], [x, 0.79]] as const, width: 0.036, weight: 1.3 },
      { line: [[x, 0.29], [x, 0.21]] as const, width: 0.036, weight: 1.3 },
    ]),
  ],
  motion: { kind: 'sway', seconds: 3.4, degrees: 55 },
};
