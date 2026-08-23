

import { JsonLd } from '@/components/seo/json-ld';
import { getPagePreset } from '@/lib/seo/presets';
import { SEOBuilder } from '@/lib/seo/builder';
import MainPage from '@/components/landing/main/MainPage';
const preset = getPagePreset('home');
const seoData = {
  ...preset,
};

const builder = new SEOBuilder(seoData);
export const metadata = builder.buildMetadata();
export default function Page() {
  return (
    <>
      <MainPage />
      <JsonLd seoData={seoData} />
    </>
  );
}
