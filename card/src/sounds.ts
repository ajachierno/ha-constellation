/**
 * Gives the sounds of `sfx.ts` their moments. The sphere does not say when it takes up a shape or lets one go,
 * so this follows the same words through the same pacing.
 */
import type { CallPhase } from './callphase';
import { createSequence } from './sequence';
import { createSfx, type Kind, type Volume } from './sfx';
import { SHAPES } from './shapes/index';

const LOOK_MS = 100;
const KINDS: Record<string, Kind> = { entering: 'enter', morphing: 'morph', exiting: 'exit' };
const known = new Map(SHAPES.map((shape) => [shape.id, shape]));

/** `still` is whether motion is switched off, and with it the sounds of shapes. */
export function createSounds(volume: Volume, still: () => boolean) {
  let context: AudioContext | undefined;
  const sfx = createSfx({
    makeContext: () => (context = new AudioContext()),
    hidden: () => document.hidden,
    still,
    // The volume is a setting of the card, so it is not remembered in the browser.
    storage: { getItem: () => volume, setItem() {} },
  });
  const sequence = createSequence(
    () => performance.now() / 1000,
    (id) => known.get(id)?.scene,
    (id) => known.get(id)?.urgent ?? false,
  );
  let turn = 0;
  let timer: ReturnType<typeof setTimeout> | undefined;

  function follow(): void {
    sequence.tick();
    if (sequence.turn !== turn) {
      turn = sequence.turn;
      sfx.shape(KINDS[sequence.phase]!, known.get(sequence.shape ?? '')?.family ?? null);
    }
    clearTimeout(timer);
    if (sequence.phase !== 'sphere') timer = setTimeout(follow, LOOK_MS);
  }

  return {
    /** The user has tapped, which is when a browser lets sound start. */
    allow: sfx.allow,
    call: sfx.call,
    /** The sphere was given this shape. */
    shape(id: string | null): void {
      if (id === null) sequence.end();
      else sequence.cue(id, true);
      follow();
    },
    phase(phase: CallPhase | null): void {
      sfx.setVoice(phase === 'speaking');
      sequence.setSpeaking(phase === 'speaking');
      if (phase === 'hearing') sequence.dropWaiting();
    },
    dispose(): void {
      clearTimeout(timer);
      sfx.hush();
      context?.close().catch(() => {});
    },
  };
}
