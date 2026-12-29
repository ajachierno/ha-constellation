import { around } from './draw';
import type { Piece, Shape } from './shape';

const wheels = ([[0.4, 0.22], [0.84, 0.22]] as const).map((centre, i) => {
  const part = `wheel${i + 1}`;
  const pieces: Piece[] = [
    { arc: [...centre, 0.1, 0, 360], width: 0.038, weight: 1.2 },
    ...[0, 60, 120].map((turn): Piece => ({ line: [around(centre, 0.065, turn), around(centre, 0.065, turn + 180)], width: 0.015, part })),
  ];
  return { centre, part, pieces };
});

/** It tips a bin into its tail. */
export const garbageTruck: Shape = {
  id: 'garbage-truck',
  label: 'Garbage truck',
  family: 'travel',
  keywords: ['garbage truck', 'garbage trucks', 'trash truck', 'trash trucks', 'garbage collection', 'trash collection', 'waste collection', 'garbage pickup', 'trash pickup', 'garbage day', 'trash day', 'bin lorry'],
  outline: [
    { line: [[0.29, 0.25], [0.22, 0.28], [0.2, 0.46], [0.34, 0.54], [0.4, 0.8], [0.68, 0.8], [0.68, 0.25]], width: 0.042 },
    { line: [[0.52, 0.25], [0.72, 0.25]], width: 0.042 },
    { line: [[0.68, 0.68], [0.9, 0.68], [0.97, 0.47], [0.97, 0.25], [0.95, 0.25]], width: 0.042 },
    { line: [[0.76, 0.47], [0.76, 0.6], [0.85, 0.6], [0.89, 0.47], [0.76, 0.47]], width: 0.022 },
    ...[0.48, 0.58].map((x): Piece => ({ line: [[x, 0.38], [x, 0.73]], width: 0.022 })),
    // The bin, upside down on its arm, and what falls out of it.
    { line: [[0.16, 0.65], [0.36, 0.78], [0.24, 0.96], [0.08, 0.86], [0.16, 0.65]], width: 0.034, weight: 1.2, part: 'bin' },
    { line: [[0.16, 0.65], [0.2, 0.54]], width: 0.034, part: 'bin' },
    { line: [[0.21, 0.4], [0.06, 0.44], [0.05, 0.68], [0.12, 0.76]], width: 0.03 },
    { line: [[0.24, 0.6], [0.27, 0.62]], width: 0.04, weight: 2, part: 'rubbish' },
    ...wheels.flatMap(({ pieces }) => pieces),
  ],
  motion: [
    {
      kind: 'hands',
      pivot: [0.5, 0.22],
      turns: Object.fromEntries(wheels.map(({ part }) => [part, 2.4])),
      pivots: Object.fromEntries(wheels.map(({ part, centre }) => [part, centre])),
    },
    { kind: 'bob', part: 'bin', seconds: 1.6, y: 0.015 },
    { kind: 'fall', parts: ['rubbish'], seconds: 1.8, distance: 0.08 },
  ],
};
