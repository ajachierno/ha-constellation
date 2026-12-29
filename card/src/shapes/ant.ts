import { disc } from './draw';
import type { Shape } from './shape';

export const ant: Shape = {
  id: 'ant',
  label: 'Ant',
  family: 'home',
  keywords: ['ant', 'ants', 'anthill', 'ant hill', 'ant trap', 'ant traps', 'ant bait', 'termite', 'termites'],
  except: ['ant man'],
  outline: [
    // Tail end, middle and head.
    { arc: [0.2, 0.53, 0.175, 0, 360], ry: 0.135, width: 0.042 },
    { arc: [0.5, 0.52, 0.115, 0, 360], ry: 0.075, width: 0.04 },
    { arc: [0.75, 0.6, 0.115, 0, 360], ry: 0.1, width: 0.042 },
    { fill: disc(0.79, 0.63, 0.026), weight: 2.4 },
    // The jaws and the elbowed feelers.
    { line: [[0.85, 0.55], [0.93, 0.51], [0.88, 0.46]], width: 0.026 },
    { line: [[0.78, 0.7], [0.84, 0.86], [0.98, 0.8]], width: 0.024, part: 'feelers' },
    { line: [[0.72, 0.7], [0.72, 0.89], [0.86, 0.94]], width: 0.024, part: 'feelers' },
    // Three of its legs, then the three behind.
    { line: [[0.42, 0.47], [0.31, 0.33], [0.2, 0.12], [0.13, 0.12]], width: 0.03 },
    { line: [[0.5, 0.45], [0.48, 0.28], [0.43, 0.12], [0.36, 0.12]], width: 0.03 },
    { line: [[0.58, 0.47], [0.69, 0.32], [0.78, 0.12], [0.86, 0.12]], width: 0.03 },
    { line: [[0.54, 0.45], [0.59, 0.3], [0.6, 0.12], [0.67, 0.12]], width: 0.022 },
  ],
  motion: [
    { kind: 'bob', part: 'feelers', seconds: 0.9, x: 0.012, y: 0.014 },
    { kind: 'bob', seconds: 2.2, x: 0.02 },
  ],
};
