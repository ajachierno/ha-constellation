/** The dashboard card: the sphere as a button, a line that says where the call is, and the settings for both. */
import type { CallPhase } from './callphase';
import { reasonOf, startCall, unavailableReason, type HomeAssistant } from './client';
import { createOrb, type Look, type Orb, type RGB } from './core';
import { VOLUMES, type Volume } from './sfx';
import { createSounds } from './sounds';
import { LINKS, MESSAGES, messageFor, PHASE_LABELS, SETTINGS, TEXT, type Message } from './strings';

/** For each size: the height of the sphere in pixels, and of the card in the dashboard's two units. */
const SIZES = {
  small: { height: 150, units: 4, rows: 3 },
  medium: { height: 230, units: 6, rows: 4 },
  large: { height: 340, units: 8, rows: 6 },
};
type Size = keyof typeof SIZES;

export type CardConfig = {
  type: string;
  title?: string;
  /** Red, green and blue, or any colour a style sheet can name. */
  accent?: RGB | string;
  size?: Size;
  shapes?: boolean;
  sounds?: Volume;
};
type Info = { configured: boolean; can_start: boolean };
/** A call from its first tap. `ready` is set once it was possible to talk. */
type Call = { stop: () => void; ready: boolean };

/** How long the sphere shows that something went wrong. The sentence stays until the next tap. */
export const ERROR_LOOK_MS = 6000;
/** Ends that are as they should be, so the sphere does not turn red. */
const CALM_ENDS = new Set(['user', 'silence', 'max_length', 'daily_limit', 'replaced']);
/** The theme's main colour, or Home Assistant's own. */
const THEME_COLOUR = 'var(--primary-color, rgb(3, 169, 244))';
const PLAIN: RGB = [3, 169, 244];

const STYLES = `
  :host { display: block; height: 100%; }
  [hidden] { display: none !important; }
  ha-card { display: flex; flex-direction: column; height: 100%; box-sizing: border-box; overflow: hidden; text-align: center; }
  h2 {
    margin: 0; padding: 12px 16px 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
    color: var(--ha-card-header-color, var(--primary-text-color)); font-size: 1.1em; font-weight: 500;
  }
  button {
    position: relative; flex: 1 1 var(--stage); min-height: 80px; width: 100%; margin: 0; padding: 0; border: 0;
    border-radius: var(--ha-card-border-radius, 12px); background: none; color: inherit; font: inherit; cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  button:disabled { cursor: default; }
  button:focus-visible { outline: 2px solid var(--primary-color); outline-offset: -4px; }
  canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
  p { margin: 0; padding: 0 16px 14px; color: var(--primary-text-color); line-height: 1.35; }
  p.quiet { color: var(--secondary-text-color); }
  a { padding: 0 16px 14px; margin-top: -8px; color: var(--primary-color); }
`;
const BODY = `<style>${STYLES}</style>
  <ha-card><h2 hidden></h2><button type="button"></button><p aria-live="polite"></p><a hidden></a></ha-card>
  <span class="probe" hidden></span>`;

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

export class ConstellationCard extends HTMLElement {
  static getStubConfig(): Partial<CardConfig> {
    return {};
  }

  /** The visual editor. The defaults only say what an option does while it is left out. */
  static getConfigForm() {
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
      ] as const,
      computeLabel: ({ name }: { name: 'title' | 'accent' | 'size' | 'shapes' | 'sounds' }) => SETTINGS[name],
      /** An error here makes the dashboard offer its code editor. */
      assertConfig({ accent }: CardConfig): void {
        if (typeof accent === 'string') throw new Error(SETTINGS.accentByName);
      },
    };
  }

  private config: CardConfig = { type: '' };
  private home: HomeAssistant | undefined;
  private inEditor = false;
  /** What Home Assistant says about calls, or null while that is not known. */
  private info: Info | null = null;
  private asked = false;

  private call: Call | null = null;
  private phase: CallPhase | null = null;
  private message: Message | null = null;
  private failed = false;
  private calmDown: ReturnType<typeof setTimeout> | undefined;

  private orb: Orb | null = null;
  private sounds: ReturnType<typeof createSounds> | null = null;
  private motion: MediaQueryList | undefined;
  private observers: { disconnect(): void }[] = [];
  private size = { width: 0, height: 0 };
  private inView = true;

  private readonly titleLine: HTMLElement;
  private readonly button: HTMLButtonElement;
  private readonly line: HTMLElement;
  private readonly link: HTMLAnchorElement;
  private readonly probe: HTMLElement;

  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = BODY;
    this.titleLine = root.querySelector('h2')!;
    this.button = root.querySelector('button')!;
    this.line = root.querySelector('p')!;
    this.link = root.querySelector('a')!;
    this.probe = root.querySelector('.probe')!;
    this.button.addEventListener('click', () => this.safely(() => this.tap()));
    this.link.addEventListener('click', (event) => this.safely(() => this.follow(event)));
  }

  // What the dashboard calls

  setConfig(config: CardConfig): void {
    const { size, sounds } = config;
    const sizes = Object.keys(SIZES);
    if (size !== undefined && !sizes.includes(size)) throw new Error(SETTINGS.notOneOf('size', sizes));
    if (sounds !== undefined && !VOLUMES.includes(sounds)) throw new Error(SETTINGS.notOneOf('sounds', VOLUMES));
    this.safely(() => {
      const before = this.config;
      this.config = { ...config };
      if (config.sounds !== before.sounds) this.dropSounds();
      if (this.isConnected) {
        // Whether shapes form is fixed when the sphere is made.
        if (config.shapes !== before.shapes) this.showOrb();
        else if (!same(config.accent, before.accent)) this.orb?.setAccent(this.accent());
      }
      this.render();
    });
  }

  set hass(hass: HomeAssistant) {
    this.safely(() => {
      const before = this.home;
      this.home = hass;
      this.ask();
      if (before && (before.themes !== hass.themes || before.selectedTheme !== hass.selectedTheme)) {
        // The page takes on the new theme after this.
        requestAnimationFrame(() => this.safely(() => this.orb?.setAccent(this.accent())));
      }
    });
  }

  get preview(): boolean {
    return this.inEditor;
  }
  /** Set in the card picker and while the dashboard is being edited. */
  set preview(value: boolean) {
    this.safely(() => {
      this.inEditor = value;
      // Taps do nothing from now on, so nobody could hang up.
      if (value) this.call?.stop();
      this.ask();
      this.render();
    });
  }

  getCardSize(): number {
    return SIZES[this.config.size ?? 'medium'].units;
  }

  getGridOptions() {
    return { columns: 6, rows: SIZES[this.config.size ?? 'medium'].rows, min_columns: 3, min_rows: 3 };
  }

  connectedCallback(): void {
    this.safely(() => {
      this.motion = window.matchMedia('(prefers-reduced-motion: reduce)');
      this.motion.addEventListener('change', this.onMotion);
      document.addEventListener('visibilitychange', this.onVisible);
      this.showOrb();
      const size = new ResizeObserver((entries) => {
        this.size = entries.at(-1)!.contentRect;
        this.fit();
      });
      const view = new IntersectionObserver((entries) => {
        this.inView = entries.at(-1)!.isIntersecting;
        this.fit();
      });
      this.observers = [size, view];
      size.observe(this.button);
      view.observe(this.button);
      this.askAgain();
      this.render();
    });
  }

  disconnectedCallback(): void {
    this.safely(() => {
      this.call?.stop();
      this.motion?.removeEventListener('change', this.onMotion);
      document.removeEventListener('visibilitychange', this.onVisible);
      for (const observer of this.observers) observer.disconnect();
      this.observers = [];
      this.inView = true;
      clearTimeout(this.calmDown);
      this.failed = false;
      this.dropSounds();
      this.dropOrb();
    });
  }

  // Calls

  private tap(): void {
    if (this.inEditor || !this.home) return;
    if (this.call) this.call.stop();
    else if (!this.obstacle()) this.start(this.home);
  }

  private start(hass: HomeAssistant): void {
    const stop = new AbortController();
    const call: Call = { stop: () => stop.abort(), ready: false };
    this.call = call;
    this.message = null;
    this.calm();
    const { sounds = 'low' } = this.config;
    if (sounds !== 'off') this.sounds ??= createSounds(sounds, () => this.motion?.matches ?? false);
    this.sounds?.allow();
    const mine = (work: () => void) => {
      if (this.call === call) this.safely(work);
    };
    void startCall(
      hass,
      {
        onState: (phase) => mine(() => this.showPhase(call, phase)),
        onWords: () => {},
        onShape: (id) => mine(() => this.showShape(id)),
        onMeters: (meters) => mine(() => this.orb?.setMeters(meters)),
        onEnded: (reason) => mine(() => this.over(call, reason)),
      },
      stop.signal,
    ).then((hangUp) => (call.stop = hangUp));
  }

  private showPhase(call: Call, phase: CallPhase): void {
    this.phase = phase;
    this.sounds?.phase(phase);
    if (phase === 'ready' && !call.ready) {
      call.ready = true;
      this.sounds?.call('ready');
    }
    this.render();
  }

  private showShape(id: string | null): void {
    // A sphere that is out of view forms nothing.
    if (id !== null && (this.config.shapes === false || !this.inView)) return;
    this.orb?.showShape(id);
    this.sounds?.shape(id);
  }

  private over(call: Call, reason: string): void {
    this.call = null;
    this.phase = null;
    this.sounds?.phase(null);
    if (call.ready) this.sounds?.call('ended');
    // These two stay true until someone changes the settings, so they take the place of the button's offer.
    if (reason === 'not_configured') this.info = { configured: false, can_start: false };
    else if (reason === 'not_allowed') this.info = { configured: true, can_start: false };
    else if (reason !== 'user') this.message = messageFor(reason);
    if (reason !== 'user' && !(call.ready && CALM_ENDS.has(reason))) {
      this.failed = true;
      this.calmDown = setTimeout(() => {
        this.calm();
        this.render();
      }, ERROR_LOOK_MS);
    }
    this.render();
  }

  private calm(): void {
    clearTimeout(this.calmDown);
    this.failed = false;
  }

  // What the card knows

  /** Asks once whether this user can call. */
  private ask(): void {
    if (this.asked || this.inEditor || !this.home) return;
    this.asked = true;
    this.home.callWS<Info>({ type: 'constellation/info' }).then(
      (info) => this.learn(info),
      (error) => {
        // With any other error a tap finds out what is wrong.
        if (reasonOf(error) === 'not_configured') this.learn({ configured: false, can_start: false });
        else this.asked = false;
      },
    );
  }
  private learn(info: Info): void {
    this.info = info;
    this.safely(() => this.render());
  }
  /** Asks once more if the last answer was a no, as someone may have changed the settings since. */
  private askAgain(): void {
    if (this.info && !this.info.can_start) this.asked = false;
    this.ask();
  }

  /** Why a tap would lead nowhere, or null. */
  private obstacle(): Message | null {
    if (this.inEditor) return null;
    if (this.info && !this.info.configured) return MESSAGES.not_configured!;
    if (this.info && !this.info.can_start) return MESSAGES.not_allowed!;
    const reason = unavailableReason();
    return reason && MESSAGES[reason]!;
  }

  // What the card shows

  private render(): void {
    const obstacle = this.call ? null : this.obstacle();
    const message = this.call || this.inEditor ? null : (obstacle ?? this.message);
    this.style.setProperty('--stage', `${SIZES[this.config.size ?? 'medium'].height}px`);
    this.titleLine.textContent = this.config.title ?? '';
    this.titleLine.hidden = !this.config.title;
    this.button.disabled = this.inEditor || !!obstacle;
    this.button.setAttribute('aria-label', this.call ? TEXT.end : TEXT.start);
    this.say(this.call ? PHASE_LABELS[this.phase ?? 'connecting'] : (message?.text ?? TEXT.idle));
    this.line.classList.toggle('quiet', !this.call && !message);
    this.showLink(message);
    this.orb?.setLook(this.look());
  }

  /** Only touches the line when it changes, or a screen reader would say it again. */
  private say(text: string): void {
    if (this.line.textContent !== text) this.line.textContent = text;
  }

  private look(): Look {
    if (this.call) return this.phase ?? 'connecting';
    return this.failed && !this.inEditor ? 'error' : 'idle';
  }

  private showLink(message: Message | null): void {
    const link = message?.link && LINKS[message.link];
    this.link.hidden = !link || (link.inside && this.home?.user?.is_admin === false);
    if (!link) return;
    this.link.textContent = link.label;
    this.link.href = link.href;
    this.link.target = link.inside ? '' : '_blank';
    this.link.rel = link.inside ? '' : 'noopener noreferrer';
  }

  /** Goes to a page of Home Assistant without loading everything again. */
  private follow(event: MouseEvent): void {
    const path = this.link.getAttribute('href')!;
    if (!path.startsWith('/') || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    history.pushState(null, '', path);
    window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } }));
  }

  // The sphere

  private showOrb(): void {
    this.dropOrb();
    // A canvas serves one sphere only.
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    this.button.replaceChildren(canvas);
    this.orb = createOrb(canvas, {
      accent: this.accent(),
      reducedMotion: this.motion?.matches ?? false,
      shapes: this.config.shapes !== false,
    });
    if (this.observers.length) this.fit();
  }

  private dropOrb(): void {
    this.button.replaceChildren();
    this.orb?.dispose();
    this.orb = null;
  }

  private dropSounds(): void {
    this.sounds?.dispose();
    this.sounds = null;
  }

  /** The sphere rests while it has no size, which is also how it is told that nobody can see it. */
  private fit(): void {
    const { width, height } = this.inView ? this.size : { width: 0, height: 0 };
    this.orb?.resize(width, height);
  }

  private accent(): RGB {
    const { accent } = this.config;
    if (Array.isArray(accent) && accent.length === 3 && accent.every(Number.isFinite)) return [...accent];
    // The browser turns any colour it knows into numbers, and leaves the style empty for one it doesn't.
    const { style } = this.probe;
    style.color = '';
    if (typeof accent === 'string') style.color = accent;
    if (!style.color) style.color = THEME_COLOUR;
    const parts = /^rgba?\(([^)]+)\)$/.exec(getComputedStyle(this.probe).color)?.[1]?.split(/[ ,/]+/).map(Number);
    return parts && parts.length >= 3 ? [parts[0]!, parts[1]!, parts[2]!] : PLAIN;
  }

  private readonly onMotion = () =>
    this.safely(() => {
      this.showOrb();
      this.render();
    });

  private readonly onVisible = () =>
    this.safely(() => {
      if (document.hidden) return;
      this.askAgain();
      this.render();
    });

  /** An error in here must not reach the dashboard, which would put its own error in place of the card. */
  private safely(work: () => void): void {
    try {
      work();
    } catch (error) {
      console.error('constellation-card:', error);
      // Nobody may be left in a call that can no longer be seen.
      const { call } = this;
      this.call = null;
      call?.stop();
      this.message = MESSAGES.broken!;
      this.say(this.message.text);
    }
  }
}
