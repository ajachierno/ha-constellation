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

export const bellPepper: Shape = {
  id: 'bell-pepper',
  label: 'Bell pepper',
  family: 'home',
  keywords: ['bell pepper', 'bell peppers', 'red pepper', 'green pepper', 'green peppers', 'red peppers', 'stuffed peppers', 'sweet peppers'],
  except: ['red pepper flakes'],
  outline: [
    { line: curve([[0.5, 0.7], [0.37, 0.77], [0.19, 0.75], [0.09, 0.6], [0.11, 0.38], [0.18, 0.17], [0.29, 0.07], [0.39, 0.1], [0.5, 0.05], [0.61, 0.1], [0.71, 0.07], [0.82, 0.17], [0.89, 0.38], [0.91, 0.6], [0.81, 0.75], [0.63, 0.77]]), width: 0.046 },
    // The folds between the lobes.
    ...mirrored([[0.41, 0.66], [0.35, 0.56], [0.33, 0.42], [0.35, 0.26], [0.39, 0.12]], { width: 0.032 }),
    // The stalk.
    { line: [[0.46, 0.72], [0.45, 0.83], [0.37, 0.92], [0.45, 0.96], [0.54, 0.87], [0.55, 0.72]], width: 0.038 },
    { line: [[0.35, 0.72], [0.42, 0.7], [0.5, 0.67], [0.58, 0.7], [0.65, 0.72]], width: 0.034 },
    { arc: [0.5, 0.45, 0.32, 150, 200], width: 0.026 },
  ],
  motion: { kind: 'rock', seconds: 3, degrees: 10 },
};
