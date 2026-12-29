import { disc, rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

/** The word on the banner: the left edge of each letter, then its strokes in a box one unit wide and high. */
const LETTERS: readonly (readonly [number, readonly XY[]])[] = [
  [0.32, [[0, 0], [0, 1], [1, 0], [1, 1]]],
  [0.47, [[1, 1], [0, 1], [0, 0.5], [0.8, 0.5], [0, 0.5], [0, 0], [1, 0]]],
  [0.61, [[0, 1], [0.25, 0], [0.5, 0.7], [0.75, 0], [1, 1]]],
  [0.77, [[1, 1], [0, 1], [0, 0.5], [1, 0.5], [1, 0], [0, 0]]],
];
const word = LETTERS.map(([left, line]): Piece => ({
  line: line.map(([x, y]): XY => [left + x * 0.1, 0.285 + y * 0.11]),
  width: 0.026,
  weight: 1.3,
}));

/** A newsreader on a screen, with a banner across the foot of the picture. */
export const breakingNews: Shape = {
  id: 'breaking-news',
  label: 'Breaking news',
  family: 'media',
  keywords: ['breaking news', 'news alert', 'news alerts', 'news update', 'latest news', 'top stories', 'top story', 'news channel', 'news briefing', 'developing story'],
  outline: [
    { line: rounded(0.04, 0.2, 0.96, 0.95, 0.05), width: 0.045 },
    { line: [[0.3, 0.06], [0.7, 0.06]], width: 0.045 },
    { line: [[0.5, 0.2], [0.5, 0.06]], width: 0.045 },
    // The newsreader.
    { arc: [0.5, 0.77, 0.09, 0, 360], width: 0.032 },
    { arc: [0.5, 0.48, 0.21, 0, 180], ry: 0.16, width: 0.032 },
    // The banner, with a light at its head.
    { line: [[0.04, 0.48], [0.96, 0.48]], width: 0.035 },
    { line: [[0.25, 0.48], [0.25, 0.2]], width: 0.026 },
    { fill: disc(0.15, 0.34, 0.052), weight: 1.6, part: 'live' },
    ...word,
  ],
  motion: { kind: 'pulse', part: 'live', centre: [0.15, 0.34], seconds: 1.2, amount: 0.3 },
};
