import { around } from './draw';
import type { Piece, Shape } from './shape';

const wheels = ([[0.24, 0.24], [0.7, 0.24]] as const).map((centre, i) => {
  const part = `wheel${i + 1}`;
  const pieces: Piece[] = [
    { arc: [...centre, 0.1, 0, 360], width: 0.04, weight: 1.2 },
    ...[0, 60, 120].map((turn): Piece => ({ line: [around(centre, 0.065, turn), around(centre, 0.065, turn + 180)], width: 0.015, part })),
  ];
  return { centre, part, pieces };
});

export const bus: Shape = {
  id: 'bus',
  label: 'Bus',
  family: 'travel',
  keywords: ['bus', 'buses', 'school bus', 'bus stop', 'public transit', 'public transport'],
  outline: [
    { line: [[0.11, 0.24], [0.02, 0.24], [0.02, 0.78], [0.07, 0.84], [0.93, 0.84], [0.98, 0.78], [0.98, 0.24], [0.83, 0.24]], width: 0.042 },
    { line: [[0.37, 0.24], [0.57, 0.24]], width: 0.042 },
    ...[0.08, 0.265, 0.45, 0.635].map((x): Piece => ({ line: [[x, 0.54], [x, 0.74], [x + 0.13, 0.74], [x + 0.13, 0.54], [x, 0.54]], width: 0.024 })),
    { line: [[0.83, 0.24], [0.83, 0.74], [0.91, 0.74], [0.91, 0.24]], width: 0.024 },
    { line: [[0.02, 0.44], [0.83, 0.44]], width: 0.022 },
    ...wheels.flatMap(({ pieces }) => pieces),
  ],
  motion: [
    {
      kind: 'hands',
      pivot: [0.5, 0.24],
      turns: Object.fromEntries(wheels.map(({ part }) => [part, 2.4])),
      pivots: Object.fromEntries(wheels.map(({ part, centre }) => [part, centre])),
    },
    { kind: 'bob', seconds: 1.6, y: 0.012 },
  ],
};
