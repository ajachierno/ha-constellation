import { disc } from './draw';
import type { Shape, XY } from './shape';

/** The camera points down to the left. A place on it, along from its middle and up from its axis. */
const TILT = (17 * Math.PI) / 180;
const on = (along: number, up: number): XY => [0.47 + along * Math.cos(TILT) - up * Math.sin(TILT), 0.64 + along * Math.sin(TILT) + up * Math.cos(TILT)];
/** Its round front, seen partly from the side. */
const face = (size: number): XY[] => Array.from({ length: 25 }, (_, i) => on(-0.27 + 0.55 * size * Math.cos((i * Math.PI) / 12), size * Math.sin((i * Math.PI) / 12)));

export const securityCamera: Shape = {
  id: 'security-camera',
  label: 'Security camera',
  family: 'home',
  keywords: ['security camera', 'security cameras', 'outdoor camera', 'outdoor cameras', 'driveway camera', 'backyard camera', 'front door camera', 'surveillance', 'camera feed', 'cctv'],
  outline: [
    // The barrel, and the hood over it.
    { line: [on(-0.27, 0.15), on(0.36, 0.15), on(0.36, -0.15), on(-0.27, -0.15)], width: 0.045 },
    { line: [on(-0.4, 0.22), on(0.3, 0.22)], width: 0.04 },
    { line: face(0.15), width: 0.04 },
    { line: face(0.075), width: 0.03, part: 'lens' },
    { fill: disc(...on(0.24, 0.02), 0.028), weight: 2.2, part: 'light' },
    // The arm, and its plate on the wall.
    { line: [on(0.12, -0.15), [0.62, 0.3], [0.88, 0.3]], width: 0.05 },
    { line: [[0.9, 0.12], [0.9, 0.48], [0.97, 0.48], [0.97, 0.12], [0.9, 0.12]], width: 0.04 },
  ],
  motion: [
    { kind: 'sway', seconds: 6, degrees: 24 },
    { kind: 'signal', parts: ['light', 'lens'], seconds: 2.4, low: 0.3 },
  ],
};
