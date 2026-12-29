import type { Piece, Shape } from './shape';

const post = (x: number, bottom: number, top: number): Piece => ({ line: [[x, bottom], [x, top]], width: 0.026 });

/** A seat of government: a dome over a long building with columns. */
export const capitol: Shape = {
  id: 'capitol',
  label: 'Capitol building',
  family: 'travel',
  keywords: ['capitol', 'congress', 'senate', 'senator', 'senators', 'government', 'federal government', 'house of representatives', 'parliament', 'politics', 'lawmakers', 'legislation'],
  weak: ['political'],
  outline: [
    // The lantern and its mast.
    { line: [[0.5, 0.97], [0.5, 0.87]], width: 0.03 },
    { line: [[0.45, 0.78], [0.45, 0.87], [0.55, 0.87], [0.55, 0.78]], width: 0.028 },
    { arc: [0.5, 0.57, 0.2, 0, 180], ry: 0.21, width: 0.045 },
    { arc: [0.5, 0.57, 0.08, 0, 180], ry: 0.21, width: 0.02 },
    // The drum below the dome.
    { line: [[0.26, 0.57], [0.74, 0.57]], width: 0.04 },
    { line: [[0.3, 0.57], [0.3, 0.42]], width: 0.034 },
    { line: [[0.7, 0.57], [0.7, 0.42]], width: 0.034 },
    ...[0.4, 0.5, 0.6].map((x) => post(x, 0.44, 0.56)),
    // The long building.
    { line: [[0.05, 0.13], [0.05, 0.41], [0.95, 0.41], [0.95, 0.13]], width: 0.042 },
    ...[0.16, 0.27, 0.38, 0.5, 0.62, 0.73, 0.84].map((x) => post(x, 0.14, 0.34)),
    { line: [[0.05, 0.13], [0.95, 0.13]], width: 0.036 },
    { line: [[0.02, 0.05], [0.98, 0.05]], width: 0.045 },
  ],
  motion: { kind: 'sway', seconds: 6, degrees: 30 },
  depth: 0.14,
};
