import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

/** The title, letter by letter: left edge, then its strokes in a box one unit wide and high. */
const LETTERS: readonly (readonly [number, readonly XY[]])[] = [
  [0.14, [[0, 0], [0, 1], [1, 0], [1, 1]]],
  [0.3, [[1, 1], [0, 1], [0, 0.5], [0.8, 0.5], [0, 0.5], [0, 0], [1, 0]]],
  [0.45, [[0, 1], [0.25, 0], [0.5, 0.7], [0.75, 0], [1, 1]]],
  [0.63, [[1, 1], [0, 1], [0, 0.5], [1, 0.5], [1, 0], [0, 0]]],
];
const title = LETTERS.map(([left, line]): Piece => ({
  line: line.map(([x, y]): XY => [left + x * 0.11, 0.73 + y * 0.13]),
  width: 0.03,
  weight: 1.3,
}));
const text = (left: number, right: number, y: number): Piece => ({ line: [[left, y], [right, y]], width: 0.024 });

export const newspaper: Shape = {
  id: 'newspaper',
  label: 'Newspaper',
  family: 'media',
  keywords: ['newspaper', 'newspapers', 'headline', 'headlines', 'front page', 'news', 'news article', 'news articles', 'journalist', 'journalists'],
  except: ['good news', 'bad news'],
  outline: [
    // The front page, and the next one folded behind it.
    {
      line: [
        [0.82, 0.72], [0.82, 0.94], [0.05, 0.94], [0.05, 0.07], [0.885, 0.07],
        ...[290, 315, 340, 360].map((turn) => around([0.885, 0.135], 0.065, turn)),
        [0.95, 0.72], [0.82, 0.72],
      ],
      width: 0.042,
    },
    { line: [[0.82, 0.72], [0.82, 0.13], [0.885, 0.07]], width: 0.036 },
    ...title,
    { line: [[0.14, 0.37], [0.14, 0.63], [0.44, 0.63], [0.44, 0.37], [0.14, 0.37]], width: 0.028 },
    text(0.52, 0.74, 0.62),
    text(0.52, 0.74, 0.5),
    text(0.52, 0.74, 0.38),
    text(0.14, 0.74, 0.27),
    text(0.14, 0.74, 0.17),
  ],
  motion: { kind: 'sway', seconds: 5.5, degrees: 26 },
};
