<script setup lang="ts">
import type { NuxtError } from '#app';
import { reloadNuxtApp, useSeoMeta } from '#imports';

const { error } = defineProps<{ error: NuxtError }>();
const received = Number(error.status ?? error.statusCode);
const status = Number.isInteger(received) && received >= 400 && received < 600 ? received : 500;
const code = String(status);
const canRetry = status >= 500 || status === 429;

function message() {
  switch (status) {
    case 404:
      return {
        label: 'Page not found',
        title: 'Off the map.',
        detail: 'Even the Eye lost track of this page. Check the URL or take the road home.'
      };
    case 401:
    case 403:
      return {
        label: 'Access denied',
        title: 'You shall not pass.',
        detail: 'You don’t have access to this page. The MiniHog docs are open to everyone.'
      };
    case 429:
      return {
        label: 'Too many requests',
        title: 'A little rest.',
        detail: 'Too many requests reached the tower at once. Wait a moment and try again.'
      };
    default:
      return canRetry
        ? {
            label: 'Server error',
            title: 'The beacon is out.',
            detail: 'MiniHog couldn’t load this page. Try again in a moment.'
          }
        : {
            label: 'Request failed',
            title: 'Road closed.',
            detail: 'MiniHog couldn’t open this URL. Check the address or browse the docs.'
          };
  }
}

const { label, title, detail } = message();
useSeoMeta({ title: `${code} · ${label} · MiniHog`, robots: 'noindex, nofollow' });
</script>

<template>
  <div class="error-page">
    <a class="skip-link" href="#main">Skip to content</a>
    <SiteHeader />
    <main id="main">
      <div class="container">
        <div class="copy">
          <div class="status" aria-hidden="true">
            <span>{{ code[0] }}</span>
            <svg v-if="code[1] === '0'" class="compass" viewBox="-60 -60 120 120" fill="none" stroke="currentColor">
              <circle r="47" opacity=".42" />
              <circle r="43" stroke-width="4" stroke-dasharray="1 4.629" />
              <circle r="39" stroke-width="1.8" />
              <circle r="32" opacity=".65" />
              <g v-for="n in 4" :key="n" :transform="`rotate(${n * 90})`">
                <path d="M0-58 2-49 0-47-2-49Z" fill="currentColor" />
                <path d="M0-38 6-9 21-21 9-6 38 0" />
                <path d="M0-38 6-9 0 0ZM0 0 21-21 9-6Z" fill="currentColor" stroke="none" />
              </g>
              <circle r="6" fill="#37200e" />
              <circle r="2" fill="currentColor" />
            </svg>
            <span v-else>{{ code[1] }}</span>
            <span>{{ code[2] }}</span>
          </div>
          <h1>
            <span class="sr-only">{{ code }} · {{ label }}. </span>{{ title }}
          </h1>
          <p>{{ detail }}</p>
          <div class="actions">
            <button v-if="canRetry" type="button" class="button primary" @click="reloadNuxtApp({ force: true })">
              <svg
                class="retry"
                viewBox="0 0 24 24"
                width="19"
                height="19"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                aria-hidden="true"
              >
                <path d="M20 10a8 8 0 1 0 0 5M20 4v6h-6" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
              Try again
            </button>
            <NuxtLink to="/" replace class="button" :class="canRetry ? 'secondary' : 'primary'">
              <SiteIcon name="arrow" class="back" />Back home
            </NuxtLink>
            <NuxtLink v-if="!canRetry" to="/docs" replace class="button secondary">
              <SiteIcon name="book" />Read the docs
            </NuxtLink>
          </div>
        </div>
        <TravellerMap />
      </div>
    </main>
    <DocsChat />
  </div>
</template>

<style scoped>
main {
  display: flex;
  height: var(--vh-100);
  padding-top: var(--header-height);
  overflow: clip;
  background: radial-gradient(ellipse at 63% 52%, #26160b, transparent 62%), #0b0907;
}
.container {
  display: grid;
  grid-template-columns: 44% 56%;
  grid-template-rows: 100%;
  align-items: center;
}
.copy {
  position: relative;
  z-index: 1;
}
.status {
  display: flex;
  align-items: center;
  gap: 0.025em;
  color: var(--gold);
  font: 520 clamp(5rem, min(13vw, var(--vh) * 21), 13rem) / 1 var(--display);
  margin: 0 0 0.12em -0.025em;
}
.status span {
  background: linear-gradient(#fff0c2 10%, #edc17b 54%, #a3682b 95%);
  background-clip: text;
  -webkit-text-fill-color: transparent;
}
.compass {
  width: 0.97em;
  height: 0.97em;
  transform: translateY(-0.055em);
  color: #f4c87f;
  filter: drop-shadow(0 0 12px #ec8b2340);
}
@media (forced-colors: active) {
  .status span {
    -webkit-text-fill-color: currentColor;
  }
}
h1 {
  font-size: clamp(2.25rem, min(4.7vw, var(--vh) * 8.6), 4.6rem);
  margin-bottom: 0.3em;
}
p {
  color: #d1cbc3;
  max-width: 39ch;
  font-size: clamp(1rem, 1.32vw, 1.2rem);
  text-wrap: balance;
  margin: 0;
}
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: clamp(24px, var(--vh) * 4, 40px);
}
.button {
  min-height: 52px;
  font-size: 1rem;
}
.back {
  transform: rotate(180deg);
}
@media (prefers-reduced-motion: no-preference) {
  .retry {
    transition: transform 400ms ease;
  }
  button:is(:hover, :focus-visible) .retry {
    transform: rotate(180deg);
  }
}
@container viewport (max-width: 1000px) {
  .actions {
    gap: 10px;
  }
  .button {
    min-height: 46px;
    font-size: 0.9rem;
    gap: 8px;
    padding-inline: 14px;
  }
}
@container viewport (max-height: 540px) {
  .error-page {
    --header-height: 56px;
  }
  .status {
    font-size: clamp(3.5rem, var(--vh) * 19, 6rem);
  }
  .actions {
    margin-top: 16px;
  }
}
@container viewport (orientation: portrait) or (width < 480px) or ((max-width: 760px) and (max-aspect-ratio: 6/5)) {
  .container {
    grid-template-columns: 100%;
    /* Let the copy claim its natural height. The map takes the remaining space. */
    grid-template-rows: minmax(0, min(88vw, var(--vh) * 49)) auto;
    align-content: center;
    text-align: center;
  }
  .copy {
    padding-block: 20px clamp(16px, var(--vh) * 3, 32px);
  }
  .actions,
  .status {
    justify-content: center;
  }
  .status {
    font-size: min(26vw, var(--vh) * 12, 9rem);
  }
  h1 {
    font-size: clamp(1.8rem, min(9vw, var(--vh) * 6), 3.3rem);
  }
  p {
    margin-inline: auto;
  }
  @container viewport (max-height: 720px) {
    .actions {
      margin-top: 16px;
    }
  }
}
@container viewport (max-width: 370px) or ((max-width: 760px) and (min-aspect-ratio: 6/5)) {
  .button {
    padding: 8px;
    min-height: 42px;
    gap: 6px;
    font-size: 0.84rem;
  }
  p {
    font-size: 0.92rem;
  }
}
@container viewport (480px <= width <= 660px) and (aspect-ratio > 6/5) {
  .container {
    grid-template-columns: 49% 51%;
  }
  h1 {
    font-size: 4.8vw;
  }
}
@container viewport ((max-width: 660px) and (aspect-ratio > 6/5)) or (max-width: 310px) {
  .button svg {
    display: none;
  }
}
@container viewport (max-width: 310px) {
  .button {
    padding-inline: 6px;
  }
  .error-page :deep(.wordmark) {
    font-size: 0;
    gap: 0;
  }
}
@container viewport (max-height: 335px) or ((width < 480px) and (max-height: 500px)) {
  .copy {
    display: grid;
    grid-template-columns: auto 1fr;
    align-items: center;
    gap: 10px;
  }
  .status,
  h1,
  .actions {
    margin: 0;
  }
  .status {
    font-size: min(12vw, var(--vh) * 14);
  }
  h1 {
    font-size: min(6vw, var(--vh) * 7.5);
  }
  p,
  .actions {
    grid-column: 1 / -1;
  }
  p {
    font-size: 0.875rem;
    line-height: 1.4;
  }
}
@container viewport (width < 480px) and (height < 390px) {
  .copy {
    gap: 6px;
    padding-block: 6px 10px;
  }
}
</style>
