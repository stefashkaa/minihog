<script setup lang="ts">
import { ref } from 'vue';

const lit = ref(false);
</script>

<template>
  <div class="journey" :class="{ lit }">
    <div class="painting" aria-hidden="true">
      <img src="/images/lost-traveller.webp" width="1536" height="1024" alt="" fetchpriority="high" />
      <div class="glow" />
      <svg viewBox="0 0 1536 1024" fill="none">
        <path
          class="trail"
          d="M966 657C958 703 904 667 910 698S816 704 826 737C840 766 755 785 725 776"
          pathLength="1"
          stroke="#fff5ae"
          stroke-width="5"
          stroke-linecap="round"
        />
        <path class="star" d="M725 744 730 770 752 776 730 781 725 808 720 781 698 776 720 770Z" fill="#fffbe2" />
      </svg>
    </div>
    <button type="button" title="Light the way" :aria-pressed="lit" @click="lit = !lit">
      <svg
        width="21"
        height="21"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        aria-hidden="true"
      >
        <path d="M9 6V5a3 3 0 0 1 6 0v1M5 9l4-3h6l4 3H5Zm1 0 1 10-2 2h14l-2-2 1-10M7 19h10" stroke-linejoin="round" />
        <path d="M12 11q-4.5 6 0 6t0-6" fill="currentColor" stroke="none" />
      </svg>
      Light the way
    </button>
  </div>
</template>

<style scoped>
.journey {
  position: relative;
  height: min(100%, 52.67vw, 893px);
  aspect-ratio: 3 / 2;
  justify-self: center;
}
.painting,
.painting > * {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.painting {
  pointer-events: none;
  mask-image:
    linear-gradient(90deg, transparent 4%, black 27%, black 84%, transparent),
    linear-gradient(transparent, black 10%, black 78%, transparent);
  mask-composite: intersect;
}
.glow {
  background: radial-gradient(circle at 33% 61%, #ffda63b3, #ff8a1a4d 11%, transparent 27%);
  mix-blend-mode: screen;
  opacity: 0.18;
}
.lit .glow,
.lit .star {
  opacity: 1;
}
.trail,
.star {
  filter: drop-shadow(0 0 3px #ff9500) drop-shadow(0 0 8px #ffb103);
}
.trail {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  opacity: 0;
}
.star {
  opacity: 0;
  transform-origin: 725px 776px;
}
.lit .trail {
  stroke-dashoffset: 0;
  opacity: 1;
}
button {
  position: absolute;
  top: min(93%, 100% - 34px);
  left: 55%;
  transform: translate(-50%, -50%);
  display: inline-flex;
  gap: 9px;
  align-items: center;
  white-space: nowrap;
  background: #100d09db;
  color: var(--gold);
  border: 1px solid #edc17b66;
  border-radius: 5px;
  font-size: 0.9rem;
  font-weight: 560;
  padding: 9px 16px;
}
button:hover,
.lit button {
  border-color: var(--gold);
  background: #302113;
  color: #ffe3a8;
  box-shadow: 0 0 24px #ff9f2929;
}
@media (prefers-reduced-motion: no-preference) {
  .glow {
    transition: opacity 600ms;
  }
  button {
    transition:
      background-color 220ms,
      color 220ms,
      border-color 220ms,
      box-shadow 220ms;
  }
  button svg {
    transform-origin: 50% 12%;
  }
  button:is(:hover, :focus-visible) svg {
    animation: swing 680ms ease-out;
  }
  .lit .trail {
    transition: stroke-dashoffset 1.35s ease-in-out;
  }
  .lit .star {
    animation: shine 800ms 1.2s both;
  }
  @keyframes swing {
    25% {
      transform: rotate(14deg);
    }
    60% {
      transform: rotate(-9deg);
    }
    85% {
      transform: rotate(4deg);
    }
  }
  @keyframes shine {
    from {
      opacity: 0;
      transform: scale(0.2);
    }
    45% {
      opacity: 1;
      transform: scale(1.5);
    }
    to {
      transform: scale(1);
    }
  }
}
@container viewport (max-height: 540px) {
  button {
    top: calc(100% - 28px);
    font-size: 0.82rem;
    padding: 6px 12px;
  }
}
@container viewport (orientation: portrait) or (width < 480px) or ((max-width: 760px) and (max-aspect-ratio: 6/5)) {
  .journey {
    grid-row: 1;
    height: 100%;
  }
  .painting {
    mask-image:
      linear-gradient(90deg, transparent, black 14%, black 86%, transparent),
      linear-gradient(transparent, black 10%, black 77%, transparent);
  }
  button {
    left: 50%;
    top: 94%;
    font-size: 0.82rem;
    gap: 6px;
    padding: 7px 12px;
  }
}
@container viewport (width < 480px) and (height < 390px) {
  .journey {
    max-height: 55vw;
  }
  button {
    top: 60%;
    left: 0;
    padding: 8px;
    gap: 0;
    font-size: 0;
  }
}
</style>
