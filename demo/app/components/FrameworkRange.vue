<template>
  <div class="range" aria-hidden="true">
    <svg class="nuxt" viewBox="0 0 130 85" fill="currentColor">
      <path
        fill-rule="evenodd"
        d="M1 75 42 4a7 7 0 0 1 12 0l17 29 9-16a7 7 0 0 1 12 0l36 62a4 4 0 0 1-4 6H7a7 7 0 0 1-6-10Zm15-2h32l16-28-16-28Zm46 0h48L86 31Z"
      />
    </svg>
    <div v-if="$slots.vue" class="vue"><slot name="vue" /></div>

    <!-- Mount the banners and chains on the ledge in watchtower.webp. -->
    <div v-if="$slots.react" class="banner react"><slot name="react" /></div>
    <div v-if="$slots.typescript" class="banner typescript"><slot name="typescript" /></div>
    <div v-if="$slots.angular" class="banner angular"><slot name="angular" /></div>
    <template v-if="$slots.svelte">
      <div class="chain left"><slot name="svelte" /></div>
      <div class="chain right"><slot name="svelte" /></div>
    </template>
  </div>
</template>
<style scoped>
.range {
  position: absolute;
  inset: 0;
}
.range > * {
  position: absolute;
}
:slotted(img) {
  display: block;
  width: 100%;
}
.nuxt,
.vue {
  bottom: 35%;
  color: #160e0b;
  opacity: 0.41;
  mask-image: linear-gradient(#0003, black 55%, transparent);
}
.nuxt {
  /* At the desktop crop, the tower's left edge sits at 61.5vw. */
  right: 34.2%;
  width: clamp(4.5%, 61.5vw - var(--gutter) - var(--hero-controls-width, 0px) - 12px, 14.8%);
}
.vue {
  left: 85%;
  width: 8.9%;
}
.vue :slotted(img) {
  transform: scaleY(-1);
}
.banner {
  background: url('~/assets/frameworks/banner.svg') center / 100% 100%;
  opacity: 0.9;
  width: 3.2%;
  height: 12.3%;
}
.banner :slotted(img) {
  margin: 39% auto 0;
  width: 55%;
}
/* Carry the shadows of the cloth folds across the gold thread. */
.banner::after {
  content: '';
  position: absolute;
  inset: 5% 8% 32%;
  background: linear-gradient(
    90deg,
    transparent,
    #29060080 16%,
    transparent 27%,
    #29060066 45%,
    transparent 67%,
    #29060099 90%,
    transparent
  );
}
.react {
  left: 69.8%;
  top: 47.1%;
  transform: skewY(6deg);
}
.react :slotted(img) {
  width: 62%;
}
.typescript {
  left: 73.3%;
  top: 47.3%;
  width: 3.65%;
  height: 15.6%;
}
.typescript :slotted(img) {
  width: 48%;
  margin-top: 50%;
}
.angular {
  left: 77.1%;
  top: 46.8%;
  transform: skewY(-8deg);
}
.chain {
  width: 1.95%;
}
.chain.left {
  top: 46.7%;
  left: 67.6%;
}
.chain.right {
  top: 45.9%;
  left: 80.7%;
}
@container viewport ((max-width: 760px) and (max-aspect-ratio: 6/5)) or (max-aspect-ratio: 4/5) {
  .nuxt,
  .vue {
    bottom: 40%;
    opacity: 0.5;
  }
  .nuxt {
    width: 10%;
  }
  .vue {
    width: 8%;
    left: 84.5%;
  }
}
</style>
