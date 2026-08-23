export interface OrganizationAddress {
  country: string;
  locality: string;
  streetAddress: string;
  postalCode: string;
}

export interface OrganizationContact {
  phone: string;
  email: string;
}

export interface OrganizationCertification {
  name: string;
}

export interface OrganizationData {
  name: string;
  legalName: string;
  description: string;
  foundingYear: number;
  founder: string;
  address: OrganizationAddress;
  contact: OrganizationContact;
  certifications: OrganizationCertification[];
}

export interface OrganizationSchema {
  '@context': string;
  '@type': string;
  name: string;
  legalName: string;
  url: string;
  logo: string;
  description: string;
  foundingDate: string;
  founder?: {
    '@type': string;
    name: string;
  };
  address: {
    '@type': string;
    addressCountry: string;
    addressLocality: string;
    streetAddress: string;
    postalCode: string;
  };
  contactPoint?: {
    '@type': string;
    telephone: string;
    email: string;
    contactType: string;
    availableLanguage: string[];
  };
  sameAs?: string[];
  awards: string[];
}