import { disc, mirrored, rounded } from './draw';
import type { Shape } from './shape';

export const drawer: Shape = {
  id: 'drawer',
  label: 'Chest of drawers',
  family: 'home',
  keywords: ['drawer', 'drawers', 'chest of drawers', 'dresser', 'dressers', 'sock drawer', 'top drawer', 'bottom drawer'],
  outline: [
    { line: rounded(0.05, 0.86, 0.95, 0.94, 0.025), width: 0.038 },
    { line: [[0.1, 0.86], [0.1, 0.14], [0.9, 0.14], [0.9, 0.86]], width: 0.045 },
    ...mirrored([[0.15, 0.14], [0.17, 0.04], [0.23, 0.04], [0.25, 0.14]], { width: 0.034 }),
    // Two small drawers over two wide ones.
    ...mirrored(rounded(0.16, 0.66, 0.47, 0.81, 0.02), { width: 0.028 }),
    { line: rounded(0.16, 0.44, 0.84, 0.61, 0.02), width: 0.034, part: 'pulled' },
    { line: rounded(0.16, 0.2, 0.84, 0.38, 0.02), width: 0.028 },
    ...[[0.315, 0.735], [0.685, 0.735], [0.32, 0.29], [0.68, 0.29]].map(([x, y]) => ({ fill: disc(x!, y!, 0.026), weight: 1.5 })),
    ...[0.32, 0.68].map((x) => ({ fill: disc(x, 0.525, 0.026), weight: 1.5, part: 'pulled' })),
  ],
  // One comes towards you and goes in again.
  motion: { kind: 'pulse', part: 'pulled', centre: [0.5, 0.525], seconds: 3, amount: 0.06 },
  depth: 0.12,
};
