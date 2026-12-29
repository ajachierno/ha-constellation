import { disc, rounded } from './draw';
import type { Piece, Shape } from './shape';

/** Signals to both sides of the drop. */
const waves = [0.27, 0.4].flatMap((radius, i): Piece[] => [
  { arc: [0.5, 0.58, radius, -38, 38], width: 0.036, weight: 1.2, part: `wave${i + 1}` },
  { arc: [0.5, 0.58, radius, 142, 218], width: 0.036, weight: 1.2, part: `wave${i + 1}` },
]);

export const leakSensor: Shape = {
  id: 'leak-sensor',
  label: 'Leak sensor',
  family: 'home',
  keywords: ['leak sensor', 'leak sensors', 'water sensor', 'water sensors', 'leak detector', 'leak detectors', 'water leak sensor', 'water detected', 'leak detected', 'moisture sensor'],
  outline: [
    // The floor, and the puck on it.
    { line: [[0.03, 0.05], [0.97, 0.05]], width: 0.035 },
    { line: rounded(0.2, 0.09, 0.8, 0.25, 0.06), width: 0.042 },
    { fill: disc(0.68, 0.17, 0.025), weight: 2.2, part: 'wave1' },
    // The drop.
    { line: [[0.5, 0.93], [0.42, 0.77], [0.36, 0.64], [0.35, 0.54], [0.39, 0.45], [0.46, 0.405], [0.54, 0.405], [0.61, 0.45], [0.65, 0.54], [0.64, 0.64], [0.58, 0.77], [0.5, 0.93]], width: 0.042, part: 'drop' },
    { arc: [0.5, 0.55, 0.085, 185, 260], width: 0.026, part: 'drop' },
    ...waves,
  ],
  motion: [
    { kind: 'bob', part: 'drop', seconds: 2.4, y: 0.025 },
    { kind: 'signal', parts: ['wave1', 'wave2'], seconds: 2, low: 0.15 },
  ],
};
