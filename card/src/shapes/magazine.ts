import type { Piece, Shape, XY } from './shape';

/** The title, letter by letter: left edge, then its strokes in a box one unit wide and high. */
const LETTERS: readonly (readonly [number, readonly XY[]])[] = [
  [0.2, [[0, 0], [0, 1], [0.5, 0.35], [1, 1], [1, 0]]],
  [0.4, [[0, 0], [0.5, 1], [1, 0], [0.8, 0.4], [0.2, 0.4]]],
  [0.6, [[1, 0.85], [0.7, 1], [0.25, 1], [0, 0.7], [0, 0.3], [0.25, 0], [1, 0], [1, 0.45], [0.6, 0.45]]],
];
const title = LETTERS.map(([left, line]): Piece => ({
  line: line.map(([x, y]): XY => [left + x * 0.14, 0.75 + y * 0.13]),
  width: 0.032,
  weight: 1.3,
}));

/** A glossy cover: a title, a portrait and a few lines beside it. */
export const magazine: Shape = {
  id: 'magazine',
  label: 'Magazine',
  family: 'media',
  keywords: ['magazine', 'magazines', 'magazine article', 'magazine cover', 'magazine subscription', 'celebrity news', 'celebrity gossip', 'tabloid', 'tabloids'],
  outline: [
    { line: [[0.12, 0.05], [0.12, 0.95], [0.82, 0.95], [0.82, 0.05], [0.12, 0.05]], width: 0.045 },
    // The pages behind the cover.
    { line: [[0.82, 0.91], [0.89, 0.88], [0.89, 0.02], [0.82, 0.05]], width: 0.028 },
    ...title,
    // The portrait.
    { arc: [0.56, 0.49, 0.11, 0, 360], width: 0.034 },
    { arc: [0.56, 0.05, 0.2, 0, 180], ry: 0.27, width: 0.034 },
    { line: [[0.2, 0.62], [0.37, 0.62]], width: 0.026 },
    { line: [[0.2, 0.52], [0.34, 0.52]], width: 0.026 },
    { line: [[0.2, 0.42], [0.37, 0.42]], width: 0.026 },
  ],
  motion: { kind: 'sway', seconds: 5, degrees: 30 },
};
