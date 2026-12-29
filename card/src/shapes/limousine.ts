import { around } from './draw';
import type { Piece, Shape } from './shape';

const wheels = ([[0.17, 0.39], [0.83, 0.39]] as const).map((centre, i) => {
  const part = `wheel${i + 1}`;
  const pieces: Piece[] = [
    { arc: [...centre, 0.08, 0, 360], width: 0.038, weight: 1.2 },
    ...[0, 60, 120].map((turn): Piece => ({ line: [around(centre, 0.045, turn), around(centre, 0.045, turn + 180)], width: 0.015, part })),
  ];
  return { centre, part, pieces };
});

/** Low, and as long as the square is wide. */
export const limousine: Shape = {
  id: 'limousine',
  label: 'Limousine',
  family: 'travel',
  keywords: ['limousine', 'limousines', 'limo', 'limos', 'stretch limo', 'chauffeur', 'chauffeurs'],
  outline: [
    { line: [[0.08, 0.4], [0.015, 0.41], [0.015, 0.53], [0.1, 0.555], [0.17, 0.68], [0.76, 0.68], [0.85, 0.555], [0.96, 0.53], [0.985, 0.5], [0.985, 0.41], [0.92, 0.4]], width: 0.036 },
    { line: [[0.26, 0.4], [0.74, 0.4]], width: 0.036 },
    ...[0.2, 0.31, 0.42, 0.53].map((x): Piece => ({ line: [[x, 0.55], [x, 0.63], [x + 0.08, 0.63], [x + 0.08, 0.55], [x, 0.55]], width: 0.018 })),
    { line: [[0.64, 0.55], [0.64, 0.63], [0.73, 0.63], [0.79, 0.55], [0.64, 0.55]], width: 0.018 },
    { line: [[0.28, 0.48], [0.72, 0.48]], width: 0.014 },
    ...wheels.flatMap(({ pieces }) => pieces),
  ],
  motion: [
    {
      kind: 'hands',
      pivot: [0.5, 0.39],
      turns: Object.fromEntries(wheels.map(({ part }) => [part, 2.4])),
      pivots: Object.fromEntries(wheels.map(({ part, centre }) => [part, centre])),
    },
    { kind: 'sway', seconds: 4.5, degrees: 14 },
  ],
};
