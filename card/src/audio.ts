/** Microphone and speaker sample handling. No browser APIs here. */

/** Audio is 16-bit little-endian mono PCM at this rate, both ways. */
export const AUDIO_RATE = 24_000;

/** Samples per chunk sent: 100 ms. */
export const CHUNK = AUDIO_RATE / 10;

/**
 * Changes the sample rate of a stream, block by block. Each output sample is the
 * average of the stretch of input it covers, which also takes the edge off the
 * aliasing when the rate goes down.
 */
export function createResampler(from: number, to = AUDIO_RATE): (block: Float32Array) => number[] {
  const ratio = from / to;
  let sum = 0;
  let filled = 0;
  return (block) => {
    const out: number[] = [];
    for (const sample of block) {
      let left = 1;
      while (left > 1e-9) {
        const take = Math.min(left, ratio - filled);
        sum += sample * take;
        filled += take;
        left -= take;
        if (filled >= ratio - 1e-9) {
          out.push(sum / ratio);
          sum = filled = 0;
        }
      }
    }
    return out;
  };
}

/** Floats from -1 to 1 as 16-bit little-endian PCM. */
export function toPcm16(samples: ArrayLike<number>): ArrayBuffer {
  const view = new DataView(new ArrayBuffer(samples.length * 2));
  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]!));
    view.setInt16(i * 2, Math.round(s < 0 ? s * 0x8000 : s * 0x7fff), true);
  }
  return view.buffer;
}

export function fromPcm16(data: ArrayBuffer): Float32Array<ArrayBuffer> {
  const view = new DataView(data);
  return Float32Array.from({ length: data.byteLength >> 1 }, (_, i) => view.getInt16(i * 2, true) / 0x8000);
}

/** Turns microphone blocks into the chunks that are sent. */
export function createEncoder(rate: number): (block: Float32Array) => ArrayBuffer[] {
  const resample = createResampler(rate);
  let held: number[] = [];
  return (block) => {
    for (const sample of resample(block)) held.push(sample);
    const chunks: ArrayBuffer[] = [];
    while (held.length >= CHUNK) chunks.push(toPcm16(held.splice(0, CHUNK)));
    return chunks;
  };
}
