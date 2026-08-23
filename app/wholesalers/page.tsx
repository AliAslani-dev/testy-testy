import { SEOBuilder } from '@/lib/seo/builder';
import { JsonLd } from '@/components/seo/json-ld';
import { getPagePreset } from '@/lib/seo/presets';
import Wholesalers from '@/components/landing/wholesalers/Wholesalers';
import { faqList } from '@/components/wholesalers/data';
import { generateFAQSchema } from '@/lib/seo/schemas';

const preset = getPagePreset('wholesalers');
const seoData = {
  ...preset,
  faqs: faqList.map((f) => ({
    question: f.title.fa,
    answer: f.description.fa,
  })),
};

const builder = new SEOBuilder(seoData);
export const metadata = builder.buildMetadata();

const faqSchema = generateFAQSchema(seoData.faqs);

export default function Page() {
  return (
    <>
      <JsonLd seoData={seoData} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Wholesalers />
    </>
  );
}
