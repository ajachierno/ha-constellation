import { mirrored } from './draw';
import type { Piece, Shape, XY } from './shape';

const [X, Y] = [0.5, 0.68];
const face = (up: number): XY[] => [[X - 0.21, Y + up], [X, Y + up - 0.09], [X + 0.21, Y + up], [X, Y + up + 0.09], [X - 0.21, Y + up]];
const post = (x: number, y: number): Piece => ({ line: [[x, y - 0.11], [x, y + 0.13]], width: 0.03, part: 'cube' });

/** A see-through box of light that floats above the thing that casts it. */
export const hologram: Shape = {
  id: 'hologram',
  label: 'Hologram',
  family: 'media',
  keywords: ['hologram', 'holograms', 'holographic', 'augmented reality', 'mixed reality', 'three dimensional', 'virtual object', 'virtual objects'],
  outline: [
    { line: face(0.13), width: 0.034, part: 'cube' },
    { line: face(-0.11), width: 0.034, part: 'cube' },
    post(X - 0.21, Y),
    post(X, Y - 0.09),
    post(X + 0.21, Y),
    // The light, spreading from the lens.
    ...mirrored([[0.36, 0.17], [0.07, 0.72]], { width: 0.022, part: 'light' }),
    ...mirrored([[0.45, 0.17], [0.4, 0.4]], { width: 0.018, part: 'light' }),
    // The base.
    { arc: [0.5, 0.17, 0.2, 0, 360], ry: 0.05, width: 0.034 },
    { arc: [0.5, 0.14, 0.36, 160, 380], ry: 0.1, width: 0.044 },
    { arc: [0.5, 0.14, 0.36, 20, 55], ry: 0.1, width: 0.034 },
    { arc: [0.5, 0.14, 0.36, 125, 160], ry: 0.1, width: 0.034 },
  ],
  motion: [
    { kind: 'bob', seconds: 3.2, y: 0.025, part: 'cube' },
    { kind: 'flash', seconds: 2.6, low: 0.7 },
  ],
};
