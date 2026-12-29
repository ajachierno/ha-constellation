import { around, mirrored } from './draw';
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

const MIDDLE: XY = [0.5, 0.36];

export const icePack: Shape = {
  id: 'ice-pack',
  label: 'Ice pack',
  family: 'home',
  keywords: ['ice pack', 'ice packs', 'ice bag', 'cold pack', 'cold packs', 'cold compress', 'gel pack', 'swelling', 'swollen', 'bruise', 'bruises', 'bruised', 'inflammation'],
  outline: [
    // The screw cap and its collar.
    { line: [[0.38, 0.86], [0.38, 0.96], [0.62, 0.96], [0.62, 0.86]], width: 0.042 },
    { line: [[0.32, 0.86], [0.68, 0.86]], width: 0.046 },
    // The bag, gathered at the neck.
    ...mirrored(curve([[0.36, 0.86], [0.35, 0.78], [0.24, 0.7], [0.12, 0.58], [0.06, 0.42], [0.08, 0.24], [0.18, 0.11], [0.34, 0.05], [0.5, 0.04]]), { width: 0.047 }),
    ...mirrored([[0.43, 0.84], [0.41, 0.75], [0.35, 0.68]], { width: 0.024 }),
    { line: [[0.5, 0.84], [0.5, 0.72]], width: 0.024 },
    // The cold in it.
    ...[30, 90, 150].map((turn): Piece => ({ line: [around(MIDDLE, 0.22, turn), around(MIDDLE, 0.22, turn + 180)], width: 0.032, part: 'flake' })),
    ...[30, 90, 150, 210, 270, 330].map((turn): Piece => {
      const fork = around(MIDDLE, 0.12, turn);
      return { line: [around(fork, 0.075, turn + 50), fork, around(fork, 0.075, turn - 50)], width: 0.022, part: 'flake' };
    }),
  ],
  motion: { kind: 'pulse', part: 'flake', centre: MIDDLE, seconds: 2.4, amount: 0.12 },
};
