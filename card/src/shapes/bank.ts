import type { Piece, Shape } from './shape';

const columns = [0.2, 0.4, 0.6, 0.8].map((x, i): Piece => ({
  line: [[x - 0.035, 0.22], [x - 0.035, 0.53], [x + 0.035, 0.53], [x + 0.035, 0.22], [x - 0.035, 0.22]],
  width: 0.026,
  part: `column${i + 1}`,
}));

export const bank: Shape = {
  id: 'bank',
  label: 'Bank',
  family: 'money',
  keywords: ['bank', 'banks', 'bank account', 'bank accounts', 'credit union', 'mortgage'],
  except: ['power bank', 'river bank', 'bank holiday', 'blood bank'],
  outline: [
    { line: [[0.5, 0.96], [0.04, 0.68], [0.04, 0.6], [0.96, 0.6], [0.96, 0.68], [0.5, 0.96]], width: 0.042 },
    // A dollar sign.
    { arc: [0.5, 0.79, 0.034, 20, 270], width: 0.024, weight: 1.6 },
    { arc: [0.5, 0.722, 0.034, 90, -160], width: 0.024, weight: 1.6 },
    { line: [[0.5, 0.86], [0.5, 0.65]], width: 0.018, weight: 1.4 },
    ...columns,
    { line: [[0.09, 0.16], [0.91, 0.16]], width: 0.042 },
    { line: [[0.03, 0.06], [0.97, 0.06]], width: 0.05 },
  ],
  motion: { kind: 'sway', seconds: 6, degrees: 32 },
  depth: 0.14,
};
