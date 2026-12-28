import { mirrored } from './draw';
import type { Piece, Shape, XY } from './shape';

/** The marks down the middle, wider the nearer they are. */
const marks = ([[0.62, 0.55, 0.018], [0.48, 0.38, 0.03], [0.3, 0.12, 0.048]] as const).map(([far, near, half], i): Piece & { part: string } => {
  const corners: XY[] = [[0.5 - half * 0.7, far], [0.5 + half * 0.7, far], [0.5 + half, near], [0.5 - half, near]];
  return { fill: corners, weight: 2.4, part: `mark${i + 1}` };
});

export const road: Shape = {
  id: 'road',
  label: 'Road',
  family: 'travel',
  keywords: ['roads', 'highway', 'highways', 'freeway', 'interstate', 'road trip', 'road closure', 'traffic', 'pothole'],
  outline: [
    ...mirrored([[0.04, 0.05], [0.45, 0.68]], { width: 0.05, weight: 1.3 }),
    ...mirrored([[0.02, 0.68], [0.45, 0.68]], { width: 0.03 }),
    ...marks,
    // Hills, and the sun between them.
    { line: [[0.06, 0.68], [0.23, 0.9], [0.38, 0.7]], width: 0.03 },
    { arc: [0.66, 0.68, 0.13, 0, 180], width: 0.03 },
  ],
  motion: { kind: 'signal', parts: marks.map(({ part }) => part), seconds: 1.8, low: 0.15 },
};
