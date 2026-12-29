import { around } from './draw';
import type { Piece, Shape } from './shape';

const wheels = ([[0.17, 0.18], [0.49, 0.18]] as const).map((centre, i) => {
  const part = `wheel${i + 1}`;
  const pieces: Piece[] = [
    { arc: [...centre, 0.11, 0, 360], width: 0.038, weight: 1.2 },
    ...[0, 60, 120].map((turn): Piece => ({ line: [around(centre, 0.075, turn), around(centre, 0.075, turn + 180)], width: 0.015, part })),
  ];
  return { centre, part, pieces };
});

/** The load goes up and down the mast. */
export const forklift: Shape = {
  id: 'forklift',
  label: 'Forklift',
  family: 'tools',
  keywords: ['forklift', 'forklifts', 'fork lift', 'forklift truck', 'forklift driver', 'pallet', 'pallets', 'pallet jack', 'loading dock'],
  outline: [
    { line: [[0.04, 0.2], [0.04, 0.44], [0.1, 0.5], [0.34, 0.5], [0.38, 0.36], [0.46, 0.36], [0.48, 0.5], [0.58, 0.5], [0.61, 0.2]], width: 0.042 },
    { line: [[0.29, 0.2], [0.37, 0.2]], width: 0.042 },
    { line: [[0.1, 0.5], [0.14, 0.87], [0.45, 0.87], [0.55, 0.5]], width: 0.036 },
    { line: [[0.17, 0.52], [0.16, 0.68]], width: 0.036 },
    { line: [[0.38, 0.64], [0.46, 0.57]], width: 0.028, weight: 1.3 },
    { line: [[0.67, 0.08], [0.67, 0.95]], width: 0.05, weight: 1.1 },
    { line: [[0.67, 0.27], [0.97, 0.27]], width: 0.042, weight: 1.3, part: 'load' },
    { line: [[0.75, 0.33], [0.75, 0.58], [0.96, 0.58], [0.96, 0.33], [0.75, 0.33]], width: 0.034, part: 'load' },
    { line: [[0.855, 0.58], [0.855, 0.47]], width: 0.026, part: 'load' },
    ...wheels.flatMap(({ pieces }) => pieces),
  ],
  motion: [
    { kind: 'shift', part: 'load', seconds: 4, y: 0.25 },
  ],
};
