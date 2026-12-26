import { defineConfig } from 'vitest/config';

// Separate from vite.config.ts because the React Router plugin only makes sense for the app build.
export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    environment: 'jsdom',
    pool: 'threads',
    setupFiles: ['./tests/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}', 'scripts/**/*.test.ts'],
    // Coverage is of the logic, as the specification sets it. Components are proven by the browser tests.
    coverage: {
      provider: 'v8',
      reporter: ['text', 'lcov'],
      include: ['src/**/model/**/*.ts', 'src/shared/lib/**/*.ts'],
      exclude: ['**/*.test.ts'],
      thresholds: { lines: 80 },
    },
  },
});
