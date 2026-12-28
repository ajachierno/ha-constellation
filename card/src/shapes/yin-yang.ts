import { around, disc } from './draw';
import type { Shape, XY } from './shape';

const MIDDLE: XY = [0.5, 0.5];
const BIG = 0.45;
const SMALL = BIG / 2;
const bend = (centre: XY, radius: number, from: number, to: number): XY[] =>
  Array.from({ length: 19 }, (_, i) => around(centre, radius, from + ((to - from) * i) / 18));
/** The line between the halves, from the bottom to the top. */
const divide = [...bend([0.5, 0.5 - SMALL], SMALL, 270, 90), ...bend([0.5, 0.5 + SMALL], SMALL, 270, 450).slice(1)];
const hole = disc(0.5, 0.5 + SMALL, 0.07);
/** The bright half, on the left, with the eye cut out of it. */
const half: XY[] = [...bend(MIDDLE, BIG, 90, 270), ...divide.slice(1), ...hole.slice(4), ...hole.slice(0, 5)];

export const yinYang: Shape = {
  id: 'yin-yang',
  label: 'Yin and yang',
  family: 'data',
  keywords: ['yin and yang', 'yin yang', 'in balance', 'harmony', 'well balanced'],
  outline: [
    { arc: [...MIDDLE, BIG, 0, 360], width: 0.045, part: 'all' },
    { line: divide, width: 0.035, part: 'all' },
    { fill: half, weight: 0.4, part: 'all' },
    { arc: [0.5, 0.5 + SMALL, 0.07, 0, 360], width: 0.025, part: 'all' },
    { fill: disc(0.5, 0.5 - SMALL, 0.07), weight: 1, part: 'all' },
 ],
  motion: { kind: 'hands', pivot: MIDDLE, turns: { all: 9 } },
};
