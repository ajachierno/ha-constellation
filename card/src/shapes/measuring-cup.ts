import type { Piece, Shape } from './shape';

const marks = [0.25, 0.37, 0.49, 0.61, 0.73].map((y, i): Piece => ({
  line: [[0.43, y], [i % 2 ? 0.54 : 0.61, y]],
  width: 0.032,
  weight: 1.2,
  part: `mark${i + 1}`,
}));

export const measuringCup: Shape = {
  id: 'measuring-cup',
  label: 'Measuring cup',
  family: 'home',
  keywords: ['measuring cup', 'measuring cups', 'how many cups', 'cups of', 'cup of flour', 'cup of sugar', 'cup of milk', 'tablespoon', 'tablespoons', 'teaspoon', 'teaspoons', 'fluid ounces', 'milliliters', 'millilitres'],
  weak: ['cups', 'ounces', 'liters', 'litres'],
  except: ['cups of coffee', 'cups of tea'],
  outline: [
    // The jug, from its lip round to the far rim.
    { line: [[0.7, 0.9], [0.04, 0.9], [0.17, 0.74], [0.2, 0.14], [0.25, 0.08], [0.62, 0.08], [0.67, 0.14], [0.7, 0.9]], width: 0.048 },
    { line: [[0.69, 0.76], [0.87, 0.76], [0.94, 0.7], [0.93, 0.38], [0.86, 0.31], [0.68, 0.31]], width: 0.048 },
    ...marks,
  ],
  motion: { kind: 'signal', parts: marks.map(({ part }) => part!), seconds: 3, low: 0.3 },
};
