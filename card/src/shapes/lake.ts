import type { Piece, Shape, XY } from './shape';

const ripple = (y: number, from: number, to: number): Piece => ({
  line: Array.from({ length: 21 }, (_, i): XY => [from + ((to - from) * i) / 20, y + 0.012 * Math.sin((i / 20) * Math.PI * 4)]),
  width: 0.028,
  part: 'ripples',
});
const pine = (x: number, y: number, size: number): Piece[] => [
  { line: [[x, y + size], [x - size * 0.34, y + size * 0.22], [x + size * 0.34, y + size * 0.22], [x, y + size]], width: 0.03 },
  { line: [[x, y + size * 0.22], [x, y]], width: 0.032 },
];

/** Still water below the mountains. */
export const lake: Shape = {
  id: 'lake',
  label: 'Lake',
  family: 'travel',
  keywords: ['lake', 'lakes', 'lakeside', 'lakefront', 'lakeshore', 'great lakes', 'lake michigan', 'lake tahoe'],
  except: ['salt lake city', 'salt lake'],
  outline: [
    { arc: [0.5, 0.25, 0.47, 0, 360], ry: 0.2, width: 0.046 },
    // Mountains on the far shore, with snow on the higher one.
    { line: [[0.2, 0.47], [0.36, 0.72], [0.44, 0.62], [0.6, 0.92], [0.82, 0.47]], width: 0.042 },
    { line: [[0.52, 0.77], [0.57, 0.72], [0.61, 0.77], [0.67, 0.75]], width: 0.028 },
    ...pine(0.1, 0.42, 0.28),
    ...pine(0.91, 0.42, 0.24),
    ripple(0.34, 0.3, 0.62),
    ripple(0.25, 0.48, 0.84),
    ripple(0.24, 0.14, 0.36),
    ripple(0.14, 0.32, 0.64),
  ],
  motion: { kind: 'bob', part: 'ripples', seconds: 3.4, x: 0.025 },
};
