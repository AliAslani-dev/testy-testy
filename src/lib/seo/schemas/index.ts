export { generateBreadcrumbSchema } from './breadcrumb.schema';
export { generateFAQSchema } from './faq.schema';
export { generateOrganizationSchema } from './organization.schema';
export { generateWebPageSchema } from './webpage.schema';
export { generateWebsiteSchema } from './website.schema';
export { generateStoreSchema } from './store.schema';

/**
 * انواع صفحات قابل پشتیبانی
 */
export type PageType = 'home' | 'product' | 'article' | 'faq' | 'webpage' | 'website';

/**
 * دیتای مربوط به هر نوع صفحه
 */
export interface PageData {
  breadcrumb?: { name: string; url: string }[];
  faqs?: { question: string; answer: string }[];
  title?: string;
  description?: string;
  url?: string;
  lastReviewed?: string;
  [key: string]: any; // برای داده‌های اضافی
}

/**
 * پارامترهای ورودی تابع generatePageSchemas
 */
export interface GeneratePageSchemasParams {
  type: PageType;
  data?: PageData;
}

// ============================================
// 🎯 COMBINED SCHEMA GENERATORS
// ============================================

import { generateOrganizationSchema } from './organization.schema';
import { generateWebsiteSchema } from './website.schema';
import { generateBreadcrumbSchema } from './breadcrumb.schema';
import { generateFAQSchema } from './faq.schema';
import { generateWebPageSchema } from './webpage.schema';

/**
 * Generate all main schemas for ZarHub homepage
 */
export function generateHomepageSchemas() {
  return {
    website: generateWebsiteSchema(),
    organization: generateOrganizationSchema(),
  };
}

/**
 * Generate schemas based on page type
 * @param {GeneratePageSchemasParams} params - تنظیمات صفحه
 * @returns {Array} لیست Schemaها
 */
export function generatePageSchemas({ type, data = {} }: GeneratePageSchemasParams) {
  const schemas: any[] = [generateWebsiteSchema(), generateOrganizationSchema()];

  switch (type) {
    case 'home':
      break;

    case 'product':
    case 'article':
      if (data.breadcrumb) {
        schemas.push(generateBreadcrumbSchema(data.breadcrumb));
      }
      break;

    case 'faq':
      if (data.faqs?.length) {
        schemas.push(generateFAQSchema(data.faqs));
      }
      break;

    case 'webpage':
      if (data.title) {
        schemas.push(
          generateWebPageSchema({
            title: data.title,
            description: data.description || '',
            url: data.url,
            lastReviewed: data.lastReviewed,
            breadcrumb: data.breadcrumb?.map((item: any) => item.name) || [],
          }),
        );
      }
      break;
  }

  return schemas;
}
