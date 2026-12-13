import { pages, repository } from '#shared/seo';

export default discoveryFile('text/plain', ({ origin }) => {
  const docs = origin + pages.docs.path;
  return `# MiniHog

> ${pages.home.description}

Use \`npm install @minihog/core\` for the browser client or \`npm install @minihog/nuxt\` for the Nuxt 4 module. MiniHog is an independent MIT-licensed project.

## Guides

- [Compare MiniHog and posthog-js bundle sizes](${origin}/#comparison)
- [Install MiniHog and choose a PostHog region](${docs})
- [Capture pageviews, clicks and custom events](${docs}#capture)
- [Manage consent and identity](${docs}#consent)
- [Configure the Nuxt proxy and defer startup](${docs}#nuxt)
- [Find the import for each feature](${docs}#api)
- [Configure session replay and web vitals](${docs}#replay)
- [Read a feature flag and its payload](${docs}#flags)
- [Check compatibility before migrating from posthog-js](${docs}#compatibility)
- [Test events, consent and feature flags locally](${origin}${pages.playground.path})

## Reference

- [Core API](https://raw.githubusercontent.com/stefashkaa/minihog/main/packages/core/README.md)
- [Nuxt module options](https://raw.githubusercontent.com/stefashkaa/minihog/main/packages/nuxt/README.md)
- [Benchmark methodology and results](https://raw.githubusercontent.com/stefashkaa/minihog/main/COMPARISON.md)
- [Source code and issues](${repository})
`;
});
