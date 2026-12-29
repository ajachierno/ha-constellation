import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

/** A smooth curve through the points given. */
const smooth = (points: readonly XY[]): XY[] =>
  points.slice(1).flatMap((end, i) => {
    const [before, start, after] = [points[i - 1] ?? points[i]!, points[i]!, points[i + 2] ?? end];
    return Array.from({ length: 7 }, (_, k): XY => {
      const t = k / 6;
      const along = (axis: 0 | 1): number => {
        const [a, b, c, d] = [before[axis], start[axis], end[axis], after[axis]];
        return b + (t / 2) * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
      };
      return [along(0), along(1)];
    }).slice(i ? 1 : 0);
  });

/** A pad of leaves with a flat base and a bumpy top. */
const pad = (x: number, y: number, half: number): Piece => ({
  line: [
    ...Array.from({ length: 37 }, (_, i): XY => {
      const bump = 0.8 + 0.2 * Math.abs(Math.sin((i * Math.PI) / 9));
      const [across, up] = around([0, 0], half * bump, i * 5);
      return [x + across * 1.2, y + up * 0.95];
    }),
    [x + half * 0.96, y],
  ],
  width: 0.036,
});

export const bonsai: Shape = {
  id: 'bonsai',
  label: 'Bonsai tree',
  family: 'home',
  keywords: ['bonsai', 'bonsais', 'bonsai tree', 'bonsai trees', 'miniature tree', 'miniature trees'],
  outline: [
    pad(0.55, 0.75, 0.22),
    pad(0.22, 0.52, 0.18),
    pad(0.81, 0.45, 0.15),
    // The bent trunk and its branches.
    { line: smooth([[0.42, 0.2], [0.44, 0.3], [0.56, 0.42], [0.5, 0.58], [0.55, 0.74]]), width: 0.075 },
    { line: smooth([[0.52, 0.5], [0.36, 0.46], [0.24, 0.51]]), width: 0.04 },
    { line: smooth([[0.55, 0.4], [0.68, 0.38], [0.79, 0.44]]), width: 0.04 },
    // The tray.
    { line: [[0.14, 0.2], [0.86, 0.2]], width: 0.044 },
    { line: [[0.18, 0.2], [0.24, 0.07], [0.76, 0.07], [0.82, 0.2]], width: 0.042 },
    { line: [[0.3, 0.07], [0.3, 0.02]], width: 0.05 },
    { line: [[0.7, 0.07], [0.7, 0.02]], width: 0.05 },
  ],
  motion: { kind: 'sway', seconds: 5.6, degrees: 26 },
};
