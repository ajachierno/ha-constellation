import { mirrored } from './draw';
import type { Piece, Shape } from './shape';

const seat = (left: number, right: number, low: number, part: string): Piece[] => [
  { line: [[left, 0.9], [left, low]], width: 0.022, part },
  { line: [[right, 0.9], [right, low]], width: 0.022, part },
  { line: [[left - 0.025, low], [right + 0.025, low]], width: 0.055, weight: 1.5, part },
];

export const swing: Shape = {
  id: 'swing',
  label: 'Swing set',
  family: 'good news',
  keywords: ['swing set', 'swing sets', 'swingset', 'playground', 'playgrounds', 'tire swing', 'on the swings', 'jungle gym'],
  outline: [
    // The frame, a pair of legs at each end.
    { line: [[0.13, 0.9], [0.87, 0.9]], width: 0.05 },
    ...mirrored([[0.14, 0.9], [0.03, 0.06]], { width: 0.044 }),
    ...mirrored([[0.14, 0.9], [0.25, 0.06]], { width: 0.044 }),
    ...mirrored([[0.085, 0.48], [0.195, 0.48]], { width: 0.028 }),
    ...seat(0.3, 0.44, 0.32, 'swing1'),
    ...seat(0.56, 0.7, 0.32, 'swing2'),
  ],
  motion: [
    { kind: 'flap', part: 'swing1', hinge: 0.9, seconds: 2.4, degrees: 42 },
    { kind: 'flap', part: 'swing2', hinge: 0.9, seconds: 3, degrees: 42 },
  ],
};
