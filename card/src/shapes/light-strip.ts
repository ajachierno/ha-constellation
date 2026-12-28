import { around, rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

const HALF = 0.075;
const bend = (centre: XY, radius: number, from: number, to: number): XY[] =>
  Array.from({ length: 13 }, (_, i) => around(centre, radius, from + ((to - from) * i) / 12));
/** One edge of the strip, which snakes down from the top left. */
const edge = (off: number): XY[] => [
  [0.05, 0.8 + off],
  ...bend([0.73, 0.65], 0.15 + off, 90, -90),
  ...bend([0.27, 0.35], 0.15 - off, 90, 270),
  [0.95, 0.2 + off],
];
const leds: readonly XY[] = [[0.18, 0.8], [0.42, 0.8], [0.66, 0.8], [0.7, 0.5], [0.5, 0.5], [0.3, 0.5], [0.34, 0.2], [0.58, 0.2], [0.82, 0.2]];

export const lightStrip: Shape = {
  id: 'light-strip',
  label: 'Light strip',
  family: 'home',
  keywords: ['light strip', 'light strips', 'led strip', 'led strips', 'strip light', 'strip lights', 'led lights', 'string lights', 'under cabinet lights'],
  outline: [
    { line: [...edge(HALF), ...edge(-HALF).reverse(), [0.05, 0.8 + HALF]], width: 0.032 },
    ...leds.map(([x, y], i): Piece => ({ line: rounded(x - 0.028, y - 0.028, x + 0.028, y + 0.028, 0.01), width: 0.03, weight: 1.4, part: `led${i + 1}` })),
  ],
  motion: { kind: 'signal', parts: leds.map((_, i) => `led${i + 1}`), seconds: 3.2, low: 0.2 },
};
