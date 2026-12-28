import { ARROW } from './arrow-up';
import type { Shape, XY } from './shape';

const arrow = ARROW.map(([x, y]): XY => [x, 1 - y]);

export const arrowDown: Shape = {
  id: 'arrow-down',
  label: 'Arrow down',
  family: 'data',
  keywords: ['decreased', 'down from', 'dropped', 'fell by', 'fell to', 'went down by', 'went down to', 'went down from'],
  weak: ['fell', 'lower'],
  outline: [
    { line: arrow, width: 0.05 },
    { fill: arrow, weight: 0.12 },
  ],
  motion: { kind: 'shift', seconds: 2.6, y: -0.08 },
};
