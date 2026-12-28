import { around, disc, mirrored } from './draw';
import type { Shape, XY } from './shape';

const MIDDLE: XY = [0.5, 0.43];
const FACE = 0.33;
/** The left bell: a dome that faces up and out, closed by a straight edge. */
const SEAT = around(MIDDLE, FACE + 0.07, 130);
const bell = [...Array.from({ length: 13 }, (_, i) => around(SEAT, 0.15, 40 + i * 15)), around(SEAT, 0.15, 40)];

export const alarmClock: Shape = {
  id: 'alarm-clock',
  label: 'Alarm clock',
  family: 'time',
  keywords: ['wake-up alarm', 'wake-up time', 'wake me', 'wake you', 'morning alarm', 'alarm is set', 'snooze'],
  outline: [
    { arc: [...MIDDLE, FACE, 0, 360], width: 0.048, weight: 1.2 },
    ...mirrored(bell, { width: 0.042 }),
    // The hammer between the bells.
    { line: [[0.5, 0.76], [0.5, 0.91]], width: 0.032 },
    { line: [[0.44, 0.92], [0.56, 0.92]], width: 0.045 },
    ...mirrored([around(MIDDLE, FACE, 235), around(MIDDLE, FACE + 0.13, 235)], { width: 0.048 }),
    // The hands and the hub.
    { line: [MIDDLE, [0.5, 0.65]], width: 0.036 },
    { line: [MIDDLE, [0.64, 0.36]], width: 0.036 },
    { fill: disc(...MIDDLE, 0.03), weight: 1.6 },
  ],
  // It rings.
  motion: { kind: 'rock', seconds: 0.5, degrees: 5 },
};
