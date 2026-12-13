export const defaultSiteUrl = 'https://minihog.desourcelabs.com';
export const repository = 'https://github.com/stefashkaa/minihog';

export const pages = {
  home: {
    path: '/',
    name: 'MiniHog',
    title: 'MiniHog · Modular PostHog analytics for TypeScript and Nuxt',
    description:
      'MiniHog is a modular PostHog client for TypeScript and Nuxt. Start with the 3.62 KiB gzipped event core and add feature flags, replay, or web vitals separately.'
  },
  docs: {
    path: '/docs',
    name: 'Documentation',
    title: 'MiniHog documentation · TypeScript and Nuxt',
    description:
      'Set up MiniHog in TypeScript or Nuxt, capture your first event, and control when PostHog receives data.'
  },
  playground: {
    path: '/playground',
    name: 'Playground',
    title: 'MiniHog playground · Test PostHog events locally',
    description:
      'Inspect event JSON, change consent, and try feature flags with MiniHog in your browser. Playground events stay in this tab.'
  }
} as const;

export function siteInfo(config: { siteUrl: string; siteIndexable: boolean | string }) {
  const url = new URL(config.siteUrl);
  if (
    !['https:', 'http:'].includes(url.protocol) ||
    url.username ||
    url.password ||
    url.pathname !== '/' ||
    url.search ||
    url.hash
  ) {
    throw new Error('NUXT_PUBLIC_SITE_URL must be an HTTP(S) origin without a path, credentials, query or fragment.');
  }
  return { origin: url.origin, indexable: String(config.siteIndexable) !== 'false' };
}
