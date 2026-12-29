import type { Shape, XY } from './shape';

/** A smooth line through every point. */
const curve = (points: readonly XY[]): XY[] =>
  points.slice(1).flatMap((p2, i) => {
    const p1 = points[i]!;
    const [p0, p3] = [points[i - 1] ?? p1, points[i + 2] ?? p2];
    const mix = (k: 0 | 1, t: number) =>
      0.5 * (2 * p1[k] + (p2[k] - p0[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t ** 2 + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * t ** 3);
    return (i ? [0.25, 0.5, 0.75, 1] : [0, 0.25, 0.5, 0.75, 1]).map((t): XY => [mix(0, t), mix(1, t)]);
  });

export const liver: Shape = {
  id: 'liver',
  label: 'Liver',
  family: 'data',
  keywords: ['liver', 'livers', 'hepatitis', 'gallbladder', 'gallstones', 'cirrhosis'],
  except: ['chicken liver', 'chicken livers', 'liver and onions'],
  outline: [
    // The big lobe on one side, running out to a point on the other.
    {
      line: curve([
        [0.05, 0.42], [0.06, 0.62], [0.15, 0.79], [0.31, 0.86], [0.46, 0.81], [0.56, 0.76], [0.7, 0.8], [0.86, 0.79],
        [0.96, 0.72], [0.93, 0.63], [0.8, 0.55], [0.66, 0.48], [0.54, 0.43], [0.42, 0.33], [0.3, 0.2], [0.17, 0.15], [0.07, 0.24], [0.05, 0.42],
      ]),
      width: 0.047,
    },
    // Where the lobes meet.
    { line: curve([[0.56, 0.76], [0.58, 0.6], [0.54, 0.43]]), width: 0.034 },
    // The gallbladder under it.
    { line: curve([[0.43, 0.34], [0.42, 0.22], [0.48, 0.14], [0.55, 0.18], [0.55, 0.28], [0.5, 0.4]]), width: 0.036 },
    // The light on it.
    { line: curve([[0.15, 0.5], [0.17, 0.63], [0.27, 0.73]]), width: 0.028 },
  ],
  motion: { kind: 'pulse', seconds: 3, amount: 0.06 },
};
