import { disc, mirrored, rounded } from './draw';
import type { Piece, Shape } from './shape';

const lamps = [0.8, 0.54, 0.28].map((y, i) => ({ y, part: `lamp${i + 1}` }));

export const trafficLight: Shape = {
  id: 'traffic-light',
  label: 'Traffic light',
  family: 'travel',
  keywords: ['traffic light', 'traffic lights', 'stoplight', 'stop light', 'red light', 'green light', 'yellow light'],
  outline: [
    { line: rounded(0.32, 0.12, 0.68, 0.97, 0.07), width: 0.042 },
    ...lamps.flatMap(({ y, part }): Piece[] => [
      { arc: [0.5, y, 0.095, 0, 360], width: 0.028, part },
      { fill: disc(0.5, y, 0.065), weight: 0.8, part },
      ...mirrored([[0.32, y + 0.07], [0.17, y + 0.07], [0.22, y - 0.05], [0.32, y - 0.07]], { width: 0.026 }),
    ]),
    { line: [[0.5, 0.12], [0.5, 0.02]], width: 0.06 },
  ],
  motion: { kind: 'signal', parts: lamps.map(({ part }) => part), seconds: 4.2, low: 0.2 },
};
