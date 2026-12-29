import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const MIDDLE: XY = [0.5, 0.5];
const ring = (cx: number, cy: number, radius: number, from = 0, to = 360): XY[] =>
  Array.from({ length: 13 }, (_, i) => around([cx, cy], radius, from + ((to - from) * i) / 12));

/** The twelve signs in outline, Aries first, each about its own middle in a square from -1 to 1. */
const SIGNS: readonly (readonly (readonly XY[])[])[] = [
  [[...ring(-0.5, 0.5, 0.5, 200, 0), [0, -1], ...ring(0.5, 0.5, 0.5, 180, -20)]],
  [ring(0, -0.4, 0.6), ring(0, 1, 0.8, 190, 350)],
  [[[-0.8, 0.9], [0.8, 0.9]], [[-0.8, -0.9], [0.8, -0.9]], [[-0.35, 0.9], [-0.35, -0.9]], [[0.35, 0.9], [0.35, -0.9]]],
  [[...ring(-0.5, 0.35, 0.3), [-0.1, 0.85], [0.9, 0.6]], [...ring(0.5, -0.35, 0.3, 180, 540), [0.1, -0.85], [-0.9, -0.6]]],
  [[...ring(-0.5, -0.3, 0.35, 60, 420), [-0.5, 0.5], [0, 0.95], [0.5, 0.5], [0.3, -0.6], [0.8, -0.9]]],
  [[[-0.9, 0.8], [-0.9, -0.7]], [[-0.9, 0.6], [-0.3, 0.8], [-0.3, -0.7]], [[-0.3, 0.6], [0.3, 0.8], [0.3, -0.5], [0.8, -1]], [[0.3, 0.4], [0.8, 0.4], [0.8, -0.2], [0, -0.9]]],
  [[[-0.9, -0.8], [0.9, -0.8]], [[-0.9, -0.25], [-0.35, -0.25], ...ring(0, 0.3, 0.55, 230, -50), [0.35, -0.25], [0.9, -0.25]]],
  [[[-0.9, 0.8], [-0.9, -0.7]], [[-0.9, 0.6], [-0.3, 0.8], [-0.3, -0.7]], [[-0.3, 0.6], [0.3, 0.8], [0.3, -0.7], [0.9, -0.7]], [[0.65, -0.35], [1, -0.7], [0.65, -1]]],
  [[[-0.9, -0.9], [0.9, 0.9]], [[0.1, 0.9], [0.9, 0.9], [0.9, 0.1]], [[-0.7, 0.1], [0, -0.7]]],
  [[[-0.9, 0.8], [-0.4, 0.3], [-0.4, -0.7]], [[-0.4, 0.4], [0.1, 0.8], [0.2, -0.2], ...ring(0.55, -0.35, 0.35, 160, -200)]],
  [[[-1, 0.25], [-0.5, 0.75], [0, 0.25], [0.5, 0.75], [1, 0.25]], [[-1, -0.65], [-0.5, -0.15], [0, -0.65], [0.5, -0.15], [1, -0.65]]],
  [ring(-1.1, 0, 0.9, 65, -65), ring(1.1, 0, 0.9, 115, 245), [[-0.7, 0], [0.7, 0]]],
];

const SIZE = 0.05;
const signs = SIGNS.flatMap((strokes, i): Piece[] => {
  const [cx, cy] = around(MIDDLE, 0.375, 90 - i * 30);
  return strokes.map((line) => ({
    line: line.map(([x, y]): XY => [cx + x * SIZE, cy + y * SIZE]),
    width: 0.016,
    weight: 1.6,
    part: `sign${i + 1}`,
  }));
});

export const zodiac: Shape = {
  id: 'zodiac',
  label: 'Zodiac',
  family: 'data',
  keywords: ['zodiac', 'zodiac sign', 'horoscope', 'horoscopes', 'astrology', 'star sign', 'star signs', 'capricorn', 'aquarius', 'pisces', 'sagittarius', 'taurus'],
  weak: ['gemini', 'scorpio', 'virgo', 'libra', 'aries', 'leo'],
  outline: [
    { arc: [...MIDDLE, 0.475, 0, 360], width: 0.03 },
    { arc: [...MIDDLE, 0.275, 0, 360], width: 0.026 },
    ...signs,
    // A star in the middle.
    { line: Array.from({ length: 17 }, (_, i) => around(MIDDLE, i % 2 ? 0.075 : i % 4 ? 0.13 : 0.21, 90 + i * 22.5)), width: 0.03 },
  ],
  motion: { kind: 'signal', parts: SIGNS.map((_, i) => `sign${i + 1}`), seconds: 5, low: 0.4 },
};
