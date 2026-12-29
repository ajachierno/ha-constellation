import { around } from './draw';
import type { Shape, XY } from './shape';

const HALF: XY = [0.62, 0.4];
/** The whole nut, left open where the half in front covers it. */
const whole = Array.from({ length: 121 }, (_, i) => around([0.35, 0.63], 0.31, i * 3 - 60)).filter(
  ([x, y]) => ((x - HALF[0]) / 0.38) ** 2 + ((y - HALF[1]) / 0.17) ** 2 > 1 && (y > HALF[1] || Math.hypot(x - HALF[0], y - HALF[1]) > 0.37),
);

export const coconut: Shape = {
  id: 'coconut',
  label: 'Coconut',
  family: 'home',
  keywords: ['coconuts', 'coconut', 'coconut milk', 'coconut water', 'coconut oil', 'coconut cream', 'coconut shell', 'shredded coconut', 'a coconut', 'coconut flakes'],
  outline: [
    { line: whole, width: 0.045 },
    // Its three eyes.
    { arc: [0.27, 0.76, 0.028, 0, 360], width: 0.028 },
    { arc: [0.4, 0.78, 0.028, 0, 360], width: 0.028 },
    { arc: [0.32, 0.65, 0.028, 0, 360], width: 0.028 },
    // The half in front, with its white lining.
    { arc: [...HALF, 0.34, 0, 360], ry: 0.13, width: 0.042 },
    { arc: [...HALF, 0.26, 0, 360], ry: 0.08, width: 0.026 },
    { arc: [...HALF, 0.34, 180, 360], width: 0.045 },
    { line: [[0.44, 0.19], [0.5, 0.14]], width: 0.022 },
    { line: [[0.6, 0.18], [0.67, 0.18]], width: 0.022 },
    { line: [[0.76, 0.2], [0.81, 0.25]], width: 0.022 },
  ],
  motion: { kind: 'rock', seconds: 3.4, degrees: 9 },
};
