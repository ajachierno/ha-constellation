import { rounded } from './draw';
import type { Shape } from './shape';

export const rubberStamp: Shape = {
  id: 'rubber-stamp',
  label: 'Rubber stamp',
  family: 'mail',
  keywords: ['rubber stamp', 'rubber stamps', 'rubber stamped', 'stamp of approval', 'ink pad', 'stamp it', 'stamped and signed', 'notary', 'notarized'],
  outline: [
    // The knob, the neck and the block.
    { arc: [0.5, 0.79, 0.14, -50, 230], width: 0.045, part: 'stamp' },
    { line: [[0.41, 0.683], [0.44, 0.6], [0.43, 0.53], [0.36, 0.48]], width: 0.04, part: 'stamp' },
    { line: [[0.59, 0.683], [0.56, 0.6], [0.57, 0.53], [0.64, 0.48]], width: 0.04, part: 'stamp' },
    { line: rounded(0.14, 0.35, 0.86, 0.48, 0.03), width: 0.045, weight: 1.2, part: 'stamp' },
    { line: [[0.19, 0.3], [0.81, 0.3]], width: 0.034, part: 'stamp' },
    // The mark it has made.
    { line: rounded(0.12, 0.04, 0.88, 0.2, 0.03), width: 0.028 },
    { line: [[0.22, 0.12], [0.36, 0.12]], width: 0.036 },
    { line: [[0.43, 0.12], [0.57, 0.12]], width: 0.036 },
    { line: [[0.64, 0.12], [0.78, 0.12]], width: 0.036 },
  ],
  motion: { kind: 'shift', part: 'stamp', seconds: 2.2, y: -0.05 },
};
