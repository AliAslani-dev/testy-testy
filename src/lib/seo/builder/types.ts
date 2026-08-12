import { PageType } from '../schemas';
import { ContentCategory } from '../configs';
export interface SEOBuilderData {
  title: string;
  description: string;
  path?: string;
  image?: string;
  keywords?: string[];
  type?: PageType;
  canonicalUrl?: string | null;
  noIndex?: boolean;
  noFollow?: boolean;

  category?: ContentCategory;
  // داده‌های اضافی برای صفحات خاص
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  tags?: string[];
  price?: string;
  purity?: string;
  weight?: string;
  goldType?: 'bullion' | 'coin' | 'bar' | 'jewelry' | 'scrap';
  sku?: string;
}
