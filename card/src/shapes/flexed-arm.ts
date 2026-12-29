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

export const flexedArm: Shape = {
  id: 'flexed-arm',
  label: 'Flexed arm',
  family: 'good news',
  keywords: ['muscle', 'muscles', 'bicep', 'biceps', 'triceps', 'build strength', 'getting stronger', 'stay strong', 'muscular', 'protein'],
  except: ['muscle memory'],
  outline: [
    // From the wrist down the forearm, round the elbow and along to the shoulder.
    { line: curve([[0.2, 0.68], [0.12, 0.5], [0.06, 0.28], [0.09, 0.12], [0.22, 0.06], [0.42, 0.1], [0.62, 0.08], [0.8, 0.13], [0.97, 0.12]]), width: 0.047 },
    // From the wrist to the crook, and over the muscle.
    { line: curve([[0.4, 0.66], [0.39, 0.54], [0.37, 0.42]]), width: 0.045 },
    { line: curve([[0.3, 0.33], [0.4, 0.44], [0.51, 0.57], [0.66, 0.61], [0.79, 0.54], [0.86, 0.47], [0.97, 0.47]]), width: 0.047 },
    // The fist, with its thumb across.
    { line: curve([[0.2, 0.68], [0.12, 0.76], [0.13, 0.89], [0.23, 0.96], [0.38, 0.95], [0.47, 0.88], [0.48, 0.76], [0.4, 0.66]]), width: 0.045 },
    { line: curve([[0.2, 0.68], [0.28, 0.74], [0.36, 0.77], [0.35, 0.83], [0.25, 0.83]]), width: 0.03 },
    ...([[0.27, 0.94, 0.88], [0.37, 0.94, 0.88]] as const).map(([x, top, low]): Piece => ({ line: [[x, top], [x, low]], width: 0.022 })),
    // It is hard at work.
    { line: curve([[0.56, 0.4], [0.68, 0.45], [0.78, 0.39]]), width: 0.026 },
    { line: [[0.62, 0.72], [0.6, 0.83]], width: 0.026, part: 'spark' },
    { line: [[0.75, 0.7], [0.81, 0.8]], width: 0.026, part: 'spark' },
    { line: [[0.86, 0.61], [0.96, 0.67]], width: 0.026, part: 'spark' },
  ],
  motion: [
    { kind: 'rock', seconds: 2, degrees: 6 },
    { kind: 'signal', parts: ['spark'], seconds: 2, low: 0.2 },
  ],
};
