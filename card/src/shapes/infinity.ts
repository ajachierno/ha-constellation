import type { Shape, XY } from './shape';

const loop = Array.from({ length: 73 }, (_, i): XY => {
  const t = (i / 72) * Math.PI * 2 + Math.PI / 2;
  const out = 1 + Math.sin(t) ** 2;
  return [0.5 + (0.45 * Math.cos(t)) / out, 0.5 + (0.62 * Math.sin(t) * Math.cos(t)) / out];
});

export const infinity: Shape = {
  id: 'infinity',
  label: 'Infinity',
  family: 'data',
  keywords: ['infinity', 'infinite', 'infinitely', 'endless', 'unlimited'],
  weak: ['forever'],
  outline: [{ line: loop, width: 0.085 }],
  motion: { kind: 'pulse', seconds: 2.8, amount: 0.05 },
};
