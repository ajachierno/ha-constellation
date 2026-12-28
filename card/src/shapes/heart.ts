import type { Shape, XY } from './shape';

const curve = Array.from({ length: 61 }, (_, i): XY => {
  const t = (i / 60) * Math.PI * 2;
  const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
  return [0.5 + (16 * Math.sin(t) ** 3) / 34, 0.56 + y / 34];
});

export const heart: Shape = {
  id: 'heart',
  label: 'Heart',
  family: 'good news',
  keywords: ['health', 'heart'],
  except: ['by heart', 'at heart', 'heart of', 'good health'],
  outline: [
    { line: curve, width: 0.06 },
    { fill: curve, weight: 0.06 },
  ],
  motion: { kind: 'pulse', seconds: 1.3, amount: 0.07 },
};
