import { disc, rounded } from './draw';
import type { Marks } from './marks';
import type { Shape } from './shape';

const LOOP = 3.2;
/** On as it is drawn, then off, then on again. A flip is quick. */
const flip = (on: number, off: number): Marks => [[0.7, on], [0.95, off], [2.2, off], [2.45, on]];

export const lightSwitch: Shape = {
  id: 'switch',
  label: 'Light switch',
  family: 'home',
  keywords: [
    ...['light switch', 'light switches', 'wall switch', 'wall switches', 'smart switch', 'smart switches'],
    // What is said of one after a command, which nobody says of the verb.
    ...['switch is on', 'switch is off', 'switch is now on', 'switch is now off', 'switches are on', 'switches are off', 'switches are now on', 'switches are now off'],
  ],
  // Not "switches" too, which is mostly something that a person does.
  weak: ['switch'],
  outline: [
    { line: rounded(0.2, 0.03, 0.8, 0.97, 0.06), width: 0.045 },
    { fill: disc(0.5, 0.88, 0.025), weight: 2 },
    { fill: disc(0.5, 0.12, 0.025), weight: 2 },
    { line: [[0.35, 0.21], [0.65, 0.21], [0.65, 0.79], [0.35, 0.79], [0.35, 0.21]], width: 0.03 },
    // The two halves of the rocker. The one that is pressed is lit, and the other tips away.
    { fill: [[0.39, 0.52], [0.61, 0.52], [0.61, 0.75], [0.39, 0.75]], weight: 1.5, part: 'on' },
    { fill: [[0.39, 0.25], [0.61, 0.25], [0.61, 0.48], [0.39, 0.48]], weight: 1.5, part: 'off' },
  ],
  motion: {
    kind: 'acts',
    seconds: LOOP,
    acts: {
      on: { high: flip(1, 0.7), glow: flip(1, 0.15), pivot: [0.5, 0.5] },
      off: { high: flip(0.7, 1), glow: flip(0.15, 1), pivot: [0.5, 0.5] },
    },
  },
};
