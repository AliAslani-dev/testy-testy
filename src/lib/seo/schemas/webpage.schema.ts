import { SITE } from '../constants';
import { WebPageData, WebPageSchema } from './types/webpage.types';

export function generateWebPageSchema(data: WebPageData): WebPageSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: data.title,
    description: data.description,
    url: data.url || SITE.url,
    inLanguage: 'fa-IR',
    lastReviewed: data.lastReviewed,
    breadcrumb: data.breadcrumb
      ? {
          '@type': 'BreadcrumbList',
          itemListElement: data.breadcrumb.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item,
          })),
        }
      : undefined,
  };
}
