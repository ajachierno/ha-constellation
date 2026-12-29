import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const PIVOT: XY = [0.5, 0.9];
const LONG = 0.68;
const bob = around(PIVOT, LONG, -60);
/** Where the weight was a moment ago. */
const trace = (degrees: number, part: string): Piece => ({ arc: [...around(PIVOT, LONG, degrees), 0.08, 0, 360], width: 0.02, part });

export const pendulum: Shape = {
  id: 'pendulum',
  label: 'Pendulum',
  family: 'time',
  keywords: ['pendulum', 'pendulums', 'swinging back and forth', 'swings back and forth', 'foucault', 'perpetual motion', 'simple harmonic motion', 'hypnotize', 'hypnosis'],
  outline: [
    { line: [[0.2, 0.93], [0.8, 0.93]], width: 0.055 },
    ...[0.27, 0.42, 0.57, 0.72].map((x): Piece => ({ line: [[x, 0.93], [x + 0.05, 0.985]], width: 0.022 })),
    { line: [[0.5, 0.9], bob], width: 0.036 },
    { arc: [...bob, 0.1, 0, 360], width: 0.046 },
    { fill: disc(...bob, 0.055), weight: 1.3 },
    // The rest of the swing.
    trace(-90, 'trace2'),
    trace(-120, 'trace1'),
    { line: [PIVOT, around(PIVOT, LONG - 0.08, -90)], width: 0.016, part: 'trace2' },
    { line: [PIVOT, around(PIVOT, LONG - 0.08, -120)], width: 0.016, part: 'trace1' },
    { arc: [...PIVOT, 0.84, -118, -62], width: 0.024 },
  ],
  motion: [
    { kind: 'rock', seconds: 2.8, degrees: 7 },
    { kind: 'signal', parts: ['trace1', 'trace2'], seconds: 2.8, low: 0.3 },
  ],
};
