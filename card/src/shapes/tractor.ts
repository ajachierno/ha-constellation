import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const wheels = ([[0.28, 0.31, 0.25, 12], [0.82, 0.2, 0.14, 8]] as const).map(([x, y, radius, lugs], i) => {
  const part = `wheel${i + 1}`;
  const centre: XY = [x, y];
  const pieces: Piece[] = [
    { arc: [x, y, radius - 0.02, 0, 360], width: 0.04, weight: 1.2 },
    { arc: [x, y, radius * 0.42, 0, 360], width: 0.026 },
    // The lugs of the tyre.
    ...Array.from({ length: lugs }, (_, n): Piece => {
      const turn = (n * 360) / lugs;
      return { line: [around(centre, radius - 0.02, turn), around(centre, radius + 0.025, turn - 6)], width: 0.03, part };
    }),
    { line: [around(centre, radius * 0.42, 45), around(centre, radius * 0.42, 225)], width: 0.018, part },
  ];
  return { centre, part, pieces };
});

export const tractor: Shape = {
  id: 'tractor',
  label: 'Tractor',
  family: 'travel',
  keywords: ['tractor', 'tractors', 'farm', 'farms', 'farmer', 'farmers', 'harvest'],
  outline: [
    ...wheels.flatMap(({ pieces }) => pieces),
    // Cab.
    { line: [[0.12, 0.9], [0.58, 0.9]], width: 0.045 },
    { line: [[0.18, 0.9], [0.18, 0.61]], width: 0.034 },
    { arc: [0.28, 0.31, 0.32, 40, 122], width: 0.036 },
    { line: [[0.51, 0.9], [0.56, 0.59]], width: 0.034 },
    // Bonnet.
    { line: [[0.5, 0.59], [0.9, 0.57], [0.94, 0.52], [0.94, 0.39]], width: 0.042 },
    { line: [[0.55, 0.3], [0.64, 0.3]], width: 0.042 },
    ...[0.48, 0.41].map((y): Piece => ({ line: [[0.7, y], [0.86, y]], width: 0.02 })),
    { line: [[0.76, 0.58], [0.76, 0.76]], width: 0.036 },
    { fill: disc(0.78, 0.83, 0.028), weight: 1.6, part: 'puff1' },
    { fill: disc(0.84, 0.9, 0.036), weight: 1.3, part: 'puff2' },
  ],
  motion: [
    {
      kind: 'hands',
      pivot: [0.5, 0.3],
      turns: { wheel1: 7, wheel2: 4 },
      pivots: Object.fromEntries(wheels.map(({ part, centre }) => [part, centre])),
    },
    { kind: 'signal', parts: ['puff1', 'puff2'], seconds: 1.4, low: 0.15 },
  ],
};
