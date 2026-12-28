import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createCallPhase, READY_HOLD_MS, THINKING_MS, type CallPhase } from '../src/callphase';
import { PHASE_LABELS } from '../src/strings';

let seen: (CallPhase | null)[];
let call: ReturnType<typeof createCallPhase>;
beforeEach(() => {
  vi.useFakeTimers();
  seen = [];
  call = createCallPhase((phase) => seen.push(phase));
});
afterEach(() => void vi.useRealTimers());

/** A call that is live and past the moment it holds "ready". */
function talking(): void {
  call.start();
  call.live();
  vi.advanceTimersByTime(READY_HOLD_MS);
}

describe('the stage of a call', () => {
  it('is connecting from the press of the button until the call is live, then ready', () => {
    call.start();
    vi.advanceTimersByTime(20_000);
    expect(seen).toEqual(['connecting']);
    call.live();
    vi.advanceTimersByTime(20_000);
    expect(seen).toEqual(['connecting', 'ready']);
  });

  it('holds ready for a moment as the call goes live, even if someone speaks at once', () => {
    call.start();
    call.live();
    call.setSpeaking(true);
    vi.advanceTimersByTime(READY_HOLD_MS - 1);
    expect(call.phase).toBe('ready');
    vi.advanceTimersByTime(1);
    expect(call.phase).toBe('speaking');
  });

  it('follows who is speaking', () => {
    talking();
    call.setSpeaking(true);
    call.setHearing(true);
    call.setSpeaking(false);
    call.setHearing(false);
    call.setSpeaking(true);
    call.setSpeaking(false);
    expect(seen.slice(2)).toEqual(['speaking', 'hearing', 'thinking', 'speaking', 'ready']);
  });

  it('does not say to start talking while a reply is awaited, unless none comes', () => {
    talking();
    call.setHearing(true);
    call.setHearing(false);
    vi.advanceTimersByTime(THINKING_MS - 1);
    expect(call.phase).toBe('thinking');
    vi.advanceTimersByTime(1);
    expect(call.phase).toBe('ready');
    // The user goes on after a pause, and the wait starts afresh.
    call.setHearing(true);
    call.setHearing(false);
    vi.advanceTimersByTime(THINKING_MS / 2);
    call.setHearing(true);
    vi.advanceTimersByTime(THINKING_MS);
    expect(call.phase).toBe('hearing');
  });

  it('says it is working while a tool runs, however long, then waits for the reply', () => {
    talking();
    call.setHearing(true);
    call.setHearing(false);
    call.setWorking(true);
    vi.advanceTimersByTime(THINKING_MS * 3);
    expect(call.phase).toBe('working');
    call.setWorking(false);
    expect(call.phase).toBe('thinking');
    vi.advanceTimersByTime(THINKING_MS);
    expect(call.phase).toBe('ready');
  });

  it('puts whoever is being heard ahead of the work', () => {
    talking();
    call.setWorking(true);
    call.setSpeaking(true);
    expect(call.phase).toBe('speaking');
    call.setHearing(true);
    expect(call.phase).toBe('hearing');
    call.setHearing(false);
    call.setSpeaking(false);
    expect(call.phase).toBe('working');
  });

  it('stays speaking when the work ends during the reply, and has no reply left to wait for', () => {
    talking();
    call.setWorking(true);
    call.setSpeaking(true);
    call.setWorking(false);
    expect(call.phase).toBe('speaking');
    call.setSpeaking(false);
    expect(call.phase).toBe('ready');
  });

  it('ends from any stage, and starts the next call clean', () => {
    call.start();
    call.live();
    call.setSpeaking(true);
    call.setWorking(true);
    call.end();
    vi.advanceTimersByTime(5000);
    call.setHearing(true);
    expect(seen).toEqual(['connecting', 'ready', null]);
    call.start();
    call.live();
    vi.advanceTimersByTime(5000);
    expect(seen.slice(3)).toEqual(['connecting', 'ready']);
  });

  it('has a label of its own for each stage', () => {
    expect(new Set(Object.values(PHASE_LABELS)).size).toBe(6);
    expect(PHASE_LABELS.working).toBe('Working');
  });
});
