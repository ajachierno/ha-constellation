import { around } from './draw';
import type { Shape, XY } from './shape';

const MIDDLE: XY = [0.46, 0.46];

export const pieChart: Shape = {
  id: 'pie-chart',
  label: 'Pie chart',
  family: 'data',
  keywords: ['pie chart', 'pie charts', 'portfolio', 'portfolios', 'market share', 'asset allocation', 'mutual fund', 'mutual funds', 'index fund'],
  outline: [
    { arc: [0.46, 0.46, 0.42, 90, 360], width: 0.045 },
    { line: [[0.46, 0.88], MIDDLE, [0.88, 0.46]], width: 0.042 },
    { line: [MIDDLE, around(MIDDLE, 0.42, 205)], width: 0.036 },
    { line: [MIDDLE, around(MIDDLE, 0.42, 300)], width: 0.036 },
    // The slice that is pulled out.
    { arc: [0.56, 0.56, 0.4, 0, 90], width: 0.045, part: 'slice' },
    { line: [[0.56, 0.96], [0.56, 0.56], [0.96, 0.56]], width: 0.042, part: 'slice' },
  ],
  motion: { kind: 'shift', part: 'slice', seconds: 3, x: 0.03, y: 0.03 },
};
