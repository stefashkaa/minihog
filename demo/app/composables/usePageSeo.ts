import { useRoute, useSeoMeta } from '#imports';

const origin = 'https://minihog.desourcelabs.com';
const image = `${origin}/og.jpg`;
const imageAlt = 'MiniHog · PostHog analytics for TypeScript and Nuxt. A cloaked hedgehog holds a glowing gold ring.';

export function usePageSeo(title: string, description: string) {
  const route = useRoute();
  useSeoMeta({
    title,
    description,
    ogType: 'website',
    ogSiteName: 'MiniHog',
    ogUrl: () => `${origin}${route.path}`,
    ogTitle: title,
    ogDescription: description,
    ogImage: image,
    ogImageType: 'image/jpeg',
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: imageAlt,
    twitterCard: 'summary_large_image',
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: image,
    twitterImageAlt: imageAlt
  });
}
