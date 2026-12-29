import type { Piece, Shape, XY } from './shape';

/** A wavy line across, `up` from the middle of a strip at `y`. */
const wave = (y: number, up: number, from = 0, to = 40): XY[] =>
  Array.from({ length: to - from + 1 }, (_, i): XY => {
    const k = (from + i) / 40;
    return [0.05 + k * 0.9, y + up + 0.055 * Math.sin(k * Math.PI * 5)];
  });
const strip = (y: number): Piece[] => {
  const top = wave(y, 0.115);
  return [
    { line: [...top, ...wave(y, -0.115).reverse(), top[0]!], width: 0.042 },
    { line: wave(y, 0.045, 2, 38), width: 0.03 },
    { line: wave(y, -0.04, 2, 24), width: 0.03 },
  ];
};

export const bacon: Shape = {
  id: 'bacon',
  label: 'Bacon',
  family: 'home',
  keywords: ['bacon', 'bacon and eggs', 'strips of bacon', 'crispy bacon', 'turkey bacon'],
  except: ['bring home the bacon', 'save your bacon', 'kevin bacon'],
  outline: [...strip(0.71), ...strip(0.29)],
  motion: { kind: 'rock', seconds: 2.8, degrees: 9 },
};
