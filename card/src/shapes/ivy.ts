import type { Piece, Shape, XY } from './shape';

/** A smooth curve through the points given. */
const smooth = (points: readonly XY[]): XY[] =>
  points.slice(1).flatMap((end, i) => {
    const [before, start, after] = [points[i - 1] ?? points[i]!, points[i]!, points[i + 2] ?? end];
    return Array.from({ length: 7 }, (_, k): XY => {
      const t = k / 6;
      const along = (axis: 0 | 1): number => {
        const [a, b, c, d] = [before[axis], start[axis], end[axis], after[axis]];
        return b + (t / 2) * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
      };
      return [along(0), along(1)];
    }).slice(i ? 1 : 0);
  });

const HALF: readonly XY[] = [[0.12, -0.12], [0.3, -0.15], [0.44, -0.06], [0.45, 0.14], [0.66, 0.38], [0.29, 0.56]];
/** A leaf with five points, its stalk end at `x`, `y`, pointing `degrees` round. */
const leaf = (x: number, y: number, size: number, degrees: number): Piece[] => {
  const angle = ((degrees - 90) * Math.PI) / 180;
  const at = ([across, up]: XY): XY => [
    x + size * (across * Math.cos(angle) - up * Math.sin(angle)),
    y + size * (across * Math.sin(angle) + up * Math.cos(angle)),
  ];
  const left = HALF.map(([across, up]): XY => [-across, up]).reverse();
  return [
    { line: ([[0, 0], ...HALF, [0, 1], ...left, [0, 0]] as const).map(at), width: 0.032 },
    { line: [at([0, 0]), at([0, 0.74])], width: 0.022 },
    { line: [at([-0.42, 0.28]), at([0, 0.04]), at([0.42, 0.28])], width: 0.02 },
  ];
};

export const ivy: Shape = {
  id: 'ivy',
  label: 'Ivy',
  family: 'home',
  keywords: ['ivy', 'poison ivy', 'english ivy', 'climbing vine', 'climbing vines', 'climbing plant', 'climbing plants'],
  except: ['ivy league'],
  outline: [
    // A trailing vine, its leaves by turns to each side.
    { line: smooth([[0.44, 0.98], [0.54, 0.82], [0.45, 0.62], [0.52, 0.42], [0.42, 0.24], [0.3, 0.14], [0.2, 0.17], [0.23, 0.25], [0.29, 0.21]]), width: 0.036 },
    ...leaf(0.62, 0.79, 0.4, -22),
    ...leaf(0.36, 0.63, 0.38, 200),
    ...leaf(0.6, 0.38, 0.36, -38),
    { line: [[0.54, 0.82], [0.62, 0.79]], width: 0.026 },
    { line: [[0.45, 0.62], [0.36, 0.63]], width: 0.026 },
    { line: [[0.52, 0.42], [0.6, 0.38]], width: 0.026 },
  ],
  motion: { kind: 'rock', seconds: 4.4, degrees: 6 },
};
