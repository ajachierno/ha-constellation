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

export const ear: Shape = {
  id: 'ear',
  label: 'Ear',
  family: 'home',
  keywords: ['ears', 'your ear', 'my ear', 'left ear', 'right ear', 'inner ear', 'earache', 'ear infection', 'earwax', 'ear drops', 'eardrum', 'tinnitus'],
  except: ['all ears', 'music to my ears'],
  outline: [
    // The rim, from the front round to the lobe.
    {
      line: curve([
        [0.23, 0.56], [0.19, 0.72], [0.27, 0.88], [0.47, 0.96], [0.68, 0.9], [0.8, 0.72], [0.78, 0.52], [0.67, 0.37],
        [0.6, 0.22], [0.51, 0.08], [0.37, 0.04], [0.27, 0.12], [0.26, 0.28],
      ]),
      width: 0.048,
    },
    // The fold inside it.
    { line: curve([[0.33, 0.68], [0.36, 0.79], [0.48, 0.84], [0.61, 0.78], [0.67, 0.65], [0.61, 0.5], [0.52, 0.4], [0.47, 0.27], [0.39, 0.22]]), width: 0.036 },
    // The way in.
    { line: curve([[0.23, 0.56], [0.31, 0.5], [0.29, 0.41], [0.26, 0.28]]), width: 0.036 },
    { line: curve([[0.38, 0.6], [0.47, 0.66], [0.52, 0.59], [0.46, 0.5], [0.4, 0.44]]), width: 0.034 },
  ],
  motion: { kind: 'pulse', seconds: 2.4, amount: 0.05 },
};
