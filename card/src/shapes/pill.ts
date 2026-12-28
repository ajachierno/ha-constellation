import { around } from './draw';
import type { Shape, XY } from './shape';

const TURN = 45;
const RADIUS = 0.19;
/** The middles of the two round ends. */
const LOW: XY = around([0.5, 0.5], 0.29, TURN + 180);
const HIGH: XY = around([0.5, 0.5], 0.29, TURN);
/** Half of the capsule, from the join round one end and back. */
const half = (end: XY, facing: number): XY[] => [
  around([0.5, 0.5], RADIUS, facing - 90),
  ...Array.from({ length: 13 }, (_, i) => around(end, RADIUS, facing - 90 + i * 15)),
  around([0.5, 0.5], RADIUS, facing + 90),
];

export const pill: Shape = {
  id: 'pill',
  label: 'Pill',
  family: 'home',
  keywords: ['pill', 'pills', 'medication', 'medications', 'medicine', 'prescription', 'prescriptions', 'vitamins', 'pharmacy'],
  weak: ['dose'],
  outline: [
    { line: half(LOW, TURN + 180), width: 0.045 },
    { line: half(HIGH, TURN), width: 0.045 },
    { line: [around([0.5, 0.5], RADIUS, TURN + 90), around([0.5, 0.5], RADIUS, TURN - 90)], width: 0.04 },
    { fill: half(LOW, TURN + 180), weight: 0.35 },
    // The light on the clear half.
    { line: [around([0.57, 0.57], 0.1, TURN + 90), around([0.72, 0.72], 0.1, TURN + 90)], width: 0.028 },
  ],
  motion: { kind: 'rock', seconds: 3.2, degrees: 16 },
};
