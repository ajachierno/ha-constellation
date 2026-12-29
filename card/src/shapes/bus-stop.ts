import { disc, rounded } from './draw';
import type { Shape } from './shape';

export const busStop: Shape = {
  id: 'bus-stop',
  label: 'Bus stop',
  family: 'travel',
  keywords: ['bus stop', 'bus stops', 'at the bus stop', 'bus shelter', 'bus shelters', 'next bus', 'bus schedule', 'bus timetable', 'bus route', 'bus routes', 'bus arrives', 'bus leaves', 'wait for the bus'],
  outline: [
    { line: rounded(0.17, 0.38, 0.83, 0.98, 0.07), width: 0.045 },
    // The bus on the sign, from the front.
    { line: rounded(0.31, 0.52, 0.69, 0.9, 0.05), width: 0.035 },
    { line: [[0.36, 0.67], [0.64, 0.67], [0.64, 0.81], [0.36, 0.81], [0.36, 0.67]], width: 0.022 },
    { fill: disc(0.39, 0.595, 0.026) },
    { fill: disc(0.61, 0.595, 0.026) },
    { line: [[0.37, 0.51], [0.37, 0.46]], width: 0.045 },
    { line: [[0.63, 0.51], [0.63, 0.46]], width: 0.045 },
    { line: [[0.25, 0.7], [0.25, 0.79]], width: 0.028 },
    { line: [[0.75, 0.7], [0.75, 0.79]], width: 0.028 },
    // The post, with the times on it.
    { line: [[0.5, 0.37], [0.5, 0.03]], width: 0.05 },
    { line: [[0.32, 0.03], [0.68, 0.03]], width: 0.045 },
    { line: [[0.53, 0.14], [0.7, 0.14], [0.7, 0.3], [0.53, 0.3]], width: 0.022 },
    { line: [[0.57, 0.25], [0.66, 0.25]], width: 0.015 },
    { line: [[0.57, 0.19], [0.66, 0.19]], width: 0.015 },
  ],
  motion: { kind: 'sway', seconds: 4.2, degrees: 20 },
};
