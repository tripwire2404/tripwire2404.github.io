import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, 'index.html'),
        about: resolve(import.meta.dirname, 'about.html'),
        songs: resolve(import.meta.dirname, 'songs.html'),
        updates: resolve(import.meta.dirname, 'updates.html'),
      },
    },
  },
});
