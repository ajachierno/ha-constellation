import { disc, mirrored } from './draw';
import type { Shape } from './shape';

/** The magician's kind, upside down with a rabbit in it. The one to wear is `hat`. */
export const topHat: Shape = {
  id: 'top-hat',
  label: 'Rabbit in a hat',
  family: 'good news',
  keywords: ['rabbit out of a hat', 'rabbit out of the hat', 'magician hat', 'magic hat', 'magic show', 'magic shows', 'magic act', 'conjurer', 'ta-da'],
  outline: [
    // The hat.
    { arc: [0.5, 0.44, 0.4, 118, 422], ry: 0.085, width: 0.044 },
    { line: [[0.24, 0.37], [0.29, 0.06]], width: 0.044 },
    { line: [[0.76, 0.37], [0.71, 0.06]], width: 0.044 },
    { arc: [0.5, 0.075, 0.21, 180, 360], ry: 0.04, width: 0.044 },
    { arc: [0.5, 0.28, 0.24, 180, 360], ry: 0.045, width: 0.03 },
    // The rabbit.
    { arc: [0.5, 0.55, 0.155, -28, 60], width: 0.036, part: 'rabbit' },
    { arc: [0.5, 0.55, 0.155, 120, 208], width: 0.036, part: 'rabbit' },
    ...mirrored([[0.425, 0.685], [0.36, 0.8], [0.345, 0.9], [0.385, 0.95], [0.435, 0.91], [0.47, 0.8], [0.485, 0.7], [0.5, 0.7]], { width: 0.036, part: 'rabbit' }),
    { fill: disc(0.44, 0.575, 0.024), weight: 2, part: 'rabbit' },
    { fill: disc(0.56, 0.575, 0.024), weight: 2, part: 'rabbit' },
    { fill: [[0.47, 0.52], [0.53, 0.52], [0.5, 0.485]], weight: 2.4, part: 'rabbit' },
  ],
  motion: { kind: 'bob', part: 'rabbit', seconds: 2, y: 0.035 },
};
