import { around } from './draw';
import type { Piece, Shape } from './shape';

const wheels = ([[0.24, 0.32], [0.77, 0.32]] as const).map((centre, i) => {
  const part = `wheel${i + 1}`;
  const pieces: Piece[] = [
    { arc: [...centre, 0.115, 0, 360], width: 0.038, weight: 1.2 },
    ...[0, 60, 120].map((turn): Piece => ({ line: [around(centre, 0.08, turn), around(centre, 0.08, turn + 180)], width: 0.015, part })),
  ];
  return { centre, part, pieces };
});

/** No roof: the driver and the slanted windscreen stand clear of the body. */
export const convertible: Shape = {
  id: 'convertible',
  label: 'Convertible',
  family: 'travel',
  keywords: ['convertible', 'convertibles', 'convertible top', 'sports car', 'sports cars', 'roadster', 'roadsters', 'with the top down'],
  except: ['convertible sofa', 'convertible sofas', 'convertible bond', 'convertible bonds', 'convertible note', 'convertible notes', 'convertible crib', 'convertible car seat', 'convertible laptop'],
  outline: [
    { line: [[0.1, 0.33], [0.02, 0.35], [0.03, 0.52], [0.16, 0.56], [0.62, 0.54], [0.9, 0.5], [0.98, 0.44], [0.98, 0.35], [0.91, 0.33]], width: 0.042 },
    { line: [[0.38, 0.33], [0.63, 0.33]], width: 0.042 },
    { line: [[0.69, 0.53], [0.57, 0.75]], width: 0.04 },
    { arc: [0.38, 0.8, 0.07, 0, 360], width: 0.034 },
    { line: [[0.29, 0.56], [0.31, 0.67], [0.43, 0.67], [0.47, 0.56]], width: 0.034 },
    { line: [[0.44, 0.65], [0.54, 0.63]], width: 0.026 },
    { line: [[0.58, 0.56], [0.52, 0.68]], width: 0.026, weight: 1.2 },
    // The roof, folded away.
    { line: [[0.05, 0.54], [0.06, 0.62], [0.17, 0.64], [0.22, 0.57]], width: 0.03 },
    { line: [[0.4, 0.5], [0.4, 0.42], [0.6, 0.42], [0.62, 0.49]], width: 0.018 },
    ...wheels.flatMap(({ pieces }) => pieces),
  ],
  motion: [
    {
      kind: 'hands',
      pivot: [0.5, 0.32],
      turns: Object.fromEntries(wheels.map(({ part }) => [part, 2.4])),
      pivots: Object.fromEntries(wheels.map(({ part, centre }) => [part, centre])),
    },
    { kind: 'rock', seconds: 3.4, degrees: 2 },
  ],
};
