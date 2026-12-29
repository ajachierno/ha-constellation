import type { Shape, XY } from './shape';

/** A curve through all the points. */
const smooth = (points: readonly XY[]): XY[] =>
  points.flatMap((b, i): XY[] => {
    const c = points[i + 1];
    if (!c) return [b];
    const a = points[i - 1] ?? b;
    const d = points[i + 2] ?? c;
    return [0, 0.25, 0.5, 0.75].map((t): XY => {
      const on = (k: 0 | 1) =>
        b[k] + 0.5 * t * (c[k] - a[k] + t * (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k] + t * (3 * (b[k] - c[k]) + d[k] - a[k])));
      return [on(0), on(1)];
    });
  });

export const sculpture: Shape = {
  id: 'sculpture',
  label: 'Sculpture',
  family: 'media',
  keywords: ['sculptor', 'sculptors', 'sculpting', 'sculpted', 'marble bust', 'bronze bust', 'marble sculpture', 'art galleries', 'art exhibit', 'art exhibition'],
  outline: [
    // The face from the hairline, the nose, lips and chin, then the throat and chest.
    {
      line: [
        ...smooth([[0.38, 0.9], [0.345, 0.83], [0.345, 0.775]]),
        [0.275, 0.7],
        [0.335, 0.675],
        [0.31, 0.645],
        [0.33, 0.625],
        [0.315, 0.6],
        ...smooth([[0.34, 0.56], [0.37, 0.535], [0.45, 0.54]]),
        ...smooth([[0.46, 0.53], [0.45, 0.44], [0.36, 0.385], [0.27, 0.33]]),
      ],
      width: 0.038,
      weight: 1.2,
    },
    // The cut below the shoulders.
    { line: smooth([[0.27, 0.33], [0.36, 0.24], [0.5, 0.21], [0.66, 0.24], [0.79, 0.35]]), width: 0.04 },
    // The back of the neck and the head.
    { line: smooth([[0.79, 0.35], [0.7, 0.42], [0.64, 0.5], [0.66, 0.6], [0.72, 0.71], [0.7, 0.85], [0.59, 0.95], [0.46, 0.96], [0.38, 0.9]]), width: 0.04, weight: 1.1 },
    // The hair, the ear and the eye.
    { line: smooth([[0.38, 0.9], [0.47, 0.87], [0.52, 0.8], [0.52, 0.74]]), width: 0.028 },
    { line: smooth([[0.64, 0.56], [0.59, 0.62], [0.58, 0.68]]), width: 0.028 },
    { arc: [0.545, 0.695, 0.038, -110, 170], width: 0.026 },
    { line: [[0.375, 0.755], [0.435, 0.755]], width: 0.026, weight: 1.4 },
    // The plinth.
    { line: [[0.44, 0.21], [0.43, 0.15]], width: 0.034 },
    { line: [[0.58, 0.21], [0.59, 0.15]], width: 0.034 },
    { line: [[0.28, 0.03], [0.28, 0.14], [0.74, 0.14], [0.74, 0.03], [0.28, 0.03]], width: 0.04 },
  ],
  motion: { kind: 'sway', seconds: 3.6, degrees: 26 },
};
