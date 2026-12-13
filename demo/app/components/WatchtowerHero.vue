<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue';

const target = useTemplateRef<HTMLElement>('target');
const motionAllowed = ref(false);
let preference: MediaQueryList | undefined;
function updateMotion() {
  motionAllowed.value = !preference?.matches;
}
onMounted(() => {
  preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  preference.addEventListener('change', updateMotion);
  updateMotion();
});
onBeforeUnmount(() => preference?.removeEventListener('change', updateMotion));
</script>

<template>
  <section ref="target" class="hero">
    <div class="scene" aria-hidden="true">
      <div class="painting">
        <img alt="" src="/images/watchtower.webp" width="1672" height="941" fetchpriority="high" />
        <FrameworkRange>
          <!-- <template #vue><img src="~/assets/frameworks/vue.svg" alt="" /></template> -->
          <!-- <template #react><img src="~/assets/frameworks/react.svg" alt="" /></template> -->
          <template #typescript><img src="~/assets/frameworks/typescript.svg" alt="" /></template>
          <!-- <template #angular><img src="~/assets/frameworks/angular.svg" alt="" /></template> -->
          <!-- <template #svelte><img src="~/assets/frameworks/svelte-chain.svg" alt="" /></template> -->
        </FrameworkRange>
        <LazyHeroEye v-if="target && motionAllowed" :target="target" />
        <div v-if="motionAllowed" class="embers">
          <i
            v-for="n in 32"
            :key="n"
            :style="{ left: `${(n * 41) % 100}%`, top: `${46 + ((n * 19) % 51)}%`, animationDelay: `-${n * 0.76}s` }"
          />
        </div>
      </div>
    </div>
    <div class="container hero-content">
      <slot />
    </div>
    <div v-if="$slots.foot" class="hero-foot"><slot name="foot" /></div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  min-height: var(--vh-100);
  background: #0a0807;
  padding-top: var(--header-height);
}
.scene {
  position: absolute;
  z-index: -1;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  /* At fractional zoom, the artwork can extend one device pixel past the gradient overlay. */
  mask-image: linear-gradient(to top, transparent 1px, black 3px);
}
.painting {
  --eye-x: 75.04%;
  --eye-y: 26.72%;
  position: absolute;
  width: min(135vw, var(--vh) * 229, 2280px);
  aspect-ratio: 1672 / 941;
  left: calc(50% + min(24vw, 366px));
  top: 32%;
  transform: translate(calc(-1 * var(--eye-x)), calc(-1 * var(--eye-y)));
  mask-image:
    linear-gradient(transparent, black 13%, black 82%, transparent),
    linear-gradient(to right, transparent, black 18%, black 89%, transparent);
  mask-composite: intersect;
}
.painting > img {
  display: block;
  width: 100%;
  height: 100%;
}
.scene::after {
  content: '';
  position: absolute;
  inset: 0;
  background:
    linear-gradient(to top, var(--bg) 0, #0b0908eb 12%, #0b090850 25%, transparent 38%),
    linear-gradient(90deg, #0a0807ad 0%, #0a08077a 28%, transparent 58%), linear-gradient(#08070575, transparent 20%);
}
.embers {
  position: absolute;
  inset: 0;
}
@media (prefers-reduced-motion: no-preference) {
  .embers i {
    position: absolute;
    width: 2px;
    height: 4px;
    background: #ffbe51;
    border-radius: 50%;
    box-shadow: 0 0 6px 1px #f54c0c;
    animation: float 8s infinite linear;
  }
  .embers i:nth-child(even) {
    animation-duration: 13s;
    height: 2px;
  }
}
@keyframes float {
  0% {
    transform: translate(0, 0) rotate(25deg);
    opacity: 0;
  }
  25%,
  70% {
    opacity: 0.8;
  }
  100% {
    transform: translate(9vw, calc(var(--vh) * -22)) rotate(75deg);
    opacity: 0;
  }
}
.hero-content {
  flex: 1;
  display: flex;
  align-items: center;
  padding-block: clamp(44px, var(--vh) * 6, 96px);
}
@container viewport (max-height: 710px) {
  .hero-content {
    padding-block: 22px;
  }
}
@container viewport (max-height: 580px) and (min-aspect-ratio: 6/5) {
  .hero-content {
    padding-block: 12px;
    min-height: calc(var(--vh-100) - var(--header-height));
  }
  .painting {
    top: calc(var(--vh) * 40);
  }
}
@container viewport ((max-width: 760px) and (max-aspect-ratio: 6/5)) or (max-aspect-ratio: 4/5) {
  .hero {
    --scene-height: clamp(208px, min(var(--vh) * 48, var(--vh-100) - 365px), 610px);
    min-height: auto;
    padding: 0;
  }
  .scene {
    height: calc(var(--scene-height) + 72px);
    mask-image: linear-gradient(to top, transparent 66px, black 34%, black 77%, rgb(0 0 0 / 46%));
  }
  .scene::after {
    content: none;
  }
  .painting {
    top: 40%;
    left: 50%;
    width: min(260vw, var(--scene-height) * 2.75);
    mask-image: radial-gradient(ellipse 25% 68% at var(--eye-x) 40%, black 66%, transparent);
  }
  .hero-content {
    min-height: var(--vh-100);
    padding-top: var(--scene-height);
    padding-bottom: 36px;
    justify-content: center;
  }
}
@container viewport (max-width: 760px) and (max-height: 720px) and (max-aspect-ratio: 6/5) {
  .hero-content {
    padding-bottom: 24px;
  }
}
@container viewport (min-width: 500px) and (max-width: 760px) and (max-height: 900px) and (max-aspect-ratio: 6/5) {
  .hero {
    --scene-height: calc(var(--vh) * 42);
  }
}
</style>
