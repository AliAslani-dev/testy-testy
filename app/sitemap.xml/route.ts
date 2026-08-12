import { NextResponse } from 'next/server';

export const revalidate = 86400;

export async function GET() {
  const baseUrl = 'https://zarhub.net';
  const now = new Date().toISOString().split('T')[0];

  const pages = [
    { loc: '/', changefreq: 'daily', priority: '1.0' },
    { loc: '/galleries', changefreq: 'daily', priority: '0.9' },
    { loc: '/wholesalers', changefreq: 'daily', priority: '0.9' },
    { loc: '/stores', changefreq: 'weekly', priority: '0.85' },
    { loc: '/how', changefreq: 'monthly', priority: '0.7' },
  ];

  const urls = pages
    .map(
      (page) => `    <url>
      <loc>${baseUrl}${page.loc}</loc>
      <lastmod>${now}</lastmod>
      <changefreq>${page.changefreq}</changefreq>
      <priority>${page.priority}</priority>
    </url>`,
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new NextResponse(xml, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'no-cache, no-store, must-revalidate',
    },
  });
}
