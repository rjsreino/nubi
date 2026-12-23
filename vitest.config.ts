import { defineConfig } from 'vitest/config';

// One root run covers every workspace package, so `pnpm test <file>` works from the root.
export default defineConfig({
  test: {
    include: ['{apps,packages,tools}/*/src/**/*.test.ts'],
  },
});
