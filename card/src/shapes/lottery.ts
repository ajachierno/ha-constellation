import type { Piece, Shape, XY } from './shape';

/** Figures in a box one wide and two high. */
const FIGURES: Readonly<Record<string, readonly XY[]>> = {
  1: [[0.15, 1.6], [0.55, 2], [0.55, 0]],
  2: [[0, 2], [1, 2], [1, 1], [0, 1], [0, 0], [1, 0]],
  3: [[0, 2], [1, 2], [1, 1], [0.2, 1], [1, 1], [1, 0], [0, 0]],
  4: [[0, 2], [0, 1], [1, 1], [1, 2], [1, 0]],
  7: [[0, 2], [1, 2], [0.4, 0]],
};
const ball = (x: number, y: number, number: string, part: string): Piece[] => [
  { arc: [x, y, 0.22, 0, 360], width: 0.042, part },
  ...[...number].map((name, i): Piece => ({
    line: FIGURES[name]!.map(([a, b]): XY => [x - 0.115 + i * 0.15 + a * 0.08, y - 0.09 + b * 0.09]),
    width: 0.036,
    weight: 1.3,
    part,
  })),
];

export const lottery: Shape = {
  id: 'lottery',
  label: 'Lottery balls',
  family: 'good news',
  keywords: ['lottery', 'lotto', 'lottery numbers', 'winning numbers', 'powerball', 'mega millions', 'jackpot', 'jackpots', 'lottery drawing', 'bingo'],
  outline: [...ball(0.5, 0.74, '42', 'top'), ...ball(0.26, 0.3, '17', 'left'), ...ball(0.74, 0.3, '23', 'right')],
  motion: [
    { kind: 'bob', part: 'top', seconds: 1.8, y: 0.025 },
    { kind: 'bob', part: 'left', seconds: 2.3, y: 0.02 },
    { kind: 'bob', part: 'right', seconds: 2.8, y: 0.02 },
  ],
};
