import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const BACK: XY = [0.19, 0.25];
const FRONT: XY = [0.53, 0.25];
const wheel = (centre: XY, part: string): Piece[] => [
  { arc: [...centre, 0.13, 0, 360], width: 0.042 },
  { fill: disc(...centre, 0.025), weight: 1.2 },
  ...[0, 60, 120].map((turn): Piece => ({ line: [around(centre, 0.1, turn), around(centre, 0.1, turn + 180)], width: 0.016, part })),
];

export const wagon: Shape = {
  id: 'wagon',
  label: 'Wagon',
  family: 'good news',
  keywords: ['wagon', 'wagons', 'red wagon', 'toy wagon', 'pull wagon', 'wagon ride'],
  except: ['station wagon', 'station wagons', 'on the wagon', 'off the wagon', 'welcome wagon', 'paddy wagon'],
  outline: [
    // The tray and its rim.
    { line: [[0.05, 0.64], [0.05, 0.42], [0.67, 0.42], [0.67, 0.64]], width: 0.045 },
    { line: [[0.02, 0.65], [0.7, 0.65]], width: 0.045 },
    { line: [[0.12, 0.53], [0.6, 0.53]], width: 0.022 },
    ...wheel(BACK, 'wheel1'),
    ...wheel(FRONT, 'wheel2'),
    // The handle.
    { line: [[0.62, 0.32], [0.74, 0.35], [0.91, 0.79]], width: 0.035 },
    { line: [[0.91, 0.79], [0.83, 0.86], [0.86, 0.93], [0.97, 0.89], [0.98, 0.81], [0.91, 0.79]], width: 0.032 },
  ],
  motion: [
    { kind: 'hands', pivot: BACK, turns: { wheel1: 2.8, wheel2: 2.8 }, pivots: { wheel1: BACK, wheel2: FRONT } },
    { kind: 'rock', seconds: 3, degrees: 2.5 },
  ],
};
