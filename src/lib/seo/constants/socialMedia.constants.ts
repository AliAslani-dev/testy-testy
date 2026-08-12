export const SOCIAL_MEDIA = {
  instagram: '',
  linkedin: '',
  telegram: '',
  twitter: '',
  youtube: '',
  aparat: '',
  whatsapp: '',
} as const;

// لیست کامل برای Schema.org
export const SOCIAL_MEDIA_URLS = Object.values(SOCIAL_MEDIA).filter(Boolean);

export type SocialMedia = typeof SOCIAL_MEDIA;
