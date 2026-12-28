import type { Shape, XY } from './shape';

const PUFFS = 8;
/** A cloud: round puffs all the way about an oval. */
const cloud = Array.from({ length: PUFFS * 10 + 1 }, (_, i): XY => {
  const t = (i / (PUFFS * 10)) * Math.PI * 2;
  const out = 1 + 0.2 * Math.abs(Math.sin((t * PUFFS) / 2)) ** 0.8;
  return [0.53 + 0.36 * out * Math.cos(t), 0.63 + 0.27 * out * Math.sin(t)];
});

export const thoughtBubble: Shape = {
  id: 'thought-bubble',
  label: 'Thought bubble',
  family: 'data',
  keywords: ['thinking', 'let me think', 'thought about', 'thinking about', 'wondering', 'imagine', 'dream', 'dreams'],
  weak: ['idea', 'ideas'],
  outline: [
    { line: cloud, width: 0.05, part: 'cloud' },
    { arc: [0.24, 0.22, 0.075, 0, 360], width: 0.04, weight: 1.4, part: 'puff2' },
    { arc: [0.1, 0.07, 0.04, 0, 360], width: 0.032, weight: 1.6, part: 'puff1' },
  ],
  motion: { kind: 'signal', parts: ['puff1', 'puff2', 'cloud'], seconds: 3.2, low: 0.35 },
};
