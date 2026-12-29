import { disc } from './draw';
import type { Shape } from './shape';

export const whistle: Shape = {
  id: 'whistle',
  label: 'Whistle',
  family: 'good news',
  keywords: ['whistle', 'whistles', 'whistling', 'referee', 'referees', 'umpire', 'penalty kick', 'free kick'],
  outline: [
    // The round chamber, and the mouthpiece that leads out of it.
    { arc: [0.36, 0.37, 0.29, 90, 379], width: 0.046 },
    { line: [[0.63, 0.465], [0.96, 0.465], [0.96, 0.66], [0.6, 0.66], [0.52, 0.55], [0.47, 0.66], [0.36, 0.66]], width: 0.046 },
    { line: [[0.84, 0.66], [0.84, 0.465]], width: 0.026 },
    { arc: [0.36, 0.37, 0.15, 0, 360], width: 0.028 },
    { fill: disc(0.36, 0.33, 0.055), weight: 1.4 },
    // The sound.
    { line: [[0.36, 0.76], [0.28, 0.91]], width: 0.034, part: 'sound1' },
    { line: [[0.5, 0.77], [0.5, 0.95]], width: 0.034, part: 'sound2' },
    { line: [[0.64, 0.76], [0.72, 0.91]], width: 0.034, part: 'sound3' },
  ],
  motion: [
    { kind: 'signal', parts: ['sound1', 'sound2', 'sound3'], seconds: 1.8, low: 0.25 },
    { kind: 'rock', seconds: 2.4, degrees: 6 },
  ],
};
