import type { Shape } from './shape';

export const bulb: Shape = {
  id: 'bulb',
  label: 'Light bulb',
  family: 'home',
  keywords: [
    ...['lights', 'light bulb', 'lamp', 'lamps'],
    // Longer than the words for a gift, so these are the lights and not the day.
    ...['christmas lights', 'holiday lights'],
    // What is said of one after a command.
    ...['light is on', 'light is off', 'light is now on', 'light is now off'],
  ],
  weak: ['bright', 'dim'],
  outline: [
    { arc: [0.5, 0.63, 0.33, -55, 235], width: 0.045, weight: 1.2 },
    { line: [[0.311, 0.36], [0.38, 0.27]], width: 0.04 },
    { line: [[0.689, 0.36], [0.62, 0.27]], width: 0.04 },
    { line: [[0.37, 0.24], [0.63, 0.24]], width: 0.035 },
    { line: [[0.37, 0.165], [0.63, 0.165]], width: 0.035 },
    { line: [[0.42, 0.09], [0.58, 0.09]], width: 0.035 },
    // The filament.
    { line: [[0.44, 0.27], [0.4, 0.58], [0.46, 0.52], [0.5, 0.6], [0.54, 0.52], [0.6, 0.58], [0.56, 0.27]], width: 0.018 },
  ],
  motion: [
    { kind: 'pulse', seconds: 2.8, amount: 0.04 },
    { kind: 'flash', seconds: 2.8, low: 0.45 },
  ],
};
