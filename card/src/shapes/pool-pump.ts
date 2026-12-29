import { around, disc, rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

const HUB: XY = [0.46, 0.48];
/** The wheel's vanes, each bent back a little. */
const vanes = [0, 72, 144, 216, 288].map((turn): Piece => ({ line: [around(HUB, 0.03, turn), around(HUB, 0.075, turn + 12), around(HUB, 0.115, turn + 38)], width: 0.026, part: 'wheel' }));
const wave = (y: number, part: string): Piece => ({
  line: Array.from({ length: 33 }, (_, i): XY => [0.04 + (i / 32) * 0.92, y + 0.022 * Math.sin((i / 32) * Math.PI * 8)]),
  width: 0.032,
  part,
});

export const poolPump: Shape = {
  id: 'pool-pump',
  label: 'Pool pump',
  family: 'home',
  keywords: ['pool pump', 'pool pumps', 'pool filter', 'pool filters', 'pool equipment', 'pool pump is running', 'pool pump schedule', 'pool pump speed', 'filter pump', 'circulation pump'],
  outline: [
    // The pot that catches the leaves, under its lid, with the pipe in.
    { line: [[0.09, 0.64], [0.09, 0.32], [0.29, 0.32]], width: 0.042 },
    { line: [[0.05, 0.67], [0.31, 0.67]], width: 0.05 },
    { line: [[0.13, 0.75], [0.23, 0.75]], width: 0.04 },
    { line: [[0.18, 0.67], [0.18, 0.75]], width: 0.034 },
    // The pump's wheel, and the pipe out.
    { arc: [...HUB, 0.17, 0, 360], width: 0.044 },
    ...vanes,
    { fill: disc(...HUB, 0.028), part: 'wheel' },
    { line: [[0.41, 0.65], [0.41, 0.94]], width: 0.04 },
    { line: [[0.52, 0.65], [0.52, 0.94]], width: 0.04 },
    { line: [[0.37, 0.94], [0.56, 0.94]], width: 0.046 },
    // The motor, with its fins, and the foot.
    { line: rounded(0.64, 0.35, 0.95, 0.62, 0.05), width: 0.044 },
    ...[0.73, 0.8, 0.87].map((x): Piece => ({ line: [[x, 0.42], [x, 0.55]], width: 0.026 })),
    { line: [[0.14, 0.26], [0.92, 0.26]], width: 0.042 },
    wave(0.15, 'water1'),
    wave(0.05, 'water2'),
  ],
  motion: [
    { kind: 'hands', pivot: HUB, turns: { wheel: 1.6 } },
    { kind: 'signal', parts: ['water1', 'water2'], seconds: 2.4, low: 0.35 },
  ],
};
