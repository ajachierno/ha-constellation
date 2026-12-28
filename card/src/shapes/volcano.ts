import { mirrored } from './draw';
import type { Shape } from './shape';

export const volcano: Shape = {
  id: 'volcano',
  label: 'Volcano',
  family: 'travel',
  keywords: ['volcano', 'volcanoes', 'volcanic', 'eruption', 'erupted', 'lava', 'lava lamp'],
  outline: [
    ...mirrored([[0.03, 0.05], [0.2, 0.22], [0.31, 0.4], [0.37, 0.58]], { width: 0.046 }),
    { line: [[0.03, 0.05], [0.97, 0.05]], width: 0.04 },
    { arc: [0.5, 0.58, 0.13, 0, 360], ry: 0.035, width: 0.034 },
    // Lava down the side.
    { line: [[0.4, 0.55], [0.38, 0.38], [0.44, 0.33], [0.48, 0.42], [0.53, 0.24], [0.59, 0.28], [0.6, 0.55]], width: 0.032 },
    // What it throws out.
    { line: [[0.5, 0.64], [0.5, 0.94]], width: 0.042, part: 'middle' },
    { arc: [0.34, 0.72, 0.115, 0, 165], width: 0.038, part: 'sides' },
    { arc: [0.66, 0.72, 0.115, 180, 15], width: 0.038, part: 'sides' },
    ...mirrored([[0.2, 0.67], [0.18, 0.6]], { width: 0.036, part: 'sides' }),
    ...mirrored([[0.37, 0.96], [0.36, 0.95]], { width: 0.045, weight: 8, part: 'middle' }),
  ],
  motion: { kind: 'signal', parts: ['middle', 'sides'], seconds: 2, low: 0.25 },
};
