import { rounded } from './draw';
import type { Shape, XY } from './shape';

/** The worm: a wave that narrows to a point. */
const worm = Array.from({ length: 73 }, (_, i): XY => {
  const t = i / 72;
  return [0.5 + 0.12 * Math.min(1, (1 - t) * 5) * Math.min(1, t * 8) * Math.sin(t * Math.PI * 9), 0.56 - t * 0.53];
});

export const corkscrew: Shape = {
  id: 'corkscrew',
  label: 'Corkscrew',
  family: 'home',
  keywords: ['corkscrew', 'corkscrews', 'wine cork', 'pull the cork', 'uncork', 'open the wine', 'wine opener', 'open a bottle'],
  outline: [
    // The wooden grip, its two bands, and the shank.
    { line: rounded(0.12, 0.77, 0.88, 0.96, 0.09), width: 0.046 },
    { line: [[0.27, 0.77], [0.27, 0.96]], width: 0.024 },
    { line: [[0.73, 0.77], [0.73, 0.96]], width: 0.024 },
    { line: [[0.43, 0.77], [0.43, 0.7], [0.57, 0.7], [0.57, 0.77]], width: 0.032 },
    { line: [[0.5, 0.7], [0.5, 0.56]], width: 0.042 },
    { line: worm, width: 0.042, weight: 1.4 },
  ],
  motion: { kind: 'sway', seconds: 2.4, degrees: 38 },
};
