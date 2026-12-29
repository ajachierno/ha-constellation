import { around, disc } from './draw';
import type { Shape, XY } from './shape';

const LAMP: XY = [0.5, 0.82];
const R = 0.125;

/** A battery on the left, a lamp at the top and a switch at the bottom, joined in a loop. */
export const circuit: Shape = {
  id: 'circuit',
  label: 'Electric circuit',
  family: 'tools',
  keywords: ['circuit diagram', 'circuit diagrams', 'electric circuit', 'electrical circuit', 'electrical circuits', 'short circuit', 'wiring diagram', 'ohms law', 'resistor', 'resistors'],
  outline: [
    // The wires.
    { line: [[0.375, 0.82], [0.17, 0.82], [0.17, 0.57]], width: 0.036 },
    { line: [[0.625, 0.82], [0.91, 0.82], [0.91, 0.16], [0.68, 0.16]], width: 0.036 },
    { line: [[0.36, 0.16], [0.17, 0.16], [0.17, 0.41]], width: 0.036 },
    // The lamp.
    { arc: [...LAMP, R, 0, 360], width: 0.042, part: 'lamp' },
    { line: [around(LAMP, R, 45), around(LAMP, R, 225)], width: 0.028, part: 'lamp' },
    { line: [around(LAMP, R, 135), around(LAMP, R, 315)], width: 0.028, part: 'lamp' },
    // The battery: a long plate and a short one, twice.
    { line: [[0.05, 0.57], [0.29, 0.57]], width: 0.032 },
    { line: [[0.11, 0.517], [0.23, 0.517]], width: 0.04 },
    { line: [[0.05, 0.463], [0.29, 0.463]], width: 0.032 },
    { line: [[0.11, 0.41], [0.23, 0.41]], width: 0.04 },
    // The switch, open.
    { fill: disc(0.36, 0.16, 0.034), weight: 1.5 },
    { fill: disc(0.68, 0.16, 0.034), weight: 1.5 },
    { line: [[0.36, 0.16], [0.63, 0.32]], width: 0.038 },
  ],
  motion: { kind: 'pulse', seconds: 2, amount: 0.12, part: 'lamp', centre: LAMP },
};
