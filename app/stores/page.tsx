import Shops from '@/components/landing/shops/list/Shops';
import { convertRawToDto } from '@/components/landing/shops/list';
import { getProviders } from '@/api/public/service';
import { getPagePreset } from '@/lib/seo/presets';
import { SEOBuilder } from '@/lib/seo/builder';
import { JsonLd } from '@/components/seo/json-ld';
import { ModifiedShopDTO } from '@/components/landing/shops/list';
const preset = getPagePreset('stores');
const seoData = {
  ...preset,
};

const builder = new SEOBuilder(seoData);
export const metadata = builder.buildMetadata();
export default async function ShopsPage() {
  let initialShops: ModifiedShopDTO[] = [];

  try {
    const res = await getProviders();
    const rawList = Array.isArray(res) ? res : [];
    initialShops = convertRawToDto(rawList);
  } catch (error) {
    console.error('Error fetching shops on server:', error);
  }

  return (
    <>
      <Shops initialShops={initialShops} />
      <JsonLd seoData={seoData} />
    </>
  );
}
