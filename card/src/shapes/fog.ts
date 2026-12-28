import { cloudOutline } from './draw';
import type { Shape } from './shape';

export const fog: Shape = {
  id: 'fog',
  label: 'Fog',
  family: 'weather',
  keywords: ['fog', 'foggy', 'misty', 'haze', 'hazy', 'low visibility'],
  except: ['fog has cleared', 'fog cleared', 'fog has lifted', 'fog lifted'],
  outline: [
    ...cloudOutline(0.06),
    // Banks of it below, which drift past each other.
    { line: [[0.06, 0.34], [0.62, 0.34]], width: 0.045, part: 'bank1' },
    { line: [[0.76, 0.34], [0.94, 0.34]], width: 0.045, part: 'bank1' },
    { line: [[0.1, 0.21], [0.26, 0.21]], width: 0.045, part: 'bank2' },
    { line: [[0.4, 0.21], [0.93, 0.21]], width: 0.045, part: 'bank2' },
    { line: [[0.18, 0.08], [0.74, 0.08]], width: 0.045, part: 'bank1' },
  ],
  motion: [
    { kind: 'bob', part: 'bank1', seconds: 4.4, x: 0.05 },
    { kind: 'bob', part: 'bank2', seconds: 4.4, x: -0.05 },
  ],
};
