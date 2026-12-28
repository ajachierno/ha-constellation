import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const wheels = ([[0.2, 0.2], [0.78, 0.2]] as const).map((centre, i) => {
  const part = `wheel${i + 1}`;
  const pieces: Piece[] = [
    { arc: [...centre, 0.1, 0, 360], width: 0.04, weight: 1.2 },
    ...[0, 60, 120].map((turn): Piece => ({ line: [around(centre, 0.065, turn), around(centre, 0.065, turn + 180)], width: 0.015, part })),
  ];
  return { centre, part, pieces };
});
/** A point on the ladder: `along` it from the foot, and `up` across it. */
const ladder = (along: number, up: number): XY => [0.08 + along * 0.94 - up * 0.34, 0.555 + along * 0.34 + up * 0.94];

export const fireTruck: Shape = {
  id: 'fire-truck',
  label: 'Fire truck',
  family: 'travel',
  keywords: ['fire truck', 'fire trucks', 'fire engine', 'firetruck', 'fire department', 'firefighter', 'firefighters', 'fire station'],
  outline: [
    { line: [[0.07, 0.2], [0.02, 0.2], [0.02, 0.5], [0.58, 0.5]], width: 0.042 },
    { line: [[0.58, 0.2], [0.58, 0.64], [0.92, 0.64], [0.98, 0.42], [0.98, 0.2], [0.91, 0.2]], width: 0.042 },
    { line: [[0.33, 0.2], [0.65, 0.2]], width: 0.042 },
    { line: [[0.67, 0.42], [0.67, 0.56], [0.86, 0.56], [0.9, 0.42], [0.67, 0.42]], width: 0.026 },
    // Its hose, rolled up.
    { arc: [0.44, 0.35, 0.075, 0, 360], width: 0.026 },
    { fill: disc(0.44, 0.35, 0.025), weight: 1.4 },
    // The ladder.
    { line: [ladder(0, 0), ladder(0.92, 0)], width: 0.034, weight: 1.2 },
    { line: [ladder(0, 0.12), ladder(0.92, 0.12)], width: 0.034, weight: 1.2 },
    ...[0.08, 0.23, 0.38, 0.53, 0.68, 0.83].map((along): Piece => ({ line: [ladder(along, 0), ladder(along, 0.12)], width: 0.024 })),
    { line: [[0.14, 0.5], [0.14, 0.6]], width: 0.05 },
    { fill: [[0.76, 0.66], [0.76, 0.73], [0.87, 0.73], [0.87, 0.66]], weight: 2, part: 'light' },
    ...wheels.flatMap(({ pieces }) => pieces),
  ],
  motion: [
    {
      kind: 'hands',
      pivot: [0.5, 0.2],
      turns: Object.fromEntries(wheels.map(({ part }) => [part, 1.8])),
      pivots: Object.fromEntries(wheels.map(({ part, centre }) => [part, centre])),
    },
    { kind: 'signal', parts: ['light'], seconds: 0.9, low: 0.1 },
  ],
};
