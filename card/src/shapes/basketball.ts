import type { Shape } from './shape';

export const basketball: Shape = {
  id: 'basketball',
  label: 'Basketball',
  family: 'good news',
  keywords: ['basketball', 'basketball game', 'nba', 'slam dunk', 'march madness'],
  outline: [
    { arc: [0.5, 0.5, 0.45, 0, 360], width: 0.045 },
    { line: [[0.5, 0.05], [0.5, 0.95]], width: 0.032 },
    { line: [[0.05, 0.5], [0.95, 0.5]], width: 0.032 },
    { arc: [1.05, 0.5, 0.4, 126, 234], width: 0.032 },
    { arc: [-0.05, 0.5, 0.4, 54, -54], width: 0.032 },
  ],
  motion: [
    { kind: 'hands', pivot: [0.5, 0.5], turns: { '': 9 } },
    { kind: 'bob', seconds: 1.4, y: 0.04 },
  ],
};
