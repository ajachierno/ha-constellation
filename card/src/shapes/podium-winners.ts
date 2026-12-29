import type { Piece, Shape } from './shape';

/** Head and shoulders of someone who stands at `x` on a step `y` high. */
const winner = (x: number, y: number, part?: string): Piece[] => [
  { arc: [x, y + 0.23, 0.055, 0, 360], width: 0.032, part },
  { arc: [x, y + 0.02, 0.1, 0, 180], ry: 0.13, width: 0.034, part },
];

export const podiumWinners: Shape = {
  id: 'podium-winners',
  label: 'Winners podium',
  family: 'good news',
  keywords: ['winners podium', 'gold medalist', 'medal ceremony', 'award ceremony', 'awards ceremony', 'won the race', 'third place'],
  outline: [
    { line: [[0.03, 0.05], [0.03, 0.36], [0.34, 0.36]], width: 0.042 },
    { line: [[0.34, 0.05], [0.34, 0.52], [0.66, 0.52], [0.66, 0.05]], width: 0.042 },
    { line: [[0.66, 0.27], [0.97, 0.27], [0.97, 0.05], [0.03, 0.05]], width: 0.042 },
    // One, two and three.
    { line: [[0.455, 0.375], [0.505, 0.42], [0.505, 0.18]], width: 0.036, weight: 1.3 },
    { line: [[0.135, 0.265], [0.185, 0.29], [0.235, 0.26], [0.225, 0.21], [0.135, 0.12], [0.24, 0.12]], width: 0.028, weight: 1.3 },
    { line: [[0.775, 0.215], [0.855, 0.215], [0.81, 0.17], [0.855, 0.145], [0.85, 0.11], [0.81, 0.095], [0.77, 0.11]], width: 0.024, weight: 1.3 },
    ...winner(0.5, 0.55, 'first'),
    // Arms up.
    { line: [[0.41, 0.64], [0.32, 0.86]], width: 0.034, part: 'first' },
    { line: [[0.59, 0.64], [0.68, 0.86]], width: 0.034, part: 'first' },
    ...winner(0.18, 0.39),
    ...winner(0.82, 0.3),
  ],
  motion: { kind: 'bob', part: 'first', seconds: 1.4, y: 0.03 },
};
