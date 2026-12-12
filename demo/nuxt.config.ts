import { defineNuxtConfig } from 'nuxt/config';
import { firefoxViewportBootstrap } from './app/lib/firefox-viewport';

export default defineNuxtConfig({
  compatibilityDate: '2026-05-30',
  modules: ['@minihog/nuxt'],
  devtools: { enabled: false },
  css: ['~/assets/styles.css'],
  minihog: { start: 'manual' },
  vite: {
    optimizeDeps: {
      include: ['ogl']
    }
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      script: [{ key: 'firefox-viewport', innerHTML: firefoxViewportBootstrap }],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]
    }
  }
});
