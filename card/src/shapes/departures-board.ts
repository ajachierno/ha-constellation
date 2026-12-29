import { rounded } from './draw';
import type { Piece, Shape } from './shape';

const rows = [0.44, 0.3, 0.16].flatMap((y, i): Piece[] => [
  { line: [[0.13, y], [0.25, y]], width: 0.04, part: `row${i + 1}` },
  { line: [[0.35, y], [i === 1 ? 0.58 : 0.66, y]], width: 0.04, part: `row${i + 1}` },
  { line: [[0.78, y], [0.87, y]], width: 0.04, part: `row${i + 1}` },
]);

export const departuresBoard: Shape = {
  id: 'departures-board',
  label: 'Departures board',
  family: 'travel',
  keywords: ['departures', 'departures board', 'arrivals', 'departs at', 'departing', 'departure time', 'flight status', 'gate change', 'timetable', 'layover', 'connecting flight'],
  weak: ['terminal', 'departure', 'arrival', 'delayed'],
  outline: [
    { line: rounded(0.03, 0.05, 0.97, 0.85, 0.05), width: 0.045 },
    // Hung from the ceiling.
    { line: [[0.25, 0.85], [0.25, 0.97]], width: 0.036 },
    { line: [[0.75, 0.85], [0.75, 0.97]], width: 0.036 },
    { line: [[0.03, 0.55], [0.97, 0.55]], width: 0.03 },
    // A plane, seen from above.
    { line: [[0.12, 0.7], [0.4, 0.7]], width: 0.042, weight: 1.5 },
    { line: [[0.21, 0.8], [0.3, 0.7], [0.21, 0.6]], width: 0.034, weight: 1.5 },
    { line: [[0.11, 0.745], [0.15, 0.7], [0.11, 0.655]], width: 0.028, weight: 1.5 },
    { line: [[0.52, 0.7], [0.87, 0.7]], width: 0.055 },
    ...rows,
  ],
  motion: { kind: 'signal', parts: ['row1', 'row2', 'row3'], seconds: 3, low: 0.25 },
};
