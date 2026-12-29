import { rounded } from './draw';
import type { Shape } from './shape';

export const contactCard: Shape = {
  id: 'contact-card',
  label: 'Contact card',
  family: 'mail',
  keywords: ['contact card', 'contact cards', 'your contacts', 'contact list', 'address book', 'business card', 'business cards', 'id card', 'phone book'],
  weak: ['contacts'],
  outline: [
    { line: rounded(0.03, 0.17, 0.97, 0.83, 0.07), width: 0.045 },
    { arc: [0.29, 0.6, 0.095, 0, 360], width: 0.04 },
    { arc: [0.29, 0.29, 0.155, 0, 180], ry: 0.15, width: 0.04 },
    { line: [[0.135, 0.29], [0.445, 0.29]], width: 0.036 },
    { line: [[0.56, 0.65], [0.85, 0.65]], width: 0.042 },
    { line: [[0.56, 0.5], [0.85, 0.5]], width: 0.028 },
    { line: [[0.56, 0.36], [0.76, 0.36]], width: 0.028 },
  ],
  motion: { kind: 'sway', seconds: 5.5, degrees: 30 },
};
