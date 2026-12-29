import type { Shape } from './shape';

export const mixer: Shape = {
  id: 'mixer',
  label: 'Stand mixer',
  family: 'home',
  keywords: ['stand mixer', 'stand mixers', 'hand mixer', 'electric mixer', 'dough', 'cake batter', 'pancake batter', 'knead', 'kneading', 'whipped cream'],
  except: ['play dough', 'whisk you away'],
  outline: [
    // The head, reaching over the bowl.
    { line: [[0.93, 0.68], [0.95, 0.78], [0.93, 0.89], [0.86, 0.95], [0.3, 0.92], [0.14, 0.88], [0.08, 0.8], [0.1, 0.73], [0.18, 0.69], [0.93, 0.68]], width: 0.046 },
    { line: [[0.2, 0.8], [0.72, 0.81]], width: 0.022 },
    // The column and the foot.
    { line: [[0.7, 0.68], [0.71, 0.4], [0.74, 0.14]], width: 0.042 },
    { line: [[0.92, 0.68], [0.93, 0.1], [0.89, 0.05], [0.1, 0.05], [0.07, 0.1], [0.12, 0.14], [0.74, 0.14]], width: 0.046 },
    // The bowl, and the whisk that turns in it.
    { line: [[0.07, 0.48], [0.65, 0.48]], width: 0.036 },
    { line: [[0.09, 0.48], [0.12, 0.31], [0.2, 0.2], [0.28, 0.14]], width: 0.042 },
    { line: [[0.63, 0.48], [0.6, 0.31], [0.52, 0.2], [0.44, 0.14]], width: 0.042 },
    { line: [[0.36, 0.69], [0.36, 0.58]], width: 0.04 },
    { line: [[0.36, 0.58], [0.27, 0.44], [0.27, 0.34], [0.36, 0.26], [0.45, 0.34], [0.45, 0.44], [0.36, 0.58]], width: 0.024, part: 'whisk' },
    { line: [[0.36, 0.58], [0.36, 0.26]], width: 0.02, part: 'whisk' },
  ],
  motion: { kind: 'bob', part: 'whisk', seconds: 0.9, x: 0.04 },
};
