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

export const stomach: Shape = {
  id: 'stomach',
  label: 'Stomach',
  family: 'data',
  keywords: ['stomach', 'stomachs', 'stomach ache', 'upset stomach', 'digestion', 'digestive', 'indigestion', 'heartburn', 'acid reflux', 'nausea', 'nauseous', 'tummy', 'belly'],
  except: ['butterflies in your stomach', 'belly laugh', 'pork belly'],
  outline: [
    // In from the gullet, over the dome and round the long side.
    {
      line: curve([
        [0.5, 0.97], [0.49, 0.82], [0.53, 0.76], [0.6, 0.85], [0.74, 0.89], [0.88, 0.78], [0.92, 0.58], [0.86, 0.36],
        [0.7, 0.18], [0.5, 0.1], [0.34, 0.14], [0.27, 0.22], [0.23, 0.17], [0.22, 0.04],
      ]),
      width: 0.047,
    },
    // The short side, and out.
    { line: curve([[0.36, 0.97], [0.36, 0.8], [0.43, 0.66], [0.51, 0.53], [0.49, 0.41], [0.38, 0.37], [0.24, 0.41], [0.12, 0.36], [0.08, 0.22], [0.08, 0.04]]), width: 0.047 },
    // The folds of its lining.
    { line: curve([[0.66, 0.77], [0.71, 0.62], [0.67, 0.45]]), width: 0.026 },
    { line: curve([[0.79, 0.72], [0.81, 0.55], [0.75, 0.38], [0.63, 0.26]]), width: 0.026 },
    { line: curve([[0.59, 0.34], [0.5, 0.26], [0.39, 0.26]]), width: 0.026 },
  ],
  motion: { kind: 'pulse', seconds: 3, amount: 0.06 },
};
