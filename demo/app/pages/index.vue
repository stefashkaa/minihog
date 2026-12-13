<script setup lang="ts">
import { usePageSeo } from '#imports';
import { computed, ref } from 'vue';

usePageSeo(
  'MiniHog · Modular PostHog analytics',
  'One Eye to track them all. Start with a 3.62 KiB gzipped event core. Import feature flags, web vitals, or session replay separately.'
);

const target = ref<'core' | 'nuxt'>('core');
const guide = computed(() => (target.value === 'nuxt' ? '/docs?package=nuxt' : '/docs'));
const capture = `import { createMiniHog } from '@minihog/core';

const analytics = createMiniHog('phc_your_public_token');

analytics.capture('ring_found', {
  location: 'The Shire'
});`;
const nuxt = `export default defineNuxtConfig({
  modules: ['@minihog/nuxt'],
  minihog: {
    start: 'manual'
  }
});`;
</script>
<template>
  <main id="main">
    <WatchtowerHero>
      <div class="hero-copy">
        <p class="eyebrow">Modular PostHog analytics</p>
        <h1>One Eye to<br /><span>track them all.</span></h1>
        <p class="description">
          MiniHog is a TypeScript client for PostHog. Import events, flags, or replay separately.
          <span class="nuxt-note">In Nuxt, you can defer tracking until your app is ready.</span>
        </p>
        <div class="hero-actions">
          <NuxtLink class="button primary" :to="guide"
            ><SiteIcon name="book" />Get started <SiteIcon name="arrow" width="18"
          /></NuxtLink>
          <NuxtLink class="button secondary" to="/playground"><SiteIcon name="terminal" />Playground</NuxtLink>
        </div>
        <InstallCommand v-model:platform="target" show-package />
      </div>
      <template #foot><HeroFacts /></template>
    </WatchtowerHero>
    <div class="chapters">
      <BundleComparison />
      <section class="example container">
        <div class="example-copy">
          <p class="eyebrow">Quick start</p>
          <h2>Word from the Shire</h2>
          <fieldset>
            <legend class="sr-only">Example package</legend>
            <div class="segmented">
              <button type="button" :aria-pressed="target === 'core'" @click="target = 'core'">TypeScript</button>
              <button type="button" :aria-pressed="target === 'nuxt'" @click="target = 'nuxt'">Nuxt</button>
            </div>
          </fieldset>
          <div class="panel-stack">
            <p :inert="target !== 'core'">
              When Frodo inherits the Ring, pass his location to <code>capture()</code> as an event property. This
              example uses your public project token and sends events to PostHog US Cloud.
            </p>
            <p :inert="target !== 'nuxt'">
              Set <code>NUXT_PUBLIC_MINIHOG_KEY</code> to your project token. Call
              <code>await useMiniHog().start()</code> when your app is ready. Until then, even the Eye sees nothing.
            </p>
          </div>
          <div class="guide-actions">
            <NuxtLink class="text-link" :to="guide"
              >Setup guide <SiteIcon name="arrow" width="16" height="16"
            /></NuxtLink>
            <DocsChatButton />
          </div>
        </div>
        <div class="panel-stack">
          <CodeBlock :inert="target !== 'core'" :code="capture" label="analytics.ts" />
          <CodeBlock :inert="target !== 'nuxt'" :code="nuxt" label="nuxt.config.ts" />
        </div>
      </section>
    </div>
    <section class="closing">
      <img src="/images/ring.webp" loading="lazy" alt="" />
      <div class="container">
        <p class="eyebrow">Playground</p>
        <h2>Try on the Ring</h2>
        <p>
          Capture an event as Frodo, inspect its JSON, then opt out and watch the queue empty. Everything stays in this
          tab.
        </p>
        <NuxtLink class="button primary" to="/playground">Open playground <SiteIcon name="arrow" /></NuxtLink>
      </div>
    </section>
  </main>
</template>
<style scoped>
.hero {
  --hero-controls-width: 410px;
}
.hero-copy {
  width: fit-content;
}
.eyebrow {
  margin-bottom: clamp(16px, var(--vh) * 2.5, 30px);
}
h1 {
  font-size: clamp(3rem, min(5.5vw, var(--vh) * 9.7), 5.3rem);
  margin: 0 0 clamp(16px, var(--vh) * 2.6, 30px);
  letter-spacing: -0.025em;
  word-spacing: 0.015em;
  line-height: 1.07;
  color: #fff4de;
}
h1 span {
  color: var(--gold);
  background: linear-gradient(#ffedbd 7%, #edc37b 60%, #c58738);
  background-clip: text;
  -webkit-text-fill-color: transparent;
}
.description {
  color: #d1cbc3;
  font-size: clamp(1rem, 1.32vw, 1.2rem);
  max-width: min(42vw, 42ch);
  line-height: 1.67;
  text-wrap: balance;
  margin: 0;
}
.hero-actions {
  display: flex;
  gap: 14px;
  margin-block: clamp(24px, var(--vh) * 4, 40px) 18px;
}
.hero-actions a {
  flex: 1;
  min-height: 52px;
  font-size: 1rem;
}
.hero-actions,
.install {
  width: min(100%, var(--hero-controls-width));
}
.chapters {
  --space: clamp(64px, 8vw, 125px);
  border-top: 1px solid var(--line);
  padding-block: var(--space);
}
.example {
  margin-top: var(--space);
  padding-top: var(--space);
  border-top: 1px solid var(--line);
  display: grid;
  align-items: center;
  grid-template-columns: 1.15fr 0.85fr;
  gap: clamp(2rem, 7vw, 7rem);
}
.example-copy {
  grid-area: 1 / 2;
}
.example-copy p:not(.eyebrow) {
  margin-block: 22px;
  max-width: 44ch;
}
.example-copy code {
  color: var(--gold);
  overflow-wrap: anywhere;
}
.closing {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding-block: clamp(70px, 9vw, 148px);
  border-top: 1px solid var(--line);
}
.closing img {
  position: absolute;
  width: clamp(1050px, 108vw, 1710px);
  top: 50%;
  left: calc(50% + min(24vw, 360px));
  transform: translate(-73%, -50%);
  z-index: -1;
  mask-image: linear-gradient(to right, transparent, #0008 41%, black 60%, black 92%, transparent);
}
.closing p:not(.eyebrow) {
  max-width: min(43vw, 44ch);
  margin-bottom: 28px;
  font-size: 1.07rem;
  color: #d5d0c6;
}
@media (max-width: 820px) {
  .example {
    grid-template-columns: minmax(0, 1fr);
  }
  .example-copy {
    grid-area: auto;
  }
}
@container viewport ((max-width: 760px) and (max-aspect-ratio: 6/5)) or (max-aspect-ratio: 4/5) {
  .hero-copy {
    text-align: center;
    max-width: 100%;
  }
  .hero-copy .eyebrow {
    font-size: clamp(0.59rem, 2.55vw, 0.72rem);
    gap: 10px;
    justify-content: center;
  }
  .hero-copy .eyebrow::before,
  .hero-copy .eyebrow::after {
    content: '';
    height: 12px;
    flex: 0 0 34px;
    background: currentColor;
    mask: url('/flourish.svg') center / contain no-repeat;
  }
  .hero-copy .eyebrow::after {
    transform: scaleX(-1);
  }
  h1 {
    font-size: clamp(2.1rem, 10.45vw, 4rem);
  }
  .description {
    font-size: clamp(0.94rem, 3.6vw, 1.12rem);
    max-width: 46ch;
    margin-inline: auto;
  }
  .hero-actions,
  .install {
    margin-inline: auto;
  }
  .closing {
    text-align: center;
    padding-block: min(64vw, 360px) 60px;
  }
  .closing img {
    width: min(212vw, 1180px);
    left: 50%;
    top: 0;
    transform: translate(-73%, -10%);
    mask-image: linear-gradient(black 50%, transparent 93%);
  }
  .closing .eyebrow {
    justify-content: center;
  }
  .closing .eyebrow::before {
    content: none;
  }
  .closing p:not(.eyebrow) {
    max-width: 44ch;
    margin-inline: auto;
    font-size: 1rem;
  }
}
@container viewport (max-width: 1000px) or (max-height: 710px) {
  .hero {
    --hero-controls-width: 370px;
  }
  .hero-actions a {
    padding: 8px 10px;
    font-size: 0.9rem;
    gap: 8px;
    min-height: 44px;
  }
  .hero-actions {
    gap: 10px;
    margin-bottom: 12px;
  }
}
@container viewport (max-height: 720px) {
  .hero-actions {
    margin-top: 19px;
  }
  .description {
    font-size: clamp(0.9rem, 1.3vw, 1.08rem);
    line-height: 1.52;
  }
  .hero-copy .eyebrow,
  h1 {
    margin-bottom: 13px;
  }
}
@container viewport (max-width: 740px) and (min-aspect-ratio: 6/5) {
  .hero {
    --hero-controls-width: max(18rem, 49vw);
  }
}
@container viewport (max-width: 365px) or ((max-width: 740px) and (min-aspect-ratio: 6/5)) {
  .hero-actions .primary svg:last-child {
    display: none;
  }
}
@container viewport (max-height: 520px) and (min-aspect-ratio: 6/5) {
  .hero-copy {
    width: 52%;
    min-width: min(18rem, 90vw);
  }
  .hero-copy .eyebrow {
    font-size: clamp(0.55rem, 1.15vw, 0.68rem);
    gap: 8px;
    margin-bottom: 8px;
  }
  h1 {
    font-size: min(5.25vw, var(--vh) * 9.4);
    margin-bottom: 10px;
  }
  .description {
    max-width: 100%;
    font-size: 0.85rem;
    line-height: 1.4;
  }
  .hero-actions {
    margin-block: 14px 10px;
  }
  .hero-actions a {
    font-size: 0.82rem;
    min-height: 39px;
  }
}
@container viewport (max-height: 355px) {
  .nuxt-note,
  .hero-copy .eyebrow {
    display: none;
  }
  .hero-actions {
    margin-block: 10px 8px;
  }
}
</style>
