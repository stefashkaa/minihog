<script setup lang="ts">
import { computed, ref } from 'vue';

const target = ref<'core' | 'nuxt'>('core');
const install = computed(() => `pnpm add @minihog/${target.value}`);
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
        <div class="install">
          <div class="package">
            <select v-model="target" aria-label="Package to install">
              <option value="core">TypeScript</option>
              <option value="nuxt">Nuxt</option>
            </select>
            <SiteIcon name="down" width="15" height="15" />
          </div>
          <code>{{ install }}</code>
          <CopyButton :code="install" label="install command" compact />
        </div>
      </div>
      <template #foot><HeroFacts /></template>
    </WatchtowerHero>
    <div class="chapters">
      <BundleComparison />
      <section class="example container">
        <div class="example-copy">
          <p class="eyebrow">Quick start</p>
          <h2>Word from the Shire</h2>
          <div class="segmented" role="group" aria-label="Example package">
            <button :aria-pressed="target === 'core'" @click="target = 'core'">TypeScript</button>
            <button :aria-pressed="target === 'nuxt'" @click="target = 'nuxt'">Nuxt</button>
          </div>
          <p v-if="target === 'core'">
            When Frodo inherits the Ring, pass his location to <code>capture()</code> as an event property. This example
            uses your public project token and sends events to PostHog US Cloud.
          </p>
          <p v-else>
            Set <code>NUXT_PUBLIC_MINIHOG_KEY</code> to your project token. Call
            <code>await useMiniHog().start()</code> when your app is ready. Until then, even the Eye sees nothing.
          </p>
          <NuxtLink class="text-link" :to="guide">Read the setup guide <span aria-hidden="true">→</span></NuxtLink>
        </div>
        <CodeBlock v-if="target === 'core'" :code="capture" label="analytics.ts" />
        <CodeBlock v-else :code="nuxt" label="nuxt.config.ts" />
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
.hero-copy {
  width: fit-content;
}
.eyebrow {
  margin-bottom: clamp(16px, 2.5svh, 30px);
}
h1 {
  font-size: clamp(3rem, min(5.5vw, 9.7svh), 5.3rem);
  margin: 0 0 clamp(16px, 2.6svh, 30px);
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
  margin-block: clamp(24px, 4svh, 40px) 18px;
}
.hero-actions a {
  flex: 1;
  min-height: 52px;
  font-size: 1rem;
}
.hero-actions,
.install {
  width: min(100%, 410px);
}
.install {
  display: flex;
  align-items: center;
  gap: 16px;
  min-height: 50px;
  padding-right: 9px;
  background: #110f0dda;
  border: 1px solid #e6c08447;
  border-radius: 5px;
}
.package {
  position: relative;
}
.package::after {
  content: '';
  position: absolute;
  inset: 25% 0 25% auto;
  width: 1px;
  background: var(--line);
}
select {
  appearance: none;
  padding: 0 32px 0 16px;
  height: 46px;
  color: var(--gold);
  font-size: 0.84rem;
  font-weight: 550;
  background: transparent;
  border: none;
}
select:hover {
  color: var(--text);
}
option {
  background: var(--bg);
}
.package svg {
  position: absolute;
  top: 50%;
  right: 13px;
  color: var(--gold);
  transform: translateY(-50%);
  pointer-events: none;
}
.install code {
  margin-right: auto;
  white-space: nowrap;
  color: #e2dcd1;
  font-size: 0.88rem;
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
@media (max-width: 760px) and (max-aspect-ratio: 6/5), (max-aspect-ratio: 4/5) {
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
@media (max-width: 1000px), (max-height: 710px) {
  .hero-actions,
  .install {
    width: min(100%, 370px);
    gap: 10px;
  }
  .hero-actions a {
    padding: 8px 10px;
    font-size: 0.9rem;
    gap: 8px;
    min-height: 44px;
  }
  .install {
    min-height: 42px;
    padding-right: 3px;
  }
  select {
    height: 40px;
    padding-inline: 10px 24px;
  }
  .package svg {
    right: 6px;
  }
  .install code,
  select {
    font-size: clamp(0.68rem, 3.1vw, 0.81rem);
  }
  .hero-actions {
    margin-bottom: 12px;
  }
}
@media (max-height: 720px) {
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
@media (max-width: 365px), (max-width: 740px) and (min-aspect-ratio: 6/5) {
  .install {
    gap: 5px;
  }
  .hero-actions .primary svg:last-child {
    display: none;
  }
}
@media (max-height: 520px) and (min-aspect-ratio: 6/5) {
  .hero-copy {
    width: 52%;
  }
  .hero-copy .eyebrow {
    font-size: clamp(0.55rem, 1.15vw, 0.68rem);
    gap: 8px;
    margin-bottom: 8px;
  }
  h1 {
    font-size: min(5.25vw, 9.4svh);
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
  .install {
    gap: 5px;
    min-height: 38px;
  }
  .install code,
  select {
    font-size: clamp(0.64rem, 1.55vw, 0.8rem);
  }
  select {
    height: 36px;
  }
}
@media (max-height: 355px) {
  .nuxt-note,
  .hero-copy .eyebrow {
    display: none;
  }
  .hero-actions {
    margin-block: 10px 8px;
  }
}
</style>
