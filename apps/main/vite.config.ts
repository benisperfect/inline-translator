import { defineConfig } from 'vite';
import { fileURLToPath, URL } from 'url'; 
import viteReact from '@vitejs/plugin-react';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';

const config = defineConfig(() => ({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  plugins: [
    tanstackStart(),
    viteReact(),
  ],
  tsconfigPaths: true,
}));

export default config;