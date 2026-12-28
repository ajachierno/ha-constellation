import { mirrored } from './draw';
import type { Shape } from './shape';

export const plug: Shape = {
  id: 'plug',
  label: 'Plug',
  family: 'tools',
  keywords: ['unplug', 'unplugged', 'plugged in', 'power cord', 'charger', 'chargers'],
  outline: [
    ...mirrored([[0.36, 0.68], [0.36, 0.95]], { width: 0.06, weight: 1.2 }),
    { line: [[0.16, 0.68], [0.84, 0.68]], width: 0.055 },
    { line: [[0.23, 0.68], [0.23, 0.5]], width: 0.05 },
    { line: [[0.77, 0.68], [0.77, 0.5]], width: 0.05 },
    { arc: [0.5, 0.5, 0.27, 180, 360], width: 0.05 },
    // The cord.
    { line: [[0.5, 0.23], [0.5, 0.03]], width: 0.055 },
 ],
  motion: { kind: 'shift', seconds: 2.6, y: 0.06 },
};
