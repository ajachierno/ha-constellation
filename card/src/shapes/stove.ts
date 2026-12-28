import { rounded } from './draw';
import type { Piece, Shape } from './shape';

const burners = ([[0.29, 0.73], [0.71, 0.73], [0.71, 0.4], [0.29, 0.4]] as const).flatMap(([x, y], i): Piece[] => [
  { arc: [x, y, 0.13, 0, 360], width: 0.035, part: `burner${i + 1}` },
  { arc: [x, y, 0.06, 0, 360], width: 0.028, part: `burner${i + 1}` },
]);
const knobs = [0.26, 0.42, 0.58, 0.74].map((x): Piece => ({ arc: [x, 0.13, 0.03, 0, 360], width: 0.028, weight: 1.3 }));

export const stove: Shape = {
  id: 'stove',
  label: 'Stove',
  family: 'home',
  keywords: ['stove', 'stoves', 'stovetop', 'cooktop', 'burner', 'burners', 'hob'],
  weak: ['kitchen'],
  except: ['back burner'],
  // From above, with the knobs at the front.
  outline: [
    { line: rounded(0.05, 0.04, 0.95, 0.95, 0.07), width: 0.045 },
    { line: [[0.05, 0.22], [0.95, 0.22]], width: 0.028 },
    ...burners,
    ...knobs,
  ],
  motion: { kind: 'signal', parts: ['burner1', 'burner2', 'burner3', 'burner4'], seconds: 3.6, low: 0.35 },
};
