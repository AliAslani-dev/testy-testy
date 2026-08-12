import { BreadcrumbItem, BreadcrumbSchema } from './types/breadcrumb.types';

export function generateBreadcrumbSchema(items: BreadcrumbItem[]): BreadcrumbSchema | null {
  if (!items || !Array.isArray(items)) {
    return null;
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item?.name || '',
      item: item?.url || '',
    })),
  };
}
