import { disc, rounded } from './draw';
import type { Shape } from './shape';

const SLOT = 0.4;

export const printer: Shape = {
  id: 'printer',
  label: 'Printer',
  family: 'tools',
  keywords: ['printer', 'printing'],
  weak: ['print', 'printed'],
  except: ['fine print', 'in print'],
  outline: [
    { line: rounded(0.04, 0.26, 0.96, 0.68, 0.06), width: 0.045 },
    // The paper waiting at the back.
    { line: [[0.24, 0.7], [0.24, 0.96], [0.76, 0.96], [0.76, 0.7]], width: 0.035 },
    { line: [[0.17, SLOT], [0.83, SLOT]], width: 0.04 },
    { fill: disc(0.84, 0.56, 0.035), weight: 2.2 },
    // The sheet that comes out, with something on it.
    { line: [[0.24, SLOT], [0.24, 0.04], [0.76, 0.04], [0.76, SLOT]], width: 0.035, part: 'sheet' },
    { line: [[0.33, 0.27], [0.67, 0.27]], width: 0.028, part: 'sheet' },
    { line: [[0.33, 0.16], [0.57, 0.16]], width: 0.028, part: 'sheet' },
  ],
  motion: {
    kind: 'acts',
    seconds: 4,
    acts: { sheet: { high: [[0.2, 0.1], [1.7, 1], [2.8, 1], [3.8, 0.1]], pivot: [0.5, SLOT] } },
  },
};
