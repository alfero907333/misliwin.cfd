// @ts-check
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    site: env.PUBLIC_BASE_URL || 'https://misliwin.cfd',
    output: "server",
    adapter: cloudflare({
      platformProxy: {
        enabled: false
      }
    }),
    integrations: [sitemap()],
    vite: {
      plugins: [tailwindcss()]
    }
  };
});
