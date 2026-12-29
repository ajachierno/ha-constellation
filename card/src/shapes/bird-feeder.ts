import { disc } from './draw';
import type { Piece, Shape, XY } from './shape';

/** A smooth curve through the points given. */
const smooth = (points: readonly XY[]): XY[] =>
  points.slice(1).flatMap((end, i) => {
    const [before, start, after] = [points[i - 1] ?? points[i]!, points[i]!, points[i + 2] ?? end];
    return Array.from({ length: 7 }, (_, k): XY => {
      const t = k / 6;
      const along = (axis: 0 | 1): number => {
        const [a, b, c, d] = [before[axis], start[axis], end[axis], after[axis]];
        return b + (t / 2) * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
      };
      return [along(0), along(1)];
    }).slice(i ? 1 : 0);
  });

export const birdFeeder: Shape = {
  id: 'bird-feeder',
  label: 'Bird feeder',
  family: 'home',
  keywords: ['bird feeder', 'bird feeders', 'bird seed', 'birdseed', 'hummingbird feeder', 'hummingbird feeders', 'feed the birds', 'feeding the birds', 'suet'],
  outline: [
    // The hook and the roof.
    { arc: [0.42, 0.94, 0.045, 0, 360], width: 0.026 },
    { line: [[0.42, 0.9], [0.12, 0.7], [0.72, 0.7], [0.42, 0.9]], width: 0.044 },
    // The clear tube, part full of seed.
    { line: [[0.25, 0.7], [0.25, 0.2]], width: 0.036 },
    { line: [[0.59, 0.7], [0.59, 0.2]], width: 0.036 },
    { line: smooth([[0.25, 0.5], [0.34, 0.54], [0.45, 0.49], [0.59, 0.53]]), width: 0.026 },
    ...([[0.33, 0.44], [0.43, 0.41], [0.52, 0.45], [0.33, 0.33], [0.43, 0.3], [0.52, 0.34]] as const).map(([x, y]): Piece => ({ fill: disc(x, y, 0.02) })),
    // The tray.
    { line: [[0.05, 0.24], [0.08, 0.14], [0.92, 0.14], [0.95, 0.24]], width: 0.042 },
    // A visitor.
    { line: smooth([[0.66, 0.36], [0.71, 0.43], [0.79, 0.41], [0.86, 0.33], [0.97, 0.34], [0.88, 0.24], [0.77, 0.2], [0.7, 0.27], [0.7, 0.34], [0.66, 0.36]]), width: 0.03, part: 'bird' },
    { fill: disc(0.735, 0.37, 0.015), part: 'bird' },
  ],
  motion: [
    { kind: 'rock', seconds: 3.4, degrees: 5 },
    { kind: 'bob', part: 'bird', seconds: 1.4, y: 0.012 },
  ],
};
