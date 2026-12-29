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

// One rope: up from the end at the lower left, over the middle, round both loops and back.
const half: XY[] = [[0.25, 0.13], [0.36, 0.33], [0.5, 0.5], [0.63, 0.67], [0.75, 0.83], [0.89, 0.82], [0.96, 0.65], [0.91, 0.41], [0.75, 0.24], [0.6, 0.18]];
const rope = curve([...half, ...half.slice().reverse().map(([x, y]): XY => [1 - x, y])]).slice(0, 96);

export const pretzel: Shape = {
  id: 'pretzel',
  label: 'Pretzel',
  family: 'home',
  keywords: ['pretzel', 'pretzels', 'soft pretzel', 'soft pretzels'],
  outline: [{ line: rope, width: 0.075 }],
  motion: { kind: 'sway', seconds: 4, degrees: 6 },
};
