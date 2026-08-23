export interface StoreData {
  name: string;
  description?: string;
  image?: string;
  logo?: string;
  telephone?: string;
  streetAddress?: string;
  addressLocality?: string;
  addressRegion?: string;
  url: string;
}

export interface StoreSchema {
  '@context': string;
  '@type': string;
  name: string;
  description?: string;
  image?: string;
  logo?: string;
  telephone?: string;
  url: string;
  address: {
    '@type': string;
    streetAddress?: string;
    addressLocality?: string;
    addressRegion?: string;
    addressCountry: string;
  };
}
