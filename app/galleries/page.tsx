import Galleries from '@/components/landing/galleries';
import { getPagePreset } from '@/lib/seo/presets';
import { SEOBuilder } from '@/lib/seo/builder';
import { faqList } from '@/components/landing/galleries/data';
import { JsonLd } from '@/components/seo/json-ld';
import { generateFAQSchema } from '@/lib/seo/schemas';

const preset = getPagePreset('galleries');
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
      <Galleries />
      <JsonLd seoData={seoData} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
