import { disc, rounded } from './draw';
import type { Shape, XY } from './shape';

/** A digit's strokes in a box 0.17 wide and 0.3 high, from its lower left corner. */
const digit = (left: number, bottom: number, points: readonly XY[]): XY[] => points.map(([x, y]): XY => [left + x * 0.17, bottom + y * 0.3]);

export const scoreboard: Shape = {
  id: 'scoreboard',
  label: 'Scoreboard',
  family: 'good news',
  keywords: ['scoreboard', 'final score', 'final scores', 'the score', 'latest scores', 'live scores', 'box score', 'scored', 'tied game', 'extra innings'],
  outline: [
    { line: rounded(0.03, 0.26, 0.97, 0.94, 0.05), width: 0.045 },
    // The two names, then the panel for each score.
    { line: [[0.17, 0.83], [0.37, 0.83]], width: 0.04 },
    { line: [[0.63, 0.83], [0.83, 0.83]], width: 0.04 },
    { line: rounded(0.11, 0.33, 0.43, 0.75, 0.03), width: 0.026 },
    { line: rounded(0.57, 0.33, 0.89, 0.75, 0.03), width: 0.026 },
    { line: digit(0.185, 0.39, [[0, 1], [1, 1], [1, 0.5], [0, 0.5], [0, 0], [1, 0]]), width: 0.045, weight: 1.4, part: 'home' },
    { line: digit(0.645, 0.39, [[0.1, 0.8], [0.55, 1], [0.55, 0]]), width: 0.045, weight: 1.4, part: 'away' },
    { fill: disc(0.5, 0.61, 0.026), weight: 2 },
    { fill: disc(0.5, 0.47, 0.026), weight: 2 },
    // The posts.
    { line: [[0.24, 0.26], [0.24, 0.05]], width: 0.045 },
    { line: [[0.76, 0.26], [0.76, 0.05]], width: 0.045 },
  ],
  motion: { kind: 'signal', parts: ['home', 'away'], seconds: 3, low: 0.4 },
};
