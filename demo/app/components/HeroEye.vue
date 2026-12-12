<script setup lang="ts">
import { Mesh, Program, Renderer, Triangle } from 'ogl';
import { onBeforeUnmount, onMounted, useTemplateRef, watch } from 'vue';

const props = defineProps<{ target: HTMLElement; paused: boolean }>();
const holder = useTemplateRef<HTMLElement>('holder');
const vertex = `
attribute vec2 uv;
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0., 1.);
}
`;

const fragment = `
precision highp float;
varying vec2 vUv;
uniform float time;
uniform vec2 gaze;

float hash(vec2 p) {
  vec3 q = fract(p.xyx * vec3(.1031, .103, .0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f *= f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}

void main() {
  // Work in the painting's coordinates. Only the iris moves inside the crown.
  vec2 p = (vUv - .5) * vec2(270., 180.);
  vec2 iris = p - gaze * vec2(30., 13.);
  float radius = length(iris);
  vec2 direction = iris / max(.1, radius);
  // Flow outward along the iris, breaking up the spokes with smaller eddies.
  vec2 flow = direction * 9. + vec2(.04 * radius - time * .76, time * .35);
  float flicker = noise(flow) + .42 * noise(flow * 2.5);
  vec2 turbulence = direction * 26. + flicker * 3. - time * .6;
  float fire = noise(turbulence + radius * .09);
  float rays = noise(turbulence * 2.3 + fire * 3.5);
  float energy = .08 + .82 * fire + .48 * rays + .43 * flicker;

  // Keep the rim ragged where the flames meet the pupil.
  float slit = abs(iris.x) + .011 * iris.y * iris.y - 10.;
  slit += (fire + rays - 1.) * 1.45;
  energy += .92 * exp(-abs(slit - 1.) * .48);
  energy *= 1. - .4 * smoothstep(34., 90., radius);
  vec3 flame = vec3(1.1, .33, .024) * energy;
  flame.g += .68 * max(0., energy - .92);
  flame.b += .45 * max(0., energy - 1.44);
  vec3 shadow = vec3(.038, .012, .006) + vec3(.33, .046, 0.) * fire * smoothstep(-9., 0., slit);
  vec3 color = mix(shadow, flame, smoothstep(-2., 1., slit));

  // Cover the painted slit even at maximum gaze. Feather the fire into the art.
  float core = 1. - smoothstep(.8, 1.4, length(p / vec2(24., 42.)));
  float edge = length(p / vec2(102., 59.));
  float halo = (1. - smoothstep(.45, 1., edge)) * (.16 + .4 * fire);
  float alpha = max(core, max(halo, 1. - smoothstep(1., 9., slit)));
  gl_FragColor = vec4(color, alpha);
}
`;

let cleanup: (() => void) | undefined;
onMounted(() => {
  const container = holder.value;
  const target = props.target;
  if (!container) return;

  // The server-rendered painting also serves as the fallback without WebGL.
  const canvas = document.createElement('canvas');
  if (!canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: false, depth: false })) return;
  const renderer = new Renderer({ canvas, width: 540, height: 360, alpha: true, depth: false });
  const gl = renderer.gl;
  const gaze: [number, number] = [0, 0];
  const uniforms = { time: { value: 0 }, gaze: { value: gaze } };
  const program = new Program(gl, { vertex, fragment, uniforms });
  const mesh = new Mesh(gl, { geometry: new Triangle(gl), program });
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  container.append(canvas);

  let x = 0;
  let y = 0;
  const follow = (event: PointerEvent) => {
    if (!visible || props.paused) return;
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
    uniforms.time.value += elapsed * 0.001;
    renderer.render({ scene: mesh });
  }
  function sync() {
    cancelAnimationFrame(frame);
    if (visible && !document.hidden && !props.paused) frame = requestAnimationFrame(draw);
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = !!entry?.isIntersecting;
    sync();
  });
  observer.observe(container);
  window.addEventListener('pointermove', follow, { passive: true });
  document.documentElement.addEventListener('pointerleave', center);
  document.addEventListener('visibilitychange', sync);
  const stopWatching = watch(() => props.paused, sync);
  cleanup = () => {
    stopWatching();
    observer.disconnect();
    cancelAnimationFrame(frame);
    window.removeEventListener('pointermove', follow);
    document.documentElement.removeEventListener('pointerleave', center);
    document.removeEventListener('visibilitychange', sync);
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  };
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
}
</style>
