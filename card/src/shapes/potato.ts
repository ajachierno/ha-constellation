import type { Piece, Shape, XY } from './shape';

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

const eyes = ([[0.27, 0.58, 65], [0.52, 0.53, -40], [0.75, 0.66, 140], [0.35, 0.32, -70], [0.71, 0.38, 50]] as const).map(
  ([x, y, turn]): Piece => ({ arc: [x, y, 0.045, 190 + turn, 350 + turn], width: 0.03 }),
);
const specks = ([[0.44, 0.67], [0.58, 0.7], [0.2, 0.45], [0.55, 0.33], [0.84, 0.52]] as const).map(
  ([x, y]): Piece => ({ line: [[x - 0.008, y], [x + 0.008, y]], width: 0.03 }),
);

export const potato: Shape = {
  id: 'potato',
  label: 'Potato',
  family: 'home',
  keywords: ['potato', 'potatoes', 'mashed potatoes', 'baked potato', 'baked potatoes', 'sweet potato', 'sweet potatoes'],
  except: ['couch potato', 'hot potato', 'potato chip', 'potato chips'],
  outline: [
    { line: curve([[0.05, 0.4], [0.1, 0.62], [0.27, 0.77], [0.48, 0.77], [0.69, 0.84], [0.89, 0.74], [0.95, 0.52], [0.86, 0.31], [0.66, 0.21], [0.46, 0.21], [0.25, 0.15], [0.1, 0.23]]), width: 0.048 },
    ...eyes,
    ...specks,
  ],
  motion: { kind: 'rock', seconds: 3, degrees: 12 },
};
