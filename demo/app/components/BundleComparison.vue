<script setup lang="ts">
import { computed, ref } from 'vue';

// Gzipped KiB from the pinned COMPARISON.md report linked below.
const workloads = {
  events: {
    label: 'Events (standard)',
    minihog: 3.62,
    posthog: 141.26,
    note: 'Both clients capture custom events. Pageviews and session replay are off.'
  },
  slim: {
    label: 'Events (slim)',
    minihog: 3.62,
    posthog: 56.76,
    note: 'This run swaps in the slim build of posthog-js. The MiniHog event core stays the same.'
  },
  browser: {
    label: 'Pageviews and clicks',
    minihog: 5.86,
    posthog: 141.27,
    note: 'Both clients track pageviews and clicks automatically. MiniHog adds the browser import.'
  },
  diagnostics: {
    label: 'Replay and diagnostics',
    minihog: 37.68,
    posthog: 233.44,
    note: 'Includes browser capture, heatmaps, session replay, console logs, network timings and web vitals.'
  }
};
const workload = ref<keyof typeof workloads>('events');
const result = computed(() => workloads[workload.value]);
</script>

<template>
  <section id="comparison" aria-labelledby="comparison-title" class="comparison container">
    <div>
      <p class="eyebrow">Bundle comparison</p>
      <h2 id="comparison-title">A lighter burden</h2>
      <p class="intro">
        You can track a click without shipping a session recorder. Choose a workload to compare the total size of the
        scripts Chromium downloaded, including code loaded on demand.
      </p>
      <a
        class="text-link"
        href="https://github.com/stefashkaa/minihog/blob/9d3545c0ea556a3f6a8eac8e327fd8f22ec50a9c/COMPARISON.md"
      >
        Reproduce the benchmark <SiteIcon name="external" width="15" height="15" />
      </a>
    </div>
    <figure class="chart">
      <figcaption>
        <span>JavaScript · gzip</span>
        <select v-model="workload" aria-label="Benchmark workload">
          <option v-for="(item, key) in workloads" :key="key" :value="key">{{ item.label }}</option>
        </select>
      </figcaption>
      <div class="measurements" aria-live="polite" aria-atomic="true">
        <div class="reading highlight">
          <span>MiniHog</span>
          <strong>{{ result.minihog.toFixed(2) }} KiB</strong>
          <div class="track" aria-hidden="true">
            <div class="bar" :style="{ width: `${(result.minihog / result.posthog) * 100}%` }" />
          </div>
        </div>
        <div class="reading">
          <span>posthog-js <small>1.458.7</small></span>
          <strong>{{ result.posthog.toFixed(2) }} KiB</strong>
          <div class="track" aria-hidden="true"><div class="bar" /></div>
        </div>
        <p>{{ result.note }}</p>
      </div>
    </figure>
  </section>
</template>

<style scoped>
.comparison {
  display: grid;
  grid-template-columns: 0.85fr 1.15fr;
  align-items: center;
  gap: clamp(2rem, 7vw, 7rem);
}
h2 {
  margin-bottom: 1.25rem;
}
.intro {
  max-width: 44ch;
  margin-bottom: 1.5rem;
}
.chart {
  --inset: clamp(1.25rem, 2.5vw, 2.25rem);
  margin: 0;
  min-width: 0;
  background: linear-gradient(120deg, #dc9a380a, transparent 65%), var(--surface);
  border: 1px solid var(--line);
  border-radius: 6px;
}
figcaption {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 1rem var(--inset);
  border-bottom: 1px solid var(--line);
  color: var(--muted);
  font-size: 0.875rem;
}
select {
  padding: 0.55rem 2rem 0.55rem 0.7rem;
  background-color: var(--bg);
  border: 1px solid var(--line);
  border-radius: 4px;
  cursor: pointer;
  color: var(--text);
}
select:hover {
  border-color: var(--gold);
}
.measurements {
  padding: 1.5rem var(--inset);
  display: grid;
  gap: 1.4rem;
}
.reading {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 0.5rem;
  align-items: baseline;
  font-weight: 600;
}
.reading small {
  color: var(--muted);
  font-size: 0.75rem;
  font-weight: 400;
}
.reading strong {
  font: 500 0.95rem var(--mono);
}
.highlight {
  color: var(--gold);
}
.track {
  grid-column: 1 / -1;
  background: #ffffff0d;
}
.bar {
  height: 0.7rem;
  background: repeating-linear-gradient(-55deg, #fff2 0 1px, transparent 1px 5px), #867c6e;
}
.highlight .bar {
  background: linear-gradient(to right, #bf772e, var(--gold));
  box-shadow: 0 0 12px #e7a24755;
  transition: width 300ms ease-out;
}
.measurements p {
  margin: 0;
  font-size: 0.86rem;
  min-height: 2lh;
}
@media (max-width: 820px) {
  .comparison {
    grid-template-columns: 1fr;
  }
  .intro {
    max-width: 62ch;
  }
}
@media (max-width: 420px) {
  figcaption {
    flex-direction: column;
    align-items: stretch;
  }
  .reading {
    font-size: 0.875rem;
  }
}
</style>
