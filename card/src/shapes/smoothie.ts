import { mirrored, rounded } from './draw';
import type { Shape, XY } from './shape';

/** A swirl of fruit across the cup. */
const swirl = (y: number, half: number): XY[] =>
  Array.from({ length: 25 }, (_, i): XY => [0.5 - half + (i / 24) * 2 * half, y + 0.03 * Math.sin((i / 24) * Math.PI * 4)]);

export const smoothie: Shape = {
  id: 'smoothie',
  label: 'Smoothie',
  family: 'home',
  keywords: ['smoothies', 'smoothie', 'fruit smoothie', 'fruit smoothies', 'green smoothie', 'berry smoothie', 'smoothie bowl', 'milkshake', 'milkshakes', 'protein shake', 'protein shakes'],
  outline: [
    ...mirrored([[0.74, 0.55], [0.66, 0.08], [0.63, 0.04], [0.5, 0.04]], { width: 0.045 }),
    { line: rounded(0.2, 0.55, 0.8, 0.63, 0.03), width: 0.036 },
    // The domed lid, with a straw through the hole in it.
    { arc: [0.5, 0.63, 0.25, 0, 180], ry: 0.2, width: 0.042 },
    { line: [[0.5, 0.7], [0.6, 0.97]], width: 0.05 },
    { line: swirl(0.42, 0.21), width: 0.03 },
    { line: swirl(0.29, 0.19), width: 0.03 },
    { line: swirl(0.16, 0.165), width: 0.03 },
  ],
  motion: { kind: 'rock', seconds: 3, degrees: 10 },
};
