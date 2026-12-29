import { around } from './draw';
import type { Piece, Shape } from './shape';

const wheels = ([[0.23, 0.24], [0.8, 0.24]] as const).map((centre, i) => {
  const part = `wheel${i + 1}`;
  const pieces: Piece[] = [
    { arc: [...centre, 0.095, 0, 360], width: 0.038, weight: 1.2 },
    ...[0, 60, 120].map((turn): Piece => ({ line: [around(centre, 0.06, turn), around(centre, 0.06, turn + 180)], width: 0.015, part })),
  ];
  return { centre, part, pieces };
});

/** A motorhome, known by the bunk that juts out over the cab. */
export const rv: Shape = {
  id: 'rv',
  label: 'Camper',
  family: 'travel',
  keywords: ['camper', 'campers', 'camper van', 'camper vans', 'campervan', 'campervans', 'motorhome', 'motorhomes', 'motor home', 'rv', 'rvs', 'rv park', 'recreational vehicle'],
  except: ['happy camper', 'happy campers'],
  outline: [
    { line: [[0.12, 0.25], [0.02, 0.25], [0.02, 0.84], [0.88, 0.84], [0.95, 0.78], [0.95, 0.65], [0.78, 0.61]], width: 0.042 },
    { line: [[0.78, 0.61], [0.86, 0.46], [0.98, 0.42], [0.98, 0.25], [0.91, 0.25]], width: 0.04 },
    { line: [[0.34, 0.25], [0.69, 0.25]], width: 0.042 },
    { line: [[0.69, 0.45], [0.69, 0.56], [0.75, 0.56], [0.8, 0.45], [0.69, 0.45]], width: 0.022 },
    // The door, then the window with its curtains drawn back.
    { line: [[0.46, 0.25], [0.46, 0.68], [0.61, 0.68], [0.61, 0.25]], width: 0.026 },
    { line: [[0.57, 0.42], [0.57, 0.48]], width: 0.026, weight: 1.4 },
    { line: [[0.09, 0.47], [0.09, 0.68], [0.38, 0.68], [0.38, 0.47], [0.09, 0.47]], width: 0.026 },
    { line: [[0.23, 0.68], [0.19, 0.55], [0.09, 0.51]], width: 0.018 },
    { line: [[0.24, 0.68], [0.28, 0.55], [0.38, 0.51]], width: 0.018 },
    { line: [[0.77, 0.71], [0.77, 0.77], [0.88, 0.77], [0.88, 0.71], [0.77, 0.71]], width: 0.02 },
    { line: [[0.16, 0.84], [0.18, 0.9], [0.32, 0.9], [0.34, 0.84]], width: 0.026 },
    ...wheels.flatMap(({ pieces }) => pieces),
  ],
  motion: [
    {
      kind: 'hands',
      pivot: [0.5, 0.24],
      turns: Object.fromEntries(wheels.map(({ part }) => [part, 2.4])),
      pivots: Object.fromEntries(wheels.map(({ part, centre }) => [part, centre])),
    },
    { kind: 'rock', seconds: 3, degrees: 2 },
  ],
};
