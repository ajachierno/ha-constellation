import { disc } from './draw';
import type { Shape } from './shape';

const [X, Y] = [0.67, 0.5];

export const vinylRecord: Shape = {
  id: 'vinyl-record',
  label: 'Vinyl record',
  family: 'media',
  keywords: ['vinyl', 'vinyl record', 'vinyl records', 'vinyl collection', 'record store', 'record collection', 'record sleeve', 'album cover', 'studio album'],
  except: ['vinyl siding', 'vinyl flooring', 'vinyl floor', 'vinyl floors', 'vinyl plank', 'vinyl fence', 'vinyl windows'],
  outline: [
    // The sleeve, with a note on the front.
    { line: [[0.03, 0.2], [0.61, 0.2], [0.61, 0.8], [0.03, 0.8], [0.03, 0.2]], width: 0.042, weight: 1.1 },
    { fill: disc(0.24, 0.38, 0.05), weight: 1.3 },
    { fill: disc(0.42, 0.42, 0.05), weight: 1.3 },
    { line: [[0.28, 0.38], [0.28, 0.62], [0.46, 0.66], [0.46, 0.42]], width: 0.034 },
    // The record slides out of it.
    { arc: [X, Y, 0.28, 102, -102], width: 0.04, weight: 1.2, part: 'record' },
    { arc: [X, Y, 0.215, 68, -68], width: 0.022, part: 'record' },
    { arc: [X, Y, 0.155, 62, -62], width: 0.022, part: 'record' },
    { arc: [X, Y, 0.085, 100, -100], width: 0.028, weight: 1.2, part: 'record' },
    { fill: disc(X + 0.005, Y, 0.02), weight: 2, part: 'record' },
  ],
  motion: { kind: 'shift', part: 'record', seconds: 2.6, x: 0.035 },
};
