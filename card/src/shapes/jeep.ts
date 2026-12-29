import { around } from './draw';
import type { Piece, Shape } from './shape';

const wheels = ([[0.3, 0.29], [0.79, 0.29]] as const).map((centre, i) => {
  const part = `wheel${i + 1}`;
  const pieces: Piece[] = [
    { arc: [...centre, 0.135, 0, 360], width: 0.038, weight: 1.2 },
    ...[0, 60, 120].map((turn): Piece => ({ line: [around(centre, 0.1, turn), around(centre, 0.1, turn + 180)], width: 0.015, part })),
  ];
  return { centre, part, pieces };
});

/** An open off-road car: square body, roll cage, upright windscreen, spare wheel, rough ground. */
export const jeep: Shape = {
  id: 'jeep',
  label: 'Off road car',
  family: 'travel',
  keywords: ['off road', 'off roading', 'off roader', 'off road vehicle', 'four by four', 'four by fours', '4x4', 'four wheel drive', 'four wheeling', 'dune buggy'],
  outline: [
    { line: [[0.14, 0.32], [0.12, 0.6], [0.36, 0.6], [0.4, 0.5], [0.56, 0.5], [0.6, 0.6], [0.95, 0.57], [0.95, 0.47]], width: 0.042 },
    { line: [[0.47, 0.32], [0.62, 0.32]], width: 0.042 },
    { line: [[0.61, 0.36], [0.67, 0.47], [0.97, 0.47], [0.97, 0.39]], width: 0.036 },
    { line: [[0.6, 0.6], [0.56, 0.86]], width: 0.036 },
    { line: [[0.16, 0.6], [0.17, 0.86], [0.56, 0.86]], width: 0.034 },
    { line: [[0.36, 0.6], [0.38, 0.86]], width: 0.034 },
    { arc: [0.06, 0.5, 0.035, 0, 360], ry: 0.13, width: 0.032 },
    { line: [[0.02, 0.09], [0.12, 0.13], [0.2, 0.1], [0.4, 0.1], [0.5, 0.15], [0.6, 0.12], [0.68, 0.1], [0.88, 0.1], [0.98, 0.14]], width: 0.028 },
    ...wheels.flatMap(({ pieces }) => pieces),
  ],
  motion: [
    {
      kind: 'hands',
      pivot: [0.5, 0.29],
      turns: Object.fromEntries(wheels.map(({ part }) => [part, 3])),
      pivots: Object.fromEntries(wheels.map(({ part, centre }) => [part, centre])),
    },
    { kind: 'rock', seconds: 1.9, degrees: 5 },
  ],
};
