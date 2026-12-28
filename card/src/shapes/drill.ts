import { rounded } from './draw';
import type { Shape } from './shape';

export const drill: Shape = {
  id: 'drill',
  label: 'Power drill',
  family: 'tools',
  keywords: ['power drill', 'cordless drill', 'electric drill', 'drill bit', 'drill bits', 'drill a hole', 'drilling'],
  weak: ['drill'],
  except: ['fire drill'],
  outline: [
    { line: rounded(0.03, 0.6, 0.56, 0.9, 0.08), width: 0.045 },
    { line: [[0.12, 0.8], [0.3, 0.8]], width: 0.024 },
    { line: [[0.12, 0.72], [0.3, 0.72]], width: 0.024 },
    // The chuck and the bit.
    { line: [[0.56, 0.86], [0.7, 0.81], [0.7, 0.69], [0.56, 0.64]], width: 0.04 },
    { line: [[0.7, 0.785], [0.93, 0.785], [0.98, 0.75], [0.93, 0.715], [0.7, 0.715]], width: 0.022, weight: 1.3 },
    { line: [[0.76, 0.715], [0.8, 0.785]], width: 0.02 },
    { line: [[0.85, 0.715], [0.89, 0.785]], width: 0.02 },
    // The grip, the trigger and the battery.
    { line: [[0.13, 0.6], [0.1, 0.26]], width: 0.045 },
    { line: [[0.35, 0.6], [0.31, 0.26]], width: 0.045 },
    { line: [[0.35, 0.56], [0.42, 0.53], [0.4, 0.45], [0.335, 0.45]], width: 0.03 },
    { line: rounded(0.03, 0.08, 0.46, 0.26, 0.04), width: 0.045 },
  ],
  motion: { kind: 'bob', seconds: 1.4, x: 0.035 },
};
