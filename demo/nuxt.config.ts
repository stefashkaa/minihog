import { defineNuxtConfig } from 'nuxt/config';
import { firefoxViewportBootstrap } from './app/lib/firefox-viewport';

export default defineNuxtConfig({
  compatibilityDate: '2026-05-30',
  modules: ['@minihog/nuxt', '@desource/context7-widget-nuxt'],
  devtools: { enabled: false },
  css: ['~/assets/styles.css'],
  minihog: { start: 'manual' },
  context7Widget: {
    lazy: true,
    defaults: {
      widgetId: 'minihog-docs',
      title: 'Ask the Eye',
      launcherLabel: 'Ask the Eye',
      placeholder: 'Ask about MiniHog…',
      initialMessage:
        'I’m **MiniHog’s AI guide** for TypeScript and Nuxt.\n\nTry “How do I capture `ring_found` only after consent?”',
      position: 'center',
      theme: 'dark',
      color: '#edc17b',
      panelWidth: '36rem',
      panelHeight: '38rem'
    }
  },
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
