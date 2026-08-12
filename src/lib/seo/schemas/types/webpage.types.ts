export interface WebPageData {
  title: string;
  description: string;
  url?: string;
  lastReviewed?: string;
  breadcrumb?: string[];
}

export interface WebPageSchema {
  '@context': string;
  '@type': string;
  name: string;
  description: string;
  url: string;
  inLanguage: string;
  lastReviewed?: string;
  breadcrumb?: {
    '@type': string;
    itemListElement: Array<{
      '@type': string;
      position: number;
      name: string;
    }>;
  };
}
