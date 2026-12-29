import type { Piece, Shape } from './shape';

const COLOURS = 5;

export const prism: Shape = {
  id: 'prism',
  label: 'Prism',
  family: 'data',
  keywords: ['prism', 'prisms', 'refraction', 'light spectrum', 'color spectrum', 'visible spectrum', 'visible light', 'wavelength', 'wavelengths', 'speed of light'],
  outline: [
    { line: [[0.17, 0.2], [0.46, 0.78], [0.75, 0.2], [0.17, 0.2]], width: 0.046 },
    // The beam in, and on through the glass.
    { line: [[0.01, 0.41], [0.31, 0.5]], width: 0.036, weight: 1.3 },
    { line: [[0.33, 0.5], [0.59, 0.51]], width: 0.02 },
    { line: [[0.33, 0.5], [0.63, 0.43]], width: 0.02 },
    // The colours out.
    ...Array.from({ length: COLOURS }, (_, i): Piece => ({
      line: [[0.625 + i * 0.012, 0.525 - i * 0.024], [0.99, 0.6 - i * 0.105]],
      width: 0.028,
      weight: 1.3,
      part: `colour${i + 1}`,
    })),
  ],
  motion: { kind: 'signal', parts: Array.from({ length: COLOURS }, (_, i) => `colour${i + 1}`), seconds: 2.6, low: 0.25 },
};
