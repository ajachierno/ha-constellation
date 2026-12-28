import type { Shape, XY } from './shape';

/** The torn edge at the foot, from right to left. */
const torn = Array.from({ length: 9 }, (_, i): XY => [0.82 - i * 0.08, i % 2 ? 0.13 : 0.05]);

export const receipt: Shape = {
  id: 'receipt',
  label: 'Receipt',
  family: 'money',
  keywords: ['receipt', 'receipts', 'invoice', 'invoices', 'water bill', 'bills', 'refund', 'expenses'],
  weak: ['bill', 'total'],
  except: ['buffalo bills'],
  outline: [
    { line: [[0.18, 0.05], [0.18, 0.95], [0.82, 0.95], ...torn], width: 0.045 },
    { line: [[0.3, 0.8], [0.7, 0.8]], width: 0.034 },
    { line: [[0.3, 0.65], [0.52, 0.65]], width: 0.026 },
    { line: [[0.62, 0.65], [0.7, 0.65]], width: 0.026 },
    { line: [[0.3, 0.53], [0.48, 0.53]], width: 0.026 },
    { line: [[0.62, 0.53], [0.7, 0.53]], width: 0.026 },
    // The total.
    { line: [[0.3, 0.41], [0.7, 0.41]], width: 0.018 },
    { line: [[0.3, 0.29], [0.44, 0.29]], width: 0.04 },
    { line: [[0.57, 0.29], [0.7, 0.29]], width: 0.04 },
 ],
  motion: { kind: 'bob', seconds: 3.4, y: 0.03 },
};
