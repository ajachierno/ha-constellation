import { rounded } from './draw';
import type { Shape, XY } from './shape';

const surface = Array.from({ length: 25 }, (_, i): XY => [0.24 + (i / 24) * 0.42, 0.62 + 0.03 * Math.sin((i / 24) * Math.PI * 4)]);

export const blender: Shape = {
  id: 'blender',
  label: 'Blender',
  family: 'home',
  keywords: ['blender', 'blenders', 'immersion blender', 'food processor', 'food processors', 'blend until smooth', 'puree'],
  outline: [
    // The jug, its lid and its handle.
    { line: [[0.32, 0.31], [0.2, 0.81], [0.7, 0.81], [0.58, 0.31]], width: 0.045 },
    { line: rounded(0.18, 0.81, 0.72, 0.88, 0.025), width: 0.036 },
    { line: [[0.38, 0.88], [0.38, 0.96], [0.52, 0.96], [0.52, 0.88]], width: 0.036 },
    { line: [[0.69, 0.74], [0.82, 0.74], [0.85, 0.7], [0.82, 0.5], [0.78, 0.46], [0.62, 0.45]], width: 0.042 },
    // The base, with its dial.
    { line: [[0.29, 0.31], [0.61, 0.31], [0.71, 0.04], [0.19, 0.04], [0.29, 0.31]], width: 0.045 },
    { arc: [0.45, 0.16, 0.055, 0, 360], width: 0.032 },
    // What is in it, and the blades.
    { line: surface, width: 0.03, part: 'mix' },
    { arc: [0.36, 0.53, 0.028, 0, 360], width: 0.024, part: 'mix' },
    { line: [[0.37, 0.36], [0.53, 0.45]], width: 0.032 },
    { line: [[0.37, 0.45], [0.53, 0.36]], width: 0.032 },
  ],
  motion: { kind: 'bob', seconds: 0.8, y: 0.018, part: 'mix' },
};
