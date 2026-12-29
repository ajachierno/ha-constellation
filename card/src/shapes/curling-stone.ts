import { rounded } from './draw';
import type { Shape } from './shape';

export const curlingStone: Shape = {
  id: 'curling-stone',
  label: 'Curling stone',
  family: 'good news',
  keywords: ['curling', 'curling stone', 'curling stones', 'curling match', 'curling team', 'curling club', 'curling rink'],
  except: ['curling iron', 'curling irons', 'curling wand', 'curling up', 'curling hair', 'curling your hair'],
  outline: [
    // The granite, with the band round its middle.
    { line: rounded(0.06, 0.13, 0.94, 0.58, 0.19), width: 0.048 },
    { line: [[0.07, 0.42], [0.93, 0.42]], width: 0.028 },
    { line: [[0.07, 0.29], [0.93, 0.29]], width: 0.028 },
    // The handle.
    { line: [[0.28, 0.585], [0.33, 0.65], [0.61, 0.65], [0.66, 0.585]], width: 0.034 },
    { line: [[0.4, 0.65], [0.4, 0.76], [0.44, 0.84], [0.52, 0.87], [0.82, 0.87], [0.86, 0.83], [0.82, 0.78], [0.56, 0.78], [0.52, 0.75], [0.52, 0.65]], width: 0.036 },
    // The ice.
    { line: [[0.03, 0.06], [0.97, 0.06]], width: 0.024 },
  ],
  motion: { kind: 'shift', seconds: 3.4, x: 0.03 },
};
