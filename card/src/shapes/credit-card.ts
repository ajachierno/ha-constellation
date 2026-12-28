import { rounded } from './draw';
import type { Piece, Shape } from './shape';

const digits = [0.14, 0.34, 0.54, 0.74].map((x): Piece => ({ line: [[x, 0.42], [x + 0.12, 0.42]], width: 0.034 }));

export const creditCard: Shape = {
  id: 'credit-card',
  label: 'Credit card',
  family: 'money',
  keywords: ['credit card', 'credit cards', 'debit card', 'gift card', 'payment', 'payments', 'subscription', 'subscriptions'],
  weak: ['paid', 'charged'],
  outline: [
    { line: rounded(0.04, 0.19, 0.96, 0.81, 0.07), width: 0.045 },
    // The stripe.
    { line: [[0.06, 0.64], [0.94, 0.64]], width: 0.1, weight: 1.6 },
    ...digits,
    { line: [[0.14, 0.31], [0.4, 0.31]], width: 0.026 },
  ],
  motion: { kind: 'sway', seconds: 3.6, degrees: 35 },
};
