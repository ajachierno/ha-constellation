import type { Piece, Shape, XY } from './shape';

// Noodles hanging from the chopsticks down into the bowl.
const strands = [0.26, 0.35, 0.44, 0.53].map((x): Piece => ({
  line: Array.from({ length: 15 }, (_, i): XY => [x + 0.018 * Math.sin((i / 14) * Math.PI * 3), 0.46 + (i / 14) * (0.26 + (x - 0.26) * 0.25)]),
  width: 0.03,
}));

export const noodleBowl: Shape = {
  id: 'noodle-bowl',
  label: 'Noodle bowl',
  family: 'home',
  keywords: ['noodle', 'noodles', 'noodle bowl', 'bowl of noodles', 'ramen', 'udon', 'pho', 'lo mein', 'pad thai'],
  except: ['pool noodle', 'pool noodles'],
  outline: [
    { line: [[0.06, 0.43], [0.94, 0.43]], width: 0.045 },
    { arc: [0.5, 0.43, 0.41, 180, 360], ry: 0.32, width: 0.045 },
    { line: [[0.34, 0.12], [0.36, 0.05], [0.64, 0.05], [0.66, 0.12]], width: 0.04 },
    ...strands,
    { line: [[0.14, 0.71], [0.96, 0.95]], width: 0.036 },
    { line: [[0.15, 0.63], [0.97, 0.8]], width: 0.036 },
  ],
  motion: { kind: 'rock', seconds: 3.2, degrees: 7 },
};
