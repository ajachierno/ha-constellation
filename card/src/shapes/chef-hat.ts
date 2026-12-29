import { mirrored } from './draw';
import type { Shape } from './shape';

export const chefHat: Shape = {
  id: 'chef-hat',
  label: 'Chef hat',
  family: 'home',
  keywords: ['chef', 'chefs', 'chef hat', "chef's hat", 'sous chef', 'cooking class', 'cooking tip', 'cooking tips', 'meal prep', 'home cooked'],
  outline: [
    // Three puffs over a band.
    { arc: [0.5, 0.71, 0.23, 18, 162], width: 0.05 },
    { arc: [0.24, 0.62, 0.18, 75, 285], width: 0.05 },
    { arc: [0.76, 0.62, 0.18, 105, -105], width: 0.05 },
    { line: [[0.285, 0.45], [0.285, 0.08], [0.715, 0.08], [0.715, 0.45]], width: 0.05 },
    { line: [[0.285, 0.23], [0.715, 0.23]], width: 0.036 },
    // Pleats.
    ...mirrored([[0.41, 0.34], [0.39, 0.55]], { width: 0.026 }),
    { line: [[0.5, 0.34], [0.5, 0.58]], width: 0.026 },
  ],
  motion: { kind: 'rock', seconds: 3.4, degrees: 6 },
};
