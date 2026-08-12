export { SITE } from './site.constants';
export type { SiteConfig } from './site.constants';

export { ORGANIZATION } from './organization.constants';
export type { Organization } from './organization.constants';

export { SOCIAL_MEDIA, SOCIAL_MEDIA_URLS } from './socialMedia.constants';
export type { SocialMedia } from './socialMedia.constants';

export { IMAGES } from './images.constants';
export type { Images } from './images.constants';

//ترکیب همه در یک آبجکت
import { SITE } from './site.constants';
import { ORGANIZATION } from './organization.constants';
import { SOCIAL_MEDIA } from './socialMedia.constants';
import { IMAGES } from './images.constants';

export const SEO_CONSTANTS = {
  site: SITE,
  organization: ORGANIZATION,
  socialMedia: SOCIAL_MEDIA,
  images: IMAGES,
} as const;

export type SEOConstants = typeof SEO_CONSTANTS;
