import type { Piece, Shape, XY } from './shape';

/** A smooth curve through the points given, or a loop when `closed`. */
const smooth = (points: readonly XY[], closed = false): XY[] => {
  const n = points.length;
  const at = (i: number): XY => (closed ? points[(i + n) % n]! : points[Math.min(n - 1, Math.max(0, i))]!);
  const curve = Array.from({ length: (closed ? n : n - 1) * 6 }, (_, k): XY => {
    const [i, t] = [Math.floor(k / 6), (k % 6) / 6];
    const along = (axis: 0 | 1): number => {
      const [a, b, c, d] = [at(i - 1)[axis], at(i)[axis], at(i + 1)[axis], at(i + 2)[axis]];
      return b + (t / 2) * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
    };
    return [along(0), along(1)];
  });
  return [...curve, at(closed ? 0 : n - 1)];
};

/** Where the ribs start, and where each meets the wavy edge. */
const HINGE: XY = [0.5, 0.17];
const EDGE = [-4, 22, 45, 67.5, 90, 112.5, 135, 158, 184].map((turn): XY => {
  const angle = (turn * Math.PI) / 180;
  return [0.5 + 0.43 * Math.cos(angle), 0.44 + 0.44 * Math.sin(angle)];
});

export const shell: Shape = {
  id: 'shell',
  label: 'Shell',
  family: 'home',
  keywords: ['seashell', 'seashells', 'sea shell', 'sea shells', 'scallop shell', 'clam', 'clams', 'clam shell', 'oyster', 'oysters'],
  except: ['clam chowder', 'oyster sauce', 'oyster card'],
  outline: [
    // The edge, a scallop between each pair of ribs.
    ...EDGE.slice(1).map(([x, y], i): Piece => {
      const [fromX, fromY] = EDGE[i]!;
      const out: XY = [(x + fromX) / 2 + (y - fromY) * 0.3, (y + fromY) / 2 - (x - fromX) * 0.3];
      return { line: smooth([[fromX, fromY], out, [x, y]]), width: 0.042 };
    }),
    { line: smooth([EDGE[0]!, [0.8, 0.28], [0.6, 0.17]]), width: 0.042 },
    { line: smooth([EDGE[8]!, [0.2, 0.28], [0.4, 0.17]]), width: 0.042 },
    // The ribs.
    ...EDGE.slice(1, -1).map(([x, y]): Piece => ({ line: [[HINGE[0] + (x - 0.5) * 0.12, HINGE[1] + 0.03], [x, y]], width: 0.026 })),
    // The hinge.
    { line: [[0.34, 0.21], [0.3, 0.06], [0.7, 0.06], [0.66, 0.21]], width: 0.04 },
    { line: [[0.4, 0.17], [0.6, 0.17]], width: 0.03 },
  ],
  motion: { kind: 'sway', seconds: 3.6, degrees: 22 },
};
