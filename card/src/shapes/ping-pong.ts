import type { Shape, XY } from './shape';

const HEAD: XY = [0.42, 0.58];
const RADIUS = 0.36;
/** A place on the paddle: `down` from the middle of the head towards the end of the handle, and `side` of it. */
const at = (down: number, side: number): XY => [HEAD[0] + (down + side) * Math.SQRT1_2, HEAD[1] + (side - down) * Math.SQRT1_2];
const EDGE = 0.25;
const half = Math.sqrt(RADIUS ** 2 - EDGE ** 2);

export const pingPong: Shape = {
  id: 'ping-pong',
  label: 'Ping pong',
  family: 'good news',
  keywords: ['ping pong', 'ping pong table', 'ping pong ball', 'ping pong paddle', 'table tennis'],
  outline: [
    { arc: [...HEAD, RADIUS, -34, 304], width: 0.045 },
    // Where the rubber ends.
    { line: [at(EDGE, -half), at(EDGE, half)], width: 0.032 },
    // The handle.
    { line: [at(0.355, 0.07), at(0.42, 0.055), at(0.7, 0.065), at(0.7, -0.065), at(0.42, -0.055), at(0.355, -0.07)], width: 0.042 },
    { line: [at(0.42, 0), at(0.64, 0)], width: 0.022 },
    { arc: [0.87, 0.82, 0.09, 0, 360], width: 0.036, part: 'ball' },
  ],
  motion: [
    { kind: 'shift', part: 'ball', seconds: 1.4, x: -0.03, y: -0.05 },
    { kind: 'rock', seconds: 2.8, degrees: 6 },
  ],
};
