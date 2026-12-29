import { disc } from './draw';
import type { Shape, XY } from './shape';

const DIAL: XY = [0.73, 0.27];

export const worldClock: Shape = {
  id: 'world-clock',
  label: 'World clock',
  family: 'time',
  keywords: ['world clock', 'time zone', 'time zones', 'time difference', 'local time', 'jet lag', 'eastern time', 'pacific time', 'central time', 'mountain time', 'greenwich mean time'],
  weak: ['hours ahead', 'hours behind'],
  outline: [
    // The globe, open where the clock stands in front of it.
    { arc: [0.41, 0.59, 0.38, -2, 272], width: 0.045 },
    { arc: [0.41, 0.59, 0.17, -8, 283], ry: 0.38, width: 0.024 },
    { line: [[0.03, 0.59], [0.79, 0.59]], width: 0.024 },
    { line: [[0.09, 0.78], [0.73, 0.78]], width: 0.024 },
    { line: [[0.09, 0.4], [0.47, 0.4]], width: 0.024 },
    { arc: [...DIAL, 0.23, 0, 360], width: 0.045 },
    { line: [DIAL, [0.73, 0.43]], width: 0.034, weight: 1.4, part: 'minute' },
    { line: [DIAL, [0.83, 0.22]], width: 0.04, weight: 1.4, part: 'hour' },
    { fill: disc(...DIAL, 0.025), weight: 2 },
  ],
  motion: { kind: 'hands', pivot: DIAL, turns: { minute: 4, hour: 48 } },
};
