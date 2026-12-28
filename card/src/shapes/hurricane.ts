import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const EYE: XY = [0.5, 0.5];
/** An arm that trails out from the wall of the eye, as it does north of the equator. */
const arm = (from: number): Piece => ({
  line: Array.from({ length: 31 }, (_, i) => around(EYE, 0.19 + 0.29 * (i / 30) ** 1.2, from - i * 5.6)),
  width: 0.05,
});

export const hurricane: Shape = {
  id: 'hurricane',
  label: 'Hurricane',
  family: 'weather',
  keywords: ['hurricane', 'hurricanes', 'hurricane season', 'tropical storm', 'cyclone', 'typhoon', 'landfall'],
  outline: [
    { arc: [...EYE, 0.19, 0, 360], width: 0.046 },
    { arc: [...EYE, 0.075, 0, 360], width: 0.034 },
    arm(90),
    arm(210),
    arm(330),
  ],
  // The other way round from a clock.
  motion: { kind: 'hands', pivot: EYE, turns: { '': -7 } },
};
