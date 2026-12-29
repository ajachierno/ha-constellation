import { around, rounded } from './draw';
import type { Shape } from './shape';

export const airFryer: Shape = {
  id: 'air-fryer',
  label: 'Air fryer',
  family: 'home',
  keywords: ['air fryer', 'air fryers', 'air fry', 'air fried', 'air frying', 'fryer basket', 'crispy', 'chicken nuggets', 'tater tots', 'shake the basket'],
  outline: [
    // The body, wide at the middle, on two feet.
    { line: [[0.3, 0.95], [0.18, 0.9], [0.1, 0.78], [0.06, 0.58], [0.07, 0.36], [0.12, 0.18], [0.2, 0.1], [0.8, 0.1], [0.88, 0.18], [0.93, 0.36], [0.94, 0.58], [0.9, 0.78], [0.82, 0.9], [0.7, 0.95], [0.3, 0.95]], width: 0.046, weight: 1.1 },
    { line: [[0.25, 0.1], [0.25, 0.04]], width: 0.046 },
    { line: [[0.75, 0.1], [0.75, 0.04]], width: 0.046 },
    // The dial, with its settings round it.
    { arc: [0.5, 0.73, 0.085, 0, 360], width: 0.034 },
    { line: [[0.5, 0.73], [0.55, 0.78]], width: 0.026 },
    ...[30, 90, 150].map((turn) => ({ line: [around([0.5, 0.73], 0.135, turn), around([0.5, 0.73], 0.16, turn)], width: 0.024 })),
    // The seam of the drawer, and the handle that pulls it.
    { line: [[0.06, 0.53], [0.3, 0.5], [0.7, 0.5], [0.94, 0.53]], width: 0.034 },
    { line: rounded(0.41, 0.2, 0.59, 0.57, 0.06), width: 0.046, part: 'basket' },
    { line: [[0.41, 0.46], [0.59, 0.46]], width: 0.026, part: 'basket' },
  ],
  motion: { kind: 'bob', part: 'basket', seconds: 1.3, y: 0.02 },
};
