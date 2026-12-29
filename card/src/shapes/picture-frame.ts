import { disc, mirrored } from './draw';
import type { Shape } from './shape';

export const pictureFrame: Shape = {
  id: 'picture-frame',
  label: 'Picture frame',
  family: 'home',
  keywords: ['picture frame', 'picture frames', 'photo frame', 'photo frames', 'digital photo frame', 'digital picture frame', 'framed photo', 'framed picture', 'family photo', 'family photos'],
  // On its nail.
  outline: [
    { fill: disc(0.5, 0.95, 0.026), weight: 1.5 },
    ...mirrored([[0.5, 0.95], [0.24, 0.77]], { width: 0.022 }),
    { line: [[0.05, 0.05], [0.95, 0.05], [0.95, 0.77], [0.05, 0.77], [0.05, 0.05]], width: 0.045 },
    { line: [[0.17, 0.17], [0.83, 0.17], [0.83, 0.65], [0.17, 0.65], [0.17, 0.17]], width: 0.03 },
    // The joints at the corners.
    ...mirrored([[0.05, 0.05], [0.17, 0.17]], { width: 0.024 }),
    ...mirrored([[0.05, 0.77], [0.17, 0.65]], { width: 0.024 }),
    // Someone in it.
    { arc: [0.5, 0.48, 0.085, 0, 360], width: 0.032 },
    { line: [[0.32, 0.17], [0.34, 0.27], [0.41, 0.34], [0.5, 0.36], [0.59, 0.34], [0.66, 0.27], [0.68, 0.17]], width: 0.032 },
  ],
  motion: { kind: 'rock', seconds: 4, degrees: 5 },
  depth: 0.07,
};
