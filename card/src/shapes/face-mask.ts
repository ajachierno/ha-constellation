import { mirrored } from './draw';
import type { Piece, Shape, XY } from './shape';

/** A smooth line through every point. */
const curve = (points: readonly XY[]): XY[] =>
  points.slice(1).flatMap((p2, i) => {
    const p1 = points[i]!;
    const [p0, p3] = [points[i - 1] ?? p1, points[i + 2] ?? p2];
    const mix = (k: 0 | 1, t: number) =>
      0.5 * (2 * p1[k] + (p2[k] - p0[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t ** 2 + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * t ** 3);
    return (i ? [0.25, 0.5, 0.75, 1] : [0, 0.25, 0.5, 0.75, 1]).map((t): XY => [mix(0, t), mix(1, t)]);
  });

export const faceMask: Shape = {
  id: 'face-mask',
  label: 'Face mask',
  family: 'home',
  keywords: ['face mask', 'face masks', 'surgical mask', 'surgical masks', 'medical mask', 'wear a mask', 'wearing a mask', 'dust mask', 'contagious', 'quarantine', 'pandemic'],
  outline: [
    // The cloth, higher over the nose and lower under the chin.
    {
      line: [
        ...curve([[0.2, 0.7], [0.36, 0.77], [0.5, 0.8], [0.64, 0.77], [0.8, 0.7]]),
        ...curve([[0.8, 0.36], [0.66, 0.24], [0.5, 0.19], [0.34, 0.24], [0.2, 0.36]]),
        [0.2, 0.7],
      ],
      width: 0.047,
    },
    // The wire at the nose and the pleats.
    { line: [[0.4, 0.71], [0.5, 0.73], [0.6, 0.71]], width: 0.032 },
    ...[0.59, 0.48, 0.37].map((y): Piece => ({ line: [[0.2, y + 0.02], [0.36, y - 0.01], [0.5, y - 0.02], [0.64, y - 0.01], [0.8, y + 0.02]], width: 0.026 })),
    // The loops for the ears.
    ...mirrored(curve([[0.2, 0.68], [0.11, 0.71], [0.05, 0.66], [0.03, 0.55], [0.05, 0.44], [0.11, 0.38], [0.2, 0.4]]), { width: 0.034 }),
  ],
  motion: { kind: 'pulse', seconds: 3, amount: 0.05 },
};
