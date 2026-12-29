import type { Piece, Shape, XY } from './shape';

const swell = (y: number, part: string): Piece => ({
  line: Array.from({ length: 49 }, (_, i): XY => [0.04 + (i / 48) * 0.92, y + 0.04 * Math.cos((i / 48) * Math.PI * 6)]),
  width: 0.045,
  part,
});

export const tide: Shape = {
  id: 'tide',
  label: 'Tide',
  family: 'weather',
  keywords: ['tide', 'high tides', 'low tides', 'tide times', 'tide table', 'tide chart', 'tides', 'rising tide', 'incoming tide', 'outgoing tide', 'tidal', 'sea level', 'rip current', 'rip currents'],
  outline: [
    { line: [[0.3, 0.46], [0.3, 0.94]], width: 0.05, part: 'rise' },
    { line: [[0.16, 0.8], [0.3, 0.95], [0.44, 0.8]], width: 0.05, part: 'rise' },
    { line: [[0.7, 0.95], [0.7, 0.47]], width: 0.05, part: 'drop' },
    { line: [[0.56, 0.61], [0.7, 0.46], [0.84, 0.61]], width: 0.05, part: 'drop' },
    swell(0.32, 'sea1'),
    swell(0.19, 'sea2'),
    swell(0.06, 'sea1'),
  ],
  motion: [
    { kind: 'signal', parts: ['rise', 'drop'], seconds: 3.6, low: 0.3 },
    { kind: 'bob', part: 'sea1', seconds: 3.6, x: 0.02 },
    { kind: 'bob', part: 'sea2', seconds: 3, x: 0.03 },
  ],
};
