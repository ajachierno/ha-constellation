import type { Piece, Shape } from './shape';

const rows = [0.49, 0.36, 0.23].flatMap((y, i): Piece[] => [
  { line: [[0.24, y], [0.24, y - 0.07], [0.31, y - 0.07], [0.31, y], [0.24, y]], width: 0.026, part: `row${i + 1}` },
  { line: [[0.41, y - 0.035], [0.76, y - 0.035]], width: 0.032, part: `row${i + 1}` },
]);

export const taxForm: Shape = {
  id: 'tax-form',
  label: 'Tax form',
  family: 'money',
  keywords: ['tax', 'taxes', 'tax form', 'tax forms', 'tax return', 'tax returns', 'tax refund', 'income tax', 'property tax', 'tax season', 'irs'],
  outline: [
    { line: [[0.74, 0.97], [0.12, 0.97], [0.12, 0.03], [0.88, 0.03], [0.88, 0.83], [0.74, 0.97]], width: 0.042 },
    { line: [[0.74, 0.97], [0.74, 0.83], [0.88, 0.83]], width: 0.03 },
    // The word TAX.
    { line: [[0.2, 0.78], [0.36, 0.78]], width: 0.036, weight: 1.3 },
    { line: [[0.28, 0.78], [0.28, 0.6]], width: 0.036, weight: 1.3 },
    { line: [[0.38, 0.6], [0.465, 0.78], [0.55, 0.6]], width: 0.036, weight: 1.3 },
    { line: [[0.415, 0.66], [0.515, 0.66]], width: 0.028, weight: 1.3 },
    { line: [[0.62, 0.78], [0.78, 0.6]], width: 0.036, weight: 1.3 },
    { line: [[0.78, 0.78], [0.62, 0.6]], width: 0.036, weight: 1.3 },
    ...rows,
  ],
  motion: { kind: 'signal', parts: ['row1', 'row2', 'row3'], seconds: 2.8, low: 0.3 },
};
