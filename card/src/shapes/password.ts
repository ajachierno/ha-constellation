import { disc, rounded } from './draw';
import type { Piece, Shape } from './shape';

const dots = ['dot1', 'dot2', 'dot3', 'dot4'];

export const password: Shape = {
  id: 'password',
  label: 'Password field',
  family: 'tools',
  keywords: ['password', 'passwords', 'password manager', 'password reset', 'new password', 'wifi password', 'passcode', 'passcodes', 'passphrase'],
  outline: [
    { line: rounded(0.02, 0.08, 0.98, 0.44, 0.07), width: 0.045 },
    ...dots.map((part, i): Piece => ({ fill: disc(0.2 + i * 0.2, 0.26, 0.052), weight: 1.3, part })),
    // The padlock above the field.
    { line: rounded(0.33, 0.52, 0.67, 0.77, 0.03), width: 0.04 },
    { line: [[0.4, 0.78], [0.4, 0.85]], width: 0.036 },
    { arc: [0.5, 0.85, 0.1, 0, 180], width: 0.036 },
    { line: [[0.6, 0.85], [0.6, 0.78]], width: 0.036 },
    { line: [[0.5, 0.68], [0.5, 0.6]], width: 0.036, weight: 1.4 },
  ],
  // Typed in, one after another.
  motion: { kind: 'signal', parts: dots, seconds: 2.8, low: 0.2 },
};
