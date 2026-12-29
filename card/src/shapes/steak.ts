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

const EDGE = curve([[0.06, 0.52], [0.11, 0.75], [0.28, 0.89], [0.52, 0.86], [0.76, 0.84], [0.94, 0.66], [0.92, 0.44], [0.76, 0.31], [0.63, 0.16], [0.43, 0.07], [0.22, 0.14], [0.1, 0.31]]);

export const steak: Shape = {
  id: 'steak',
  label: 'Steak',
  family: 'home',
  keywords: ['steak', 'steaks', 'steakhouse', 'ribeye', 'sirloin', 'filet mignon', 'medium rare', 'steak dinner'],
  outline: [
    { line: EDGE, width: 0.048 },
    // The rim of fat.
    { line: EDGE.map(([x, y]): XY => [0.5 + (x - 0.5) * 0.8, 0.5 + (y - 0.5) * 0.8]), width: 0.024 },
    // The bone, a T.
    { line: [[0.27, 0.74], [0.24, 0.67], [0.28, 0.62], [0.41, 0.6], [0.37, 0.34], [0.42, 0.29], [0.48, 0.33], [0.5, 0.6], [0.66, 0.62], [0.7, 0.67], [0.66, 0.73], [0.46, 0.69], [0.27, 0.74]], width: 0.034 },
    { line: [[0.6, 0.5], [0.7, 0.53]], width: 0.026 },
    { line: [[0.6, 0.4], [0.68, 0.43]], width: 0.026 },
    { line: [[0.24, 0.44], [0.29, 0.5]], width: 0.026 },
  ],
  motion: { kind: 'rock', seconds: 3.2, degrees: 9 },
};
