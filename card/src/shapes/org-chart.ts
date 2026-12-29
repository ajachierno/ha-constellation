import type { Piece, Shape } from './shape';

/** A box with a person in it. */
const card = (x: number, bottom: number, part: string): Piece[] => [
  { line: [[x - 0.14, bottom], [x + 0.14, bottom], [x + 0.14, bottom + 0.3], [x - 0.14, bottom + 0.3], [x - 0.14, bottom]], width: 0.036, part },
  { arc: [x, bottom + 0.2, 0.042, 0, 360], width: 0.026, part },
  { arc: [x, bottom + 0.055, 0.078, 0, 180], width: 0.026, part },
];

export const orgChart: Shape = {
  id: 'org-chart',
  label: 'Org chart',
  family: 'data',
  keywords: ['org chart', 'org charts', 'organization chart', 'organizational chart', 'chain of command', 'hierarchy', 'direct reports', 'reporting structure', 'team structure', 'company structure'],
  outline: [
    ...card(0.5, 0.66, 'top'),
    { line: [[0.5, 0.66], [0.5, 0.36]], width: 0.03, part: 'lines' },
    { line: [[0.17, 0.36], [0.17, 0.51], [0.83, 0.51], [0.83, 0.36]], width: 0.03, part: 'lines' },
    ...card(0.17, 0.06, 'team'),
    ...card(0.5, 0.06, 'team'),
    ...card(0.83, 0.06, 'team'),
  ],
  motion: { kind: 'signal', parts: ['top', 'lines', 'team'], seconds: 3, low: 0.35 },
};
