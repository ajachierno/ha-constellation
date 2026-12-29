import { around } from './draw';
import type { Shape, XY } from './shape';

const HALF = 0.052;
/** Up one side of a finger, round its tip and down the other: where it leaves the palm, its angle and its length. */
const finger = (base: XY, angle: number, length: number): XY[] => {
  const tip = around(base, length, angle);
  return [
    around(base, HALF, angle + 90),
    ...[90, 60, 30, 0, -30, -60, -90].map((turn) => around(tip, HALF, angle + turn)),
    around(base, HALF, angle - 90),
  ];
};

export const hand: Shape = {
  id: 'hand',
  label: 'Open hand',
  family: 'home',
  keywords: ['your hands', 'my hands', 'both hands', 'left hand', 'right hand', 'wash hands', 'fingers', 'finger', 'fingertips', 'palm of your hand', 'wrist', 'wrists'],
  except: ['in your hands', 'off your hands', 'on your hands', 'finger food', 'finger foods', 'fingers crossed', 'on the right hand side', 'on the left hand side', 'right hand side', 'left hand side', 'right hand corner', 'left hand corner', 'right hand lane', 'left hand lane', 'my hands are tied', 'right hand man'],
  outline: [
    {
      line: [
        [0.34, 0.04], [0.33, 0.14], [0.26, 0.27],
        ...finger([0.28, 0.46], 118, 0.25),
        ...finger([0.39, 0.54], 102, 0.32),
        ...finger([0.51, 0.56], 88, 0.35),
        ...finger([0.63, 0.52], 73, 0.31),
        [0.69, 0.4],
        ...finger([0.71, 0.31], 42, 0.26),
        [0.65, 0.15], [0.64, 0.04],
      ],
      width: 0.042,
    },
    // The lines of the palm.
    { arc: [0.7, 0.2, 0.2, 118, 185], width: 0.022 },
    { line: [[0.33, 0.36], [0.42, 0.37], [0.52, 0.42], [0.57, 0.47]], width: 0.022 },
  ],
  motion: { kind: 'sway', seconds: 3.4, degrees: 22 },
};
