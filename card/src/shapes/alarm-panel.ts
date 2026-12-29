import { disc, rounded } from './draw';
import type { Piece, Shape } from './shape';

const keys = [0.68, 0.5, 0.32].flatMap((y, row) =>
  [0.61, 0.735, 0.86].map((x, column): Piece => ({ arc: [x, y, 0.042, 0, 360], width: 0.028, part: `key${((row * 2 + column) % 4) + 1}` })),
);

export const alarmPanel: Shape = {
  id: 'alarm-panel',
  label: 'Alarm panel',
  family: 'home',
  keywords: ['alarm panel', 'alarm code', 'alarm system', 'alarm systems', 'security system', 'security panel', 'house alarm', 'home alarm', 'burglar alarm'],
  outline: [
    { line: rounded(0.03, 0.14, 0.97, 0.86, 0.07), width: 0.048 },
    // The screen, with a padlock on it.
    { line: rounded(0.11, 0.35, 0.5, 0.77, 0.03), width: 0.03 },
    { line: rounded(0.22, 0.42, 0.39, 0.56, 0.02), width: 0.032 },
    { line: [[0.25, 0.56], [0.25, 0.62], [0.27, 0.67], [0.305, 0.69], [0.34, 0.67], [0.36, 0.62], [0.36, 0.56]], width: 0.03 },
    ...keys,
    // The lamps that say whether it is set.
    { fill: disc(0.18, 0.245, 0.026), weight: 1.6 },
    { line: [[0.27, 0.245], [0.48, 0.245]], width: 0.03 },
  ],
  motion: { kind: 'signal', parts: ['key1', 'key3', 'key2', 'key4'], seconds: 3, low: 0.35 },
};
