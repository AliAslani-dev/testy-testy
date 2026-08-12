export interface WebsiteData {
  name?: string;
  description?: string;
  url?: string;
  searchUrl?: string;
  language?: string;
  copyrightYear?: number;
  copyrightHolder?: string;
  audience?: string[];
}

export interface AudienceItem {
  '@type': string;
  name: string;
}

export interface WebsiteSchema {
  '@context': string;
  '@type': string;
  name: string;
  description: string;
  url: string;
  inLanguage: string;
  potentialAction: {
    '@type': string;
    target: string;
    'query-input': string;
  };
  copyrightYear: number;
  copyrightHolder: {
    '@type': string;
    name: string;
  };
  audience: AudienceItem[];
  sameAs?: string[];
}
