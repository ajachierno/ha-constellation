import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const [REAR, FRONT]: [XY, XY] = [[0.26, 0.23], [0.66, 0.17]];
const wheel = (centre: XY, radius: number, part: string): Piece[] => [
  { arc: [...centre, radius, 0, 360], width: 0.044, part },
  { fill: disc(...centre, 0.03), part },
  ...[30, 90, 150].map((turn): Piece => ({ line: [around(centre, radius, turn), around(centre, radius, turn + 180)], width: 0.02, part })),
];
const waves = [0.1, 0.19, 0.28].map((radius, i): Piece => ({ arc: [0.42, 0.65, radius, 45, 135], width: 0.034, weight: 1.2, part: `wave${i + 1}` }));

export const robotMower: Shape = {
  id: 'robot-mower',
  label: 'Robot mower',
  family: 'home',
  keywords: ['robot mower', 'robot mowers', 'robotic mower', 'robotic mowers', 'robot lawn mower', 'robot lawnmower', 'robotic lawn mower', 'automatic mower', 'mower is docked', 'mower is charging', 'mower is stuck'],
  outline: [
    // The low shell, and the lid on it.
    { line: [[0.09, 0.24], [0.04, 0.3], [0.06, 0.42], [0.16, 0.53], [0.32, 0.58], [0.52, 0.57], [0.68, 0.48], [0.8, 0.34], [0.82, 0.24], [0.78, 0.2]], width: 0.046 },
    { line: [[0.41, 0.22], [0.55, 0.2]], width: 0.04 },
    { line: [[0.44, 0.42], [0.72, 0.42]], width: 0.028 },
    ...wheel(REAR, 0.15, 'rear'),
    ...wheel(FRONT, 0.09, 'front'),
    ...waves,
    // Grass still to cut, and the ground.
    { line: [[0.87, 0.05], [0.84, 0.27]], width: 0.03 },
    { line: [[0.91, 0.05], [0.92, 0.33]], width: 0.03 },
    { line: [[0.95, 0.05], [0.98, 0.25]], width: 0.03 },
    { line: [[0.03, 0.04], [0.98, 0.04]], width: 0.03 },
  ],
  motion: [
    { kind: 'hands', pivot: REAR, pivots: { front: FRONT }, turns: { rear: 3.4, front: 2.2 } },
    { kind: 'signal', parts: ['wave1', 'wave2', 'wave3'], seconds: 2.2, low: 0.15 },
  ],
};
