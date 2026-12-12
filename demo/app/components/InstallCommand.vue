<script setup lang="ts">
import { useState } from '#imports';
import { computed } from 'vue';

defineProps<{ showPackage?: boolean }>();
const platform = defineModel<'core' | 'nuxt'>('platform', { required: true });

const commands = { npm: 'install', pnpm: 'add', bun: 'add', yarn: 'add' };
const manager = useState<keyof typeof commands>('install-manager', () => 'npm');
const args = computed(() => `${commands[manager.value]} @minihog/${platform.value}`);
</script>

<template>
  <div class="install">
    <label v-if="showPackage" class="package" :data-short="platform === 'core' ? 'TS' : 'Nuxt'">
      <select v-model="platform" aria-label="Package to install">
        <option value="core">TypeScript</option>
        <option value="nuxt">Nuxt</option>
      </select>
    </label>
    <div class="command">
      <select v-model="manager" aria-label="Package manager">
        <option v-for="(_, name) in commands" :key="name" :value="name">{{ name }}</option>
      </select>
      <code
        ><span aria-hidden="true">{{ manager }}</span> {{ args }}</code
      >
    </div>
    <CopyButton :code="`${manager} ${args}`" label="install command" :compact="showPackage" />
  </div>
</template>

<style scoped>
.install {
  container-type: inline-size;
  display: flex;
  align-items: center;
  border: 1px solid #e6c08447;
  border-radius: 5px;
  background: #110f0dda;
  color: #e2dcd1;
}
.copy-button {
  margin-right: 4px;
}
select {
  min-height: 48px;
  padding-inline: 0.9rem 1.85rem;
  border: 0;
  color: var(--gold);
  background-color: transparent;
}
select:hover {
  color: var(--text);
}
select:focus-visible {
  outline-offset: -3px;
}
option {
  color: var(--text);
  background: var(--bg);
}
.package {
  position: relative;
  border-right: 1px solid var(--line);
  font-size: 0.84rem;
  font-weight: 550;
}
.command {
  display: grid;
  align-items: center;
  margin-right: auto;
  font: 0.88rem var(--mono);
}
.command select {
  --chevron-offset: 0.1rem;
  grid-area: 1 / 1;
  justify-self: start;
  z-index: 1;
  padding-right: 1.1rem;
}
code {
  grid-area: 1 / 1;
  padding-left: 0.9rem;
  font: inherit;
  white-space: nowrap;
}
/* The native selector covers the first word. Keep it in the command for manual copying. */
code span {
  display: inline-block;
  width: calc(4ch + 1.1rem);
  opacity: 0;
}
@container (max-width: 25rem) {
  .copy-button {
    margin-right: 0;
  }
  .package,
  .command {
    font-size: clamp(0.68rem, 3.46cqi, 0.82rem);
  }
  code,
  select {
    padding-left: 0.5rem;
  }
  select {
    --chevron-offset: 0.25rem;
    min-height: 40px;
    padding-right: 1.3rem;
  }
}
@container (max-width: 21.25rem) {
  .package select {
    width: 3.25rem;
    color: transparent;
  }
  .package::before {
    content: attr(data-short);
    position: absolute;
    inset: 0 1rem 0 0;
    display: grid;
    place-items: center;
    color: var(--gold);
    pointer-events: none;
  }
}
</style>
