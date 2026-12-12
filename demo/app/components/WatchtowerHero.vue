<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue';

const target = useTemplateRef<HTMLElement>('target');
const paused = ref(false);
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
  <section ref="target" class="hero" :class="{ paused }">
    <div class="scene" aria-hidden="true">
      <div class="painting">
        <img alt="" src="/images/watchtower.webp" width="1672" height="941" fetchpriority="high" />
        <FrameworkRange />
        <LazyHeroEye v-if="target && motionAllowed" :target="target" :paused="paused" />
        <div class="embers">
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
    <button
      v-if="motionAllowed"
      type="button"
      class="motion"
      :aria-label="paused ? 'Play animation' : 'Pause animation'"
      :title="paused ? 'Play animation' : 'Pause animation'"
      @click="paused = !paused"
    >
      <SiteIcon :name="paused ? 'play' : 'pause'" width="17" height="17" />
    </button>
    <div v-if="$slots.foot" class="hero-foot"><slot name="foot" /></div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  min-height: 100svh;
  background: #0a0807;
  padding-top: var(--header-height);
}
.scene {
  position: absolute;
  z-index: -1;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}
.painting {
  --eye-x: 75.04%;
  --eye-y: 26.72%;
  position: absolute;
  width: min(135vw, 229svh, 2280px);
  aspect-ratio: 1672 / 941;
  left: calc(50% + min(24vw, 366px));
  top: 32%;
  transform: translate(calc(-1 * var(--eye-x)), calc(-1 * var(--eye-y)));
  mask-image:
    linear-gradient(transparent, black 13%, black 82%, transparent),
    linear-gradient(to right, transparent, black 18%, black 89%, transparent);
  mask-composite: intersect;
}
img {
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
.paused i {
  animation-play-state: paused;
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
    transform: translate(9vw, -22vh) rotate(75deg);
    opacity: 0;
  }
}
.hero-content {
  flex: 1;
  display: flex;
  align-items: center;
  padding-block: clamp(44px, 6svh, 96px);
}
.motion {
  position: absolute;
  right: max(var(--gutter), 50% - 640px);
  bottom: calc(clamp(102px, 14.5svh, 152px) + 28px);
  width: 36px;
  height: 36px;
  padding: 0;
  display: grid;
  place-items: center;
  background: #14100c99;
  color: #eddac1;
  border-radius: 50%;
  border: 1px solid #efbf8055;
}
.motion:hover {
  color: var(--gold);
  border-color: currentColor;
}
@media (max-height: 710px) {
  .hero-content {
    padding-block: 22px;
  }
}
@media (max-height: 580px) and (min-aspect-ratio: 6/5) {
  .hero-content {
    padding-block: 12px;
    min-height: calc(100svh - var(--header-height));
  }
  .motion {
    bottom: auto;
    top: calc(100svh - 54px);
  }
  .painting {
    top: 40svh;
  }
}
@media (max-width: 760px) and (max-aspect-ratio: 6/5), (max-aspect-ratio: 4/5) {
  .hero {
    --scene-height: clamp(208px, min(48svh, 100svh - 365px), 610px);
    min-height: auto;
    padding: 0;
  }
  .scene {
    height: calc(var(--scene-height) + 72px);
  }
  .painting {
    top: 42%;
    left: 50%;
    width: max(215vw, var(--scene-height) * 2.65);
    mask-image: linear-gradient(transparent, black 12%);
  }
  .scene::after {
    background: linear-gradient(to top, #0a0807 8%, #0a0807a6 23%, transparent 45%, transparent 77%, #0a08078a 100%);
  }
  .motion {
    bottom: auto;
    top: calc(var(--scene-height) - 56px);
  }
  .hero-content {
    min-height: 100svh;
    padding-top: var(--scene-height);
    padding-bottom: 36px;
    justify-content: center;
  }
}
@media (max-width: 760px) and (max-height: 720px) and (max-aspect-ratio: 6/5) {
  .hero-content {
    padding-bottom: 24px;
  }
}
@media (min-width: 500px) and (max-width: 760px) and (max-height: 900px) and (max-aspect-ratio: 6/5) {
  .hero {
    --scene-height: 42svh;
  }
}
</style>
