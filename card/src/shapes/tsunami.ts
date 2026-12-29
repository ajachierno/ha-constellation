import type { Piece, Shape } from './shape';

const house = (left: number, size: number): Piece[] => [
  { line: [[left, 0.06], [left, 0.06 + size * 0.6], [left + size, 0.06 + size * 0.6], [left + size, 0.06]], width: 0.03 },
  { line: [[left - 0.025, 0.05 + size * 0.6], [left + size / 2, 0.06 + size * 1.2], [left + size + 0.025, 0.05 + size * 0.6]], width: 0.032 },
];

/** One huge wave curling over small houses. */
export const tsunami: Shape = {
  id: 'tsunami',
  label: 'Tsunami',
  family: 'warning',
  keywords: ['tsunami', 'tsunamis', 'tsunami warning', 'tsunami watch', 'tidal wave', 'tidal waves'],
  outline: [
    // The back of the wave, and over the top to its tip.
    { line: [[0.03, 0.06], [0.07, 0.2], [0.1, 0.36], [0.123, 0.53]], width: 0.05, part: 'wave' },
    { arc: [0.48, 0.58, 0.36, 188, 12], width: 0.05, part: 'wave' },
    // Foam at the tip, and the hollow under it.
    { line: [[0.832, 0.655], [0.86, 0.55], [0.79, 0.61], [0.76, 0.51], [0.715, 0.6]], width: 0.036, part: 'wave' },
    { arc: [0.53, 0.49, 0.215, 31, 205], width: 0.042, part: 'wave' },
    { line: [[0.335, 0.4], [0.35, 0.25], [0.42, 0.13], [0.5, 0.06]], width: 0.042, part: 'wave' },
    // Lines along the water.
    { arc: [0.5, 0.54, 0.285, 65, 195], width: 0.026, part: 'wave' },
    { line: [[0.225, 0.4], [0.22, 0.25], [0.25, 0.12]], width: 0.026, part: 'wave' },
    { line: [[0.03, 0.06], [0.97, 0.06]], width: 0.042 },
    ...house(0.58, 0.14),
    ...house(0.79, 0.12),
  ],
  motion: { kind: 'bob', part: 'wave', seconds: 3, x: 0.025 },
};
