<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue';

const props = defineProps<{ code: string; label: string; compact?: boolean }>();
const state = ref<'ready' | 'copied' | 'failed'>('ready');
let timer: ReturnType<typeof setTimeout> | undefined;

function reset() {
  clearTimeout(timer);
  state.value = 'ready';
}
async function copy() {
  reset();
  try {
    await navigator.clipboard.writeText(props.code);
    state.value = 'copied';
  } catch {
    state.value = 'failed';
  }
  timer = setTimeout(reset, 2500);
}
watch(() => props.code, reset);
onBeforeUnmount(reset);
</script>
<template>
  <div class="copy-button">
    <button type="button" :aria-label="`Copy ${label}`" :title="`Copy ${label}`" @click="copy">
      <SiteIcon :name="state === 'copied' ? 'check' : 'copy'" width="17" height="17" />
      <span v-if="!compact">{{ state === 'copied' ? 'Copied' : 'Copy' }}</span>
    </button>
    <output :class="state === 'failed' ? 'failure' : 'sr-only'">{{
      state === 'copied'
        ? 'Code copied to clipboard.'
        : state === 'failed'
          ? 'Clipboard unavailable. Select the code to copy it.'
          : ''
    }}</output>
  </div>
</template>
<style scoped>
.copy-button {
  position: relative;
  flex: none;
}
button {
  display: flex;
  white-space: nowrap;
  gap: 7px;
  align-items: center;
  background: none;
  color: #d9cdbb;
  font:
    500 0.81rem/1 'DM Sans Variable',
    sans-serif;
  border: 0;
  padding: 8px;
  outline-offset: -3px;
}
button:hover {
  color: var(--gold);
}
.failure {
  position: absolute;
  z-index: 1;
  top: 100%;
  right: 0;
  width: 210px;
  padding: 8px;
  font-size: 0.8rem;
  background: var(--surface);
  color: var(--text);
  border: 1px solid var(--line);
}
</style>
