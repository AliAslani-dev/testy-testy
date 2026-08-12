import ShopsClient from '@/components/shops/ShopsClient';
import { getPagePreset } from '@/lib/seo/presets';
import { SEOBuilder } from '@/lib/seo/builder';
import { JsonLd } from '@/components/seo/json-ld';
const preset = getPagePreset('stores');
const seoData = {
  ...preset,
};

const builder = new SEOBuilder(seoData);
export const metadata = builder.buildMetadata();
export default function ShopsPage() {
  return (
    <>
      <ShopsClient />
      <JsonLd seoData={seoData} />
    </>
  );
}
