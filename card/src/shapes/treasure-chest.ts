import { disc, mirrored } from './draw';
import type { Shape } from './shape';

export const treasureChest: Shape = {
  id: 'treasure-chest',
  label: 'Treasure chest',
  family: 'money',
  keywords: ['treasure chest', 'treasure chests', 'treasure', 'treasures', 'buried treasure', 'hidden treasure', 'hidden treasures', 'sunken treasure'],
  except: ['national treasure', 'treasure trove of information'],
  outline: [
    // The box, with its straps and lock.
    { line: [[0.1, 0.44], [0.12, 0.07], [0.88, 0.07], [0.9, 0.44], [0.1, 0.44]], width: 0.046 },
    ...mirrored([[0.26, 0.44], [0.265, 0.07]], { width: 0.028 }),
    { line: [[0.42, 0.44], [0.42, 0.28], [0.58, 0.28], [0.58, 0.44]], width: 0.032 },
    { fill: disc(0.5, 0.36, 0.028), weight: 1.8 },
    // The lid, thrown back.
    { line: [[0.1, 0.62], [0.13, 0.8], [0.22, 0.91], [0.35, 0.95], [0.65, 0.95], [0.78, 0.91], [0.87, 0.8], [0.9, 0.62]], width: 0.046 },
    ...mirrored([[0.1, 0.62], [0.1, 0.44]], { width: 0.03 }),
    ...mirrored([[0.26, 0.92], [0.22, 0.76]], { width: 0.028 }),
    // Gold, heaped up.
    { arc: [0.23, 0.46, 0.085, 0, 180], width: 0.03, part: 'gold1' },
    { arc: [0.4, 0.46, 0.085, 0, 180], width: 0.03, part: 'gold2' },
    { arc: [0.6, 0.46, 0.085, 0, 180], width: 0.03, part: 'gold1' },
    { arc: [0.77, 0.46, 0.085, 0, 180], width: 0.03, part: 'gold2' },
    { arc: [0.315, 0.58, 0.08, -15, 195], width: 0.03, part: 'gold3' },
    { arc: [0.685, 0.58, 0.08, -15, 195], width: 0.03, part: 'gold3' },
    { line: [[0.5, 0.55], [0.4, 0.68], [0.44, 0.75], [0.56, 0.75], [0.6, 0.68], [0.5, 0.55]], width: 0.03, part: 'gem' },
    { line: [[0.4, 0.68], [0.6, 0.68]], width: 0.022, part: 'gem' },
  ],
  motion: [
    { kind: 'signal', parts: ['gold1', 'gem', 'gold2', 'gold3'], seconds: 1.8, low: 0.35 },
    { kind: 'sway', seconds: 6, degrees: 16 },
  ],
};
