import { disc } from './draw';
import type { Piece, Shape } from './shape';

const spot = (x: number, y: number, radius: number, part: string): Piece => ({ arc: [x, y, radius, 0, 360], ry: radius * 0.72, width: 0.024, part });
const dot = (x: number, y: number, part: string): Piece => ({ fill: disc(x, y, 0.024), weight: 1.8, part });

export const petriDish: Shape = {
  id: 'petri-dish',
  label: 'Petri dish',
  family: 'data',
  keywords: ['petri dish', 'petri dishes', 'agar', 'cell culture', 'cell cultures', 'bacterial', 'microbes', 'microbe', 'microbiology', 'salmonella'],
  outline: [
    // The dish from above and to one side: its rim, the jelly inside, and its wall.
    { arc: [0.5, 0.56, 0.46, 0, 360], ry: 0.32, width: 0.044 },
    { arc: [0.5, 0.53, 0.385, 0, 360], ry: 0.25, width: 0.024 },
    { line: [[0.04, 0.56], [0.04, 0.43]], width: 0.044 },
    { line: [[0.96, 0.56], [0.96, 0.43]], width: 0.044 },
    { arc: [0.5, 0.43, 0.46, 180, 360], ry: 0.32, width: 0.044 },
    // What is growing in it.
    spot(0.34, 0.6, 0.085, 'grown1'),
    spot(0.62, 0.45, 0.1, 'grown2'),
    spot(0.62, 0.66, 0.055, 'grown3'),
    dot(0.34, 0.6, 'grown1'),
    dot(0.62, 0.45, 'grown2'),
    dot(0.4, 0.42, 'grown3'),
    dot(0.48, 0.7, 'grown1'),
    dot(0.77, 0.57, 'grown3'),
    dot(0.27, 0.47, 'grown2'),
  ],
  motion: { kind: 'signal', parts: ['grown1', 'grown2', 'grown3'], seconds: 3, low: 0.35 },
};
