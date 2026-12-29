import type { Piece, Shape, XY } from './shape';

/** The top of the water at height `y`. */
const wave = (y: number, from: number): Piece => ({
  line: Array.from({ length: 37 }, (_, i): XY => [0.03 + (i / 36) * 0.94, y + 0.028 * Math.sin(from + (i / 36) * Math.PI * 7)]),
  width: 0.042,
  part: 'water',
});

/** A house standing in water up to its windows. */
export const flood: Shape = {
  id: 'flood',
  label: 'Flood',
  family: 'warning',
  keywords: ['flood', 'floods', 'flooding', 'flooded', 'flood warning', 'flood watch', 'flash flood', 'flash flooding', 'flood insurance', 'rising water', 'storm surge'],
  except: ['flood light', 'flood lights'],
  outline: [
    { line: [[0.08, 0.58], [0.5, 0.95], [0.92, 0.58]], width: 0.05 },
    { line: [[0.19, 0.66], [0.19, 0.38]], width: 0.045 },
    { line: [[0.81, 0.66], [0.81, 0.38]], width: 0.045 },
    // A window, and the top of the door.
    { line: [[0.29, 0.45], [0.29, 0.61], [0.45, 0.61], [0.45, 0.45], [0.29, 0.45]], width: 0.03 },
    { line: [[0.56, 0.38], [0.56, 0.61], [0.7, 0.61], [0.7, 0.38]], width: 0.03 },
    wave(0.32, 0),
    wave(0.2, Math.PI),
    wave(0.08, 0),
  ],
  motion: { kind: 'bob', part: 'water', seconds: 3, y: 0.03 },
};
