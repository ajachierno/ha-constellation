import type { Piece, Shape, XY } from './shape';

const waves = [0.34, 0.21, 0.08].map((y, i): Piece => ({
  line: Array.from({ length: 41 }, (_, step): XY => [0.06 + step * 0.022, y + 0.032 * Math.sin((step * Math.PI) / 5 + i * Math.PI)]),
  width: 0.045,
  part: `wave${i + 1}`,
}));

export const pool: Shape = {
  id: 'pool',
  label: 'Swimming pool',
  family: 'home',
  keywords: ['swimming pool', 'swimming pools', 'the pool', 'your pool', 'pool pump', 'pool heater', 'pool temperature'],
  weak: ['pool'],
  except: ['the pool table'],
  // The ladder down into the water.
  outline: [
    { line: [[0.36, 0.42], [0.36, 0.8]], width: 0.05 },
    { arc: [0.26, 0.8, 0.1, 0, 180], width: 0.05 },
    { line: [[0.16, 0.8], [0.16, 0.74]], width: 0.05 },
    { line: [[0.72, 0.42], [0.72, 0.8]], width: 0.05 },
    { arc: [0.62, 0.8, 0.1, 0, 180], width: 0.05 },
    { line: [[0.52, 0.8], [0.52, 0.74]], width: 0.05 },
    { line: [[0.36, 0.66], [0.72, 0.66]], width: 0.042 },
    { line: [[0.36, 0.5], [0.72, 0.5]], width: 0.042 },
    ...waves,
 ],
  motion: [
    { kind: 'bob', part: 'wave1', seconds: 3.2, x: 0.04 },
    { kind: 'bob', part: 'wave2', seconds: 3.2, x: -0.04 },
    { kind: 'bob', part: 'wave3', seconds: 3.2, x: 0.04 },
 ],
};
