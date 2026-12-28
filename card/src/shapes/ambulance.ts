import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const wheels = ([[0.23, 0.22], [0.77, 0.22]] as const).map((centre, i) => {
  const part = `wheel${i + 1}`;
  const pieces: Piece[] = [
    { arc: [...centre, 0.1, 0, 360], width: 0.04, weight: 1.2 },
    ...[0, 60, 120].map((turn): Piece => ({ line: [around(centre, 0.065, turn), around(centre, 0.065, turn + 180)], width: 0.015, part })),
  ];
  return { centre, part, pieces };
});
const [CX, CY, ARM, HALF] = [0.32, 0.53, 0.14, 0.045];
const CROSS: XY[] = ([
  [-HALF, ARM], [HALF, ARM], [HALF, HALF], [ARM, HALF], [ARM, -HALF], [HALF, -HALF], [HALF, -ARM],
  [-HALF, -ARM], [-HALF, -HALF], [-ARM, -HALF], [-ARM, HALF], [-HALF, HALF], [-HALF, ARM],
] as const).map(([x, y]) => [CX + x, CY + y]);

export const ambulance: Shape = {
  id: 'ambulance',
  label: 'Ambulance',
  family: 'travel',
  keywords: ['ambulance', 'ambulances', 'paramedic', 'paramedics', 'first responders'],
  outline: [
    { line: [[0.1, 0.22], [0.02, 0.22], [0.02, 0.76], [0.68, 0.76], [0.84, 0.52], [0.98, 0.45], [0.98, 0.22], [0.9, 0.22]], width: 0.042 },
    { line: [[0.36, 0.22], [0.64, 0.22]], width: 0.042 },
    { line: CROSS, width: 0.03, weight: 1.3 },
    { fill: CROSS, weight: 0.5 },
    { line: [[0.58, 0.5], [0.58, 0.67], [0.66, 0.67], [0.77, 0.5], [0.58, 0.5]], width: 0.026 },
    // The light on the roof.
    { line: [[0.46, 0.76], [0.46, 0.85], [0.58, 0.85], [0.58, 0.76]], width: 0.034, weight: 1.2, part: 'light' },
    ...([[[0.4, 0.88], [0.33, 0.93]], [[0.52, 0.91], [0.52, 0.99]], [[0.64, 0.88], [0.71, 0.93]]] as const).map((line): Piece => ({ line, width: 0.026, weight: 1.3, part: 'rays' })),
    ...wheels.flatMap(({ pieces }) => pieces),
  ],
  motion: [
    {
      kind: 'hands',
      pivot: [0.5, 0.22],
      turns: Object.fromEntries(wheels.map(({ part }) => [part, 1.6])),
      pivots: Object.fromEntries(wheels.map(({ part, centre }) => [part, centre])),
    },
    { kind: 'signal', parts: ['light', 'rays'], seconds: 1, low: 0.15 },
  ],
};
