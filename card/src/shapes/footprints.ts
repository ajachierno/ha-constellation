import { disc } from './draw';
import type { Piece, Shape, XY } from './shape';

/** The sole of a bare right foot about its middle, big toe on the left. */
const SOLE: XY[] = [
  [0, -0.23], [-0.055, -0.21], [-0.08, -0.16], [-0.07, -0.09], [-0.05, -0.02], [-0.07, 0.04], [-0.105, 0.09], [-0.1, 0.14],
  [-0.05, 0.165], [0.02, 0.16], [0.08, 0.125], [0.11, 0.07], [0.1, 0], [0.08, -0.07], [0.08, -0.15], [0.055, -0.21], [0, -0.23],
];
const TOES = [[-0.085, 0.235, 0.04], [-0.01, 0.245, 0.028], [0.05, 0.225, 0.025], [0.1, 0.19, 0.022], [0.14, 0.145, 0.02]] as const;

const foot = (cx: number, cy: number, side: 1 | -1, part: string): Piece[] => [
  { line: SOLE.map(([x, y]): XY => [cx + side * x, cy + y]), width: 0.042, part },
  ...TOES.map(([x, y, r]): Piece => ({ fill: disc(cx + side * x, cy + y, r), weight: 1.3, part })),
];

export const footprints: Shape = {
  id: 'footprints',
  label: 'Footprints',
  family: 'good news',
  keywords: ['footprints', 'footprint', 'number of steps', 'steps so far', 'thousand steps', 'daily steps', 'go for a walk', 'went for a walk', 'morning walk', 'evening walk', 'walking', 'barefoot'],
  weak: ['steps', 'walk', 'walked'],
  except: ['carbon footprint', 'next steps'],
  outline: [...foot(0.27, 0.28, -1, 'left'), ...foot(0.71, 0.69, 1, 'right')],
  motion: { kind: 'signal', parts: ['left', 'right'], seconds: 2.4, low: 0.2 },
};
