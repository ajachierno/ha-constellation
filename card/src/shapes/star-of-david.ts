import { around } from './draw';
import type { Shape, XY } from './shape';

const triangle = (from: number): XY[] => [0, 1, 2, 3].map((i) => around([0.5, 0.5], 0.47, from + i * 120));

export const starOfDavid: Shape = {
  id: 'star-of-david',
  label: 'Jewish star',
  family: 'good news',
  keywords: [
    ...['star of david', 'magen david', 'shabbat', 'shabbat shalom', 'passover', 'rosh hashanah', 'yom kippur'],
    ...['jewish holiday', 'jewish holidays'],
  ],
  outline: [
    { line: triangle(90), width: 0.05 },
    { line: triangle(270), width: 0.05 },
  ],
  motion: { kind: 'sway', seconds: 6, degrees: 24 },
};
