<script setup lang="ts">
import { computed } from 'vue';

const props = withDefaults(defineProps<{ code: string; label?: string }>(), { label: 'TypeScript' });

// Only the tokens in the demo snippets need color. Render as text, including user-provided JSON.
const tokens = computed(() => {
  const pattern =
    /(\/\/[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:import|from|export|default|const|function|async|await|if|return|true|false|null|undefined)\b|\b\w+(?=\())/g;
  return props.code.split(pattern).map((text, i, parts) => {
    if (i % 2 === 0) return { text };
    if (text.startsWith('//')) return { text, type: 'comment' };
    if (/^['"]/.test(text)) return { text, type: 'string' };
    return { text, type: parts[i + 1]?.startsWith('(') ? 'call' : 'keyword' };
  });
});
</script>
<template>
  <div class="code-block">
    <div class="code-bar">
      <span>{{ label }}</span>
      <CopyButton :code="code" :label="`${label} code`" />
    </div>
    <pre
      :tabindex="label.endsWith('.json') ? 0 : undefined"
      :aria-label="label"
    ><code><span v-for="(part, i) in tokens" :key="i" :class="part.type">{{ part.text }}</span></code></pre>
  </div>
</template>
<style scoped>
.code-block {
  min-width: 0;
  border: 1px solid var(--line);
  background: #12110f;
  border-radius: 6px;
}
.code-bar {
  padding: 6px 12px 6px 20px;
  overflow-wrap: anywhere;
}
pre {
  padding: clamp(16px, 2vw, 28px);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  overflow: auto;
  color: #e6ddcc;
  font-size: 0.94rem;
  line-height: 1.7;
  scrollbar-color: #6b5940 transparent;
  scrollbar-width: thin;
}
pre:focus-visible {
  outline-offset: -2px;
}
.keyword {
  color: #f99a72;
}
.string {
  color: #c1d3a4;
}
.comment {
  color: #ada18d;
}
.call {
  color: #f8ce88;
}
</style>
