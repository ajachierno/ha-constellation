/** The dashboard card: the sphere as a button, a line that says where the call is, and the settings for both. */
import type { CallPhase } from './callphase';
import { reasonOf, startCall, unavailableReason, type HomeAssistant } from './client';
import { checkConfig, configForm, SIZES, type CardConfig } from './config';
import { createOrb, type Look, type Meters, type Orb, type RGB, type Sight } from './core';
import { PROTOCOL_COLOURS, protocolsOf, type DeviceMap } from './devicemap';
import { createNames } from './names';
import { createSounds } from './sounds';
import { LINKS, MESSAGES, messageFor, PHASE_LABELS, PROTOCOLS, TEXT, type Message } from './strings';

/** `sphere` is what to draw the sphere from: the home's devices, or null for points that stand for nothing. */
type Info = { configured: boolean; can_start: boolean; sphere?: DeviceMap | null };
/** A call from its first tap. `ready` is set once it was possible to talk. */
type Call = { stop: () => void; ready: boolean };

/** How long the sphere shows that something went wrong. The sentence stays until the next tap. */
export const ERROR_LOOK_MS = 6000;
/** How often the card asks again while the answer is that no call is possible, or there is none. */
export const ASK_AGAIN_MS = 30_000;
/** Ends that are as they should be, so the sphere does not turn red. */
const CALM_ENDS = new Set(['user', 'silence', 'max_length', 'daily_limit', 'replaced']);
/** The theme's main colour, or Home Assistant's own. */
const THEME_COLOUR = 'var(--primary-color, rgb(3, 169, 244))';
const PLAIN: RGB = [3, 169, 244];
/** A pointer that has moved this many pixels is turning the sphere, and what follows is no tap. */
const DRAG_PX = 5;
/** How much one notch of a mouse wheel zooms, as the power of e for each pixel scrolled. */
const WHEEL_ZOOM = 0.0016;

const STYLES = `
  :host { display: block; height: 100%; }
  [hidden] { display: none !important; }
  ha-card { display: flex; flex-direction: column; height: 100%; box-sizing: border-box; overflow: hidden; text-align: center; }
  ha-card.black {
    background: #000; --card-background-color: #000; --primary-text-color: #e1e1e1; --secondary-text-color: #9b9b9b;
    --ha-card-header-color: #e1e1e1; --divider-color: #3a3a3a;
  }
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
  canvas.names { pointer-events: none; }
  button.explore { cursor: grab; touch-action: pan-y; }
  button.explore.zoomed { touch-action: none; }
  button.explore.held { cursor: grabbing; }
  .pill {
    position: absolute; left: 50%; bottom: 6px; transform: translateX(-50%); display: inline-flex; align-items: center; gap: 6px;
    padding: 5px 14px 5px 10px; border: 1px solid var(--primary-color); border-radius: 999px; white-space: nowrap;
    background: var(--primary-color); color: var(--text-primary-color, #fff); font-size: 0.95em; font-weight: 500; line-height: 1.3;
  }
  .pill.on { background: var(--card-background-color, transparent); color: var(--primary-text-color); border-color: var(--divider-color, currentColor); }
  .pill svg { width: 18px; height: 18px; fill: currentColor; flex: none; }
  button:hover:not(:disabled) .pill { filter: brightness(1.1); }
  .legend {
    display: flex; flex-wrap: wrap; justify-content: center; gap: 2px 12px; padding: 0 16px 6px;
    color: var(--secondary-text-color); font-size: 0.8em; line-height: 1.4;
  }
  .legend span { display: inline-flex; align-items: center; gap: 5px; white-space: nowrap; }
  .legend i { width: 8px; height: 8px; border-radius: 50%; flex: none; }
  p { margin: 0; padding: 0 16px 14px; color: var(--primary-text-color); line-height: 1.35; }
  p.quiet { color: var(--secondary-text-color); }
  a { padding: 0 16px 14px; margin-top: -8px; color: var(--primary-color); }
`;
/** A microphone, and a square for stopping. */
const MIC = '<svg viewBox="0 0 24 24"><path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11z"/></svg>';
const STOP = '<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>';
const BODY = `<style>${STYLES}</style>
  <ha-card><h2 hidden></h2><button type="button"></button><div class="legend" hidden></div><p aria-live="polite"></p><a hidden></a></ha-card>
  <span class="probe" hidden></span>`;

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

export class ConstellationCard extends HTMLElement {
  static getStubConfig(): Partial<CardConfig> {
    return {};
  }

  static getConfigForm = configForm;

  private config: CardConfig = { type: '' };
  private home: HomeAssistant | undefined;
  private inEditor = false;
  /** What Home Assistant says about calls, or null while that is not known. */
  private info: Info | null = null;
  /** What the sphere is drawn from, as last heard. */
  private map: DeviceMap | null = null;
  private asking = false;
  private askLater: ReturnType<typeof setTimeout> | undefined;

  private call: Call | null = null;
  private phase: CallPhase | null = null;
  private message: Message | null = null;
  private meters: Meters | null = null;
  private failed = false;
  private calmDown: ReturnType<typeof setTimeout> | undefined;

  private orb: Orb | null = null;
  private sounds: ReturnType<typeof createSounds> | null = null;
  private motion: MediaQueryList | undefined;
  private observers: { disconnect(): void }[] = [];
  private size = { width: 0, height: 0 };
  private inView = true;
  /** The names beside the points, on a sphere that can be looked round. */
  private names: ReturnType<typeof createNames> | null = null;
  /** The pointers now down on the sphere, and where each last was. */
  private readonly pointers = new Map<number, { x: number; y: number }>();
  /** How far the pointer has gone since it came down, and whether that made it a drag. */
  private dragged = 0;
  private wasDrag = false;
  private zoomed = false;

  private readonly titleLine: HTMLElement;
  private readonly button: HTMLButtonElement;
  private readonly pill: HTMLElement;
  private pillShows = '';
  /** Which colour on the sphere is which network. */
  private readonly legend: HTMLElement;
  private legendShows = '';
  private readonly line: HTMLElement;
  private readonly link: HTMLAnchorElement;
  private readonly probe: HTMLElement;

  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = BODY;
    this.titleLine = root.querySelector('h2')!;
    this.button = root.querySelector('button')!;
    // The whole sphere is the button. This shows that it is one, and what a tap does.
    this.pill = document.createElement('span');
    this.pill.className = 'pill';
    this.pill.setAttribute('aria-hidden', 'true');
    this.button.append(this.pill);
    this.legend = root.querySelector('.legend')!;
    this.line = root.querySelector('p')!;
    this.link = root.querySelector('a')!;
    this.probe = root.querySelector('.probe')!;
    this.button.addEventListener('click', () => this.safely(() => this.tap()));
    this.button.addEventListener('pointerdown', (event) => this.safely(() => this.pointerDown(event)));
    this.button.addEventListener('pointermove', (event) => this.safely(() => this.pointerMove(event)));
    for (const type of ['pointerup', 'pointercancel'] as const) {
      this.button.addEventListener(type, (event) => this.safely(() => this.pointerUp(event)));
    }
    this.button.addEventListener('wheel', (event) => this.safely(() => this.wheel(event)), { passive: false });
    this.link.addEventListener('click', (event) => this.safely(() => this.follow(event)));
  }

  // What the dashboard calls

  setConfig(config: CardConfig): void {
    checkConfig(config);
    this.safely(() => {
      const before = this.config;
      this.config = { ...config };
      if (config.sounds !== before.sounds) {
        this.dropSounds();
        if (this.call) this.readySounds();
      }
      if (!config.explore !== !before.explore || this.sphere(config) !== this.sphere(before)) {
        // The names come with the map, which is asked for again.
        this.info = null;
        this.pointers.clear();
        this.ask();
      }
      if (this.isConnected) {
        // Whether shapes form, and whether names are written, is fixed when the sphere is made.
        if (config.shapes !== before.shapes || !config.explore !== !before.explore) this.showOrb();
        else if (!same(config.accent, before.accent)) this.orb?.setAccent(this.accent());
      }
      this.render();
    });
  }

  set hass(hass: HomeAssistant) {
    this.safely(() => {
      const before = this.home;
      this.home = hass;
      if (before?.connection !== hass.connection) {
        before?.connection.removeEventListener('ready', this.onReady);
        if (this.isConnected) hass.connection.addEventListener('ready', this.onReady);
        this.ask();
      }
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
      if (value === this.inEditor) return;
      this.inEditor = value;
      clearTimeout(this.askLater);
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
      this.home?.connection.addEventListener('ready', this.onReady);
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
      this.ask();
      this.render();
    });
  }

  disconnectedCallback(): void {
    this.safely(() => {
      this.call?.stop();
      clearTimeout(this.askLater);
      this.home?.connection.removeEventListener('ready', this.onReady);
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
    // The end of a drag is no tap.
    const drag = this.wasDrag;
    this.wasDrag = false;
    if (drag || this.inEditor || !this.home) return;
    if (this.call) this.call.stop();
    else if (!this.obstacle()) this.start(this.home);
  }

  private start(hass: HomeAssistant): void {
    const stop = new AbortController();
    const call: Call = { stop: () => stop.abort(), ready: false };
    this.call = call;
    this.message = null;
    this.calm();
    this.readySounds();
    const mine = (work: () => void) => {
      if (this.call === call) this.safely(work);
    };
    void startCall(
      hass,
      {
        onState: (phase) => mine(() => this.showPhase(call, phase)),
        onWords: () => {},
        onShape: (id) => mine(() => this.showShape(id)),
        onMeters: (meters) => mine(() => this.setMeters(meters)),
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
    this.askSoon();
    this.render();
  }

  private setMeters(meters: Meters | null): void {
    this.meters = meters;
    this.orb?.setMeters(meters);
  }

  private calm(): void {
    clearTimeout(this.calmDown);
    this.failed = false;
  }

  // What the card knows

  /** Asks whether this user can call, until the answer is yes. */
  private ask(): void {
    if (this.asking || this.inEditor || !this.home || this.info?.can_start) return;
    clearTimeout(this.askLater);
    this.asking = true;
    const sphere = this.sphere(this.config);
    this.home.callWS<Info>({ type: 'constellation/info', ...(this.config.explore ? { names: true } : {}), ...(sphere ? { sphere } : {}) }).then(
      (info) => this.learn(info),
      // With any other error it stays unknown, and a tap finds out what is wrong.
      (error) => this.learn(reasonOf(error) === 'not_configured' ? { configured: false, can_start: false } : this.info),
    );
  }

  private learn(info: Info | null): void {
    this.safely(() => {
      this.asking = false;
      this.info = info;
      if (info && info.sphere !== undefined) {
        this.map = info.sphere;
        this.orb?.setMap(this.map);
      }
      this.askSoon();
      this.render();
    });
  }

  /**
   * Asks again after a while if the answer was not a yes. Home Assistant also says no while it starts and while the
   * integration reloads, and a screen on a wall may never be touched again. When the page is hidden this stops, and
   * `onVisible` takes over.
   */
  private askSoon(): void {
    clearTimeout(this.askLater);
    if (this.info?.can_start || !this.isConnected || this.inEditor || document.hidden) return;
    this.askLater = setTimeout(() => (this.inView && !document.hidden ? this.ask() : this.askSoon()), ASK_AGAIN_MS);
  }

  /** The sphere a card asks for by itself, or nothing for what is set for the integration. */
  private sphere({ sphere }: CardConfig): string | undefined {
    return sphere && sphere !== 'auto' ? sphere : undefined;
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
    this.titleLine.parentElement!.classList.toggle('black', this.config.background !== 'theme');
    this.button.disabled = this.inEditor || !!obstacle;
    this.button.setAttribute('aria-label', this.call ? TEXT.end : TEXT.start);
    this.pill.hidden = !!obstacle;
    const pill = this.call ? STOP + TEXT.hangUp : MIC + TEXT.talk;
    if (this.pillShows !== pill) this.pill.innerHTML = this.pillShows = pill;
    this.pill.classList.toggle('on', !!this.call);
    // The colours are on the sphere while it rests, so that is when they are explained.
    const protocols = this.call || obstacle ? [] : protocolsOf(this.map);
    const legend = protocols
      .map((protocol) => `<span><i style="background:rgb(${PROTOCOL_COLOURS[protocol]!.join(',')})"></i>${PROTOCOLS[protocol]}</span>`)
      .join('');
    if (this.legendShows !== legend) this.legend.innerHTML = this.legendShows = legend;
    this.legend.hidden = !legend;
    const exploring = !!this.config.explore && !this.inEditor;
    this.button.classList.toggle('explore', exploring);
    this.say(this.call ? PHASE_LABELS[this.phase ?? 'connecting'] : (message?.text ?? (exploring ? TEXT.explore : TEXT.idle)));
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
    const over = this.config.explore ? document.createElement('canvas') : null;
    over?.setAttribute('aria-hidden', 'true');
    over?.classList.add('names');
    this.button.replaceChildren(...(over ? [canvas, over] : [canvas]), this.pill);
    this.names = over && createNames(over);
    this.orb = createOrb(canvas, {
      accent: this.accent(),
      reducedMotion: this.motion?.matches ?? false,
      shapes: this.config.shapes !== false,
      map: this.map,
      ...(over ? { onSight: (sight: Sight) => this.see(sight) } : {}),
    });
    this.orb.setMeters(this.meters);
    if (this.observers.length) this.fit();
  }

  private dropOrb(): void {
    this.button.replaceChildren(this.pill);
    this.orb?.dispose();
    this.orb = null;
    this.names = null;
    this.zoomed = false;
    this.button.classList.remove('zoomed', 'held');
  }

  // Looking round the sphere

  private see(sight: Sight): void {
    if (this.zoomed !== sight.zoom > 1.01) this.button.classList.toggle('zoomed', (this.zoomed = sight.zoom > 1.01));
    this.names?.draw(sight, this.map);
  }

  private exploring(): boolean {
    return !!this.config.explore && !this.inEditor && !this.call;
  }

  private pointerDown(event: PointerEvent): void {
    if (!this.exploring() || (event.pointerType === 'mouse' && event.button !== 0)) return;
    if (!this.pointers.size) {
      this.dragged = 0;
      this.wasDrag = false;
    }
    this.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    this.orb?.hold(true);
    this.button.classList.add('held');
  }

  private pointerMove(event: PointerEvent): void {
    const last = this.pointers.get(event.pointerId);
    if (!last) return;
    const across = event.clientX - last.x;
    const down = event.clientY - last.y;
    const others = [...this.pointers].filter(([id]) => id !== event.pointerId).map(([, at]) => at);
    this.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    this.dragged += Math.abs(across) + Math.abs(down);
    if (this.dragged < DRAG_PX) return;
    if (!this.wasDrag) {
      this.wasDrag = true;
      // From here on the moves come to the button wherever the pointer goes.
      try {
        this.button.setPointerCapture(event.pointerId);
      } catch {
        // A pointer that has already gone.
      }
    }
    const other = others[0];
    if (other) {
      // Two fingers: the sphere grows with the distance between them.
      const before = Math.hypot(last.x - other.x, last.y - other.y);
      const after = Math.hypot(event.clientX - other.x, event.clientY - other.y);
      if (before > 0 && after > 0) this.orb?.zoomBy(after / before);
    } else {
      this.orb?.turn(across, down);
    }
  }

  private pointerUp(event: PointerEvent): void {
    if (!this.pointers.delete(event.pointerId) || this.pointers.size) return;
    this.orb?.hold(false);
    this.button.classList.remove('held');
    // A cancelled pointer is followed by no click that could use this up.
    if (event.type === 'pointercancel') this.wasDrag = false;
  }

  private wheel(event: WheelEvent): void {
    if (!this.exploring()) return;
    // At no zoom, scrolling down goes on down the page.
    if (event.deltaY > 0 && !this.zoomed) return;
    event.preventDefault();
    const pixels = event.deltaMode === 1 ? event.deltaY * 16 : event.deltaY;
    this.orb?.zoomBy(Math.exp(-pixels * WHEEL_ZOOM));
  }

  /** Makes the sounds ready to be heard, if the card has any. */
  private readySounds(): void {
    const { sounds = 'low' } = this.config;
    if (sounds !== 'off') this.sounds ??= createSounds(sounds, () => this.motion?.matches ?? false);
    this.sounds?.allow();
    this.sounds?.phase(this.phase);
  }

  private dropSounds(): void {
    this.sounds?.dispose();
    this.sounds = null;
  }

  /** The sphere rests while it has no size, which is also how it is told that nobody can see it. */
  private fit(): void {
    const { width, height } = this.inView ? this.size : { width: 0, height: 0 };
    if (this.names && width && height) {
      const parts = /^rgba?\(([^)]+)\)$/.exec(getComputedStyle(this.button).color)?.[1]?.split(/[ ,/]+/);
      this.names.resize(width, height, parts && parts.length >= 3 ? parts.slice(0, 3).join(', ') : '225, 225, 225');
    }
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

  /** The connection is back, as it is when Home Assistant has restarted. */
  private readonly onReady = () => this.safely(() => this.ask());

  private readonly onVisible = () =>
    this.safely(() => {
      if (document.hidden) return;
      this.ask();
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
      this.call = this.phase = null;
      call?.stop();
      this.message = MESSAGES.broken!;
      try {
        this.sounds?.phase(null);
        this.setMeters(null);
        this.orb?.showShape(null);
        this.render();
      } catch {
        // What failed may fail again, and has been reported.
      }
      this.say(this.message.text);
    }
  }
}
