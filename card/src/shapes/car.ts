import { around } from './draw';
import type { Piece, Shape } from './shape';

const wheels = ([[0.25, 0.3], [0.75, 0.3]] as const).map((centre, i) => {
  const part = `wheel${i + 1}`;
  const pieces: Piece[] = [
    { arc: [...centre, 0.115, 0, 360], width: 0.04, weight: 1.2 },
    ...[0, 60, 120].map((turn): Piece => ({ line: [around(centre, 0.08, turn), around(centre, 0.08, turn + 180)], width: 0.015, part })),
  ];
  return { centre, part, pieces };
});

export const car: Shape = {
  id: 'car',
  label: 'Car',
  family: 'travel',
  keywords: ['car', 'traffic jam', 'commute'],
  weak: ['drive', 'driving', 'road'],
  except: ['c drive', 'd drive', 'hard drive', 'drive letter', 'flash drive', 'down the road'],
  outline: [
    { line: [[0.11, 0.3], [0.02, 0.32], [0.02, 0.48], [0.17, 0.54], [0.32, 0.76], [0.66, 0.76], [0.82, 0.54], [0.98, 0.48], [0.98, 0.32], [0.89, 0.3]], width: 0.04 },
    { line: [[0.39, 0.3], [0.61, 0.3]], width: 0.04 },
    { line: [[0.26, 0.55], [0.36, 0.69], [0.47, 0.69], [0.47, 0.55], [0.26, 0.55]], width: 0.022 },
    { line: [[0.53, 0.55], [0.53, 0.69], [0.63, 0.69], [0.73, 0.55], [0.53, 0.55]], width: 0.022 },
    ...wheels.flatMap(({ pieces }) => pieces),
  ],
  motion: [
    {
      kind: 'hands',
      pivot: [0.5, 0.3],
      turns: Object.fromEntries(wheels.map(({ part }) => [part, 2.4])),
      pivots: Object.fromEntries(wheels.map(({ part, centre }) => [part, centre])),
    },
    { kind: 'rock', seconds: 3.2, degrees: 2 },
  ],
};
