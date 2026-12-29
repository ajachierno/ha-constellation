import {  } from './draw';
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

export const wolf: Shape = {
  id: 'wolf',
  label: 'Wolf',
  family: 'home',
  keywords: ['wolf', 'wolves', 'wolf pack', 'werewolf', 'werewolves', 'coyote', 'coyotes'],
  except: ['wolf down', 'wolf of wall street', 'minnesota wolves', 'wolves game', 'cry wolf', 'arizona coyotes'],
  outline: [
    // Sitting, with the muzzle up to howl.
    { line: [[0.24, 0.83], [0.2, 0.97], [0.29, 0.94], [0.42, 0.86], [0.58, 0.83], [0.52, 0.72]], width: 0.038 },
    { line: [[0.24, 0.83], [0.15, 0.89], [0.17, 0.8], [0.27, 0.7]], width: 0.038 },
    // The ruff on the chest and the front legs.
    { line: [[0.27, 0.7], [0.23, 0.58], [0.28, 0.56], [0.25, 0.45], [0.31, 0.4], [0.29, 0.1], [0.22, 0.05], [0.39, 0.05], [0.42, 0.28]], width: 0.038 },
    // The back, the haunch and the tail.
    { line: smooth([[0.52, 0.72], [0.58, 0.58], [0.69, 0.42], [0.76, 0.24], [0.76, 0.14]]), width: 0.04 },
    { line: smooth([[0.52, 0.32], [0.62, 0.3], [0.65, 0.18], [0.56, 0.09]]), width: 0.03 },
    { line: smooth([[0.42, 0.28], [0.47, 0.16], [0.45, 0.05], [0.6, 0.05], [0.74, 0.05]]), width: 0.036 },
    { line: smooth([[0.76, 0.16], [0.86, 0.18], [0.97, 0.09], [0.86, 0.04], [0.74, 0.05]]), width: 0.036 },
    { line: [[0.35, 0.83], [0.4, 0.79]], width: 0.026 },
    { arc: [0.8, 0.8, 0.13, 0, 360], width: 0.032, part: 'moon' },
  ],
  motion: [
    { kind: 'rock', seconds: 4, degrees: 4 },
    { kind: 'pulse', part: 'moon', centre: [0.8, 0.8], seconds: 3, amount: 0.08 },
  ],
};
