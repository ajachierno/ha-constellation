import { around, disc } from './draw';
import type { Shape, XY } from './shape';

const [RX, RY, TOP, FOOT] = [0.4, 0.12, 0.54, 0.18];
/** A place on the front rim of a hoop at height `y`. */
const rim = (y: number, degrees: number): XY => {
  const [x, up] = around([0, 0], 1, degrees);
  return [0.5 + RX * x, y + RY * up];
};
/** The cords between the hoops. */
const cords = [180, 202, 225, 247, 270, 292, 315, 337, 360].map((degrees, i) => rim(i % 2 ? FOOT : TOP, degrees));

export const drum: Shape = {
  id: 'drum',
  label: 'Drum',
  family: 'media',
  keywords: ['drums', 'drum kit', 'drum set', 'drummer', 'drumming', 'drum roll', 'drumroll', 'percussion'],
  weak: ['drum'],
  outline: [
    { arc: [0.5, TOP, RX, 0, 360], ry: RY, width: 0.042, weight: 1.2 },
    { arc: [0.5, FOOT, RX, 180, 360], ry: RY, width: 0.042 },
    { line: [[0.1, TOP], [0.1, FOOT]], width: 0.042 },
    { line: [[0.9, TOP], [0.9, FOOT]], width: 0.042 },
    { line: cords, width: 0.024 },
    { line: [[0.08, 0.94], [0.4, 0.62]], width: 0.036, part: 'left' },
    { fill: disc(0.41, 0.61, 0.036), weight: 1.6, part: 'left' },
    { line: [[0.92, 0.94], [0.6, 0.62]], width: 0.036, part: 'right' },
    { fill: disc(0.59, 0.61, 0.036), weight: 1.6, part: 'right' },
  ],
  // The sticks keep different time, so they take turns.
  motion: [
    { kind: 'shift', part: 'left', seconds: 0.8, y: 0.05 },
    { kind: 'shift', part: 'right', seconds: 1.2, y: 0.05 },
  ],
};
