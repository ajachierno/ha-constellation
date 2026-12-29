import { around, disc, rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

const HUBS: readonly XY[] = [[0.17, 0.16], [0.5, 0.16], [0.83, 0.16]];
const wheel = (hub: XY, i: number): Piece[] => [
  { arc: [...hub, 0.115, 0, 360], width: 0.044, part: `wheel${i + 1}` },
  ...[0, 60, 120].map((a): Piece => ({ line: [around(hub, 0.1, a), around(hub, 0.1, a + 180)], width: 0.018, part: `wheel${i + 1}` })),
];

export const rover: Shape = {
  id: 'rover',
  label: 'Planetary rover',
  family: 'travel',
  keywords: ['mars rover', 'mars rovers', 'lunar rover', 'moon rover', 'moon buggy', 'surface of mars', 'on mars', 'red planet', 'martian'],
  outline: [
    ...HUBS.flatMap(wheel),
    // What holds the wheels.
    { line: [[0.17, 0.16], [0.31, 0.36], [0.5, 0.16]], width: 0.032 },
    { line: [[0.31, 0.36], [0.66, 0.36], [0.83, 0.16]], width: 0.032 },
    { line: rounded(0.17, 0.4, 0.74, 0.56, 0.03), width: 0.046 },
    // The panel on its back.
    { line: [[0.05, 0.64], [0.5, 0.64]], width: 0.044 },
    { line: [[0.28, 0.64], [0.28, 0.56]], width: 0.03 },
    // The mast and its camera.
    { line: [[0.63, 0.56], [0.63, 0.79]], width: 0.036 },
    { line: rounded(0.52, 0.79, 0.78, 0.94, 0.03), width: 0.04, part: 'head' },
    { fill: disc(0.7, 0.865, 0.035), weight: 1.6, part: 'head' },
    // The arm.
    { line: [[0.74, 0.49], [0.88, 0.58], [0.95, 0.42]], width: 0.032 },
  ],
  motion: [
    { kind: 'hands', pivot: HUBS[0]!, turns: { wheel1: 5, wheel2: 5, wheel3: 5 }, pivots: { wheel1: HUBS[0]!, wheel2: HUBS[1]!, wheel3: HUBS[2]! } },
    { kind: 'bob', seconds: 3, x: 0.02, part: 'head' },
  ],
};
