import type { Shape, XY } from './shape';

export const ARROW: readonly XY[] = [[0.5, 0.95], [0.9, 0.53], [0.65, 0.53], [0.65, 0.06], [0.35, 0.06], [0.35, 0.53], [0.1, 0.53], [0.5, 0.95]];

export const arrowUp: Shape = {
  id: 'arrow-up',
  label: 'Arrow up',
  family: 'data',
  keywords: ['increased', 'up from', 'rose by', 'rose to', 'grew by', 'grew to'],
  weak: ['rose', 'grew', 'higher'],
  outline: [
    { line: ARROW, width: 0.05 },
    { fill: ARROW, weight: 0.12 },
  ],
  motion: { kind: 'shift', seconds: 2.6, y: 0.08 },
};
