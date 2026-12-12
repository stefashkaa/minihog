<template>
  <div class="container facts">
    <a class="explore" href="#comparison" aria-label="Explore the bundle comparison">
      <SiteIcon name="down" width="18" height="18" />
    </a>
    <a class="fact" href="#comparison">
      <svg class="feather" viewBox="0 0 56 56" aria-hidden="true">
        <path d="M4 52C15 33 35 24 44 12M11 42C11 11 36 12 51 3c-2 12-7 21-14 25l-8 1 5 2c-5 5-10 8-23 11Z" />
        <path d="m16 35 3-12m3 7 5-13m-7 18 6-1m3-9 9-4m-6 0 3-7M9 47l-2-1m1 3-2-1" />
      </svg>
      <span><strong>3.62 KiB</strong>Event core, gzipped</span>
    </a>
    <NuxtLink class="fact" to="/docs#api">
      <svg class="cube" viewBox="0 0 56 56" aria-hidden="true">
        <path d="m28 3 23 13v25L28 53 5 41V16Zm0 0v25L5 16m23 12 23-12M28 28v25M5 41l23-13 23 13" />
        <path d="M28 9 11 18v20l17 9 17-9V18ZM16 23v10m24-10v10M22 14l6 3 6-3M22 42l6-3 6 3" />
      </svg>
      <span><strong>12 entry points</strong>Tree-shakable ESM</span>
    </NuxtLink>
    <NuxtLink class="fact" to="/docs#consent">
      <svg class="shield" viewBox="0 0 56 56" aria-hidden="true">
        <path
          d="M28 3C21 8 11 11 6 11c0 23 6 33 22 42 16-9 22-19 22-42-5 0-15-3-22-8Zm0 5C22 12 14 14 11 15c0 17 6 26 17 32 11-6 17-15 17-32-3-1-11-3-17-7Z"
        />
        <path d="m28 14 3 11 9 2-9 2-3 11-3-11-9-2 9-2Zm-8 5 3 3m10 10 2 2m1-15-3 3M23 32l-2 2" />
      </svg>
      <span><strong>Consent</strong>Built into the core</span>
    </NuxtLink>
    <a class="fact" href="https://github.com/stefashkaa/minihog/blob/main/LICENSE">
      <svg class="scroll" viewBox="0 0 56 56" aria-hidden="true">
        <path d="M12 8h34c8 0 8 12 1 13h-3M10 36V14q0-5 4-6m33 0q-5 0-5 7v28q0 5-6 5H9C2 48 2 37 9 37h25q-4 8 2 11Z" />
        <path d="M15 16h16m-16 5h10m-10 5h7m-7 5h11M6 46q5 0 2-4h2m39-23q-3-3 0-5M37 34l1 8-5-4-5 2 1-7" />
        <circle cx="33" cy="28" r="7" />
        <path d="m33 24 3 4-3 4-3-4Z" />
      </svg>
      <span><strong>MIT license</strong>Open source</span>
    </a>
  </div>
</template>
<style scoped>
.facts {
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  align-items: center;
  min-height: clamp(102px, var(--vh) * 14.5, 152px);
  border-top: 1px solid #d9ad6745;
}
.explore {
  position: absolute;
  top: -1px;
  left: 50%;
  transform: translate(-50%, -50%) rotate(45deg);
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border: 1px solid #b79660ab;
  background: #16120d;
  color: var(--gold);
  box-shadow: 0 0 0 5px #100d09;
}
.explore svg {
  transform: rotate(-45deg);
}
.explore:hover {
  background: #352411;
}
.fact {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(10px, 1.45vw, 24px);
  font-size: clamp(0.72rem, 1vw, 0.93rem);
  color: var(--muted);
  line-height: 1.35;
}
.fact + .fact {
  border-left: 1px solid var(--line);
}
.fact svg {
  width: clamp(34px, 3.35vw, 52px);
  fill: none;
  stroke: var(--gold);
  stroke-width: 1.4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.fact strong {
  display: block;
  font: 580 clamp(0.9rem, 1.55vw, 1.48rem)/1.4 var(--display);
  color: var(--text);
  margin-bottom: 3px;
}
.fact:hover strong {
  color: var(--gold);
}
@media (prefers-reduced-motion: no-preference) {
  .fact svg,
  .shield path:last-child,
  .scroll path:last-child {
    transition: transform 320ms ease-out;
    transform-box: fill-box;
    transform-origin: center;
  }
  .fact:is(:hover, :focus-visible) .feather {
    transform: translateY(-3px) rotate(-12deg);
  }
  .fact:is(:hover, :focus-visible) .cube {
    transform: rotate(60deg);
  }
  .fact:is(:hover, :focus-visible) .shield path:last-child {
    transform: scale(1.2);
  }
  .fact:is(:hover, :focus-visible) .scroll {
    transform: rotate(6deg);
  }
  .fact:is(:hover, :focus-visible) .scroll path:last-child {
    transform: rotate(90deg);
  }
}
@container viewport (max-width: 760px) or (max-aspect-ratio: 4/5) {
  .facts {
    grid-template-columns: 1fr 1fr;
    gap: 24px 16px;
    padding-block: 38px 28px;
  }
  .fact + .fact {
    border: none;
  }
  .fact {
    justify-content: start;
    font-size: clamp(0.63rem, 2.85vw, 0.85rem);
  }
  .fact strong {
    font-size: clamp(0.78rem, 3.33vw, 1.2rem);
  }
  .fact svg {
    width: min(8vw, 44px);
  }
}
</style>
