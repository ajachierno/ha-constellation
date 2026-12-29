import { around, disc } from './draw';
import type { Shape, XY } from './shape';

const MIDDLE: XY = [0.5, 0.5];
const PATH = 0.4;
const END = 82;
const tip = around(MIDDLE, PATH, END);

export const orbit: Shape = {
  id: 'orbit',
  label: 'Orbit',
  family: 'data',
  keywords: ['orbit', 'orbits', 'orbital', 'orbited', 'low earth orbit', 'in orbit', 'into orbit', 'orbital period', 'geostationary', 'revolves around'],
  except: ['orbital sander', 'orbital sanders'],
  outline: [
    // The body in the middle, with a band or two.
    { arc: [...MIDDLE, 0.19, 0, 360], width: 0.046 },
    { arc: [0.5, 0.57, 0.17, 200, 340], ry: 0.05, width: 0.024 },
    { arc: [0.5, 0.47, 0.18, 200, 340], ry: 0.05, width: 0.024 },
    // The one going round it, the way its arrow points.
    { fill: disc(...around(MIDDLE, PATH, 50), 0.075), weight: 1.1, part: 'path' },
    { arc: [...MIDDLE, PATH, 32, END - 360], width: 0.034, part: 'path' },
    { line: [[tip[0] - 0.12, tip[1] + 0.075], tip, [tip[0] - 0.1, tip[1] - 0.1]], width: 0.036, part: 'path' },
  ],
  motion: { kind: 'hands', pivot: MIDDLE, turns: { path: 8 } },
};
