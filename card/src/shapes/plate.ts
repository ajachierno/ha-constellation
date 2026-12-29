import type { Shape } from './shape';

export const plate: Shape = {
  id: 'plate',
  label: 'Dinner plate',
  family: 'home',
  keywords: ['plate', 'plates', 'dinner plate', 'dinner plates', 'paper plates', 'set the table', 'table is set', 'place setting', 'crockery', 'dinnerware'],
  except: ['plate tectonics', 'home plate', 'hot plate', 'wall plate', 'weight plates', 'on your plate', 'full plate'],
  outline: [
    { arc: [0.5, 0.5, 0.31, 0, 360], width: 0.045, weight: 1.2 },
    { arc: [0.5, 0.5, 0.2, 0, 360], width: 0.028 },
    { arc: [0.5, 0.5, 0.13, 110, 165], width: 0.02 },
    // The fork.
    ...[0.02, 0.075, 0.13].map((x) => ({ line: [[x, 0.84], [x, 0.68]] as const, width: 0.024 })),
    { line: [[0.02, 0.68], [0.035, 0.62], [0.075, 0.6], [0.115, 0.62], [0.13, 0.68]], width: 0.026 },
    { line: [[0.075, 0.6], [0.075, 0.16]], width: 0.036 },
    // The knife.
    { line: [[0.9, 0.46], [0.9, 0.84], [0.95, 0.79], [0.975, 0.68], [0.975, 0.46], [0.9, 0.46]], width: 0.028 },
    { line: [[0.925, 0.46], [0.925, 0.16]], width: 0.036 },
  ],
  motion: { kind: 'pulse', seconds: 2.8, amount: 0.05 },
};
