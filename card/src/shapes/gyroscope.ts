import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const LEAN = (-16 * Math.PI) / 180;
const MIDDLE: XY = [0.52, 0.56];
/** A point `across` the gyroscope and `up` its axle, all of it leaning as it spins. */
const at = (across: number, up: number): XY => [
  MIDDLE[0] + across * Math.cos(LEAN) - up * Math.sin(LEAN),
  MIDDLE[1] + across * Math.sin(LEAN) + up * Math.cos(LEAN),
];
const loop = (half: number, high: number, up: number, width: number): Piece => ({
  line: Array.from({ length: 41 }, (_, i): XY => {
    const a = (i * 9 * Math.PI) / 180;
    return at(half * Math.cos(a), up + high * Math.sin(a));
  }),
  width,
});

export const gyroscope: Shape = {
  id: 'gyroscope',
  label: 'Gyroscope',
  family: 'tools',
  keywords: ['gyroscope', 'gyroscopes', 'gyro sensor', 'spinning top', 'spinning tops', 'accelerometer', 'accelerometers', 'angular momentum', 'gimbal', 'gimbals'],
  outline: [
    // The cage and the axle.
    loop(0.33, 0.33, 0, 0.042),
    { line: [at(0, 0.41), at(0, 0.1)], width: 0.034 },
    { line: [at(0, -0.12), at(0, -0.42)], width: 0.034 },
    // The wheel that spins, wide enough to pass through the cage.
    loop(0.42, 0.11, 0.02, 0.044),
    { line: [at(-0.42, 0.02), ...Array.from({ length: 21 }, (_, i) => around([0, -0.06], 1, 180 + i * 9)).map(([x, y]) => at(0.42 * x, -0.06 + 0.11 * (y + 0.06))), at(0.42, 0.02)], width: 0.034 },
    loop(0.12, 0.035, 0.02, 0.026),
    { fill: disc(...at(0, 0.41), 0.03), weight: 1.6 },
    // The stand.
    { line: [[0.33, 0.17], [0.41, 0.135], [0.49, 0.17]], width: 0.036 },
    { line: [[0.41, 0.135], [0.41, 0.04]], width: 0.036 },
    { line: [[0.25, 0.04], [0.57, 0.04]], width: 0.046 },
  ],
  motion: { kind: 'rock', seconds: 2.6, degrees: 10 },
};
