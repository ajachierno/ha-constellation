import { mirrored } from './draw';
import type { Piece, Shape } from './shape';

/** A dish and its price, on the leaning lines of the right-hand page. */
const dishes = [0.67, 0.53, 0.39, 0.25].flatMap((y, i): Piece[] => [
  { line: [[0.58, y], [i % 2 ? 0.7 : 0.74, y + (i % 2 ? 0.02 : 0.027)]], width: 0.03, part: `dish${i + 1}` },
  { line: [[0.82, y + 0.04], [0.88, y + 0.05]], width: 0.034, part: `dish${i + 1}` },
]);

export const menu: Shape = {
  id: 'menu',
  label: 'Menu',
  family: 'home',
  keywords: ['the menu', 'menus', 'dinner menu', 'lunch menu', 'on the menu', 'takeaway', 'appetizer', 'appetizers', 'side dish', 'cuisine'],
  weak: ['menu'],
  except: ['drop-down menu', 'settings menu', 'start menu', 'main menu', 'menu bar', 'the menu bar'],
  outline: [
    ...mirrored([[0.5, 0.87], [0.05, 0.95], [0.05, 0.13], [0.5, 0.05]], { width: 0.045 }),
    { line: [[0.5, 0.87], [0.5, 0.05]], width: 0.036 },
    // Fork and knife on the left-hand page.
    { line: [[0.21, 0.25], [0.21, 0.56]], width: 0.034 },
    { line: [[0.15, 0.75], [0.15, 0.6], [0.18, 0.56], [0.24, 0.56], [0.27, 0.6], [0.27, 0.75]], width: 0.026 },
    { line: [[0.21, 0.56], [0.21, 0.75]], width: 0.026 },
    { line: [[0.37, 0.24], [0.37, 0.76], [0.42, 0.68], [0.42, 0.47], [0.37, 0.45]], width: 0.03 },
    // The heading.
    { line: [[0.62, 0.8], [0.84, 0.84]], width: 0.042 },
    ...dishes,
  ],
  motion: { kind: 'signal', parts: ['dish1', 'dish2', 'dish3', 'dish4'], seconds: 3.2, low: 0.3 },
};
