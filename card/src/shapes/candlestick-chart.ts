import type { Piece, Shape } from './shape';

/** One candle: its middle, the ends of its wick, the ends of its body, and whether the price fell. */
const candles = (
  [
    [0.12, 0.06, 0.15, 0.4, 0.5, false],
    [0.31, 0.2, 0.3, 0.46, 0.58, true],
    [0.5, 0.26, 0.36, 0.64, 0.75, false],
    [0.69, 0.4, 0.5, 0.65, 0.77, true],
    [0.88, 0.47, 0.57, 0.86, 0.96, false],
  ] as const
).flatMap(([x, low, bottom, top, high, fell], i): Piece[] => {
  const part = `candle${i + 1}`;
  const body = [[x - 0.065, bottom], [x - 0.065, top], [x + 0.065, top], [x + 0.065, bottom], [x - 0.065, bottom]] as const;
  return [
    { line: [[x, low], [x, bottom]], width: 0.028, part },
    { line: body, width: 0.032, part },
    { line: [[x, top], [x, high]], width: 0.028, part },
    ...(fell ? [{ fill: body.slice(0, 4), part }] : []),
  ];
});

export const candlestickChart: Shape = {
  id: 'candlestick-chart',
  label: 'Candlestick chart',
  family: 'money',
  keywords: ['candlestick chart', 'candlesticks', 'stock market', 'stock markets', 'stock chart', 'stocks', 'day trading', 'wall street', 'futures'],
  weak: ['trading', 'market', 'markets'],
  outline: candles,
  motion: { kind: 'signal', parts: ['candle1', 'candle2', 'candle3', 'candle4', 'candle5'], seconds: 3.4, low: 0.35 },
};
