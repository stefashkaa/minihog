<template>
  <div class="range" aria-hidden="true">
    <svg viewBox="0 0 130 85" fill="currentColor">
      <path
        fill-rule="evenodd"
        d="M1 75 42 4a7 7 0 0 1 12 0l17 29 9-16a7 7 0 0 1 12 0l36 62a4 4 0 0 1-4 6H7a7 7 0 0 1-6-10Zm15-2h32l16-28-16-28Zm46 0h48L86 31Z"
      />
    </svg>
    <!-- Keep the center clear of the tower. Unused slots render no assets. -->
    <div v-if="$slots.vue" class="vue"><slot name="vue" /></div>
    <div v-if="$slots.react" class="react"><slot name="react" /></div>
    <div v-if="$slots.svelte" class="svelte"><slot name="svelte" /></div>
    <div v-if="$slots.angular" class="angular"><slot name="angular" /></div>
  </div>
</template>
<style scoped>
.range {
  position: absolute;
  inset: 0;
  color: #160e0b;
  mix-blend-mode: multiply;
  opacity: 0.41;
  mask-image: linear-gradient(transparent 44%, black 57%, transparent 66%);
}
svg {
  position: absolute;
  left: 51%;
  bottom: 35%;
  width: 14.8%;
}
.range > div {
  position: absolute;
  bottom: 36%;
  width: 6%;
  opacity: 0.72;
}
.vue {
  left: 43%;
}
.react {
  left: 36%;
}
.svelte {
  left: 86%;
}
.angular {
  left: 93%;
}
@media (max-width: 1120px) {
  svg {
    width: 11.5%;
    left: 54%;
  }
}
@media (max-width: 760px) and (max-aspect-ratio: 6/5), (max-aspect-ratio: 4/5) {
  svg {
    width: 10%;
    left: 57.3%;
    bottom: 38%;
  }
}
</style>
