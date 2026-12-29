import type { Shape, XY } from './shape';

/** The white of the egg, with an uneven edge. */
const white = Array.from({ length: 41 }, (_, i): XY => {
  const angle = (i / 40) * Math.PI * 2;
  const out = 0.165 + 0.022 * Math.sin(3 * angle + 0.6) + 0.012 * Math.sin(5 * angle);
  return [0.37 + out * Math.cos(angle), 0.63 + out * Math.sin(angle)];
});

export const fryingPan: Shape = {
  id: 'frying-pan',
  label: 'Frying pan',
  family: 'home',
  keywords: ['frying pan', 'frying pans', 'skillet', 'skillets', 'cast iron pan', 'fried egg', 'fried eggs', 'pan fry', 'nonstick pan'],
  outline: [
    { arc: [0.37, 0.63, 0.33, 0, 360], width: 0.045 },
    { arc: [0.37, 0.63, 0.265, 0, 360], width: 0.022 },
    { line: [[0.575, 0.37], [0.87, 0.075], [0.91, 0.06], [0.94, 0.09], [0.925, 0.13], [0.63, 0.425]], width: 0.042 },
    { line: white, width: 0.03, part: 'egg' },
    { arc: [0.36, 0.64, 0.065, 0, 360], width: 0.034, part: 'egg' },
  ],
  motion: { kind: 'bob', seconds: 1.6, x: 0.02, part: 'egg' },
};
