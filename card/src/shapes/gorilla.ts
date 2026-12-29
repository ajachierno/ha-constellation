import { disc, mirrored } from './draw';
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

export const gorilla: Shape = {
  id: 'gorilla',
  label: 'Gorilla',
  family: 'home',
  keywords: ['gorilla', 'gorillas', 'silverback', 'apes', 'great apes'],
  except: ['gorilla glue', 'gorilla tape', 'planet of the apes'],
  outline: [
    // The high crest of the head and the jaw.
    ...mirrored(smooth([[0.5, 0.97], [0.4, 0.93], [0.34, 0.82], [0.3, 0.68], [0.29, 0.54], [0.36, 0.43], [0.5, 0.39]]), { width: 0.042 }),
    // The heavy brow and the bare face under it.
    ...mirrored(smooth([[0.5, 0.71], [0.42, 0.75], [0.35, 0.69], [0.36, 0.6], [0.34, 0.52]]), { width: 0.034 }),
    { fill: disc(0.42, 0.66, 0.026), weight: 2.6 },
    { fill: disc(0.58, 0.66, 0.026), weight: 2.6 },
    { fill: smooth([[0.49, 0.58], [0.43, 0.57], [0.43, 0.52], [0.48, 0.53]], true), weight: 2.2 },
    { fill: smooth([[0.51, 0.58], [0.57, 0.57], [0.57, 0.52], [0.52, 0.53]], true), weight: 2.2 },
    { line: smooth([[0.41, 0.465], [0.5, 0.48], [0.59, 0.465]]), width: 0.026 },
    // Huge shoulders, and arms down to the knuckles.
    ...mirrored(smooth([[0.3, 0.68], [0.16, 0.63], [0.05, 0.48], [0.03, 0.26], [0.06, 0.06]]), { width: 0.044 }),
    ...mirrored(smooth([[0.06, 0.06], [0.15, 0.03], [0.24, 0.06], [0.23, 0.2], [0.27, 0.38]]), { width: 0.04 }),
    // The chest and the feet.
    ...mirrored(smooth([[0.28, 0.33], [0.38, 0.26], [0.5, 0.31]]), { width: 0.03 }),
    ...mirrored(smooth([[0.25, 0.16], [0.35, 0.18], [0.42, 0.12], [0.4, 0.05], [0.25, 0.05]]), { width: 0.036 }),
    { line: smooth([[0.42, 0.13], [0.5, 0.11], [0.58, 0.13]]), width: 0.03 },
  ],
  motion: { kind: 'rock', seconds: 3.4, degrees: 5 },
};
