import { getPagePreset } from '@/lib/seo/presets';
import { SEOBuilder } from '@/lib/seo/builder';
import HowWorksClient from '@/components/how-works/HowWorksClient';
import { JsonLd } from '@/components/seo/json-ld';
const preset = getPagePreset('how');
const seoData = {
  ...preset,
};

const builder = new SEOBuilder(seoData);
export const metadata = builder.buildMetadata();
export default function Page() {
  return (
    <>
      <HowWorksClient />
      <JsonLd seoData={seoData} />
    </>
  );
}
