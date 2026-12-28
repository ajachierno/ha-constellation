import type { Shape } from './shape';

export const cheese: Shape = {
  id: 'cheese',
  label: 'Cheese',
  family: 'home',
  keywords: ['cheese', 'cheeses', 'cheddar', 'mozzarella', 'parmesan'],
  outline: [
    // The top of the wedge with its curved rind, then the side with the holes.
    { line: [[0.05, 0.48], [0.62, 0.86], [0.75, 0.81], [0.86, 0.72], [0.92, 0.61], [0.95, 0.48], [0.05, 0.48]], width: 0.042 },
    { line: [[0.05, 0.48], [0.05, 0.12], [0.95, 0.12], [0.95, 0.48]], width: 0.045 },
    { arc: [0.28, 0.29, 0.075, 0, 360], width: 0.032 },
    { arc: [0.54, 0.34, 0.055, 0, 360], width: 0.03 },
    { arc: [0.76, 0.25, 0.085, 0, 360], width: 0.032 },
    { arc: [0.66, 0.64, 0.075, 0, 360], ry: 0.05, width: 0.028 },
  ],
  motion: { kind: 'sway', seconds: 6, degrees: 30 },
};
