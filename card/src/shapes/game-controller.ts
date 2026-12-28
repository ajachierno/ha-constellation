import { disc, mirrored } from './draw';
import type { Piece, Shape, XY } from './shape';

/** A curve through all the points. */
const smooth = (points: readonly XY[]): XY[] =>
  points.flatMap((b, i): XY[] => {
    const c = points[i + 1];
    if (!c) return [b];
    const a = points[i - 1] ?? b;
    const d = points[i + 2] ?? c;
    return [0, 0.25, 0.5, 0.75].map((t): XY => {
      const on = (k: 0 | 1) =>
        b[k] + 0.5 * t * (c[k] - a[k] + t * (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k] + t * (3 * (b[k] - c[k]) + d[k] - a[k])));
      return [on(0), on(1)];
    });
  });

const buttons = ([[0.72, 0.68], [0.8, 0.6], [0.72, 0.52], [0.64, 0.6]] as const).map(
  ([x, y], i): Piece => ({ fill: disc(x, y, 0.034), weight: 1.6, part: `button${i + 1}` }),
);

export const gameController: Shape = {
  id: 'game-controller',
  label: 'Game controller',
  family: 'media',
  keywords: [
    ...['game controller', 'video game', 'video games', 'gaming', 'gamer', 'game console'],
    ...['xbox', 'playstation', 'nintendo', 'nintendo switch'],
  ],
  weak: ['controller'],
  outline: [
    ...mirrored(
      smooth([[0.5, 0.77], [0.36, 0.77], [0.29, 0.81], [0.18, 0.79], [0.1, 0.68], [0.04, 0.45], [0.03, 0.27], [0.09, 0.18], [0.18, 0.21], [0.29, 0.36], [0.4, 0.39], [0.5, 0.39]]),
      { width: 0.045, weight: 1.2 },
    ),
    // The cross.
    { line: [[0.28, 0.51], [0.28, 0.69]], width: 0.05 },
    { line: [[0.19, 0.6], [0.37, 0.6]], width: 0.05 },
    ...buttons,
    { line: [[0.46, 0.66], [0.54, 0.66]], width: 0.028 },
  ],
  motion: { kind: 'signal', parts: ['button1', 'button2', 'button3', 'button4'], seconds: 1.8, low: 0.3 },
};
