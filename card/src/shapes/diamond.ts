import type { Shape } from './shape';

export const diamond: Shape = {
  id: 'diamond',
  label: 'Diamond',
  family: 'money',
  keywords: ['diamond', 'diamonds', 'gem', 'gems', 'gemstone', 'precious', 'luxury', 'priceless'],
  except: ['baseball diamond', 'hidden gem'],
  outline: [
    { line: [[0.5, 0.07], [0.03, 0.62], [0.22, 0.89], [0.78, 0.89], [0.97, 0.62], [0.5, 0.07]], width: 0.05 },
    { line: [[0.03, 0.62], [0.97, 0.62]], width: 0.03 },
    { line: [[0.22, 0.89], [0.33, 0.62], [0.5, 0.89], [0.67, 0.62], [0.78, 0.89]], width: 0.026 },
    { line: [[0.33, 0.62], [0.5, 0.07], [0.67, 0.62]], width: 0.026 },
  ],
  motion: [
    { kind: 'sway', seconds: 5, degrees: 34 },
    { kind: 'flash', seconds: 2.5, low: 0.5 },
  ],
};
