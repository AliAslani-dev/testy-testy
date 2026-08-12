import { SEOBuilder } from '@/lib/seo/builder';
import { JsonLd } from '@/components/seo/json-ld';
import { getPagePreset } from '@/lib/seo/presets';
import WholesalersClient from '@/components/wholesalers/WholesalersClient';

const preset = getPagePreset('wholesalers');
const seoData = {
  ...preset,
};

const builder = new SEOBuilder(seoData);
export const metadata = builder.buildMetadata();

export default function Page() {
  return (
    <>
      <JsonLd seoData={seoData} />
      <WholesalersClient />
    </>
  );
}
