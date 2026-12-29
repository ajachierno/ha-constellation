import type { Shape } from './shape';

export const checkbox: Shape = {
  id: 'checkbox',
  label: 'Checkbox',
  family: 'good news',
  keywords: ['checkbox', 'checkboxes', 'check box', 'tick box', 'tick the box', 'checked off', 'ticked off the list'],
  outline: [
    // The box is open at the corner that the tick goes out through.
    { line: [[0.68, 0.85], [0.11, 0.85], [0.06, 0.8], [0.06, 0.09], [0.11, 0.04], [0.82, 0.04], [0.87, 0.09], [0.87, 0.56]], width: 0.05 },
    { line: [[0.25, 0.5], [0.44, 0.28], [0.94, 0.92]], width: 0.085, weight: 1.4, part: 'tick' },
  ],
  motion: { kind: 'pulse', seconds: 2.2, amount: 0.1, part: 'tick', centre: [0.44, 0.28] },
};
