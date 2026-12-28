import { around } from './draw';
import type { Piece, Shape } from './shape';

const wheels = ([[0.17, 0.15], [0.83, 0.15]] as const).map((centre, i) => {
  const part = `wheel${i + 1}`;
  const pieces: Piece[] = [
    { arc: [...centre, 0.11, 0, 360], width: 0.042, weight: 1.2 },
    ...[0, 60, 120].map((turn): Piece => ({ line: [around(centre, 0.075, turn), around(centre, 0.075, turn + 180)], width: 0.015, part })),
  ];
  return { centre, part, pieces };
});

export const scooter: Shape = {
  id: 'scooter',
  label: 'Scooter',
  family: 'travel',
  keywords: ['scooter', 'scooters', 'electric scooter', 'kick scooter'],
  outline: [
    ...wheels.flatMap(({ pieces }) => pieces),
    { line: [[0.04, 0.26], [0.13, 0.31], [0.25, 0.28], [0.32, 0.17], [0.62, 0.17], [0.78, 0.4]], width: 0.05, weight: 1.4 },
    { line: [[0.83, 0.15], [0.68, 0.92]], width: 0.045, weight: 1.3 },
    { line: [[0.5, 0.88], [0.68, 0.92], [0.77, 0.95]], width: 0.055, weight: 1.4 },
  ],
  motion: [
    {
      kind: 'hands',
      pivot: [0.5, 0.15],
      turns: Object.fromEntries(wheels.map(({ part }) => [part, 1.8])),
      pivots: Object.fromEntries(wheels.map(({ part, centre }) => [part, centre])),
    },
    { kind: 'rock', seconds: 3.2, degrees: 4 },
  ],
};
