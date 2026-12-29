import type { Shape } from './shape';

/** A ballot with a tick on it, going into the box. */
export const ballotBox: Shape = {
  id: 'ballot-box',
  label: 'Ballot box',
  family: 'data',
  keywords: ['ballot', 'ballots', 'election', 'elections', 'election day', 'election results', 'vote', 'votes', 'voted', 'voting', 'voter', 'voters', 'polling place'],
  outline: [
    { line: [[0.08, 0.05], [0.08, 0.42], [0.92, 0.42], [0.92, 0.05], [0.08, 0.05]], width: 0.048 },
    { line: [[0.08, 0.42], [0.2, 0.58], [0.27, 0.58]], width: 0.042 },
    { line: [[0.73, 0.58], [0.8, 0.58], [0.92, 0.42]], width: 0.042 },
    // The slot.
    { line: [[0.23, 0.5], [0.77, 0.5]], width: 0.036 },
    { line: [[0.31, 0.53], [0.31, 0.95], [0.69, 0.95], [0.69, 0.53]], width: 0.038, part: 'ballot' },
    { line: [[0.4, 0.74], [0.47, 0.66], [0.61, 0.85]], width: 0.042, weight: 1.3, part: 'ballot' },
    // A label on the front.
    { line: [[0.34, 0.24], [0.66, 0.24]], width: 0.032 },
  ],
  motion: { kind: 'shift', part: 'ballot', seconds: 3.4, y: -0.1 },
};
