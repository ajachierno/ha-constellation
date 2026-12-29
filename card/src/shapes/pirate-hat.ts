import { disc, mirrored } from './draw';
import type { Shape } from './shape';

export const pirateHat: Shape = {
  id: 'pirate-hat',
  label: 'Pirate hat',
  family: 'good news',
  keywords: ['pirate hat', 'pirate hats', 'pirate', 'pirates', 'buccaneer', 'ahoy', 'shiver me timbers', 'talk like a pirate'],
  except: ['pittsburgh pirates', 'the pirates game', 'pirates of the caribbean'],
  outline: [
    ...mirrored([[0.5, 0.9], [0.37, 0.87], [0.26, 0.77], [0.17, 0.6], [0.09, 0.47], [0.03, 0.31], [0.05, 0.2], [0.18, 0.17], [0.34, 0.2], [0.5, 0.215]], { width: 0.048 }),
    // Skull and crossbones.
    { arc: [0.5, 0.62, 0.115, -48, 228], width: 0.034 },
    { line: [[0.423, 0.535], [0.44, 0.47], [0.56, 0.47], [0.577, 0.535]], width: 0.03 },
    { fill: disc(0.455, 0.61, 0.03), weight: 1.6 },
    { fill: disc(0.545, 0.61, 0.03), weight: 1.6 },
    ...mirrored([[0.3, 0.43], [0.7, 0.29]], { width: 0.034 }),
    ...mirrored([[0.275, 0.405], [0.3, 0.43], [0.29, 0.465]], { width: 0.034 }),
    ...mirrored([[0.275, 0.315], [0.3, 0.29], [0.29, 0.255]], { width: 0.034 }),
  ],
  motion: [
    { kind: 'rock', seconds: 2.8, degrees: 9 },
    { kind: 'bob', seconds: 2.1, y: 0.02 },
  ],
};
