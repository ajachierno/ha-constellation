import type { Piece, Shape } from './shape';

const drops = [0.24, 0.37, 0.5, 0.63, 0.76].map((x, i): Piece => {
  const top = i % 2 ? 0.7 : 0.78;
  return { line: [[x, top], [x, top - 0.08]], width: 0.028, weight: 1.3, part: `drop${i}` };
});

export const carWash: Shape = {
  id: 'car-wash',
  label: 'Car wash',
  family: 'travel',
  keywords: ['car wash', 'car washes', 'at the car wash', 'washing the car', 'clean the car', 'cleaning the car', 'car needs a wash', 'wash your car', 'car detailing', 'car wax'],
  outline: [
    // The arch the car drives under.
    { line: [[0.04, 0.05], [0.04, 0.95], [0.96, 0.95], [0.96, 0.05]], width: 0.045 },
    { line: [[0.12, 0.05], [0.12, 0.85], [0.88, 0.85], [0.88, 0.05]], width: 0.022 },
    ...drops,
    // The car from the front.
    { line: [[0.27, 0.36], [0.35, 0.54], [0.65, 0.54], [0.73, 0.36]], width: 0.035 },
    { line: [[0.23, 0.36], [0.77, 0.36], [0.77, 0.14], [0.23, 0.14], [0.23, 0.36]], width: 0.04 },
    { line: [[0.27, 0.13], [0.27, 0.05], [0.36, 0.05], [0.36, 0.13]], width: 0.03 },
    { line: [[0.64, 0.13], [0.64, 0.05], [0.73, 0.05], [0.73, 0.13]], width: 0.03 },
    { arc: [0.32, 0.26, 0.04, 0, 360], width: 0.025 },
    { arc: [0.68, 0.26, 0.04, 0, 360], width: 0.025 },
    { line: [[0.43, 0.24], [0.57, 0.24]], width: 0.025 },
  ],
  motion: { kind: 'fall', parts: ['drop0', 'drop3', 'drop1', 'drop4', 'drop2'], seconds: 1.8, distance: 0.08 },
};
