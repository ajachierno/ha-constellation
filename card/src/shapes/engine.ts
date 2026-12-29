import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const PULLEY: XY = [0.48, 0.43];
const blades = [0, 60, 120].map((turn): Piece => ({
  line: [around(PULLEY, 0.11, turn), around(PULLEY, 0.11, turn + 180)],
  width: 0.02,
  part: 'pulley',
}));

export const engine: Shape = {
  id: 'engine',
  label: 'Engine',
  family: 'travel',
  keywords: ['check engine light', 'car engine', 'engine light', 'engine trouble', 'engine is running', 'engine block', 'horsepower', 'spark plug', 'spark plugs'],
  weak: ['engine', 'engines'],
  except: ['search engine', 'search engines'],
  outline: [
    // The block, seen from the side as on a dashboard.
    {
      line: [
        [0.24, 0.68], [0.64, 0.68], [0.73, 0.58], [0.81, 0.58], [0.81, 0.66], [0.95, 0.66], [0.95, 0.24],
        [0.81, 0.24], [0.81, 0.32], [0.74, 0.32], [0.63, 0.18], [0.35, 0.18], [0.24, 0.29], [0.24, 0.68],
      ],
      width: 0.05,
    },
    { line: [[0.32, 0.84], [0.62, 0.84]], width: 0.055 },
    { line: [[0.47, 0.83], [0.47, 0.7]], width: 0.05 },
    { line: [[0.06, 0.63], [0.06, 0.31]], width: 0.055 },
    { line: [[0.07, 0.47], [0.22, 0.47]], width: 0.05 },
    { arc: [...PULLEY, 0.14, 0, 360], width: 0.03 },
    ...blades,
  ],
  motion: [
    { kind: 'hands', pivot: PULLEY, turns: { pulley: 2 } },
    { kind: 'rock', seconds: 1.6, degrees: 1.5 },
  ],
};
