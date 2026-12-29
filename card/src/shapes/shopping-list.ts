import type { Piece, Shape } from './shape';

const rows = ([[0.82, 0.62], [0.67, 0.62], [0.52, 0.42], [0.37, 0.38]] as const).flatMap(([y, right], i): Piece[] => [
  { arc: [0.2, y, 0.022, 0, 360], width: 0.03, part: `row${i + 1}` },
  { line: [[0.3, y], [right, y]], width: 0.034, part: `row${i + 1}` },
]);

export const shoppingList: Shape = {
  id: 'shopping-list',
  label: 'Shopping list',
  family: 'home',
  keywords: ['shopping list', 'grocery list', 'grocery lists', 'shopping lists', 'things to buy', 'items to buy', 'supermarket run', 'grocery run'],
  weak: ['the list', 'your list'],
  outline: [
    // The paper, open where the cart stands in front of it.
    { line: [[0.42, 0.06], [0.07, 0.06], [0.07, 0.97], [0.75, 0.97], [0.75, 0.6]], width: 0.042 },
    ...rows,
    { line: [[0.47, 0.5], [0.56, 0.5], [0.64, 0.2], [0.9, 0.2], [0.97, 0.42], [0.59, 0.42]], width: 0.042 },
    { arc: [0.68, 0.09, 0.035, 0, 360], width: 0.036 },
    { arc: [0.87, 0.09, 0.035, 0, 360], width: 0.036 },
  ],
  motion: { kind: 'signal', parts: ['row1', 'row2', 'row3', 'row4'], seconds: 3.6, low: 0.3 },
};
