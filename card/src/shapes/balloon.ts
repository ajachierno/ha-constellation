import type { Shape, XY } from './shape';

const [CX, CY] = [0.5, 0.65];
/** Rounder at the top than at the neck. */
const skin = Array.from({ length: 49 }, (_, i): XY => {
  const angle = (i * Math.PI) / 24 - Math.PI / 2;
  const y = Math.sin(angle);
  return [CX + 0.285 * Math.cos(angle) * (1 + 0.1 * y), CY + 0.32 * y];
});
const string = Array.from({ length: 17 }, (_, i): XY => [0.5 + 0.035 * Math.sin((i * Math.PI) / 6), 0.265 - i * 0.0148]);

export const balloon: Shape = {
  id: 'balloon',
  label: 'Balloon',
  family: 'good news',
  keywords: ['balloon', 'balloons', 'birthday party', 'birthday balloons', 'helium'],
  outline: [
    { line: skin, width: 0.045, weight: 1.2 },
    { line: [[0.5, 0.33], [0.45, 0.27], [0.55, 0.27], [0.5, 0.33]], width: 0.028 },
    { line: string, width: 0.024 },
    // The shine.
    { arc: [0.5, 0.66, 0.19, 110, 165], ry: 0.22, width: 0.032 },
 ],
  motion: [
    { kind: 'bob', seconds: 3.6, y: 0.03 },
    { kind: 'rock', seconds: 4.4, degrees: 6 },
 ],
};
