import type { Shape, XY } from './shape';

/** A smooth curve through the points given, or a loop when `closed`. */
const smooth = (points: readonly XY[], closed = false): XY[] => {
  const n = points.length;
  const at = (i: number): XY => (closed ? points[(i + n) % n]! : points[Math.min(n - 1, Math.max(0, i))]!);
  const curve = Array.from({ length: (closed ? n : n - 1) * 6 }, (_, k): XY => {
    const [i, t] = [Math.floor(k / 6), (k % 6) / 6];
    const along = (axis: 0 | 1): number => {
      const [a, b, c, d] = [at(i - 1)[axis], at(i)[axis], at(i + 1)[axis], at(i + 2)[axis]];
      return b + (t / 2) * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
    };
    return [along(0), along(1)];
  });
  return [...curve, at(closed ? 0 : n - 1)];
};

export const mosquito: Shape = {
  id: 'mosquito',
  label: 'Mosquito',
  family: 'home',
  keywords: ['mosquito', 'mosquitos', 'mosquitoes', 'mosquito bite', 'mosquito bites', 'gnat', 'gnats', 'midges', 'bug bite', 'bug bites'],
  outline: [
    { arc: [0.4, 0.65, 0.115, 0, 360], ry: 0.1, width: 0.04 },
    { arc: [0.235, 0.58, 0.06, 0, 360], width: 0.036 },
    // The needle it bites with, and the feelers.
    { line: [[0.205, 0.52], [0.06, 0.16]], width: 0.026 },
    { line: [[0.19, 0.61], [0.04, 0.62]], width: 0.018 },
    { line: [[0.2, 0.64], [0.07, 0.75]], width: 0.018 },
    // The striped body behind.
    { line: smooth([[0.49, 0.69], [0.68, 0.61], [0.9, 0.4], [0.7, 0.46], [0.48, 0.57]]), width: 0.036 },
    { line: [[0.59, 0.65], [0.56, 0.53]], width: 0.026 },
    { line: [[0.69, 0.6], [0.66, 0.48]], width: 0.026 },
    { line: [[0.78, 0.53], [0.75, 0.44]], width: 0.026 },
    { line: smooth([[0.42, 0.75], [0.56, 0.93], [0.8, 0.96], [0.96, 0.87], [0.78, 0.77], [0.5, 0.71]]), width: 0.03, part: 'wing' },
    // The long thin legs.
    { line: [[0.36, 0.55], [0.24, 0.38], [0.2, 0.05], [0.14, 0.05]], width: 0.022 },
    { line: [[0.41, 0.55], [0.44, 0.34], [0.38, 0.05], [0.32, 0.05]], width: 0.022 },
    { line: [[0.46, 0.57], [0.58, 0.36], [0.64, 0.05], [0.7, 0.05]], width: 0.022 },
  ],
  motion: [
    { kind: 'flap', part: 'wing', hinge: 0.72, seconds: 0.5, degrees: 40 },
    { kind: 'bob', seconds: 2.4, x: 0.015, y: 0.02 },
  ],
};
