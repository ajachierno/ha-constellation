import { rounded } from './draw';
import type { Shape } from './shape';

export const karateBelt: Shape = {
  id: 'karate-belt',
  label: 'Karate belt',
  family: 'good news',
  keywords: ['karate', 'karate belt', 'karate class', 'black belt', 'black belts', 'martial arts', 'judo', 'taekwondo', 'jiu jitsu', 'dojo'],
  outline: [
    // The jacket, folded square, with its lapels crossed.
    { line: [[0.1, 0.07], [0.1, 0.84], [0.32, 0.95], [0.68, 0.95], [0.9, 0.84], [0.9, 0.07], [0.1, 0.07]], width: 0.04 },
    { line: [[0.32, 0.95], [0.6, 0.55]], width: 0.034 },
    { line: [[0.68, 0.95], [0.52, 0.72]], width: 0.034 },
    // The belt round it.
    { line: [[0.1, 0.54], [0.42, 0.54]], width: 0.034 },
    { line: [[0.1, 0.42], [0.42, 0.42]], width: 0.034 },
    { line: [[0.58, 0.54], [0.9, 0.54]], width: 0.034 },
    { line: [[0.58, 0.42], [0.9, 0.42]], width: 0.034 },
    // The knot and the two ends.
    { line: rounded(0.41, 0.39, 0.59, 0.57, 0.04), width: 0.04 },
    { fill: rounded(0.44, 0.42, 0.56, 0.54, 0.03) },
    { line: [[0.43, 0.39], [0.24, 0.2], [0.33, 0.13], [0.49, 0.38]], width: 0.036 },
    { line: [[0.57, 0.39], [0.76, 0.2], [0.67, 0.13], [0.51, 0.38]], width: 0.036 },
  ],
  motion: { kind: 'sway', seconds: 5, degrees: 24 },
};
