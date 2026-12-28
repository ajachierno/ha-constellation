import { disc } from './draw';
import type { Shape } from './shape';

export const graduationCap: Shape = {
  id: 'graduation-cap',
  label: 'Graduation cap',
  family: 'good news',
  keywords: ['graduation', 'graduate', 'graduated', 'graduation cap', 'diploma', 'college', 'university'],
  outline: [
    // The board, seen from a little above.
    { line: [[0.5, 0.88], [0.96, 0.67], [0.5, 0.46], [0.04, 0.67], [0.5, 0.88]], width: 0.045, weight: 1.3 },
    // The cap under it.
    { line: [[0.23, 0.57], [0.23, 0.31]], width: 0.042 },
    { arc: [0.5, 0.31, 0.27, 180, 360], ry: 0.13, width: 0.042 },
    { line: [[0.77, 0.31], [0.77, 0.57]], width: 0.042 },
    // The button, the cord and the tassel.
    { fill: disc(0.5, 0.67, 0.032), weight: 2 },
    { line: [[0.5, 0.67], [0.9, 0.6], [0.9, 0.34]], width: 0.024 },
    { line: [[0.9, 0.34], [0.855, 0.16], [0.945, 0.16], [0.9, 0.34]], width: 0.03 },
 ],
  motion: { kind: 'bob', seconds: 2.6, y: 0.045 },
};
