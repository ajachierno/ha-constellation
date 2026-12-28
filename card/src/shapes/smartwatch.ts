import { rounded } from './draw';
import type { Shape, XY } from './shape';

const MIDDLE: XY = [0.5, 0.5];

export const smartwatch: Shape = {
  id: 'smartwatch',
  label: 'Smartwatch',
  family: 'time',
  keywords: ['smartwatch', 'smart watch', 'apple watch', 'galaxy watch', 'fitness tracker', 'step count', 'your watch'],
  outline: [
    { line: rounded(0.2, 0.23, 0.8, 0.77, 0.12), width: 0.05, weight: 1.2 },
    // The strap, above and below.
    { line: [[0.3, 0.77], [0.35, 0.97], [0.65, 0.97], [0.7, 0.77]], width: 0.042 },
    { line: [[0.3, 0.23], [0.35, 0.03], [0.65, 0.03], [0.7, 0.23]], width: 0.042 },
    { line: [[0.86, 0.45], [0.86, 0.57]], width: 0.05 },
    { line: [MIDDLE, [0.39, 0.56]], width: 0.042, weight: 1.5, part: 'hour' },
    { line: [MIDDLE, [0.6, 0.66]], width: 0.034, weight: 1.5, part: 'minute' },
  ],
  motion: { kind: 'hands', pivot: MIDDLE, turns: { minute: 4, hour: 48 } },
};
