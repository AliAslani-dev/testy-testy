import type { Metadata } from 'next';
import MainLandingClient from '@/components/landing/MainLandingClient';
import { JsonLd } from '@/components/seo/json-ld';
import { getPagePreset } from '@/lib/seo/presets';
import { SEOBuilder } from '@/lib/seo/builder';
const preset = getPagePreset('home');
const seoData = {
  ...preset,
};

const builder = new SEOBuilder(seoData);
export const metadata = builder.buildMetadata();
export default function Page() {
  return (
    <>
      <MainLandingClient />
      <JsonLd seoData={seoData} />
    </>
  );
}
