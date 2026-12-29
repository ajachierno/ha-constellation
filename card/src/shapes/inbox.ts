import { mirrored } from './draw';
import type { Shape } from './shape';

export const inbox: Shape = {
  id: 'inbox',
  label: 'Inbox tray',
  family: 'mail',
  keywords: ['inbox', 'inboxes', 'in tray', 'inbox tray', 'new messages', 'unread messages', 'incoming mail'],
  outline: [
    { line: [[0.04, 0.42], [0.04, 0.1], [0.08, 0.06], [0.92, 0.06], [0.96, 0.1], [0.96, 0.42]], width: 0.048 },
    // The front edge, with a dip to lift things out by.
    { line: [[0.04, 0.42], [0.3, 0.42], [0.37, 0.27], [0.63, 0.27], [0.7, 0.42], [0.96, 0.42]], width: 0.042 },
    ...mirrored([[0.04, 0.42], [0.18, 0.76], [0.31, 0.76]], { width: 0.042 }),
    { line: [[0.5, 0.96], [0.5, 0.49]], width: 0.05, part: 'arrow' },
    { line: [[0.36, 0.62], [0.5, 0.48], [0.64, 0.62]], width: 0.05, part: 'arrow' },
  ],
  motion: { kind: 'shift', part: 'arrow', seconds: 2.4, y: -0.09 },
};
