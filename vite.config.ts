import { devtools } from '@tanstack/devtools-vite';
import { defineConfig } from 'vite';

import { tanstackRouter } from "@tanstack/router-plugin/vite";

import babel from '@rolldown/plugin-babel';
import tailwindcss from '@tailwindcss/vite';
import viteReact, { reactCompilerPreset } from '@vitejs/plugin-react';
import { nitro } from 'nitro/vite';

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    devtools(),
    nitro({ rollupConfig: { external: [/^@sentry\//] } }),
    tailwindcss(),
    tanstackRouter({
      target: "react",
      routeToken: "layout", // <-- Add this line
    }),
    viteReact(),
    babel({ presets: [reactCompilerPreset()] }),
  ],
});

export default config
