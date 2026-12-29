import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const HUB: XY = [0.38, 0.23];
const TILT = (28 * Math.PI) / 180;
/** A point `u` along the barrel from its back end and `v` above its middle. */
const at = (u: number, v: number): XY => [0.17 + u * Math.cos(TILT) - v * Math.sin(TILT), 0.42 + u * Math.sin(TILT) + v * Math.cos(TILT)];

export const cannon: Shape = {
  id: 'cannon',
  label: 'Cannon',
  family: 'travel',
  keywords: ['cannon', 'cannons', 'cannonball', 'cannonballs', 'cannon fire', 'artillery', 'civil war', 'battle of gettysburg'],
  except: ['loose cannon', 'nick cannon'],
  outline: [
    // The barrel, with a ring at the mouth and a knob behind.
    { line: [at(0.54, 0.085), at(0.04, 0.125), at(-0.02, 0.07), at(-0.02, -0.07), at(0.04, -0.125), at(0.54, -0.085)], width: 0.046 },
    { line: [at(0.54, 0.125), at(0.62, 0.125), at(0.62, -0.125), at(0.54, -0.125), at(0.54, 0.125)], width: 0.036 },
    { line: [at(0.14, 0.115), at(0.14, -0.115)], width: 0.026 },
    { fill: disc(...at(-0.075, 0), 0.035), weight: 1.5 },
    // The wheel, and the tail of the carriage.
    { arc: [...HUB, 0.185, 0, 360], width: 0.042 },
    ...[0, 60, 120].map((turn): Piece => ({ line: [around(HUB, 0.17, turn), around(HUB, 0.17, turn + 180)], width: 0.022 })),
    { line: [[0.21, 0.16], [0.04, 0.05]], width: 0.05 },
    // The shot.
    { fill: disc(0.9, 0.81, 0.06), weight: 1.2, part: 'shot' },
    { line: [at(0.7, 0.07), at(0.77, 0.09)], width: 0.026, weight: 1.6, part: 'shot' },
    { line: [at(0.7, -0.07), at(0.79, -0.09)], width: 0.026, weight: 1.6, part: 'shot' },
  ],
  motion: [
    { kind: 'flash', seconds: 1.6, low: 0.7 },
    { kind: 'rock', seconds: 1.6, degrees: 5 },
    { kind: 'bob', part: 'shot', seconds: 1.6, x: 0.02, y: 0.015 },
  ],
};
