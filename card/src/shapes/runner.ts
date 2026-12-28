import type { Shape } from './shape';

export const runner: Shape = {
  id: 'runner',
  label: 'Runner',
  family: 'good news',
  keywords: ['go for a run', 'morning run', 'evening run', 'jogging', 'jog', 'marathon', 'treadmill'],
  except: ['jog your memory', 'jog my memory'],
  outline: [
    { arc: [0.69, 0.86, 0.09, 0, 360], width: 0.045 },
    // The back, leaning in.
    { line: [[0.6, 0.71], [0.47, 0.42]], width: 0.06, weight: 1.4 },
    // The arms.
    { line: [[0.6, 0.71], [0.74, 0.53], [0.91, 0.61]], width: 0.05 },
    { line: [[0.6, 0.71], [0.39, 0.7], [0.29, 0.53]], width: 0.05 },
    // The legs.
    { line: [[0.47, 0.42], [0.69, 0.33], [0.63, 0.06], [0.73, 0.06]], width: 0.055 },
    { line: [[0.47, 0.42], [0.37, 0.2], [0.1, 0.2], [0.09, 0.28]], width: 0.055 },
    // The wind of it.
    { line: [[0.06, 0.8], [0.32, 0.8]], width: 0.026, part: 'wind1' },
    { line: [[0.04, 0.62], [0.2, 0.62]], width: 0.026, part: 'wind2' },
    { line: [[0.06, 0.44], [0.3, 0.44]], width: 0.026, part: 'wind3' },
 ],
  motion: [
    { kind: 'signal', parts: ['wind1', 'wind2', 'wind3'], seconds: 1.2, low: 0.2 },
    { kind: 'bob', seconds: 0.8, y: 0.025 },
 ],
};
