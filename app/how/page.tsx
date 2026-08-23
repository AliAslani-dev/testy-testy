import { getPagePreset } from '@/lib/seo/presets';
import { SEOBuilder } from '@/lib/seo/builder';
import { How } from '@/components/landing/how';
import { JsonLd } from '@/components/seo/json-ld';
import { faqItems } from '@/components/landing/how/data';
import { generateFAQSchema } from '@/lib/seo/schemas';

const preset = getPagePreset('how');
const seoData = {
  ...preset,
  faqs: faqItems.map((f) => ({
    question: f.q.fa,
    answer: f.a.fa,
  })),
};

const builder = new SEOBuilder(seoData);
export const metadata = builder.buildMetadata();

const faqSchema = generateFAQSchema(seoData.faqs);

export default function Page() {
  return (
    <>
      <How />

      <JsonLd seoData={seoData} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
