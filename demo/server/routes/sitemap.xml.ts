import { pages } from '#shared/seo';

export default discoveryFile('application/xml', ({ origin, indexable }) => {
  const urls = indexable ? Object.values(pages) : [];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(({ path }) => `  <url><loc>${origin}${path}</loc></url>`).join('\n')}
</urlset>
`;
});
