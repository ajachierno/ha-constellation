import { rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

/** Figures in a box one wide and two high. */
const FIGURES: Readonly<Record<string, readonly XY[]>> = {
  1: [[0.15, 1.6], [0.55, 2], [0.55, 0]],
  2: [[0, 2], [1, 2], [1, 1], [0, 1], [0, 0], [1, 0]],
  3: [[0, 2], [1, 2], [1, 1], [0.2, 1], [1, 1], [1, 0], [0, 0]],
  4: [[0, 2], [0, 1], [1, 1], [1, 2], [1, 0]],
  6: [[1, 2], [0, 2], [0, 0], [1, 0], [1, 1], [0, 1]],
  7: [[0, 2], [1, 2], [0.4, 0]],
};
const figure = (name: string, x: number, y: number): Piece => ({
  line: FIGURES[name]!.map(([a, b]): XY => [x + a * 0.1, y + b * 0.1]),
  width: 0.034,
  weight: 1.2,
});
/** A strip of the board: two figures, a point and a third. */
const strip = (y: number, [a, b, c]: readonly [string, string, string]): Piece[] => [
  { line: rounded(0.02, y - 0.2, 0.98, y + 0.2, 0.04), width: 0.036 },
  figure(a, 0.4, y - 0.1),
  figure(b, 0.56, y - 0.1),
  { line: [[0.7, y - 0.1], [0.725, y - 0.1]], width: 0.034, weight: 2 },
  figure(c, 0.78, y - 0.1),
];
const up: XY[] = [[0.1, 0.65], [0.2, 0.83], [0.3, 0.65], [0.1, 0.65]];
const down: XY[] = [[0.1, 0.35], [0.2, 0.17], [0.3, 0.35], [0.1, 0.35]];

export const ticker: Shape = {
  id: 'ticker',
  label: 'Stock ticker',
  family: 'money',
  keywords: ['stock ticker', 'ticker', 'ticker symbol', 'stock price', 'stock prices', 'share price', 'share prices', 'dow jones', 'the dow', 'nasdaq', 's&p 500'],
  outline: [
    ...strip(0.74, ['4', '2', '6']),
    ...strip(0.26, ['1', '7', '3']),
    { line: up, width: 0.03, part: 'up' },
    { fill: up.slice(0, 3), part: 'up' },
    { line: down, width: 0.03, part: 'down' },
    { fill: down.slice(0, 3), part: 'down' },
  ],
  motion: { kind: 'signal', parts: ['up', 'down'], seconds: 2.4, low: 0.2 },
};
