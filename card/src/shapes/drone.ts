import { around, rounded } from './draw';
import type { Piece, Shape } from './shape';

const rotors = ([[0.18, 0.82], [0.82, 0.82], [0.82, 0.18], [0.18, 0.18]] as const).map((centre, i) => {
  const part = `rotor${i + 1}`;
  const pieces: Piece[] = [
    { arc: [...centre, 0.16, 0, 360], width: 0.025 },
    { line: [around(centre, 0.13, 20), around(centre, 0.13, 200)], width: 0.03, weight: 1.6, part },
    { line: [around([0.5, 0.5], 0.13, 135 - i * 90), centre], width: 0.035 },
  ];
  return { centre, part, pieces };
});

export const drone: Shape = {
  id: 'drone',
  label: 'Drone',
  family: 'travel',
  keywords: ['drone', 'drones'],
  // From above.
  outline: [
    { line: rounded(0.37, 0.35, 0.63, 0.65, 0.06), width: 0.035, weight: 1.2 },
    { arc: [0.5, 0.56, 0.035, 0, 360], width: 0.025 },
    ...rotors.flatMap(({ pieces }) => pieces),
  ],
  motion: {
    kind: 'hands',
    pivot: [0.5, 0.5],
    turns: Object.fromEntries(rotors.map(({ part }) => [part, 1.6])),
    pivots: Object.fromEntries(rotors.map(({ part, centre }) => [part, centre])),
  },
};
