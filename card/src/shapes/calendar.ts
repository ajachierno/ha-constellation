import { rounded } from './draw';
import type { Piece, Shape } from './shape';

const days = [0.53, 0.36, 0.19].flatMap((y) =>
  [0.2, 0.37, 0.54, 0.71].map((x): Piece => ({ line: [[x, y], [x + 0.09, y]], width: 0.075, weight: 1.3 })),
);

export const calendar: Shape = {
  id: 'calendar',
  label: 'Calendar',
  family: 'time',
  keywords: ['calendar', 'appointment', 'meeting'],
  weak: ['event', 'events', 'date'],
  except: ['in the event', 'in any event', 'up to date', 'to date', 'out of date'],
  outline: [
    { line: rounded(0.08, 0.05, 0.92, 0.85, 0.05), width: 0.04 },
    { line: [[0.08, 0.66], [0.92, 0.66]], width: 0.035 },
    { line: [[0.3, 0.75], [0.3, 0.97]], width: 0.05, weight: 1.3 },
    { line: [[0.7, 0.75], [0.7, 0.97]], width: 0.05, weight: 1.3 },
    ...days,
  ],
  motion: { kind: 'sway', seconds: 7, degrees: 28 },
};
