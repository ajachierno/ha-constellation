import { disc, rounded } from './draw';
import type { Shape } from './shape';

const [X, Y] = [0.4, 0.5];

export const turntable: Shape = {
  id: 'turntable',
  label: 'Turntable',
  family: 'media',
  keywords: ['turntable', 'turntables', 'record player', 'record players', 'phonograph', 'gramophone', 'dj', 'dj set', 'disc jockey'],
  except: ['microwave turntable', 'glass turntable'],
  outline: [
    { line: rounded(0.03, 0.12, 0.97, 0.88, 0.05), width: 0.042 },
    { arc: [X, Y, 0.31, 0, 360], width: 0.038 },
    { arc: [X, Y, 0.09, 0, 360], width: 0.028 },
    { fill: disc(X, Y, 0.025), weight: 1.8 },
    // The light on the grooves, which goes round with the record.
    { arc: [X, Y, 0.235, 20, 80], width: 0.024, part: 'record' },
    { arc: [X, Y, 0.165, 20, 80], width: 0.024, part: 'record' },
    { arc: [X, Y, 0.235, 200, 260], width: 0.024, part: 'record' },
    { arc: [X, Y, 0.165, 200, 260], width: 0.024, part: 'record' },
    // The arm, from its pivot to the needle.
    { arc: [0.84, 0.75, 0.055, 0, 360], width: 0.032 },
    { line: [[0.84, 0.7], [0.82, 0.42], [0.66, 0.3]], width: 0.034, weight: 1.3 },
    { line: [[0.69, 0.35], [0.61, 0.24]], width: 0.055, weight: 1.4 },
    { fill: disc(0.86, 0.23, 0.035), weight: 1.2 },
  ],
  motion: { kind: 'hands', pivot: [X, Y], turns: { record: 3 } },
};
