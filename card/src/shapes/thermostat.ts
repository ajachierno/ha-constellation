import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const MIDDLE: XY = [0.5, 0.5];
/** The scale, open at the foot. */
const ticks = Array.from({ length: 13 }, (_, i): Piece => ({
  line: [around(MIDDLE, 0.3, 225 - i * 22.5), around(MIDDLE, 0.37, 225 - i * 22.5)],
  width: 0.022,
}));

export const thermostat: Shape = {
  id: 'thermostat',
  label: 'Thermostat',
  family: 'home',
  keywords: ['thermostats', 'smart thermostat', 'thermostat schedule', 'set point', 'setpoint', 'heating schedule', 'heat mode', 'cool mode'],
  outline: [
    { arc: [...MIDDLE, 0.47, 0, 360], width: 0.05 },
    ...ticks,
    // Warmer and cooler.
    { line: [[0.39, 0.55], [0.5, 0.66], [0.61, 0.55]], width: 0.045, part: 'warmer' },
    { line: [[0.39, 0.45], [0.5, 0.34], [0.61, 0.45]], width: 0.045, part: 'cooler' },
    { fill: disc(0.5, 0.17, 0.03) },
 ],
  motion: { kind: 'signal', parts: ['warmer', 'cooler'], seconds: 3, low: 0.3 },
};
