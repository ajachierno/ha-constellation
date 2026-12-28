import type { Shape } from './shape';

export const atSign: Shape = {
  id: 'at-sign',
  label: 'At sign',
  family: 'mail',
  keywords: ['email address', 'email addresses', 'at sign', 'username', 'mentioned you', 'contact details'],
  outline: [
    { arc: [0.49, 0.5, 0.18, 0, 360], width: 0.07 },
    // Down the side of the ring, round underneath, and once about the whole.
    { line: [[0.67, 0.69], [0.67, 0.42]], width: 0.07 },
    { arc: [0.798, 0.42, 0.128, 180, 360], width: 0.065 },
    { arc: [0.5, 0.5, 0.433, -10.6, 302], width: 0.07 },
  ],
  motion: { kind: 'sway', seconds: 4, degrees: 22 },
};
