import { disc } from './draw';
import type { Shape } from './shape';

export const waterCooler: Shape = {
  id: 'water-cooler',
  label: 'Water cooler',
  family: 'home',
  keywords: ['water cooler', 'water coolers', 'watercooler', 'water dispenser', 'water jug', 'bottled water', 'office gossip'],
  outline: [
    // The bottle, neck down.
    { line: [[0.44, 0.56], [0.44, 0.61], [0.31, 0.67], [0.31, 0.93], [0.35, 0.97], [0.65, 0.97], [0.69, 0.93], [0.69, 0.67], [0.56, 0.61], [0.56, 0.56]], width: 0.042, weight: 1.2 },
    { line: [[0.31, 0.86], [0.38, 0.88], [0.45, 0.86], [0.52, 0.88], [0.6, 0.86], [0.69, 0.88]], width: 0.022 },
    { arc: [0.43, 0.72, 0.026, 0, 360], width: 0.018, part: 'bubbles' },
    { arc: [0.55, 0.77, 0.034, 0, 360], width: 0.018, part: 'bubbles' },
    // The stand.
    { line: [[0.24, 0.03], [0.24, 0.52], [0.28, 0.56], [0.72, 0.56], [0.76, 0.52], [0.76, 0.03], [0.24, 0.03]], width: 0.045, weight: 1.2 },
    // The recess with two taps, and a cup under one.
    { line: [[0.32, 0.22], [0.68, 0.22], [0.68, 0.48], [0.32, 0.48], [0.32, 0.22]], width: 0.026 },
    { line: [[0.42, 0.48], [0.42, 0.42]], width: 0.045 },
    { line: [[0.58, 0.48], [0.58, 0.42]], width: 0.045 },
    { line: [[0.365, 0.32], [0.385, 0.235], [0.455, 0.235], [0.475, 0.32]], width: 0.022 },
    { fill: disc(0.42, 0.37, 0.016), weight: 3, part: 'drop' },
    { line: [[0.32, 0.12], [0.68, 0.12]], width: 0.022 },
  ],
  motion: { kind: 'bob', part: 'bubbles', seconds: 2, y: 0.03 },
};
