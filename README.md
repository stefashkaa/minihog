<h1>
  <a href="https://minihog.desourcelabs.com/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/stefashkaa/minihog/main/docs/assets/minihog-map.jpg">
      <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/stefashkaa/minihog/main/docs/assets/minihog-map-light.jpg">
      <img alt="MiniHog · Modular PostHog analytics" src="https://raw.githubusercontent.com/stefashkaa/minihog/main/docs/assets/minihog-map.jpg">
    </picture>
  </a>
</h1>

[![Core](https://img.shields.io/npm/v/@minihog/core?color=blue&logo=typescript)](https://www.npmjs.com/package/@minihog/core)
[![Nuxt](https://img.shields.io/npm/v/@minihog/nuxt?color=blue&logo=nuxt)](https://www.npmjs.com/package/@minihog/nuxt)
[![License](https://img.shields.io/badge/license-MIT-blue)](https://github.com/stefashkaa/minihog/blob/main/LICENSE)
<br />
[![Coverage](https://codecov.io/gh/stefashkaa/minihog/branch/main/graph/badge.svg)](https://codecov.io/gh/stefashkaa/minihog)
[![SonarCloud](https://sonarcloud.io/api/project_badges/measure?project=stefashkaa_minihog&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=stefashkaa_minihog)
[![Ask Context7](https://img.shields.io/badge/Ask%20Context7-059669.svg?logo=data:image/svg%2bxml;base64,PHN2ZyB3aWR0aD0iMjgiIGhlaWdodD0iMjgiIHZpZXdCb3g9IjAgMCAyOCAyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTI0IDBINEMxLjc5MDg2IDAgMCAxLjc5MDg2IDAgNFYyNEMwIDI2LjIwOTEgMS43OTA4NiAyOCA0IDI4SDI0QzI2LjIwOTEgMjggMjggMjYuMjA5MSAyOCAyNFY0QzI4IDEuNzkwODYgMjYuMjA5MSAwIDI0IDBaIiBmaWxsPSIjRjdGMkU4IiBmaWxsLW9wYWNpdHk9IjAuNjUiLz4KPHBhdGggZD0iTTEwLjYgMTUuMjk5MkMxMC42IDE3LjQ5OTIgOS43MDAwNSAxOS4zOTkyIDguMjAwMDUgMjEuMDk5MkgxMS42VjIyLjc5OTJINi4zMDAwNVYyMS4xOTkyQzguMDAwMDUgMTkuMzk5MiA4LjYwMDA1IDE3Ljg5OTIgOC42MDAwNSAxNS4yOTkySDEwLjZaTTE3LjQgMTUuMjk5MkMxNy40IDE3LjQ5OTIgMTguMyAxOS4zOTkyIDE5LjggMjEuMDk5MkgxNi40VjIyLjc5OTJIMjEuN1YyMS4xOTkyQzIwIDE5LjM5OTIgMTkuNCAxNy44OTkyIDE5LjQgMTUuMjk5MkgxNy40Wk0xMC42IDEyLjY5OTJDMTAuNiAxMC40OTkyIDkuNzAwMDUgOC41OTkyMiA4LjIwMDA1IDYuODk5MjJIMTEuNlY1LjE5OTIySDYuMzAwMDVWNi43OTkyMkM4LjAwMDA1IDguNTk5MjIgOC42MDAwNSAxMC4wOTkyIDguNjAwMDUgMTIuNjk5MkgxMC42Wk0xNy40IDEyLjY5OTJDMTcuNCAxMC40OTkyIDE4LjMgOC41OTkyMiAxOS44IDYuODk5MjJIMTYuNFY1LjE5OTIySDIxLjdWNi43OTkyMkMyMCA4LjU5OTIyIDE5LjQgMTAuMDk5MiAxOS40IDEyLjY5OTJIMTcuNFoiIGZpbGw9ImJsYWNrIi8+Cjwvc3ZnPgo=)](https://context7.com/stefashkaa/minihog)
[![Ask DeepWiki](https://img.shields.io/badge/Ask%20DeepWiki-1c398e.svg?logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0OCA0OCIgZmlsbD0iI2NiY2JjYiIgYXJpYS1oaWRkZW49InRydWUiPjxwYXRoIGQ9Ik0xOC42IDIwLjFxMS0uNiAyLjItLjZoLjNhNCA0IDAgMCAxIDIgLjdoLjJ2LjFsMSAxaC4xdi4yaC4xbC4xLjF2LjFxLjcgMSAuNyAyLjN0LS42IDIuMnYuMWwtLjIuMkE0IDQgMCAwIDEgMjMgMjhoLS4ydi4xbC0xLjQuNGgtLjVxLTEuMyAwLTIuMy0uNWwtNC4xLTIuNC04LjMgNC44djkuNWw4LjMgNC44IDguMi00LjhWMzVxMC0xLjIuNi0yLjJ2LS4xbC4yLS4yYTQgNCAwIDAgMSAxLjctMS41bDEuMy0uNGguNnExLjMgMCAyLjMuNmw0LjIgMi4zIDguMi00Ljd2LTkuNmwtOC4yLTQuNy00LjIgMi4zcS0xIC42LTIuMi42aC0uM2E0IDQgMCAwIDEtMi0uNmwtLjItLjEtMS0xaC0uMXYtLjJoLS4xbC0uMS0uMnYtLjFxLS43LTEtLjctMi4yVjguMmwtOC4yLTQuNy04LjMgNC43djkuNWw4LjIgNC44eiIvPjwvc3ZnPg==)](https://deepwiki.com/stefashkaa/minihog)

Modular PostHog analytics for modern browsers. Import the features you use: events, pageviews, autocapture, heatmaps, feature flags, surveys, errors, web vitals, or session replay.

| Package                                                                                    | Purpose                                                |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------ |
| [`@minihog/core`](https://github.com/stefashkaa/minihog/blob/main/packages/core/README.md) | Framework-independent TypeScript client                |
| [`@minihog/nuxt`](https://github.com/stefashkaa/minihog/blob/main/packages/nuxt/README.md) | Nuxt 4 module, same-origin proxy, and deferred startup |

## Why MiniHog?

I was using `posthog-js` as usual when Lighthouse flagged several issues: legacy JavaScript, unused recorder code, and a survey renderer loaded even with surveys disabled. I wanted to keep the analytics features I used while shipping less JavaScript and having more control over what reached the browser. That's why I built MiniHog.

MiniHog gives each feature its own ESM entry point so your bundler can remove unused features. Its builds target modern browsers without adding polyfills, and every executable module comes from your application build. You choose which features to enable and when collection starts. The Nuxt module adds a same-origin proxy and manual startup, so analytics can wait until critical UI is ready.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/stefashkaa/minihog/main/docs/assets/lighthouse-comparison-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/stefashkaa/minihog/main/docs/assets/lighthouse-comparison.png">
  <img alt="Lighthouse flagged legacy and unused JavaScript in posthog-js. MiniHog passed both audits with replay and diagnostics enabled." src="https://raw.githubusercontent.com/stefashkaa/minihog/main/docs/assets/lighthouse-comparison-dark.png">
</picture>

> The Lighthouse excerpts show zero analytics-related legacy or unused JavaScript findings after switching to MiniHog. Session replay, console and network diagnostics, and web vitals stayed enabled.

See the [comparison with posthog-js](https://github.com/stefashkaa/minihog/blob/main/COMPARISON.md) for measured bundle sizes, startup CPU, capture timings, and reproduction steps.

## Browser

```sh
npm install @minihog/core
```

```ts
import { createMiniHog } from '@minihog/core';
import { startBrowserCapture } from '@minihog/core/browser';

const analytics = createMiniHog('phc_public_project_token', {
  apiHost: 'https://eu.i.posthog.com'
});

startBrowserCapture(analytics);
analytics.capture('project_opened', { slug: 'example' });
```

See the [core guide](https://github.com/stefashkaa/minihog/blob/main/packages/core/README.md) for client options, identity, consent, and optional features.

## Nuxt

```sh
npm install @minihog/nuxt
```

```ts
export default defineNuxtConfig({
  modules: ['@minihog/nuxt'],
  minihog: {
    host: 'https://eu.i.posthog.com',
    start: 'manual'
  }
});
```

Set `NUXT_PUBLIC_MINIHOG_KEY` to your public project token. Call `await useMiniHog().start()` when the application is ready to collect analytics.

The module proxies supported ingestion endpoints through `/api/_ph`. See the [Nuxt guide](https://github.com/stefashkaa/minihog/blob/main/packages/nuxt/README.md) for automatic startup, consent, and optional diagnostics.

## Compatibility

MiniHog targets ES2022 browsers and uses an explicit API with camelCase methods. Migrating from `posthog-js` requires updating calls and checking [supported features](https://github.com/stefashkaa/minihog/blob/main/packages/core/README.md#entry-points), [identity migration](https://github.com/stefashkaa/minihog/blob/main/packages/core/README.md#identity-and-groups), and [compatibility](https://github.com/stefashkaa/minihog/blob/main/packages/core/README.md#compatibility).

MiniHog is an independent project and is not affiliated with PostHog.

## Contributing

See [CONTRIBUTING.md](https://github.com/stefashkaa/minihog/blob/main/CONTRIBUTING.md) for development setup, the demo, and checks. Report vulnerabilities through [SECURITY.md](https://github.com/stefashkaa/minihog/blob/main/SECURITY.md).

## License

The packages and demo are MIT licensed. See [third-party notices](https://github.com/stefashkaa/minihog/blob/main/THIRD_PARTY_NOTICES.md) for the bundled rrweb recorder.
