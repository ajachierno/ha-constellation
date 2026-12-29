import type { Shape } from './shape';

export const sled: Shape = {
  id: 'sled',
  label: 'Sled',
  family: 'good news',
  keywords: ['sled', 'sleds', 'sledding', 'sledge', 'sledges', 'sledging', 'toboggan', 'toboggans', 'tobogganing', 'dog sled'],
  except: ['sledge hammer'],
  outline: [
    // The runner, curled up at the front.
    { line: [[0.03, 0.22], [0.66, 0.22]], width: 0.045 },
    { arc: [0.66, 0.41, 0.19, -90, 105], width: 0.045 },
    // The seat.
    { line: [[0.04, 0.45], [0.56, 0.45], [0.56, 0.53], [0.04, 0.53], [0.04, 0.45]], width: 0.035 },
    { line: [[0.13, 0.44], [0.13, 0.23]], width: 0.036 },
    { line: [[0.31, 0.44], [0.31, 0.23]], width: 0.036 },
    { line: [[0.49, 0.44], [0.49, 0.23]], width: 0.036 },
    // The rope to pull it by.
    { line: [[0.84, 0.46], [0.88, 0.55], [0.91, 0.68], [0.92, 0.82]], width: 0.022 },
    { line: [[0.85, 0.83], [0.98, 0.83]], width: 0.04 },
    // The snow.
    { line: [[0.02, 0.13], [0.98, 0.13]], width: 0.028 },
  ],
  motion: [
    { kind: 'bob', seconds: 3.2, x: 0.025 },
    { kind: 'rock', seconds: 2.4, degrees: 3 },
  ],
};
