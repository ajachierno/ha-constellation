import type { Piece, Shape } from './shape';

const hole = (x: number, y: number, r: number): Piece => ({ arc: [x, y, r, 0, 360], ry: r * 0.8, width: 0.022 });

export const sponge: Shape = {
  id: 'sponge',
  label: 'Sponge',
  family: 'home',
  keywords: ['sponge', 'sponges', 'dish sponge', 'kitchen sponge', 'scrubbing pad', 'scouring pad', 'scrub the pan'],
  except: ['sponge cake', 'sponge cakes'],
  outline: [
    // The front, the top and the end.
    { line: [[0.05, 0.12], [0.72, 0.12], [0.72, 0.46], [0.05, 0.46], [0.05, 0.12]], width: 0.042 },
    { line: [[0.05, 0.46], [0.25, 0.65], [0.95, 0.65], [0.72, 0.46]], width: 0.042 },
    { line: [[0.95, 0.65], [0.95, 0.31], [0.72, 0.12]], width: 0.042 },
    // The rough side underneath.
    { line: [[0.05, 0.21], [0.72, 0.21], [0.95, 0.4]], width: 0.03 },
    hole(0.17, 0.36, 0.045),
    hole(0.34, 0.3, 0.03),
    hole(0.46, 0.38, 0.04),
    hole(0.61, 0.31, 0.035),
    hole(0.34, 0.56, 0.04),
    hole(0.55, 0.56, 0.03),
    hole(0.73, 0.57, 0.035),
    { arc: [0.36, 0.79, 0.055, 0, 360], width: 0.026, part: 'bubble1' },
    { arc: [0.58, 0.8, 0.08, 0, 360], width: 0.028, part: 'bubble2' },
    { arc: [0.79, 0.76, 0.045, 0, 360], width: 0.026, part: 'bubble3' },
  ],
  motion: { kind: 'fall', parts: ['bubble1', 'bubble3', 'bubble2'], seconds: 3.2, distance: -0.09 },
};
