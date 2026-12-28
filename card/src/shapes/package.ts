import type { Shape } from './shape';

export const parcel: Shape = {
  id: 'package',
  label: 'Package',
  family: 'money',
  keywords: ['package', 'delivery', 'delivered', 'shipped', 'your order'],
  weak: ['order', 'box', 'arrive'],
  except: ['in order', 'in that order', 'out of order', 'in what order', 'package deal'],
  outline: [
    // A box from one corner, with tape over the top and down the side.
    { line: [[0.5, 0.97], [0.92, 0.75], [0.92, 0.26], [0.5, 0.03], [0.08, 0.26], [0.08, 0.75], [0.5, 0.97]], width: 0.04 },
    { line: [[0.08, 0.75], [0.5, 0.52], [0.92, 0.75]], width: 0.035 },
    { line: [[0.5, 0.52], [0.5, 0.03]], width: 0.035 },
    { line: [[0.255, 0.842], [0.675, 0.616], [0.675, 0.45]], width: 0.018 },
    { line: [[0.345, 0.889], [0.765, 0.665], [0.765, 0.5]], width: 0.018 },
    { line: [[0.675, 0.45], [0.765, 0.5]], width: 0.018 },
  ],
  motion: { kind: 'sway', seconds: 7, degrees: 26 },
};
