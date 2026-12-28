import { disc } from './draw';
import type { Shape } from './shape';

export const bell: Shape = {
  id: 'bell',
  label: 'Notification bell',
  family: 'mail',
  keywords: ['notification', 'notifications', 'reminder', 'reminders', 'remind you', 'notify you', 'notified'],
  weak: ['remind', 'notify', 'bell'],
  outline: [
    // A round dome and a wide lip, with a dot beside it for what is new.
    { arc: [0.46, 0.6, 0.25, 0, 180], width: 0.055 },
    { line: [[0.21, 0.6], [0.2, 0.42], [0.15, 0.31], [0.06, 0.22], [0.86, 0.22], [0.77, 0.31], [0.72, 0.42], [0.71, 0.6]], width: 0.055 },
    { line: [[0.46, 0.86], [0.46, 0.94]], width: 0.06, weight: 1.3 },
    { arc: [0.46, 0.17, 0.11, 190, 350], width: 0.05, weight: 1.3 },
    { fill: disc(0.84, 0.82, 0.115), weight: 0.9, part: 'dot' },
    { arc: [0.84, 0.82, 0.115, 0, 360], width: 0.025, part: 'dot' },
  ],
  motion: [
    { kind: 'rock', seconds: 1.6, degrees: 12 },
    { kind: 'pulse', part: 'dot', centre: [0.84, 0.82], seconds: 1.6, amount: 0.16 },
  ],
};
