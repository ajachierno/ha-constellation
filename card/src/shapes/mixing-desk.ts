import { rounded } from './draw';
import type { Piece, Shape } from './shape';

/** Each channel's place, where its fader stands, and which way its knob points. */
const channels = [
  { x: 0.18, level: 0.3, knob: [-0.03, 0.03] },
  { x: 0.34, level: 0.44, knob: [0.03, 0.03] },
  { x: 0.5, level: 0.24, knob: [0, 0.042] },
  { x: 0.66, level: 0.38, knob: [-0.042, 0] },
  { x: 0.82, level: 0.28, knob: [0.03, 0.03] },
] as const;

export const mixingDesk: Shape = {
  id: 'mixing-desk',
  label: 'Mixing desk',
  family: 'media',
  keywords: ['mixing desk', 'mixing board', 'mixing console', 'audio mixer', 'sound mixer', 'soundboard', 'sound engineer', 'recording studio', 'equalizer', 'music producer'],
  outline: [
    { line: rounded(0.04, 0.06, 0.96, 0.94, 0.06), width: 0.045, weight: 1.2 },
    { line: [[0.05, 0.62], [0.95, 0.62]], width: 0.024 },
    ...channels.flatMap(({ x, level, knob }, i): Piece[] => [
      { arc: [x, 0.77, 0.055, 0, 360], width: 0.03 },
      { line: [[x, 0.77], [x + knob[0], 0.77 + knob[1]]], width: 0.026 },
      { line: [[x, 0.14], [x, 0.54]], width: 0.02 },
      { line: [[x - 0.05, level], [x + 0.05, level]], width: 0.065, weight: 2.2, part: `fader-${i}` },
    ]),
  ],
  motion: channels.map((_, i) => ({ kind: 'bob', part: `fader-${i}`, seconds: 1.8 + ((i * 2) % 5) * 0.35, y: 0.05 }) as const),
};
