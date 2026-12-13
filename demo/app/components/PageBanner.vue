<script setup lang="ts">
withDefaults(defineProps<{ eyebrow: string; title: string; artwork?: 'watchtower' | 'ring' }>(), {
  artwork: 'watchtower'
});
</script>

<template>
  <header class="banner" :class="artwork">
    <img
      :src="`/images/${artwork}.webp`"
      :width="artwork === 'ring' ? 1983 : 1672"
      :height="artwork === 'ring' ? 793 : 941"
      fetchpriority="high"
      alt=""
    />
    <div class="container">
      <p class="eyebrow">{{ eyebrow }}</p>
      <h1>{{ title }}</h1>
      <p class="description"><slot /></p>
    </div>
  </header>
</template>

<style scoped>
.banner {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding-block: calc(var(--header-height) + clamp(40px, 4vw, 70px)) clamp(40px, 4vw, 70px);
  border-bottom: 1px solid var(--line);
  background: #0d0a08;
}
img {
  z-index: -1;
  position: absolute;
  top: calc(52% + var(--header-height) / 2);
  left: calc(50% + min(24vw, 360px));
  width: clamp(1100px, 111vw, 1620px);
  height: auto;
  transform: translate(-75%, -27%);
  mask-image: linear-gradient(90deg, transparent 25%, #0003 53%, black 70%, black 92%, transparent);
}
.ring img {
  width: clamp(960px, 100vw, 1440px);
  transform: translate(-73%, -47%);
  left: calc(50% + min(26vw, 390px));
  opacity: 0.82;
}
.banner::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 0;
  background: linear-gradient(#090807d9, transparent 47%, transparent 65%, #0c0b0a94);
}
.container {
  position: relative;
}
.eyebrow {
  margin-bottom: 14px;
}
h1 {
  margin-bottom: 15px;
  font-size: clamp(2.15rem, 4.2vw, 4.3rem);
}
.description {
  max-width: min(51%, 62ch);
  margin: 0;
  font-size: 1.05rem;
  color: #d0c9bd;
}
@media (max-width: 760px) {
  img,
  .ring img {
    left: 92%;
    width: 800px;
    opacity: 0.35;
    mask-image: linear-gradient(90deg, transparent 50%, #000 85%);
  }
  .description {
    max-width: 48ch;
    font-size: 0.94rem;
    color: #e1dace;
  }
  .container {
    text-shadow: 0 1px 6px black;
  }
}
</style>
