export { PATH_CONFIG } from './paths.config';
export type { PathConfig } from './paths.config';

export { CONTENT_CATEGORIES } from './contentCategories.config';
export type { ContentCategory, ContentCategoryData } from './contentCategories.config';

//ترکیب همه در یک آبجکت
import { PATH_CONFIG } from './paths.config';
import { CONTENT_CATEGORIES } from './contentCategories.config';

export const SEO_CONFIGS = {
  paths: PATH_CONFIG,
  contentCategories: CONTENT_CATEGORIES,
} as const;

export type SEOConfigs = typeof SEO_CONFIGS;
