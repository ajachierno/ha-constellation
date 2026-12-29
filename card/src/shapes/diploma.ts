import type { Shape } from './shape';

/** A certificate rolled up and tied with a ribbon. */
export const diploma: Shape = {
  id: 'diploma',
  label: 'Diploma',
  family: 'good news',
  keywords: ['diploma', 'diplomas', 'certificate', 'certificates', 'college degree', 'bachelors degree', 'masters degree', 'commencement', 'valedictorian', 'certification'],
  except: ['gift certificate', 'gift certificates', 'birth certificate', 'death certificate', 'marriage certificate', 'certificate of deposit', 'certificates of deposit', 'security certificate', 'ssl certificate'],
  outline: [
    // The roll, with its open end on the right.
    { line: [[0.1, 0.82], [0.88, 0.82]], width: 0.042 },
    { line: [[0.1, 0.5], [0.88, 0.5]], width: 0.042 },
    { arc: [0.1, 0.66, 0.065, 90, 270], ry: 0.16, width: 0.042 },
    { arc: [0.88, 0.66, 0.075, 0, 360], ry: 0.16, width: 0.036 },
    { arc: [0.88, 0.66, 0.032, 0, 300], ry: 0.08, width: 0.02 },
    // The ribbon round it, the bow and the tails.
    { line: [[0.45, 0.82], [0.45, 0.7]], width: 0.028 },
    { line: [[0.55, 0.82], [0.55, 0.7]], width: 0.028 },
    { line: [[0.5, 0.64], [0.37, 0.73], [0.29, 0.7], [0.29, 0.6], [0.37, 0.57], [0.5, 0.64]], width: 0.034 },
    { line: [[0.5, 0.64], [0.63, 0.73], [0.71, 0.7], [0.71, 0.6], [0.63, 0.57], [0.5, 0.64]], width: 0.034 },
    { line: [[0.48, 0.62], [0.3, 0.2], [0.38, 0.23], [0.43, 0.15], [0.5, 0.42]], width: 0.032 },
    { line: [[0.52, 0.62], [0.7, 0.2], [0.62, 0.23], [0.57, 0.15], [0.5, 0.42]], width: 0.032 },
  ],
  motion: { kind: 'rock', seconds: 3, degrees: 9 },
};
