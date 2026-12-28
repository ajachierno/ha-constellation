import type { Piece, Shape, XY } from './shape';

/** Drawn upright about the middle, then tilted. */
const TILT = (18 * Math.PI) / 180;
const at = (points: readonly XY[]): XY[] =>
  points.map(([x, y]) => [0.47 + x * Math.cos(TILT) - y * Math.sin(TILT), 0.43 + x * Math.sin(TILT) + y * Math.cos(TILT)]);
const tip = (x: number, y: number): XY[] =>
  Array.from({ length: 9 }, (_, i): XY => [x - 0.055 * Math.cos((i * Math.PI) / 8), y + 0.055 * Math.sin((i * Math.PI) / 8)]);
const stroke = (points: readonly XY[], width: number, part: string): Piece => ({ line: at(points), width, part });

export const clap: Shape = {
  id: 'clap',
  label: 'Clapping hands',
  family: 'good news',
  keywords: ['round of applause', 'applause', 'clap', 'clapping', 'bravo', 'proud of you'],
  outline: [
    // The hand in front, with its thumb out.
    stroke(
      [
        [-0.2, 0.18], ...tip(-0.145, 0.2), ...tip(-0.035, 0.27), ...tip(0.075, 0.25), ...tip(0.185, 0.16),
        [0.24, -0.16], [0.18, -0.28], [0.12, -0.36], [-0.08, -0.36], [-0.12, -0.28], [-0.28, -0.12], [-0.35, 0.02], [-0.31, 0.07], [-0.26, 0.05], [-0.2, -0.04], [-0.2, 0.18],
      ],
      0.038,
      'front',
    ),
    stroke([[-0.09, 0.2], [-0.09, 0]], 0.028, 'front'),
    stroke([[0.02, 0.25], [0.02, 0]], 0.028, 'front'),
    stroke([[0.13, 0.17], [0.13, 0]], 0.028, 'front'),
    // The one behind it, as far as it shows.
    stroke([[0.15, 0.29], ...tip(0.215, 0.35), [0.27, 0.35], ...tip(0.325, 0.29), [0.38, 0.27], ...tip(0.435, 0.17), [0.49, -0.1], [0.42, -0.24], [0.3, -0.32]], 0.036, 'back'),
    stroke([[0.27, 0.34], [0.27, 0.22]], 0.028, 'back'),
    stroke([[0.38, 0.27], [0.38, 0.06]], 0.028, 'back'),
    // The sound of it.
    { line: [[0.12, 0.66], [0.02, 0.7]], width: 0.034, part: 'ray1' },
    { line: [[0.2, 0.79], [0.11, 0.88]], width: 0.034, part: 'ray2' },
    { line: [[0.34, 0.85], [0.31, 0.97]], width: 0.034, part: 'ray3' },
  ],
  motion: [
    { kind: 'shift', part: 'front', seconds: 0.9, x: -0.05 },
    { kind: 'shift', part: 'back', seconds: 0.9, x: 0.05 },
  ],
};
