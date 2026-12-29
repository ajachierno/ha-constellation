import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const wheels = ([[0.22, 0.26], [0.78, 0.26]] as const).map((centre, i) => {
  const part = `wheel${i + 1}`;
  const pieces: Piece[] = [
    { arc: [...centre, 0.085, 0, 360], width: 0.038, weight: 1.2 },
    ...[0, 60, 120].map((turn): Piece => ({ line: [around(centre, 0.05, turn), around(centre, 0.05, turn + 180)], width: 0.015, part })),
  ];
  return { centre, part, pieces };
});
const SIGN: XY = [0.5, 0.385];
const sign = Array.from({ length: 9 }, (_, i) => around(SIGN, 0.075, 22.5 + i * 45));

/** The kind with a bonnet in front, its stop sign and its roof lamps. */
export const schoolBus: Shape = {
  id: 'school-bus',
  label: 'School bus',
  family: 'travel',
  keywords: ['school bus', 'school buses', 'yellow bus', 'bus driver', 'bus ride', 'school run', 'ride to school', 'bus to school', 'school pickup', 'school drop off'],
  outline: [
    { line: [[0.12, 0.26], [0.02, 0.26], [0.02, 0.7], [0.07, 0.75], [0.7, 0.75], [0.75, 0.7], [0.78, 0.52], [0.92, 0.49], [0.98, 0.43], [0.98, 0.26], [0.88, 0.26]], width: 0.042, weight: 1.2 },
    { line: [[0.32, 0.26], [0.68, 0.26]], width: 0.04 },
    ...[0.07, 0.19, 0.31, 0.43].map((x): Piece => ({ line: [[x, 0.54], [x, 0.67], [x + 0.085, 0.67], [x + 0.085, 0.54], [x, 0.54]], width: 0.022 })),
    // The driver's window.
    { line: [[0.56, 0.54], [0.56, 0.67], [0.69, 0.67], [0.71, 0.54], [0.56, 0.54]], width: 0.022 },
    { line: [[0.02, 0.47], [0.77, 0.47]], width: 0.022 },
    { line: [[0.02, 0.385], [0.4, 0.385]], width: 0.022 },
    // The stop sign.
    { line: sign, width: 0.026, part: 'sign' },
    { line: [[0.465, 0.385], [0.535, 0.385]], width: 0.028, part: 'sign' },
    // The roof lamps and the headlamp.
    { fill: disc(0.12, 0.8, 0.028), weight: 2, part: 'sign' },
    { fill: disc(0.65, 0.8, 0.028), weight: 2, part: 'sign' },
    { line: [[0.92, 0.36], [0.92, 0.42]], width: 0.034 },
    ...wheels.flatMap(({ pieces }) => pieces),
  ],
  motion: [
    {
      kind: 'hands',
      pivot: [0.5, 0.26],
      turns: Object.fromEntries(wheels.map(({ part }) => [part, 2.4])),
      pivots: Object.fromEntries(wheels.map(({ part, centre }) => [part, centre])),
    },
    { kind: 'signal', parts: ['sign'], seconds: 1.6, low: 0.35 },
  ],
};
