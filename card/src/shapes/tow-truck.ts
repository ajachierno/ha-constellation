import { around } from './draw';
import type { Piece, Shape } from './shape';

const wheels = ([[0.41, 0.24], [0.83, 0.24]] as const).map((centre, i) => {
  const part = `wheel${i + 1}`;
  const pieces: Piece[] = [
    { arc: [...centre, 0.105, 0, 360], width: 0.038, weight: 1.2 },
    ...[0, 60, 120].map((turn): Piece => ({ line: [around(centre, 0.07, turn), around(centre, 0.07, turn + 180)], width: 0.015, part })),
  ];
  return { centre, part, pieces };
});

/** The jib over its tail carries a hook, drawn large. */
export const towTruck: Shape = {
  id: 'tow-truck',
  label: 'Tow truck',
  family: 'travel',
  keywords: ['tow truck', 'tow trucks', 'towing', 'towed', 'towing company', 'roadside assistance', 'breakdown truck', 'breakdown service', 'tow hook'],
  outline: [
    { line: [[0.29, 0.26], [0.25, 0.26], [0.25, 0.43], [0.62, 0.43]], width: 0.042 },
    { line: [[0.62, 0.26], [0.62, 0.74], [0.79, 0.74], [0.87, 0.51], [0.98, 0.47], [0.98, 0.26], [0.95, 0.26]], width: 0.042 },
    { line: [[0.53, 0.26], [0.71, 0.26]], width: 0.042 },
    { line: [[0.69, 0.51], [0.69, 0.66], [0.74, 0.66], [0.8, 0.51], [0.69, 0.51]], width: 0.022 },
    { line: [[0.66, 0.79], [0.75, 0.79]], width: 0.045, weight: 1.4 },
    // The jib and its prop.
    { line: [[0.55, 0.43], [0.12, 0.91]], width: 0.05, weight: 1.2 },
    { line: [[0.34, 0.43], [0.34, 0.66]], width: 0.034 },
    { line: [[0.12, 0.91], [0.12, 0.6]], width: 0.022, part: 'hook' },
    { line: [[0.12, 0.6], [0.12, 0.5], [0.16, 0.45], [0.17, 0.4], [0.14, 0.35], [0.09, 0.34], [0.05, 0.37], [0.04, 0.42]], width: 0.042, weight: 1.4, part: 'hook' },
    ...wheels.flatMap(({ pieces }) => pieces),
  ],
  motion: [
    {
      kind: 'hands',
      pivot: [0.5, 0.24],
      turns: Object.fromEntries(wheels.map(({ part }) => [part, 2.4])),
      pivots: Object.fromEntries(wheels.map(({ part, centre }) => [part, centre])),
    },
    { kind: 'bob', part: 'hook', seconds: 2.2, x: 0.02 },
  ],
};
