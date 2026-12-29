import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const MIDDLE: XY = [0.5, 0.78];
const rays = [-152, -121, -90, -59, -28].map((turn): Piece => ({ line: [around(MIDDLE, 0.42, turn), around(MIDDLE, turn === -90 ? 0.7 : 0.54, turn)], width: 0.04, part: 'light' }));

export const ceilingLight: Shape = {
  id: 'ceiling-light',
  label: 'Ceiling light',
  family: 'home',
  keywords: ['ceiling light', 'ceiling lights', 'ceiling lamp', 'overhead light', 'overhead lights', 'recessed lights', 'recessed lighting', 'hallway light', 'hallway lights', 'light fixture'],
  outline: [
    { line: [[0.03, 0.96], [0.97, 0.96]], width: 0.04 },
    // The plate, and the glass bowl under it.
    { line: [[0.22, 0.94], [0.22, 0.8]], width: 0.04 },
    { line: [[0.78, 0.94], [0.78, 0.8]], width: 0.04 },
    { line: [[0.14, 0.79], [0.86, 0.79]], width: 0.046 },
    { arc: [0.5, 0.78, 0.32, 180, 360], ry: 0.27, width: 0.046 },
    { arc: [0.5, 0.78, 0.2, 195, 250], ry: 0.17, width: 0.026 },
    { fill: disc(0.5, 0.475, 0.028), weight: 2 },
    ...rays,
  ],
  motion: { kind: 'signal', parts: ['light'], seconds: 2.8, low: 0.2 },
};
