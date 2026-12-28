import { disc } from './draw';
import type { Piece, Shape, XY } from './shape';

/** The slots round its side. */
const vents = [0.31, 0.405, 0.5, 0.595, 0.69].map((x): Piece => ({ line: [[x, 0.76], [x, 0.85]], width: 0.034, weight: 1.3 }));
/** A wisp of smoke, `height` tall, that curls to one side and then the other. */
const wisp = (x: number, height: number, part: string): Piece => ({
  line: Array.from({ length: 17 }, (_, i): XY => [x + 0.04 * Math.sin((i / 16) * Math.PI * 2.5), 0.04 + (i / 16) * height]),
  width: 0.034,
  weight: 1.3,
  part,
});

export const smokeDetector: Shape = {
  id: 'smoke-detector',
  label: 'Smoke detector',
  family: 'home',
  keywords: ['smoke detector', 'smoke detectors', 'smoke alarm', 'smoke alarms', 'carbon monoxide', 'carbon monoxide alarm'],
  weak: ['smoke'],
  outline: [
    // On the ceiling, from the side: its base, and the round body hanging under it.
    { line: [[0.02, 0.97], [0.98, 0.97]], width: 0.035 },
    { line: [[0.1, 0.94], [0.12, 0.89], [0.88, 0.89], [0.9, 0.94]], width: 0.04 },
    { line: [[0.18, 0.88], [0.21, 0.74], [0.3, 0.67], [0.42, 0.65], [0.58, 0.65], [0.7, 0.67], [0.79, 0.74], [0.82, 0.88]], width: 0.045 },
    ...vents,
    { fill: disc(0.5, 0.605, 0.03), weight: 2.4 },
    wisp(0.32, 0.36, 'wisp1'),
    wisp(0.5, 0.42, 'wisp2'),
    wisp(0.68, 0.36, 'wisp3'),
  ],
  motion: { kind: 'fall', parts: ['wisp2', 'wisp1', 'wisp3'], seconds: 3, distance: -0.11 },
};
