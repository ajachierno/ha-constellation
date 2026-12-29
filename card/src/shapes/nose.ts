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

export const nose: Shape = {
  id: 'nose',
  label: 'Nose',
  family: 'home',
  keywords: ['nose', 'noses', 'nostril', 'nostrils', 'sinus', 'sinuses', 'nasal', 'sniff', 'sense of smell'],
  except: ['on the nose', 'nose dive', 'under your nose', 'nose around'],
  outline: [
    // From the brow down the bridge, round the tip and in to the lip.
    {
      line: curve([
        [0.72, 0.96], [0.68, 0.82], [0.6, 0.68], [0.48, 0.52], [0.36, 0.4], [0.33, 0.29], [0.4, 0.21], [0.52, 0.2],
        [0.63, 0.17], [0.65, 0.1], [0.6, 0.03],
      ]),
      width: 0.05,
    },
    // The wing and the nostril.
    { line: curve([[0.7, 0.44], [0.8, 0.38], [0.82, 0.27], [0.75, 0.19], [0.67, 0.21]]), width: 0.042 },
    { line: curve([[0.5, 0.27], [0.57, 0.31], [0.64, 0.27]]), width: 0.036 },
    // A scent on its way in.
    { line: curve([[0.05, 0.05], [0.12, 0.12], [0.07, 0.2], [0.14, 0.28], [0.09, 0.36]]), width: 0.028, part: 'scent' },
    { line: curve([[0.21, 0.02], [0.28, 0.09], [0.23, 0.17], [0.28, 0.24]]), width: 0.028, part: 'scent' },
  ],
  motion: { kind: 'bob', part: 'scent', seconds: 2.6, x: 0.012, y: 0.04 },
};
