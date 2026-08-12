import { SEOBuilder } from '@/lib/seo/builder';
import type { SEOBuilderData } from '@/lib/seo/builder';

export function JsonLd({ seoData }: { seoData: SEOBuilderData }) {
  const builder = new SEOBuilder(seoData);
  const jsonLd = builder.buildJsonLd();
  
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}