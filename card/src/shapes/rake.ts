import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const NECK: XY = [0.5, 0.5];
/** Springy tines spread like a fan, each with a hooked end. */
const tines = [-3, -2, -1, 0, 1, 2, 3].map((i): Piece => {
  const [x, y] = around(NECK, 0.44, 270 + i * 18);
  return { line: [NECK, [x, y], [x + i * 0.006, y - 0.055]], width: 0.03 };
});

export const rake: Shape = {
  id: 'rake',
  label: 'Rake',
  family: 'tools',
  keywords: ['rake', 'rakes', 'raked', 'raking', 'raking leaves', 'rake up the leaves', 'leaf rake', 'garden rake'],
  except: ['rake in', 'rakes in', 'raked in', 'raking in', 'rake it in', 'raking it in', 'rake over the coals'],
  outline: [
    ...tines,
    { arc: [...NECK, 0.26, 216, 324], width: 0.032 },
    { line: [[0.5, 0.56], [0.5, 0.98]], width: 0.05 },
    { line: [[0.45, 0.48], [0.47, 0.58], [0.53, 0.58], [0.55, 0.48]], width: 0.034 },
  ],
  motion: [
    { kind: 'rock', seconds: 2.8, degrees: 9 },
    { kind: 'bob', seconds: 2.8, y: 0.02 },
  ],
};
