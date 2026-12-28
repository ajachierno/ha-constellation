import type { Shape } from './shape';

export const windowPane: Shape = {
  id: 'window',
  label: 'Window',
  family: 'home',
  keywords: ['window is open', 'windows are open', 'window is closed', 'windows are closed', 'open window', 'close the window', 'close the windows', 'window pane', 'window sill'],
  // As often a stretch of time, or what a computer runs.
  weak: ['window', 'windows'],
  except: ['time window'],
  outline: [
    { line: [[0.14, 0.17], [0.14, 0.95], [0.86, 0.95], [0.86, 0.17]], width: 0.055 },
    { line: [[0.5, 0.95], [0.5, 0.17]], width: 0.04 },
    { line: [[0.14, 0.56], [0.86, 0.56]], width: 0.04 },
    // The sill.
    { line: [[0.04, 0.17], [0.96, 0.17], [0.96, 0.07], [0.04, 0.07], [0.04, 0.17]], width: 0.04 },
    // Light across the glass.
    { line: [[0.23, 0.68], [0.41, 0.86]], width: 0.026, part: 'glint' },
    { line: [[0.32, 0.66], [0.42, 0.76]], width: 0.026, part: 'glint' },
    { line: [[0.59, 0.29], [0.77, 0.47]], width: 0.026, part: 'glint' },
    { line: [[0.68, 0.27], [0.78, 0.37]], width: 0.026, part: 'glint' },
  ],
  motion: [
    { kind: 'sway', seconds: 7, degrees: 26 },
    { kind: 'signal', parts: ['glint'], seconds: 3.4, low: 0.3 },
  ],
};
