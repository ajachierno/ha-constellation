import { defineConfig } from 'vitest/config';

// The build test runs esbuild, which can take a few seconds on a cold or busy machine.
export default defineConfig({ test: { testTimeout: 15_000 } });
