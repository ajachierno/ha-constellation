import { disc } from './draw';
import type { Shape, XY } from './shape';

/** A smooth curve through the points given. */
const smooth = (points: readonly XY[]): XY[] => {
  const at = (i: number): XY => points[Math.min(points.length - 1, Math.max(0, i))]!;
  const curve = Array.from({ length: (points.length - 1) * 6 }, (_, k): XY => {
    const [i, t] = [Math.floor(k / 6), (k % 6) / 6];
    const along = (axis: 0 | 1): number => {
      const [a, b, c, d] = [at(i - 1)[axis], at(i)[axis], at(i + 1)[axis], at(i + 2)[axis]];
      return b + (t / 2) * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
    };
    return [along(0), along(1)];
  });
  return [...curve, at(points.length - 1)];
};

export const bear: Shape = {
  id: 'bear',
  label: 'Bear',
  family: 'money',
  keywords: ['bear', 'bears', 'grizzly', 'grizzly bear', 'polar bear', 'polar bears', 'black bear', 'bear market', 'bearish', 'stocks are down'],
  except: ['bear with me', 'bear in mind', 'bear with us', 'gummy bear', 'gummy bears', 'chicago bears', 'bear the', 'bear left', 'bear right'],
  outline: [
    // Walking to the left: the brow, the ear, the hump of the shoulders and the back.
    { line: smooth([[0.03, 0.47], [0.1, 0.57], [0.18, 0.66]]), width: 0.042 },
    { line: smooth([[0.18, 0.66], [0.19, 0.76], [0.26, 0.77], [0.29, 0.69]]), width: 0.038 },
    { line: smooth([[0.29, 0.69], [0.43, 0.83], [0.6, 0.77], [0.8, 0.77], [0.94, 0.63], [0.96, 0.42], [0.93, 0.27], [0.95, 0.13]]), width: 0.042 },
    // The hind leg, the belly and the front leg.
    { line: smooth([[0.95, 0.13], [0.86, 0.12], [0.77, 0.13], [0.79, 0.25], [0.72, 0.38], [0.6, 0.36], [0.49, 0.35]]), width: 0.042 },
    { line: smooth([[0.49, 0.35], [0.46, 0.24], [0.46, 0.13], [0.37, 0.12], [0.28, 0.13], [0.31, 0.27], [0.28, 0.4]]), width: 0.042 },
    { line: smooth([[0.28, 0.4], [0.19, 0.4], [0.07, 0.38], [0.03, 0.47]]), width: 0.042 },
    // The legs on the far side.
    { line: smooth([[0.5, 0.33], [0.55, 0.22], [0.56, 0.17], [0.47, 0.16]]), width: 0.028 },
    { line: smooth([[0.71, 0.36], [0.69, 0.25], [0.67, 0.17], [0.76, 0.16]]), width: 0.028 },
    { fill: disc(0.155, 0.555, 0.024), weight: 2.6 },
    { fill: disc(0.05, 0.47, 0.03), weight: 2.6 },
  ],
  motion: { kind: 'rock', seconds: 3.4, degrees: 5 },
};
