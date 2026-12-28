import { around } from './draw';
import type { Piece, Shape } from './shape';

const wheels = ([[0.15, 0.25], [0.37, 0.25], [0.82, 0.25]] as const).map((centre, i) => {
  const part = `wheel${i + 1}`;
  const pieces: Piece[] = [
    { arc: [...centre, 0.088, 0, 360], width: 0.036, weight: 1.2 },
    ...[0, 60, 120].map((turn): Piece => ({ line: [around(centre, 0.055, turn), around(centre, 0.055, turn + 180)], width: 0.014, part })),
  ];
  return { centre, part, pieces };
});

export const truck: Shape = {
  id: 'truck',
  label: 'Truck',
  family: 'travel',
  keywords: ['truck', 'trucks', 'pickup truck', 'delivery truck', 'moving truck', 'garbage truck', 'delivery van'],
  outline: [
    { line: [[0.02, 0.36], [0.02, 0.84], [0.6, 0.84], [0.6, 0.36], [0.02, 0.36]], width: 0.042 },
    { line: [[0.6, 0.36], [0.98, 0.36], [0.98, 0.52], [0.92, 0.56], [0.84, 0.72], [0.66, 0.72], [0.66, 0.36]], width: 0.04 },
    { line: [[0.73, 0.55], [0.73, 0.65], [0.81, 0.65], [0.86, 0.55], [0.73, 0.55]], width: 0.022 },
    ...[0.17, 0.31, 0.45].map((x): Piece => ({ line: [[x, 0.44], [x, 0.76]], width: 0.018, weight: 0.8 })),
    ...wheels.flatMap(({ pieces }) => pieces),
  ],
  motion: [
    {
      kind: 'hands',
      pivot: [0.5, 0.25],
      turns: Object.fromEntries(wheels.map(({ part }) => [part, 2.4])),
      pivots: Object.fromEntries(wheels.map(({ part, centre }) => [part, centre])),
    },
    { kind: 'bob', seconds: 1.8, y: 0.012 },
  ],
};
