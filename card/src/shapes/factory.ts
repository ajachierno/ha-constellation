import { disc } from './draw';
import type { Piece, Shape } from './shape';

export const factory: Shape = {
  id: 'factory',
  label: 'Factory',
  family: 'travel',
  keywords: ['factory', 'factories', 'manufacturing', 'manufacturer', 'power plant', 'industrial', 'warehouse'],
  except: ['factory reset', 'factory settings', 'factory default', 'factory defaults'],
  outline: [
    // The chimney, then the saw-toothed roof.
    { line: [[0.05, 0.05], [0.09, 0.74], [0.23, 0.74], [0.26, 0.36]], width: 0.042 },
    { line: [[0.08, 0.63], [0.24, 0.63]], width: 0.026 },
    { line: [[0.26, 0.36], [0.49, 0.56], [0.49, 0.36], [0.72, 0.56], [0.72, 0.36], [0.95, 0.56], [0.95, 0.05]], width: 0.042 },
    { line: [[0.02, 0.05], [0.98, 0.05]], width: 0.045 },
    ...[0.34, 0.54, 0.74].map((x): Piece => ({ line: [[x, 0.16], [x, 0.27], [x + 0.11, 0.27], [x + 0.11, 0.16], [x, 0.16]], width: 0.026 })),
    { fill: disc(0.2, 0.83, 0.04), weight: 1.5, part: 'puff1' },
    { fill: disc(0.31, 0.89, 0.055), weight: 1.2, part: 'puff2' },
    { fill: disc(0.46, 0.92, 0.068), part: 'puff3' },
  ],
  motion: { kind: 'signal', parts: ['puff1', 'puff2', 'puff3'], seconds: 2.6, low: 0.15 },
};
