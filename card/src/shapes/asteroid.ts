import type { Piece, Shape, XY } from './shape';

const closed = (points: readonly XY[], width: number, part?: string): Piece => ({
  line: [...points, points[0]!],
  width,
  ...(part ? { part } : {}),
});

export const asteroid: Shape = {
  id: 'asteroid',
  label: 'Asteroid',
  family: 'data',
  keywords: ['asteroids', 'asteroid', 'asteroid belt', 'near earth object', 'near earth objects', 'space rock', 'space rocks', 'dwarf planet', 'dwarf planets', 'asteroid impact'],
  outline: [
    closed(
      [[0.1, 0.5], [0.14, 0.33], [0.27, 0.27], [0.36, 0.15], [0.55, 0.12], [0.68, 0.2], [0.8, 0.24], [0.87, 0.4], [0.82, 0.53], [0.85, 0.65], [0.72, 0.76], [0.57, 0.74], [0.43, 0.82], [0.26, 0.76], [0.2, 0.63]],
      0.048,
    ),
    { arc: [0.36, 0.58, 0.1, 0, 360], ry: 0.085, width: 0.032 },
    { arc: [0.62, 0.37, 0.12, 0, 360], ry: 0.095, width: 0.032 },
    { arc: [0.65, 0.62, 0.05, 0, 360], ry: 0.042, width: 0.026 },
    { arc: [0.34, 0.35, 0.045, 0, 360], ry: 0.038, width: 0.026 },
    // Two smaller ones beside it.
    closed([[0.84, 0.87], [0.9, 0.82], [0.97, 0.86], [0.95, 0.95], [0.87, 0.96]], 0.028, 'small'),
    closed([[0.05, 0.13], [0.11, 0.07], [0.18, 0.11], [0.16, 0.18], [0.08, 0.2]], 0.028, 'small'),
  ],
  motion: [
    { kind: 'rock', seconds: 6, degrees: 12 },
    { kind: 'bob', seconds: 3.4, y: 0.02, part: 'small' },
  ],
};
