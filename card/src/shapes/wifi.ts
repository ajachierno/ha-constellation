import { disc } from './draw';
import type { Shape } from './shape';

export const wifi: Shape = {
  id: 'wifi',
  label: 'Wifi',
  family: 'tools',
  keywords: ['wifi', 'wi-fi', 'network', 'internet', 'router'],
  weak: ['connection', 'online'],
  outline: [
    { fill: disc(0.5, 0.17, 0.06), weight: 1.2, part: 'dot' },
    { arc: [0.5, 0.17, 0.25, 45, 135], width: 0.055, weight: 1.2, part: 'arc1' },
    { arc: [0.5, 0.17, 0.45, 45, 135], width: 0.055, weight: 1.2, part: 'arc2' },
    { arc: [0.5, 0.17, 0.65, 45, 135], width: 0.055, weight: 1.2, part: 'arc3' },
  ],
  motion: { kind: 'signal', parts: ['dot', 'arc1', 'arc2', 'arc3'], seconds: 2.8, low: 0.3 },
};
