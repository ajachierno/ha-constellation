import type { Shape, XY } from './shape';

/** The white, spread unevenly in the pan. */
const white = Array.from({ length: 73 }, (_, i): XY => {
  const angle = (i / 72) * Math.PI * 2;
  const radius = 0.4 + 0.035 * Math.sin(angle * 3 + 0.6) + 0.025 * Math.sin(angle * 5 + 2);
  return [0.5 + radius * 1.06 * Math.cos(angle), 0.5 + radius * 0.92 * Math.sin(angle)];
});

export const egg: Shape = {
  id: 'egg',
  label: 'Fried egg',
  family: 'home',
  keywords: ['egg', 'eggs', 'omelette', 'omelet', 'breakfast', 'brunch'],
  except: ['egg timer'],
  outline: [
    { line: white, width: 0.045 },
    { arc: [0.47, 0.52, 0.18, 0, 360], width: 0.042, weight: 1.3, part: 'yolk' },
    { arc: [0.47, 0.52, 0.1, 100, 170], width: 0.028, part: 'yolk' },
 ],
  motion: { kind: 'pulse', part: 'yolk', centre: [0.47, 0.52], seconds: 2.4, amount: 0.09 },
};
