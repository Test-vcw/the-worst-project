import { defineConfig } from 'vitest/config';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
  test: {
    globals: true,
    environment: 'jsdom',
    globalSetup: './src/setupTests.ts',
    setupFiles: ['./src/setupTests.ts'],
    include: ['src/**/*.{test,spec}.{js,ts,jsx,tsx}'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules/',
        'src/setupTests.ts',
        '**/*.config.*',
      ],
    },
    server: {
      deps: {
        inline: ['vue'],
      },
    },
  },
  resolve: {
    alias: {
      vue: '@vue/runtime-dom',
    },
  },
});
