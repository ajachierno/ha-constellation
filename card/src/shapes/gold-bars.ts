import type { Piece, Shape } from './shape';

/** The front of a bar, wider at the foot, from its bottom left corner. */
const front = (x: number, y: number): Piece => ({
  line: [[x, y], [x + 0.05, y + 0.25], [x + 0.37, y + 0.25], [x + 0.42, y], [x, y]],
  width: 0.04,
});

export const goldBars: Shape = {
  id: 'gold-bars',
  label: 'Gold bars',
  family: 'money',
  keywords: ['gold bar', 'gold bars', 'price of gold', 'gold price', 'gold prices', 'ounce of gold', 'bullion', 'precious metals', 'price of silver', 'silver price'],
  outline: [
    front(0.02, 0.06),
    front(0.48, 0.06),
    front(0.25, 0.38),
    // The tops and the right-hand ends.
    { line: [[0.3, 0.63], [0.38, 0.73], [0.69, 0.73], [0.62, 0.63]], width: 0.034 },
    { line: [[0.69, 0.73], [0.74, 0.48], [0.67, 0.38]], width: 0.034 },
    { line: [[0.85, 0.31], [0.92, 0.41], [0.76, 0.41]], width: 0.034 },
    { line: [[0.92, 0.41], [0.97, 0.16], [0.9, 0.06]], width: 0.034 },
    // It shines.
    { line: [[0.5, 0.82], [0.5, 0.95]], width: 0.034, part: 'shine' },
    { line: [[0.28, 0.78], [0.2, 0.88]], width: 0.034, part: 'shine' },
    { line: [[0.75, 0.81], [0.83, 0.91]], width: 0.034, part: 'shine' },
  ],
  motion: { kind: 'signal', parts: ['shine'], seconds: 2.4, low: 0.15 },
};
