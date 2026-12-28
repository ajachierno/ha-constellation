import { cloudOutline } from './draw';
import type { Piece, Shape } from './shape';

const stones = ([[0.24, 0.3], [0.5, 0.32], [0.76, 0.3], [0.37, 0.12], [0.63, 0.12]] as const).map(([x, y], i): Piece => ({
  arc: [x, y, 0.055, 0, 360],
  width: 0.036,
  weight: 1.3,
  part: `stone${i + 1}`,
}));

export const hail: Shape = {
  id: 'hail',
  label: 'Hail',
  family: 'weather',
  keywords: ['hail', 'hailing', 'hailstorm', 'hailstones', 'sleet', 'freezing rain', 'wintry mix'],
  outline: [...cloudOutline(0.07), ...stones],
  motion: { kind: 'fall', parts: ['stone1', 'stone5', 'stone2', 'stone4', 'stone3'], seconds: 1.8, distance: 0.09 },
};
