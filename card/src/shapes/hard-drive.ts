import { disc, rounded } from './draw';
import type { Shape, XY } from './shape';

const HUB: XY = [0.5, 0.62];

export const hardDrive: Shape = {
  id: 'hard-drive',
  label: 'Hard drive',
  family: 'data',
  keywords: ['hard drives', 'hard drive', 'external drive', 'external hard drive', 'hard disk', 'hard disks', 'hard disk drive', 'solid state drive', 'ssd', 'backup drive'],
  outline: [
    { line: rounded(0.14, 0.02, 0.86, 0.98, 0.06), width: 0.045 },
    // The platter, and the marks on it that show it spin.
    { arc: [...HUB, 0.29, 0, 360], width: 0.036 },
    { arc: [...HUB, 0.075, 0, 360], width: 0.028 },
    { arc: [...HUB, 0.19, 20, 80], width: 0.022, part: 'spin' },
    { arc: [...HUB, 0.19, 200, 260], width: 0.022, part: 'spin' },
    // The arm that reads it.
    { arc: [0.72, 0.17, 0.065, 0, 360], width: 0.03 },
    { line: [[0.68, 0.23], [0.56, 0.44]], width: 0.042 },
    { line: [[0.26, 0.12], [0.48, 0.12]], width: 0.026 },
    { line: [[0.26, 0.2], [0.42, 0.2]], width: 0.026 },
    { fill: disc(0.5, 0.62, 0.025) },
  ],
  motion: { kind: 'hands', pivot: HUB, turns: { spin: 2.2 } },
};
