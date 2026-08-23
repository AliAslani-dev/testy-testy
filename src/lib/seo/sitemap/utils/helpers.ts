interface SitemapPage {
  loc: string;
  changefreq: string;
  priority: string;
}

// utils/seo/sitemap/helpers.ts
export function buildUrlTag(page: SitemapPage): string {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://zarhub.net';
  const now = new Date().toISOString().split('T')[0];

  // لاگ برای هر صفحه
  console.log(`🔗 Building URL: ${baseUrl}${page.loc}`);

  return `    <url>
      <loc>${baseUrl}${page.loc}</loc>
      <lastmod>${now}</lastmod>
      <changefreq>${page.changefreq}</changefreq>
      <priority>${page.priority}</priority>
    </url>`;
}

export function buildSitemapXml(urls: string): string {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  // لاگ برای کل سایتمپ
  console.log(`📄 Sitemap XML generated with ${urls.split('<url>').length - 1} URLs`);
  console.log(`📏 XML length: ${xml.length} characters`);
  
  return xml;
}

export function logSitemapInfo(staticCount: number, dynamicCount: number): void {
  console.log(`📊 Sitemap generated:`);
  console.log(`   - Static pages: ${staticCount}`);
  console.log(`   - Dynamic pages: ${dynamicCount}`);
  console.log(`   - Total: ${staticCount + dynamicCount}`);
  
  // لیست صفحات استاتیک رو نشون بده
  console.log(`   - Static pages list: /, /galleries, /wholesalers, /stores, /how`);
}