import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const eight = (radius: number): XY[] => Array.from({ length: 9 }, (_, i) => around([0.5, 0.5], radius, 22.5 + i * 45));
/** Letters in a box from 0 to 1, placed from `left`. */
const letter = (left: number, line: readonly XY[]): Piece => ({
  line: line.map(([x, y]): XY => [left + x * 0.125, 0.39 + y * 0.22]),
  width: 0.036,
  weight: 1.5,
});

export const stopSign: Shape = {
  id: 'stop-sign',
  label: 'Stop sign',
  family: 'warning',
  keywords: ['stop sign', 'stop signs', 'halted', 'come to a stop', 'came to a stop', 'emergency stop'],
  weak: ['halt', 'stopped', 'blocked'],
  outline: [
    { line: eight(0.5), width: 0.045 },
    { line: eight(0.425), width: 0.018 },
    letter(0.155, [[1, 0.88], [0.75, 1], [0.25, 1], [0, 0.88], [0, 0.65], [0.2, 0.52], [0.8, 0.48], [1, 0.35], [1, 0.12], [0.75, 0], [0.25, 0], [0, 0.12]]),
    letter(0.34, [[0, 1], [1, 1]]),
    letter(0.34, [[0.5, 1], [0.5, 0]]),
    letter(0.53, [[0.3, 0], [0, 0.2], [0, 0.8], [0.3, 1], [0.7, 1], [1, 0.8], [1, 0.2], [0.7, 0], [0.3, 0]]),
    letter(0.725, [[0, 0], [0, 1], [0.7, 1], [1, 0.88], [1, 0.58], [0.7, 0.45], [0, 0.45]]),
  ],
  motion: { kind: 'flash', seconds: 2, low: 0.45 },
};
