import { ORGANIZATION, SOCIAL_MEDIA_URLS, SITE } from '../constants';
import { OrganizationSchema } from './types/organization.types';

export function generateOrganizationSchema(): OrganizationSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: ORGANIZATION.name,
    legalName: ORGANIZATION.legalName,
    url: SITE.url,
    logo: '/images/logo.png',
    description: ORGANIZATION.description,
    foundingDate: `${ORGANIZATION.foundingYear}-01-01`,
    founder: {
      '@type': 'Person',
      name: ORGANIZATION.founder,
    },
    address: {
      '@type': 'PostalAddress',
      addressCountry: ORGANIZATION.address.country,
      addressLocality: ORGANIZATION.address.locality,
      streetAddress: ORGANIZATION.address.streetAddress,
      postalCode: ORGANIZATION.address.postalCode,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: ORGANIZATION.contact.phone,
      email: ORGANIZATION.contact.email,
      contactType: 'sales',
      availableLanguage: ['Persian'],
    },
    sameAs: SOCIAL_MEDIA_URLS,
    awards: ORGANIZATION.certifications.map((cert) => cert.name),
  };
}
