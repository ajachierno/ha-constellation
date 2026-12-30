/** How the sphere fits the canvas it is drawn in, which it has to itself. */
import type { Box } from './ambient';

/** Below this width the ambient field keeps to its fewest points. */
export const NARROW_PX = 700;
/** Pixels over which the points of the field fade in from an edge. */
const EDGE_PX = 28;
/** The sphere's radius as a share of the shorter side. The widest scene still fits. */
const SHARE = 0.32;
/** With a sphere smaller than this the drifting points show more, up to this many times. They stay fainter than the sphere's. */
const FIELD_FULL_PX = 260;
const MOST_FIELD = 1.7;

export type Fit = {
  /** The sphere's radius in pixels. */
  radius: number;
  /** Where the ambient field may go, and how far in from its edges the points fade, in sphere radii. */
  box: Box;
  edge: number;
  /** The size of a point against its size in a large canvas, so that a small shape is not a blur. */
  dot: number;
  /** How much more the drifting points show than in a large canvas, where there are many and each is larger. */
  field: number;
  /** Their size against their size in a large canvas. They shrink less than the sphere's. */
  fieldDot: number;
  sparse: boolean;
};

export function fitFor(width: number, height: number): Fit {
  const radius = Math.min(width, height) * SHARE;
  const across = width / 2 / radius;
  const up = height / 2 / radius;
  return {
    radius,
    box: { left: -across, right: across, bottom: -up, top: up },
    edge: EDGE_PX / radius,
    dot: Math.min(1, Math.max(0.6, radius / 200)),
    field: Math.min(MOST_FIELD, Math.max(1, FIELD_FULL_PX / radius)),
    fieldDot: Math.min(1, Math.max(0.9, radius / 200)),
    sparse: width < NARROW_PX,
  };
}
