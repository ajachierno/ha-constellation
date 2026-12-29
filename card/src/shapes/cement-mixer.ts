import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const wheels = ([[0.2, 0.2], [0.42, 0.2], [0.85, 0.2]] as const).map((centre, i) => {
  const part = `wheel${i + 1}`;
  const pieces: Piece[] = [
    { arc: [...centre, 0.095, 0, 360], width: 0.038, weight: 1.2 },
    ...[0, 60, 120].map((turn): Piece => ({ line: [around(centre, 0.06, turn), around(centre, 0.06, turn + 180)], width: 0.015, part })),
  ];
  return { centre, part, pieces };
});

/** A place on the drum: `along` its tilted axis from the cab end to the mouth, and `out` to one side. */
const on = (along: number, out: number): XY => [0.63 - along * 0.5 + out * 0.42, 0.52 + along * 0.21 + out];
const half: readonly XY[] = [[0, 0.09], [0.3, 0.2], [0.6, 0.2], [1, 0.075]];

export const cementMixer: Shape = {
  id: 'cement-mixer',
  label: 'Cement mixer',
  family: 'tools',
  keywords: ['cement mixer', 'cement mixers', 'concrete mixer', 'cement truck', 'cement trucks', 'concrete truck', 'cement', 'pouring concrete', 'pour the concrete', 'concrete slab', 'concrete driveway'],
  outline: [
    { line: [...half.map(([along, out]) => on(along, out)), ...[...half].reverse().map(([along, out]) => on(along, -out)), on(0, 0.09)], width: 0.042 },
    // The bands go by as the drum turns.
    ...[0.2, 0.42, 0.64].map((along, i): Piece => ({ line: [on(along - 0.03, 0.15), on(along + 0.06, 0), on(along + 0.19, -0.14)], width: 0.03, part: `band${i + 1}` })),
    { line: [[0.12, 0.62], [0.07, 0.54], [0.03, 0.36]], width: 0.045 },
    { line: [[0.09, 0.3], [0.09, 0.32], [0.69, 0.32]], width: 0.036 },
    { line: [[0.7, 0.21], [0.7, 0.68], [0.88, 0.68], [0.97, 0.46], [0.97, 0.21], [0.95, 0.21]], width: 0.04 },
    { line: [[0.77, 0.46], [0.77, 0.6], [0.84, 0.6], [0.9, 0.46], [0.77, 0.46]], width: 0.022 },
    ...wheels.flatMap(({ pieces }) => pieces),
  ],
  motion: [
    {
      kind: 'hands',
      pivot: [0.5, 0.2],
      turns: Object.fromEntries(wheels.map(({ part }) => [part, 2.4])),
      pivots: Object.fromEntries(wheels.map(({ part, centre }) => [part, centre])),
    },
    { kind: 'signal', parts: ['band1', 'band2', 'band3'], seconds: 1.8, low: 0.25 },
  ],
};
