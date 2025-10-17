import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'AetheriumCore',
      fileName: (format) => `aetherium-core.${format}.js`
    },
    rollupOptions: {
      external: [/^lit/]
    }
  }
});
