import { disc, rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

/** The eye of the sensor, up in the corner. */
const EYE: XY = [0.17, 0.83];
const arcs = [0.17, 0.28, 0.39].map((radius, i): Piece => ({ arc: [...EYE, radius, -78, -8], width: 0.036, weight: 1.3, part: `arc${i + 1}` }));

export const motionSensor: Shape = {
  id: 'motion-sensor',
  label: 'Motion sensor',
  family: 'home',
  keywords: ['motion sensor', 'motion sensors', 'motion detected', 'presence sensor', 'presence sensors', 'occupancy sensor', 'occupancy sensors'],
  weak: ['presence', 'occupancy'],
  outline: [
    { line: rounded(0.03, 0.72, 0.25, 0.97, 0.05), width: 0.035 },
    { fill: disc(0.17, 0.83, 0.045), weight: 2 },
    ...arcs,
    // Whoever is walking by.
    { fill: disc(0.77, 0.58, 0.075), weight: 1.6 },
    { line: [[0.75, 0.47], [0.72, 0.27]], width: 0.075, weight: 1.4 },
    { line: [[0.72, 0.27], [0.8, 0.16], [0.79, 0.03], [0.85, 0.03]], width: 0.05 },
    { line: [[0.72, 0.27], [0.67, 0.14], [0.56, 0.05]], width: 0.05 },
    { line: [[0.75, 0.45], [0.85, 0.35], [0.95, 0.39]], width: 0.04 },
    { line: [[0.75, 0.45], [0.63, 0.38], [0.6, 0.28]], width: 0.04 },
  ],
  motion: { kind: 'signal', parts: ['arc1', 'arc2', 'arc3'], seconds: 2.4, low: 0.12 },
};
