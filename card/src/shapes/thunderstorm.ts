import { cloudOutline } from './draw';
import type { Piece, Shape } from './shape';

const rain = ([[0.2, 0.38], [0.32, 0.27], [0.75, 0.38], [0.86, 0.27]] as const).map(([x, y], i): Piece => ({
  line: [[x, y], [x - 0.04, y - 0.14]],
  width: 0.034,
  weight: 1.2,
  part: `drop${i + 1}`,
}));

export const thunderstorm: Shape = {
  id: 'thunderstorm',
  label: 'Thunderstorm',
  family: 'weather',
  keywords: ['thunderstorm', 'thunderstorms', 'thundery', 'thunder and lightning', 'severe storm', 'severe storms', 'severe thunderstorm', 'severe thunderstorms', 'electrical storm'],
  outline: [
    ...cloudOutline(0.07),
    {
      line: [[0.48, 0.42], [0.4, 0.21], [0.5, 0.21], [0.43, 0.02], [0.64, 0.28], [0.53, 0.28], [0.6, 0.42], [0.48, 0.42]],
      width: 0.034,
      weight: 1.3,
      part: 'bolt',
    },
    ...rain,
  ],
  motion: [
    { kind: 'fall', parts: ['drop1', 'drop3', 'drop2', 'drop4'], seconds: 1.9, distance: 0.09 },
    { kind: 'pulse', part: 'bolt', centre: [0.52, 0.42], seconds: 1.9, amount: 0.08 },
  ],
};
