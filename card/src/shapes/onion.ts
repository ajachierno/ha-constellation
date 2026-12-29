import { mirrored } from './draw';
import type { Shape, XY } from './shape';

/** A soft closed curve through the points. */
const curve = (points: readonly XY[]): XY[] => {
  const at = (i: number) => points[(i + points.length) % points.length]!;
  const line = points.flatMap((_, i) => {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    const mix = (k: 0 | 1, t: number) =>
      b[k] + 0.5 * t * (c[k] - a[k] + t * (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k] + t * (3 * (b[k] - c[k]) + d[k] - a[k])));
    return [0, 0.2, 0.4, 0.6, 0.8].map((t): XY => [mix(0, t), mix(1, t)]);
  });
  return [...line, line[0]!];
};

export const onion: Shape = {
  id: 'onion',
  label: 'Onion',
  family: 'home',
  keywords: ['onion', 'onions', 'onion rings', 'red onion', 'green onions', 'chopped onion', 'shallot', 'shallots'],
  outline: [
    { line: curve([[0.5, 0.1], [0.28, 0.14], [0.11, 0.27], [0.08, 0.43], [0.19, 0.58], [0.36, 0.67], [0.44, 0.77], [0.41, 0.95], [0.5, 0.86], [0.59, 0.95], [0.56, 0.77], [0.64, 0.67], [0.81, 0.58], [0.92, 0.43], [0.89, 0.27], [0.72, 0.14]]), width: 0.045 },
    // The layers of skin.
    ...mirrored([[0.46, 0.72], [0.37, 0.61], [0.29, 0.5], [0.26, 0.38], [0.29, 0.25], [0.39, 0.13]], { width: 0.03 }),
    ...mirrored([[0.49, 0.7], [0.45, 0.55], [0.42, 0.4], [0.43, 0.25], [0.48, 0.12]], { width: 0.028 }),
    // Roots.
    { line: [[0.5, 0.1], [0.5, 0.02]], width: 0.026 },
    ...mirrored([[0.47, 0.1], [0.41, 0.03]], { width: 0.026 }),
  ],
  motion: { kind: 'sway', seconds: 3.2, degrees: 26 },
};
