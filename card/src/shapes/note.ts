import type { Shape, XY } from './shape';

const head = (cx: number, cy: number) =>
  Array.from({ length: 16 }, (_, i): XY => {
    const [a, b] = [0.13 * Math.cos((i * Math.PI) / 8), 0.09 * Math.sin((i * Math.PI) / 8)];
    return [cx + a * 0.94 - b * 0.34, cy + a * 0.34 + b * 0.94];
  });

export const note: Shape = {
  id: 'note',
  label: 'Music note',
  family: 'media',
  keywords: ['music', 'song', 'playlist'],
  weak: ['play', 'listen'],
  outline: [
    { fill: head(0.2, 0.16), weight: 0.9 },
    { fill: head(0.74, 0.26), weight: 0.9 },
    { line: [[0.32, 0.2], [0.32, 0.8]], width: 0.04 },
    { line: [[0.86, 0.3], [0.86, 0.9]], width: 0.04 },
    { line: [[0.32, 0.79], [0.86, 0.89]], width: 0.1, weight: 1.8 },
  ],
  motion: { kind: 'rock', seconds: 3.4, degrees: 11 },
};
