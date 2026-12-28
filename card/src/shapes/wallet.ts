import { disc, rounded } from './draw';
import type { Shape } from './shape';

export const wallet: Shape = {
  id: 'wallet',
  label: 'Wallet',
  family: 'money',
  keywords: ['wallet', 'wallets', 'purse', 'bank balance', 'account balance', 'paycheck'],
  weak: ['balance'],
  outline: [
    { line: rounded(0.05, 0.1, 0.89, 0.7, 0.07), width: 0.045 },
    // The clasp.
    { line: [[0.95, 0.3], [0.67, 0.3], [0.61, 0.34], [0.59, 0.4], [0.61, 0.46], [0.67, 0.5], [0.95, 0.5], [0.95, 0.3]], width: 0.04 },
    { fill: disc(0.7, 0.4, 0.032), weight: 2 },
    // Notes sticking out of the top.
    { line: [[0.16, 0.7], [0.16, 0.9], [0.76, 0.9], [0.76, 0.7]], width: 0.036, part: 'notes' },
    { line: [[0.25, 0.8], [0.67, 0.8]], width: 0.024, part: 'notes' },
 ],
  motion: { kind: 'shift', part: 'notes', seconds: 3, y: 0.06 },
};
