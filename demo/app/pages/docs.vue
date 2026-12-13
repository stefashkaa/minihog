<script setup lang="ts">
import { usePageSeo, useRoute, useRouter } from '#imports';
import { computed, onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue';

usePageSeo(
  'Documentation · MiniHog',
  'Set up MiniHog in TypeScript or Nuxt, capture your first event, and control when PostHog receives data.'
);

const route = useRoute();
const router = useRouter();
const platform = computed(() => (route.query.package === 'nuxt' ? 'nuxt' : 'core'));
const region = ref('eu');
const host = computed(() => `https://${region.value}.i.posthog.com`);

function choosePackage(name: 'core' | 'nuxt') {
  void router.replace({ query: { ...route.query, package: name }, hash: route.hash ? '#installation' : '' });
}

const navigation = [
  ['installation', 'Installation'],
  ['capture', 'Capture events'],
  ['consent', 'Consent & identity'],
  ['nuxt', 'Nuxt integration'],
  ['api', 'Entry points'],
  ['replay', 'Replay & web vitals'],
  ['flags', 'Feature flags'],
  ['compatibility', 'Compatibility']
] as const;
const article = useTemplateRef<HTMLElement>('article');
const active = ref('installation');

function updateSection() {
  if (!article.value) return;
  const sections = article.value.querySelectorAll('section');
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
  // Several final headings can share the last available scroll position.
  if (atEnd) {
    const linked = document.getElementById(window.location.hash.slice(1));
    if (linked && article.value.contains(linked) && linked.getBoundingClientRect().top >= 0) {
      active.value = linked.id;
      return;
    }
  }
  let current = 'installation';
  for (const section of sections) {
    if (!atEnd && section.getBoundingClientRect().top > 100) break;
    current = section.id;
  }
  active.value = current;
}

function jumpToSection(event: Event) {
  window.location.hash = (event.target as HTMLSelectElement).value;
}

onMounted(() => {
  updateSection();
  window.addEventListener('scroll', updateSection, { passive: true });
  window.addEventListener('resize', updateSection);
  window.addEventListener('hashchange', updateSection);
});
onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateSection);
  window.removeEventListener('resize', updateSection);
  window.removeEventListener('hashchange', updateSection);
});

const setup = computed(() =>
  platform.value === 'core'
    ? `import { createMiniHog } from '@minihog/core';
import { startBrowserCapture } from '@minihog/core/browser';

const analytics = createMiniHog('phc_your_public_token', {
  apiHost: '${host.value}',
  personProfiles: 'identified_only'
});

startBrowserCapture(analytics);
analytics.capture('ring_found', { location: 'The Shire' });`
    : `export default defineNuxtConfig({
  modules: ['@minihog/nuxt'],
  minihog: {
    host: '${host.value}',
    proxyPath: '/api/_ph',
    start: 'manual'
  }
});`
);

const start = `const controller = useMiniHog();

onMounted(async () => {
  const analytics = await controller.start();
  analytics?.capture('ring_found', { location: 'The Shire' });
});`;

const capture = `analytics.register({ destination: 'Mordor' });
analytics.registerOnce({ starting_point: 'The Shire' });

analytics.capture('waypoint_reached', { location: 'Rivendell' });
analytics.capture('waypoint_reached', { location: 'Moria' });

await analytics.flush();`;

const consent = computed(
  () => `import { createMiniHog } from '@minihog/core';
import { identify, group } from '@minihog/core/identity';

const analytics = createMiniHog('phc_your_public_token', {
  apiHost: '${host.value}',
  optOutByDefault: true,
  respectDnt: true
});

// When the visitor opts in
function acceptAnalytics() {
  analytics.optIn();
}

// After sign-in
function identifyMember() {
  if (analytics.hasOptedOut()) return;
  identify(analytics, 'frodo', { role: 'ring-bearer' });
  group(analytics, 'party', 'fellowship');
}`
);

const deferred = `export default defineNuxtPlugin({
  dependsOn: ['minihog'],
  setup() {
    const controller = useMiniHog();
    onNuxtReady(async () => {
      await loadContent().catch(showFallback);
      await controller.start();
    });
  }
});`;

const entryPoints = [
  ['', 'createMiniHog', 'Events, sessions, persistence and consent'],
  ['/browser', 'startBrowserCapture', 'Pageviews, SPA navigation and autocapture'],
  ['/identity', 'identify, group, alias', 'People and groups'],
  ['/flags', 'createFeatureFlags', 'Variants, payloads and exposure events'],
  ['/heatmaps', 'startHeatmaps', 'Pointer movement, clicks, rage clicks and dead clicks'],
  ['/surveys', 'getSurveys, surveySent', 'Headless surveys and responses'],
  ['/errors', 'captureException, startErrorCapture', 'Manual and global error capture'],
  ['/web-vitals', 'startWebVitals', 'CLS, FCP, INP and LCP'],
  ['/replay', 'startSessionReplay', 'DOM recordings with rrweb'],
  ['/replay-console', 'consoleRecordingPlugin', 'Console recordings for replay'],
  ['/replay-network', 'networkTimingPlugin', 'Resource and navigation timings'],
  ['/remote-config', 'getRemoteConfig', 'JSON project settings']
] as const;

const replay = `import { startSessionReplay } from '@minihog/core/replay';
import { consoleRecordingPlugin } from '@minihog/core/replay-console';
import { networkTimingPlugin } from '@minihog/core/replay-network';
import { startWebVitals } from '@minihog/core/web-vitals';

startWebVitals(analytics);
const replay = startSessionReplay(analytics, {
  maskAllInputs: true,
  plugins: [consoleRecordingPlugin(), networkTimingPlugin(analytics.apiHost)]
});`;

const flags = `import { createFeatureFlags } from '@minihog/core/flags';

const flags = createFeatureFlags(analytics);
await flags.reload();

const variant = flags.getFeatureFlag('mountain_pass');
const payload = flags.getFeatureFlagPayload('mountain_pass');`;
</script>

<template>
  <main id="main">
    <PageBanner artwork="ring" eyebrow="Documentation" title="The field guide">
      Follow the Ring from the Shire to Mordor. Record each stop in PostHog with the TypeScript client or the Nuxt
      module.
    </PageBanner>
    <div class="container docs-layout">
      <aside class="docs-sidebar" aria-label="Contents">
        <div class="contents-title eyebrow">
          <svg width="26" height="26" viewBox="0 0 32 32" fill="none" stroke="currentColor" aria-hidden="true">
            <circle cx="16" cy="16" r="11.5" />
            <path d="M16 1 18.5 13.5 31 16 18.5 18.5 16 31 13.5 18.5 1 16 13.5 13.5Z" />
            <path d="m6 6 5 5m10 10 5 5M6 26l5-5m10-10 5-5" />
            <path d="M16 10 18 16 16 22 14 16Z" fill="currentColor" />
          </svg>
          Contents
        </div>
        <nav aria-label="On this page">
          <a
            v-for="[id, label] in navigation"
            :key="id"
            :href="`#${id}`"
            :aria-current="active === id ? 'location' : undefined"
          >
            {{ label }}
          </a>
        </nav>
        <DocsChatButton />
        <NuxtLink class="text-link" to="/playground"
          >Open playground <SiteIcon name="arrow" width="16" height="16"
        /></NuxtLink>
        <select aria-label="Jump to section" :value="active" @change="jumpToSection">
          <option v-for="[id, label] in navigation" :key="id" :value="id">{{ label }}</option>
        </select>
      </aside>
      <article ref="article" class="docs-content">
        <section id="installation">
          <h2><a href="#installation">Installation</a></h2>
          <div class="install-options">
            <fieldset>
              <legend class="sr-only">Installation package</legend>
              <div class="segmented">
                <button type="button" :aria-pressed="platform === 'core'" @click="choosePackage('core')">
                  TypeScript
                </button>
                <button type="button" :aria-pressed="platform === 'nuxt'" @click="choosePackage('nuxt')">Nuxt</button>
              </div>
            </fieldset>
            <select v-model="region" aria-label="PostHog region for code examples">
              <option value="eu">EU Cloud</option>
              <option value="us">US Cloud</option>
            </select>
          </div>
          <InstallCommand :platform="platform" />
          <p v-if="platform === 'core'">
            Replace <code>phc_your_public_token</code> with your public PostHog project token. Choose the region that
            hosts your project. If you omit <code>apiHost</code>, MiniHog uses US Cloud.
          </p>
          <p v-else>
            Set <code>NUXT_PUBLIC_MINIHOG_KEY</code> to your public PostHog project token. The Nuxt 4 module proxies
            requests through <code>/api/_ph</code> on your own server.
          </p>
          <CodeBlock :code="setup" :label="platform === 'core' ? 'analytics.ts' : 'nuxt.config.ts'" />
          <p v-if="platform === 'core'">
            <code>startBrowserCapture</code> adds pageviews and autocapture. Omit that import and call if you only need
            custom events. A relative <code>apiHost</code> requires a server proxy.
          </p>
          <template v-else>
            <p>
              With manual startup, call <code>start()</code> when your app is ready. Put this in your component’s
              <code>&lt;script setup&gt;</code> or <a href="#nuxt">wait for critical content</a> in a plugin.
            </p>
            <CodeBlock :code="start" label="app.vue" />
          </template>
          <p class="note">
            If you need permission to collect events, configure <a href="#consent">consent</a> before startup.
          </p>
        </section>
        <section id="capture">
          <h2><a href="#capture">Capture events</a></h2>
          <p>
            Every stop on the road to Mordor shares a destination. Set it once with
            <code>register()</code> and pass the current location to <code>capture()</code>.
            <code>registerOnce()</code> keeps the first value you set.
          </p>
          <CodeBlock :code="capture" />
          <p>
            MiniHog batches events automatically. Call <code>flush()</code> to send a pending batch now. When you finish
            with the client, <code>await analytics.destroy()</code> removes listeners, stops extensions and flushes the
            queue. See
            <a href="https://github.com/stefashkaa/minihog/tree/main/packages/core#consent-delivery-and-teardown"
              >delivery and teardown</a
            >
            for queue limits and retries.
          </p>
          <NuxtLink class="text-link" to="/playground"
            >Inspect an event in the playground <SiteIcon name="arrow" width="16" height="16"
          /></NuxtLink>
        </section>
        <section id="consent">
          <h2><a href="#consent">Consent &amp; identity</a></h2>
          <p>
            Even the Eye needs permission. Set <code>optOutByDefault</code> to start new visitors opted out. Call
            <code>optIn()</code> when they agree. Use <code>identify()</code> after sign-in to link an anonymous visit
            to an account.
          </p>
          <CodeBlock :code="consent" label="consent.ts" />
          <p>
            On logout, <code>analytics.reset()</code> starts a new anonymous session. If a visitor withdraws consent,
            <code>analytics.optOut()</code> stops capture and replay, clears the queue and removes the stored identity.
            It can’t recall events that already reached PostHog.
          </p>
          <p>
            MiniHog reads existing identity, session and consent values from PostHog’s default storage keys. It saves
            its own state in <code>localStorage</code> and falls back to memory if storage is blocked. Set
            <code>persistence: 'memory'</code> to keep that state in memory only.
          </p>
        </section>
        <section id="nuxt">
          <h2><a href="#nuxt">Nuxt integration</a></h2>
          <p>
            The Nuxt 4 module provides a controller you can call during SSR. The analytics client runs in the browser.
            Choose when it loads with <code>minihog.start</code> in <code>nuxt.config.ts</code>.
          </p>
          <dl class="modes">
            <dt><code>'ready'</code></dt>
            <dd>Start when Nuxt is ready. This is the default.</dd>
            <dt><code>'idle'</code></dt>
            <dd>Wait for an idle callback after Nuxt is ready, with a two-second timeout.</dd>
            <dt><code>'manual'</code></dt>
            <dd>Load analytics on <code>start()</code>. MiniHog misses earlier interactions.</dd>
          </dl>
          <p>
            To defer startup until the map loads, use <code>'manual'</code> and replace <code>loadContent</code> and
            <code>showFallback</code> with your app’s loading and error handlers.
          </p>
          <CodeBlock :code="deferred" label="plugins/analytics.client.ts" />
          <p>
            <code>webVitals</code>, <code>heatmaps</code>, <code>replay</code>, <code>consoleRecording</code> and
            <code>networkTiming</code> default to <code>false</code>. Enable the features you need in the module and in
            your PostHog project.
          </p>
          <p class="note">
            The same-origin proxy requires a Node-based Nitro server. A static export can’t serve the
            <a href="https://github.com/stefashkaa/minihog/tree/main/packages/nuxt#proxy-behavior">proxy routes</a>. See
            the
            <a href="https://github.com/stefashkaa/minihog/tree/main/packages/nuxt#module-options"
              >Nuxt module options</a
            >.
          </p>
        </section>
        <section id="api">
          <h2><a href="#api">Entry points</a></h2>
          <p>
            Open a row to copy its import. Each extension has its own entry point, so your bundler can leave unused
            features out. In a Nuxt app, install <code>@minihog/core</code> directly before importing its helpers.
          </p>
          <details v-for="[path, api, purpose] in entryPoints" :key="path" class="entry">
            <summary>
              <code>{{ path || '@minihog/core' }}</code>
              <span>{{ purpose }}</span>
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor">
                <path d="M1 8h14M8 1v14" />
              </svg>
            </summary>
            <CodeBlock :code="`import { ${api} } from '@minihog/core${path}';`" :label="`@minihog/core${path}`" />
          </details>
        </section>
        <section id="replay">
          <h2><a href="#replay">Replay &amp; web vitals</a></h2>
          <p>
            Import the recorder and diagnostics you need. If your package manager skips peer dependencies, install the
            <a href="https://github.com/stefashkaa/minihog/tree/main/packages/core#install-and-capture"
              >required peers</a
            >
            explicitly.
          </p>
          <CodeBlock :code="replay" />
          <p>
            Inputs are masked by default. To hide an entire element, use <code>.ph-no-capture</code>,
            <code>.ph-sensitive</code> or <code>[data-private]</code>. Review console logs for sensitive data. Network
            diagnostics record URLs and timings and exclude headers and bodies.
          </p>
          <p>
            Call <code>replay.stop()</code> to stop recording. The
            <a href="https://github.com/stefashkaa/minihog/tree/main/packages/core#web-vitals-and-replay"
              >replay guide</a
            >
            covers sampling, masking, canvas capture and delayed loading.
          </p>
        </section>
        <section id="flags">
          <h2><a href="#flags">Feature flags</a></h2>
          <p>
            Give the Fellowship a choice of routes. In the <NuxtLink to="/playground">playground</NuxtLink>, the
            <code>mountain_pass</code> flag sends the control group over Caradhras and the test group through Moria. The
            route travels in the flag’s JSON payload.
          </p>
          <CodeBlock :code="flags" />
          <p>
            Reading a known flag records a deduplicated <code>$feature_flag_called</code> event. Unknown flags return
            <code>undefined</code>. When identity or group membership changes, MiniHog discards the old result and
            reloads the flags.
          </p>
        </section>
        <section id="compatibility">
          <h2><a href="#compatibility">Compatibility</a></h2>
          <p>
            MiniHog targets browsers with ES2022, Web Crypto and Fetch. It ships without polyfills. The Nuxt module
            requires Nuxt 4 and a Node-based Nitro deployment.
          </p>
          <p>
            Moving from <code>posthog-js</code> means updating imports and switching to camelCase methods. Check the
            <a href="https://github.com/stefashkaa/minihog/tree/main/packages/core#compatibility">supported features</a>
            before you migrate, especially if you rely on replay controls or automatic survey rendering.
          </p>
          <a class="text-link" href="https://github.com/stefashkaa/minihog/tree/main/packages/core"
            >Complete core reference <SiteIcon name="external" width="15" height="15"
          /></a>
        </section>
      </article>
    </div>
  </main>
</template>

<style scoped>
.docs-layout {
  display: grid;
  grid-template-columns: clamp(13rem, 21%, 16rem) minmax(0, 54rem);
  gap: clamp(2.5rem, 6vw, 6rem);
  padding-block: clamp(3rem, 6vw, 5rem) 6rem;
}

.docs-sidebar {
  position: sticky;
  top: 2rem;
  align-self: start;
  max-height: calc(var(--vh-100) - 4rem);
  overflow: auto;
  scroll-padding-block: 0.5rem;
  padding: 0.25rem 0.5rem 1rem;
}

.contents-title {
  gap: 0.75rem;
  margin: 0;
}

.contents-title::before {
  content: none;
}

.docs-sidebar nav {
  display: grid;
  margin: 1.25rem 0 1.75rem 0.75rem;
  border-left: 1px solid var(--line);
}

.docs-sidebar nav a {
  position: relative;
  padding: 0.65rem 0 0.65rem 1.5rem;
  font-size: 0.95rem;
  color: var(--muted);
}

.docs-sidebar nav a::before {
  content: '';
  position: absolute;
  width: 7px;
  height: 7px;
  top: 50%;
  left: -0.5px;
  background: var(--bg);
  border: 1px solid var(--line);
  transform: translate(-50%, -50%) rotate(45deg);
  transition:
    transform 220ms,
    border-color 220ms,
    background-color 220ms;
}

.docs-sidebar nav a[aria-current],
.docs-sidebar nav a:hover {
  color: var(--gold);
}

.docs-sidebar nav a[aria-current]::before {
  background: var(--gold);
  border-color: var(--gold);
  box-shadow: 0 0 12px var(--gold);
}

.docs-sidebar select {
  display: none;
}

.docs-sidebar .text-link {
  display: block;
  width: fit-content;
  margin-top: 0.75rem;
}

.docs-content {
  --section-offset: 1rem;
  --focus-gap: 1lh;
  min-width: 0;
}

.docs-content section {
  scroll-margin-top: var(--section-offset);
}

.docs-content :deep(:focus-visible) {
  scroll-margin-block: calc(var(--section-offset) + var(--focus-gap)) var(--focus-gap);
}

.docs-content section + section {
  margin-top: 4rem;
}

h2 {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  margin: 0 0 1.5rem;
  font-size: clamp(1.45rem, 2.6vw, 2.1rem);
}

h2::after {
  content: '';
  flex: 1;
  height: 7px;
  background:
    linear-gradient(var(--gold), var(--gold)) left center / 7px 7px no-repeat,
    linear-gradient(to right, var(--line), transparent) center / 100% 1px no-repeat;
  clip-path: polygon(0 50%, 3.5px 0, 7px 40%, 100% 40%, 100% 60%, 7px 60%, 3.5px 100%);
}

h2 a:hover {
  color: var(--gold);
}

.docs-content p,
.modes {
  line-height: 1.8;
  margin: 1.25rem 0;
  color: var(--muted);
  overflow-wrap: anywhere;
}

.docs-content p a {
  color: var(--text);
  outline-offset: 1px;
  text-decoration: underline;
  text-decoration-color: var(--gold);
  text-underline-offset: 0.24em;
}

.docs-content p a:hover {
  color: var(--gold);
}

.docs-content code {
  font-size: 0.88em;
  color: var(--gold);
}

.install-options {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

select {
  min-width: 0;
  font-size: 0.9rem;
  background-color: var(--surface);
  border: 1px solid var(--line);
  border-radius: 4px;
  padding: 0.55rem 2rem 0.55rem 0.7rem;
}

select:hover {
  border-color: var(--gold);
}

.docs-content .note {
  padding: 0.25rem 0 0.25rem 1rem;
  border-left: 2px solid var(--gold);
  font-size: 0.94rem;
}

.modes {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.5rem 1.5rem;
}

.modes dd {
  margin: 0;
}

.entry {
  border-bottom: 1px solid var(--line);
}

.entry summary {
  /* A partially visible, multiline row can otherwise stay behind the sticky Contents bar. */
  --focus-gap: 4lh;
  display: grid;
  grid-template-columns: 11rem 1fr auto;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 0;
  font-size: 0.94rem;
  color: var(--muted);
  cursor: pointer;
  list-style: none;
}

.entry summary::-webkit-details-marker {
  display: none;
}

.entry svg {
  color: var(--gold);
  transition:
    transform 240ms,
    scale 180ms;
}

.entry summary:hover,
.entry[open] summary {
  color: var(--text);
}

.entry[open] {
  padding-bottom: 1rem;
}

.entry[open] summary svg {
  transform: rotate(45deg);
}

@media (prefers-reduced-motion: no-preference) {
  .docs-sidebar nav a:is(:hover, :focus-visible)::before {
    transform: translate(-50%, -50%) rotate(45deg) scale(1.4);
    border-color: var(--gold);
  }

  .entry summary:is(:hover, :focus-visible) svg {
    scale: 1.2;
  }
}

@media (max-width: 860px) {
  .docs-layout {
    display: block;
    padding-block: 0 4rem;
  }

  .docs-sidebar {
    z-index: 1;
    top: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
    max-height: none;
    overflow: visible;
    margin-bottom: 2rem;
    padding: 0.75rem 0;
    background: var(--bg);
    border-bottom: 1px solid var(--line);
  }

  .contents-title,
  .docs-sidebar nav,
  .docs-sidebar .text-link {
    display: none;
  }

  .docs-sidebar select {
    display: block;
  }

  .docs-content {
    --section-offset: 4rem;
  }
}

@media (max-width: 580px) {
  .entry summary {
    grid-template-columns: 1fr auto;
    gap: 0.25rem;
  }

  .entry summary svg {
    grid-column: 2;
    grid-row: 1 / 3;
  }
}

@media (max-width: 370px) {
  .segmented button {
    padding-inline: 0.65rem;
  }
}
</style>
