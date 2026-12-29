import { mirrored, rounded } from './draw';
import type { Shape } from './shape';

export const plunger: Shape = {
  id: 'plunger',
  label: 'Plunger',
  family: 'tools',
  keywords: ['plunger', 'plungers', 'clogged toilet', 'toilet is clogged', 'blocked toilet', 'clogged drain', 'drain is clogged', 'clogged sink', 'unclog'],
  outline: [
    // The stick.
    { line: rounded(0.46, 0.5, 0.54, 0.95, 0.035), width: 0.03 },
    // The rubber cup.
    { line: rounded(0.41, 0.42, 0.59, 0.5, 0.025), width: 0.034 },
    ...mirrored([[0.42, 0.42], [0.35, 0.4], [0.29, 0.35], [0.26, 0.27], [0.26, 0.15]], { width: 0.048 }),
    { line: rounded(0.18, 0.06, 0.82, 0.15, 0.04), width: 0.042 },
    { line: [[0.42, 0.34], [0.36, 0.3], [0.34, 0.23]], width: 0.026 },
  ],
  motion: { kind: 'bob', seconds: 1.8, y: 0.05 },
  depth: 0.14,
};
