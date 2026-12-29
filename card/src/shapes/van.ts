import { around } from './draw';
import type { Piece, Shape } from './shape';

const wheels = ([[0.22, 0.26], [0.78, 0.26]] as const).map((centre, i) => {
  const part = `wheel${i + 1}`;
  const pieces: Piece[] = [
    { arc: [...centre, 0.105, 0, 360], width: 0.038, weight: 1.2 },
    ...[0, 60, 120].map((turn): Piece => ({ line: [around(centre, 0.07, turn), around(centre, 0.07, turn + 180)], width: 0.015, part })),
  ];
  return { centre, part, pieces };
});

/** A panel van: one tall box with a short nose, and a sliding door on its rail. */
export const van: Shape = {
  id: 'van',
  label: 'Van',
  family: 'travel',
  keywords: ['van', 'vans', 'minivan', 'minivans', 'cargo van', 'moving van', 'passenger van'],
  except: ['van gogh', 'van halen', 'van buren', 'van dyke', 'van morrison'],
  outline: [
    { line: [[0.1, 0.27], [0.02, 0.27], [0.02, 0.79], [0.07, 0.84], [0.63, 0.84], [0.71, 0.8], [0.84, 0.56], [0.95, 0.51], [0.98, 0.46], [0.98, 0.27], [0.9, 0.27]], width: 0.042 },
    { line: [[0.34, 0.27], [0.66, 0.27]], width: 0.042 },
    { line: [[0.6, 0.56], [0.6, 0.75], [0.67, 0.75], [0.77, 0.56], [0.6, 0.56]], width: 0.024 },
    { line: [[0.28, 0.36], [0.28, 0.76], [0.53, 0.76], [0.53, 0.36], [0.28, 0.36]], width: 0.026 },
    { line: [[0.07, 0.56], [0.28, 0.56]], width: 0.022 },
    { line: [[0.46, 0.5], [0.46, 0.6]], width: 0.03, weight: 1.4 },
    ...wheels.flatMap(({ pieces }) => pieces),
  ],
  motion: [
    {
      kind: 'hands',
      pivot: [0.5, 0.26],
      turns: Object.fromEntries(wheels.map(({ part }) => [part, 2.4])),
      pivots: Object.fromEntries(wheels.map(({ part, centre }) => [part, centre])),
    },
    { kind: 'bob', seconds: 1.7, y: 0.012 },
  ],
};
