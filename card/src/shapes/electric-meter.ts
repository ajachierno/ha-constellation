import { rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

const [X, Y] = [0.5, 0.56];

export const electricMeter: Shape = {
  id: 'electric-meter',
  label: 'Electric meter',
  family: 'data',
  keywords: ['electric meter', 'electricity meter', 'power meter', 'energy meter', 'smart meter', 'electric bill', 'electricity', 'kilowatt hours', 'kilowatts', 'energy use'],
  weak: ['meter', 'watts'],
  outline: [
    { line: rounded(0.09, 0.16, 0.91, 0.96, 0.06), width: 0.042 },
    { arc: [X, Y, 0.34, 0, 360], width: 0.042 },
    // The count.
    { line: rounded(0.27, 0.6, 0.73, 0.74, 0.015), width: 0.03 },
    ...[0.385, 0.5, 0.615].map((x): Piece => ({ line: [[x, 0.6], [x, 0.74]], width: 0.022 })),
    { line: ([[0.54, 0.54], [0.43, 0.4], [0.51, 0.4], [0.46, 0.28], [0.58, 0.44], [0.5, 0.44], [0.54, 0.54]] as XY[]), width: 0.028, weight: 1.4, part: 'bolt' },
    // The pipe for the wires.
    { line: [[0.42, 0.16], [0.42, 0.02]], width: 0.038 },
    { line: [[0.58, 0.16], [0.58, 0.02]], width: 0.038 },
  ],
  motion: { kind: 'signal', parts: ['bolt'], seconds: 1.8, low: 0.2 },
};
