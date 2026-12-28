/**
 * Builds the card into the single file that the integration serves. The same
 * source must give the same bytes on any machine, as CI compares the result
 * with the committed file.
 */
import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));

const shared = { absWorkingDir: here, bundle: true, minify: true, write: false, target: 'es2022', legalComments: 'none' };

/** The card as a string. */
export async function bundle() {
  // The worklet is loaded by itself on the audio thread, so it is built first and carried as text.
  const worklet = await build({ ...shared, entryPoints: ['src/mic-worklet.ts'], format: 'iife' });
  const card = await build({
    ...shared,
    entryPoints: ['src/index.ts'],
    format: 'esm',
    // The library's licence asks that its notice goes wherever its code does.
    legalComments: 'eof',
    banner: { js: '/* Constellation dashboard card. MIT License. */' },
    define: { MIC_WORKLET_SOURCE: JSON.stringify(worklet.outputFiles[0].text) },
  });
  return card.outputFiles[0].text;
}
