import GalleriesClient from '@/components/galleries/GalleriesClient';
import { JsonLd } from '@/components/seo/json-ld';
import { getPagePreset } from '@/lib/seo/presets';
import { SEOBuilder } from '@/lib/seo/builder';
const preset = getPagePreset('galleries');
const seoData = {
  ...preset,
};

const builder = new SEOBuilder(seoData);
export const metadata = builder.buildMetadata();

export default function Page() {
  return (
    <>
      <GalleriesClient />
      <JsonLd seoData={seoData} />
    </>
  );
}
