import { disc } from './draw';
import type { Shape, XY } from './shape';

const HALF = Math.SQRT1_2;
/** A point `out` from the middle of the dish's mouth, the way it faces, and `across` it. */
const at = (out: number, across: number): XY => [0.4 + (out - across) * HALF, 0.56 + (out + across) * HALF];
const FEED = at(0.16, 0);
const bowl = Array.from({ length: 25 }, (_, i): XY => {
  const turn = ((90 + i * 7.5) * Math.PI) / 180;
  return at(0.22 * Math.cos(turn), 0.38 * Math.sin(turn));
});

export const satelliteDish: Shape = {
  id: 'satellite-dish',
  label: 'Satellite dish',
  family: 'tools',
  keywords: ['satellite dish', 'starlink', 'satellite internet'],
  outline: [
    { line: [...bowl, bowl[0]!], width: 0.045, weight: 1.1 },
    { line: [at(0, 0), FEED], width: 0.034 },
    { fill: disc(...FEED, 0.04), weight: 1.8 },
    // The stand.
    { line: [[0.27, 0.38], [0.16, 0.05]], width: 0.042 },
    { line: [[0.33, 0.36], [0.5, 0.05]], width: 0.042 },
    { line: [[0.08, 0.05], [0.58, 0.05]], width: 0.045 },
    { arc: [...FEED, 0.17, 5, 85], width: 0.04, part: 'arc1' },
    { arc: [...FEED, 0.29, 5, 85], width: 0.04, part: 'arc2' },
 ],
  motion: { kind: 'signal', parts: ['arc1', 'arc2'], seconds: 2.4, low: 0.12 },
};
