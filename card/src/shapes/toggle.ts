import { disc } from './draw';
import type { Shape } from './shape';

export const toggle: Shape = {
  id: 'toggle',
  label: 'Toggle',
  family: 'home',
  keywords: ['toggle switch', 'toggle switches', 'toggles', 'toggled on', 'toggled off', 'slide switch'],
  outline: [
    { line: [[0.27, 0.74], [0.73, 0.74]], width: 0.05 },
    { arc: [0.73, 0.5, 0.24, 90, -90], width: 0.05 },
    { line: [[0.73, 0.26], [0.27, 0.26]], width: 0.05 },
    { arc: [0.27, 0.5, 0.24, 270, 90], width: 0.05 },
    // The knob, which slides over to off and back.
    { arc: [0.73, 0.5, 0.15, 0, 360], width: 0.036, part: 'knob' },
    { fill: disc(0.73, 0.5, 0.09), part: 'knob' },
  ],
  motion: { kind: 'shift', part: 'knob', seconds: 3.2, x: -0.46 },
};
