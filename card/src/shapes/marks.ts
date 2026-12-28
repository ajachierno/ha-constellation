/** How the parts of a shape act out a story: values that glide from mark to mark. */

/** A value at each of several times in seconds, in order. Before the first and after the last it stays put. */
export type Marks = readonly (readonly [at: number, value: number])[];

/** What one part does. Anything left out stays as it was drawn. */
export type Act = {
  /** How far it has moved from its place, in the unit square. */
  x?: Marks;
  y?: Marks;
  /** Degrees turned anticlockwise about `pivot`. */
  turn?: Marks;
  /** Its size from `pivot`, where 1 is as drawn. */
  wide?: Marks;
  high?: Marks;
  /** Its light, up to 1. */
  glow?: Marks;
  /** The middle of the square if left out. */
  pivot?: readonly [x: number, y: number];
};

/**
 * Follows the marks without a jump in value or speed. It stops at the ends and
 * wherever the value turns back, passes the rest without slowing, and never goes
 * beyond the marks on either side.
 */
export function glide(marks: Marks): (t: number) => number {
  const last = marks.length - 1;
  const slope = marks.slice(1).map(([at, value], i) => (value - marks[i]![1]) / (at - marks[i]![0]));
  const speeds = marks.map((_, i) => {
    const [before, after] = [slope[i - 1] ?? 0, slope[i] ?? 0];
    return before * after > 0 ? (2 * before * after) / (before + after) : 0;
  });
  return (t) => {
    if (t <= marks[0]![0]) return marks[0]![1];
    if (t >= marks[last]![0]) return marks[last]![1];
    let i = 0;
    while (t >= marks[i + 1]![0]) i += 1;
    const [from, a] = marks[i]!;
    const [to, b] = marks[i + 1]!;
    const span = to - from;
    const u = (t - from) / span;
    const v = 1 - u;
    return (
      a * v * v * (1 + 2 * u) + b * u * u * (1 + 2 * v) + span * u * v * (speeds[i]! * v - speeds[i + 1]! * u)
    );
  };
}
