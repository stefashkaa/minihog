# @minihog/nuxt

## 0.1.2

### Patch Changes

- Core | Nuxt:
  - Updated development tooling and pnpm to 12.29.0.
  - Removed `devDependencies` and `scripts` from published package manifests.

- Core:
  - Updated the bundled rrweb session recorder from 2.2.2 to 2.4.0.
  - Updated the rrweb console recording development dependency to 2.4.0.
  - Prevented excessive regex backtracking when parsing malformed stack traces and normalizing API and asset hosts.
  - Refactored browser detection, autocapture, and restoration of stored identities and sessions.
  - Simplified event batching, retry logic, and HTTP response handling.
  - Refactored heatmap buffering, replay sampling, and Web Vitals attribution filtering.

- Nuxt:
  - Prevented excessive regex backtracking when normalizing proxy paths.
  - Simplified asset host selection and module alias generation.
  - Updated the Vue development dependency to 3.5.47.

- Updated dependencies []:
  - @minihog/core@0.1.2

## 0.1.1

### Patch Changes

- Core | Nuxt:
  - Updated development tooling, Nuxt integration, and pnpm to 12.25.1.

- Updated dependencies []:
  - @minihog/core@0.1.1

## 0.1.0

### Minor Changes

- Core | Nuxt:
  - Made the initial release of small, modular PostHog client for modern browsers.
  - Made the initial release of nuxt module for MiniHog with a same-origin PostHog proxy and deferred startup.
