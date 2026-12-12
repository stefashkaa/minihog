<template>
  <NuxtLink class="wordmark" to="/" aria-label="MiniHog home">
    <img src="/favicon.svg" alt="" width="48" height="42" />MiniHog
  </NuxtLink>
</template>

<style scoped>
.wordmark {
  display: inline-flex;
  gap: 10px;
  align-items: center;
  font: 640 1.65rem/1 var(--display);
  letter-spacing: 0.015em;
  width: fit-content;
}
@media (prefers-reduced-motion: no-preference) {
  .wordmark:is(:hover, :focus-visible) img {
    animation: blink 360ms ease-in-out;
  }
  @keyframes blink {
    42% {
      transform: scaleY(0.12);
    }
  }
}
@media (max-width: 760px) {
  .wordmark {
    font-size: 1.23rem;
    gap: 6px;
  }
  img {
    width: 34px;
  }
}
@media (max-width: 370px) {
  .wordmark {
    font-size: 1.05rem;
  }
  img {
    width: 28px;
  }
}
</style>
