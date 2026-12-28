import { around } from './draw';
import type { Piece, Shape } from './shape';

const arms = [0, 1, 2, 3, 4, 5].flatMap((i): Piece[] => {
  const angle = 90 + i * 60;
  const arm: Piece = { line: [[0.5, 0.5], around([0.5, 0.5], 0.48, angle)], width: 0.03 };
  const twigs = ([[0.2, 0.13], [0.33, 0.12]] as const).map(([out, long]): Piece => {
    const from = around([0.5, 0.5], out, angle);
    return { line: [around(from, long, angle + 55), from, around(from, long, angle - 55)], width: 0.022 };
  });
  return [arm, ...twigs];
});

export const snowflake: Shape = {
  id: 'snowflake',
  label: 'Snowflake',
  family: 'weather',
  keywords: ['snow', 'snowing', 'freezing', 'ice', 'icy'],
  weak: ['cold', 'winter'],
  except: ['break the ice', 'on ice', 'ice cream', 'ice maker', 'ice cube', 'ice cubes'],
  outline: arms,
  motion: { kind: 'hands', pivot: [0.5, 0.5], turns: { '': 24 } },
};
