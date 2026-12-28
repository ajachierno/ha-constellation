import { disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const BODY: XY = [0.62, 0.42];
/** Where the wings are joined on, and how each is turned. */
const WINGS = [{ base: [0.57, 0.57], turn: 118 }, { base: [0.65, 0.58], turn: 82 }] as const;
/** A wing: an ellipse that starts at its base and lies along `turn`. */
const wing = ([x, y]: XY, turn: number): XY[] =>
  Array.from({ length: 25 }, (_, i): XY => {
    const angle = Math.PI + (i / 24) * Math.PI * 2;
    const [along, across] = [0.18 * (1 + Math.cos(angle)), 0.085 * Math.sin(angle)];
    const [cos, sin] = [Math.cos((turn * Math.PI) / 180), Math.sin((turn * Math.PI) / 180)];
    return [x + along * cos - across * sin, y + along * sin + across * cos];
  });
const bee = (line: readonly XY[], width: number, weight = 1): Piece => ({ line, width, weight, part: 'bee' });

export const zigbee: Shape = {
  id: 'zigbee',
  label: 'Zigbee',
  family: 'home',
  keywords: ['zigbee'],
  // A bee on a zigzag, and not the mark of the standard.
  outline: [
    { arc: [...BODY, 0.23, 0, 360], ry: 0.16, width: 0.04, part: 'bee' },
    // Its stripes, bent with the body.
    ...[0.5, 0.6, 0.7].map((x) => bee([[x, 0.56], [x + 0.025, 0.42], [x, 0.28]], 0.045, 1.2)),
    { fill: disc(0.885, 0.46, 0.075), weight: 1.8, part: 'bee' },
    bee([[0.9, 0.53], [0.93, 0.62], [0.98, 0.64]], 0.018),
    bee([[0.39, 0.42], [0.32, 0.4]], 0.03),
    ...WINGS.map(({ base, turn }, i): Piece => ({ line: wing(base, turn), width: 0.028, part: `wing${i + 1}` })),
    // The way it came.
    { line: [[0.02, 0.06], [0.07, 0.32], [0.14, 0.08], [0.2, 0.35], [0.27, 0.13], [0.31, 0.32]], width: 0.032 },
  ],
  motion: [
    {
      kind: 'acts',
      seconds: 0.6,
      acts: Object.fromEntries(WINGS.map(({ base }, i) => [`wing${i + 1}`, { high: [[0, 1], [0.3, 0.5], [0.6, 1]], pivot: base }])),
    },
    // All of the bee, and not the trail behind it.
    ...['bee', 'wing1', 'wing2'].map((part) => ({ kind: 'bob', seconds: 2.4, y: 0.035, part }) as const),
  ],
};
