import { getStaticPages } from '@/lib/seo/sitemap/utils/static-pages';
import { getAllDynamicPages } from '@/lib/seo/sitemap/utils/dynamic-pages';
import { buildUrlTag, buildSitemapXml, logSitemapInfo } from '@/lib/seo/sitemap/utils/helpers';

export const revalidate = 3600;

export async function GET() {
  const staticPages = getStaticPages();
  const dynamicPages = await getAllDynamicPages();

  logSitemapInfo(staticPages.length, dynamicPages.length);

  const allPages = [...staticPages, ...dynamicPages];
  const urls = allPages.map(buildUrlTag).join('\n');
  const sitemapXml = buildSitemapXml(urls);

  return new Response(sitemapXml, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
