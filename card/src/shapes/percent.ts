import type { Shape } from './shape';

export const percent: Shape = {
  id: 'percent',
  label: 'Percent sign',
  family: 'data',
  keywords: ['percentage', 'percentages', 'percent sign', 'interest rate', 'interest rates'],
  // Said of every light and battery, so it only counts beside another word.
  weak: ['percent'],
  outline: [
    { line: [[0.2, 0.07], [0.8, 0.93]], width: 0.08 },
    { arc: [0.24, 0.74, 0.17, 0, 360], width: 0.075, part: 'top' },
    { arc: [0.76, 0.26, 0.17, 0, 360], width: 0.075, part: 'bottom' },
  ],
  motion: { kind: 'signal', parts: ['top', 'bottom'], seconds: 2.6, low: 0.4 },
};
