import { disc } from './draw';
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

export const baton: Shape = {
  id: 'baton',
  label: 'Conductor',
  family: 'media',
  keywords: ['conductor', 'conductors', 'baton', 'maestro', 'orchestra conductor', 'philharmonic', 'concert hall'],
  except: ['train conductor', 'heat conductor', 'electrical conductor', 'lightning conductor', 'pass the baton', 'passed the baton', 'passing the baton', 'relay baton', 'police baton'],
  outline: [
    // The baton, from its tip to the cork in the palm.
    { line: [[0.2, 0.9], [0.55, 0.43]], width: 0.032, weight: 1.4 },
    // The back of the hand and the wrist, then the curled fingers.
    { line: smooth([[0.5, 0.49], [0.6, 0.53], [0.71, 0.49], [0.78, 0.4], [0.84, 0.28]]), width: 0.042 },
    { line: smooth([[0.5, 0.49], [0.43, 0.45], [0.45, 0.4], [0.52, 0.41]]), width: 0.038 },
    { line: smooth([[0.45, 0.4], [0.4, 0.35], [0.43, 0.3], [0.52, 0.33]]), width: 0.038 },
    { line: smooth([[0.43, 0.3], [0.42, 0.24], [0.48, 0.21], [0.56, 0.25]]), width: 0.038 },
    { line: smooth([[0.48, 0.21], [0.56, 0.17], [0.66, 0.17]]), width: 0.04 },
    // The cuff with its button, and the sleeve.
    { line: [[0.62, 0.12], [0.88, 0.32], [0.94, 0.24], [0.68, 0.04], [0.62, 0.12]], width: 0.038 },
    { fill: disc(0.84, 0.225, 0.02), weight: 1.8 },
    // The beat it draws in the air.
    { arc: [0.5, 0.45, 0.47, 88, 116], width: 0.03, weight: 1.2 },
    { arc: [0.5, 0.45, 0.35, 78, 108], width: 0.026 },
    { arc: [0.5, 0.45, 0.47, 140, 168], width: 0.03, weight: 1.2 },
    { arc: [0.5, 0.45, 0.35, 148, 178], width: 0.026 },
  ],
  motion: { kind: 'rock', seconds: 1.6, degrees: 12 },
};
