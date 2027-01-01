/** The settings of the card, and the form that the dashboard's visual editor makes of them. */
import type { RGB } from './core';
import { VOLUMES, type Volume } from './sfx';
import { SETTINGS } from './strings';

/** For each size: the height of the sphere in pixels, and of the card in the dashboard's two units. */
export const SIZES = {
  small: { height: 150, units: 4, rows: 3 },
  medium: { height: 230, units: 6, rows: 4 },
  large: { height: 340, units: 8, rows: 6 },
  xlarge: { height: 600, units: 13, rows: 10 },
};
export type Size = keyof typeof SIZES;
/** What a card can draw its sphere from. `auto` is what is set for the integration. */
export const SPHERES = ['auto', 'integration', 'room', 'network', 'paths'] as const;
export type Sphere = (typeof SPHERES)[number];
export const BACKGROUNDS = ['black', 'theme'] as const;
export type Background = (typeof BACKGROUNDS)[number];

export type CardConfig = {
  type: string;
  title?: string;
  /** Red, green and blue, or any colour a style sheet can name. */
  accent?: RGB | string;
  size?: Size;
  shapes?: boolean;
  sounds?: Volume;
  /** Black, or the colour the theme gives a card. */
  background?: Background;
  /** Lets people zoom in on the sphere and turn it, and writes the names of the devices beside the points. */
  explore?: boolean;
  /** Draws this card's sphere from something other than what is set for the integration. */
  sphere?: Sphere;
};

/** Throws for a size or a volume that there is not, which the dashboard shows in place of the card. */
export function checkConfig({ size, sounds, background, sphere }: CardConfig): void {
  const sizes = Object.keys(SIZES);
  if (size !== undefined && !sizes.includes(size)) throw new Error(SETTINGS.notOneOf('size', sizes));
  if (sounds !== undefined && !VOLUMES.includes(sounds)) throw new Error(SETTINGS.notOneOf('sounds', VOLUMES));
  if (background !== undefined && !BACKGROUNDS.includes(background)) throw new Error(SETTINGS.notOneOf('background', BACKGROUNDS));
  if (sphere !== undefined && !SPHERES.includes(sphere)) throw new Error(SETTINGS.notOneOf('sphere', SPHERES));
}

/** The visual editor. The defaults only say what an option does while it is left out. */
export function configForm() {
  const choice = (labels: Record<string, string>) => ({
    select: { mode: 'dropdown', options: Object.entries(labels).map(([value, label]) => ({ value, label })) },
  });
  return {
    schema: [
      { name: 'title', selector: { text: {} } },
      { name: 'accent', selector: { color_rgb: {} } },
      { name: 'size', default: 'medium', selector: choice(SETTINGS.sizes) },
      { name: 'shapes', default: true, selector: { boolean: {} } },
      { name: 'sounds', default: 'low', selector: choice(SETTINGS.volumes) },
      { name: 'background', default: 'black', selector: choice(SETTINGS.backgrounds) },
      { name: 'explore', default: false, selector: { boolean: {} } },
      { name: 'sphere', default: 'auto', selector: choice(SETTINGS.spheres) },
    ] as const,
    computeLabel: ({ name }: { name: 'title' | 'accent' | 'size' | 'shapes' | 'sounds' | 'background' | 'explore' | 'sphere' }) => SETTINGS[name],
    /** An error here makes the dashboard offer its code editor. */
    assertConfig({ accent }: CardConfig): void {
      if (typeof accent === 'string') throw new Error(SETTINGS.accentByName);
    },
  };
}
