/** The built card: one file, the same every time, with the microphone worklet inside it. */
import { afterEach, describe, expect, it, vi } from 'vitest';
// @ts-ignore The bundler is plain JavaScript and ships no types.
import { bundle } from '../bundle.mjs';

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('the build', () => {
  it('gives the same file every time, with Unix line endings and no source map', async () => {
    const first: string = await bundle();
    expect(await bundle()).toBe(first);
    expect(first.length).toBeGreaterThan(1000);
    expect(first).not.toContain('\r');
    expect(first).not.toContain('sourceMappingURL');
  });

  it('keeps the copyright notice of the library it carries', async () => {
    const code: string = await bundle();
    expect(code).toMatch(/@license\s+\* Copyright .* Three\.js Authors\s+\* SPDX-License-Identifier: MIT/);
  });

  it('carries the microphone worklet as a Blob URL that posts 100 ms chunks', async () => {
    const code: string = await bundle();
    // As much of a page as the card needs to register itself.
    const define = vi.fn();
    vi.stubGlobal('HTMLElement', class {});
    vi.stubGlobal('customElements', { get: () => undefined, define });
    vi.stubGlobal('window', {});
    const card = await import(/* @vite-ignore */ `data:text/javascript,${encodeURIComponent(code)}`);
    expect(define).toHaveBeenCalledExactlyOnceWith('constellation-card', expect.any(Function));
    const blobs: Blob[] = [];
    vi.spyOn(URL, 'createObjectURL').mockImplementation((blob) => (blobs.push(blob as Blob), 'blob:worklet'));

    expect(card.micWorkletUrl()).toBe('blob:worklet');
    expect(blobs[0]!.type).toBe('text/javascript');

    // Run the worklet as the audio thread would, with its three globals faked.
    const posted: ArrayBuffer[] = [];
    class Processor {
      port = { postMessage: (chunk: ArrayBuffer) => void posted.push(chunk) };
    }
    const registered = new Map<string, new () => Processor & { process(inputs: Float32Array[][]): boolean }>();
    new Function('sampleRate', 'AudioWorkletProcessor', 'registerProcessor', await blobs[0]!.text())(
      48_000,
      Processor,
      (name: string, processor: never) => registered.set(name, processor),
    );
    const mic = new (registered.get('mic')!)();
    for (let i = 0; i < 40; i++) expect(mic.process([[new Float32Array(128)]])).toBe(true);
    // 5120 samples at 48 kHz is 2560 at 24 kHz: one full chunk of 2400.
    expect(posted.map((chunk) => chunk.byteLength)).toEqual([4800]);
  });
});
