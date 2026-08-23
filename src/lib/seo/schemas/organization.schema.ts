import { ORGANIZATION, SOCIAL_MEDIA_URLS, SITE, IMAGES } from '../constants';
import { OrganizationSchema } from './types/organization.types';

export function generateOrganizationSchema(): OrganizationSchema {
  const schema: OrganizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: ORGANIZATION.name,
    legalName: ORGANIZATION.legalName,
    url: SITE.url,
    logo: IMAGES.logo.url || `${SITE.url}/logos/ZarHubFaIcon.png`,
    description: ORGANIZATION.description,
    foundingDate: `${ORGANIZATION.foundingYear}-01-01`,
    address: {
      '@type': 'PostalAddress',
      addressCountry: ORGANIZATION.address.country,
      addressLocality: ORGANIZATION.address.locality,
      streetAddress: ORGANIZATION.address.streetAddress,
      postalCode: ORGANIZATION.address.postalCode,
    },
    sameAs: SOCIAL_MEDIA_URLS.length > 0 ? SOCIAL_MEDIA_URLS : undefined,
    awards: ORGANIZATION.certifications.map((cert) => cert.name),
  };

  if (ORGANIZATION.founder) {
    schema.founder = { '@type': 'Person', name: ORGANIZATION.founder };
  }

  if (ORGANIZATION.contact.phone || ORGANIZATION.contact.email) {
    schema.contactPoint = {
      '@type': 'ContactPoint',
      telephone: ORGANIZATION.contact.phone,
      email: ORGANIZATION.contact.email,
      contactType: 'sales',
      availableLanguage: ['Persian'],
    };
  }

  return schema;
}