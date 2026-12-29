import { disc, mirrored } from './draw';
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

export const bull: Shape = {
  id: 'bull',
  label: 'Bull',
  family: 'money',
  keywords: ['bull', 'bulls', 'bull market', 'bull markets', 'bull run', 'bullish', 'market rally', 'stocks are up', 'rodeo'],
  except: ['pit bull', 'pit bulls', 'red bull', 'chicago bulls', 'bull shark', 'bull sharks'],
  outline: [
    ...mirrored(smooth([[0.5, 0.77], [0.38, 0.74], [0.33, 0.58], [0.38, 0.4], [0.35, 0.24], [0.4, 0.1], [0.5, 0.07]]), { width: 0.042 }),
    // Horns, the lower edge and then the upper, and ears under them.
    ...mirrored(smooth([[0.34, 0.62], [0.17, 0.62], [0.04, 0.74], [0.06, 0.96]]), { width: 0.038 }),
    ...mirrored(smooth([[0.06, 0.96], [0.12, 0.82], [0.23, 0.75], [0.37, 0.74]]), { width: 0.038 }),
    ...mirrored(smooth([[0.34, 0.54], [0.21, 0.54], [0.12, 0.45], [0.24, 0.42], [0.35, 0.47]]), { width: 0.032 }),
    // Eyes under a frown.
    ...mirrored([[0.39, 0.6], [0.47, 0.54]], { width: 0.03 }),
    { fill: disc(0.42, 0.52, 0.026), weight: 2.4 },
    { fill: disc(0.58, 0.52, 0.026), weight: 2.4 },
    // The muzzle, with a ring through the nose.
    { arc: [0.5, 0.22, 0.14, 15, 165], ry: 0.1, width: 0.028 },
    { fill: disc(0.43, 0.22, 0.024), weight: 2 },
    { fill: disc(0.57, 0.22, 0.024), weight: 2 },
    { arc: [0.5, 0.175, 0.05, 130, 410], width: 0.022, weight: 1.5 },
  ],
  motion: { kind: 'rock', seconds: 3.2, degrees: 8 },
};
