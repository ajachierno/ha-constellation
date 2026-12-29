import { around, rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

/** A capsule lying at an angle, with the join across its middle. */
const capsule = (middle: XY, turn: number, part: string): Piece[] => {
  const [reach, radius] = [0.07, 0.058];
  const [a, b] = [around(middle, reach, turn), around(middle, reach, turn + 180)];
  const end = (at: XY, facing: number) => [-90, -60, -30, 0, 30, 60, 90].map((step) => around(at, radius, facing + step));
  const edge = [...end(a, turn), ...end(b, turn + 180)];
  return [
    { line: [...edge, edge[0]!], width: 0.032, part },
    { line: [around(middle, radius, turn + 90), around(middle, radius, turn - 90)], width: 0.024, part },
  ];
};

export const vitamins: Shape = {
  id: 'vitamins',
  label: 'Vitamins',
  family: 'home',
  keywords: ['vitamins', 'vitamin', 'vitamin c', 'vitamin d', 'multivitamin', 'multivitamins', 'supplement', 'supplements', 'probiotic', 'probiotics', 'fish oil', 'magnesium', 'melatonin'],
  outline: [
    // The cap with its ridges.
    { line: rounded(0.12, 0.8, 0.6, 0.97, 0.03), width: 0.042 },
    ...[0.24, 0.36, 0.48].map((x): Piece => ({ line: [[x, 0.93], [x, 0.84]], width: 0.022 })),
    // The bottle and its label.
    { line: [[0.17, 0.8], [0.17, 0.74], [0.08, 0.66], [0.06, 0.58], [0.06, 0.1], [0.1, 0.05], [0.62, 0.05], [0.66, 0.1], [0.66, 0.58], [0.64, 0.66], [0.55, 0.74], [0.55, 0.8]], width: 0.046 },
    { line: [[0.06, 0.57], [0.66, 0.57]], width: 0.026 },
    { line: [[0.06, 0.19], [0.66, 0.19]], width: 0.026 },
    { arc: [0.36, 0.38, 0.115, 50, 310], width: 0.042, weight: 1.3 },
    // Two capsules beside it.
    ...capsule([0.84, 0.36], 65, 'capsule1'),
    ...capsule([0.85, 0.12], 10, 'capsule2'),
  ],
  motion: [
    { kind: 'bob', part: 'capsule1', seconds: 2.4, y: 0.03 },
    { kind: 'bob', part: 'capsule2', seconds: 3, y: 0.02 },
  ],
};
