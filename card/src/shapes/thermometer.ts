import { disc } from './draw';
import type { Piece, Shape } from './shape';

const marks = [0.46, 0.56, 0.66, 0.76, 0.86].map((y, i): Piece => ({
  line: [[0.68, y], [i % 2 ? 0.76 : 0.82, y]],
  width: 0.022,
}));
/** The column, from the bulb up. */
const [FOOT, TOP] = [0.3, 0.68];

export const thermometer: Shape = {
  id: 'thermometer',
  label: 'Thermometer',
  family: 'weather',
  keywords: ['temperature', 'degrees', 'thermostat'],
  weak: ['heat', 'cooling', 'warm'],
  outline: [
    { arc: [0.48, 0.2, 0.18, 124, 416], width: 0.035 },
    { arc: [0.48, 0.88, 0.1, 0, 180], width: 0.035 },
    { line: [[0.38, 0.88], [0.38, 0.35]], width: 0.035 },
    { line: [[0.58, 0.88], [0.58, 0.35]], width: 0.035 },
    { fill: disc(0.48, 0.2, 0.11) },
    ...marks,
    { fill: [[0.45, FOOT], [0.45, TOP], [0.51, TOP], [0.51, FOOT]], weight: 1.5, part: 'level' },
  ],
  // Up and down without end, so that it stands for no reading.
  motion: { kind: 'acts', seconds: 4.4, acts: { level: { high: [[0.2, 0.3], [2, 1], [2.6, 1], [4.2, 0.3]], pivot: [0.48, FOOT] } } },
};
