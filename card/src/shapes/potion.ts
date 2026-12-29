import { rounded } from './draw';
import type { Shape } from './shape';

export const potion: Shape = {
  id: 'potion',
  label: 'Potion',
  family: 'good news',
  keywords: ['potion', 'potions', 'magic potion', 'love potion', 'elixir', 'elixirs', 'alchemy', 'alchemist'],
  outline: [
    // A round bottle with a cork.
    { arc: [0.5, 0.36, 0.32, 107, 433], width: 0.048 },
    { line: [[0.405, 0.665], [0.405, 0.76]], width: 0.044 },
    { line: [[0.595, 0.665], [0.595, 0.76]], width: 0.044 },
    { line: rounded(0.35, 0.76, 0.65, 0.82, 0.028), width: 0.032 },
    { line: [[0.42, 0.82], [0.4, 0.95], [0.6, 0.95], [0.58, 0.82]], width: 0.038 },
    // The brew, and its bubbles.
    { line: [[0.19, 0.42], [0.27, 0.46], [0.35, 0.44], [0.43, 0.39], [0.51, 0.38], [0.59, 0.42], [0.67, 0.46], [0.75, 0.45], [0.81, 0.42]], width: 0.034 },
    { arc: [0.4, 0.22, 0.06, 0, 360], width: 0.026, part: 'bubble1' },
    { arc: [0.6, 0.27, 0.045, 0, 360], width: 0.026, part: 'bubble2' },
    { arc: [0.53, 0.52, 0.04, 0, 360], width: 0.026, part: 'bubble3' },
    { arc: [0.42, 0.57, 0.026, 0, 360], width: 0.022, part: 'bubble3' },
  ],
  motion: [
    { kind: 'signal', parts: ['bubble1', 'bubble2', 'bubble3'], seconds: 1.8, low: 0.25 },
    { kind: 'rock', seconds: 2.8, degrees: 8 },
  ],
};
