<script setup lang="ts">
import { ref } from 'vue';
import { useDocsChat } from '#imports';

const open = useDocsChat();
const loadFailed = ref(false);

function onError({ question }: { question: string }) {
  // The widget handles question errors inside the dialog. A failed lazy import has no question.
  if (question) return;
  open.value = false;
  loadFailed.value = true;
}
</script>

<template>
  <Context7Widget
    v-model:open="open"
    class="docs-chat"
    library="/stefashkaa/minihog"
    custom-trigger="#ask-the-eye"
    @error="onError"
    @ready="loadFailed = false"
  />
  <div v-if="loadFailed" role="alert" class="chat-error">
    Couldn’t load Ask the Eye. Try again or reload the page.
    <button type="button" class="text-link" @click="loadFailed = false">Dismiss</button>
  </div>
</template>

<style scoped>
.chat-error {
  position: fixed;
  z-index: 10;
  inset: auto var(--gutter) 1rem;
  width: fit-content;
  margin-inline: auto;
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  border: 1px solid var(--line);
  border-radius: 6px;
  background: var(--surface);
}
.chat-error button {
  border: 0;
  background: none;
}
.docs-chat[theme='dark'] {
  --c7-accent-contrast: #211506;
  --c7-backdrop: #060504bf;
  --c7-backdrop-filter: blur(6px);
  --c7-border-color: var(--line);
  --c7-control-background: var(--bg);
  --c7-control-border: #edc17b59;
  --c7-control-color: var(--text);
  --c7-error-background: #3a1e16;
  --c7-error-color: #ffc9ad;
  --c7-focus-ring: #edc17b21;
  --c7-font-family: 'DM Sans Variable', system-ui, sans-serif;
  --c7-footer-background: #16130f;
  --c7-header-background: linear-gradient(105deg, #281f16, #171410);
  --c7-message-assistant-background: #201b16;
  --c7-message-assistant-color: #ece4d8;
  --c7-message-radius: 8px;
  --c7-message-user-background: #47351e;
  --c7-message-user-color: #ffdfa8;
  --c7-muted-color: var(--muted);
  --c7-panel-background: #100e0c;
  --c7-panel-color: var(--text);
  --c7-panel-radius: 10px;
  --c7-panel-shadow: 0 0 0 1px #edc17b45, 0 24px 80px #000a;
  --c7-spacing: clamp(14px, 4vw, 22px);
}
.docs-chat :deep([part='title']) {
  display: flex;
  align-items: center;
  gap: 12px;
  font: 600 1.25rem/1.2 var(--display);
}
.docs-chat :deep([part='title']::before) {
  content: '';
  width: 36px;
  height: 32px;
  background: url('/favicon.svg') center / contain no-repeat;
}
@property --chat-ring-fade {
  syntax: '<percentage>';
  inherits: false;
  initial-value: 0%;
}
/* Reserve the header and the smallest single-line composer plus footer.
   Extra lines cover the artwork without resizing it. */
.docs-chat :deep([part='panel']::before) {
  content: '';
  position: absolute;
  inset: 61px 0 93px;
  z-index: -1;
  pointer-events: none;
  --chat-ring-fade: 0%;
  --ring-edge: color-mix(in srgb, #100e0c, #100e0ce6 var(--chat-ring-fade));
  background:
    linear-gradient(
      var(--ring-edge) 15%,
      color-mix(in srgb, #100e0c99, #100e0cd9 var(--chat-ring-fade)) 50%,
      color-mix(in srgb, #100e0c38, rgb(16 14 12 / 75%) var(--chat-ring-fade)) 78%,
      var(--ring-edge)
    ),
    url('/images/ring.webp') var(--ring-position, 92%) 0 / auto 110% no-repeat;
}
.docs-chat :deep([part='panel']:has([part~='user-message'])::before) {
  --chat-ring-fade: 100%;
}
@media (max-width: 520px) {
  .docs-chat {
    --ring-position: 84%;
  }
}
.docs-chat :deep([part~='message']),
.docs-chat :deep([part='tool-call']) {
  font-size: 0.94rem;
  line-height: 1.6;
  border: 1px solid var(--line);
}
.docs-chat :deep([part~='assistant-message']) {
  max-width: 100%;
}
.docs-chat :deep([part~='message'] strong),
.docs-chat :deep([part~='message'] :not(pre) > code) {
  color: #f7cf90;
}
.docs-chat :deep(.c7-code-block) {
  border: 1px solid var(--line);
}
.docs-chat :deep(.c7-code-header) {
  background: var(--surface);
  color: var(--muted);
  border-bottom: 1px solid var(--line);
}
.docs-chat :deep([part] pre) {
  background: #12110f;
  color: #e6ddcc;
  font: 0.875rem/1.6 var(--mono);
}
.docs-chat :deep(.c7-token--keyword) {
  color: #f99a72;
}
.docs-chat :deep(.c7-token--string) {
  color: #c1d3a4;
}
.docs-chat :deep([part='input']),
.docs-chat :deep([part='send-button']) {
  border-radius: 5px;
}
.docs-chat :deep([part='input']) {
  /* Context7 sets height from scrollHeight, which includes padding but excludes borders. */
  border: 0;
  padding-block: 11px;
  line-height: 1.25;
}
.docs-chat :deep([part='input']:not(:focus-visible)) {
  outline: 1px solid var(--c7-control-border);
  outline-offset: -1px;
}
.docs-chat :deep([part='input']:focus-visible) {
  outline-offset: -1px;
}
.docs-chat :deep([part='send-button']) {
  background: linear-gradient(110deg, #ffdfa4, var(--gold));
}
@media (max-height: 450px) {
  .docs-chat :deep([part='panel']::before) {
    inset-block: 45px 85px;
  }
  .docs-chat :deep([part='header']),
  .docs-chat :deep([part='composer']) {
    padding-block: 6px;
  }
}
@media (prefers-reduced-motion: no-preference) {
  .docs-chat :deep([part='panel']::before) {
    transition: --chat-ring-fade 250ms ease-out;
  }
  .docs-chat :deep(button svg) {
    transition: transform 180ms ease-out;
  }
  .docs-chat :deep([part='close-button']:is(:hover, :focus-visible) svg) {
    transform: rotate(90deg);
  }
  .docs-chat :deep(button:is(:hover, :focus-visible) .c7-copy-icon) {
    transform: translateY(-2px);
  }
}
</style>
