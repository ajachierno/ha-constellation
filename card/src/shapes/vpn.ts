import { mirrored } from './draw';
import type { Shape } from './shape';

export const vpn: Shape = {
  id: 'vpn',
  label: 'Private network',
  family: 'tools',
  keywords: ['vpn', 'vpns', 'vpn connection', 'vpn tunnel', 'vpn server', 'virtual private network', 'private network', 'encrypted connection', 'encryption'],
  outline: [
    ...mirrored([[0.5, 0.97], [0.38, 0.89], [0.24, 0.85], [0.1, 0.84], [0.1, 0.52], [0.14, 0.36], [0.23, 0.22], [0.35, 0.11], [0.5, 0.03]], { width: 0.045 }),
    // The key inside it.
    { arc: [0.5, 0.65, 0.115, 0, 360], width: 0.042, part: 'key' },
    { line: [[0.5, 0.53], [0.5, 0.23]], width: 0.046, part: 'key' },
    { line: [[0.5, 0.25], [0.63, 0.25]], width: 0.042, part: 'key' },
    { line: [[0.5, 0.36], [0.6, 0.36]], width: 0.042, part: 'key' },
  ],
  motion: { kind: 'pulse', seconds: 2.4, amount: 0.12, part: 'key', centre: [0.5, 0.48] },
};
