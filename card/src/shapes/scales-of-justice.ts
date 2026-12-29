import type { Piece, Shape } from './shape';

const pan = (x: number, part: string): Piece[] => [
  { line: [[x - 0.17, 0.4], [x, 0.8], [x + 0.17, 0.4]], width: 0.026, part },
  { line: [[x - 0.19, 0.4], [x + 0.19, 0.4]], width: 0.04, part },
  { arc: [x, 0.4, 0.18, 180, 360], ry: 0.12, width: 0.04, part },
];

export const scalesOfJustice: Shape = {
  id: 'scales-of-justice',
  label: 'Scales of justice',
  family: 'data',
  keywords: ['scales of justice', 'justice', 'attorneys', 'legal advice', 'the law'],
  weak: ['legal', 'laws'],
  outline: [
    { line: [[0.5, 0.88], [0.5, 0.1]], width: 0.05 },
    { arc: [0.5, 0.92, 0.04, 0, 360], width: 0.034 },
    { line: [[0.21, 0.8], [0.79, 0.8]], width: 0.045 },
    { line: [[0.32, 0.05], [0.68, 0.05]], width: 0.055 },
    { line: [[0.38, 0.12], [0.62, 0.12]], width: 0.04 },
    ...pan(0.21, 'left'),
    ...pan(0.79, 'right'),
  ],
  motion: [
    { kind: 'bob', part: 'left', seconds: 3.2, y: 0.025 },
    { kind: 'bob', part: 'right', seconds: 3.2, y: -0.025 },
  ],
};
