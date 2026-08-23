import howWorks from '@/locales/howWorks.json';
import base from '@/locales/base.json';
import wholesalers from '@/locales/wholesalers.json';
import galleries from '@/locales/galleries.json';
import shops from '@/locales/shops.json';
import notFound from '@/locales/notFound.json';
import wholesaler from '@/locales/wholesaler.json';
const locales = { howWorks, base, galleries, wholesalers, shops, notFound, wholesaler };

type Lang = 'Fa' | 'En' | 'Tu';
type Namespace = keyof typeof locales;

/**
 * Server-safe equivalent of useText(). No React Context involved, so it can
 * run inside Server Components. Defaults to 'Fa' since the app currently has
 * no cookie/header-based locale detection (html lang="fa" is hardcoded too).
 */
export function getServerText(ns: Namespace, lang: Lang = 'Fa') {
  const locale = locales[ns] as Record<string, any>;

  function t(key: string): string {
    if (!key) return '';
    const value = key.split('.').reduce((acc: any, part) => acc?.[part], locale);
    if (!value) return key;
    return value[lang] || value.Fa || key;
  }

  return { t };
}
