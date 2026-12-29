import type { Shape } from './shape';

export const bowAndArrow: Shape = {
  id: 'bow-and-arrow',
  label: 'Bow and arrow',
  family: 'home',
  keywords: ['bow and arrow', 'bows and arrows', 'archery', 'archer', 'archers', 'crossbow', 'longbow', 'bowhunting', 'bow hunting'],
  outline: [
    // The bow, with its tips curled forward.
    { line: [[0.56, 0.96], [0.49, 0.92], [0.55, 0.87], [0.65, 0.76], [0.71, 0.63], [0.73, 0.5], [0.71, 0.37], [0.65, 0.24], [0.55, 0.13], [0.49, 0.08], [0.56, 0.04]], width: 0.05, weight: 1.3 },
    { line: [[0.49, 0.92], [0.2, 0.5], [0.49, 0.08]], width: 0.02 },
    // The arrow.
    { line: [[0.12, 0.5], [0.86, 0.5]], width: 0.034, part: 'arrow' },
    { fill: [[0.95, 0.5], [0.82, 0.57], [0.85, 0.5], [0.82, 0.43]], weight: 1.6, part: 'arrow' },
    ...[0.12, 0.17].flatMap((x) => [
      { line: [[x, 0.5], [x - 0.07, 0.58]] as const, width: 0.026, part: 'arrow' },
      { line: [[x, 0.5], [x - 0.07, 0.42]] as const, width: 0.026, part: 'arrow' },
    ]),
  ],
  motion: [
    { kind: 'bob', part: 'arrow', seconds: 1.6, x: 0.025 },
    { kind: 'rock', seconds: 4, degrees: 8 },
  ],
};
