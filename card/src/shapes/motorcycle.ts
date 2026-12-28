import { around, disc } from './draw';
import type { Piece, Shape } from './shape';

const wheels = ([[0.2, 0.32], [0.8, 0.32]] as const).map((centre, i) => {
  const part = `wheel${i + 1}`;
  const pieces: Piece[] = [
    { arc: [...centre, 0.18, 0, 360], width: 0.045, weight: 1.2 },
    ...[0, 45, 90, 135].map((turn): Piece => ({ line: [around(centre, 0.14, turn), around(centre, 0.14, turn + 180)], width: 0.012, part })),
  ];
  return { centre, part, pieces };
});

export const motorcycle: Shape = {
  id: 'motorcycle',
  label: 'Motorcycle',
  family: 'travel',
  keywords: ['motorcycle', 'motorcycles', 'motorbike', 'motorbikes', 'dirt bike'],
  outline: [
    ...wheels.flatMap(({ pieces }) => pieces),
    // Fork and handlebar.
    { line: [[0.8, 0.32], [0.65, 0.74], [0.54, 0.79]], width: 0.036 },
    { fill: disc(0.73, 0.68, 0.045), weight: 1.4 },
    // Tank, then the seat with its tail.
    { line: [[0.4, 0.57], [0.44, 0.66], [0.56, 0.68], [0.65, 0.6], [0.6, 0.54], [0.4, 0.57]], width: 0.034 },
    { line: [[0.4, 0.57], [0.26, 0.57], [0.1, 0.66]], width: 0.055, weight: 1.3 },
    // Frame, engine and exhaust.
    { line: [[0.2, 0.32], [0.42, 0.32], [0.34, 0.55]], width: 0.03 },
    { line: [[0.62, 0.55], [0.57, 0.28], [0.42, 0.28]], width: 0.03 },
    { arc: [0.49, 0.4, 0.075, 0, 360], width: 0.03 },
    { line: [[0.5, 0.22], [0.24, 0.2], [0.05, 0.24]], width: 0.032 },
  ],
  motion: [
    {
      kind: 'hands',
      pivot: [0.5, 0.32],
      turns: Object.fromEntries(wheels.map(({ part }) => [part, 2])),
      pivots: Object.fromEntries(wheels.map(({ part, centre }) => [part, centre])),
    },
    { kind: 'rock', seconds: 3, degrees: 4 },
  ],
};
