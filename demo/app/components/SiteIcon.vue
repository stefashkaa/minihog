<script setup lang="ts">
defineProps<{
  name: 'book' | 'terminal' | 'arrow' | 'external' | 'github' | 'down' | 'copy' | 'check' | 'ask';
}>();
</script>

<template>
  <svg
    :class="`icon-${name}`"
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
    <g v-if="name === 'ask'">
      <path
        d="M21.5 11c0 4.65-4.25 8-9.5 8a11 11 0 0 1-3-.4L4 21l1.2-4.4A7.4 7.4 0 0 1 2.5 11C2.5 6.4 6.75 3 12 3s9.5 3.4 9.5 8Z"
      />
      <g class="iris">
        <path d="M6.5 11q5.5-6 11 0-5.5 6-11 0Z" stroke-width="1.35" />
        <path d="M12 8q-2.5 3 0 6 2.5-3 0-6Z" fill="currentColor" stroke="none" />
      </g>
    </g>
    <g v-else-if="name === 'book'">
      <path d="M12 6c-3-2-6-2.5-10-2v14c4-.5 7 0 10 2 3-2 6-2.5 10-2V4c-4-.5-7 0-10 2v14M5 8q2.5 0 4 1m6 0q1.5-1 4-1" />
      <path class="page" opacity="0" d="M12 6q4-4 9-4v14q-5 0-9 4" />
    </g>
    <g v-else-if="name === 'terminal'">
      <path d="m3 5 7 7-7 7" />
      <path class="cursor" d="M13 18h8" />
    </g>
    <path v-else-if="name === 'arrow'" d="M3 12h17m-7-7 7 7-7 7" />
    <path v-else-if="name === 'external'" d="M5 19 19 5M6 5h13v13" />
    <path v-else-if="name === 'down'" d="m5 9 7 7 7-7" />
    <path v-else-if="name === 'check'" pathLength="1" d="m3 12 6 6L21 5" />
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

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  svg {
    overflow: visible;
  }
  path,
  rect {
    transform-origin: center;
    transition: transform 220ms ease-out;
  }
  a:is(:hover, :focus-visible) .icon-arrow path {
    transform: translateX(4px);
  }
  button:is(:hover, :focus-visible) .iris {
    transform-origin: 12px 11px;
    animation: look 480ms ease-in-out;
  }
  @keyframes look {
    30% {
      transform: scaleY(0.08);
    }
    65% {
      transform: scaleY(1.15);
    }
  }
  a:is(:hover, :focus-visible) .icon-external path {
    transform: translate(3px, -3px);
  }
  a:is(:hover, :focus-visible) .icon-down path {
    transform: translateY(3px);
  }
  a:is(:hover, :focus-visible) .icon-github path {
    transform: translateY(-1px) rotate(-10deg);
  }
  a:is(:hover, :focus-visible) .page {
    animation: turn 480ms ease-in-out;
  }
  @keyframes turn {
    0% {
      transform: scaleX(1);
    }
    25%,
    75% {
      opacity: 1;
    }
    100% {
      transform: scaleX(-1);
    }
  }
  a:is(:hover, :focus-visible) .cursor {
    animation: blink 440ms steps(1) 2;
  }
  @keyframes blink {
    50% {
      opacity: 0;
    }
  }
  button:is(:hover, :focus-visible) .icon-copy rect {
    transform: translate(1.5px, 1.5px);
  }
  button:is(:hover, :focus-visible) .icon-copy path {
    transform: translate(-1.5px, -1.5px);
  }
  .icon-check path {
    stroke-dasharray: 1;
    animation: draw 240ms ease-out;
  }
  @keyframes draw {
    from {
      stroke-dashoffset: 1;
    }
  }
}
</style>
