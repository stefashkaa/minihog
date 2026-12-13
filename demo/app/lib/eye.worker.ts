import { createEyeRenderer, type EyeFrame } from './eye-renderer';

self.onmessage = ({ data }: MessageEvent<OffscreenCanvas>) => {
  const renderer = createEyeRenderer(data);
  if (renderer) self.onmessage = ({ data }: MessageEvent<EyeFrame>) => renderer.draw(data);
  self.postMessage(Boolean(renderer));
};
