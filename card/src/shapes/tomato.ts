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

export const tomato: Shape = {
  id: 'tomato',
  label: 'Tomato',
  family: 'home',
  keywords: ['tomato', 'tomatoes', 'cherry tomatoes', 'tomato sauce', 'tomato plant', 'tomato plants', 'sliced tomato'],
  outline: [
    { line: curve([[0.5, 0.74], [0.32, 0.79], [0.13, 0.68], [0.05, 0.46], [0.12, 0.23], [0.3, 0.08], [0.5, 0.05], [0.7, 0.08], [0.88, 0.23], [0.95, 0.46], [0.87, 0.68], [0.68, 0.79]]), width: 0.046 },
    // The green star and the stalk.
    { line: [[0.47, 0.78], [0.27, 0.86], [0.39, 0.73], [0.28, 0.58], [0.45, 0.67], [0.52, 0.5], [0.57, 0.67], [0.75, 0.6], [0.63, 0.73], [0.75, 0.87], [0.54, 0.78]], width: 0.038 },
    { line: [[0.5, 0.76], [0.5, 0.87], [0.55, 0.95]], width: 0.05 },
    { arc: [0.5, 0.42, 0.33, 180, 235], width: 0.028 },
  ],
  motion: { kind: 'rock', seconds: 3, degrees: 10 },
};
