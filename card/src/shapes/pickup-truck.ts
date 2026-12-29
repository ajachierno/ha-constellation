import { around } from './draw';
import type { Piece, Shape } from './shape';

const wheels = ([[0.22, 0.3], [0.79, 0.3]] as const).map((centre, i) => {
  const part = `wheel${i + 1}`;
  const pieces: Piece[] = [
    { arc: [...centre, 0.125, 0, 360], width: 0.038, weight: 1.2 },
    ...[0, 60, 120].map((turn): Piece => ({ line: [around(centre, 0.09, turn), around(centre, 0.09, turn + 180)], width: 0.015, part })),
  ];
  return { centre, part, pieces };
});

/** Its open bed takes up half of it. */
export const pickupTruck: Shape = {
  id: 'pickup-truck',
  label: 'Pickup truck',
  family: 'travel',
  keywords: ['pickup truck', 'pickup trucks', 'pick up truck', 'pick up trucks', 'truck bed', 'bed of the truck', 'back of the truck', 'tailgate'],
  except: ['tailgate party', 'tailgate parties'],
  outline: [
    { line: [[0.07, 0.32], [0.02, 0.32], [0.02, 0.57], [0.45, 0.57]], width: 0.045 },
    { line: [[0.45, 0.32], [0.45, 0.8], [0.5, 0.83], [0.64, 0.83], [0.76, 0.58], [0.94, 0.55], [0.98, 0.5], [0.98, 0.32], [0.94, 0.32]], width: 0.042 },
    { line: [[0.37, 0.32], [0.64, 0.32]], width: 0.042 },
    { line: [[0.52, 0.58], [0.52, 0.75], [0.61, 0.75], [0.69, 0.58], [0.52, 0.58]], width: 0.024 },
    { line: [[0.08, 0.49], [0.39, 0.49]], width: 0.02 },
    { line: [[0.52, 0.49], [0.58, 0.49]], width: 0.026 },
    ...wheels.flatMap(({ pieces }) => pieces),
  ],
  motion: [
    {
      kind: 'hands',
      pivot: [0.5, 0.3],
      turns: Object.fromEntries(wheels.map(({ part }) => [part, 2.4])),
      pivots: Object.fromEntries(wheels.map(({ part, centre }) => [part, centre])),
    },
    { kind: 'bob', seconds: 1.8, y: 0.015 },
  ],
};
