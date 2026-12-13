<script setup lang="ts">
import { usePageSeo } from '#imports';
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { createMiniHog } from '@minihog/core';
import type { CaptureEvent, MiniHog } from '@minihog/core';
import { identify } from '@minihog/core/identity';
import { createFeatureFlags } from '@minihog/core/flags';

usePageSeo(
  'Playground · MiniHog',
  'Capture an event as Frodo, inspect its JSON, and see what happens when you opt out. Everything stays in this tab.'
);

const examples = [
  { id: 'capture', label: 'Capture' },
  { id: 'consent', label: 'Identity & consent' },
  { id: 'flags', label: 'Flags' }
] as const;
const example = ref<(typeof examples)[number]['id']>('capture');
let client: MiniHog | undefined;
let flags: ReturnType<typeof createFeatureFlags> | undefined;
const ready = ref(false);
const events = ref<CaptureEvent[]>([]);
const selected = ref(0);
const currentEvent = computed(() => events.value[selected.value]);
const eventName = ref('ring_found');
const location = ref('The Shire');
const consent = ref(true);
const identified = ref(false);
const distinctId = ref('');
const sessionId = ref('');
const queued = ref(0);
const delivered = ref(0);
const variant = ref('control');
const result = ref<{ variant?: string; payload?: string }>();

const snippets = computed(() => ({
  consent: `import { identify } from '@minihog/core/identity';

identify(analytics, 'frodo', { role: 'ring-bearer' });
analytics.reset(); // On logout

analytics.optOut(); // Clears the queue
analytics.optIn();`,
  flags: `import { createFeatureFlags } from '@minihog/core/flags';

const flags = createFeatureFlags(analytics);
await flags.reload();
const route = flags.getFeatureFlag('mountain_pass');
const payload = flags.getFeatureFlagPayload('mountain_pass');`,
  capture: `analytics.capture(${JSON.stringify(eventName.value.trim())}, {
  location: ${JSON.stringify(location.value.trim())},
  source: 'playground'
});

// Send the pending batch now.
await analytics.flush();`
}));

function refresh() {
  distinctId.value = client?.getDistinctId() ?? '';
  sessionId.value = client?.getSessionId() ?? '';
}

onMounted(() => {
  client = createMiniHog('demo_public_token', {
    persistence: 'memory',
    migratePostHog: false,
    apiHost: '/local-demo',
    flushIntervalMs: 60000,
    beforeSend(event) {
      queued.value++;
      events.value = [event, ...events.value.slice(0, 19)];
      selected.value = 0;
      return event;
    },
    // Both the flags endpoint and batch delivery stay in this tab.
    async fetch(input, init) {
      const request = new Request(input, init);
      if (request.url.includes('/flags/')) {
        const route = variant.value === 'control' ? 'Caradhras' : 'Moria';
        return Response.json({
          flags: {
            mountain_pass: { enabled: true, variant: variant.value, metadata: { payload: JSON.stringify({ route }) } }
          }
        });
      }
      const body = await request.json().catch(() => null);
      // Opting out aborts pending deliveries and clears the queue.
      request.signal.throwIfAborted();
      const batch = Array.isArray(body) ? body : body?.batch;
      if (!Array.isArray(batch)) return Response.json({ status: 0 }, { status: 400 });
      queued.value = Math.max(0, queued.value - batch.length);
      delivered.value += batch.length;
      return Response.json({ status: 1 });
    }
  });
  ready.value = true;
  refresh();
});

onBeforeUnmount(() => {
  void client?.destroy();
});

function capture() {
  if (!eventName.value.trim()) return;
  client?.capture(eventName.value.trim(), { location: location.value.trim(), source: 'playground' });
  refresh();
}

function changeIdentity() {
  if (!client) return;
  if (identified.value) client.reset();
  else identify(client, 'frodo', { role: 'ring-bearer' });
  identified.value = !identified.value;
  result.value = undefined;
  refresh();
}

function toggleConsent() {
  if (!client) return;
  if (consent.value) {
    client.optOut();
    queued.value = 0;
    result.value = undefined;
  } else client.optIn();
  consent.value = !client.hasOptedOut();
}

async function evaluate() {
  if (!client) return;
  flags ??= createFeatureFlags(client);
  await flags.reload();
  result.value = {
    variant: JSON.stringify(flags.getFeatureFlag('mountain_pass')),
    payload: JSON.stringify(flags.getFeatureFlagPayload('mountain_pass'))
  };
}
</script>

<template>
  <main id="main">
    <PageBanner eyebrow="The seeing stone" title="Event playground">
      Inspect the events MiniHog would send to PostHog. The client runs in your browser, and every event stays in this
      tab.
    </PageBanner>
    <div class="container playground">
      <section class="controls" aria-label="Try MiniHog">
        <fieldset>
          <legend class="sr-only">Example</legend>
          <div class="examples">
            <button
              v-for="item in examples"
              :key="item.id"
              type="button"
              :aria-pressed="example === item.id"
              @click="example = item.id"
            >
              {{ item.label }}
            </button>
          </div>
        </fieldset>
        <div class="settings">
          <div class="panel-stack">
            <form :inert="example !== 'capture'" @submit.prevent="capture">
              <label for="event-name">Event name</label>
              <input id="event-name" v-model="eventName" placeholder="ring_found" maxlength="100" required />
              <label for="location">Location property</label>
              <input id="location" v-model="location" placeholder="The Shire" maxlength="100" />
              <div class="actions">
                <button type="submit" class="button primary" :disabled="!ready || !consent || !eventName.trim()">
                  Capture event
                </button>
                <button class="button secondary" type="button" :disabled="!queued" @click="client?.flush()">
                  Flush queue
                </button>
              </div>
            </form>
            <div :inert="example !== 'consent'">
              <p>
                Identify the ring-bearer to link his anonymous ID to a profile. Reset his identity to start a new
                session.
              </p>
              <dl>
                <dt>Distinct ID</dt>
                <dd>{{ distinctId }}</dd>
                <dt>Session ID</dt>
                <dd>{{ sessionId }}</dd>
              </dl>
              <div class="actions">
                <button type="button" class="button primary" :disabled="!ready || !consent" @click="changeIdentity">
                  {{ identified ? 'Reset identity' : 'Identify Frodo' }}
                </button>
                <button type="button" class="button secondary" :disabled="!ready" @click="toggleConsent">
                  {{ consent ? 'Opt out' : 'Opt in' }}
                </button>
              </div>
            </div>
            <div :inert="example !== 'flags'">
              <p>
                Choose a route for the <code>mountain_pass</code> flag. Evaluate it twice and look for a single
                <code>$feature_flag_called</code> event.
              </p>
              <label for="variant">Mock server response</label>
              <div class="actions">
                <select id="variant" v-model="variant" @change="result = undefined">
                  <option value="control">Control · Caradhras</option>
                  <option value="test">Test · Moria</option>
                </select>
                <button type="button" class="button primary" :disabled="!ready || !consent" @click="evaluate">
                  Evaluate flag
                </button>
              </div>
              <dl class="result" aria-live="polite">
                <dt>Variant</dt>
                <dd>{{ result?.variant ?? '—' }}</dd>
                <dt>Payload</dt>
                <dd>{{ result?.payload ?? '—' }}</dd>
              </dl>
            </div>
          </div>
          <div class="status">
            <output>
              <template v-if="consent">{{ queued }} queued · {{ delivered }} delivered locally</template>
              <template v-else>Opted out. Queue cleared, capture paused.</template>
            </output>
            <button
              v-if="!consent"
              type="button"
              :inert="example === 'consent'"
              class="text-link"
              @click="toggleConsent"
            >
              Opt in
            </button>
          </div>
        </div>
      </section>

      <section class="stream" aria-label="Local event stream">
        <div class="stream-heading">
          <h2><span class="signal" :class="{ paused: !consent }" />Event stream</h2>
          <button v-if="events.length" type="button" @click="events = []">Clear view</button>
        </div>
        <div v-if="!currentEvent" class="empty">
          <svg viewBox="0 0 340 206" fill="none" stroke="currentColor" aria-hidden="true">
            <defs>
              <radialGradient id="iris">
                <stop stop-color="#f39538" />
                <stop offset=".56" stop-color="#b55018" />
                <stop offset="1" stop-color="#391c0e" />
              </radialGradient>
              <path id="star" d="M0-7 1.6-1.6 6 0 1.6 1.6 0 7-1.6 1.6-6 0-1.6-1.6Z" fill="currentColor" stroke="none" />
            </defs>
            <g transform="translate(170 103)">
              <g opacity=".43">
                <path d="M-166 0H166M0-99V99M-73-73 73 73M-73 73 73-73" stroke-width=".6" />
                <circle r="86" stroke-dasharray="1 5" stroke-width="3" />
                <circle r="80" />
                <circle r="66" stroke-dasharray="1 3" />
                <ellipse rx="144" ry="35" transform="rotate(-16)" />
                <ellipse rx="144" ry="35" transform="rotate(16)" />
              </g>
              <use href="#star" y="-80" />
              <use href="#star" y="80" />
              <use href="#star" x="-119" />
              <use href="#star" x="119" />
              <use href="#star" x="-65" y="-63" />
              <use href="#star" x="65" y="63" />
              <circle r="52" opacity=".7" />
              <circle r="46" stroke-width="6" stroke-dasharray=".8 5.22" opacity=".58" />
              <path d="M-71 0Q0-65 71 0 0 65-71 0Z" fill="var(--surface)" stroke-width="1.5" />
              <path d="M-63-10Q0-68 63-10M-63 10Q0 68 63 10" opacity=".6" />
              <circle r="26" fill="url(#iris)" />
              <circle r="20" stroke-dasharray="1 2" stroke-width="7" opacity=".65" />
              <path d="M0-25Q-13 0 0 25 13 0 0-25Z" fill="#0f0b08" stroke="#f6be6e" />
            </g>
          </svg>
          <h3>The Eye is waiting</h3>
          <p>Capture an event to see its properties here.</p>
        </div>
        <template v-else>
          <div class="history">
            <label for="event">Recent events ({{ events.length }}/20)</label>
            <select id="event" v-model="selected">
              <option v-for="(event, index) in events" :key="event.uuid" :value="index">
                {{ event.event }} · {{ event.timestamp.slice(11, 23) }} UTC
              </option>
            </select>
          </div>
          <CodeBlock :key="currentEvent.uuid" :code="JSON.stringify(currentEvent, null, 2)" label="event.json" />
        </template>
      </section>

      <div class="source panel-stack">
        <CodeBlock
          v-for="item in examples"
          :key="item.id"
          :inert="example !== item.id"
          :code="snippets[item.id]"
          :label="`${item.id}.ts`"
        />
      </div>
      <div class="guide-actions">
        <NuxtLink class="text-link" :to="`/docs#${example}`">
          {{ examples.find((item) => item.id === example)?.label }} guide
          <SiteIcon name="arrow" width="16" height="16" />
        </NuxtLink>
        <DocsChatButton />
      </div>
    </div>
  </main>
</template>

<style scoped>
.playground {
  display: grid;
  grid-template-columns: minmax(0, 0.94fr) minmax(0, 1.06fr);
  gap: 1.5rem;
  padding-block: clamp(2rem, 5vw, 4rem) clamp(4rem, 8vw, 7rem);
}

.controls,
.stream {
  border: 1px solid var(--line);
  border-radius: 6px;
  background: linear-gradient(125deg, #dc9a3808, transparent 60%), var(--surface);
}

.examples,
.stream-heading {
  display: flex;
  align-items: stretch;
  min-height: 3.75rem;
  border-bottom: 1px solid var(--line);
}

.examples button,
.stream-heading button {
  background: transparent;
  border: 0;
  color: var(--muted);
  font-size: 0.92rem;
}

.examples button {
  flex: auto;
  padding-inline: 0.4rem;
  outline-offset: -5px;
  font-weight: 600;
}

.examples [aria-pressed='true'] {
  color: var(--gold);
  box-shadow: inset 0 -2px var(--gold);
  background: linear-gradient(transparent, #ce973312);
}

.examples button:hover,
.stream-heading button:hover {
  color: var(--text);
}

.settings {
  padding: clamp(1.1rem, 2.6vw, 2rem);
}

.settings .panel-stack > * {
  display: flex;
  flex-direction: column;
}

.settings input + label,
.settings .actions:last-child {
  margin-top: auto;
}

.playground p,
.status {
  color: var(--muted);
  line-height: 1.6;
  font-size: 0.94rem;
}

.settings p,
.settings dl {
  margin: 0 0 1.25rem;
}

label,
dt {
  display: block;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
  font-weight: 550;
  color: var(--text);
}

input,
select {
  width: 100%;
  min-width: 0;
  min-height: 2.9rem;
  padding: 0.6rem 0.85rem;
  background-color: var(--bg);
  border: 1px solid var(--line);
  border-radius: 3px;
  font: 0.97rem var(--mono);
  color: var(--text);
  color-scheme: dark;
}

select {
  padding-right: 2.2rem;
}

input {
  margin-bottom: 1.25rem;
}

input:focus,
select:focus {
  border-color: var(--gold);
}

.actions,
.status {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.7rem;
}

.actions select {
  flex: 1 1 13rem;
  font-family: inherit;
}

.actions .button {
  flex: auto;
  padding-inline: 0.8rem;
}

.status {
  border-top: 1px solid var(--line);
  margin-top: 1.5rem;
  padding-top: 1.15rem;
  justify-content: space-between;
  font-variant-numeric: tabular-nums;
}

.status button {
  background: none;
  border: 0;
  padding: 0;
}

.status button[inert] {
  visibility: hidden;
}

dd {
  min-height: 1lh;
  margin: 0 0 1rem;
  font: 0.86rem/1.5 var(--mono);
  color: var(--gold);
  overflow-wrap: anywhere;
}

.settings .result {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.5rem 1rem;
  margin: 1.25rem 0 0;
}

dd:last-child,
.result dt,
.result dd {
  margin: 0;
}

.stream {
  display: flex;
  flex-direction: column;
  grid-column: 2;
  grid-row: 1 / 3;
}

.stream-heading {
  padding-inline: 1.5rem;
  justify-content: space-between;
}

.stream-heading h2 {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  font-size: 1.05rem;
  margin: 0;
}

.signal {
  height: 0.5rem;
  width: 0.5rem;
  border-radius: 50%;
  background: var(--gold);
  box-shadow:
    0 0 0 4px #d3a85718,
    0 0 12px #d3a85766;
}

.signal.paused {
  background: var(--muted);
  box-shadow: none;
}

.empty {
  display: grid;
  flex: 1;
  justify-items: center;
  align-content: center;
  text-align: center;
  padding: 2.5rem 1.25rem;
  background: radial-gradient(ellipse at 50% 45%, #ae540f1e, transparent 67%);
}

.empty svg {
  width: min(100%, 21rem);
  color: var(--gold);
  margin-bottom: 1.8rem;
}

.empty h3 {
  font-size: clamp(1.1rem, 2vw, 1.45rem);
  margin: 0;
}

.empty p {
  margin: 0.5rem 0 0;
}

.history {
  padding: 1rem 1.5rem;
}

.history select {
  font-size: 0.84rem;
  text-overflow: ellipsis;
}

.stream :deep(.code-block) {
  flex: 1;
  border: 0;
  border-top: 1px solid var(--line);
  border-radius: 0 0 6px 6px;
}

@media (min-width: 851px) {
  .stream :deep(.code-block) {
    display: flex;
    flex-direction: column;
  }

  .stream :deep(pre) {
    flex: 1;
    contain: size;
  }
}

@media (max-width: 850px) {
  .playground {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.25rem;
  }

  .stream {
    grid-area: auto;
  }

  .stream :deep(pre) {
    max-height: 34rem;
  }

  .empty svg {
    width: min(100%, 15rem);
  }

  .examples button {
    font-size: 0.86rem;
  }

  .history,
  .stream-heading {
    padding-inline: 1.1rem;
  }

  input,
  select,
  .history select {
    font-size: 1rem;
  }
}
</style>
