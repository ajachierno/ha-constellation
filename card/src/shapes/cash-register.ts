import { rounded } from './draw';
import type { Piece, Shape } from './shape';

const keys = [0.5, 0.4, 0.3].flatMap((y, row) =>
  [0, 1, 2, 3].map((i): Piece => {
    const x = 0.5 + (i - 1.5) * (0.15 + row * 0.01);
    return { line: [[x - 0.035, y], [x + 0.035, y]], width: 0.045, part: `row${row + 1}` };
  }),
);

export const cashRegister: Shape = {
  id: 'cash-register',
  label: 'Cash register',
  family: 'money',
  keywords: ['cash register', 'cash registers', 'cashier', 'cashiers', 'checkout', 'check out line', 'point of sale'],
  except: ['checkout time', 'hotel checkout'],
  outline: [
    { line: rounded(0.04, 0.04, 0.96, 0.22, 0.03), width: 0.042 },
    { line: [[0.4, 0.13], [0.6, 0.13]], width: 0.034 },
    { line: [[0.1, 0.23], [0.19, 0.59], [0.81, 0.59], [0.9, 0.23]], width: 0.042 },
    ...keys,
    // The display on its post, and a receipt.
    { line: [[0.7, 0.6], [0.7, 0.72]], width: 0.042 },
    { line: rounded(0.48, 0.73, 0.92, 0.95, 0.03), width: 0.04 },
    { line: [[0.58, 0.84], [0.82, 0.84]], width: 0.034 },
    { line: [[0.2, 0.6], [0.2, 0.88], [0.25, 0.85], [0.3, 0.88], [0.35, 0.85], [0.4, 0.88], [0.4, 0.6]], width: 0.03 },
    { line: [[0.26, 0.76], [0.34, 0.76]], width: 0.022 },
    { line: [[0.26, 0.68], [0.34, 0.68]], width: 0.022 },
  ],
  motion: { kind: 'signal', parts: ['row1', 'row2', 'row3'], seconds: 2.4, low: 0.3 },
};
