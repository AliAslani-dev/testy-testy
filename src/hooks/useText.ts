import base from '../locales/base.json';
import navbar from '../locales/navbar.json';
import footer from '../locales/footer.json';
import notFound from '../locales/notFound.json';
import howWorks from '../locales/howWorks.json';
import wholesalers from '../locales/wholesalers.json';
import galleries from '../locales/galleries.json';
import register from '../locales/register.json';
import shops from '../locales/shops.json';
import wholesaler from '../locales/wholesaler.json';
import zarplusRegister from '../locales/zarplusRegister.json';
import tags from '../locales/tags.json';

const locales = {
  base,
  navbar,
  footer,
  notFound,
  howWorks,
  wholesalers,
  galleries,
  register,
  shops,
  wholesaler,
  zarplusRegister,
  tags,
};

interface UseTextReturn {
  t: TFunction;
}

type TFunction = (key: string, variables?: Record<string, string>) => string;

export default function useText(
  ns: string = 'base',
  lang: 'Fa' | 'En' | 'Tu' = 'Fa',
): UseTextReturn {
  // @ts-expect-error - Dynamic access to locales object with string index
  const locale = locales[ns];

  function getNestedValue(obj: any, key: string): any {
    if (!key) return undefined;
    return key.split('.').reduce((acc, part) => acc && acc[part], obj);
  }

  function t(key: string, variables?: Record<string, string>): string {
    if (!key) return '';

    const valueObject = getNestedValue(locale, key);

    if (!valueObject) return key;

    let value = valueObject[lang] || valueObject.Fa;

    if (!value) return key;

    if (variables) {
      Object.keys(variables).forEach((varKey) => {
        value = value.replace(`{{${varKey}}}`, variables[varKey]);
      });
    }

    return value;
  }

  return { t };
}
