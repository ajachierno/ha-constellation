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

/** The bulb is drawn in the middle, then moved over to make room for the clove. */
const place = (points: readonly XY[]): XY[] => points.map(([x, y]) => [x * 0.88 - 0.05, y]);

export const garlic: Shape = {
  id: 'garlic',
  label: 'Garlic',
  family: 'home',
  keywords: ['garlic', 'garlic bread', 'clove of garlic', 'cloves of garlic', 'garlic clove', 'garlic cloves', 'minced garlic', 'garlic powder'],
  outline: [
    { line: place(curve([[0.5, 0.09], [0.4, 0.12], [0.26, 0.1], [0.12, 0.2], [0.09, 0.37], [0.2, 0.54], [0.36, 0.67], [0.43, 0.8], [0.43, 0.95], [0.57, 0.95], [0.57, 0.8], [0.64, 0.67], [0.8, 0.54], [0.91, 0.37], [0.88, 0.2], [0.74, 0.1], [0.6, 0.12]])), width: 0.045 },
    // The cloves inside.
    { line: place([[0.47, 0.76], [0.38, 0.6], [0.31, 0.45], [0.29, 0.3], [0.33, 0.18], [0.39, 0.12]]), width: 0.032 },
    { line: place([[0.53, 0.76], [0.62, 0.6], [0.69, 0.45], [0.71, 0.3], [0.67, 0.18], [0.61, 0.12]]), width: 0.032 },
    // One clove on its own.
    { line: curve([[0.8, 0.07], [0.75, 0.16], [0.79, 0.28], [0.9, 0.43], [0.95, 0.27], [0.96, 0.14], [0.9, 0.07]]), width: 0.04 },
    { line: [[0.88, 0.32], [0.87, 0.22], [0.88, 0.14]], width: 0.024 },
  ],
  motion: { kind: 'rock', seconds: 3.2, degrees: 9 },
};
