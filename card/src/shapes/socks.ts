import { rounded } from './draw';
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

export const socks: Shape = {
  id: 'socks',
  label: 'Socks',
  family: 'home',
  keywords: ['sock', 'socks', 'wool socks', 'odd socks'],
  except: ['sock away', 'sock puppet', 'sock puppets'],
  outline: [
    { line: rounded(0.36, 0.82, 0.66, 0.96, 0.03), width: 0.038 },
    // The front of the leg, the foot, the heel and the back.
    { line: smooth([[0.38, 0.82], [0.38, 0.56], [0.33, 0.45], [0.16, 0.34], [0.05, 0.23], [0.06, 0.11], [0.18, 0.06], [0.34, 0.11], [0.52, 0.21], [0.62, 0.33], [0.64, 0.5], [0.64, 0.82]]), width: 0.045 },
    // The toe, the heel and two stripes.
    { line: smooth([[0.18, 0.35], [0.22, 0.24], [0.2, 0.07]]), width: 0.028 },
    { line: smooth([[0.64, 0.5], [0.5, 0.43], [0.46, 0.3], [0.52, 0.21]]), width: 0.028 },
    { line: [[0.39, 0.74], [0.63, 0.74]], width: 0.028 },
    { line: [[0.39, 0.67], [0.63, 0.67]], width: 0.028 },
    // The other one, behind.
    { line: [[0.66, 0.89], [0.92, 0.89], [0.95, 0.86], [0.95, 0.78], [0.92, 0.75], [0.67, 0.75]], width: 0.034 },
    { line: smooth([[0.92, 0.75], [0.92, 0.42], [0.88, 0.27], [0.76, 0.15], [0.6, 0.07], [0.46, 0.05], [0.38, 0.08]]), width: 0.038 },
    { line: smooth([[0.92, 0.42], [0.8, 0.36], [0.74, 0.25], [0.77, 0.16]]), width: 0.024 },
  ],
  motion: { kind: 'rock', seconds: 2.6, degrees: 8 },
};
