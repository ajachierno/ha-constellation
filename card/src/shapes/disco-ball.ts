import type { Piece, Shape, XY } from './shape';

const [CX, CY, RADIUS] = [0.5, 0.42, 0.36];
const ROWS = [-0.24, -0.08, 0.08, 0.24];
const half = (y: number) => Math.sqrt(RADIUS ** 2 - y ** 2);
/** The corner of a tile: `across` from -1 to 1 along the row's edge at height `y`. */
const on = (across: number, y: number): XY => [CX + across * half(y), CY + y];
/** A tile that catches the light. */
const lit = (left: number, right: number, bottom: number, top: number): Piece => ({
  fill: [on(left, bottom), on(right, bottom), on(right, top), on(left, top)],
  weight: 0.7,
});
/** A four-pointed glint. */
const glint = (x: number, y: number, size: number, part: string): Piece => ({
  line: Array.from({ length: 9 }, (_, i): XY => {
    const reach = i % 2 ? size * 0.28 : size;
    return [x + reach * Math.cos((i * Math.PI) / 4), y + reach * Math.sin((i * Math.PI) / 4)];
  }),
  width: 0.024,
  weight: 1.3,
  part,
});
const INNER = 0.36;
const OUTER = 0.75;

export const discoBall: Shape = {
  id: 'disco-ball',
  label: 'Disco ball',
  family: 'good news',
  keywords: ['disco', 'disco ball', 'disco lights', 'disco music', 'dance floor', 'dance party', 'nightclub', 'dancing'],
  outline: [
    { line: [[CX, 0.98], [CX, 0.84]], width: 0.026 },
    { line: [[0.44, 0.78], [0.44, 0.84], [0.56, 0.84], [0.56, 0.78]], width: 0.034 },
    { arc: [CX, CY, RADIUS, 0, 360], width: 0.042 },
    ...ROWS.map((y): Piece => ({ line: [on(-1, y), on(1, y)], width: 0.022 })),
    { arc: [CX, CY, RADIUS * INNER, 0, 360], ry: RADIUS, width: 0.022 },
    { arc: [CX, CY, RADIUS * OUTER, 0, 360], ry: RADIUS, width: 0.022 },
    lit(-OUTER, -INNER, 0.08, 0.24),
    lit(-INNER, INNER, -0.08, 0.08),
    lit(INNER, OUTER, 0.08, 0.24),
    lit(-OUTER, -INNER, -0.24, -0.08),
    lit(INNER, OUTER, -0.24, -0.08),
    glint(0.13, 0.83, 0.1, 'glint1'),
    glint(0.87, 0.86, 0.09, 'glint2'),
    glint(0.92, 0.13, 0.075, 'glint3'),
    glint(0.08, 0.13, 0.065, 'glint4'),
  ],
  motion: [
    { kind: 'signal', parts: ['glint1', 'glint3', 'glint2', 'glint4'], seconds: 2.8, low: 0.2 },
    { kind: 'sway', seconds: 5, degrees: 20 },
  ],
};
