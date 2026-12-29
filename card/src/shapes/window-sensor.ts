import { rounded } from './draw';
import type { Piece, Shape } from './shape';

const waves = [0.09, 0.18].map((radius, i): Piece => ({ arc: [0.8, 0.36, radius, -48, 48], width: 0.034, weight: 1.4, part: `wave${i + 1}` }));

export const windowSensor: Shape = {
  id: 'window-sensor',
  label: 'Window sensor',
  family: 'home',
  keywords: ['window sensors', 'window sensor', 'window contact', 'window contacts', 'window contact sensor', 'window contact sensors', 'window opened', 'window was opened', 'window was left open', 'windows were left open', 'bedroom window', 'kitchen window'],
  outline: [
    // The window, its lower half pushed up a little.
    { line: [[0.03, 0.05], [0.03, 0.95], [0.64, 0.95], [0.64, 0.05], [0.03, 0.05]], width: 0.048 },
    { line: [[0.03, 0.56], [0.64, 0.56]], width: 0.036 },
    { line: [[0.1, 0.56], [0.1, 0.18], [0.57, 0.18], [0.57, 0.56]], width: 0.032 },
    { line: [[0.14, 0.7], [0.3, 0.86]], width: 0.024 },
    { line: [[0.25, 0.7], [0.35, 0.8]], width: 0.024 },
    { line: [[0.18, 0.28], [0.32, 0.42]], width: 0.024 },
    // The sensor's two halves: the magnet on the glass's side, and the rest on the frame.
    { fill: [[0.46, 0.28], [0.53, 0.28], [0.53, 0.44], [0.46, 0.44]], weight: 2, part: 'magnet' },
    { line: rounded(0.68, 0.2, 0.8, 0.52, 0.03), width: 0.036, weight: 1.3 },
    { line: [[0.74, 0.31], [0.74, 0.41]], width: 0.035, weight: 1.6, part: 'magnet' },
    ...waves,
  ],
  motion: { kind: 'signal', parts: ['magnet', 'wave1', 'wave2'], seconds: 2.2, low: 0.2 },
};
