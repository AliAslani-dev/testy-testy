import { SITE, IMAGES } from '../../constants';
import type { SEOBuilderData } from '../types';

/**
 * گرفتن URL نهایی
 */
export function getFinalUrl(data: SEOBuilderData): string {
  return data.canonicalUrl || `${SITE.url}${data.path || ''}`;
}

/**
 * گرفتن تصویر نهایی
 */
export function getFinalImage(data: SEOBuilderData): string {
  return data.image || IMAGES.default.url;
}

/**
 * گرفتن عنوان نهایی
 */
export function getFinalTitle(data: SEOBuilderData): string {
  if (!data.title) return SITE.title.default;
  return `${data.title} | ${SITE.name}`;
}

/**
 * گرفتن کلمات کلیدی نهایی
 */
export function getFinalKeywords(data: SEOBuilderData): string | undefined {
  if (data.keywords && data.keywords.length > 0) {
    return data.keywords.join(', ');
  }
  return undefined;
}

/**
 * آیا صفحه ایندکس بشه؟
 */
export function shouldIndex(data: SEOBuilderData): boolean {
  return !data.noIndex;
}

/**
 * آیا صفحه فالو بشه؟
 */
export function shouldFollow(data: SEOBuilderData): boolean {
  return !data.noFollow;
}