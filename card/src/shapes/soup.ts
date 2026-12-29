import type { Piece, Shape, XY } from './shape';

const steam = [0.2, 0.36, 0.52].map((x, i): Piece => ({
  line: Array.from({ length: 13 }, (_, k): XY => [x + 0.025 * Math.sin((k / 12) * Math.PI * 2), 0.71 + (k / 12) * 0.19]),
  width: 0.028,
  part: `steam${i + 1}`,
}));

export const soup: Shape = {
  id: 'soup',
  label: 'Soup',
  family: 'home',
  keywords: ['soup', 'soups', 'chicken soup', 'chicken noodle soup', 'tomato soup', 'vegetable soup', 'soup of the day'],
  outline: [
    { arc: [0.45, 0.48, 0.41, 0, 360], ry: 0.13, width: 0.042 },
    { arc: [0.45, 0.48, 0.41, 180, 360], ry: 0.38, width: 0.045 },
    { line: [[0.29, 0.09], [0.31, 0.04], [0.59, 0.04], [0.61, 0.09]], width: 0.038 },
    // The spoon, resting in the soup.
    { line: [[0.6, 0.47], [0.93, 0.88]], width: 0.046 },
    { arc: [0.52, 0.45, 0.1, 40, 320], ry: 0.045, width: 0.028 },
    { arc: [0.24, 0.48, 0.035, 0, 360], width: 0.024 },
    ...steam,
  ],
  motion: { kind: 'fall', parts: ['steam2', 'steam1', 'steam3'], seconds: 2.8, distance: -0.06 },
};
