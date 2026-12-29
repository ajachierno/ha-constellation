import { mirrored } from './draw';
import type { Shape, XY } from './shape';

/** A smooth line through every point. */
const curve = (points: readonly XY[]): XY[] =>
  points.slice(1).flatMap((p2, i) => {
    const p1 = points[i]!;
    const [p0, p3] = [points[i - 1] ?? p1, points[i + 2] ?? p2];
    const mix = (k: 0 | 1, t: number) =>
      0.5 * (2 * p1[k] + (p2[k] - p0[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t ** 2 + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * t ** 3);
    return (i ? [0.25, 0.5, 0.75, 1] : [0, 0.25, 0.5, 0.75, 1]).map((t): XY => [mix(0, t), mix(1, t)]);
  });

export const kidneys: Shape = {
  id: 'kidneys',
  label: 'Kidneys',
  family: 'data',
  keywords: ['kidney', 'kidneys', 'kidney stone', 'kidney stones', 'dialysis', 'bladder', 'urinary', 'renal'],
  except: ['kidney bean', 'kidney beans'],
  outline: [
    // A bean on each side, with its dent to the middle.
    ...mirrored(
      curve([
        [0.28, 0.67], [0.33, 0.75], [0.39, 0.85], [0.32, 0.95], [0.19, 0.94], [0.08, 0.82], [0.04, 0.65], [0.08, 0.48],
        [0.19, 0.37], [0.32, 0.37], [0.38, 0.47], [0.33, 0.58], [0.28, 0.67],
      ]),
      { width: 0.047 },
    ),
    // The branches inside.
    ...mirrored([[0.28, 0.67], [0.17, 0.77]], { width: 0.028 }),
    ...mirrored([[0.28, 0.67], [0.15, 0.64]], { width: 0.028 }),
    ...mirrored([[0.28, 0.67], [0.2, 0.52]], { width: 0.028 }),
    // Down to the bladder.
    ...mirrored(curve([[0.28, 0.67], [0.41, 0.64], [0.45, 0.52], [0.44, 0.38], [0.42, 0.24]]), { width: 0.032 }),
    { arc: [0.5, 0.15, 0.14, 0, 360], ry: 0.11, width: 0.042 },
  ],
  motion: { kind: 'pulse', seconds: 2.8, amount: 0.06 },
};
