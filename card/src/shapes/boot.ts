import type { Shape, XY } from './shape';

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

export const boot: Shape = {
  id: 'boot',
  label: 'Boot',
  family: 'home',
  keywords: ['boots', 'cowboy boot', 'cowboy boots', 'rain boots', 'snow boots', 'winter boots', 'ankle boots', 'leather boots', 'pair of boots'],
  outline: [
    // The top, dipped at the front.
    { line: smooth([[0.15, 0.95], [0.24, 0.92], [0.34, 0.85], [0.45, 0.92], [0.55, 0.95]]), width: 0.04 },
    { line: smooth([[0.15, 0.95], [0.19, 0.7], [0.21, 0.5], [0.16, 0.36], [0.13, 0.24]]), width: 0.045 },
    { line: smooth([[0.55, 0.95], [0.53, 0.7], [0.53, 0.52], [0.6, 0.41], [0.76, 0.34], [0.9, 0.25], [0.97, 0.15]]), width: 0.045 },
    // The sole and the heel.
    { line: [[0.13, 0.24], [0.36, 0.22], [0.5, 0.15], [0.97, 0.13]], width: 0.036 },
    { line: [[0.5, 0.14], [0.6, 0.08], [0.94, 0.07], [0.97, 0.13]], width: 0.028 },
    { line: [[0.13, 0.24], [0.16, 0.06], [0.33, 0.06], [0.36, 0.21]], width: 0.04 },
    // The stitching.
    { line: smooth([[0.26, 0.5], [0.27, 0.68], [0.35, 0.77], [0.45, 0.68], [0.45, 0.5]]), width: 0.022 },
    { line: smooth([[0.35, 0.5], [0.31, 0.58], [0.355, 0.67], [0.4, 0.58], [0.35, 0.5]]), width: 0.02 },
    { line: smooth([[0.2, 0.42], [0.34, 0.38], [0.44, 0.28], [0.47, 0.17]]), width: 0.024 },
    { line: smooth([[0.7, 0.36], [0.68, 0.26], [0.74, 0.15]]), width: 0.024 },
  ],
  motion: { kind: 'rock', seconds: 2, degrees: 9 },
};
