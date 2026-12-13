<script setup lang="ts">
import { useDocsChat } from '#imports';

const props = defineProps<{ primary?: boolean }>();
const open = useDocsChat();

function activate(event: MouseEvent) {
  // Safari doesn't focus a clicked button. Give the dialog a target for focus restoration.
  if (event.currentTarget instanceof HTMLElement) event.currentTarget.focus({ preventScroll: true });
  // Context7 binds the header trigger directly. The guide buttons open that same dialog.
  if (!props.primary) open.value = true;
}
</script>

<template>
  <button
    :id="primary ? 'ask-the-eye' : undefined"
    class="ask-eye"
    type="button"
    aria-label="Ask the Eye about MiniHog (AI docs)"
    aria-haspopup="dialog"
    :aria-expanded="open"
    title="Ask the Eye about MiniHog"
    @click="activate"
  >
    <SiteIcon name="ask" />
    <span class="label" aria-hidden="true">
      Ask the
      <span class="reel">
        <span class="words"><span>Eye</span><span>AI</span><span>Eye</span></span>
      </span>
    </span>
  </button>
</template>

<style scoped>
.ask-eye {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  background: none;
  border: 0;
  padding: 0;
  color: var(--gold);
  font-size: 0.93rem;
  font-weight: 560;
  min-height: 36px;
  white-space: nowrap;
  transition:
    color 180ms,
    background-color 180ms,
    border-color 180ms;
}
.ask-eye:hover {
  color: #ffdda3;
}
.label {
  display: flex;
  gap: 0.25em;
  line-height: 1.5;
}
.reel {
  height: 1.5em;
  overflow: hidden;
  text-align: left;
}
.words {
  display: grid;
}
@media (prefers-reduced-motion: no-preference) {
  .reel {
    mask-image: linear-gradient(transparent, black 14% 86%, transparent);
  }
  .words {
    animation: roll 8s cubic-bezier(0.65, 0, 0.25, 1) infinite;
  }
  @keyframes roll {
    0%,
    56% {
      transform: translateY(0);
    }
    62%,
    94% {
      transform: translateY(-1.5em);
    }
    100% {
      transform: translateY(-3em);
    }
  }
}
</style>
