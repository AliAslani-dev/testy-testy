import { SITE, IMAGES } from '../constants';
import { CONTENT_CATEGORIES } from '../configs';
import { generateOrganizationSchema } from '../schemas/organization.schema';
import { generateWebsiteSchema } from '../schemas/website.schema';
import { generateBreadcrumbSchema } from '../schemas/breadcrumb.schema';
import { generateWebPageSchema } from '../schemas/webpage.schema';

import type { SEOBuilderData } from './types';
import { getFinalUrl } from './utils/helpers';

export class JsonLdBuilder {
  private data: SEOBuilderData;

  constructor(data: SEOBuilderData) {
    this.data = data;
  }

  build() {
    const url = getFinalUrl(this.data);
    const graph: any[] = [];

    // همیشه سازمان و وب‌سایت
    graph.push(generateOrganizationSchema());
    graph.push(generateWebsiteSchema());

    // اضافه کردن دسته‌بندی به Schema (اگر وجود داشته باشد)
    if (this.data.category) {
      const categoryData = CONTENT_CATEGORIES[this.data.category];
      if (categoryData) {
        graph.push({
          '@type': 'Thing',
          name: categoryData.name,
          description: categoryData.description,
          subjectOf: {
            '@type': 'WebPage',
            url: url,
          },
        });
      }
    }

    // بر اساس نوع صفحه
    switch (this.data.type) {
      case 'home':
        break;

      case 'product':
        graph.push(this.buildProductBreadcrumb(url));
        break;

      case 'article':
        if (this.data.author && this.data.publishedTime) {
          graph.push(this.buildArticleBreadcrumb(url));
        }
        break;

      case 'faq':
        // FAQ توسط کامپوننت جداگانه
        break;

      default:
        graph.push(this.buildWebPageSchema(url));
        graph.push(this.buildDefaultBreadcrumb(url));
        break;
    }

    return {
      '@context': 'https://schema.org',
      '@graph': graph,
    };
  }

  private buildProductBreadcrumb(url: string) {
    return generateBreadcrumbSchema([
      { name: 'خانه', url: '/' },
      { name: 'محصولات', url: '/gold' },
      { name: this.data.title, url },
    ]);
  }

  private buildArticleBreadcrumb(url: string) {
    return generateBreadcrumbSchema([
      { name: 'خانه', url: '/' },
      { name: 'وبلاگ', url: '/blog' },
      { name: this.data.title, url },
    ]);
  }

  private buildWebPageSchema(url: string) {
    return generateWebPageSchema({
      title: this.data.title,
      description: this.data.description,
      url,
    });
  }

  private buildDefaultBreadcrumb(url: string) {
    return generateBreadcrumbSchema([
      { name: 'خانه', url: '/' },
      { name: this.data.title, url },
    ]);
  }
}