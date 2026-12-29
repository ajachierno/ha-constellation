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
const LEFT: XY = [0.03, 0.54];
const RIGHT: XY = [0.97, 0.54];

export const mouth: Shape = {
  id: 'mouth',
  label: 'Mouth',
  family: 'home',
  keywords: ['your mouth', 'my mouth', 'dry mouth', 'lips', 'lipstick', 'lip balm', 'chapped lips', 'sore throat', 'gums'],
  except: ['word of mouth', 'my lips are sealed', 'lips are sealed'],
  outline: [
    // The lips, outside and in.
    { line: curve([LEFT, [0.2, 0.68], [0.38, 0.79], [0.5, 0.73], [0.62, 0.79], [0.8, 0.68], RIGHT]), width: 0.045 },
    { line: curve([LEFT, [0.17, 0.36], [0.34, 0.22], [0.5, 0.18], [0.66, 0.22], [0.83, 0.36], RIGHT]), width: 0.045 },
    { line: curve([[0.13, 0.54], [0.32, 0.61], [0.5, 0.6], [0.68, 0.61], [0.87, 0.54]]), width: 0.034 },
    { line: curve([[0.13, 0.54], [0.27, 0.4], [0.5, 0.33], [0.73, 0.4], [0.87, 0.54]]), width: 0.034 },
    // The upper teeth.
    { line: curve([[0.24, 0.55], [0.36, 0.51], [0.5, 0.5], [0.64, 0.51], [0.76, 0.55]]), width: 0.022 },
    ...[0.38, 0.5, 0.62].map((x): Piece => ({ line: [[x, 0.6], [x, 0.51]], width: 0.018 })),
  ],
  motion: { kind: 'pulse', seconds: 2, amount: 0.06 },
};
