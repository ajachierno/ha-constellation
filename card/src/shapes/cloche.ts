import type { Shape } from './shape';

export const cloche: Shape = {
  id: 'cloche',
  label: 'Serving dish',
  family: 'home',
  keywords: ['dinner reservation', 'dinner reservations', 'table for two', 'book a table', 'reserve a table', 'fine dining', 'dinner is served', 'eating out', 'waiter', 'waitress', 'catering', 'main course'],
  weak: ['reservation', 'reservations'],
  outline: [
    { arc: [0.5, 0.3, 0.39, 0, 180], width: 0.05, part: 'lid' },
    { line: [[0.11, 0.3], [0.89, 0.3]], width: 0.036, part: 'lid' },
    { arc: [0.5, 0.75, 0.05, 0, 360], width: 0.04, part: 'lid' },
    // Light on the dome.
    { arc: [0.5, 0.3, 0.28, 110, 160], width: 0.032, part: 'lid' },
    // The plate under it.
    { line: [[0.03, 0.2], [0.97, 0.2]], width: 0.048 },
    { line: [[0.14, 0.2], [0.24, 0.12], [0.76, 0.12], [0.86, 0.2]], width: 0.04 },
  ],
  motion: { kind: 'shift', part: 'lid', seconds: 2.8, y: 0.09 },
};
