import { around } from './draw';
import type { Piece, Shape } from './shape';

export const uvIndex: Shape = {
  id: 'uv-index',
  label: 'Ultraviolet index',
  family: 'weather',
  keywords: ['uv', 'uv level', 'uv levels', 'uv rays', 'uv exposure', 'uv radiation', 'high uv', 'ultraviolet', 'sunburn'],
  except: ['uv light', 'uv lamp', 'uv filter', 'uv printer'],
  outline: [
    { arc: [0.5, 0.5, 0.29, 0, 360], width: 0.045 },
    ...Array.from({ length: 12 }, (_, i): Piece => ({
      line: [around([0.5, 0.5], 0.36, i * 30), around([0.5, 0.5], 0.47, i * 30)],
      width: 0.04,
      part: 'rays',
    })),
    // U
    { line: [[0.32, 0.61], [0.32, 0.46]], width: 0.045, weight: 1.3 },
    { arc: [0.395, 0.46, 0.075, 180, 360], width: 0.045, weight: 1.3 },
    { line: [[0.47, 0.46], [0.47, 0.61]], width: 0.045, weight: 1.3 },
    // V
    { line: [[0.54, 0.61], [0.615, 0.39], [0.69, 0.61]], width: 0.045, weight: 1.3 },
  ],
  motion: { kind: 'pulse', part: 'rays', seconds: 2.4, amount: 0.06 },
};
