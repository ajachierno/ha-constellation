import type { Piece, Shape, XY } from './shape';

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

/** Each string's place from left to right, and its two ends on the sound box and the neck. */
const strings = [[0.28, 0.65, 0.74], [0.37, 0.54, 0.7], [0.46, 0.43, 0.68], [0.55, 0.32, 0.7], [0.64, 0.21, 0.77], [0.73, 0.13, 0.86]] as const;

export const harp: Shape = {
  id: 'harp',
  label: 'Harp',
  family: 'media',
  keywords: ['harp', 'harps', 'harpist', 'harp music', 'harp strings', 'lyre'],
  except: ['harp on', 'harp seal', 'harp seals'],
  outline: [
    // The neck, from the head of the column down and up again to the shoulder.
    { line: smooth([[0.86, 0.96], [0.77, 0.92], [0.64, 0.8], [0.48, 0.71], [0.32, 0.74], [0.16, 0.86]]), width: 0.06, weight: 1.3 },
    // The column, with its foot and head.
    { line: [[0.85, 0.1], [0.85, 0.95]], width: 0.055, weight: 1.2 },
    { line: [[0.6, 0.05], [0.93, 0.05]], width: 0.055, weight: 1.2 },
    // The sound box.
    { line: [[0.16, 0.86], [0.11, 0.78], [0.66, 0.06]], width: 0.038 },
    { line: [[0.16, 0.86], [0.2, 0.75], [0.76, 0.07]], width: 0.034 },
    ...strings.map(([x, low, high], i): Piece => ({ line: [[x, low], [x, high]], width: 0.018, part: `string-${i}` })),
  ],
  motion: { kind: 'signal', parts: strings.map((_, i) => `string-${i}`), seconds: 2.4, low: 0.4 },
};
