import { ContentCategory } from '../configs';
import { PageType } from '../schemas';
export interface SeoPagePreset {
  title: string;
  description: string;
  path: string;
  type: PageType;
  category?: ContentCategory;
  image?: string;
  imageAlt?: string;
  keywords?: string[];
  canonicalUrl?: string | null;
  noIndex?: boolean;
  noFollow?: boolean;
  breadcrumb?: { name: string; url: string }[];
}
