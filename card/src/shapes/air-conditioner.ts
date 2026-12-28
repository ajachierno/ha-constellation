import { disc, rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

const draughts = [0.2, 0.4, 0.6, 0.8].map((x, i): Piece => ({
  line: Array.from({ length: 15 }, (_, k): XY => [x + 0.035 * Math.sin((k / 14) * Math.PI * 3), 0.42 - k * 0.0225]),
  width: 0.035,
  part: `air${i + 1}`,
}));

export const airConditioner: Shape = {
  id: 'air-conditioner',
  label: 'Air conditioner',
  family: 'home',
  keywords: ['air conditioner', 'air conditioners', 'air conditioning', 'ac unit', 'mini split', 'hvac', 'the ac', 'heat pump'],
  weak: ['ac'],
  outline: [
    { line: rounded(0.03, 0.52, 0.97, 0.92, 0.07), width: 0.045 },
    // The flap the air comes out under.
    { line: [[0.03, 0.665], [0.97, 0.665]], width: 0.028 },
    { line: [[0.14, 0.592], [0.86, 0.592]], width: 0.035 },
    { line: [[0.12, 0.81], [0.46, 0.81]], width: 0.022 },
    { line: [[0.12, 0.745], [0.46, 0.745]], width: 0.022 },
    { fill: disc(0.85, 0.79, 0.028) },
    ...draughts,
  ],
  motion: { kind: 'fall', parts: ['air1', 'air3', 'air2', 'air4'], seconds: 2.8, distance: 0.08 },
};
