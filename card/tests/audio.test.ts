import { describe, expect, it } from 'vitest';
import { AUDIO_RATE, createEncoder, createResampler, fromPcm16, toPcm16 } from '../src/audio';

describe('the microphone samples', () => {
  it('are sent at 24 kHz', () => {
    expect(AUDIO_RATE).toBe(24_000);
  });

  it('averages down to the lower rate, across block boundaries', () => {
    const half = createResampler(48_000);
    expect(half(Float32Array.of(0, 1, 0.5))).toEqual([0.5]);
    expect(half(Float32Array.of(0.5, -1, -1))).toEqual([0.5, -1]);
    const odd = createResampler(36_000);
    expect(odd(Float32Array.of(0.25, 1, 0.25))).toEqual([0.5, 0.5]);
  });

  it('keeps one second as one second from 44.1 kHz', () => {
    const resample = createResampler(44_100);
    let count = 0;
    for (let i = 0; i < 441; i++) count += resample(new Float32Array(100)).length;
    expect(Math.abs(count - 24_000)).toBeLessThanOrEqual(1);
  });

  it('writes 16-bit little-endian, clipped, and reads it back', () => {
    const data = toPcm16([0, 1, -1, 2, 0.5]);
    expect([...new Uint8Array(data)]).toEqual([0, 0, 255, 127, 0, 128, 255, 127, 0, 64]);
    expect([...fromPcm16(data)].map((v) => Math.round(v * 100) / 100)).toEqual([0, 1, -1, 1, 0.5]);
  });

  it('cuts the stream into 100 ms chunks', () => {
    const encode = createEncoder(48_000);
    const sizes: number[] = [];
    for (let i = 0; i < 100; i++) sizes.push(...encode(new Float32Array(128)).map((c) => c.byteLength));
    // 12800 samples in is 6400 out: two full chunks.
    expect(sizes).toEqual([4800, 4800]);
  });
});
