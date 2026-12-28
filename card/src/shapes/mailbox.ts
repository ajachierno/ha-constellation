import type { Shape } from './shape';

export const mailbox: Shape = {
  id: 'mailbox',
  label: 'Mailbox',
  family: 'mail',
  keywords: ['mailbox', 'mailboxes', 'letterbox', 'mail carrier', 'mailman', 'mail has arrived', 'mail was delivered'],
  except: ['voice mailbox', 'mailbox is full'],
  outline: [
    // The door at the near end.
    { line: [[0.05, 0.38], [0.05, 0.64]], width: 0.045 },
    { arc: [0.2, 0.64, 0.15, 0, 180], width: 0.045 },
    { line: [[0.35, 0.64], [0.35, 0.38]], width: 0.045 },
    { line: [[0.16, 0.6], [0.24, 0.6]], width: 0.04 },
    // The body behind it.
    { line: [[0.2, 0.79], [0.8, 0.79]], width: 0.045 },
    { arc: [0.8, 0.64, 0.15, 0, 90], width: 0.045 },
    { line: [[0.95, 0.64], [0.95, 0.38], [0.05, 0.38]], width: 0.045 },
    // The post.
    { line: [[0.43, 0.38], [0.43, 0.04]], width: 0.045 },
    { line: [[0.57, 0.38], [0.57, 0.04]], width: 0.045 },
    // The flag, up.
    { line: [[0.66, 0.58], [0.66, 0.96], [0.84, 0.96], [0.84, 0.86], [0.66, 0.86]], width: 0.04, part: 'flag' },
  ],
  motion: { kind: 'flap', part: 'flag', hinge: 0.58, seconds: 3.6, degrees: 60 },
};
