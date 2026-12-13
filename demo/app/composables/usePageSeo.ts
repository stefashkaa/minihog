import { useHead, useRuntimeConfig, useSeoMeta } from '#imports';
import { pages, repository, siteInfo } from '#shared/seo';

const author = { '@type': 'Person', name: 'Stefan Popov', url: 'https://stefanpopov.dev/' };
const imageAlt = 'MiniHog · PostHog analytics for TypeScript and Nuxt. A cloaked hedgehog holds a glowing gold ring.';

export function usePageSeo(key: keyof typeof pages) {
  const { origin, indexable } = siteInfo(useRuntimeConfig().public);
  const { path, title, description, name } = pages[key];
  const url = origin + path;
  const image = `${origin}/og.jpg`;
  useSeoMeta({
    title,
    description,
    author: author.name,
    robots: indexable
      ? 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
      : 'noindex, nofollow',
    ogType: 'website',
    ogSiteName: 'MiniHog',
    ogLocale: 'en_US',
    ogUrl: url,
    ogTitle: title,
    ogDescription: description,
    ogImage: image,
    ogImageType: 'image/jpeg',
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: imageAlt,
    twitterCard: 'summary_large_image',
    twitterCreator: '@Stef4nPopov',
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: image,
    twitterImageAlt: imageAlt
  });

  const home = `${origin}/`;
  const site = { '@id': `${home}#website` };
  const library = { '@id': `${home}#library` };
  const mainEntities = {
    home: library,
    docs: { '@type': 'TechArticle', headline: title, description, url, author, about: library },
    playground: undefined
  };
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', ...site, url: home, name: 'MiniHog', inLanguage: 'en', author },
      {
        '@type': 'SoftwareSourceCode',
        ...library,
        name: 'MiniHog',
        url: home,
        description: pages.home.description,
        author,
        programmingLanguage: 'TypeScript',
        codeRepository: repository,
        license: `${repository}/blob/main/LICENSE`,
        sameAs: ['https://www.npmjs.com/package/@minihog/core', 'https://www.npmjs.com/package/@minihog/nuxt']
      },
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: title,
        description,
        inLanguage: 'en',
        isPartOf: site,
        about: library,
        primaryImageOfPage: { '@type': 'ImageObject', url: image, width: 1200, height: 630 },
        mainEntity: mainEntities[key],
        breadcrumb:
          key === 'home'
            ? undefined
            : {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'MiniHog', item: home },
                  { '@type': 'ListItem', position: 2, name, item: url }
                ]
              }
      }
    ]
  };
  useHead({
    link: [{ rel: 'canonical', href: url }],
    script: [
      {
        key: 'minihog-schema',
        type: 'application/ld+json',
        innerHTML: JSON.stringify(schema).replaceAll('<', String.raw`\u003c`)
      }
    ]
  });
}
