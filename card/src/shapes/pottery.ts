import { mirrored } from './draw';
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

export const pottery: Shape = {
  id: 'pottery',
  label: 'Pottery',
  family: 'home',
  keywords: ['pottery', 'pottery class', 'pottery wheel', 'potter', 'ceramics', 'ceramic', 'clay pot', 'clay pots', 'kiln', 'modeling clay'],
  except: ['harry potter', 'ceramic tile', 'ceramic tiles', 'ceramic heater', 'ceramic cooktop'],
  outline: [
    // The pot: its mouth, its sides and the ridges the fingers leave.
    { arc: [0.5, 0.91, 0.15, 0, 360], ry: 0.045, width: 0.036 },
    ...mirrored(smooth([[0.35, 0.91], [0.39, 0.82], [0.31, 0.72], [0.24, 0.58], [0.27, 0.43], [0.37, 0.335]]), { width: 0.044, weight: 1.2 }),
    { arc: [0.5, 0.335, 0.13, 180, 360], ry: 0.03, width: 0.036 },
    { arc: [0.5, 0.71, 0.19, 200, 340], ry: 0.05, width: 0.026 },
    { arc: [0.5, 0.59, 0.25, 200, 340], ry: 0.06, width: 0.026 },
    // The wheel, on its shaft and foot.
    { arc: [0.5, 0.31, 0.41, 126, 414], ry: 0.085, width: 0.042, weight: 1.2 },
    { arc: [0.5, 0.25, 0.41, 180, 360], ry: 0.085, width: 0.034 },
    { line: [[0.09, 0.31], [0.09, 0.25]], width: 0.034 },
    { line: [[0.91, 0.31], [0.91, 0.25]], width: 0.034 },
    ...mirrored([[0.44, 0.16], [0.44, 0.05]], { width: 0.036 }),
    { line: [[0.26, 0.04], [0.74, 0.04]], width: 0.045 },
  ],
  motion: { kind: 'sway', seconds: 1.8, degrees: 24 },
};
