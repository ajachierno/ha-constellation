// @vitest-environment happy-dom
/** The card in a page, with a pretend Home Assistant, pretend audio and a sphere that notes what it is told. */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Look, RGB, Sight } from '../src/core';
import { FakeAudioContext, makeHass, settle, speech, stubAudio, type FakeHass, type Microphone } from './fakes';

vi.mock('../src/mic-url', () => ({ micWorkletUrl: () => 'blob:worklet' }));

type Told = {
  canvas: HTMLCanvasElement;
  options: { accent: RGB; reducedMotion: boolean; shapes: boolean; map?: unknown; onSight?: (sight: Sight) => void };
  looks: Look[];
  shapes: (string | null)[];
  sizes: [number, number][];
  zooms: number[];
  turns: [number, number][];
  holds: boolean[];
  accents: RGB[];
  maps: unknown[];
  meters: unknown;
  disposed: number;
};
let orbs: Told[] = [];
let realOrb = false;
/** A look the sphere cannot draw. */
let brokenLook: Look | null = null;
vi.mock('../src/core', async (load) => {
  const core = await load<typeof import('../src/core')>();
  const createOrb: typeof core.createOrb = (canvas, options) => {
    if (realOrb) return core.createOrb(canvas, options);
    const told: Told = { canvas, options, looks: [], shapes: [], sizes: [], zooms: [], turns: [], holds: [], accents: [], maps: [], meters: null, disposed: 0 };
    orbs.push(told);
    return {
      setLook: (look) => {
        if (look === brokenLook) throw new Error('The sphere fell apart.');
        told.looks.push(look);
      },
      setMeters: (meters) => void (told.meters = meters),
      showShape: (id) => void told.shapes.push(id),
      setAccent: (accent) => void told.accents.push(accent),
      setMap: (map) => void told.maps.push(map),
      resize: (width, height) => void told.sizes.push([width, height]),
      zoomBy: (factor) => void told.zooms.push(factor),
      turn: (across, down) => void told.turns.push([across, down]),
      hold: (held) => void told.holds.push(held),
      dispose: () => void (told.disposed += 1),
    };
  };
  return { ...core, createOrb };
});
await import('../src/index');
const { ConstellationCard, ASK_AGAIN_MS, ERROR_LOOK_MS } = await import('../src/card');
const { MESSAGES, PHASE_LABELS } = await import('../src/strings');

type Card = InstanceType<typeof ConstellationCard>;
type Observed = { callback: (entries: unknown[]) => void; off: boolean };
let hass: FakeHass;
let mic: Microphone;
let watching: Record<'size' | 'view', Observed[]>;
let hidden = false;
let reduced = false;
let motionChanged = () => {};

const orb = () => orbs.at(-1)!;
const look = () => orb().looks.at(-1);
const find = <T extends HTMLElement>(card: Card, what: string) => card.shadowRoot!.querySelector<T>(what)!;
const button = (card: Card) => find<HTMLButtonElement>(card, 'button');
const line = (card: Card) => find(card, '[aria-live]').textContent;
const link = (card: Card) => {
  const a = find<HTMLAnchorElement>(card, 'a');
  return a.hidden ? null : a.getAttribute('href');
};
async function make(config: Record<string, unknown> = {}, preview = false): Promise<Card> {
  const card = document.createElement('constellation-card') as Card;
  card.setConfig({ type: 'custom:constellation-card', ...config });
  card.preview = preview;
  card.hass = hass;
  document.body.append(card);
  await settle();
  return card;
}
async function tap(card: Card): Promise<void> {
  button(card).click();
  await settle();
}
async function calling(config: Record<string, unknown> = {}): Promise<Card> {
  const card = await make(config);
  await tap(card);
  hass.connection.state('connecting');
  hass.connection.state('ready');
  await vi.advanceTimersByTimeAsync(2000);
  return card;
}
function show(value: boolean): void {
  hidden = !value;
  document.dispatchEvent(new Event('visibilitychange'));
}

beforeEach(() => {
  vi.useFakeTimers();
  mic = stubAudio();
  vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {});
  hidden = reduced = realOrb = false;
  brokenLook = null;
  vi.spyOn(document, 'hidden', 'get').mockImplementation(() => hidden);
  vi.stubGlobal('matchMedia', () => ({
    get matches() {
      return reduced;
    },
    addEventListener: (_: string, listener: () => void) => void (motionChanged = listener),
    removeEventListener() {},
  }));
  watching = { size: [], view: [] };
  const observer = (list: Observed[]) =>
    class {
      mine: Observed;
      constructor(callback: Observed['callback']) {
        list.push((this.mine = { callback, off: false }));
      }
      observe(): void {}
      disconnect(): void {
        this.mine.off = true;
      }
    };
  vi.stubGlobal('ResizeObserver', observer(watching.size));
  vi.stubGlobal('IntersectionObserver', observer(watching.view));
  orbs = [];
  hass = makeHass();
});
afterEach(() => {
  document.body.replaceChildren();
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('before a call', () => {
  it('asks once whether it can call, then waits for a tap', async () => {
    const card = await make();
    card.hass = { ...hass };
    card.hass = { ...hass };
    await settle();
    expect(hass.callWS).toHaveBeenCalledExactlyOnceWith({ type: 'constellation/info' });
    expect(line(card)).toBe('Tap to talk');
    expect(button(card).disabled).toBe(false);
    expect(button(card).type).toBe('button');
    expect(button(card).getAttribute('aria-label')).toBe('Start a call');
    expect(link(card)).toBeNull();
    expect(look()).toBe('idle');
    expect(mic.getUserMedia).not.toHaveBeenCalled();
    expect(FakeAudioContext.made).toEqual([]);
  });

  it.each([
    ['answers that it is not', { configured: false, can_start: false, version: '0.1.0' }],
    ['does not know the command', { code: 'unknown_command', message: 'Unknown command.' }],
  ])('says that Constellation is not set up when Home Assistant %s', async (_, info) => {
    hass = makeHass(info);
    const card = await make();
    expect(line(card)).toBe('Constellation is not set up');
    expect(link(card)).toBe('/config/integrations/dashboard');
    expect(button(card).disabled).toBe(true);
    const pushed = vi.spyOn(history, 'pushState').mockImplementation(() => {});
    const moved = vi.fn();
    window.addEventListener('location-changed', moved, { once: true });
    find(card, 'a').click();
    expect(pushed.mock.calls[0]![2]).toBe('/config/integrations/dashboard');
    expect(moved).toHaveBeenCalledOnce();
  });

  it('looks again once it is back on the page, and is ready if it has been set up', async () => {
    hass = makeHass({ configured: false, can_start: false, version: '0.1.0' });
    const card = await make();
    card.remove();
    hass.callWS.mockResolvedValue({ configured: true, can_start: true, version: '0.1.0' });
    document.body.append(card);
    await settle();
    expect(line(card)).toBe('Tap to talk');
  });

  const yes = { configured: true, can_start: true, version: '0.1.0' };
  const no = { configured: false, can_start: false, version: '0.1.0' };

  it('comes round by itself after a no, without the page or the card being touched', async () => {
    hass = makeHass(no);
    const card = await make();
    await vi.advanceTimersByTimeAsync(ASK_AGAIN_MS);
    expect(hass.callWS).toHaveBeenCalledTimes(2);
    expect(button(card).disabled).toBe(true);
    hass.callWS.mockResolvedValue(yes);
    await vi.advanceTimersByTimeAsync(ASK_AGAIN_MS);
    expect(line(card)).toBe('Tap to talk');
    expect(button(card).disabled).toBe(false);
    // And then it is known.
    await vi.advanceTimersByTimeAsync(ASK_AGAIN_MS * 5);
    expect(hass.callWS).toHaveBeenCalledTimes(3);
  });

  it('comes round by itself when a tap got the no', async () => {
    const card = await make();
    hass.connection.refusal = { code: 'not_configured', message: 'x' };
    await tap(card);
    expect(button(card).disabled).toBe(true);
    await vi.advanceTimersByTimeAsync(ASK_AGAIN_MS);
    expect(line(card)).toBe('Tap to talk');
    expect(button(card).disabled).toBe(false);
  });

  it('asks again as soon as the connection is back', async () => {
    hass = makeHass(no);
    const card = await make();
    hass.callWS.mockResolvedValue(yes);
    hass.connection.drop();
    hass.connection.restore();
    await settle();
    expect(line(card)).toBe('Tap to talk');
    card.remove();
    expect(hass.connection.listening).toBe(0);
  });

  it('listens to the connection it was given last', async () => {
    hass = makeHass(no);
    const card = await make();
    const old = hass.connection;
    hass = makeHass(yes);
    card.hass = hass;
    await settle();
    expect(line(card)).toBe('Tap to talk');
    expect(old.listening).toBe(0);
    expect(hass.connection.listening).toBe(1);
  });

  it('keeps to the same pace after any other error, however often Home Assistant changes', async () => {
    hass = makeHass({ code: 'unknown_error', message: 'x' });
    const card = await make();
    for (let i = 0; i < 20; i++) {
      card.hass = { ...hass };
      await settle();
    }
    expect(hass.callWS).toHaveBeenCalledTimes(1);
    expect(button(card).disabled).toBe(false);
    await vi.advanceTimersByTimeAsync(ASK_AGAIN_MS);
    expect(hass.callWS).toHaveBeenCalledTimes(2);
  });

  it('does not ask while nobody can see the card, in the editor, or once it is gone', async () => {
    hass = makeHass(no);
    const card = await make();
    const quiet = async () => {
      const before = hass.callWS.mock.calls.length;
      await vi.advanceTimersByTimeAsync(ASK_AGAIN_MS * 3);
      expect(hass.callWS).toHaveBeenCalledTimes(before);
    };
    show(false);
    await quiet();
    show(true);
    await settle();
    watching.view[0]!.callback([{ isIntersecting: false }]);
    await quiet();
    watching.view[0]!.callback([{ isIntersecting: true }]);
    await settle();
    card.preview = true;
    await quiet();
    card.preview = false;
    await settle();
    card.remove();
    await quiet();
    expect(vi.getTimerCount()).toBe(0);
  });

  it('says when calls are for administrators only', async () => {
    hass = makeHass({ configured: true, can_start: false, version: '0.1.0' });
    const card = await make();
    expect(line(card)).toBe('Calls are limited to administrators');
    expect(button(card).disabled).toBe(true);
  });

  it('says when the page is not secure, before it asks for the microphone', async () => {
    vi.stubGlobal('isSecureContext', false);
    const card = await make();
    expect(line(card)).toBe('The microphone needs a secure (https) connection');
    expect(link(card)).toBe('https://github.com/ajachierno/ha-constellation#microphone');
    await tap(card);
    expect(mic.getUserMedia).not.toHaveBeenCalled();
  });

  it('says when the browser has no microphone', async () => {
    vi.stubGlobal('navigator', {});
    const card = await make();
    expect(line(card)).toBe('This browser has no microphone access');
    expect(link(card)).toBe('https://github.com/ajachierno/ha-constellation#microphone');
  });

  it('idles in the card picker, where taps do nothing', async () => {
    hass = makeHass({ code: 'unknown_command' });
    const card = await make({}, true);
    await tap(card);
    expect(line(card)).toBe('Tap to talk');
    expect(look()).toBe('idle');
    expect(hass.callWS).not.toHaveBeenCalled();
    expect(mic.getUserMedia).not.toHaveBeenCalled();
    // Out of the editor it is a card like any other.
    card.preview = false;
    await settle();
    expect(line(card)).toBe('Constellation is not set up');
  });
});

describe('a call', () => {
  it('starts with a tap, shows each phase, and ends with the next tap', async () => {
    const card = await calling();
    expect(line(card)).toBe(PHASE_LABELS.ready);
    expect(look()).toBe('ready');
    expect(button(card).getAttribute('aria-label')).toBe('End the call');
    hass.connection.state('hearing');
    expect(line(card)).toBe(PHASE_LABELS.hearing);
    await tap(card);
    expect(line(card)).toBe('Tap to talk');
    expect(look()).toBe('idle');
    expect(hass.connection.released).toEqual([hass.connection.callId]);
    expect(mic.tracks[0]!.stopped).toBe(true);
  });

  it('can be called off while the browser asks about the microphone', async () => {
    const question = mic.ask();
    const card = await make();
    await tap(card);
    expect(line(card)).toBe(PHASE_LABELS.connecting);
    await tap(card);
    expect(line(card)).toBe('Tap to talk');
    question.answer();
    await settle();
    expect(hass.connection.subscribed).toEqual([]);
    expect(mic.tracks[0]!.stopped).toBe(true);
  });

  it('says when the microphone was refused', async () => {
    mic.refuse('NotAllowedError');
    const card = await make();
    await tap(card);
    expect(line(card)).toBe('Microphone access was refused');
    expect(look()).toBe('error');
    expect(button(card).disabled).toBe(false);
  });

  it.each([
    ...['max_length', 'silence', 'daily_limit', 'key_rejected', 'no_realtime_access', 'no_balance'],
    ...['unreachable', 'upstream_closed', 'stopped', 'replaced', 'no_audio', 'busy', 'failed'],
  ])('ends with a sentence for %s', async (reason) => {
    const card = await calling();
    hass.connection.event({ type: 'ended', reason });
    await settle();
    const text = line(card)!;
    expect(text).toBe(MESSAGES[reason]!.text);
    expect(text).toMatch(/^[A-Z].*\.$/);
    expect(text).not.toContain('_');
    expect(hass.connection.released).toEqual([hass.connection.callId]);
  });

  it('has a sentence of its own for each reason, and a general one for any other', async () => {
    const texts = Object.values(MESSAGES).map(({ text }) => text);
    expect(new Set(texts).size).toBe(texts.length);
    const card = await calling();
    hass.connection.event({ type: 'ended', reason: 'constructor' });
    expect(line(card)).toBe(MESSAGES.failed!.text);
  });

  it.each(['not_configured', 'not_allowed', 'too_many_requests'])('says why a start was refused with %s', async (code) => {
    const card = await make();
    hass.connection.refusal = { code, message: 'x' };
    await tap(card);
    expect(line(card)).toBe(MESSAGES[code]!.text);
    // The first two do not change by trying again.
    expect(button(card).disabled).toBe(code !== 'too_many_requests');
    await vi.advanceTimersByTimeAsync(60_000);
    expect(hass.connection.subscribed).toHaveLength(1);
  });

  it('looks like an error for a few seconds, or until the next tap, and keeps the sentence', async () => {
    const card = await calling();
    hass.connection.event({ type: 'ended', reason: 'unreachable' });
    expect(look()).toBe('error');
    await vi.advanceTimersByTimeAsync(ERROR_LOOK_MS);
    expect(look()).toBe('idle');
    expect(line(card)).toBe(MESSAGES.unreachable!.text);

    await tap(card);
    hass.connection.event({ type: 'ended', reason: 'unreachable' });
    await tap(card);
    expect(look()).toBe('connecting');
    // The timer of the last error is off.
    await vi.advanceTimersByTimeAsync(ERROR_LOOK_MS);
    expect(look()).toBe('connecting');
  });

  it('goes quietly back to idle when it ran into a limit, but not if it never got going', async () => {
    const card = await calling();
    hass.connection.event({ type: 'ended', reason: 'daily_limit' });
    expect(look()).toBe('idle');
    await tap(card);
    hass.connection.event({ type: 'ended', reason: 'daily_limit' });
    expect(look()).toBe('error');
  });

  it('shows how it ended, not an old phase, when the page is seen again', async () => {
    const card = await calling();
    show(false);
    hass.connection.event({ type: 'ended', reason: 'silence' });
    show(true);
    await settle();
    expect(line(card)).toBe(MESSAGES.silence!.text);
    expect(button(card).getAttribute('aria-label')).toBe('Start a call');
  });

  it('is hung up when the card is taken off the page, and the sphere goes with it', async () => {
    const card = await calling();
    card.remove();
    await settle();
    expect(hass.connection.released).toEqual([hass.connection.callId]);
    expect(mic.tracks[0]!.stopped).toBe(true);
    for (const context of FakeAudioContext.made) expect(context.close).toHaveBeenCalled();
    expect(orb().disposed).toBe(1);
    expect(orb().canvas.isConnected).toBe(false);
    expect([...watching.size, ...watching.view].every(({ off }) => off)).toBe(true);

    document.body.append(card);
    expect(orbs).toHaveLength(2);
    expect(orbs[1]!.canvas).not.toBe(orbs[0]!.canvas);
    expect(line(card)).toBe('Tap to talk');
  });

  it('is hung up when the card is taken off the page while it connects', async () => {
    const card = await make();
    await tap(card);
    hass.connection.state('connecting');
    card.remove();
    await settle();
    expect(hass.connection.released).toEqual([hass.connection.callId]);
    expect(mic.tracks[0]!.stopped).toBe(true);
    for (const context of FakeAudioContext.made) expect(context.close).toHaveBeenCalled();

    // And while the browser still asks about the microphone.
    const question = mic.ask();
    document.body.append(card);
    await tap(card);
    card.remove();
    question.answer();
    await settle();
    expect(hass.connection.subscribed).toHaveLength(1);
    expect(mic.tracks[1]!.stopped).toBe(true);
  });

  it('goes on through a change of the settings, with the sphere still following the voices', async () => {
    const card = await calling();
    const { meters } = orb();
    expect(meters).not.toBeNull();
    card.setConfig({ type: 'custom:constellation-card', title: 'Hall', shapes: false, size: 'large' });
    expect(orbs).toHaveLength(2);
    expect(orb().meters).toBe(meters);
    expect(look()).toBe('ready');
    expect(line(card)).toBe(PHASE_LABELS.ready);
    reduced = true;
    motionChanged();
    expect(orbs).toHaveLength(3);
    expect(orb().meters).toBe(meters);
    expect(hass.connection.released).toEqual([]);
    await tap(card);
    expect(hass.connection.released).toHaveLength(1);
    expect(orb().meters).toBeNull();
  });

  it('stays on its own connection when Home Assistant brings a new one', async () => {
    const card = await calling();
    const old = hass.connection;
    hass = makeHass();
    card.hass = hass;
    await settle();
    old.state('hearing');
    expect(line(card)).toBe(PHASE_LABELS.hearing);
    await tap(card);
    expect(old.released).toEqual([old.callId]);
    expect(old.listening).toBe(0);
    await tap(card);
    expect(hass.connection.subscribed).toHaveLength(1);
  });

  it('is hung up when the dashboard goes into its editor', async () => {
    const card = await calling();
    card.preview = true;
    await settle();
    expect(hass.connection.released).toEqual([hass.connection.callId]);
    expect(line(card)).toBe('Tap to talk');
  });
});

describe('the background', () => {
  it('is black unless the settings ask for the colour of the theme', async () => {
    const card = await make();
    const frame = find(card, 'ha-card');
    expect(frame.classList.contains('black')).toBe(true);
    card.setConfig({ type: 'custom:constellation-card', background: 'theme' });
    expect(frame.classList.contains('black')).toBe(false);
    card.setConfig({ type: 'custom:constellation-card', background: 'black' });
    expect(frame.classList.contains('black')).toBe(true);
    expect(() => card.setConfig({ type: 'custom:constellation-card', background: 'pink' as never })).toThrow('"background" has to be one of: black, theme');
  });
});

describe('the button that shows where to tap', () => {
  const pill = (card: Card) => find(card, '.pill');

  it('says Talk on the sphere, End call during a call, and is not read out twice', async () => {
    const card = await make();
    await settle();
    expect(pill(card).textContent).toBe('Talk');
    expect(pill(card).hidden).toBe(false);
    expect(pill(card).parentElement).toBe(button(card));
    expect(pill(card).getAttribute('aria-hidden')).toBe('true');
    expect(pill(card).querySelector('svg')).not.toBeNull();
    button(card).click();
    await settle();
    expect(pill(card).textContent).toBe('End call');
    expect(pill(card).classList.contains('on')).toBe(true);
    // A sphere made anew keeps it.
    card.setConfig({ type: 'custom:constellation-card', shapes: false });
    expect(pill(card).parentElement).toBe(button(card));
  });

  it('is gone when a tap would lead nowhere', async () => {
    hass = makeHass({ configured: false, can_start: false, version: '0.1.0' });
    const card = await make();
    await settle();
    expect(button(card).disabled).toBe(true);
    expect(pill(card).hidden).toBe(true);
  });
});

describe('the sphere', () => {
  it('is drawn from what the integration says: the home, or points of its own', async () => {
    const sphere = { devices: [[0, -1, 2]] };
    hass = makeHass({ configured: true, can_start: true, version: '0.1.0', sphere });
    const card = await make();
    await settle();
    expect(orb().maps).toEqual([sphere]);
    // A sphere made later starts with it.
    card.setConfig({ type: 'custom:constellation-card', shapes: false });
    await settle();
    expect(orb().options.map).toEqual(sphere);
  });

  it('says which colour is which network while it rests, and only for the networks the home has', async () => {
    const sphere = { devices: [[0, -1, 2, 2], [0, -1, 2, 1], [0, -1, 2, 0], [0, -1, 2, 2]] };
    hass = makeHass({ configured: true, can_start: true, version: '0.1.0', sphere });
    const card = await make();
    await settle();
    const legend = find(card, '.legend');
    expect(legend.hidden).toBe(false);
    expect([...legend.querySelectorAll('span')].map((entry) => entry.textContent)).toEqual(['Zigbee', 'Z-Wave']);
    expect(legend.querySelector<HTMLElement>('i')!.style.background).toContain('255');
    button(card).click();
    await settle();
    expect(legend.hidden).toBe(true);
  });

  it('has no list of colours for points of its own, or for devices on no network that is known', async () => {
    const card = await make();
    await settle();
    expect(find(card, '.legend').hidden).toBe(true);
    hass = makeHass({ configured: true, can_start: true, version: '0.1.0', sphere: { devices: [[0, -1, 2], [0, -1, 2, 0]] } });
    const other = await make();
    await settle();
    expect(find(other, '.legend').hidden).toBe(true);
  });

  it('keeps its own points when the integration says nothing of it', async () => {
    const card = await make();
    await settle();
    expect(orb().maps).toEqual([]);
    expect(orb().options.map).toBeNull();
    expect(card).toBeTruthy();
  });

  const lights = async (config = {}) => {
    const card = await calling(config);
    hass.connection.event({ type: 'words', text: 'The lights are ready. ' });
    hass.connection.event({ type: 'audio', data: speech(3) });
    hass.connection.event({ type: 'reply_end' });
    await vi.advanceTimersByTimeAsync(3500);
    return card;
  };

  it('forms the shapes of a reply, unless they are switched off', async () => {
    await lights();
    expect(orb().shapes).toEqual(['bulb']);
    document.body.replaceChildren();
    hass = makeHass();
    await lights({ shapes: false });
    expect(orb().options.shapes).toBe(false);
    expect(orb().shapes.filter(Boolean)).toEqual([]);
  });

  it('follows the size of the card, and rests while it is scrolled out of view', async () => {
    await make();
    const resize = (width: number, height: number) => watching.size[0]!.callback([{ contentRect: { width, height } }]);
    const see = (isIntersecting: boolean) => watching.view[0]!.callback([{ isIntersecting }]);
    resize(300, 200);
    expect(orb().sizes.at(-1)).toEqual([300, 200]);
    see(false);
    expect(orb().sizes.at(-1)).toEqual([0, 0]);
    resize(320, 200);
    expect(orb().sizes.at(-1)).toEqual([0, 0]);
    see(true);
    expect(orb().sizes.at(-1)).toEqual([320, 200]);
  });

  it('takes its colour from the theme, or from the card’s own setting', async () => {
    document.body.style.setProperty('--primary-color', 'rgb(10, 20, 30)');
    const card = await make();
    expect(orb().options.accent).toEqual([10, 20, 30]);
    card.setConfig({ type: 'custom:constellation-card', accent: [1, 2, 3] });
    expect(orb().accents.at(-1)).toEqual([1, 2, 3]);
    card.setConfig({ type: 'custom:constellation-card', accent: 'rgb(4, 5, 6)' });
    expect(orb().accents.at(-1)).toEqual([4, 5, 6]);
    // One canvas has done for all of it.
    expect(orbs).toHaveLength(1);
    document.body.removeAttribute('style');
  });

  it('keeps still when the system asks for less motion', async () => {
    reduced = true;
    await make();
    expect(orb().options.reducedMotion).toBe(true);
  });

  it('is not needed for a call: without WebGL the card is a button with a line of text', async () => {
    realOrb = true;
    const noise = vi.spyOn(console, 'error').mockImplementation(() => {});
    const card = await calling();
    expect(noise).toHaveBeenCalled();
    expect(line(card)).toBe(PHASE_LABELS.ready);
    await tap(card);
    expect(line(card)).toBe('Tap to talk');
  });
});

describe('looking round the sphere', () => {
  const sphere = { devices: [[0, -1, 2, 1]], names: ['Lamp'], groups: ['Zigbee'] };
  const pointer = (card: Card, type: string, x: number, y: number, id = 1) => {
    const event = new Event(type, { bubbles: true, cancelable: true });
    button(card).dispatchEvent(Object.assign(event, { pointerId: id, clientX: x, clientY: y, button: 0, pointerType: 'mouse' }));
  };
  const wheel = (card: Card, deltaY: number) => {
    const event = Object.assign(new Event('wheel', { bubbles: true, cancelable: true }), { deltaY, deltaMode: 0 });
    button(card).dispatchEvent(event);
    return event.defaultPrevented;
  };
  const sight = (zoom: number): Sight => ({ places: new Float32Array(4), named: new Int32Array(1), nodes: 0, clear: 1, zoom });
  const explorer = async () => {
    hass = makeHass({ configured: true, can_start: true, version: '0.1.0', sphere });
    const card = await make({ explore: true, size: 'xlarge' });
    await settle();
    return card;
  };

  it('asks for the names with the map, and only when it is switched on', async () => {
    const card = await explorer();
    expect(hass.callWS).toHaveBeenCalledExactlyOnceWith({ type: 'constellation/info', names: true });
    expect(orb().maps).toEqual([sphere]);
    expect(orb().options.onSight).toBeTypeOf('function');
    expect(card.shadowRoot!.querySelectorAll('canvas')).toHaveLength(2);
    expect(button(card).classList.contains('explore')).toBe(true);
    expect(line(card)).toBe('Tap to talk. Scroll or pinch to zoom in, drag to turn.');
    expect(card.getCardSize()).toBe(13);

    const plain = await make();
    await settle();
    expect(orb().options.onSight).toBeUndefined();
    expect(plain.shadowRoot!.querySelectorAll('canvas')).toHaveLength(1);
    pointer(plain, 'pointerdown', 10, 10);
    pointer(plain, 'pointermove', 90, 10);
    expect(wheel(plain, -100)).toBe(false);
    expect(orb().turns).toEqual([]);
    expect(orb().zooms).toEqual([]);
  });

  it('asks again, and makes the sphere again, when it is switched on later', async () => {
    const card = await make();
    await settle();
    const first = orbs.length;
    hass.callWS.mockClear();
    card.setConfig({ type: 'custom:constellation-card', explore: true });
    await settle();
    expect(hass.callWS).toHaveBeenCalledExactlyOnceWith({ type: 'constellation/info', names: true });
    expect(orbs.length).toBe(first + 1);
    expect(orb().options.onSight).toBeTypeOf('function');
  });

  it('asks for a sphere of its own when it is set to one', async () => {
    const card = await make({ sphere: 'paths', explore: true });
    await settle();
    expect(hass.callWS).toHaveBeenCalledExactlyOnceWith({ type: 'constellation/info', names: true, sphere: 'paths' });
    hass.callWS.mockClear();
    card.setConfig({ type: 'custom:constellation-card', sphere: 'auto', explore: true });
    await settle();
    expect(hass.callWS).toHaveBeenCalledExactlyOnceWith({ type: 'constellation/info', names: true });
    hass.callWS.mockClear();
    card.setConfig({ type: 'custom:constellation-card', sphere: 'room' });
    await settle();
    expect(hass.callWS).toHaveBeenCalledExactlyOnceWith({ type: 'constellation/info', sphere: 'room' });
    expect(() => card.setConfig({ type: 'custom:constellation-card', sphere: 'everything' as never })).toThrow('"sphere" has to be one of');
  });

  it('turns with a drag, which is no tap', async () => {
    const card = await explorer();
    pointer(card, 'pointerdown', 100, 100);
    expect(orb().holds).toEqual([true]);
    pointer(card, 'pointermove', 102, 100);
    expect(orb().turns).toEqual([]);
    pointer(card, 'pointermove', 130, 110);
    expect(orb().turns).toEqual([[28, 10]]);
    pointer(card, 'pointerup', 130, 110);
    expect(orb().holds).toEqual([true, false]);
    button(card).click();
    await settle();
    expect(orb().looks.at(-1)).toBe('idle');
    // The next tap is one.
    pointer(card, 'pointerdown', 100, 100);
    pointer(card, 'pointerup', 100, 100);
    button(card).click();
    await settle();
    expect(orb().looks.at(-1)).not.toBe('idle');
    // A call is not for looking round.
    pointer(card, 'pointerdown', 100, 100);
    pointer(card, 'pointermove', 180, 100);
    expect(orb().turns).toHaveLength(1);
    expect(wheel(card, -100)).toBe(false);
  });

  it('zooms with the wheel and with two fingers', async () => {
    const card = await explorer();
    expect(wheel(card, -100)).toBe(true);
    expect(orb().zooms[0]).toBeCloseTo(Math.exp(0.16), 6);
    // At no zoom, scrolling down is left to the page.
    expect(wheel(card, 100)).toBe(false);
    orb().options.onSight!(sight(2));
    expect(button(card).classList.contains('zoomed')).toBe(true);
    expect(wheel(card, 100)).toBe(true);
    expect(orb().zooms[1]).toBeCloseTo(Math.exp(-0.16), 6);
    orb().options.onSight!(sight(1));
    expect(button(card).classList.contains('zoomed')).toBe(false);

    pointer(card, 'pointerdown', 100, 100, 1);
    pointer(card, 'pointerdown', 200, 100, 2);
    pointer(card, 'pointermove', 300, 100, 2);
    expect(orb().zooms.at(-1)).toBeCloseTo(2, 6);
    expect(orb().turns).toEqual([]);
    pointer(card, 'pointerup', 300, 100, 2);
    expect(orb().holds).toEqual([true, true]);
    pointer(card, 'pointercancel', 100, 100, 1);
    expect(orb().holds).toEqual([true, true, false]);
  });
});

describe('sounds', () => {
  it('are made at the volume of the card', async () => {
    await calling({ sounds: 'high' });
    // The call's own, and one for the sounds.
    expect(FakeAudioContext.made).toHaveLength(2);
  });

  it('are low without a setting, and heard for a shape and for both ends of a call', async () => {
    const card = await calling();
    const sounds = FakeAudioContext.made.find(({ nodes }) => !nodes.some(({ kind }) => kind === 'microphone'))!;
    const buses = sounds.nodes.filter(({ kind }) => kind === 'gain').slice(0, 2).map(({ gain }) => gain.value);
    expect(buses[1]).toBeCloseTo(10 ** (-20 / 20));
    const tones = () => sounds.nodes.filter(({ kind }) => kind === 'tone').length;
    expect(tones()).toBe(2);
    // The word comes up twice, and the shape forms once.
    hass.connection.event({ type: 'words', text: 'The lights are on. All of the lights. ' });
    hass.connection.event({ type: 'audio', data: speech(3) });
    hass.connection.event({ type: 'reply_end' });
    await vi.advanceTimersByTimeAsync(3000);
    expect(tones()).toBe(4);
    await tap(card);
    expect(tones()).toBe(6);
  });

  it('still tell the end of a call when their volume was changed during it', async () => {
    const card = await calling({ sounds: 'high' });
    card.setConfig({ type: 'custom:constellation-card', sounds: 'low' });
    await tap(card);
    const latest = FakeAudioContext.made.at(-1)!;
    expect(FakeAudioContext.made).toHaveLength(3);
    expect(latest.nodes.filter(({ kind }) => kind === 'tone')).toHaveLength(2);
  });

  it('use no audio at all when they are off', async () => {
    const card = await calling({ sounds: 'off' });
    hass.connection.event({ type: 'words', text: 'The lights are ready. ' });
    hass.connection.event({ type: 'audio', data: speech(3) });
    await vi.advanceTimersByTimeAsync(3000);
    await tap(card);
    expect(FakeAudioContext.made).toHaveLength(1);
    expect(FakeAudioContext.made[0]!.nodes.some(({ kind }) => kind === 'tone')).toBe(false);
  });
});

describe('the settings', () => {
  it('refuses a size or a volume there is not', () => {
    const card = document.createElement('constellation-card') as Card;
    const set = (config: Record<string, unknown>) => () => card.setConfig({ type: 'custom:constellation-card', ...config });
    expect(set({ size: 'huge' })).toThrow(/size/);
    expect(set({ sounds: 'loud' })).toThrow(/sounds/);
    expect(set({ size: 'large', sounds: 'high', accent: 'no colour' })).not.toThrow();
  });

  it('shows the title as text, and only if there is one', async () => {
    const card = await make({ title: '<b>Home</b>' });
    expect(find(card, 'h2').textContent).toBe('<b>Home</b>');
    card.setConfig({ type: 'custom:constellation-card' });
    expect(find(card, 'h2').hidden).toBe(true);
  });

  it('tells the dashboard how much room it wants', async () => {
    const card = await make();
    expect(card.getGridOptions()).toEqual({ columns: 6, rows: 4, min_columns: 3, min_rows: 3 });
    const medium = card.getCardSize();
    card.setConfig({ type: 'custom:constellation-card', size: 'large' });
    expect(card.getCardSize()).toBeGreaterThan(medium);
  });

  it('offers exactly the eight options in the visual editor, each with a label and its default', () => {
    expect(ConstellationCard.getStubConfig()).toEqual({});
    const { schema, computeLabel, assertConfig } = ConstellationCard.getConfigForm();
    expect(schema.map(({ name }) => name)).toEqual(['title', 'accent', 'size', 'shapes', 'sounds', 'background', 'explore', 'sphere']);
    for (const field of schema) expect(computeLabel(field)).toMatch(/^[A-Z]/);
    const defaults = Object.fromEntries(schema.map((field) => [field.name, 'default' in field ? field.default : undefined]));
    expect(defaults).toMatchObject({ size: 'medium', shapes: true, sounds: 'low', explore: false, sphere: 'auto' });
    // The colour field only knows the three numbers, so a name is left to the code editor.
    expect(() => assertConfig({ type: 'custom:constellation-card', accent: 'teal' })).toThrow();
    expect(() => assertConfig({ type: 'custom:constellation-card', accent: [1, 2, 3] })).not.toThrow();
  });

  it('is in the card picker once, even if it is loaded twice', async () => {
    vi.resetModules();
    await import('../src/index');
    expect(window.customCards).toEqual([
      {
        type: 'constellation-card',
        name: 'Constellation',
        description: 'Talk to your home',
        preview: true,
        documentationURL: 'https://github.com/ajachierno/ha-constellation#readme',
      },
    ]);
  });
});

describe('when something goes wrong in the card', () => {
  it('says so instead of throwing', async () => {
    const noise = vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.stubGlobal('ResizeObserver', class {
      constructor() {
        throw new Error('no');
      }
    });
    const card = await make();
    expect(line(card)).toBe(MESSAGES.broken!.text);
    expect(noise).toHaveBeenCalled();
    expect(() => card.remove()).not.toThrow();
  });

  it('hangs up and offers a new call when it happens during one', async () => {
    const noise = vi.spyOn(console, 'error').mockImplementation(() => {});
    const card = await calling();
    brokenLook = 'hearing';
    expect(() => hass.connection.state('hearing')).not.toThrow();
    await settle();
    expect(noise).toHaveBeenCalled();
    expect(hass.connection.released).toEqual([hass.connection.callId]);
    expect(mic.tracks[0]!.stopped).toBe(true);
    expect(line(card)).toBe(MESSAGES.broken!.text);
    expect(button(card).getAttribute('aria-label')).toBe('Start a call');
    expect(look()).toBe('idle');
    expect(orb().meters).toBeNull();
    await tap(card);
    expect(line(card)).toBe(PHASE_LABELS.connecting);
  });

  it('does not throw without the settings or Home Assistant', () => {
    const card = document.createElement('constellation-card') as Card;
    expect(() => document.body.append(card)).not.toThrow();
    expect(() => card.remove()).not.toThrow();
  });
});
