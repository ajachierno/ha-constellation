import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const HUB: XY = [0.38, 0.33];
const CASTER: XY = [0.76, 0.11];

export const wheelchair: Shape = {
  id: 'wheelchair',
  label: 'Wheelchair',
  family: 'home',
  keywords: ['wheelchair', 'wheelchairs', 'wheelchair accessible', 'wheelchair ramp', 'accessible entrance', 'disability', 'disabled parking', 'handicap', 'mobility aid'],
  outline: [
    // The big wheel, its rim to push by and its spokes.
    { arc: [...HUB, 0.29, 0, 360], width: 0.046 },
    { arc: [...HUB, 0.225, 0, 360], width: 0.02 },
    ...[0, 60, 120].map((turn): Piece => ({ line: [around(HUB, 0.22, turn), around(HUB, 0.22, turn + 180)], width: 0.018, part: 'spokes' })),
    { fill: disc(...HUB, 0.035), weight: 2 },
    // The back with its handle, the seat, the leg and the footrest.
    { line: [[0.08, 0.95], [0.21, 0.95], [0.26, 0.56]], width: 0.046 },
    { line: [[0.26, 0.56], [0.72, 0.56], [0.79, 0.27], [0.95, 0.27]], width: 0.046 },
    { line: [[0.235, 0.75], [0.62, 0.75], [0.62, 0.56]], width: 0.036 },
    // The small wheel.
    { line: [[0.68, 0.4], [0.76, 0.11]], width: 0.03 },
    { arc: [...CASTER, 0.075, 0, 360], width: 0.036 },
  ],
  motion: { kind: 'hands', pivot: HUB, turns: { spokes: 5 } },
};
