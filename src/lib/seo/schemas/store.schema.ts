import { StoreData, StoreSchema } from './types/store.types';

export function generateStoreSchema(data: StoreData): StoreSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'Store',
    name: data.name,
    ...(data.description ? { description: data.description } : {}),
    ...(data.image ? { image: data.image } : {}),
    ...(data.logo ? { logo: data.logo } : {}),
    ...(data.telephone ? { telephone: data.telephone } : {}),
    url: data.url,
    address: {
      '@type': 'PostalAddress',
      ...(data.streetAddress ? { streetAddress: data.streetAddress } : {}),
      ...(data.addressLocality ? { addressLocality: data.addressLocality } : {}),
      ...(data.addressRegion ? { addressRegion: data.addressRegion } : {}),
      addressCountry: 'IR',
    },
  };
}
