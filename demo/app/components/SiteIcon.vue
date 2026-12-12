<script setup lang="ts">
defineProps<{
  name: 'book' | 'terminal' | 'arrow' | 'external' | 'github' | 'down' | 'pause' | 'play' | 'copy' | 'check';
}>();
</script>

<template>
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.65"
    stroke-linejoin="round"
    stroke-linecap="round"
    aria-hidden="true"
  >
    <path
      v-if="name === 'book'"
      d="M12 6c-3-2-6-2.5-10-2v14c4-.5 7 0 10 2 3-2 6-2.5 10-2V4c-4-.5-7 0-10 2v14M5 8q2.5 0 4 1m6 0q1.5-1 4-1"
    />
    <path v-else-if="name === 'terminal'" d="m3 5 7 7-7 7m10-1h8" />
    <path v-else-if="name === 'arrow'" d="M3 12h17m-7-7 7 7-7 7" />
    <path v-else-if="name === 'external'" d="M5 19 19 5M6 5h13v13" />
    <path v-else-if="name === 'down'" d="m5 9 7 7 7-7" />
    <path v-else-if="name === 'pause'" d="M9 6v12m6 0V6" stroke-width="2.5" />
    <path v-else-if="name === 'play'" d="m8 5 10 7-10 7Z" fill="currentColor" />
    <path v-else-if="name === 'check'" d="m3 12 6 6L21 5" />
    <g v-else-if="name === 'copy'">
      <rect x="8" y="8" width="13" height="13" rx="2" />
      <path d="M15.5 5V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10.5a1 1 0 0 0 1 1h1" />
    </g>
    <path
      v-else-if="name === 'github'"
      stroke="none"
      fill="currentColor"
      d="M12 .7a11.6 11.6 0 0 0-3.66 22.61c.58.1.79-.25.79-.56v-2.16c-3.23.7-3.91-1.37-3.91-1.37-.53-1.35-1.29-1.7-1.29-1.7-1.05-.73.08-.71.08-.71 1.17.08 1.78 1.19 1.78 1.19 1.04 1.78 2.71 1.27 3.38.97.1-.75.41-1.27.74-1.56-2.58-.29-5.29-1.29-5.29-5.73 0-1.27.45-2.3 1.2-3.11-.12-.3-.52-1.48.12-3.08 0 0 .97-.31 3.19 1.19a11.1 11.1 0 0 1 5.81 0c2.21-1.5 3.18-1.19 3.18-1.19.64 1.6.24 2.78.12 3.08.75.81 1.2 1.84 1.2 3.11 0 4.46-2.72 5.43-5.3 5.72.42.37.79 1.07.79 2.16v3.19c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z"
    />
  </svg>
</template>
