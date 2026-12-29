import { disc } from './draw';
import type { Piece, Shape } from './shape';

const person = (x: number): Piece[] => [
  { arc: [x, 0.27, 0.085, 0, 360], width: 0.034 },
  { arc: [x, 0.03, 0.14, 0, 180], width: 0.036 },
];
const board = (left: number, bottom: number, right: number, top: number, width: number, part: string): Piece => ({
  line: [[left, bottom], [left, top], [right, top], [right, bottom], [left, bottom]],
  width,
  part,
});

/** Two people in a crowd, holding signs up. */
export const protestSign: Shape = {
  id: 'protest-sign',
  label: 'Protest signs',
  family: 'media',
  keywords: ['protest', 'protests', 'protester', 'protesters', 'protesting', 'demonstrators', 'picket line', 'on strike', 'labor strike', 'activist', 'activists', 'civil rights'],
  weak: ['demonstration', 'demonstrations'],
  outline: [
    board(0.27, 0.55, 0.73, 0.96, 0.045, 'big'),
    { line: [[0.5, 0.88], [0.5, 0.71]], width: 0.055, weight: 1.4, part: 'big' },
    { fill: disc(0.5, 0.635, 0.034), weight: 1.6, part: 'big' },
    { line: [[0.5, 0.55], [0.5, 0.06]], width: 0.034, part: 'big' },
    board(0.03, 0.55, 0.2, 0.77, 0.034, 'small'),
    { line: [[0.115, 0.55], [0.115, 0.1]], width: 0.028, part: 'small' },
    board(0.8, 0.55, 0.97, 0.77, 0.034, 'small'),
    { line: [[0.885, 0.55], [0.885, 0.1]], width: 0.028, part: 'small' },
    ...person(0.31),
    ...person(0.69),
  ],
  motion: [
    { kind: 'bob', part: 'big', seconds: 1.6, y: 0.025 },
    { kind: 'bob', part: 'small', seconds: 1.6, y: -0.025 },
  ],
};
