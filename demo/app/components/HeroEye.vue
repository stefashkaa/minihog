<script setup lang="ts">
import type { EyeRenderer } from '../lib/eye-renderer';
import { onBeforeUnmount, onMounted, useTemplateRef } from 'vue';

const props = defineProps<{ target: HTMLElement }>();
const holder = useTemplateRef<HTMLElement>('holder');
let cleanup: (() => void) | undefined;
onMounted(() => {
  const container = holder.value;
  const target = props.target;
  if (!container) return;

  let render: EyeRenderer['draw'] | undefined;
  let dispose: (() => void) | undefined;
  let disposed = false;
  function fallback() {
    if (disposed) return;
    void startMainThreadRenderer().catch(() => {
      // The tower artwork already includes a static Eye if the renderer can't load or start.
      cleanup?.();
    });
  }

  async function startMainThreadRenderer() {
    dispose?.();
    dispose = undefined;
    render = undefined;
    sync();
    const { createEyeRenderer } = await import('../lib/eye-renderer');
    if (disposed || !container) return;
    const canvas = document.createElement('canvas');
    const renderer = createEyeRenderer(canvas);
    if (!renderer) return cleanup?.();
    canvas.removeAttribute('style');
    container.replaceChildren(canvas);
    render = renderer.draw;
    dispose = renderer.dispose;
    sync();
  }

  function startRenderer() {
    const canvas = document.createElement('canvas');
    if (typeof Worker === 'undefined' || !canvas.transferControlToOffscreen) return fallback();

    // Cold WebGL context creation can block input while the browser starts its GPU process.
    try {
      const surface = canvas.transferControlToOffscreen();
      const worker = new Worker(new URL('../lib/eye.worker.ts', import.meta.url), { type: 'module' });
      dispose = () => {
        worker.onerror = null;
        worker.onmessage = null;
        worker.terminate();
        canvas.remove();
      };
      worker.onerror = fallback;
      worker.onmessage = ({ data }: MessageEvent<boolean>) => {
        if (disposed) return;
        if (!data) return fallback();
        render = (frame) => worker.postMessage(frame);
        sync();
      };
      worker.postMessage(surface, [surface]);
      container?.append(canvas);
    } catch {
      fallback();
    }
  }

  let time = 0;
  const gaze: [number, number] = [0, 0];
  let x = 0;
  let y = 0;
  const follow = (event: PointerEvent) => {
    if (!visible) return;
    const rect = target.getBoundingClientRect();
    if (event.clientY > rect.bottom || event.clientY < rect.top) return center();
    const eye = container.getBoundingClientRect();
    // Give both sides of the off-center tower the full range of motion.
    const cx = eye.left + eye.width / 2;
    const cy = eye.top + eye.height / 2;
    x = (event.clientX - cx) / (event.clientX < cx ? cx - rect.left : rect.right - cx);
    y = (cy - event.clientY) / (event.clientY < cy ? cy - rect.top : rect.bottom - cy);
  };
  function center() {
    x = y = 0;
  }

  let frame = 0;
  let visible = false;
  let previous = 0;
  function draw(now: number) {
    frame = requestAnimationFrame(draw);
    const elapsed = Math.min(now - previous, 60);
    if (elapsed < 1000 / 30 - 1) return;
    previous = now;
    const easing = 1 - Math.exp(-elapsed / 85);
    gaze[0] += (x - gaze[0]) * easing;
    gaze[1] += (y - gaze[1]) * easing;
    time += elapsed * 0.001;
    render?.([time, gaze[0], gaze[1]]);
  }
  function sync() {
    cancelAnimationFrame(frame);
    if (render && visible && !document.hidden) frame = requestAnimationFrame(draw);
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = !!entry?.isIntersecting;
    sync();
  });
  observer.observe(container);
  window.addEventListener('pointermove', follow, { passive: true });
  document.documentElement.addEventListener('pointerleave', center);
  document.addEventListener('visibilitychange', sync);
  cleanup = () => {
    if (disposed) return;
    disposed = true;
    observer.disconnect();
    cancelAnimationFrame(frame);
    window.removeEventListener('pointermove', follow);
    document.documentElement.removeEventListener('pointerleave', center);
    document.removeEventListener('visibilitychange', sync);
    dispose?.();
  };
  startRenderer();
});
onBeforeUnmount(() => cleanup?.());
</script>

<template>
  <div ref="holder" class="hero-eye" aria-hidden="true" />
</template>

<style scoped>
.hero-eye {
  position: absolute;
  inset: var(--eye-y) auto auto var(--eye-x);
  transform: translate(-50%, -50%);
  width: calc(270 / 1672 * 100%);
  aspect-ratio: 3 / 2;
}
.hero-eye :deep(canvas) {
  display: block;
  width: 100%;
  height: 100%;
}
</style>
