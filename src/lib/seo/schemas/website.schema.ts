import { SITE, ORGANIZATION, SOCIAL_MEDIA_URLS } from '../constants';
import { WebsiteData, WebsiteSchema } from './types/website.types';

export function generateWebsiteSchema(data: WebsiteData = {}): WebsiteSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: data.name || SITE.name,
    description: data.description || SITE.description,
    url: data.url || SITE.url,
    inLanguage: data.language || SITE.locale.replace('_', '-'),

    // قابلیت جستجو
    potentialAction: {
      '@type': 'SearchAction',
      target: `${data.url || SITE.url}/search?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },

    // کپی‌رایت
    copyrightYear: data.copyrightYear || new Date().getFullYear(),
    copyrightHolder: {
      '@type': 'Organization',
      name: data.copyrightHolder || ORGANIZATION.name,
    },

    // مخاطبان هدف
    audience: data.audience?.map((item) => ({
      '@type': 'Audience',
      name: item,
    })) || [
      { '@type': 'Audience', name: 'خریداران طلا و جواهرات' },
      { '@type': 'Audience', name: 'گالری‌داران طلا' },
      { '@type': 'Audience', name: 'بنکداری‌های طلا' },
      { '@type': 'Audience', name: 'سرمایه‌گذاران طلا' },
    ],

    // شبکه‌های اجتماعی
    sameAs: SOCIAL_MEDIA_URLS.length > 0 ? SOCIAL_MEDIA_URLS : undefined,
  };
}
