interface SitemapPage {
  loc: string;
  changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly' | 'always' | 'hourly' | 'never';
  priority: string;
}

export function getStaticPages(): SitemapPage[] {
  return [
    { loc: '/', changefreq: 'daily', priority: '1.0' },
    { loc: '/galleries', changefreq: 'daily', priority: '0.9' },
    { loc: '/wholesalers', changefreq: 'daily', priority: '0.9' },
    { loc: '/stores', changefreq: 'weekly', priority: '0.85' },
    { loc: '/how', changefreq: 'monthly', priority: '0.7' },
  ];
}