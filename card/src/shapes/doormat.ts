import { disc } from './draw';
import type { Piece, Shape, XY } from './shape';

/** A stroke of a letter on the mat, which is wider at the near side. `x` counts from the middle of the mat. */
const ink = (at: readonly XY[]): Piece => ({
  line: at.map(([x, up]): XY => [0.5 + x * (1.12 - up * 0.22), 0.13 + up * 0.18]),
  width: 0.028,
  part: 'word',
});

export const doormat: Shape = {
  id: 'doormat',
  label: 'Doormat',
  family: 'home',
  keywords: ['doormat', 'doormats', 'door mat', 'door mats', 'welcome mat', 'wipe your feet', 'under the mat'],
  outline: [
    // The foot of the door.
    { line: [[0.2, 0.46], [0.2, 0.96], [0.8, 0.96], [0.8, 0.46]], width: 0.042 },
    { line: [[0.06, 0.46], [0.94, 0.46]], width: 0.034 },
    { line: [[0.31, 0.56], [0.31, 0.86], [0.69, 0.86], [0.69, 0.56], [0.31, 0.56]], width: 0.022 },
    { fill: disc(0.75, 0.72, 0.024), weight: 1.5 },
    // The mat, and hello on it.
    { line: [[0.13, 0.38], [0.87, 0.38], [0.97, 0.05], [0.03, 0.05], [0.13, 0.38]], width: 0.045 },
    ink([[-0.33, 0], [-0.33, 1]]),
    ink([[-0.33, 0.5], [-0.23, 0.5]]),
    ink([[-0.23, 0], [-0.23, 1]]),
    ink([[-0.08, 1], [-0.17, 1], [-0.17, 0], [-0.08, 0]]),
    ink([[-0.17, 0.5], [-0.1, 0.5]]),
    ink([[-0.03, 1], [-0.03, 0], [0.05, 0]]),
    ink([[0.1, 1], [0.1, 0], [0.18, 0]]),
    ink([[0.23, 0.2], [0.23, 0.8], [0.26, 1], [0.31, 1], [0.34, 0.8], [0.34, 0.2], [0.31, 0], [0.26, 0], [0.23, 0.2]]),
  ],
  motion: { kind: 'signal', parts: ['word'], seconds: 3.4, low: 0.4 },
};
