import { around, rounded } from './draw';
import type { Shape } from './shape';

export const spellBook: Shape = {
  id: 'spell-book',
  label: 'Spell book',
  family: 'good news',
  keywords: ['spell book', 'spell books', 'spellbook', 'magic spell', 'magic spells', 'cast a spell', 'casting spells', 'book of spells', 'incantation', 'enchanted', 'enchantment'],
  outline: [
    // The cover, with the edge of the pages under it.
    { line: [[0.84, 0.21], [0.84, 0.96], [0.22, 0.96], [0.14, 0.9], [0.14, 0.12], [0.22, 0.05], [0.84, 0.05]], width: 0.046 },
    { line: [[0.84, 0.21], [0.22, 0.21], [0.14, 0.13]], width: 0.038 },
    { line: [[0.8, 0.05], [0.78, 0.13], [0.8, 0.21]], width: 0.026 },
    { line: [[0.26, 0.13], [0.74, 0.13]], width: 0.02 },
    { line: [[0.25, 0.21], [0.25, 0.96]], width: 0.028 },
    // A star in a ring.
    { arc: [0.52, 0.59, 0.21, 0, 360], width: 0.026 },
    { line: Array.from({ length: 11 }, (_, i) => around([0.52, 0.59], i % 2 ? 0.065 : 0.16, 90 + i * 36)), width: 0.034, weight: 1.4, part: 'star' },
    // The clasp.
    { line: rounded(0.77, 0.51, 0.93, 0.67, 0.03), width: 0.034 },
  ],
  motion: [
    { kind: 'pulse', part: 'star', centre: [0.52, 0.59], seconds: 1.8, amount: 0.12 },
    { kind: 'sway', seconds: 5, degrees: 24 },
  ],
};
