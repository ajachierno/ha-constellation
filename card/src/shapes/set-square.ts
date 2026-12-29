import type { Piece, Shape } from './shape';

/** The marks along the foot, every second one longer. */
const ticks = Array.from({ length: 9 }, (_, i): Piece => {
  const x = 0.18 + i * 0.08;
  return { line: [[x, 0.08], [x, i % 2 ? 0.13 : 0.165]], width: 0.022 };
});

export const setSquare: Shape = {
  id: 'set-square',
  label: 'Set square',
  family: 'tools',
  keywords: ['set square', 'set squares', 'triangle', 'triangles', 'hypotenuse', 'pythagoras', 'pythagorean theorem', 'technical drawing'],
  except: ['love triangle', 'bermuda triangle'],
  outline: [
    { line: [[0.08, 0.08], [0.95, 0.08], [0.08, 0.95], [0.08, 0.08]], width: 0.045, weight: 1.2 },
    // The opening in the middle.
    { line: [[0.23, 0.25], [0.56, 0.25], [0.23, 0.58], [0.23, 0.25]], width: 0.034 },
    ...ticks,
  ],
  motion: { kind: 'rock', seconds: 3.2, degrees: 9 },
};
