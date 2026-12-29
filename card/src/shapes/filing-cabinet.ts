import type { Piece, Shape } from './shape';

const drawer = (bottom: number, part?: string): Piece[] => [
  { line: [[0.16, bottom], [0.64, bottom], [0.64, bottom + 0.23], [0.16, bottom + 0.23], [0.16, bottom]], width: 0.03, part },
  { line: [[0.33, bottom + 0.14], [0.47, bottom + 0.14], [0.47, bottom + 0.19], [0.33, bottom + 0.19], [0.33, bottom + 0.14]], width: 0.016, part },
  { line: [[0.32, bottom + 0.06], [0.48, bottom + 0.06]], width: 0.036, part },
];

export const filingCabinet: Shape = {
  id: 'filing-cabinet',
  label: 'Filing cabinet',
  family: 'tools',
  keywords: ['filing cabinet', 'filing cabinets', 'file cabinet', 'file cabinets', 'file drawer', 'filing system', 'paper files', 'paper records'],
  outline: [
    { line: [[0.1, 0.04], [0.7, 0.04], [0.7, 0.87], [0.1, 0.87], [0.1, 0.04]], width: 0.045, weight: 1.2 },
    { line: [[0.1, 0.87], [0.28, 0.96], [0.88, 0.96], [0.7, 0.87]], width: 0.036 },
    { line: [[0.88, 0.96], [0.88, 0.13], [0.7, 0.04]], width: 0.036 },
    ...drawer(0.6),
    ...drawer(0.34, 'drawer'),
    ...drawer(0.08),
  ],
  motion: { kind: 'sway', seconds: 5, degrees: 20 },
};
