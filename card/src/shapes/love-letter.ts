import type { Shape, XY } from './shape';

const heart = (cx: number, cy: number, size: number): XY[] =>
  Array.from({ length: 33 }, (_, i): XY => {
    const t = (i / 32) * Math.PI * 2;
    const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    return [cx + (size * 16 * Math.sin(t) ** 3) / 16, cy + (size * y) / 16];
  });

export const loveLetter: Shape = {
  id: 'love-letter',
  label: 'Love letter',
  family: 'mail',
  keywords: ['love letter', 'love letters', 'love note', 'love notes', 'love poem', 'love poems', 'secret admirer', 'sealed with a kiss'],
  outline: [
    { line: [[0.04, 0.66], [0.04, 0.06], [0.96, 0.06], [0.96, 0.66], [0.04, 0.66]], width: 0.042 },
    // The flap, down to the seal.
    { line: [[0.04, 0.66], [0.375, 0.41]], width: 0.034 },
    { line: [[0.96, 0.66], [0.625, 0.41]], width: 0.034 },
    { line: heart(0.5, 0.36, 0.14), width: 0.036, weight: 1.2 },
    { fill: heart(0.5, 0.36, 0.14), weight: 0.6 },
    // Hearts that rise from it.
    { line: heart(0.3, 0.82, 0.075), width: 0.03, part: 'small' },
    { line: heart(0.62, 0.86, 0.1), width: 0.032, part: 'large' },
  ],
  motion: [
    { kind: 'bob', part: 'small', seconds: 2.6, y: 0.025 },
    { kind: 'bob', part: 'large', seconds: 3.4, y: 0.025 },
  ],
};
