import { rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

/** A curve through all the points. */
const smooth = (points: readonly XY[]): XY[] =>
  points.flatMap((b, i): XY[] => {
    const c = points[i + 1];
    if (!c) return [b];
    const a = points[i - 1] ?? b;
    const d = points[i + 2] ?? c;
    return [0, 0.2, 0.4, 0.6, 0.8].map((t): XY => {
      const on = (k: 0 | 1) => b[k] + 0.5 * t * (c[k] - a[k] + t * (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k] + t * (3 * (b[k] - c[k]) + d[k] - a[k])));
      return [on(0), on(1)];
    });
  });

export const gloves: Shape = {
  id: 'gloves',
  label: 'Gloves',
  family: 'weather',
  keywords: ['glove', 'gloves', 'winter gloves', 'work gloves', 'gardening gloves', 'rubber gloves'],
  except: ['glove box', 'glove compartment', 'baseball glove', 'kid gloves', 'hand in glove'],
  outline: [
    // Four fingers, then the thumb.
    { line: smooth([[0.31, 0.28], [0.25, 0.42], [0.2, 0.56], [0.13, 0.7], [0.14, 0.78], [0.21, 0.79], [0.27, 0.71], [0.32, 0.6]]), width: 0.04 },
    { line: smooth([[0.32, 0.6], [0.28, 0.82], [0.31, 0.9], [0.38, 0.89], [0.41, 0.81], [0.43, 0.62]]), width: 0.04 },
    { line: smooth([[0.43, 0.62], [0.43, 0.87], [0.47, 0.95], [0.54, 0.94], [0.56, 0.86], [0.55, 0.61]]), width: 0.04 },
    { line: smooth([[0.55, 0.61], [0.59, 0.82], [0.64, 0.89], [0.7, 0.86], [0.71, 0.78], [0.67, 0.58], [0.68, 0.46]]), width: 0.04 },
    { line: smooth([[0.68, 0.46], [0.77, 0.58], [0.85, 0.63], [0.91, 0.58], [0.88, 0.49], [0.78, 0.37], [0.69, 0.28]]), width: 0.04 },
    // The cuff.
    { line: rounded(0.27, 0.05, 0.73, 0.27, 0.04), width: 0.042 },
    ...[0.365, 0.455, 0.545, 0.635].map((x): Piece => ({ line: [[x, 0.09], [x, 0.23]], width: 0.022 })),
    // The seams on the back.
    { line: [[0.36, 0.5], [0.38, 0.38]], width: 0.022 },
    { line: [[0.48, 0.52], [0.48, 0.38]], width: 0.022 },
    { line: [[0.59, 0.5], [0.57, 0.38]], width: 0.022 },
  ],
  motion: { kind: 'rock', seconds: 2.4, degrees: 9 },
};
