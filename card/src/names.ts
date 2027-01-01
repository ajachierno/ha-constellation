/** The names of the devices, written beside their points on a sphere that people can look round. */
import type { Sight } from './core';
import { groupOfHub, HOME, SHARED_HUB, type DeviceMap } from './devicemap';
import { TEXT } from './strings';

/** How many names show at no zoom, and how many more for each step further in. */
const FEWEST = 14;
const PER_ZOOM = 34;
const MOST = 110;
/** The longest name, in characters. */
const LONGEST = 30;
/** Points further back than this have no name, and those up to `FRONT` have a fainter one. */
const BACK = 0.3;
const FRONT = 0.6;
const FONT = '-apple-system, "Segoe UI", Roboto, sans-serif';

/** What a point is called, or nothing for one that has no name. */
export function nameOf(map: DeviceMap | null, named: number): string {
  if (named === HOME) return TEXT.home;
  if (named === SHARED_HUB) return TEXT.sharedHub;
  const name = named >= 0 ? map?.names?.[named] : map?.groups?.[groupOfHub(named)];
  if (typeof name !== 'string') return '';
  const short = name.trim();
  return short.length > LONGEST ? `${short.slice(0, LONGEST - 1).trimEnd()}…` : short;
}

export type Label = { text: string; x: number; y: number; hub: boolean; alpha: number };

/**
 * Which names to write and where. The largest points come first, and a name that would lie over one already
 * written is left out, so more of them show the further in people go.
 */
export function pickLabels(
  sight: Sight,
  map: DeviceMap | null,
  width: number,
  height: number,
  widthOf: (text: string, hub: boolean) => number,
): Label[] {
  const { places, named, nodes } = sight;
  const most = Math.min(MOST, Math.round(FEWEST + PER_ZOOM * (sight.zoom - 1)));
  const order: number[] = [];
  for (let i = 0; i < nodes; i++) {
    const x = places[i * 4]!;
    const y = places[i * 4 + 1]!;
    if (x < 0 || x > width || y < 8 || y > height - 8 || !(places[i * 4 + 2]! > BACK)) continue;
    order.push(i);
  }
  // Home Assistant and the hubs, then the larger points, then the nearer ones.
  const rank = (i: number) => (named[i]! < 0 ? 1000 : 0) + places[i * 4 + 3]! * 4 + places[i * 4 + 2]!;
  order.sort((a, b) => rank(b) - rank(a) || a - b);

  const labels: Label[] = [];
  const taken: number[] = [];
  for (const i of order) {
    if (labels.length >= most) break;
    const hub = named[i]! < 0;
    const text = nameOf(map, named[i]!);
    if (!text) continue;
    const wide = widthOf(text, hub);
    const tall = hub ? 15 : 13;
    const gap = places[i * 4 + 3]! + 4;
    const px = places[i * 4]!;
    // To the right of the point, or to the left where that would run off the card.
    const left = px + gap + wide <= width - 2 ? px + gap : px - gap - wide;
    const top = places[i * 4 + 1]! - tall / 2;
    if (left < 2) continue;
    let clash = false;
    for (let k = 0; k < taken.length && !clash; k += 4) {
      clash = left < taken[k + 2]! && left + wide > taken[k]! && top < taken[k + 3]! && top + tall > taken[k + 1]!;
    }
    if (clash) continue;
    taken.push(left - 3, top - 1, left + wide + 3, top + tall + 1);
    const near = Math.min(1, (places[i * 4 + 2]! - BACK) / (FRONT - BACK));
    labels.push({ text, x: left, y: top + tall / 2, hub, alpha: sight.clear * (hub ? 1 : 0.55 + 0.45 * near) });
  }
  return labels;
}

/** Writes the names on a canvas that lies over the sphere. */
export function createNames(canvas: HTMLCanvasElement) {
  const context = canvas.getContext('2d');
  const fonts = { hub: `600 12px ${FONT}`, device: `11px ${FONT}` };
  const widths = new Map<string, number>();
  let width = 0;
  let height = 0;
  let colour = '225, 225, 225';
  let blank = true;
  const widthOf = (text: string, hub: boolean): number => {
    const key = (hub ? 'h' : 'd') + text;
    let wide = widths.get(key);
    if (wide === undefined && context) {
      context.font = hub ? fonts.hub : fonts.device;
      widths.set(key, (wide = context.measureText(text).width));
    }
    return wide ?? text.length * 6;
  };
  return {
    /** Fits the canvas, in CSS pixels, and takes the colour of the text as "red, green, blue". */
    resize(toWidth: number, toHeight: number, textColour: string): void {
      width = toWidth;
      height = toHeight;
      colour = textColour;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      context?.setTransform(dpr, 0, 0, dpr, 0, 0);
      blank = true;
    },
    draw(sight: Sight, map: DeviceMap | null): void {
      if (!context || !width || !height) return;
      const labels = sight.nodes ? pickLabels(sight, map, width, height, widthOf) : [];
      if (!labels.length && blank) return;
      context.clearRect(0, 0, width, height);
      blank = !labels.length;
      context.textBaseline = 'middle';
      for (const label of labels) {
        context.font = label.hub ? fonts.hub : fonts.device;
        // A dark edge keeps a name readable over the points behind it.
        context.lineWidth = 3;
        context.strokeStyle = `rgba(0, 0, 0, ${0.6 * label.alpha})`;
        context.strokeText(label.text, label.x, label.y);
        context.fillStyle = `rgba(${colour}, ${label.alpha})`;
        context.fillText(label.text, label.x, label.y);
      }
    },
  };
}
