import type { Marks } from './marks';
import { isOutage } from './outage';
import type { Shape, XY } from './shape';

const LOOP = 3.4;
const bolt: XY[] = [[0.64, 0.99], [0.22, 0.45], [0.47, 0.45], [0.34, 0.07], [0.8, 0.6], [0.54, 0.6], [0.64, 0.99]];

/** Two strikes, `late` seconds behind the first of the bolt, and dim between and after. */
const strikes = (low: number, late: number): Marks => [
  [0, low],
  [0.7 + late, low],
  [0.86 + late, 1],
  [1.25 + late, low + (1 - low) * 0.25],
  [1.4 + late, low + (1 - low) * 0.25],
  [1.56 + late, 1],
  [2.6 + late, low],
];

export const lightning: Shape = {
  id: 'lightning',
  label: 'Lightning',
  family: 'warning',
  keywords: [
    ...['outage', 'outages', 'crashed', 'crash', 'power cut', 'power cuts'],
    ...['is down', 'are down', 'was down', 'were down', 'been down', 'still down', 'went down', 'goes down', 'gone down', 'going down'],
    ...['server down', 'site down', 'website down'],
    ...['offline', 'unreachable', 'not responding', "isn't responding", "aren't responding"],
  ],
  except: ['crash course'],
  // For an outage only: something that can be offline is. A fall in anything that is counted is not one.
  about: (said) => (isOutage(said) ? null : false),
  urgent: true,
  outline: [
    { line: bolt, width: 0.03, part: 'edge' },
    { fill: [[0.64, 0.99], [0.22, 0.45], [0.47, 0.45], [0.54, 0.6]], part: 'top' },
    { fill: [[0.54, 0.6], [0.47, 0.45], [0.34, 0.07], [0.8, 0.6]], part: 'bottom' },
    // Where it lands.
    ...([[[0.27, 0.07], [0.12, 0.12]], [[0.29, 0.04], [0.16, 0.01]], [[0.41, 0.07], [0.56, 0.12]], [[0.39, 0.04], [0.52, 0.01]]] as const).map(
      (line) => ({ line, width: 0.02, weight: 1.6, part: 'sparks' }),
    ),
  ],
  motion: {
    kind: 'acts',
    seconds: LOOP,
    acts: {
      edge: { glow: strikes(0.5, 0) },
      top: { glow: strikes(0.12, 0) },
      bottom: { glow: strikes(0.12, 0.09) },
      sparks: {
        glow: strikes(0, 0.18),
        wide: [[0.8, 0.3], [1.3, 1], [1.5, 0.6], [2, 1.1], [LOOP, 0.3]],
        high: [[0.8, 0.3], [1.3, 1], [1.5, 0.6], [2, 1.1], [LOOP, 0.3]],
        pivot: [0.34, 0.04],
      },
    },
  },
  scene: { seconds: 3 },
  // The same amber as the warning.
  tint: [255, 170, 60],
};
