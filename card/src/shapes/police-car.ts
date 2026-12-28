import { around, rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

const wheels = ([[0.24, 0.2], [0.76, 0.2]] as const).map((centre, i) => {
  const part = `wheel${i + 1}`;
  const pieces: Piece[] = [
    { arc: [...centre, 0.11, 0, 360], width: 0.04, weight: 1.2 },
    ...[0, 60, 120].map((turn): Piece => ({ line: [around(centre, 0.075, turn), around(centre, 0.075, turn + 180)], width: 0.015, part })),
  ];
  return { centre, part, pieces };
});
const STAR: XY[] = Array.from({ length: 11 }, (_, i) => around([0.5, 0.33], i % 2 ? 0.045 : 0.1, 90 + i * 36));

export const policeCar: Shape = {
  id: 'police-car',
  label: 'Police car',
  family: 'travel',
  keywords: ['police', 'police car', 'police cars', 'police officer', 'cops', 'speeding ticket', 'squad car'],
  outline: [
    { line: [[0.1, 0.2], [0.02, 0.22], [0.02, 0.42], [0.17, 0.47], [0.31, 0.68], [0.67, 0.68], [0.82, 0.47], [0.98, 0.42], [0.98, 0.22], [0.9, 0.2]], width: 0.042 },
    { line: [[0.38, 0.2], [0.62, 0.2]], width: 0.042 },
    { line: [[0.26, 0.48], [0.35, 0.61], [0.47, 0.61], [0.47, 0.48], [0.26, 0.48]], width: 0.024 },
    { line: [[0.53, 0.48], [0.53, 0.61], [0.64, 0.61], [0.73, 0.48], [0.53, 0.48]], width: 0.024 },
    { line: STAR, width: 0.022, weight: 1.3 },
    // Two lights that take turns.
    { line: rounded(0.35, 0.72, 0.49, 0.81, 0.02), width: 0.03, weight: 1.3, part: 'left' },
    { line: [[0.32, 0.84], [0.24, 0.89]], width: 0.028, weight: 1.4, part: 'left' },
    { line: [[0.4, 0.88], [0.37, 0.97]], width: 0.028, weight: 1.4, part: 'left' },
    { line: rounded(0.51, 0.72, 0.65, 0.81, 0.02), width: 0.03, weight: 1.3, part: 'right' },
    { line: [[0.68, 0.84], [0.76, 0.89]], width: 0.028, weight: 1.4, part: 'right' },
    { line: [[0.6, 0.88], [0.63, 0.97]], width: 0.028, weight: 1.4, part: 'right' },
    ...wheels.flatMap(({ pieces }) => pieces),
  ],
  motion: [
    {
      kind: 'hands',
      pivot: [0.5, 0.2],
      turns: Object.fromEntries(wheels.map(({ part }) => [part, 1.6])),
      pivots: Object.fromEntries(wheels.map(({ part, centre }) => [part, centre])),
    },
    { kind: 'signal', parts: ['left', 'right'], seconds: 1, low: 0.12 },
  ],
};
