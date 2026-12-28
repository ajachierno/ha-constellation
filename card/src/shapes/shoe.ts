import { rounded } from './draw';
import type { Piece, Shape } from './shape';

const laces = ([[0.43, 0.63], [0.52, 0.56], [0.61, 0.5]] as const).map(
  ([x, y]): Piece => ({ line: [[x - 0.05, y - 0.09], [x + 0.03, y + 0.05]], width: 0.028, weight: 1.4 }),
);

export const shoe: Shape = {
  id: 'shoe',
  label: 'Shoe',
  family: 'home',
  keywords: ['shoe', 'shoes', 'sneakers', 'running shoes', 'boots', 'your steps', 'steps today'],
  outline: [
    { line: rounded(0.03, 0.17, 0.97, 0.3, 0.06), width: 0.04 },
    // From the heel over the opening and the tongue, down to the toe.
    {
      line: [[0.07, 0.3], [0.06, 0.45], [0.07, 0.6], [0.1, 0.7], [0.15, 0.71], [0.2, 0.64], [0.27, 0.62], [0.33, 0.66], [0.38, 0.77], [0.43, 0.74], [0.51, 0.64], [0.62, 0.55], [0.75, 0.49], [0.86, 0.46], [0.92, 0.41], [0.95, 0.3]],
      width: 0.048,
    },
    ...laces,
    // The toe cap, and a stripe on the side.
    { line: [[0.76, 0.48], [0.73, 0.42], [0.73, 0.31]], width: 0.028 },
    { line: [[0.22, 0.31], [0.25, 0.42], [0.33, 0.5]], width: 0.028 },
 ],
  motion: { kind: 'rock', seconds: 1.8, degrees: 10 },
};
