import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const BACK: XY = [0.23, 0.33];
const FRONT: XY = [0.77, 0.33];
const CRANK: XY = [0.46, 0.33];
const wheel = (centre: XY, part: string): Piece[] => [
  { arc: [...centre, 0.21, 0, 360], width: 0.038 },
  ...[0, 45, 90, 135].map((turn): Piece => ({ line: [around(centre, 0.18, turn), around(centre, 0.18, turn + 180)], width: 0.012, weight: 0.7, part })),
];

export const bicycle: Shape = {
  id: 'bicycle',
  label: 'Bicycle',
  family: 'travel',
  keywords: ['bicycle', 'bicycles', 'bike', 'bikes', 'bike ride', 'cycling'],
  except: ['exercise bike'],
  outline: [
    ...wheel(BACK, 'wheel1'),
    ...wheel(FRONT, 'wheel2'),
    // The frame.
    { line: [BACK, [0.37, 0.64], [0.67, 0.64], CRANK, BACK], width: 0.036 },
    { line: [CRANK, [0.35, 0.72]], width: 0.036 },
    { line: [[0.26, 0.73], [0.44, 0.73]], width: 0.05 },
    // The fork and the handlebar.
    { line: [FRONT, [0.65, 0.78], [0.76, 0.81], [0.81, 0.75]], width: 0.036 },
    { arc: [...CRANK, 0.05, 0, 360], width: 0.026 },
 ],
  motion: { kind: 'hands', pivot: [0.5, 0.33], turns: { wheel1: 2.6, wheel2: 2.6 }, pivots: { wheel1: BACK, wheel2: FRONT } },
};
