import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const SUN: XY = [0.5, 0.76];
const rays = [-25, 20, 55, 90, 125, 160, 205].map((turn): Piece => ({ line: [around(SUN, 0.17, turn), around(SUN, 0.235, turn)], width: 0.034 }));
/** The light that falls on the sensor, in three steps on the way down. */
const beams = [0.53, 0.455, 0.38].flatMap((y, i): Piece[] =>
  [-1, 0, 1].map((side) => ({ line: [[0.5 + side * (0.1 + i * 0.03), y], [0.5 + side * (0.115 + i * 0.03), y - 0.035]], width: 0.034, weight: 1.6, part: `beam${i + 1}` })),
);

export const lightSensor: Shape = {
  id: 'light-sensor',
  label: 'Light sensor',
  family: 'data',
  keywords: ['light sensor', 'light sensors', 'light level', 'light levels', 'ambient light', 'illuminance', 'brightness sensor', 'daylight sensor', 'dusk to dawn', 'lux'],
  outline: [
    { arc: [...SUN, 0.11, 0, 360], width: 0.042 },
    ...rays,
    ...beams,
    // The sensor: a clear dome over its eye, on a flat base.
    { arc: [0.5, 0.12, 0.23, 0, 180], ry: 0.19, width: 0.042 },
    { line: [[0.14, 0.12], [0.86, 0.12], [0.86, 0.03], [0.14, 0.03], [0.14, 0.12]], width: 0.04 },
    { fill: disc(0.5, 0.18, 0.045), weight: 1.8 },
  ],
  motion: { kind: 'signal', parts: ['beam1', 'beam2', 'beam3'], seconds: 1.8, low: 0.2 },
};
