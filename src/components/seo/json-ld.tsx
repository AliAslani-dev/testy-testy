import { SEOBuilder } from '@/lib/seo/builder';
import type { SEOBuilderData } from '@/lib/seo/builder';

export function JsonLd({ seoData }: { seoData: SEOBuilderData }) {
  const builder = new SEOBuilder(seoData);
  const jsonLd = builder.buildJsonLd();
  const safeJson = JSON.stringify(jsonLd).replace(/</g, '\\u003c');

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson }} />;
}