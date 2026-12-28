import { around } from './draw';
import type { Shape } from './shape';

/** Eight teeth, each a step out and a step back. */
const teeth = Array.from({ length: 8 }, (_, i) =>
  ([[-13, 0.34], [-9, 0.46], [9, 0.46], [13, 0.34]] as const).map(([turn, r]) => around([0.5, 0.5], r, i * 45 + turn)),
).flat();

export const gear: Shape = {
  id: 'gear',
  label: 'Gear',
  family: 'tools',
  keywords: ['settings', 'automation', 'automations', 'configure', 'config'],
  weak: ['system', 'setup'],
  outline: [
    { line: [...teeth, teeth[0]!], width: 0.045 },
    { arc: [0.5, 0.5, 0.16, 0, 360], width: 0.045 },
  ],
  motion: { kind: 'hands', pivot: [0.5, 0.5], turns: { '': 14 } },
};
