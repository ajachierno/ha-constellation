import { disc, mirrored, rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

/** The left lamp points down and out. A place on it, along from its back and off to the side of its axis. */
const TURN = (-110 * Math.PI) / 180;
const on = (along: number, off: number): XY => [0.34 + along * Math.cos(TURN) - off * Math.sin(TURN), 0.79 + along * Math.sin(TURN) + off * Math.cos(TURN)];
const rays = [-0.11, 0, 0.11].flatMap((off): Piece[] => mirrored([on(0.31, off), on(0.63, off * 1.15)], { width: 0.034, part: 'light' }));

export const floodlight: Shape = {
  id: 'floodlight',
  label: 'Floodlight',
  family: 'home',
  keywords: ['floodlight', 'floodlights', 'security light', 'security lights', 'driveway light', 'driveway lights', 'outdoor lights', 'outside lights', 'backyard lights', 'exterior lights'],
  outline: [
    // The box on the wall, with the eye that sets them off.
    { line: rounded(0.42, 0.7, 0.58, 0.97, 0.03), width: 0.042 },
    { fill: disc(0.5, 0.78, 0.035), weight: 1.8 },
    ...mirrored([[0.42, 0.89], [0.34, 0.89], on(0, 0)], { width: 0.045 }),
    ...mirrored([on(0, -0.06), on(0, 0.06), on(0.12, 0.09), on(0.24, 0.15), on(0.24, -0.15), on(0.12, -0.09), on(0, -0.06)], { width: 0.042 }),
    ...rays,
  ],
  motion: { kind: 'signal', parts: ['light'], seconds: 2.6, low: 0.15 },
};
