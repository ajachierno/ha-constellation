import type { Piece, Shape, XY } from './shape';

const steam = [0.27, 0.5, 0.73].map((x, i): Piece => ({
  line: Array.from({ length: 13 }, (_, k): XY => [x + 0.025 * Math.sin((k / 12) * Math.PI * 2), 0.79 + (k / 12) * 0.16]),
  width: 0.026,
  part: `steam${i + 1}`,
}));

export const cookingPot: Shape = {
  id: 'cooking-pot',
  label: 'Cooking pot',
  family: 'home',
  keywords: ['cooking', 'recipe', 'recipes', 'simmer', 'simmering', 'boil', 'boiling', 'soup', 'stew', 'slow cooker'],
  weak: ['cook', 'pot'],
  outline: [
    { line: [[0.17, 0.49], [0.17, 0.16], [0.19, 0.1], [0.25, 0.06], [0.75, 0.06], [0.81, 0.1], [0.83, 0.16], [0.83, 0.49]], width: 0.045 },
    { line: [[0.11, 0.49], [0.89, 0.49]], width: 0.042 },
    { line: [[0.17, 0.38], [0.08, 0.38], [0.04, 0.35], [0.04, 0.29], [0.08, 0.26], [0.17, 0.26]], width: 0.038 },
    { line: [[0.83, 0.38], [0.92, 0.38], [0.96, 0.35], [0.96, 0.29], [0.92, 0.26], [0.83, 0.26]], width: 0.038 },
    // The lid, which rattles.
    { arc: [0.5, 0.53, 0.33, 0, 180], ry: 0.13, width: 0.04, part: 'lid' },
    { arc: [0.5, 0.7, 0.04, 0, 360], width: 0.032, part: 'lid' },
    ...steam,
 ],
  motion: [
    { kind: 'bob', seconds: 0.9, y: 0.012, part: 'lid' },
    { kind: 'fall', parts: ['steam2', 'steam1', 'steam3'], seconds: 2.8, distance: -0.05 },
 ],
};
