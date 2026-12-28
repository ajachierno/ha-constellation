// @vitest-environment happy-dom
/** One call, from the microphone to the end, on a pretend connection and pretend audio. */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { READY_HOLD_MS, type CallPhase } from '../src/callphase';
import { startCall, unavailableReason } from '../src/client';
import type { Meters } from '../src/core';
import { FakeAudioContext, FakeWorkletNode, makeHass, settle, speech, stubAudio, type FakeHass, type Microphone } from './fakes';

vi.mock('../src/mic-url', () => ({ micWorkletUrl: () => 'blob:worklet' }));

let hass: FakeHass;
let mic: Microphone;
let phases: CallPhase[];
let words: string;
let shapes: (string | null)[];
let ended: string[];
let meters: Meters | null;

const events = {
  onState: (phase: CallPhase) => void phases.push(phase),
  onWords: (delta: string) => void (words += delta),
  onShape: (id: string | null) => void shapes.push(id),
  onMeters: (next: Meters | null) => void (meters = next),
  onEnded: (reason: string) => void ended.push(reason),
};
const call = () => hass.connection;
const audio = () => FakeAudioContext.made[0]!;
const run = (ms: number) => vi.advanceTimersByTimeAsync(ms);
/** Moves the clock while the microphone delivers, as it does in a call. */
async function talk(ms: number): Promise<void> {
  for (let i = 0; i < ms; i += 100) {
    FakeWorkletNode.latest.post();
    await run(100);
  }
}
/** A call that is live and past the moment it holds "ready". */
async function connected(): Promise<() => void> {
  const hangUp = await startCall(hass, events);
  call().state('connecting');
  call().state('ready');
  await talk(READY_HOLD_MS);
  return hangUp;
}

beforeEach(() => {
  vi.useFakeTimers();
  mic = stubAudio();
  vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {});
  hass = makeHass();
  phases = [];
  words = '';
  shapes = [];
  ended = [];
  meters = null;
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('whether a call is possible here', () => {
  it('needs a secure page and a browser with a microphone', () => {
    expect(unavailableReason()).toBeNull();
    vi.stubGlobal('navigator', {});
    expect(unavailableReason()).toBe('no_mic_api');
    // Browsers leave the microphone out of a page that is not secure, and that is the reason to give.
    vi.stubGlobal('isSecureContext', false);
    expect(unavailableReason()).toBe('insecure');
  });
});

describe('starting', () => {
  it('asks for a microphone without echo, then subscribes once, and never again by itself', async () => {
    await startCall(hass, events);
    expect(mic.getUserMedia).toHaveBeenCalledExactlyOnceWith({
      audio: expect.objectContaining({ echoCancellation: true, noiseSuppression: true, autoGainControl: true }),
    });
    expect(call().subscribed).toEqual([{ message: { type: 'constellation/call', id: call().callId }, options: { resubscribe: false } }]);
    expect(phases).toEqual(['connecting']);
  });

  it('sends the microphone from ready on, under the id of the subscription', async () => {
    await startCall(hass, events);
    call().state('connecting');
    FakeWorkletNode.latest.post();
    await run(5000);
    expect(call().frames).toEqual([]);

    call().state('ready');
    FakeWorkletNode.latest.post(2400, 0x0102);
    expect(call().frames).toHaveLength(1);
    const [frame] = call().frames;
    expect(frame!.call).toBe(call().callId);
    const bytes = atob(frame!.data as string);
    expect(bytes).toHaveLength(4800);
    // Little-endian.
    expect([bytes.charCodeAt(0), bytes.charCodeAt(1)]).toEqual([2, 1]);
  });

  it('leaves the id out of the frames when the library does not tell it, and the call goes on', async () => {
    call().writesId = false;
    await connected();
    expect(call().frames.length).toBeGreaterThan(0);
    for (const frame of call().frames) expect(Object.keys(frame).sort()).toEqual(['data', 'id', 'type']);
    expect(ended).toEqual([]);
  });

  it.each([
    ['NotAllowedError', 'mic_refused'],
    ['NotFoundError', 'no_mic'],
    ['NotReadableError', 'mic_failed'],
  ])('reports %s from the microphone as %s, and starts no call', async (name, reason) => {
    mic.refuse(name);
    await startCall(hass, events);
    expect(ended).toEqual([reason]);
    expect(call().subscribed).toEqual([]);
    expect(audio().close).toHaveBeenCalledOnce();
  });

  it.each([
    [{ code: 'not_configured' }, 'not_configured'],
    [{ code: 'unknown_command' }, 'not_configured'],
    [{ code: 'not_allowed' }, 'not_allowed'],
    [{ code: 'too_many_requests' }, 'too_many_requests'],
    [{ error: { code: 3 }, code: 3 }, 'connection_lost'],
    [new Error('?'), 'failed'],
  ])('reports a refusal %o', async (refusal, reason) => {
    call().refusal = refusal;
    await startCall(hass, events);
    await run(60_000);
    expect(ended).toEqual([reason]);
    // It does not try again by itself.
    expect(call().subscribed).toHaveLength(1);
    expect(mic.tracks.every(({ stopped }) => stopped)).toBe(true);
  });

  it('starts no call while Home Assistant is away, as the library would hold it back and start it later', async () => {
    call().connected = false;
    await startCall(hass, events);
    expect(ended).toEqual(['connection_lost']);
    expect(call().subscribed).toEqual([]);
  });

  it('gives up when the browser does not let sound start', async () => {
    FakeAudioContext.blocked = true;
    const starting = startCall(hass, events);
    await run(10_000);
    await starting;
    expect(ended).toEqual(['audio_blocked']);
    expect(call().subscribed).toEqual([]);
  });

  it('wakes the audio again when the browser puts it to sleep during a call', async () => {
    await connected();
    audio().state = 'suspended';
    audio().onstatechange?.();
    expect(audio().state).toBe('running');
  });
});

describe('microphone frames', () => {
  it('keep flowing as silence when the microphone gives nothing, at the pace of the clock', async () => {
    await connected();
    const before = call().frames.length;
    await run(9000);
    const silent = call().frames.slice(before);
    expect(silent.length).toBeGreaterThanOrEqual(80);
    expect(silent.length).toBeLessThanOrEqual(91);
    expect(silent.at(-1)!.data).toBe(btoa('\0'.repeat(4800)));
    expect(ended).toEqual([]);
  });

  it('are not made up for longer than ten seconds, as nobody could be heard', async () => {
    await connected();
    await run(9000);
    // A real frame, even of silence as from a muted microphone, starts the count again.
    FakeWorkletNode.latest.post(2400, 0);
    await run(9000);
    expect(ended).toEqual([]);
    await run(2000);
    expect(ended).toEqual(['mic_lost']);
  });

  it('may be silent for as long as the microphone gives them', async () => {
    await connected();
    for (let i = 0; i < 300; i++) {
      FakeWorkletNode.latest.post(2400, 0);
      await run(100);
    }
    expect(ended).toEqual([]);
  });

  it('add no silence while the microphone delivers', async () => {
    await connected();
    const before = call().frames.length;
    await talk(5000);
    expect(call().frames.length - before).toBe(50);
  });

  it('add no silence after a hiccup of the page', async () => {
    await connected();
    const before = call().frames.length;
    // The page hung for a second: its timer fires once, and then all of the chunks come.
    vi.setSystemTime(Date.now() + 1000);
    await run(100);
    for (let i = 0; i < 10; i++) FakeWorkletNode.latest.post();
    expect(call().frames.length - before).toBe(10);
  });

  it('end the call by itself after the page was frozen too long for it to have survived', async () => {
    await connected();
    vi.spyOn(performance, 'now').mockReturnValue(performance.now() + 60_000);
    await run(100);
    expect(ended).toEqual(['no_audio']);
  });
});

describe('a reply', () => {
  it('is played piece after piece, without a gap', async () => {
    await connected();
    for (let i = 0; i < 3; i++) call().event({ type: 'audio', data: speech(0.5) });
    const starts = audio().played.map(({ startsAt }) => startsAt!);
    expect(starts).toHaveLength(3);
    expect(starts[0]).toBeGreaterThanOrEqual(audio().currentTime);
    expect(starts[1]! - starts[0]!).toBeCloseTo(0.5);
    expect(starts[2]! - starts[1]!).toBeCloseTo(0.5);
  });

  it('shows speaking for as long as it is heard, whatever Home Assistant says meanwhile', async () => {
    await connected();
    call().event({ type: 'audio', data: speech(4) });
    call().state('speaking');
    call().event({ type: 'reply_end' });
    call().state('ready');
    await talk(3500);
    expect(phases).toEqual(['connecting', 'ready', 'speaking']);
    await talk(1000);
    expect(phases).toEqual(['connecting', 'ready', 'speaking', 'ready']);
  });

  it('is still speaking when its sound runs dry before the rest has come', async () => {
    await connected();
    call().event({ type: 'audio', data: speech(0.5) });
    await talk(2000);
    call().event({ type: 'audio', data: speech(0.5) });
    await talk(200);
    expect(phases.slice(2)).toEqual(['speaking']);
    call().event({ type: 'reply_end' });
    await talk(1000);
    expect(phases.slice(2)).toEqual(['speaking', 'ready']);
  });

  it('stops at once when the user cuts in, and goes straight to listening', async () => {
    await connected();
    for (let i = 0; i < 3; i++) call().event({ type: 'audio', data: speech(2) });
    await talk(500);
    call().event({ type: 'interrupt' });
    call().state('hearing');
    expect(audio().played.every(({ stopped }) => stopped)).toBe(true);
    expect(phases.slice(2)).toEqual(['speaking', 'hearing']);
    call().state('thinking');
    expect(phases.at(-1)).toBe('thinking');

    // The next reply does not wait for the time the last one would have taken.
    call().event({ type: 'audio', data: speech(1) });
    expect(audio().played.at(-1)!.startsAt! - audio().currentTime).toBeLessThan(0.5);
  });

  it('follows the work of a tool', async () => {
    await connected();
    for (const state of ['hearing', 'thinking', 'working', 'thinking']) call().state(state);
    expect(phases.slice(2)).toEqual(['hearing', 'thinking', 'working', 'thinking']);
  });

  it('gives its words, and how loud both sides are', async () => {
    await connected();
    call().event({ type: 'words', text: 'Hello ' });
    call().event({ type: 'words', text: 'there.' });
    expect(words).toBe('Hello there.');
    expect(meters!.voice()).toBeCloseTo(0.5);
    expect(meters!.mic()).toBeCloseTo(0.5);
  });

  it('calls for a shape when its word is heard, not when it arrives', async () => {
    await connected();
    call().event({ type: 'words', text: `${'Well now then. '.repeat(10)}The lights are ready.` });
    call().event({ type: 'audio', data: speech(14) });
    call().event({ type: 'reply_end' });
    await talk(3000);
    expect(shapes).toEqual([]);
    await talk(11_000);
    expect(shapes).toEqual(['bulb']);
  });

  it('lets weak words call for nothing', async () => {
    await connected();
    call().event({ type: 'words', text: 'It is bright and then dim in here. ' });
    call().event({ type: 'audio', data: speech(3) });
    call().event({ type: 'reply_end' });
    await talk(4000);
    expect(shapes).toEqual([]);
  });

  it('drops the shapes still to come when the user cuts in', async () => {
    await connected();
    call().event({ type: 'words', text: `${'Well now then. '.repeat(10)}The lights are ready.` });
    call().event({ type: 'audio', data: speech(14) });
    await talk(2000);
    call().event({ type: 'interrupt' });
    await talk(20_000);
    expect(shapes).toEqual([]);
  });
});

describe('every end', () => {
  /** Nothing of the call is left, and it was reported once. */
  async function expectOver(reason: string, subscribed = true): Promise<void> {
    await settle();
    expect(ended).toEqual([reason]);
    expect(mic.tracks.every(({ stopped }) => stopped)).toBe(true);
    for (const context of FakeAudioContext.made) expect(context.close).toHaveBeenCalledOnce();
    expect(call().released).toEqual(subscribed ? [call().callId] : []);
    expect(call().listening).toBe(0);
    expect(meters).toBeNull();
    const frames = call().frames.length;
    await run(60_000);
    expect(call().frames).toHaveLength(frames);
    expect(ended).toHaveLength(1);
    expect(vi.getTimerCount()).toBe(0);
  }

  it('by the user', async () => {
    const hangUp = await connected();
    call().event({ type: 'audio', data: speech(5) });
    hangUp();
    call().event({ type: 'ended', reason: 'user' });
    hangUp();
    await expectOver('user');
    expect(audio().played.every(({ stopped }) => stopped)).toBe(true);
  });

  it('by Home Assistant, after which it also unsubscribes', async () => {
    await connected();
    call().event({ type: 'ended', reason: 'max_length' });
    await expectOver('max_length');
  });

  it('by Home Assistant, together with the answer to the subscription', async () => {
    call().early = [{ type: 'state', state: 'connecting' }, { type: 'ended', reason: 'daily_limit' }];
    await startCall(hass, events);
    await expectOver('daily_limit');
  });

  it('by a lost connection', async () => {
    await connected();
    call().drop();
    await settle();
    expect(ended).toEqual(['connection_lost']);
    expect(mic.tracks[0]!.stopped).toBe(true);
    expect(audio().close).toHaveBeenCalledOnce();
  });

  it('by a microphone that is unplugged', async () => {
    await connected();
    mic.tracks[0]!.die();
    await expectOver('mic_lost');
  });

  it('by a microphone that was gone before it could be used', async () => {
    const question = mic.ask();
    const starting = startCall(hass, events);
    question.answer((track) => track.die());
    await starting;
    await expectOver('mic_lost', false);
  });

  it('by an event that cannot be handled', async () => {
    await connected();
    call().event({ type: 'audio', data: 'not base64!' });
    await expectOver('failed');
  });

  it('by a worklet that does not load', async () => {
    FakeAudioContext.badWorklet = true;
    await startCall(hass, events);
    await expectOver('failed', false);
  });

  it('by the user while the browser still asks about the microphone', async () => {
    const question = mic.ask();
    const stop = new AbortController();
    const starting = startCall(hass, events, stop.signal);
    stop.abort();
    expect(ended).toEqual(['user']);
    question.answer();
    await starting;
    expect(mic.tracks).toHaveLength(1);
    expect(call().subscribed).toEqual([]);
    await expectOver('user', false);
  });

  it('by the user while the call is being asked for', async () => {
    const stop = new AbortController();
    const subscribe = call().subscribeMessage;
    vi.spyOn(call(), 'subscribeMessage').mockImplementation((...args) => {
      const answer = subscribe(...args);
      stop.abort();
      return answer;
    });
    await startCall(hass, events, stop.signal);
    await expectOver('user');
  });
});
