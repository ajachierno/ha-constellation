import type { Shape } from './shape';

export const cross: Shape = {
  id: 'cross',
  label: 'Cross mark',
  family: 'warning',
  keywords: ['cancelled', 'canceled', 'declined', 'rejected', 'denied', 'incorrect'],
  weak: ['wrong', 'invalid'],
  outline: [
    { line: [[0.13, 0.87], [0.87, 0.13]], width: 0.12 },
    { line: [[0.87, 0.87], [0.13, 0.13]], width: 0.12 },
  ],
  motion: { kind: 'pulse', seconds: 2.8, amount: 0.05 },
};
