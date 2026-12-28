import { cloudOutline } from './draw';
import type { Piece, Shape } from './shape';

const drops = [0.3, 0.42, 0.54, 0.66].map((x, i): Piece => {
  const top = i % 2 ? 0.28 : 0.34;
  return { line: [[x, top], [x - 0.035, top - 0.12]], width: 0.035, weight: 1.2, part: `drop${i + 1}` };
});

export const raincloud: Shape = {
  id: 'raincloud',
  label: 'Rain cloud',
  family: 'weather',
  keywords: ['rain', 'raining', 'storm', 'thunderstorm'],
  weak: ['wet', 'cloudy'],
  outline: [...cloudOutline(), ...drops],
  motion: { kind: 'fall', parts: ['drop1', 'drop3', 'drop2', 'drop4'], seconds: 1.9, distance: 0.15 },
};
