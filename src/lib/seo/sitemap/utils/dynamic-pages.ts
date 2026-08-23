import { getProviders } from '@/api/public/service';

interface SitemapPage {
  loc: string;
  changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly' | 'always' | 'hourly' | 'never';
  priority: string;
}

export async function getAllDynamicPages(): Promise<SitemapPage[]> {
  try {
    const providers = await getProviders();
    
    if (!providers || providers.length === 0) {
      return [];
    }

    return providers.map((provider) => ({
      loc: `/stores/${provider.domain}`,
      changefreq: 'daily',
      priority: '0.8',
    }));
  } catch (error) {
    console.error('Error fetching dynamic pages for sitemap:', error);
    return [];
  }
}